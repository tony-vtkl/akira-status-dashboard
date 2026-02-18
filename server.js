const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Server state
let requestCount = 0;
const deployTimestamp = new Date().toISOString();
const version = require('./package.json').version;

// Middleware
app.use(cors());
app.use(express.json());

// Request counter middleware
app.use((req, res, next) => {
  requestCount++;
  next();
});

// Serve static files from public directory
app.use(express.static(path.join(__dirname, 'public')));

// Health status endpoint
app.get('/api/status', (req, res) => {
  const status = {
    health: 'online',
    uptime: Math.floor(process.uptime()),
    version: version,
    deployTimestamp: deployTimestamp,
    requestCount: requestCount
  };
  
  res.json(status);
});

// Root endpoint
app.get('/api', (req, res) => {
  res.json({
    message: 'Akira Status Dashboard API',
    version: version,
    endpoints: {
      status: '/api/status'
    }
  });
});

// Serve React app for all other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server only if not in test mode
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Akira Status Dashboard running on http://localhost:${PORT}`);
    console.log(`API available at http://localhost:${PORT}/api/status`);
  });
}

module.exports = app;
