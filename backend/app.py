from flask import Flask, request, jsonify
from flask_cors import CORS
import google.generativeai as genai
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)

# Configure Gemini API
genai.configure(api_key=os.getenv('GEMINI_API_KEY'))

# Try to use the first available model
try:
    # First, let's try gemini-1.5-flash
    model = genai.GenerativeModel('gemini-flash-latest')
except:
    try:
        # If that fails, try gemini-pro
        model = genai.GenerativeModel('models/gemini-pro')
    except:
        # Last resort: try gemini-1.0-pro
        model = genai.GenerativeModel('models/gemini-1.0-pro')

@app.route('/analyze', methods=['POST'])
def analyze_code():
    try:
        data = request.json
        code = data.get('code', '')
        error_msg = data.get('error', '')
        language = data.get('language', 'javascript')

        # Simple prompt
        prompt = f"""You are a code debugging expert. Analyze this {language} code and error.

Code:
{code}

Error:
{error_msg}

Provide your response in this format:

EXPLANATION:
[What went wrong in simple terms]

CAUSE:
[Why it happened]

FIX 1:
[First solution with example]

FIX 2:
[Second solution with example]

TIPS:
[How to prevent this error]
"""

        # Generate content
        response = model.generate_content(prompt)
        result_text = response.text

        # Simple parsing
        explanation = ""
        cause = ""
        fixes = []
        prevention = ""

        lines = result_text.split('\n')
        current_section = None

        for line in lines:
            upper = line.upper().strip()

            if 'EXPLANATION:' in upper:
                current_section = 'explanation'
                continue
            elif 'CAUSE:' in upper:
                current_section = 'cause'
                continue
            elif 'FIX 1:' in upper or 'FIX 2:' in upper or 'FIX 3:' in upper:
                current_section = 'fix'
                fixes.append({'title': line.strip(), 'description': '', 'code': ''})
                continue
            elif 'TIPS:' in upper or 'PREVENTION' in upper:
                current_section = 'tips'
                continue

            # Add content to sections
            if current_section == 'explanation' and line.strip():
                explanation += line + '\n'
            elif current_section == 'cause' and line.strip():
                cause += line + '\n'
            elif current_section == 'fix' and line.strip() and fixes:
                if '```' in line or line.strip().startswith('`'):
                    fixes[-1]['code'] += line + '\n'
                else:
                    fixes[-1]['description'] += line + '\n'
            elif current_section == 'tips' and line.strip():
                prevention += line + '\n'

        # If parsing failed, use raw text
        if not explanation:
            explanation = result_text

        # Create response dictionary
        result = {
            'explanation': explanation.strip(),
            'cause': cause.strip(),
            'fixes': fixes,
            'prevention': prevention.strip()
        }

        return jsonify(result)

    except Exception as e:
        print(f"Backend Error: {str(e)}")
        error_result = {
            'explanation': f'Backend error: {str(e)}',
            'cause': 'API or processing error',
            'fixes': [],
            'prevention': 'Check backend logs for details'
        }
        return jsonify(error_result), 500

@app.route('/health', methods=['GET'])
def health():
    return jsonify({'status': 'healthy'})

if __name__ == '__main__':
    print("Starting Flask server...")
    print("Backend will be available at: http://127.0.0.1:5000")
    app.run(debug=True, port=5000)
