import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import './SeasonalAdvisory.css';

function SeasonalAdvisory({ language }) {
  const [seasonalData, setSeasonalData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchSeasonalAdvisory = useCallback(async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:5000/api/seasonal-advisory', {
        params: { language }
      });
      setSeasonalData(response.data);
      setError(null);
    } catch (err) {
      setError(err.message);
      setSeasonalData(null);
    } finally {
      setLoading(false);
    }
  }, [language]);

  useEffect(() => {
    fetchSeasonalAdvisory();
  }, [fetchSeasonalAdvisory]);

  const content = {
    hi: {
      title: '🌾 मौसमी सलाह',
      season: 'मौसम',
      crops: 'फसलें',
      advisory: 'सलाह',
      bestPractices: 'अच्छी प्रथाएं',
      loading: 'लोड हो रहा है...',
      error: 'डेटा लोड नहीं हो सका'
    },
    bho: {
      title: '🌾 मौसमी सलाह',
      season: 'मौसम',
      crops: 'फसलें',
      advisory: 'सलाह',
      bestPractices: 'अच्छी प्रथाएं',
      loading: 'लोड हो रहा है...',
      error: 'डेटा लोड नहीं हो सका'
    },
    mai: {
      title: '🌾 मौसमी सलाह',
      season: 'मौसम',
      crops: 'फसलें',
      advisory: 'सलाह',
      bestPractices: 'अच्छी प्रथाएं',
      loading: 'लोड हो रहा है...',
      error: 'डेटा लोड नहीं हो सका'
    },
    en: {
      title: '🌾 Seasonal Advisory',
      season: 'Season',
      crops: 'Crops',
      advisory: 'Advisory',
      bestPractices: 'Best Practices',
      loading: 'Loading...',
      error: 'Could not load data'
    }
  };

  const labels = content[language] || content.en;

  // Mock seasonal data if API is unavailable
  const mockData = {
    success: true,
    seasons: [
      {
        name: language === 'hi' ? 'रबी (सर्दी)' : 'Rabi (Winter)',
        crops: language === 'hi' ? ['गेहूँ', 'दाल', 'सरसों'] : ['Wheat', 'Pulses', 'Mustard'],
        timing: language === 'hi' ? 'अक्टूबर - मार्च' : 'October - March',
        advisory: language === 'hi' 
          ? '• सही मिट्टी तैयार करें\n• समय पर बीज बोएं\n• नियमित सिंचाई करें' 
          : '• Prepare soil properly\n• Sow seeds on time\n• Regular irrigation'
      },
      {
        name: language === 'hi' ? 'खरीफ (बारिश)' : 'Kharif (Monsoon)',
        crops: language === 'hi' ? ['चावल', 'मक्का', 'दाल'] : ['Rice', 'Maize', 'Pulses'],
        timing: language === 'hi' ? 'जून - सितंबर' : 'June - September',
        advisory: language === 'hi'
          ? '• जल निकास सुनिश्चित करें\n• कीट नियंत्रण करें\n• नमी बनाए रखें'
          : '• Ensure drainage\n• Control pests\n• Maintain moisture'
      },
      {
        name: language === 'hi' ? 'जायद (गर्मी)' : 'Summer',
        crops: language === 'hi' ? ['प्याज', 'लहसुन', 'मिर्च'] : ['Onion', 'Garlic', 'Chilli'],
        timing: language === 'hi' ? 'मार्च - जून' : 'March - June',
        advisory: language === 'hi'
          ? '• अधिक पानी दें\n• गीली घास का उपयोग करें\n• कीटों से बचाव करें'
          : '• Increase irrigation\n• Use mulching\n• Protect from pests'
      }
    ]
  };

  const data = seasonalData || mockData;

  if (loading) {
    return <div className="seasonal-advisory-container"><p>{labels.loading}</p></div>;
  }

  if (error && !mockData) {
    return <div className="seasonal-advisory-container"><p>{labels.error}</p></div>;
  }

  return (
    <div className="seasonal-advisory-container">
      <h2>{labels.title}</h2>
      
      <div className="seasons-grid">
        {data.seasons && data.seasons.map((season, index) => (
          <div key={index} className="season-card">
            <div className="season-header">
              <h3>{season.name}</h3>
              <p className="season-timing">⏱️ {season.timing}</p>
            </div>

            <div className="season-content">
              <div className="season-section">
                <h4>{labels.crops}</h4>
                <ul className="crops-list">
                  {season.crops && season.crops.map((crop, i) => (
                    <li key={i}>🌱 {crop}</li>
                  ))}
                </ul>
              </div>

              <div className="season-section">
                <h4>{labels.advisory}</h4>
                <div className="advisory-text">
                  {season.advisory && season.advisory.split('\n').map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="seasonal-tips">
        <h3>💡 {labels.bestPractices}</h3>
        <div className="tips-grid">
          <div className="tip-box">
            <h4>🌍 मिट्टी | Soil</h4>
            <p>{language === 'hi' ? 'हर 2-3 साल में मिट्टी परीक्षण करें' : 'Test soil every 2-3 years'}</p>
          </div>
          <div className="tip-box">
            <h4>💧 पानी | Water</h4>
            <p>{language === 'hi' ? 'ड्रिप सिंचाई से पानी बचाएं' : 'Save water with drip irrigation'}</p>
          </div>
          <div className="tip-box">
            <h4>🪲 कीट | Pests</h4>
            <p>{language === 'hi' ? 'नीम का तेल का उपयोग करें' : 'Use neem oil for pests'}</p>
          </div>
          <div className="tip-box">
            <h4>🥗 खाद | Fertilizer</h4>
            <p>{language === 'hi' ? 'जैविक खाद को प्राथमिकता दें' : 'Prefer organic fertilizers'}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SeasonalAdvisory;
