import React, { useState } from 'react';
import axios from 'axios';
import './AdvisoryPanel.css';

function AdvisoryPanel({ language }) {
  const [cropName, setCropName] = useState('wheat');
  const [pestName, setPestName] = useState('armyworm');
  const [advisory, setAdvisory] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('crop');

  const labels = {
    hi: { select: 'चुनें', crop: 'फसल', pest: 'कीट', fetch: 'सलाह प्राप्त करें', name: 'नाम', season: 'मौसम', watering: 'सिंचाई', fertilizer: 'खाद', pestControl: 'कीट नियंत्रण' },
    bho: { select: 'चुनल', crop: 'फसल', pest: 'कीट', fetch: 'सलाह लउल', name: 'नाम', season: 'मौसम', watering: 'पानी', fertilizer: 'खाद', pestControl: 'कीट' },
    mai: { select: 'चुनू', crop: 'फसल', pest: 'कीट', fetch: 'सलाह लि', name: 'नाम', season: 'मौसम', watering: 'सिंचाई', fertilizer: 'खाद', pestControl: 'कीट' }
  };

  const label = labels[language];

  const crops = ['wheat', 'rice', 'sugarcane'];
  const pests = ['armyworm', 'leafblight', 'powderymildew'];

  const fetchAdvisory = async () => {
    setLoading(true);
    try {
      let res;
      if (activeTab === 'crop') {
        res = await axios.post('http://localhost:5000/api/advisory/crop', {
          cropName: cropName,
          language: language
        });
      } else {
        res = await axios.post('http://localhost:5000/api/advisory/pest-control', {
          pest: pestName,
          language: language
        });
      }
      setAdvisory(res.data);
    } catch (error) {
      setAdvisory({ error: 'Error fetching advisory' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="advisory-panel">
      <h2>📚 कृषि सलाह | Agricultural Advisory</h2>

      <div className="advisory-tabs">
        <button
          className={`tab-btn ${activeTab === 'crop' ? 'active' : ''}`}
          onClick={() => setActiveTab('crop')}
        >
          🌾 {label.crop}
        </button>
        <button
          className={`tab-btn ${activeTab === 'pest' ? 'active' : ''}`}
          onClick={() => setActiveTab('pest')}
        >
          🐛 {label.pest}
        </button>
      </div>

      <div className="advisory-content">
        {activeTab === 'crop' ? (
          <div className="selector-group">
            <label>{label.crop}:</label>
            <select value={cropName} onChange={(e) => setCropName(e.target.value)}>
              {crops.map(crop => (
                <option key={crop} value={crop}>
                  {crop.charAt(0).toUpperCase() + crop.slice(1)}
                </option>
              ))}
            </select>
          </div>
        ) : (
          <div className="selector-group">
            <label>{label.pest}:</label>
            <select value={pestName} onChange={(e) => setPestName(e.target.value)}>
              {pests.map(pest => (
                <option key={pest} value={pest}>
                  {pest.charAt(0).toUpperCase() + pest.slice(1)}
                </option>
              ))}
            </select>
          </div>
        )}

        <button onClick={fetchAdvisory} disabled={loading} className="fetch-btn">
          {loading ? '⏳ प्राप्त कर रहे हैं...' : `📋 ${label.fetch}`}
        </button>

        {advisory && (
          <div className="advisory-result">
            {advisory.error ? (
              <p className="error">{advisory.error}</p>
            ) : (
              <div className="advisory-details">
                <h3>{activeTab === 'crop' ? advisory.crop : advisory.pest}</h3>
                {activeTab === 'crop' && advisory.advisory && (
                  <div className="details-grid">
                    <div className="detail-item">
                      <span className="detail-label">{label.name}:</span>
                      <p>{advisory.advisory.name}</p>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">{label.season}:</span>
                      <p>{advisory.advisory.season}</p>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">{label.watering}:</span>
                      <p>{advisory.advisory.watering}</p>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">{label.fertilizer}:</span>
                      <p>{advisory.advisory.fertilizer}</p>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">{label.pestControl}:</span>
                      <p>{advisory.advisory.pestControl}</p>
                    </div>
                  </div>
                )}
                {activeTab === 'pest' && advisory.control && (
                  <div className="detail-item">
                    <span className="detail-label">{label.pestControl}:</span>
                    <p>{advisory.control}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default AdvisoryPanel;
