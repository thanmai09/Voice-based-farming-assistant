import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './FarmerTips.css';

function FarmerTips({ language }) {
  const [tips, setTips] = useState([]);
  const [loading, setLoading] = useState(true);

  const titles = {
    hi: '💡 किसान के सुझाव | Farmer Tips',
    bho: '💡 किसान के सुझाव | Farmer Tips',
    mai: '💡 किसान के सुझाव | Farmer Tips'
  };

  const fetchTips = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`http://localhost:5000/api/farmer/tips/${language}`);
      setTips(res.data.tips);
    } catch (error) {
      console.error('Tips fetch error:', error);
      setTips([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTips();
  }, [language]);

  if (loading) {
    return <div className="farmer-tips"><p>लोड हो रहा है...</p></div>;
  }

  return (
    <div className="farmer-tips">
      <h2>{titles[language]}</h2>
      <p className="subtitle">दैनिक कृषि सुझाव | Daily Agricultural Tips</p>

      <div className="tips-container">
        {tips.map((tip, index) => (
          <div key={index} className="tip-card">
            <div className="tip-number">{index + 1}</div>
            <p className="tip-text">{tip}</p>
          </div>
        ))}
      </div>

      <div className="tips-footer">
        <p>✨ नई जानकारी के लिए नियमित रूप से जांचें | Check regularly for new information</p>
      </div>
    </div>
  );
}

export default FarmerTips;
