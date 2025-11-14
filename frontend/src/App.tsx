import { useEffect, useState } from 'react';
import './App.css';

interface HealthStatus {
  status: string;
  timestamp: string;
  environment: string;
}

function App() {
  const [health, setHealth] = useState<HealthStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const checkHealth = async () => {
      try {
        const response = await fetch('/api/health');
        if (!response.ok) throw new Error('Health check failed');
        const data = await response.json();
        setHealth(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    };

    checkHealth();
  }, []);

  return (
    <div className="app">
      <header className="header">
        <h1>AI Playground</h1>
        <p>Gemini API Experimentation Platform</p>
      </header>

      <main className="main">
        <section className="section">
          <h2>Backend Status</h2>
          {loading && <p>Loading...</p>}
          {error && <p className="error">Error: {error}</p>}
          {health && (
            <div className="status">
              <p>
                <strong>Status:</strong> {health.status}
              </p>
              <p>
                <strong>Environment:</strong> {health.environment}
              </p>
              <p>
                <strong>Timestamp:</strong> {new Date(health.timestamp).toLocaleString()}
              </p>
            </div>
          )}
        </section>

        <section className="section">
          <h2>Getting Started</h2>
          <ul>
            <li>Backend API: <code>/api</code></li>
            <li>Health Check: <code>/api/health</code></li>
            <li>Gemini Generate: <code>/api/gemini/generate</code></li>
            <li>Gemini Info: <code>/api/gemini/info</code></li>
          </ul>
        </section>
      </main>
    </div>
  );
}

export default App;
