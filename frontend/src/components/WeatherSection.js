import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import './WeatherSection.css';

function WeatherSection({ language }) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedRegion, setSelectedRegion] = useState('Bihar');
  const [forecast, setForecast] = useState([]);

  const labels = {
    hi: {
      title: '🌤️ मौसम की जानकारी',
      region: 'क्षेत्र',
      temp: 'तापमान',
      humidity: 'नमी',
      condition: 'स्थिति',
      wind: 'हवा की गति',
      rainfall: 'वर्षा',
      advisory: 'कृषि सलाह',
      forecast: 'पूर्वानुमान',
      uvIndex: 'UV सूचकांक',
      feelsLike: 'महसूस होता है',
      pressure: 'दबाव',
      visibility: 'दृश्यता',
      soilMoisture: 'मिट्टी की नमी',
      loading: 'लोड हो रहा है...',
      error: 'डेटा लोड नहीं हो सका'
    },
    bho: {
      title: '🌤️ मौसम की जानकारी',
      region: 'क्षेत्र',
      temp: 'तापमान',
      humidity: 'नमी',
      condition: 'स्थिति',
      wind: 'हवा की गति',
      rainfall: 'वर्षा',
      advisory: 'कृषि सलाह',
      forecast: 'पूर्वानुमान',
      uvIndex: 'UV सूचकांक',
      feelsLike: 'महसूस होता है',
      pressure: 'दबाव',
      visibility: 'दृश्यता',
      soilMoisture: 'मिट्टी की नमी',
      loading: 'लोड हो रहा है...',
      error: 'डेटा लोड नहीं हो सका'
    },
    mai: {
      title: '🌤️ मौसम की जानकारी',
      region: 'क्षेत्र',
      temp: 'तापमान',
      humidity: 'नमी',
      condition: 'स्थिति',
      wind: 'हवा की गति',
      rainfall: 'वर्षा',
      advisory: 'कृषि सलाह',
      forecast: 'पूर्वानुमान',
      uvIndex: 'UV सूचकांक',
      feelsLike: 'महसूस होता है',
      pressure: 'दबाव',
      visibility: 'दृश्यता',
      soilMoisture: 'मिट्टी की नमी',
      loading: 'लोड हो रहा है...',
      error: 'डेटा लोड नहीं हो सका'
    },
    en: {
      title: '🌤️ Weather Information',
      region: 'Region',
      temp: 'Temperature',
      humidity: 'Humidity',
      condition: 'Condition',
      wind: 'Wind Speed',
      rainfall: 'Rainfall',
      advisory: 'Agricultural Advisory',
      forecast: 'Forecast',
      uvIndex: 'UV Index',
      feelsLike: 'Feels Like',
      pressure: 'Pressure',
      visibility: 'Visibility',
      soilMoisture: 'Soil Moisture',
      loading: 'Loading...',
      error: 'Could not load data'
    }
  };

  const label = labels[language] || labels.en;
  const regions = ['Bihar', 'Uttar Pradesh', 'Madhya Pradesh', 'Punjab', 'Haryana', 'Maharashtra', 'Karnataka', 'Tamil Nadu'];

  const generateMockWeather = useCallback(() => ({
    temperature: 28,
    feelsLike: 32,
    humidity: 65,
    condition: language === 'hi' ? 'धूप' : 'Sunny',
    windSpeed: 12,
    rainfall: 0,
    uvIndex: 7,
    pressure: 1013,
    visibility: 10,
    soilMoisture: 45
  }), [language]);

  const generateMockForecast = useCallback(() => [
    { day: language === 'hi' ? 'कल' : 'Tomorrow', temp: 30, condition: language === 'hi' ? 'धूप' : 'Sunny' },
    { day: language === 'hi' ? 'परसों' : 'Day After', temp: 27, condition: language === 'hi' ? 'बादल' : 'Cloudy' },
    { day: language === 'hi' ? '3 दिन बाद' : 'In 3 Days', temp: 25, condition: language === 'hi' ? 'बारिश' : 'Rainy' }
  ], [language]);

  const fetchWeather = useCallback(async (region) => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get(`http://localhost:5000/api/weather`, {
        params: { region, language }
      });
      
      if (res.data && res.data.weather) {
        setWeather(res.data.weather);
        setForecast(res.data.forecast || generateMockForecast());
      } else {
        setWeather(generateMockWeather());
        setForecast(generateMockForecast());
      }
    } catch (error) {
      console.error('Weather fetch error:', error);
      setWeather(generateMockWeather());
      setForecast(generateMockForecast());
    } finally {
      setLoading(false);
    }
  }, [language, generateMockForecast, generateMockWeather]);

  useEffect(() => {
    fetchWeather(selectedRegion);
  }, [selectedRegion, language, fetchWeather]);

  const getWeatherIcon = (condition) => {
    const conditionLower = (condition || '').toLowerCase();
    if (conditionLower.includes('rain') || conditionLower.includes('बारिश')) return '🌧️';
    if (conditionLower.includes('cloud') || conditionLower.includes('बादल')) return '☁️';
    if (conditionLower.includes('sun') || conditionLower.includes('धूप')) return '☀️';
    if (conditionLower.includes('fog') || conditionLower.includes('कोहरा')) return '🌫️';
    return '🌤️';
  };

  const getAdvisory = () => {
    if (!weather) return '';
    
    const advisories = {
      hi: {
        hotDay: '🌡️ गर्म दिन है। ज्यादा सिंचाई करें और पौधों को गीली घास से ढकें।',
        rainyDay: '☔ बारिश की संभावना है। कीटनाशक छिड़काव न करें और जल निकास सुनिश्चित करें।',
        cloudyDay: '☁️ बादल वाला दिन। यह बीज बोने के लिए अच्छा है।',
        normalDay: '✅ सामान्य मौसम। खेती की सभी गतिविधियां जारी रखें।',
        dryDay: '🏜️ सूखा मौसम। ड्रिप सिंचाई का उपयोग करें।'
      },
      en: {
        hotDay: '🌡️ Hot day. Increase irrigation and cover plants with mulch.',
        rainyDay: '☔ Rainfall expected. Avoid pesticide spraying and ensure drainage.',
        cloudyDay: '☁️ Cloudy day. Good time for seed sowing.',
        normalDay: '✅ Normal weather. Continue all farming activities.',
        dryDay: '🏜️ Dry weather. Use drip irrigation.'
      }
    };

    const advisorySet = advisories[language] || advisories.en;
    
    if (weather.temperature > 35) return advisorySet.hotDay;
    if (weather.rainfall > 0 || weather.humidity > 80) return advisorySet.rainyDay;
    if (weather.condition.toLowerCase().includes('cloud')) return advisorySet.cloudyDay;
    if (weather.rainfall === 0 && weather.humidity < 40) return advisorySet.dryDay;
    return advisorySet.normalDay;
  };

  if (loading) {
    return (
      <div className="weather-section">
        <h2>{label.title}</h2>
        <div className="loading-spinner">
          <p>{label.loading}</p>
        </div>
      </div>
    );
  }

  if (error && !weather) {
    return (
      <div className="weather-section">
        <h2>{label.title}</h2>
        <div className="error-message">
          <p>{label.error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="weather-section">
      <h2>{label.title}</h2>

      {/* Region Selector */}
      <div className="region-selector">
        <label>{label.region}:</label>
        <select value={selectedRegion} onChange={(e) => setSelectedRegion(e.target.value)}>
          {regions.map(region => (
            <option key={region} value={region}>{region}</option>
          ))}
        </select>
      </div>

      {/* Current Weather Cards */}
      {weather && (
        <>
          <div className="current-weather">
            <div className="weather-header">
              <div className="weather-icon-large">
                {getWeatherIcon(weather.condition)}
              </div>
              <div className="weather-main-info">
                <p className="weather-temp">{weather.temperature}°C</p>
                <p className="weather-condition">{weather.condition}</p>
                <p className="feels-like">{label.feelsLike}: {weather.feelsLike}°C</p>
              </div>
            </div>
          </div>

          {/* Weather Details Grid */}
          <div className="weather-cards">
            <div className="weather-card">
              <span className="weather-icon">💧</span>
              <span className="weather-label">{label.humidity}</span>
              <p className="weather-value">{weather.humidity}%</p>
            </div>
            <div className="weather-card">
              <span className="weather-icon">💨</span>
              <span className="weather-label">{label.wind}</span>
              <p className="weather-value">{weather.windSpeed} km/h</p>
            </div>
            <div className="weather-card">
              <span className="weather-icon">🌧️</span>
              <span className="weather-label">{label.rainfall}</span>
              <p className="weather-value">{weather.rainfall} mm</p>
            </div>
            <div className="weather-card">
              <span className="weather-icon">☀️</span>
              <span className="weather-label">{label.uvIndex}</span>
              <p className="weather-value">{weather.uvIndex}</p>
            </div>
            <div className="weather-card">
              <span className="weather-icon">📊</span>
              <span className="weather-label">{label.pressure}</span>
              <p className="weather-value">{weather.pressure} hPa</p>
            </div>
            <div className="weather-card">
              <span className="weather-icon">👁️</span>
              <span className="weather-label">{label.visibility}</span>
              <p className="weather-value">{weather.visibility} km</p>
            </div>
            <div className="weather-card">
              <span className="weather-icon">🌱</span>
              <span className="weather-label">{label.soilMoisture}</span>
              <p className="weather-value">{weather.soilMoisture}%</p>
            </div>
          </div>

          {/* Agricultural Advisory */}
          <div className="agricultural-advisory">
            <h3>{label.advisory}</h3>
            <div className="advisory-box">
              <p>{getAdvisory()}</p>
            </div>
          </div>

          {/* Forecast */}
          <div className="forecast-section">
            <h3>{label.forecast}</h3>
            <div className="forecast-cards">
              {forecast.map((day, index) => (
                <div key={index} className="forecast-card">
                  <p className="forecast-day">{day.day}</p>
                  <p className="forecast-icon">{getWeatherIcon(day.condition)}</p>
                  <p className="forecast-temp">{day.temp}°C</p>
                  <p className="forecast-condition">{day.condition}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Farming Tips Based on Weather */}
          <div className="weather-tips">
            <h3>💡 {language === 'hi' ? 'मौसम के अनुसार सुझाव' : 'Weather-Based Tips'}</h3>
            <div className="tips-content">
              {weather.humidity > 80 && (
                <div className="tip-item">
                  <span>💧</span>
                  <p>{language === 'hi' ? 'उच्च नमी: कवक रोग की जांच करें' : 'High Humidity: Check for fungal diseases'}</p>
                </div>
              )}
              {weather.temperature > 35 && (
                <div className="tip-item">
                  <span>🌡️</span>
                  <p>{language === 'hi' ? 'अत्यधिक गर्मी: गीली घास का उपयोग करें' : 'High Heat: Use mulching'}</p>
                </div>
              )}
              {weather.windSpeed > 20 && (
                <div className="tip-item">
                  <span>💨</span>
                  <p>{language === 'hi' ? 'तेज हवा: फसलों को सहारा दें' : 'Strong Wind: Support crops'}</p>
                </div>
              )}
              {weather.rainfall === 0 && weather.humidity < 40 && (
                <div className="tip-item">
                  <span>💧</span>
                  <p>{language === 'hi' ? 'सूखी स्थिति: ड्रिप सिंचाई करें' : 'Dry: Use drip irrigation'}</p>
                </div>
              )}
              {weather.uvIndex > 6 && (
                <div className="tip-item">
                  <span>☀️</span>
                  <p>{language === 'hi' ? 'उच्च UV: छाया में काम करें' : 'High UV: Work in shade'}</p>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default WeatherSection;
