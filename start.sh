#!/bin/bash

echo "🚀 Starting TrustVault Local Development Server..."
echo ""

# Kill any existing processes on port 3000
lsof -ti:3000 | xargs kill -9 2>/dev/null || true

# Start the development server
node server-local-dev.js
