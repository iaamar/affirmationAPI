const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());


// Affirmation service using external API only
class AffirmationService {
  constructor() {
    this.apiUrl = 'https://www.affirmations.dev';
  }

  async getAffirmation() {
    try {
      // Get affirmation from external API
      const response = await axios.get(this.apiUrl, {
        timeout: 5000 // 5 second timeout
      });
      
      if (response.data && response.data.affirmation) {
        return {
          affirmation: response.data.affirmation,
          source: 'external'
        };
      } else {
        throw new Error('Invalid response from external API');
      }
    } catch (error) {
      console.error('External API failed:', error.message);
      throw new Error('Failed to retrieve affirmation from external API');
    }
  }
}

const affirmationService = new AffirmationService();

// Routes
app.get('/', (req, res) => {
  res.json({
    message: 'Affirmation API',
    endpoints: {
      'GET /affirmation': 'Get a random affirmation',
      'GET /health': 'Check API health'
    }
  });
});

app.get('/affirmation', async (req, res) => {
  try {
    const result = await affirmationService.getAffirmation();
    res.json(result);
  } catch (error) {
    console.error('Error getting affirmation:', error);
    res.status(503).json({
      error: 'Service Unavailable'
    });
  }
});


app.get('/health', (req, res) => {
  res.json({
    status: 'healthy'
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({
    success: false,
    error: 'Internal server error',
    message: err.message
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint not found',
    message: `Cannot ${req.method} ${req.originalUrl}`
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Affirmation API server running on port ${PORT}`);
  console.log(`📝 Get affirmations at: http://localhost:${PORT}/affirmation`);
  console.log(`❤️  Health check at: http://localhost:${PORT}/health`);
});

module.exports = app;
