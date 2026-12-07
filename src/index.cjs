'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	lookupAccountHolder: { path: "/rest/account_realname", method: "POST" },
	listBankCodes: { path: "/rest/bank_code", method: "POST" },
};

/** 예금주 조회 */
function lookupAccountHolder(input, options) {
	return request(OPS.lookupAccountHolder, input, options);
}

/** 은행코드 목록 */
function listBankCodes(input, options) {
	return request(OPS.listBankCodes, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		lookupAccountHolder: bind(lookupAccountHolder),
		listBankCodes: bind(listBankCodes),
	};
}

module.exports = lookupAccountHolder;
module.exports.default = lookupAccountHolder;
Object.assign(module.exports, { lookupAccountHolder, listBankCodes, createClient, ApickError });
