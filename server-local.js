// Simple local server runner for TrustVault
// This bypasses the 0.0.0.0 binding issue

import express from 'express';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import fs from 'fs';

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
    message: 'TrustVault API is running (local mode)',
    timestamp: new Date().toISOString()
  });
});

// Serve static files from client directory
app.use(express.static(join(__dirname, 'client')));

// Catch-all handler: send back index.html for client-side routing
app.get('*', (req, res) => {
  res.sendFile(join(__dirname, 'client', 'index.html'));
});

const PORT = process.env.PORT || 3000;

// Start server
app.listen(PORT, '127.0.0.1', () => {
  console.log(`🚀 TrustVault running locally on http://localhost:${PORT}`);
  console.log('📝 Note: Backend features require database and API keys to be configured');
  console.log('🔧 To enable full functionality, set up:');
  console.log('   - DATABASE_URL environment variable');
  console.log('   - OPENAI_API_KEY environment variable');
});
