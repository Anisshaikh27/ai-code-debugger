import React, { useState } from 'react';
import './App.css';

function App() {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);

  // Clean text formatting
  const cleanText = (text) => {
    if (!text) return '';

    // Remove markdown bold markers
    text = text.replace(/\*\*(.*?)\*\*/g, '$1');

    // Remove code block markers but keep content
    text = text.replace(/```python\n/g, '');
    text = text.replace(/```javascript\n/g, '');
    text = text.replace(/```java\n/g, '');
    text = text.replace(/```cpp\n/g, '');
    text = text.replace(/```\n/g, '');
    text = text.replace(/```/g, '');

    // Remove extra asterisks
    text = text.replace(/\*/g, '');

    return text.trim();
  };

  // Extract code from text
  const extractCode = (text) => {
    if (!text) return '';

    // Look for code between ``` markers
    const codeMatch = text.match(/```(?:\w+)?\n([\s\S]*?)```/);
    if (codeMatch) {
      return codeMatch[1].trim();
    }

    // Look for code after "Example:" or similar
    const exampleMatch = text.match(/Example[:\s]*([^\n]+)/i);
    if (exampleMatch) {
      return exampleMatch[1].trim();
    }

    return '';
  };

  const handleAnalyze = async () => {
    if (!code && !error) {
      alert('Please enter code or error message');
      return;
    }

    setLoading(true);
    setAnalysis(null);

    try {
      const response = await fetch('http://localhost:5000/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, error, language }),
      });

      const data = await response.json();
      console.log('Backend response:', data);
      setAnalysis(data);

    } catch (err) {
      console.error('Error:', err);
      alert('Connection error: ' + err.message);
    }
    setLoading(false);
  };

  const handleClear = () => {
    setCode('');
    setError('');
    setAnalysis(null);
  };

  return (
    <div className="App">
      <header className="header">
        <h1>🔍 AI Code Error Explainer</h1>
        <p>Debug smarter with AI-powered analysis</p>
      </header>

      <div className="container">
        <div className="input-section">
          <div className="form-group">
            <label>Language:</label>
            <select 
              value={language} 
              onChange={(e) => setLanguage(e.target.value)}
              className="language-select"
            >
              <option value="javascript">JavaScript</option>
              <option value="python">Python</option>
              <option value="java">Java</option>
              <option value="cpp">C++</option>
            </select>
          </div>

          <div className="form-group">
            <label>Code:</label>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Paste your code here..."
              rows="8"
              className="code-input"
            />
          </div>

          <div className="form-group">
            <label>Error Message:</label>
            <textarea
              value={error}
              onChange={(e) => setError(e.target.value)}
              placeholder="Paste error message..."
              rows="4"
              className="error-input"
            />
          </div>

          <div className="button-group">
            <button onClick={handleAnalyze} disabled={loading} className="btn-primary">
              {loading ? '🔄 Analyzing...' : '🚀 Analyze'}
            </button>
            <button onClick={handleClear} className="btn-secondary">
              Clear
            </button>
          </div>
        </div>

        {analysis && (
          <div className="output-section">
            {/* Analysis Section */}
            {analysis.explanation && (
              <div className="analysis-card">
                <h2>📋 Analysis</h2>
                <div className="analysis-content">
                  {cleanText(analysis.explanation).split('\n').map((line, idx) => (
                    line.trim() && <p key={idx}>{line}</p>
                  ))}
                </div>
              </div>
            )}

            {/* Cause Section */}
            {analysis.cause && (
              <div className="analysis-card cause-card">
                <h2>🎯 Cause</h2>
                <div className="analysis-content">
                  {cleanText(analysis.cause).split('\n').map((line, idx) => (
                    line.trim() && <p key={idx}>{line}</p>
                  ))}
                </div>
              </div>
            )}

            {/* Fixes Section */}
            {analysis.fixes && analysis.fixes.length > 0 && (
              <div className="analysis-card fixes-card">
                <h2>💡 Fixes</h2>
                {analysis.fixes.map((fix, idx) => {
                  const codeExample = extractCode(fix.description);
                  const cleanDescription = cleanText(fix.description.replace(/```[\s\S]*?```/g, ''));

                  return (
                    <div key={idx} className="fix-item">
                      <h3 className="fix-title">{cleanText(fix.title)}</h3>
                      {cleanDescription && (
                        <div className="fix-description">
                          {cleanDescription.split('\n').map((line, lineIdx) => (
                            line.trim() && <p key={lineIdx}>{line}</p>
                          ))}
                        </div>
                      )}
                      {codeExample && (
                        <pre className="code-block">
                          <code>{codeExample}</code>
                        </pre>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Tips Section */}
            {analysis.prevention && (
              <div className="analysis-card prevention-card">
                <h2>📚 Tips</h2>
                <div className="analysis-content">
                  {cleanText(analysis.prevention).split('\n').map((line, idx) => {
                    const trimmed = line.trim();
                    if (trimmed.match(/^\d+\./)) {
                      // Numbered list
                      return <li key={idx} className="numbered-item">{trimmed.replace(/^\d+\.\s*/, '')}</li>;
                    } else if (trimmed.startsWith('-')) {
                      // Bullet point
                      return <li key={idx} className="bullet-item">{trimmed.replace(/^-\s*/, '')}</li>;
                    } else if (trimmed) {
                      return <p key={idx}>{trimmed}</p>;
                    }
                    return null;
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
