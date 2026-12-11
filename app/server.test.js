
const { test, before, after } = require('node:test');
const assert = require('node:assert');
const { createServer } = require('./server');

const server = createServer();

before(async () => {
    await new Promise(resolve => {
        server.listen(0, '127.0.0.1', resolve);
    });
});

after(async () => {
    await new Promise(resolve => server.close(resolve));
});

test('Home page should return HTTP 200', async () => {
    const response = await fetch(
        `http://127.0.0.1:${server.address().port}/`
    );

    assert.strictEqual(response.status, 200);

    const body = await response.text();

    assert.match(body, /Hello from Jenkins CI\/CD/);
});

test('Health endpoint should return healthy status', async () => {
    const response = await fetch(
        `http://127.0.0.1:${server.address().port}/health`
    );

    const data = await response.json();

    assert.strictEqual(response.status, 200);
    assert.strictEqual(data.status, 'healthy');
});

