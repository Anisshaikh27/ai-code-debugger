#!/bin/bash

# Project Setup Script

echo "Setting up AI Code Error Explainer..."

# Create project structure
mkdir -p backend
mkdir -p frontend/src

# Move backend files
mv app.py backend/
mv requirements.txt backend/
mv .env.example backend/

# Move frontend files
mv App.jsx frontend/src/
mv App.css frontend/src/
mv package.json frontend/

echo "✓ Project structure created"
echo ""
echo "Next steps:"
echo "1. cd backend && pip install -r requirements.txt"
echo "2. Create .env file in backend/ with your GEMINI_API_KEY"
echo "3. python backend/app.py (in one terminal)"
echo "4. cd frontend && npm install && npm start (in another terminal)"
