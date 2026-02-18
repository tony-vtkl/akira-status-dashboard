const request = require('supertest');
const app = require('./server');

describe('API Status Endpoint', () => {
  describe('GET /api/status', () => {
    it('should return 200 status code', async () => {
      const response = await request(app).get('/api/status');
      expect(response.statusCode).toBe(200);
    });

    it('should return JSON content type', async () => {
      const response = await request(app).get('/api/status');
      expect(response.headers['content-type']).toMatch(/json/);
    });

    it('should return health status as "online"', async () => {
      const response = await request(app).get('/api/status');
      expect(response.body.health).toBe('online');
    });

    it('should return uptime as a number', async () => {
      const response = await request(app).get('/api/status');
      expect(typeof response.body.uptime).toBe('number');
      expect(response.body.uptime).toBeGreaterThanOrEqual(0);
    });

    it('should return version string', async () => {
      const response = await request(app).get('/api/status');
      expect(response.body.version).toBeDefined();
      expect(typeof response.body.version).toBe('string');
    });

    it('should return deployTimestamp in ISO format', async () => {
      const response = await request(app).get('/api/status');
      expect(response.body.deployTimestamp).toBeDefined();
      const timestamp = new Date(response.body.deployTimestamp);
      expect(timestamp).toBeInstanceOf(Date);
      expect(timestamp.toISOString()).toBe(response.body.deployTimestamp);
    });

    it('should return requestCount as a number', async () => {
      const response = await request(app).get('/api/status');
      expect(typeof response.body.requestCount).toBe('number');
      expect(response.body.requestCount).toBeGreaterThan(0);
    });

    it('should increment requestCount with each request', async () => {
      const response1 = await request(app).get('/api/status');
      const count1 = response1.body.requestCount;
      
      const response2 = await request(app).get('/api/status');
      const count2 = response2.body.requestCount;
      
      expect(count2).toBeGreaterThan(count1);
    });

    it('should have all required fields', async () => {
      const response = await request(app).get('/api/status');
      const requiredFields = ['health', 'uptime', 'version', 'deployTimestamp', 'requestCount'];
      
      requiredFields.forEach(field => {
        expect(response.body).toHaveProperty(field);
      });
    });
  });

  describe('GET /api', () => {
    it('should return API information', async () => {
      const response = await request(app).get('/api');
      expect(response.statusCode).toBe(200);
      expect(response.body.message).toBeDefined();
      expect(response.body.version).toBeDefined();
      expect(response.body.endpoints).toBeDefined();
    });
  });
});
