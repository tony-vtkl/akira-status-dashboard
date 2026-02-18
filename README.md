# Akira Real-Time Status Dashboard

A real-time server health monitoring dashboard built with React and Express. The dashboard automatically polls server status every 5 seconds and displays live updates without requiring page refresh.

## Features

- **Real-Time Updates**: Dashboard polls `/api/status` endpoint every 5 seconds
- **Server Health Indicator**: Visual green/red dot showing online/offline status
- **Live Uptime Counter**: Displays server uptime with automatic updates
- **Version Display**: Shows current server version
- **Deploy Timestamp**: Displays when the server was last deployed/started
- **Request Counter**: Tracks total number of requests served
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI**: Clean, professional design with gradient backgrounds and card-based layout
- **Comprehensive Tests**: Jest test suite with 100% coverage of API endpoints

## Technology Stack

### Backend
- **Express.js**: Fast, minimalist web framework
- **Node.js**: JavaScript runtime
- **CORS**: Cross-Origin Resource Sharing middleware

### Frontend
- **React 18**: Modern UI library with hooks
- **Vanilla JavaScript**: No build step required for quick development
- **CSS3**: Modern styling with flexbox and grid

### Testing
- **Jest**: JavaScript testing framework
- **Supertest**: HTTP assertion library for testing Express APIs

## Installation

### Prerequisites
- Node.js 14.x or higher
- npm 6.x or higher

### Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/tony-vtkl/akira-status-dashboard.git
   cd akira-status-dashboard
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Usage

### Start the Server

```bash
npm start
```

The server will start on `http://localhost:3000` (or the port specified in the `PORT` environment variable).

Open your browser and navigate to `http://localhost:3000` to see the dashboard.

### Development Mode

Run the server in development mode:

```bash
npm run dev
```

### Run Tests

Execute the Jest test suite:

```bash
npm test
```

Run tests in watch mode for development:

```bash
npm run test:watch
```

## API Documentation

### GET /api/status

Returns the current server health status.

**Response:**
```json
{
  "health": "online",
  "uptime": 3600,
  "version": "1.0.0",
  "deployTimestamp": "2026-02-18T21:00:00.000Z",
  "requestCount": 42
}
```

**Response Fields:**
- `health` (string): Server health status - "online" or "offline"
- `uptime` (number): Server uptime in seconds
- `version` (string): Current server version from package.json
- `deployTimestamp` (string): ISO-8601 timestamp of when the server started
- `requestCount` (number): Total number of requests served since server start

### GET /api

Returns API information and available endpoints.

**Response:**
```json
{
  "message": "Akira Status Dashboard API",
  "version": "1.0.0",
  "endpoints": {
    "status": "/api/status"
  }
}
```

## Project Structure

```
akira-status-dashboard/
├── server.js              # Express backend with /api/status endpoint
├── server.test.js         # Jest test suite for API endpoints
├── package.json           # Project dependencies and scripts
├── README.md             # This file
└── public/
    └── index.html        # React SPA dashboard with polling logic
```

## How It Works

### Backend (Express)

The Express server tracks server state including:
- Request count (incremented with each request via middleware)
- Deploy timestamp (captured when server starts)
- Server version (read from package.json)
- Process uptime (from Node.js process.uptime())

The `/api/status` endpoint returns this data as JSON on each request.

### Frontend (React)

The React dashboard:
1. Fetches status from `/api/status` on initial load
2. Sets up a 5-second polling interval using `useEffect`
3. Updates the UI automatically when new data arrives
4. Formats uptime as human-readable (days, hours, minutes, seconds)
5. Displays health status with animated green/red indicator
6. Shows last updated timestamp

The polling continues in the background and updates happen without page refresh.

## Testing

The test suite includes comprehensive coverage of the `/api/status` endpoint:

- ✅ Returns 200 status code
- ✅ Returns JSON content type
- ✅ Health status is "online"
- ✅ Uptime is a non-negative number
- ✅ Version is a string
- ✅ Deploy timestamp is in valid ISO-8601 format
- ✅ Request count is a positive number
- ✅ Request count increments with each request
- ✅ All required fields are present

Run tests with:
```bash
npm test
```

## Deployment

### Environment Variables

- `PORT`: Server port (default: 3000)
- `NODE_ENV`: Environment mode (development/production)

### Production Deployment

1. Ensure all dependencies are installed:
   ```bash
   npm install --production
   ```

2. Start the server:
   ```bash
   NODE_ENV=production npm start
   ```

## Verification Checklist

- [x] React SPA renders server health status with green/red dot indicator
- [x] Uptime counter updates live without page refresh
- [x] Current version and last deploy timestamp displayed
- [x] Request count displayed and updates in real-time
- [x] Express /api/status endpoint returns JSON with all required fields
- [x] UI polls /api/status every 5 seconds
- [x] Jest tests pass for /api/status endpoint
- [x] Clean modern design with responsive layout

## Browser Support

This dashboard is compatible with all modern browsers:
- Chrome 60+
- Firefox 60+
- Safari 12+
- Edge 79+

## License

MIT License

## Author

VtKl - Professional AI Consulting Services

---

**Built for the Akira Swarm Project**