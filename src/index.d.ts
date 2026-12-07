export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface LookupAccountHolderInput {
	/** 조회할 계좌번호입니다. 하이픈과 공백 없이 숫자만 보냅니다. 앞자리 0이 사라지지 않도록 문자열로 보내세요. 예: 12345678901234 */
	account_num: string;
	/** 은행 코드 3자리입니다. 예: 004(국민), 088(신한), 050(저축은행). `bank_name`과 둘 중 하나는 필수이며, 둘 다 보내면 `bank_code`만 사용합니다. */
	bank_code?: string;
	/** 은행명입니다. 은행코드 조회 API의 `name`과 글자까지 똑같이 보내야 합니다. 예: 국민, 카카오뱅크. `국민은행`처럼 다르게 쓰면 은행을 찾지 못합니다. */
	bank_name?: string;
}
/** 예금주 조회 */
export function lookupAccountHolder(input: LookupAccountHolderInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ListBankCodesInput {
}
/** 은행코드 목록 */
export function listBankCodes(input: ListBankCodesInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	lookupAccountHolder(input: LookupAccountHolderInput, options?: ApickOptions): Promise<ApickResponse>;
	listBankCodes(input: ListBankCodesInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof lookupAccountHolder;
export default main;
