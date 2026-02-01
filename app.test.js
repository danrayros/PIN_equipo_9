const request = require('supertest');
const app = require('./server');

describe('E-commerce API Tests', () => {
  test('GET /healthz debe retornar 200 ok', async () => {
    const res = await request(app).get('/healthz');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('healthy');
  });
});
