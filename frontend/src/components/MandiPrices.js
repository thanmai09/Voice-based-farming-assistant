import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './MandiPrices.css';

function MandiPrices({ language }) {
  const [prices, setPrices] = useState(null);
  const [loading, setLoading] = useState(true);

  const labels = {
    hi: { crop: 'फसल', price: 'कीमत', market: 'बाजार', updated: 'अपडेट' },
    bho: { crop: 'फसल', price: 'कीमत', market: 'बाजार', updated: 'अपडेट' },
    mai: { crop: 'फसल', price: 'कीमत', market: 'बाजार', updated: 'अपडेट' }
  };

  const label = labels[language];

  useEffect(() => {
    fetchPrices();
  }, []);

  const fetchPrices = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/mandi/prices');
      setPrices(res.data.prices);
    } catch (error) {
      console.error('Price fetch error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="mandi-prices"><p>लोड हो रहा है...</p></div>;
  }

  return (
    <div className="mandi-prices">
      <h2>💰 मंडी कीमतें | Mandi Prices</h2>
      <p className="subtitle">आज की मंडी कीमतें (Today's Market Prices)</p>

      <div className="prices-table-container">
        <table className="prices-table">
          <thead>
            <tr>
              <th>{label.crop}</th>
              <th>{label.price}</th>
              <th>{label.market}</th>
              <th>{label.updated}</th>
            </tr>
          </thead>
          <tbody>
            {prices && Object.entries(prices).map(([crop, data]) => (
              <tr key={crop}>
                <td className="crop-name">{crop.charAt(0).toUpperCase() + crop.slice(1)}</td>
                <td className="price-value">₹{data.price}/{data.unit}</td>
                <td>{data.market}</td>
                <td className="timestamp">{new Date(data.lastUpdated).toLocaleTimeString('hi-IN')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="info-box">
        <h4>📌 नोट:</h4>
        <p>ये कीमतें नमूना हैं। वास्तविक कीमतों के लिए agmarknet.gov.in देखें।</p>
      </div>
    </div>
  );
}

export default MandiPrices;
