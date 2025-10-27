import google.generativeai as genai
import os
from dotenv import load_dotenv

load_dotenv()

print("Testing Gemini API...")
print("="*60)

api_key = os.getenv('GEMINI_API_KEY')
if not api_key:
    print("❌ No API key found in .env file")
    exit()

print(f"✓ API key found: {api_key[:10]}...")

genai.configure(api_key=api_key)

print("\nListing available models:")
print("="*60)

try:
    models = list(genai.list_models())

    for m in models:
        if 'generateContent' in m.supported_generation_methods:
            print(f"✅ {m.name}")

    print("="*60)

    # Try to use a model
    print("\nTesting model: gemini-1.5-flash")
    try:
        test_model = genai.GenerativeModel('gemini-flash-latest')
        response = test_model.generate_content("Say hello")
        print(f"✓ Model works! Response: {response.text[:50]}...")
    except Exception as e:
        print(f"✗ gemini-1.5-flash failed: {e}")

        print("\nTrying: models/gemini-pro")
        try:
            test_model = genai.GenerativeModel('models/gemini-pro')
            response = test_model.generate_content("Say hello")
            print(f"✓ models/gemini-pro works! Use this in app.py")
        except Exception as e2:
            print(f"✗ models/gemini-pro also failed: {e2}")

except Exception as e:
    print(f"❌ Error: {e}")

print("="*60)
