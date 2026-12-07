# korean-account-holder — 계좌 예금주 조회 (Korean bank account holder lookup)

[![npm](https://img.shields.io/npm/v/korean-account-holder.svg)](https://www.npmjs.com/package/korean-account-holder) [![license](https://img.shields.io/npm/l/korean-account-holder.svg)](LICENSE)

**은행과 계좌번호로 예금주명을 확인하는 Node.js 라이브러리.** Look up the account holder name of a Korean bank account from the bank and account number.

의존성 없음 · Node.js 18+ · TypeScript 타입 포함 · ESM/CommonJS 지원

[에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-account-holder) · [인증키 발급](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-account-holder) · [개발가이드](https://apick.app/dev_guide/account_realname?utm_source=github&utm_medium=lib&utm_campaign=korean-account-holder) · [REST 연동 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-account-holder) · [전체 API](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-account-holder)

> 이 기능은 [에이픽(APICK)](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-account-holder)의 일부입니다. **인증키 하나로 계좌·신분증·사업자·등기·차량·부동산·택배·OCR·AI 생성까지 에이픽의 모든 API를 그대로 쓸 수 있습니다.**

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

## 에이픽 인증키 발급받기

1. [에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-account-holder)에서 회원가입합니다. 승인·심사·계약은 없고, 가입하면 무료 포인트가 지급됩니다.
2. 로그인한 뒤 [마이페이지](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-account-holder)의 내 정보에서 API 인증키를 발급받아 복사합니다.
3. 터미널에서 환경변수로 등록합니다. 코드에는 키를 직접 적지 않는 것을 권장합니다.

```bash
# macOS / Linux
export APICK_API_KEY=YOUR_API_KEY

# Windows PowerShell
$env:APICK_API_KEY = "YOUR_API_KEY"
```

같은 인증키로 이 패키지뿐 아니라 에이픽의 모든 API를 쓸 수 있습니다. 시작 방법은 [시작하기 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-account-holder)에서 자세히 볼 수 있습니다.

## 먼저 요금 없이 체험하기

1. [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-account-holder)에 가입하고 인증키를 발급받습니다. 가입하면 무료 포인트가 지급됩니다.
2. `{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 연동을 확인할 수 있습니다. 응답 값은 형식 확인용 예시이며 실제 조회 결과가 아닙니다.

```js
await lookupAccountHolder({ account_num: '12345678901234', bank_code: '004' }, { test: true });
```

## REST API 로 직접 호출하기 (RESTful 연동 가이드)

라이브러리 없이 어떤 언어에서든 HTTP 로 호출할 수 있습니다. 요청 주소는 `https://apick.app` 이고, 인증은 `Authorization: Bearer <인증키>` 헤더로 합니다. 주소 끝에 `/test` 를 붙이면 요금 없이 응답 형식을 확인할 수 있습니다.

**예금주 조회** — 요금 없이 먼저 확인(`/test`):

```bash
curl -X POST https://apick.app/rest/account_realname/test \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"account_num":"12345678901234","bank_code":"004"}'
```

실제 호출은 같은 요청에서 주소의 `/test` 만 빼면 됩니다:

```bash
curl -X POST https://apick.app/rest/account_realname \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"account_num":"12345678901234","bank_code":"004"}'
```

- 성공하면 JSON(또는 PDF 파일)이 오고, 오류는 HTTP 상태와 `error` 정보로 옵니다. 오류 응답은 요금이 차감되지 않습니다.
- 모든 입력값·응답 예시·오류 코드는 [예금주 조회 개발가이드](https://apick.app/dev_guide/account_realname?utm_source=github&utm_medium=lib&utm_campaign=korean-account-holder)에 있습니다.

## 라이브러리로 바로 호출하기

먼저 `npm install korean-account-holder` 를 한 뒤 한 줄로 응답을 확인해 볼 수 있습니다(Node.js 18+).

```bash
node -e "require('korean-account-holder').lookupAccountHolder({'account_num':'12345678901234','bank_code':'004'}, { test: true }).then(console.log)"
```

코드에서는 인증키를 환경변수(`APICK_API_KEY`)로 두면 옵션 없이 바로 호출됩니다.

```js
const { lookupAccountHolder } = require('korean-account-holder');

const result = await lookupAccountHolder({ account_num: '12345678901234', bank_code: '004' });
console.log(result);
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

## 에이픽 하나로 모든 API

이 패키지는 에이픽이 제공하는 수많은 API 중 하나입니다. 같은 인증키로 다른 기능을 추가해도 새 계약·새 심사·새 연동 방식이 필요 없습니다.

- **가입 한 번으로 시작** — 승인·심사·계약 없이 회원가입만으로 바로 연동합니다.
- **필요한 기능을 그때그때 추가** — 계좌·본인 확인, 사업자·기업 정보, 등기부등본, 차량·부동산, 택배, 주소, 문서 OCR, 음성·이미지·영상 생성까지 모두 같은 인증키와 같은 요청 형식입니다.
- **쓴 만큼만, 가격은 모두 공개** — 월 고정비 없이 건당 판매가를 먼저 확인하고, 정상 처리된 요청에만 포인트가 차감됩니다.
- **체험부터 무료로** — `test: true` 옵션은 요금 없이 응답 형식을 확인합니다.
- **개발자도, 비개발자도** — REST·npm 라이브러리·AI 도구(MCP)로 같은 요금에 연결하고, 개발 없이 사이트에서 바로 쓰는 업무도 있습니다.

[에이픽에서 전체 API 보기](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-account-holder) · [다른 기능별 패키지 모음](https://github.com/lead788/awesome-korean-api)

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
