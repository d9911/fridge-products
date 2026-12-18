const assert = require('node:assert/strict');
const { test } = require('node:test');

const request = require('supertest');

process.env.NODE_ENV = 'test';
const app = require('./app');
const { freshness } = require('./helpers');

test('health check', async () => {
  await request(app).get('/health').expect(200, { status: 'ok' });
});

test('anonymous users see the start page and are sent to sign in', async () => {
  const page = await request(app).get('/').expect(200);
  assert.match(page.text, /Вы не авторизованы/);
  await request(app).get('/product').expect(302).expect('location', '/login');
  await request(app).delete('/product/1').set('accept', 'application/json').expect(401);
});

test('freshness follows days left', () => {
  const today = new Date(2026, 11, 18);
  assert.equal(freshness('2026-12-17', today), 'expired');
  assert.equal(freshness('2026-12-21', today), 'soon');
  assert.equal(freshness('2026-12-22', today), 'fresh');
  assert.equal(freshness(null, today), 'unknown');
});
