// Smoke tests for the API that never touch a real database.
process.env.NODE_ENV = 'test';
process.env.SUPABASE_URL = process.env.SUPABASE_URL || 'https://example.supabase.co';
process.env.SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || 'test-key';
process.env.ADMIN_API_TOKEN = 'test-admin-token';

const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const app = require('../server');

let server;
let base;

before(async () => {
    server = app.listen(0);
    await new Promise((resolve) => server.once('listening', resolve));
    base = `http://127.0.0.1:${server.address().port}`;
});

after(() => server.close());

test('GET /health responds', async () => {
    const res = await fetch(`${base}/health`);
    assert.equal(res.status, 200);
});

test('GET /api/appointments rejects requests without the admin token', async () => {
    const res = await fetch(`${base}/api/appointments`);
    assert.equal(res.status, 401);
});

test('GET /api/appointments rejects a wrong admin token', async () => {
    const res = await fetch(`${base}/api/appointments`, {
        headers: { Authorization: 'Bearer wrong-token-value' },
    });
    assert.equal(res.status, 401);
});

test('POST /api/appointments validates required fields before hitting the database', async () => {
    const res = await fetch(`${base}/api/appointments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: 'Test' }),
    });
    assert.equal(res.status, 400);
});

test('responses do not advertise Express', async () => {
    const res = await fetch(`${base}/health`);
    assert.equal(res.headers.get('x-powered-by'), null);
});
