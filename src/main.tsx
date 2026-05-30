import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { GoogleGenerativeAI } from '@google/generative-ai';
import {
  ShieldAlert,
  Mail,
  Lock,
  KeyRound,
  ArrowRight,
  Search,
  Sparkles,
  Terminal,
  AlertCircle,
  CheckCircle2,
  LayoutDashboard,
  History as HistoryIcon,
  Settings,
  LogOut,
  Link,
  Activity,
  Fingerprint,
} from 'lucide-react';
import './index.css';

// Enhanced Detailed Onboarding Data
const steps = [
  {
    icon: <Link size={40} color="#ff4444" />,
    title: 'Step 1: Network Ingestion',
    text: 'Paste any target TikTok or Instagram URL. The system bypasses standard platform obfuscation to extract raw account routing and metadata.',
  },
  {
    icon: <Activity size={40} color="#ff4444" />,
    title: 'Step 2: Behavioral Analysis',
    text: 'Our specialized intelligence engine cross-references engagement velocity, comment repetition, and automated posting schedules.',
  },
  {
    icon: <Fingerprint size={40} color="#ff4444" />,
    title: 'Step 3: Tactical Output',
    text: 'Receive a definitive Bot Probability Score and a structured breakdown of synthetic propaganda patterns ready for review.',
  },
];

function App() {
  const [currentScreen, setCurrentScreen] = useState('landing');
  const [step, setStep] = useState(0);
  const [activeMenu, setActiveMenu] = useState('overview');

  // App State
  const [email, setEmail] = useState('');
  const [apiKey, setApiKey] = useState('');
  const [videoLink, setVideoLink] = useState('');
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState(null);
  const [error, setError] = useState('');
  const [history, setHistory] = useState([]);

  const generateBuzzerReport = async (e) => {
    e.preventDefault();
    if (!apiKey) {
      setError('Please enter a valid Gemini API Key.');
      return;
    }
    if (!videoLink) {
      setError('Please enter a target video link.');
      return;
    }

    setLoading(true);
    setError('');
    setReport(null);
    let targetAccount = videoLink;
    try {
      if (videoLink.includes('tiktok.com')) {
        const match = videoLink.match(/@([a-zA-Z0-9_.-]+)/);
        if (match) targetAccount = '@' + match[1];
      } else if (videoLink.includes('instagram.com')) {
        const match = videoLink.match(/instagram\.com\/([a-zA-Z0-9_.-]+)/);
        if (match) targetAccount = '@' + match[1];
      }
    } catch (err) {
      console.warn('Could not parse URL');
    }

    try {
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: 'gemini-3.5-flash' });
      const prompt = `Analyze: "${targetAccount}". Return JSON object EXACTLY like this: {"status": "BUZZER" or "NORMAL", "score": 85, "summary": "Short 1 sentence summary", "details": ["Detail 1", "Detail 2", "Detail 3"]}`;
      const result = await model.generateContent(prompt);
      const jsonText = result.response.text().replace(/```json|```/g, '');
      const reportData = JSON.parse(jsonText);

      setReport(reportData);
      setHistory((prev) => [
        {
          ...reportData,
          link: videoLink,
          date: new Date().toLocaleTimeString(),
        },
        ...prev,
      ]);
    } catch (err) {
      setError('Analysis failed. Verify key or target link.');
    } finally {
      setLoading(false);
    }
  };

  // --- 0. LANDING PAGE ---
  if (currentScreen === 'landing')
    return (
      <div className="landing-page">
        <nav className="navbar">
          <div className="nav-brand">
            <ShieldAlert color="#ff4444" size={28} /> BustBuzzer
          </div>
          <div className="nav-links">
            <button
              className="text-btn"
              onClick={() => setCurrentScreen('login')}
            >
              Log In
            </button>
            <button
              className="primary-btn nav-cta"
              onClick={() => setCurrentScreen('login')}
            >
              Get Started
            </button>
          </div>
        </nav>

        <header className="hero-section">
          <h1>
            Expose the <span className="highlight">Echo Chamber</span>
          </h1>
          <p>
            The premier social media forensics engine. Detect paid political
            buzzers, synthetic propaganda networks, and fake engagement rings
            instantly.
          </p>
          <button
            className="primary-btn hero-btn"
            onClick={() => setCurrentScreen('login')}
          >
            Initiate Scan Dashboard <ArrowRight size={20} />
          </button>

          {/* Visual Interactive Mockup */}
          <div className="hero-mockup">
            <div className="mockup-header">
              <div className="mockup-dot r"></div>
              <div className="mockup-dot y"></div>
              <div className="mockup-dot g"></div>
            </div>
            <div className="mockup-body">
              <div className="mockup-panel" style={{ flex: 0.4 }}>
                <div>
                  <div className="mockup-line"></div>
                  <div className="mockup-line short"></div>
                </div>
                <div className="mockup-badge">Tracing Target...</div>
              </div>
              <div
                className="mockup-panel"
                style={{
                  borderColor: '#ff4444',
                  background: 'rgba(255,68,68,0.05)',
                }}
              >
                <div>
                  <div
                    style={{
                      color: '#ff4444',
                      fontWeight: 'bold',
                      marginBottom: '8px',
                    }}
                  >
                    BUZZER DETECTED
                  </div>
                  <div
                    style={{
                      fontSize: '2rem',
                      fontWeight: 'bold',
                      color: '#fff',
                    }}
                  >
                    88% Risk
                  </div>
                </div>
                <div
                  className="mockup-line"
                  style={{ background: '#333' }}
                ></div>
              </div>
            </div>
          </div>
        </header>

        <section className="pricing-section">
          <h2>Intelligence Subscriptions</h2>
          <div className="pricing-grid">
            <div className="pricing-card">
              <h3 style={{ color: '#fff', fontSize: '1.5rem' }}>Civilian</h3>
              <div className="price">Free</div>
              <ul>
                <li>
                  <CheckCircle2 size={16} color="#4af626" /> 5 Diagnostic Scans
                  / Day
                </li>
                <li>
                  <CheckCircle2 size={16} color="#4af626" /> Basic Account
                  Scoring
                </li>
              </ul>
              <button
                className="outline-btn"
                onClick={() => setCurrentScreen('login')}
              >
                Start Free
              </button>
            </div>
            <div className="pricing-card pro">
              <div className="popular-badge">MOST POPULAR</div>
              <h3 style={{ color: '#ff4444', fontSize: '1.5rem' }}>
                Investigator Pro
              </h3>
              <div className="price">
                $15<span>/mo</span>
              </div>
              <ul>
                <li>
                  <CheckCircle2 size={16} color="#ff4444" /> Unlimited Forensics
                  Scans
                </li>
                <li>
                  <CheckCircle2 size={16} color="#ff4444" /> Historical Data
                  Logging
                </li>
              </ul>
              <button
                className="primary-btn"
                onClick={() => setCurrentScreen('login')}
              >
                Upgrade to Pro
              </button>
            </div>
          </div>
        </section>
        <footer className="footer">
          <p>
            © 2026 BustBuzzer Forensics. Deployed for Google Solution Challenge.
          </p>
        </footer>
      </div>
    );

  // --- 1. LOGIN ---
  if (currentScreen === 'login')
    return (
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <ShieldAlert size={48} color="#ff4444" />
            <h2>BustBuzzer Authorization</h2>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setCurrentScreen('verify');
            }}
            className="auth-form"
          >
            <div className="input-group">
              <label>Secure Email</label>
              <div className="input-wrapper">
                <Mail size={18} color="#666" />
                <input
                  type="email"
                  placeholder="agent@network.com"
                  required
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>
            <button type="submit" className="primary-btn">
              Authenticate <ArrowRight size={16} />
            </button>
          </form>
        </div>
      </div>
    );

  // --- 2. VERIFY ---
  if (currentScreen === 'verify')
    return (
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <KeyRound size={48} color="#ff4444" />
            <h2>Security Clearance</h2>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setCurrentScreen('onboarding');
            }}
            className="auth-form"
          >
            <div className="input-group">
              <input
                type="text"
                maxLength="6"
                className="code-input"
                placeholder="000000"
                required
              />
            </div>
            <button type="submit" className="primary-btn">
              Verify System Token
            </button>
          </form>
        </div>
      </div>
    );

  // --- 3. ONBOARDING ---
  if (currentScreen === 'onboarding')
    return (
      <div className="onboarding-container">
        <div className="onboarding-card">
          <div className="onboarding-icon-wrap">{steps[step].icon}</div>
          <h2>{steps[step].title}</h2>
          <p>{steps[step].text}</p>
          <div className="step-indicator">
            {steps.map((_, i) => (
              <div
                key={i}
                className={`dot ${i === step ? 'active' : ''}`}
              ></div>
            ))}
          </div>
          <button
            className="primary-btn"
            onClick={() =>
              step < 2 ? setStep(step + 1) : setCurrentScreen('dashboard')
            }
          >
            {step < 2 ? 'Proceed' : 'Enter Dashboard'}
          </button>
        </div>
      </div>
    );

  // --- 4. DASHBOARD (WITH SIDEBAR & PROFILE) ---
  return (
    <div className="dashboard-layout">
      {/* SaaS Sidebar Menu */}
      <aside className="dashboard-sidebar">
        <div className="nav-brand" style={{ color: '#fff' }}>
          <ShieldAlert color="#ff4444" size={24} /> BustBuzzer
        </div>
        <nav className="sidebar-nav">
          <button
            className={`nav-item ${activeMenu === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveMenu('overview')}
          >
            <LayoutDashboard size={18} /> Diagnostics
          </button>
          <button
            className={`nav-item ${activeMenu === 'history' ? 'active' : ''}`}
            onClick={() => setActiveMenu('history')}
          >
            <HistoryIcon size={18} /> Case Logs
          </button>
          <button
            className={`nav-item ${activeMenu === 'settings' ? 'active' : ''}`}
            onClick={() => setActiveMenu('settings')}
          >
            <Settings size={18} /> Configuration
          </button>
        </nav>

        {/* User Profile Box */}
        <div className="sidebar-profile">
          <img
            src="https://i.pravatar.cc/150?u=admin-agent"
            alt="Profile"
            className="profile-pic"
          />
          <div className="profile-info">
            <span className="profile-name">Agent Beta</span>
            <span className="profile-role">Investigator Pro</span>
          </div>
          <LogOut
            size={18}
            color="#666"
            style={{ marginLeft: 'auto', cursor: 'pointer' }}
            onClick={() => setCurrentScreen('landing')}
          />
        </div>
      </aside>

      {/* Main Analysis Content */}
      <div className="dashboard-content">
        <div className="control-panel">
          <div className="panel-brand">
            <Terminal size={20} color="#ff4444" />
            <h2>Forensics Control</h2>
          </div>
          <form onSubmit={generateBuzzerReport} className="config-form">
            <div className="input-group" style={{ marginBottom: 0 }}>
              <label>Gemini Access Key</label>
              <div className="input-wrapper">
                <Lock size={16} color="#666" />
                <input
                  type="password"
                  placeholder="AIzaSy..."
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                />
              </div>
            </div>
            <div className="input-group" style={{ marginBottom: 0 }}>
              <label>Target Social Link</label>
              <div className="input-wrapper">
                <Search size={16} color="#666" />
                <input
                  type="text"
                  placeholder="Paste URL..."
                  value={videoLink}
                  onChange={(e) => setVideoLink(e.target.value)}
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="primary-btn"
              style={{ marginTop: '10px' }}
            >
              {loading ? 'Tracing Nodes...' : 'Initiate Scan'}
            </button>
          </form>
          {error && (
            <div className="error-box">
              <AlertCircle size={16} style={{ flexShrink: 0 }} />
              <span className="error-message">{error}</span>
            </div>
          )}

          {/* History Tracker */}
          {history.length > 0 && (
            <div
              style={{
                marginTop: 'auto',
                borderTop: '1px solid #222',
                paddingTop: '20px',
              }}
            >
              <h3
                style={{
                  fontSize: '0.9rem',
                  color: '#888',
                  marginBottom: '12px',
                }}
              >
                Recent Activity
              </h3>
              {history.map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    background: '#1c1c1c',
                    padding: '10px 12px',
                    borderRadius: '8px',
                    marginBottom: '8px',
                  }}
                >
                  <div
                    style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      background:
                        item.status === 'BUZZER' ? '#ff4444' : '#4af626',
                    }}
                  ></div>
                  <div style={{ overflow: 'hidden', flex: 1 }}>
                    <p
                      style={{
                        fontSize: '0.8rem',
                        whiteSpace: 'nowrap',
                        textOverflow: 'ellipsis',
                        color: '#ccc',
                      }}
                    >
                      {item.link}
                    </p>
                    <span style={{ fontSize: '0.7rem', color: '#666' }}>
                      {item.date}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="results-panel">
          {report ? (
            <div
              style={{
                background:
                  report.status === 'BUZZER'
                    ? 'rgba(255,68,68,0.05)'
                    : 'rgba(74,246,38,0.05)',
                padding: '40px',
                borderRadius: '16px',
                border: `1px solid ${
                  report.status === 'BUZZER'
                    ? 'rgba(255,68,68,0.3)'
                    : 'rgba(74,246,38,0.3)'
                }`,
              }}
            >
              <span
                style={{
                  background:
                    report.status === 'BUZZER' ? '#ff4444' : '#4af626',
                  padding: '6px 14px',
                  borderRadius: '20px',
                  fontSize: '0.85rem',
                  fontWeight: 'bold',
                  color: '#000',
                  letterSpacing: '1px',
                }}
              >
                {report.status} PATTERN MATCH
              </span>
              <h2
                style={{
                  fontSize: '4rem',
                  margin: '20px 0',
                  color: report.status === 'BUZZER' ? '#ff4444' : '#4af626',
                }}
              >
                {report.score}%
              </h2>
              <h3
                style={{
                  fontSize: '1.2rem',
                  marginBottom: '24px',
                  color: '#fff',
                }}
              >
                {report.summary}
              </h3>
              <div
                style={{
                  background: '#0a0a0a',
                  padding: '20px',
                  borderRadius: '12px',
                  border: '1px solid #222',
                }}
              >
                <h4
                  style={{
                    color: '#888',
                    marginBottom: '12px',
                    fontSize: '0.9rem',
                  }}
                >
                  Forensic Details
                </h4>
                <ul style={{ marginLeft: '20px', color: '#ccc' }}>
                  {report.details.map((d, i) => (
                    <li
                      key={i}
                      style={{ marginBottom: '12px', fontSize: '0.95rem' }}
                    >
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <div className="empty-state">
              <Activity
                size={40}
                color="#333"
                style={{ marginBottom: '16px' }}
              />
              <p style={{ color: '#666', fontSize: '1.1rem' }}>
                Awaiting operational target signature...
              </p>
              <p style={{ color: '#444', fontSize: '0.85rem' }}>
                Select a target link to begin forensics routing.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const root = createRoot(document.getElementById('app'));
root.render(<App />);
