#!/bin/bash

# Set environment variables for local development
export DATABASE_URL="postgresql://localhost:5432/trustvault"
export OPENAI_API_KEY="test-key"
export PORT=5000
export NODE_ENV=development

# Run the development server
npm run dev
