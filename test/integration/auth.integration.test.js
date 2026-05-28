const path = require('path');
const { execSync } = require('child_process');
const request = require('supertest');
let serverInstance;

const hasTestDbConfig = Boolean(
  process.env.TEST_DB_HOST &&
  process.env.TEST_DB_USER &&
  process.env.TEST_DB_NAME &&
  process.env.TEST_DB_PASSWORD !== undefined
);

beforeAll(async () => {
  if (!hasTestDbConfig) {
    console.warn('Skipping integration auth test: test DB env vars are not configured.');
    return;
  }

  // Ensure migrations are applied to test DB
  execSync('npx knex migrate:latest --knexfile knexfile.js --env test', { cwd: path.resolve(__dirname, '../../'), stdio: 'inherit' });

  // Import app and start server on ephemeral port
  const { app } = require('../../server');
  serverInstance = app.listen(0);
});

afterAll(async () => {
  if (serverInstance && serverInstance.close) serverInstance.close();
});

describe('Auth integration', () => {
  test('register -> login -> refresh -> logout flow', async () => {
    if (!hasTestDbConfig) {
      return;
    }

    const agent = request.agent(serverInstance);

    const email = `inttest+${Date.now()}@example.com`;

    // Register
    const regRes = await agent.post('/api/auth/register').send({ name: 'Int Tester', email, password: 'password123' });
    expect(regRes.status).toBe(201);
    expect(regRes.headers['set-cookie']).toBeDefined();

    // Login
    const loginRes = await agent.post('/api/auth/login').send({ email, password: 'password123' });
    expect(loginRes.status).toBe(200);
    expect(loginRes.body).toHaveProperty('accessToken');
    expect(loginRes.headers['set-cookie']).toBeDefined();

    // Use refresh (server reads cookie automatically)
    const refreshRes = await agent.post('/api/auth/refresh').send();
    expect(refreshRes.status).toBe(200);
    expect(refreshRes.body).toHaveProperty('accessToken');

    // Logout
    const logoutRes = await agent.post('/api/auth/logout').send();
    expect(logoutRes.status).toBe(200);
  }, 20000);
});
