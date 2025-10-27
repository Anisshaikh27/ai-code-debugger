# AI Code Error Explainer

A simple web application that uses Google Gemini API to analyze code errors and provide intelligent debugging suggestions.

## Project Structure

```
ai-code-error-explainer/
├── backend/
│   ├── app.py              # Flask backend server
│   ├── requirements.txt    # Python dependencies
│   └── .env               # Environment variables (create from .env.example)
├── frontend/
│   ├── src/
│   │   ├── App.jsx        # Main React component
│   │   └── App.css        # Styling
│   └── package.json       # Node dependencies
└── README.md
```

## Setup Instructions

### Backend Setup (Python + Flask)

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Create virtual environment:**
   ```bash
   python -m venv venv
   ```

3. **Activate virtual environment:**
   - Windows: `venv\Scripts\activate`
   - Mac/Linux: `source venv/bin/activate`

4. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

5. **Get Gemini API Key:**
   - Go to https://ai.google.dev/
   - Sign in with Google account
   - Create new API key
   - Copy the API key

6. **Create .env file:**
   ```bash
   cp .env.example .env
   ```
   Edit .env and add your API key:
   ```
   GEMINI_API_KEY=your-actual-api-key-here
   ```

7. **Run the backend server:**
   ```bash
   python app.py
   ```
   Backend will run on http://localhost:5000

### Frontend Setup (React)

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm start
   ```
   Frontend will run on http://localhost:3000

## Usage

1. Ensure both backend (port 5000) and frontend (port 3000) are running
2. Open browser at http://localhost:3000
3. Select programming language
4. Paste your buggy code
5. Paste the error message
6. Click "Analyze Error"
7. View AI-generated analysis with fixes and prevention tips

## Features

- Multi-language support (JavaScript, Python, Java, C++)
- Real-time error analysis using Gemini AI
- Detailed explanations of error causes
- Multiple fix suggestions
- Prevention tips for future errors
- Clean and intuitive UI

## Technologies Used

- **Frontend:** React, CSS3
- **Backend:** Python, Flask, Flask-CORS
- **AI:** Google Gemini 1.5 Flash API
- **API Communication:** REST API with JSON

## API Endpoints

### POST /analyze
Analyzes code and error message
- **Body:** `{ "code": string, "error": string, "language": string }`
- **Response:** `{ "success": boolean, "analysis": string }`

### GET /health
Health check endpoint
- **Response:** `{ "status": "healthy" }`

## Notes

- Gemini API free tier: 25 requests/day, 5 requests/minute
- Backend must be running before starting frontend
- CORS is enabled for local development

## Future Enhancements

- Add code syntax highlighting
- Support for more programming languages
- Save analysis history
- Export fixes as files
- Dark mode support
- User authentication

## License

MIT License - Free to use for educational purposes
