// Run after npm ci: node --test test/integration/recommendation.test.js
// Exercise the real Express route with deterministic DB/ML stubs, no services required.
const assert = require('node:assert/strict');
const { test, before, after } = require('node:test');
const http = require('node:http');
const express = require('express');
let rows = [];
let mlResponse;
let server;
const originalFetch = global.fetch;
const dbPath = require.resolve('../../src/models/db');
require.cache[dbPath] = { id: dbPath, filename: dbPath, loaded: true, exports: { query: async () => [rows] } };
global.fetch = async () => {
    if (mlResponse instanceof Error) throw mlResponse;
    return mlResponse;
};
const router = require('../../src/routes/product.routes');
before(async () => {
    const app = express();
    app.use('/api', router);
    await new Promise(resolve => { server = app.listen(0, '127.0.0.1', resolve); });
});
after(async () => {
    global.fetch = originalFetch;
    await new Promise(resolve => server.close(resolve));
});
function getRecommendation(prices) {
    rows = prices.map((price, i) => ({ date: `2026-01-0${i+1}`, price }));
    return new Promise((resolve, reject) => {
        http.get(`http://127.0.0.1:${server.address().port}/api/get-recommendation?productId=example`, res => {
            let body = '';
            res.on('data', chunk => { body += chunk; });
            res.on('end', () => resolve({ status: res.statusCode, body: JSON.parse(body) }));
        }).on('error', reject);
    });
}
test('fallback BUY result supplies UI contract and preserves legacy aliases', async () => {
    mlResponse = new Error('ML unavailable');
    const { status, body } = await getRecommendation([100, 80]);
    assert.equal(status, 200);
    assert.equal(body.recommendation, 'BUY');
    assert.equal(body.expectedDropWindow, '0 days');
    assert.equal(body.explanation, body.reason);
    assert.equal(body.action, 'BUY NOW');
    assert.equal(body.waitTime, '0 days');
    assert.equal(body.expectedDrop, 0);
});
test('fallback WAIT result supplies expected drop window for non-OK ML response', async () => {
    mlResponse = { ok: false };
    const { status, body } = await getRecommendation([80, 100]);
    assert.equal(status, 200);
    assert.equal(body.recommendation, 'WAIT');
    assert.equal(body.expectedDropWindow, '2-3 weeks');
    assert.equal(body.explanation, body.reason);
    assert.equal(body.action, 'WAIT');
    assert.equal(body.waitTime, '2-3 weeks');
    assert.equal(body.expectedDrop, 10);
});
test('successful ML response passes through unchanged', async () => {
    const expected = { recommendation: 'WAIT', confidence: 0.6, expectedDropWindow: '1-2 weeks', explanation: 'ML result' };
    mlResponse = { ok: true, json: async () => expected };
    const { status, body } = await getRecommendation([100, 90]);
    assert.equal(status, 200);
    assert.deepEqual(body, expected);
});
