import React, { useState, useEffect } from 'react';
import axios from 'axios';
import VoiceInterface from './components/VoiceInterface';
import WeatherSection from './components/WeatherSection';
import MandiPrices from './components/MandiPrices';
import AdvisoryPanel from './components/AdvisoryPanel';
import FarmerTips from './components/FarmerTips';
import SeasonalAdvisory from './components/SeasonalAdvisory';
import './App.css';

function App() {
  const [language, setLanguage] = useState('hi');
  const [backendConnected, setBackendConnected] = useState(false);
  const [activeTab, setActiveTab] = useState('voice');

  useEffect(() => {
    // Check if backend is connected
    axios.get('http://localhost:5000/api/health')
      .then(() => setBackendConnected(true))
      .catch(() => setBackendConnected(false));
  }, []);

  const languageLabels = {
    hi: { name: 'हिंदी', label: 'Hindi' },
    bho: { name: 'भोजपुरी', label: 'Bhojpuri' },
    mai: { name: 'मैथिली', label: 'Maithili' }
  };

  const tabLabels = {
    hi: {
      voice: 'आवाज़',
      weather: 'मौसम',
      prices: 'कीमत',
      advisory: 'सलाह',
      seasonal: 'मौसमी',
      tips: 'सुझाव'
    },
    bho: {
      voice: 'आवाज़',
      weather: 'मौसम',
      prices: 'कीमत',
      advisory: 'सलाह',
      seasonal: 'मौसमी',
      tips: 'सुझाव'
    },
    mai: {
      voice: 'आवाज़',
      weather: 'मौसम',
      prices: 'कीमत',
      advisory: 'सलाह',
      seasonal: 'मौसमी',
      tips: 'सुझाव'
    }
  };

  return (
    <div className="App">
      <header className="app-header">
        <div className="header-content">
          <h1>🚜 कृषि सहायक | Farming Assistant</h1>
          <p>Voice-Based Agricultural Guidance (Multilingual)</p>
        </div>

        <div className="header-controls">
          <div className="language-selector">
            <label>भाषा | Language:</label>
            <select value={language} onChange={(e) => setLanguage(e.target.value)}>
              {Object.entries(languageLabels).map(([code, { name, label }]) => (
                <option key={code} value={code}>
                  {name} ({label})
                </option>
              ))}
            </select>
          </div>
          <div className={`status-indicator ${backendConnected ? 'connected' : 'disconnected'}`}>
            {backendConnected ? '✅ Backend Connected' : '❌ Backend Offline'}
          </div>
        </div>
      </header>

      <nav className="app-tabs">
        {['voice', 'weather', 'prices', 'advisory', 'seasonal', 'tips'].map((tab) => (
          <button
            key={tab}
            className={`tab-button ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tabLabels[language][tab]}
          </button>
        ))}
      </nav>

      <main className="app-main">
        {activeTab === 'voice' && <VoiceInterface language={language} />}
        {activeTab === 'weather' && <WeatherSection language={language} />}
        {activeTab === 'prices' && <MandiPrices language={language} />}
        {activeTab === 'advisory' && <AdvisoryPanel language={language} />}
        {activeTab === 'seasonal' && <SeasonalAdvisory language={language} />}
        {activeTab === 'tips' && <FarmerTips language={language} />}
      </main>

      <footer className="app-footer">
        <p>🌾 Empowering Farmers with Technology | सभी किसानों के लिए जानकारी</p>
        <p style={{ fontSize: '0.9em', marginTop: '0.5em' }}>
          Backend: <code>http://localhost:5000</code> | Frontend: <code>http://localhost:3000</code>
        </p>
      </footer>
    </div>
  );
}

export default App;
