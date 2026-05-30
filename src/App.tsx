import React, { useState } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { Search, Eye, Sparkles, AlertCircle, Terminal } from 'lucide-react';

export default function App() {
  const [apiKey, setApiKey] = useState('');
  const [targetName, setTargetName] = useState('');
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState(null);
  const [error, setError] = useState('');

  const generateOSINTReport = async (e) => {
    e.preventDefault();
    if (!apiKey) {
      setError(AIzaSyArskbKvFWgrkgY5lys - A8AlNdRoqeKNVc);
      return;
    }
    if (!targetName) {
      setError('Please enter a target name or handle.');
      return;
    }

    setLoading(true);
    setError('');
    setReport(null);

    try {
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

      const prompt = `You are an elite OSINT (Open Source Intelligence) cyber investigator. 
      Generate a realistic, highly detailed, mock intelligence dossier for the target entity: "${targetName}".
      Include sections for: Alias Analysis, Digital Footprint Scan, Potential Vulnerabilities, and Social Graph Mapping. 
      Format it in a clean, professional intelligence report layout with realistic, analytical phrasing. Add a disclaimer at the end stating this is simulated OSINT data for analysis.`;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      setReport(text);
    } catch (err) {
      console.error(err);
      setError(
        err.message ||
          'Failed to generate report. Check your API key or connection.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      {/* Header */}
      <header className="app-header">
        <div className="header-title">
          <Eye className="eye-icon animate-pulse" />
          <h1>EYES-SPIES</h1>
          <span className="badge">OSINT v1.0</span>
        </div>
        <p className="header-subtitle">
          Simulated Digital Footprint & Intelligence Gathering Engine
        </p>
      </header>

      {/* Main Panel */}
      <main className="main-content">
        <div className="control-panel">
          <div className="panel-header">
            <Terminal size={18} />
            <h2>Investigation Parameters</h2>
          </div>

          <form onSubmit={generateOSINTReport} className="config-form">
            <div className="input-group">
              <label>Gemini API Key</label>
              <input
                type="password"
                placeholder="AIzaSy..."
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
              />
            </div>

            <div className="input-group">
              <label>Target Identity / Handle</label>
              <div className="search-input-wrapper">
                <Search className="search-inside-icon" size={18} />
                <input
                  type="text"
                  placeholder="e.g., John Doe / @handle"
                  value={targetName}
                  onChange={(e) => setTargetName(e.target.value)}
                />
              </div>
            </div>

            <button type="submit" disabled={loading} className="scan-btn">
              {loading ? (
                <>
                  <div className="spinner"></div>
                  Infiltrating Database...
                </>
              ) : (
                <>
                  <Sparkles size={18} />
                  Initiate Deep Scan
                </>
              )}
            </button>
          </form>

          {error && (
            <div className="error-banner">
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}
        </div>

        {/* Output Dossier */}
        <div className="dossier-panel">
          <div className="panel-header">
            <Sparkles size={18} />
            <h2>Intelligence Output</h2>
          </div>

          {report ? (
            <div className="dossier-report pre-wrap">{report}</div>
          ) : (
            <div className="dossier-placeholder">
              {loading ? (
                <div className="loading-state">
                  <div className="radar"></div>
                  <p>
                    Interpreting public registries, tracking digital nodes, and
                    compiling metadata logs...
                  </p>
                </div>
              ) : (
                <p>
                  Awaiting search target execution parameters. Enter details and
                  trigger "Initiate Deep Scan" above.
                </p>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
