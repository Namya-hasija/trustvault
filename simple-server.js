import express from 'express';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();

// Middleware
app.use(express.json());

// API routes
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'TrustVault API is running!',
    timestamp: new Date().toISOString()
  });
});

// Serve static files
app.use(express.static(join(__dirname, 'client')));

// Catch-all handler
app.get('*', (req, res) => {
  res.sendFile(join(__dirname, 'client', 'index.html'));
});

const PORT = 3000;

app.listen(PORT, '127.0.0.1', () => {
  console.log(`🚀 TrustVault running on http://localhost:${PORT}`);
  console.log('✅ API available at http://localhost:3000/api/health');
});
