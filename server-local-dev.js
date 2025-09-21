// Local development server for TrustVault
// This bypasses database requirements for frontend-only development

import express from 'express';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// API routes (must come before static file serving)
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'TrustVault API (Local Development Mode)',
    timestamp: new Date().toISOString(),
    note: 'Database and AI features require configuration'
  });
});

app.get('/api/transactions', (req, res) => {
  res.json({
    transactions: [
      {
        id: '1',
        amount: 1000,
        merchant: 'Test Merchant',
        status: 'completed',
        timestamp: new Date().toISOString()
      }
    ],
    note: 'Mock data - configure database for real data'
  });
});

app.post('/api/fraud-analysis', (req, res) => {
  res.json({
    riskScore: 25,
    riskLevel: 'low',
    factors: ['Mock analysis - configure OpenAI API for real analysis'],
    recommendation: 'Transaction appears normal',
    confidence: 0.8
  });
});

// Serve static files from client directory
app.use(express.static(join(__dirname, 'client')));

// Catch-all handler: send back index.html for client-side routing
app.get('*', (req, res) => {
  res.sendFile(join(__dirname, 'client', 'index.html'));
});

const PORT = 3000;

app.listen(PORT, '127.0.0.1', () => {
  console.log('🚀 TrustVault Local Development Server');
  console.log(`📱 Frontend: http://localhost:${PORT}`);
  console.log(`🔌 API: http://localhost:${PORT}/api/health`);
  console.log('');
  console.log('📋 Available API Endpoints:');
  console.log('   GET  /api/health');
  console.log('   GET  /api/transactions');
  console.log('   POST /api/fraud-analysis');
  console.log('');
  console.log('⚠️  Note: This is running in local development mode');
  console.log('   - Database features are mocked');
  console.log('   - AI features are simulated');
  console.log('   - For full functionality, configure:');
  console.log('     • DATABASE_URL (Neon PostgreSQL)');
  console.log('     • OPENAI_API_KEY');
});
