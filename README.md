# korean-account-holder — 계좌 예금주 조회 (Korean bank account holder lookup)

[![npm](https://img.shields.io/npm/v/korean-account-holder.svg)](https://www.npmjs.com/package/korean-account-holder) [![license](https://img.shields.io/npm/l/korean-account-holder.svg)](LICENSE)

**은행과 계좌번호로 예금주명을 확인하는 Node.js 라이브러리.** Look up the account holder name of a Korean bank account from the bank and account number.

의존성 없음 · Node.js 18+ · TypeScript 타입 포함 · ESM/CommonJS 지원

## 30초 시작

```bash
npm install korean-account-holder
```

```js
const { lookupAccountHolder } = require('korean-account-holder');

// 인증키는 APICK_API_KEY 환경변수 또는 { apiKey } 옵션으로 전달합니다.
const result = await lookupAccountHolder({ account_num: '12345678901234', bank_code: '004' });
console.log(result.data);
```

## 먼저 요금 없이 체험하기

1. [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-account-holder)에 가입하고 인증키를 발급받습니다. 가입하면 무료 포인트가 지급됩니다.
2. `{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 연동을 확인할 수 있습니다. 응답 값은 형식 확인용 예시이며 실제 조회 결과가 아닙니다.

```js
await lookupAccountHolder({ account_num: '12345678901234', bank_code: '004' }, { test: true });
```

## 제공 함수

| 함수 | 설명 | 판매가 |
| --- | --- | --- |
| `lookupAccountHolder()` | 예금주 조회 | 60P |
| `listBankCodes()` | 은행코드 목록 | 0P |

요금은 실제 호출 기준으로 차감되며 오류 응답은 차감되지 않습니다. 자세한 단가와 규칙은 개발가이드를 확인하세요.

### `lookupAccountHolder(input, options?)` — 예금주 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `account_num` | string | 필수 | 조회할 계좌번호입니다. 하이픈과 공백 없이 숫자만 보냅니다. 앞자리 0이 사라지지 않도록 문자열로 보내세요. 예: 12345678901234 |
| `bank_code` | string | 조건부 | 은행 코드 3자리입니다. 예: 004(국민), 088(신한), 050(저축은행). `bank_name`과 둘 중 하나는 필수이며, 둘 다 보내면 `bank_code`만 사용합니다. |
| `bank_name` | string | 조건부 | 은행명입니다. 은행코드 조회 API의 `name`과 글자까지 똑같이 보내야 합니다. 예: 국민, 카카오뱅크. `국민은행`처럼 다르게 쓰면 은행을 찾지 못합니다. |

응답 예시:

```json
{
  "data": {
    "은행코드": "004",
    "은행명": "국민",
    "계좌번호": "12345678901234",
    "계좌실명": "홍길동",
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 60,
    "ms": 841,
    "pl_id": 224
  }
}
```

오류 응답(요금 차감 없음):

| HTTP | `error.code` | 메시지 |
| --- | --- | --- |
| 400 | - | 입력 항목을 확인해 주세요. |
| 400 | `INVALID_ACCOUNT_NUM` | 계좌번호는 숫자 8~16자리로 입력해 주세요. 하이픈(-)과 공백은 빼고 보냅니다. |
| 400 | - | 잘못된 은행명 또는 은행코드를 입력했습니다. |
| 400 | `BANK_ACCOUNT_INVALID` | 존재하지 않거나 잘못된 형식의 계좌번호입니다. |
| 424 | `BANK_ACCOUNT_RESTRICTED` | 해당 계좌는 은행에서 입금을 받을 수 없는 상태입니다. 해약·거래중지·입금 제한 등이 원인일 수 있으니 은행에 확인해 주세요. |
| 424 | `BANK_UNAVAILABLE` | 은행 점검 또는 이용 가능 시간 때문에 처리되지 않았습니다. 잠시 후 다시 요청해 주세요. |
| 424 | `BANK_LOOKUP_FAILED` | 알 수 없는 이유로 금융정보를 불러오지 못했습니다. |

## 옵션

```js
{ apiKey, test, baseUrl, timeoutMs }
```

- `apiKey` — 생략하면 `APICK_API_KEY` 환경변수를 사용합니다.
- `test` — `true` 이면 요금 없는 고정 응답으로 호출합니다.
- 실패하면 `ApickError`(`status`, `code`, `message`, `response`)를 던집니다.

## 명령줄(CLI)

```bash
export APICK_API_KEY=YOUR_API_KEY
npx korean-account-holder 004 12345678901234 --test
```

## AI 에이전트로 쓰기

Claude·Cursor 같은 MCP 클라이언트에서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp)로 에이픽 도구를 바로 쓸 수 있습니다.

## 자주 묻는 질문

**예금주명이 잘려서 오나요?**

일부 계좌는 예금주명이 10자에서 잘려 올 수 있습니다. 응답 길이만큼 앞부분이 일치하는지로 비교하세요.

**은행 코드는 어떻게 아나요?**

listBankCodes() 로 코드와 은행명을 받을 수 있습니다. bank_name 도 쓸 수 있지만 코드가 더 정확합니다.

**조회가 실패하면 요금이 나가나요?**

오류 응답은 요금이 차감되지 않습니다.

## 함께 쓰는 라이브러리

| 패키지 | npm | GitHub |
| --- | --- | --- |
| korean-id-verify | [npm](https://www.npmjs.com/package/korean-id-verify) | [GitHub](https://github.com/lead788/korean-id-verify) |
| korean-biz-status | [npm](https://www.npmjs.com/package/korean-biz-status) | [GitHub](https://github.com/lead788/korean-biz-status) |

## 링크

- [개발가이드](https://apick.app/dev_guide/account_realname?utm_source=github&utm_medium=lib&utm_campaign=korean-account-holder)
- [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-account-holder)
- 통합 SDK: [`apick-api`](https://www.npmjs.com/package/apick-api)

## 라이선스

MIT
