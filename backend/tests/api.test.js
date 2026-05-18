const request = require('supertest');
const app = require('../server');

describe('Health Check', () => {
  test('GET / returns API running', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.body.message).toContain('QuickNotes API running');
  });
});

describe('Auth Routes', () => {
  test('POST /api/auth/register - missing fields returns 400', async () => {
    const res = await request(app).post('/api/auth/register').send({ email: 'x@x.com' });
    expect(res.statusCode).toBe(400);
  });

  test('POST /api/auth/login - wrong credentials returns 401', async () => {
    const res = await request(app).post('/api/auth/login').send({ email: 'no@no.com', password: 'wrong' });
    expect(res.statusCode).toBe(401);
  });

  test('GET /api/auth/me - no token returns 401', async () => {
    const res = await request(app).get('/api/auth/me');
    expect(res.statusCode).toBe(401);
  });
});

describe('Notes Routes', () => {
  test('GET /api/notes - no token returns 401', async () => {
    const res = await request(app).get('/api/notes');
    expect(res.statusCode).toBe(401);
  });

  test('POST /api/notes - no token returns 401', async () => {
    const res = await request(app).post('/api/notes').send({ title: 'Test' });
    expect(res.statusCode).toBe(401);
  });
});
