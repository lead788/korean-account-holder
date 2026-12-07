'use strict';

// 에이픽 REST 호출 공통 코드(의존성 없음, Node 18+ 내장 fetch 사용).
// 생성기가 모든 기능별 패키지에 같은 파일을 복사한다.

const DEFAULT_BASE_URL = 'https://apick.app';
const DEFAULT_TIMEOUT_MS = 60000;

class ApickError extends Error {
	constructor(message, details) {
		super(message);
		const d = details || {};
		this.name = 'ApickError';
		this.status = d.status || 0;
		this.code = d.code || null;
		this.response = d.response || null;
	}
}

function resolveKey(options) {
	const key = (options && options.apiKey) || (typeof process !== 'undefined' && process.env && process.env.APICK_API_KEY) || '';
	if (!key) {
		throw new ApickError('API 인증키가 없습니다. apiKey 옵션 또는 APICK_API_KEY 환경변수를 설정하세요. 키는 https://apick.app 에서 발급받습니다.', { code: 'API_KEY_MISSING' });
	}
	return key;
}

// 경로의 {name} 자리는 입력값으로 채우고, 채운 값은 본문에서 뺀다.
function fillPath(template, input) {
	const rest = Object.assign({}, input);
	const filled = template.replace(/\{(\w+)\}/g, function (_, name) {
		const value = rest[name];
		if (value === undefined || value === null || value === '') {
			throw new ApickError(name + ' 값이 필요합니다.', { code: 'INPUT_MISSING' });
		}
		delete rest[name];
		return encodeURIComponent(String(value));
	});
	return { path: filled, body: rest };
}

async function request(def, input, options) {
	const opts = options || {};
	const key = resolveKey(opts);
	const base = String(opts.baseUrl || DEFAULT_BASE_URL).replace(/\/+$/, '');
	const filled = fillPath(def.path, input || {});
	const url = base + filled.path + (opts.test ? '/test' : '');
	const controller = new AbortController();
	const timer = setTimeout(function () { controller.abort(); }, opts.timeoutMs || DEFAULT_TIMEOUT_MS);
	let res;
	try {
		res = await fetch(url, {
			method: def.method || 'POST',
			headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json', Accept: 'application/json, application/pdf' },
			body: (def.method || 'POST') === 'GET' ? undefined : JSON.stringify(filled.body),
			signal: controller.signal
		});
	} catch (e) {
		const timedOut = e && e.name === 'AbortError';
		throw new ApickError(timedOut ? '요청 시간이 초과되었습니다.' : '네트워크 오류: ' + (e && e.message), { code: timedOut ? 'TIMEOUT' : 'NETWORK_ERROR' });
	} finally {
		clearTimeout(timer);
	}

	const type = String(res.headers.get('content-type') || '');
	if (res.ok && /application\/pdf/i.test(type)) {
		const buffer = Buffer.from(await res.arrayBuffer());
		return { status: res.status, contentType: 'application/pdf', buffer: buffer };
	}

	let json = null;
	try { json = await res.json(); } catch (e) { json = null; }
	const data = json && (json.data || json.result);
	const failed = !res.ok || (data && (data.error || data.success === 0)) || (json && json.api && json.api.success === false);
	if (failed && res.status !== 202) {
		const message = (data && (data.error || data.msg || data.message)) || (json && json.error) || ('요청이 실패했습니다. (HTTP ' + res.status + ')');
		throw new ApickError(String(message), { status: res.status, code: (data && data.error_code) || (json && json.error_code) || null, response: json });
	}
	if (res.status === 202) {
		return { status: 202, waiting: true, retryAfter: Number(res.headers.get('retry-after')) || null, data: data || null, api: json && json.api };
	}
	return json;
}

function sleep(ms) { return new Promise(function (resolve) { setTimeout(resolve, ms); }); }

// 작업이 끝날 때까지 같은 요청을 반복한다(접수형 상품용).
async function pollUntilDone(fetchOnce, options) {
	const opts = options || {};
	const interval = opts.intervalMs || 5000;
	const deadline = Date.now() + (opts.waitTimeoutMs || 300000);
	for (;;) {
		const result = await fetchOnce();
		const waiting = result && (result.waiting || (result.data && (result.data.status === 'waiting' || result.data.status === 'processing')));
		if (!waiting) return result;
		if (Date.now() + interval > deadline) {
			throw new ApickError('결과를 기다리는 시간이 초과되었습니다. job_id 로 나중에 다시 조회하세요.', { code: 'WAIT_TIMEOUT' });
		}
		await sleep(Math.max(interval, (result.retryAfter || 0) * 1000));
	}
}

module.exports = { ApickError, request, pollUntilDone, DEFAULT_BASE_URL };
