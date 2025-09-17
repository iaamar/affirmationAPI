# Affirmation API

A simple Node.js API that provides random affirmations every time you refresh or make a request.

## Features

- **Random Affirmations**: Get a new affirmation on each request
- **External API Integration**: Uses affirmations.dev API as primary source
- **Fallback System**: Includes local affirmations as backup
- **CORS Enabled**: Ready for frontend integration
- **Health Check**: Monitor API status
- **Error Handling**: Robust error handling and logging

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Start the Server

```bash
# Development mode (with auto-restart)
npm run dev

# Production mode
npm start
```

### 3. Test the API

Open your browser or use curl:

```bash
# Get a random affirmation
curl http://localhost:3000/affirmation

# Check API health
curl http://localhost:3000/health

# View API info
curl http://localhost:3000/
```

## API Endpoints

### `GET /affirmation`
Returns a random affirmation.

**Response:**
```json
{
  "success": true,
  "data": {
    "affirmation": "You are capable of amazing things.",
    "source": "external"
  },
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### `GET /health`
Check API health and uptime.

**Response:**
```json
{
  "status": "healthy",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "uptime": 3600
}
```

### `GET /`
API information and available endpoints.

## Configuration

The API runs on port 3000 by default. You can change this by setting the `PORT` environment variable:

```bash
PORT=8080 npm start
```

## How It Works

1. **Primary Source**: The API first tries to fetch affirmations from `affirmations.dev`
2. **Fallback**: If the external API fails, it uses a curated list of local affirmations
3. **Random Selection**: Each request returns a randomly selected affirmation
4. **Caching**: No caching is implemented, so you get a fresh affirmation on each request

## Dependencies

- **Express.js**: Web framework
- **Axios**: HTTP client for external API calls
- **CORS**: Cross-origin resource sharing
- **dotenv**: Environment variable management
- **nodemon**: Development auto-restart (dev dependency)

## Usage Examples

### Frontend Integration

```javascript
// Fetch affirmation in your frontend
fetch('http://localhost:3000/affirmation')
  .then(response => response.json())
  .then(data => {
    if (data.success) {
      console.log(data.data.affirmation);
      // Display the affirmation in your UI
    }
  });
```

### Command Line

```bash
# Get affirmation and display it
curl -s http://localhost:3000/affirmation | jq '.data.affirmation'
```

## Error Handling

The API includes comprehensive error handling:

- **Network errors**: Falls back to local affirmations
- **Invalid responses**: Graceful degradation
- **Server errors**: Proper HTTP status codes and error messages
- **404 errors**: Clear endpoint not found messages

## Development

To contribute or modify:

1. Clone the repository
2. Install dependencies: `npm install`
3. Make your changes
4. Test with: `npm run dev`
5. The server will auto-restart on file changes

## License

MIT License - feel free to use this project for personal or commercial purposes.
