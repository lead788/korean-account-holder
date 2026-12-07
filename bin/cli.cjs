#!/usr/bin/env node
'use strict';

const lib = require('../src/index.cjs');

const args = process.argv.slice(2);
const test = args.includes('--test');
const positional = args.filter(function (a) { return a !== '--test'; });
if (positional.length < 2) {
	console.error("사용법: korean-account-holder <은행코드 또는 은행명> <계좌번호> [--test]");
	console.error('인증키는 APICK_API_KEY 환경변수로 설정합니다.');
	process.exit(2);
}
const input = {};
input[/^\d{3}$/.test(positional[0]) ? 'bank_code' : 'bank_name'] = positional[0];
input.account_num = positional[1];

lib.lookupAccountHolder(input, { test: test }).then(function (result) {
	console.log(JSON.stringify(result, null, 2));
}, function (err) {
	console.error((err && err.code ? '[' + err.code + '] ' : '') + (err && err.message));
	process.exit(1);
});
