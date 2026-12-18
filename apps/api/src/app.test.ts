import request from 'supertest';
import { describe, expect, test } from 'vitest';

import { app } from './app.js';

describe('API', () => {
  test('health check', async () => {
    await request(app).get('/api/health').expect(200, { status: 'ok' });
  });

  test('unknown API routes return JSON 404', async () => {
    await request(app).get('/api/nope').expect(404, { error: 'Not found' });
  });

  test('the fridge is closed to anonymous users', async () => {
    await request(app).get('/api/products').expect(401);
    await request(app).delete('/api/products/1').expect(401);
    await request(app).get('/api/auth/me').expect(401);
  });

  test('registration validates input before touching the database', async () => {
    const res = await request(app).post('/api/auth/register').send({ email: 'not-an-email', name: '', password: '1' }).expect(400);
    expect(res.body.error).toBe('Invalid request');
  });
});
