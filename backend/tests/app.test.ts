import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createApp } from '../src/app';

describe('Portfolio Hub Express App', () => {
  const app = createApp();

  it('GET /health returns 200 with x-request-id header', async () => {
    const res = await request(app).get('/health');

    expect(res.status).toBe(200);
    expect(res.body.service).toBe('portfolio-hub');
    expect(res.body.status).toBe('ok');
    expect(res.headers['x-request-id']).toBeTruthy();
  });

  it('POST /api/contato rejects invalid payload with 400 VALIDATION_ERROR', async () => {
    const res = await request(app).post('/api/contato').send({
      nome: 'A',
      email: 'not-an-email',
      assunto: 'Oi',
      mensagem: 'Curta',
    });

    expect(res.status).toBe(400);
    expect(res.body.error).toBe('VALIDATION_ERROR');
    expect(Array.isArray(res.body.details)).toBe(true);
    expect(res.body.details.length).toBeGreaterThan(0);
  });

  it('GET /api/projetos/:slug rejects invalid slug with 400', async () => {
    const res = await request(app).get('/api/projetos/INVALID_SLUG!!');

    expect(res.status).toBe(400);
    expect(res.body.error).toBe('VALIDATION_ERROR');
  });

  it('GET /api/logs requires Bearer authentication', async () => {
    const res = await request(app).get('/api/logs');

    expect(res.status).toBe(401);
    expect(res.body.error).toBe('UNAUTHORIZED');
  });

  it('returns 404 for unknown routes', async () => {
    const res = await request(app).get('/api/rota-inexistente');

    expect(res.status).toBe(404);
    expect(res.body.error).toBe('NOT_FOUND');
  });
});
