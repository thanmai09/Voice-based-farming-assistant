const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const axios = require('axios');
require('dotenv').config();

const app = express();
const GEMINI_API_KEY = 'AIzaSyCXvZGp45cdWUr0c1WyNmqPKKiPOTML14Q';
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// ==================== AGRICULTURAL KNOWLEDGE BASE ====================

// Comprehensive Agricultural Advisory Database
const agriculturalAdvisory = {
  hi: {
    crops: {
      wheat: {
        name: 'गेहूँ',
        season: 'सर्दी (अक्टूबर-मार्च)',
        bestTime: 'सितंबर-नवंबर में बीज बोएं',
        watering: 'बुवाई के 21-25 दिन बाद पहली सिंचाई, फिर 20-25 दिन के अंतराल पर 4-5 सिंचाई करें',
        fertilizer: 'यूरिया 120kg, DAP 60kg, पोटाश 40kg प्रति हेक्टेयर',
        pestControl: 'शूट फ्लाई के लिए नीम का तेल 5% का छिड़काव करें। थ्रिप्स के लिए क्विनॉलफॉस 25% EC का छिड़काव करें',
        yield: 'सही तरीके से खेती करने पर 50-60 क्विंटल/हेक्टेयर उपज मिल सकती है',
        soilType: 'दोमट और बलुई दोमट मिट्टी सर्वोत्तम है'
      },
      rice: {
        name: 'चावल',
        season: 'बारिश (जून-अक्टूबर)',
        bestTime: 'मई-जून में नर्सरी तैयार करें, जुलाई में रोपाई करें',
        watering: 'खेत में हमेशा 5-10cm पानी रखें। रोपाई के बाद नियमित सिंचाई करें',
        fertilizer: 'यूरिया 100kg, DAP 50kg, पोटाश 40kg प्रति हेक्टेयर',
        pestControl: 'तना बेधक के लिए ट्राइकोडर्मा का उपयोग करें। लीफ फोल्डर के लिए बीटी कीटनाशक का छिड़काव करें',
        yield: 'अच्छी खेती से 50-55 क्विंटल/हेक्टेयर उपज मिल सकती है',
        soilType: 'चिकनी और दोमट मिट्टी उपयुक्त है'
      },
      sugarcane: {
        name: 'गन्ना',
        season: 'साल भर (10-12 महीने)',
        bestTime: 'सितंबर-नवंबर में बीज बोएं',
        watering: 'गर्मी में 7 दिन के अंतराल पर, सर्दी में 10-15 दिन के अंतराल पर सिंचाई करें',
        fertilizer: 'नाइट्रोजन 200kg, DAP 80kg, पोटाश 80kg प्रति हेक्टेयर',
        pestControl: 'तना बेधक के लिए ट्राइकोडर्मा और त्रिकोग्रामा का उपयोग करें',
        yield: '70-80 टन/हेक्टेयर उपज प्राप्त की जा सकती है',
        soilType: 'गहरी दोमट और चिकनी मिट्टी सर्वोत्तम है'
      },
      potato: {
        name: 'आलू',
        season: 'सर्दी (अक्टूबर-मार्च)',
        bestTime: 'सितंबर-नवंबर में बीज दर 25kg/हेक्टेयर के साथ बोएं',
        watering: 'बुवाई के 20-25 दिन बाद पहली सिंचाई, फिर 10-15 दिन के अंतराल पर सिंचाई करें',
        fertilizer: 'यूरिया 150kg, DAP 100kg, पोटाश 100kg प्रति हेक्टेयर',
        pestControl: 'पछुआ (लेट ब्लाइट) के लिए बोर्डो मिश्रण 1% का छिड़काव करें',
        yield: '25-30 टन/हेक्टेयर उपज संभव है',
        soilType: 'बलुई दोमट और दोमट मिट्टी उपयुक्त है'
      },
      onion: {
        name: 'प्याज',
        season: 'सर्दी (सितंबर-मई)',
        bestTime: 'जून-जुलाई में नर्सरी में बीज बोएं, सितंबर-अक्टूबर में रोपाई करें',
        watering: 'गर्मी में 5-7 दिन, सर्दी में 15-20 दिन के अंतराल पर सिंचाई करें',
        fertilizer: 'यूरिया 120kg, DAP 80kg, पोटाश 60kg प्रति हेक्टेयर',
        pestControl: 'थ्रिप्स के लिए इमिडाक्लोप्रिड 17.8SL 70-80 ml/हेक्टेयर का छिड़काव करें',
        yield: '30-40 टन/हेक्टेयर उपज प्राप्त की जा सकती है',
        soilType: 'बलुई दोमट और दोमट मिट्टी सर्वोत्तम है'
      },
      tomato: {
        name: 'टमाटर',
        season: 'साल भर (मुख्यतः गर्मी-सर्दी)',
        bestTime: 'जुलाई-अगस्त में गर्मी के लिए नर्सरी, दिसंबर-जनवरी में सर्दी के लिए',
        watering: 'गर्मी में 3-4 दिन, सर्दी में 7-10 दिन के अंतराल पर सिंचाई करें',
        fertilizer: 'यूरिया 200kg, DAP 100kg, पोटाश 100kg प्रति हेक्टेयर',
        pestControl: 'फ्रूट बोरर के लिए कार्बेरिल 50WP 1.5kg/हेक्टेयर का छिड़काव करें',
        yield: '40-60 टन/हेक्टेयर उपज संभव है',
        soilType: 'दोमट और बलुई दोमट मिट्टी उपयुक्त है'
      },
      cotton: {
        name: 'कपास',
        season: 'गर्मी (अप्रैल-जनवरी)',
        bestTime: 'अप्रैल-मई में बीज बोएं',
        watering: 'बुवाई के 45-50 दिन बाद पहली सिंचाई, फिर 15-20 दिन के अंतराल पर',
        fertilizer: 'यूरिया 150kg, DAP 80kg, पोटाश 60kg प्रति हेक्टेयर',
        pestControl: 'गुलाबी सुंडी के लिए क्विनॉलफॉस 25% EC 1000ml/हेक्टेयर का छिड़काव करें',
        yield: '15-20 क्विंटल/हेक्टेयर उपज प्राप्त की जा सकती है',
        soilType: 'दोमट और दोमट बलुई मिट्टी सर्वोत्तम है'
      },
      sugarbeet: {
        name: 'शुगरबीट',
        season: 'सर्दी (सितंबर-मार्च)',
        bestTime: 'सितंबर-अक्टूबर में बीज बोएं',
        watering: 'बुवाई के 20-25 दिन बाद पहली सिंचाई, फिर 15 दिन के अंतराल पर',
        fertilizer: 'यूरिया 180kg, DAP 100kg, पोटाश 80kg प्रति हेक्टेयर',
        pestControl: 'पत्ती भेदक के लिए डेल्टामेथ्रिन 2.8 EC 750ml/हेक्टेयर का छिड़काव करें',
        yield: '50-60 टन/हेक्टेयर उपज संभव है',
        soilType: 'दोमट और बलुई दोमट मिट्टी उपयुक्त है'
      }
    },
    pestControl: {
      armyworm: 'नीम का तेल 5% का छिड़काव करें, या क्विनॉलफॉस 25% EC 1000ml/हेक्टेयर का उपयोग करें। प्रभावित पत्तियों को हाथ से निकालें',
      leafblight: 'बोर्डो मिश्रण 1% का छिड़काव करें। रोग ग्रस्त पत्तियों को निकालकर जला दें',
      powderymildew: 'सल्फर 500kg/हेक्टेयर का छिड़काव करें। सही हवा संचार सुनिश्चित करें',
      stemrot: 'ट्राइकोडर्मा 10^7 CFU/ml 5kg/हेक्टेयर का प्रयोग करें। खेत से संक्रमित पौधों को निकालें',
      fruitborer: 'कार्बेरिल 50WP 1.5kg/हेक्टेयर का छिड़काव करें। फेरोमोन ट्रैप 25/हेक्टेयर लगाएं',
      thrips: 'इमिडाक्लोप्रिड 17.8SL 70-80ml/हेक्टेयर का छिड़काव करें। खरपतवार नियंत्रण करें',
      whitefly: 'नीम का तेल 3% का छिड़काव करें। पीले स्टिकी ट्रैप 6-8/हेक्टेयर लगाएं',
      leafhopper: 'डेल्टामेथ्रिन 2.8 EC 750ml/हेक्टेयर का छिड़काव करें'
    },
    soilPreparation: {
      description: 'खेत की तैयारी कृषि का सबसे महत्वपूर्ण काम है',
      steps: '1. खरपतवार निकालें 2. गहरी जुताई करें 3. समतल करें 4. जैव खाद मिलाएं (5-10 टन/हेक्टेयर) 5. नमी बनाए रखें'
    },
    irrigation: {
      drip: 'ड्रिप सिंचाई से 40-60% पानी बचाया जा सकता है और उपज 20-30% बढ़ती है',
      sprinkler: 'स्प्रिंकलर सिंचाई असमान जमीन के लिए उपयुक्त है',
      flood: 'बाढ़ सिंचाई पारंपरिक लेकिन अधिक पानी की आवश्यकता होती है'
    },
    fertilizers: {
      urea: 'नाइट्रोजन का स्रोत, पत्तियों की वृद्धि बढ़ाता है। 46% नाइट्रोजन होता है',
      dap: 'डाइअमोनियम फॉस्फेट, फूल और फल के विकास में सहायक। 46% P2O5 होता है',
      potash: 'पोटेशियम, पौधों की कठोरता और रोग प्रतिरोध क्षमता बढ़ाता है',
      neem: 'जैव खाद, कीटनाशक गुण होते हैं और मिट्टी को पोषक बनाती है'
    },
    tips: [
      'खेत तैयारी के समय खरपतवार को पूरी तरह निकाल दें',
      'बीज उपचार से बीज जनित रोग से बचा जा सकता है',
      'जैव खाद का उपयोग मिट्टी की उर्वरता बढ़ाता है',
      'सिंचाई का समय मिट्टी की नमी के अनुसार तय करें',
      'कृषि विशेषज्ञ की सलाह लें संदेह में',
      'सही समय पर कीटनाशक का उपयोग करें',
      'खेत में स्वच्छता बनाए रखें',
      'बीज की अच्छी गुणवत्ता चुनें'
    ]
  }
};

// ==================== MOCK DATA FOR APIS ====================

// Region coordinates for weather API
const regionCoordinates = {
  'Bihar': { lat: 25.5941, lon: 85.1376 },
  'Uttar Pradesh': { lat: 26.8467, lon: 80.9462 },
  'Uttarakhand': { lat: 30.0668, lon: 79.0193 },
  'Punjab': { lat: 31.1471, lon: 75.3412 },
  'Haryana': { lat: 29.0588, lon: 77.0745 },
  'Rajasthan': { lat: 27.5922, lon: 75.9250 },
  'Gujarat': { lat: 22.2587, lon: 71.1924 },
  'Madhya Pradesh': { lat: 22.9375, lon: 78.6553 }
};

// Function to fetch real weather data from Open-Meteo API
async function getRealWeather(region) {
  try {
    const coords = regionCoordinates[region];
    if (!coords) return null;
    
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lon}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=IST`;
    
    const response = await axios.get(url);
    const current = response.data.current;
    
    // Weather code descriptions
    const weatherCodes = {
      0: 'Clear sky',
      1: 'Mainly clear',
      2: 'Partly cloudy',
      3: 'Overcast',
      45: 'Foggy',
      48: 'Depositing rime fog',
      51: 'Light drizzle',
      53: 'Moderate drizzle',
      55: 'Dense drizzle',
      61: 'Slight rain',
      63: 'Moderate rain',
      65: 'Heavy rain',
      71: 'Slight snow',
      73: 'Moderate snow',
      75: 'Heavy snow',
      77: 'Snow grains',
      80: 'Slight rain showers',
      81: 'Moderate rain showers',
      82: 'Violent rain showers',
      85: 'Slight snow showers',
      86: 'Heavy snow showers',
      95: 'Thunderstorm',
      96: 'Thunderstorm with slight hail',
      99: 'Thunderstorm with heavy hail'
    };
    
    return {
      temperature: current.temperature_2m,
      humidity: current.relative_humidity_2m,
      condition: weatherCodes[current.weather_code] || 'Unknown',
      windSpeed: current.wind_speed_10m
    };
  } catch (error) {
    console.error('Error fetching weather:', error.message);
    return null;
  }
}

// Mock Weather Data
const mockWeatherData = {
  Bihar: { temperature: 28, humidity: 65, windSpeed: 12, rainfall: 0, condition: 'Sunny', uvIndex: 7, pressure: 1013, visibility: 10, soilMoisture: 45 },
  'Uttar Pradesh': { temperature: 30, humidity: 60, windSpeed: 10, rainfall: 0, condition: 'Clear', uvIndex: 8, pressure: 1012, visibility: 12, soilMoisture: 50 },
  'Madhya Pradesh': { temperature: 32, humidity: 55, windSpeed: 8, rainfall: 0, condition: 'Sunny', uvIndex: 8, pressure: 1013, visibility: 11, soilMoisture: 40 },
  Punjab: { temperature: 25, humidity: 70, windSpeed: 15, rainfall: 0, condition: 'Partly Cloudy', uvIndex: 6, pressure: 1014, visibility: 10, soilMoisture: 60 },
  Haryana: { temperature: 26, humidity: 68, windSpeed: 12, rainfall: 0, condition: 'Cloudy', uvIndex: 5, pressure: 1014, visibility: 9, soilMoisture: 55 },
  Maharashtra: { temperature: 29, humidity: 62, windSpeed: 11, rainfall: 2, condition: 'Partly Cloudy', uvIndex: 7, pressure: 1013, visibility: 10, soilMoisture: 48 },
  Karnataka: { temperature: 31, humidity: 58, windSpeed: 9, rainfall: 0, condition: 'Sunny', uvIndex: 8, pressure: 1012, visibility: 11, soilMoisture: 45 },
  'Tamil Nadu': { temperature: 33, humidity: 64, windSpeed: 14, rainfall: 1, condition: 'Sunny', uvIndex: 9, pressure: 1013, visibility: 10, soilMoisture: 52 }
};

// Mock Mandi Prices (Agricultural Market Prices)
const mockMandiPrices = {
  wheat: { price: 2400, unit: 'per quintal', market: 'Bijnor Mandi', lastUpdated: new Date(), trend: 'stable' },
  rice: { price: 4000, unit: 'per quintal', market: 'Chhapra Mandi', lastUpdated: new Date(), trend: 'up' },
  sugarcane: { price: 420, unit: 'per quintal', market: 'Hapur Mandi', lastUpdated: new Date(), trend: 'stable' },
  potato: { price: 2000, unit: 'per quintal', market: 'Agra Mandi', lastUpdated: new Date(), trend: 'down' },
  onion: { price: 1800, unit: 'per quintal', market: 'Nashik Mandi', lastUpdated: new Date(), trend: 'down' },
  tomato: { price: 2200, unit: 'per quintal', market: 'Vashi Mandi', lastUpdated: new Date(), trend: 'up' },
  cotton: { price: 5200, unit: 'per quintal', market: 'Indore Mandi', lastUpdated: new Date(), trend: 'stable' },
  sugarbeet: { price: 4500, unit: 'per quintal', market: 'Muzaffarnagar Mandi', lastUpdated: new Date(), trend: 'stable' }
};

// ==================== ROUTES ====================

// Health Check
app.get('/', (req, res) => {
  res.json({
    message: 'Voice-Based Farming Assistant Backend',
    status: 'running',
    version: '1.0.0',
    languages: ['Hindi', 'Bhojpuri', 'Maithili'],
    features: ['Weather', 'Mandi Prices', 'Agricultural Advisory', 'Pest Control']
  });
});

// Health Endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

// ==================== WEATHER API ====================

app.get('/api/weather/:region', (req, res) => {
  const { region } = req.params;
  const weather = mockWeatherData[region];

  if (!weather) {
    return res.status(404).json({
      error: 'Region not found',
      availableRegions: Object.keys(mockWeatherData)
    });
  }

  res.json({
    success: true,
    region: region,
    weather: weather,
    timestamp: new Date().toISOString()
  });
});

app.get('/api/weather', (req, res) => {
  res.json({
    success: true,
    data: mockWeatherData,
    timestamp: new Date().toISOString()
  });
});

// ==================== MANDI PRICES API ====================

app.get('/api/mandi/prices/:crop', (req, res) => {
  const crop = req.params.crop.toLowerCase();
  const cropData = mockMandiPrices[crop];

  if (!cropData) {
    return res.status(404).json({
      error: 'Crop not found',
      availableCrops: Object.keys(mockMandiPrices)
    });
  }

  res.json({
    success: true,
    crop: crop,
    price: cropData,
    timestamp: new Date().toISOString()
  });
});

app.get('/api/mandi/prices', (req, res) => {
  res.json({
    success: true,
    prices: mockMandiPrices,
    timestamp: new Date().toISOString()
  });
});

// ==================== AGRICULTURAL ADVISORY API ====================

app.post('/api/advisory/crop', (req, res) => {
  const { cropName, language = 'hi' } = req.body;

  const langData = agriculturalAdvisory[language];
  if (!langData) {
    return res.status(400).json({ error: 'Language not supported. Use: hi, bho, mai' });
  }

  const cropData = langData.crops[cropName?.toLowerCase()];
  if (!cropData) {
    return res.status(404).json({
      error: 'Crop information not found',
      availableCrops: Object.keys(langData.crops)
    });
  }

  res.json({
    success: true,
    crop: cropName,
    language: language,
    advisory: cropData,
    timestamp: new Date().toISOString()
  });
});

app.post('/api/advisory/pest-control', (req, res) => {
  const { pest, language = 'hi' } = req.body;

  const langData = agriculturalAdvisory[language];
  if (!langData) {
    return res.status(400).json({ error: 'Language not supported. Use: hi, bho, mai' });
  }

  const pestData = langData.pestControl[pest?.toLowerCase()];
  if (!pestData) {
    return res.status(404).json({
      error: 'Pest control information not found',
      availablePests: Object.keys(langData.pestControl)
    });
  }

  res.json({
    success: true,
    pest: pest,
    language: language,
    control: pestData,
    timestamp: new Date().toISOString()
  });
});

// ==================== VOICE PROCESSING API ====================

app.post('/api/voice/process', async (req, res) => {
  const { text, language = 'hi' } = req.body;

  if (!text) {
    return res.status(400).json({ error: 'No text provided' });
  }

  // Intent detection (now async to handle weather API)
  let response = await processVoiceCommand(text, language);

  res.json({
    success: true,
    input: text,
    language: language,
    response: response,
    timestamp: new Date().toISOString()
  });
});

// INTENT-RESPONSE MAPPING FOR RELIABLE FARMING ASSISTANT
const intentResponses = {
  // CROP & FARMING INTENTS
  crop_sandy_soil: {
    hi: '🌾 बलुई मिट्टी में गर्मी में सबसे अच्छी फसलें हैं:\n\n✅ मूंगफली\n✅ तरबूज\n✅ खरबूजा\n✅ बाजरा\n\nये फसलें कम पानी की जरूरत होती हैं और अच्छी तरह सूखी मिट्टी में उगाई जा सकती हैं।',
    en: 'For sandy soil in summer, the best crops are:\n\n✅ Groundnut\n✅ Watermelon\n✅ Muskmelon\n✅ Bajra (Pearl Millet)\n\nThese crops require less water and grow well in well-drained soil.'
  },
  crop_wheat_time: {
    hi: '🌾 गेहूँ बोने का सही समय:\n\n📅 अक्टूबर से मध्य नवंबर तक\n\n✅ सही समय पर बीज बोने से:\n• अच्छा अंकुरण होता है\n• बेहतर उपज मिलती है\n• 50-60 क्विंटल/हेक्टेयर तक पैदावार हो सकती है',
    en: '🌾 Best time to sow wheat:\n\n📅 Mid-October to Mid-November\n\n✅ Timely sowing helps in:\n• Better germination\n• Higher yield\n• 50-60 quintals per hectare'
  },
  crop_rice_fertilizer: {
    hi: '🌾 धान की फसल के लिए सर्वोत्तम खाद:\n\n✅ यूरिया: 100 किग्रा/हेक्टेयर\n✅ DAP: 50 किग्रा/हेक्टेयर\n✅ पोटाश: 40 किग्रा/हेक्टेयर\n\n💡 नाइट्रोजन धान की अच्छी वृद्धि के लिए बहुत जरूरी है।',
    en: '🌾 Best fertilizers for rice:\n\n✅ Urea: 100 kg/hectare\n✅ DAP: 50 kg/hectare\n✅ Potash: 40 kg/hectare\n\n💡 Nitrogen is especially important for good growth.'
  },
  crop_tomato_pests: {
    hi: '🌾 टमाटर की फसल में कीटों का नियंत्रण:\n\n✅ नीम के तेल का 5% घोल छिड़कें\n✅ खेत को साफ-सुथरा रखें\n✅ सही सिंचाई व्यवस्था करें\n✅ गंभीर अवस्था में अनुशंसित कीटनाशकों का उपयोग करें\n\n💡 सिंचाई के तुरंत बाद कीटनाशक न छिड़कें।',
    en: '🌾 Pest control in tomato plants:\n\n✅ Spray neem oil 5% solution\n✅ Maintain field cleanliness\n✅ Ensure proper irrigation\n✅ Use recommended insecticides for severe cases\n\n💡 Do not spray pesticides immediately after irrigation.'
  },
  crop_paddy_water: {
    hi: '💧 धान की फसल में पानी की आवश्यकता:\n\n✅ रोपाई के समय और फूल आते समय नियमित पानी जरूरी है\n✅ खेत में हमेशा 5-10 सेमी पानी रखें\n✅ अतिरिक्त पानी से बचें\n\n💡 बारिश के समय पानी देना बंद कर दें।',
    en: '💧 Water requirement for paddy:\n\n✅ Regular water supply especially during transplanting and flowering\n✅ Maintain 5-10 cm water in field\n✅ Avoid excess water\n\n💡 Stop irrigation during rainfall.'
  },
  crop_leaf_spots: {
    hi: '🌾 फसल की पत्तियों पर पीले धब्बे:\n\nकारण हो सकते हैं:\n✅ पोषक तत्वों की कमी\n✅ कीटों का आक्रमण\n✅ फंगल रोग\n\n🩹 समाधान:\n• सही खाद का प्रयोग करें\n• कीट नियंत्रण करें\n• बोर्डो मिश्रण 1% का छिड़काव करें',
    en: '🌾 Yellow spots on crop leaves:\n\nCauses:\n✅ Nutrient deficiency\n✅ Pest attack\n✅ Fungal disease\n\n🩹 Solutions:\n• Apply proper fertilizer\n• Control pests\n• Spray Bordeaux mixture 1%'
  },
  crop_drip_irrigation: {
    hi: '💧 ड्रिप सिंचाई क्या है?\n\n🌾 ड्रिप सिंचाई एक आधुनिक तरीका है जहां:\n✅ पानी सीधे पौधों की जड़ों तक पहुंचता है\n✅ पाइपों के माध्यम से पानी दिया जाता है\n✅ 40-60% पानी की बचत होती है\n✅ उपज 20-30% तक बढ़ती है\n\n💡 सूखे इलाकों के लिए सर्वोत्तम विकल्प।',
    en: '💧 What is drip irrigation?\n\n🌾 Drip irrigation is a modern method where:\n✅ Water is delivered directly to plant roots\n✅ Water flows through pipes with drippers\n✅ Saves 40-60% water\n✅ Increases yield by 20-30%\n\n💡 Best option for dry regions.'
  },
  crop_organic_farming: {
    hi: '🌾 जैविक खेती क्या है?\n\nजैविक खेती में:\n✅ प्राकृतिक खादों का उपयोग होता है\n✅ रासायनिक कीटनाशकों का उपयोग नहीं होता\n✅ मिट्टी की सेहत बेहतर होती है\n✅ पौष्टिक और स्वस्थ खाद्यान्न उगाए जाते हैं\n\n💡 यह पर्यावरण के लिए भी अच्छा है।',
    en: '🌾 What is organic farming?\n\nOrganic farming involves:\n✅ Using natural fertilizers\n✅ No chemical pesticides\n✅ Better soil health\n✅ Produces healthy nutritious food\n\n💡 Also beneficial for the environment.'
  },

  // WEATHER INTENTS
  weather_rain: {
    hi: '☔ बारिश की संभावना:\n\n✅ हल्की से मध्यम वर्षा की संभावना है\n\n🚫 किसान भाइयों के लिए सलाह:\n• कीटनाशकों का छिड़काव न करें\n• खेत में सही जल निकास सुनिश्चित करें\n• बीज बोने का काम रोक दें',
    en: '☔ Expected rainfall:\n\n✅ Light to moderate rainfall expected\n\n🚫 Farmer\'s advisory:\n• Avoid pesticide spraying\n• Ensure proper field drainage\n• Stop seed sowing operations'
  },
  weather_high_temp: {
    hi: '🌡️ अधिक तापमान में फसल सुरक्षा:\n\n✅ सिंचाई की मात्रा बढ़ाएं\n✅ गीली घास से ढकें (मल्चिंग)\n✅ दोपहर के समय काम न करें\n✅ पौधों को छायादार जगह रखें\n\n💡 सुबह या शाम के समय काम करना बेहतर है।',
    en: '🌡️ Protect crops during high temperature:\n\n✅ Increase irrigation frequency\n✅ Use mulching with straw\n✅ Avoid work during peak afternoon\n✅ Keep plants in shade\n\n💡 Work in morning or evening is better.'
  },
  weather_frost: {
    hi: '❄️ पाले से फसल सुरक्षा:\n\n✅ हल्की सिंचाई करें\n✅ पुआल या प्लास्टिक की चादर से ढकें\n✅ रात को धुआं करें\n✅ मिट्टी को नम रखें\n\n💡 तुरंत सुबह छिड़काव न करें।',
    en: '❄️ Protect crops from frost:\n\n✅ Light irrigation helps\n✅ Use straw or plastic covers\n✅ Light smoke at night\n✅ Keep soil moist\n\n💡 Avoid early morning spraying.'
  },
  weather_drought: {
    hi: '🏜️ सूखे की स्थिति में:\n\n✅ सूखा-सहन फसलें उगाएं\n✅ ड्रिप सिंचाई का उपयोग करें\n✅ मिट्टी की नमी बनाए रखें\n✅ जल संचयन करें\n\n💡 ऐसे क्षेत्रों में बाजरा, मूंगफली अच्छी फसलें हैं।',
    en: '🏜️ During drought conditions:\n\n✅ Grow drought-resistant crops\n✅ Use drip irrigation\n✅ Maintain soil moisture\n✅ Water harvesting\n\n💡 Bajra and groundnut are good crops.'
  },
  weather_wind: {
    hi: '💨 तेज हवा का असर:\n\n✅ तेज हवा से पौधे गिर सकते हैं\n✅ फूल गिर सकते हैं\n✅ उपज में कमी आती है\n\n🛡️ सुरक्षा के लिए:\n• हवा रोधक पेड़ लगाएं\n• पौधों की सही दूरी रखें\n• सहारा दें\n\n💡 पेड़ों की पंक्तियां हवा को रोकने में मदद करती हैं।',
    en: '💨 Effects of strong wind:\n\n✅ Can cause lodging\n✅ Flower drop\n✅ Yield loss\n\n🛡️ Protection methods:\n• Plant windbreaks\n• Maintain proper spacing\n• Provide support to plants\n\n💡 Tree rows help reduce wind damage.'
  },

  // PRICE & MARKET INTENTS
  price_wheat: {
    hi: '💰 गेहूँ की कीमत:\n\n✅ कीमतें अलग-अलग क्षेत्रों और मंडियों में भिन्न होती हैं\n✅ बेचने से पहले अपने पास की मंडी में कीमत जांचें\n✅ सामान्यतः 500-700 रुपये प्रति क्विंटल होती है\n\n💡 सलाह: फसल तैयार होने से पहले मंडी की कीमत जानें।',
    en: '💰 Wheat price:\n\n✅ Prices vary by region and market\n✅ Check nearby mandi before selling\n✅ Usually ranges 500-700 rupees per quintal\n\n💡 Tip: Know market prices before harvest.'
  },
  price_best_time: {
    hi: '📈 फसल बेचने का सही समय:\n\n✅ फसल कटाई के बाद पहले हफ्तों में कीमतें बेहतर होती हैं\n✅ जब आपूर्ति कम हो, तब कीमतें ज्यादा होती हैं\n✅ अच्छी भंडारण सुविधा से बेहतर दाम मिलते हैं\n\n💡 धैर्य रखें, सही समय का इंतज़ार करें।',
    en: '📈 Best time to sell crops:\n\n✅ Prices are better few weeks after harvest\n✅ Higher prices when supply is low\n✅ Good storage helps get better rates\n\n💡 Wait for the right time and better prices.'
  },
  price_msp: {
    hi: '💵 न्यूनतम समर्थन मूल्य (MSP):\n\n✅ सरकार द्वारा घोषित फसलों की कीमत\n✅ किसानों को नुकसान से बचाता है\n✅ सभी मंडियों में लागू होता है\n✅ गेहूँ, चावल आदि के लिए निर्धारित है\n\n💡 MSP को जानकर ही फसल बेचें।',
    en: '💵 Minimum Support Price (MSP):\n\n✅ Government-declared price for crops\n✅ Protects farmers from losses\n✅ Applied in all mandis\n✅ Fixed for wheat, rice, etc.\n\n💡 Know MSP before selling your crops.'
  },
  price_vegetable: {
    hi: '📊 सब्जियों की कीमत में बदलाव:\n\n✅ मौसम के आधार पर बदलती हैं\n✅ आपूर्ति और मांग पर निर्भर करती हैं\n✅ परिवहन खर्च भी असर डालता है\n✅ बारिश में कीमतें बढ़ जाती हैं\n\n💡 सब्जियों को समय पर बेचना जरूरी है।',
    en: '📊 Vegetable price fluctuations:\n\n✅ Change with seasons\n✅ Depend on supply and demand\n✅ Transportation costs matter\n✅ Prices rise during rainy season\n\n💡 Sell vegetables on time for better prices.'
  },
  price_profit_crops: {
    hi: '💰 कम समय में अच्छा लाभ देने वाली फसलें:\n\n✅ टमाटर\n✅ भिंडी (लेडीज फिंगर)\n✅ पालक\n✅ शिमला मिर्च\n\nये फसलें 2-3 महीने में तैयार हो जाती हैं और अच्छी कीमत पर मिलती हैं। सही देखभाल जरूरी है।',
    en: '💰 Crops that give good profit in short time:\n\n✅ Tomato\n✅ Okra (Lady\'s Finger)\n✅ Spinach\n✅ Bell Pepper\n\nThese are ready in 2-3 months and fetch good prices. Proper care is essential.'
  },

  // COMBINED WEATHER + PRICE
  combined_weather_price: {
    hi: '🌦️ मौसम का फसल की कीमत पर असर:\n\n✅ बाढ़ या सूखा → आपूर्ति कम → कीमतें बढ़ जाती हैं\n✅ अच्छा मौसम → अधिक पैदावार → कीमतें कम होती हैं\n✅ तूफान → नुकसान → कीमतें आसमान छूती हैं\n\n💡 मौसम की खबर देखते रहें, इससे कीमतों का अंदाजा लगा सकते हैं।',
    en: '🌦️ How weather affects crop prices:\n\n✅ Floods/droughts reduce supply → prices increase\n✅ Good weather → more production → prices decrease\n✅ Severe weather → loss → prices spike\n\n💡 Watch weather forecast to predict prices.'
  }
};

// Use Gemini AI to understand intent and respond
async function processVoiceCommand(text, language) {
  const lowerText = (text || '').toLowerCase();

  console.log(`\n📝 Processing query: "${text}"\n🔍 Lowercase: "${lowerText}"\n🌐 Language: ${language}`);

  const langKey = language === 'hi' ? 'hi' : 'en';

  // CROP & FARMING INTENT DETECTION
  if (lowerText.match(/sandy|रेतीली|बलुई|sand|summer|गर्मी/i) && lowerText.match(/crop|फसल|best/i)) {
    return intentResponses.crop_sandy_soil[langKey];
  }
  if (lowerText.match(/wheat|गेहूँ|सोना|sow|बोना|time|समय/i)) {
    return intentResponses.crop_wheat_time[langKey];
  }
  if (lowerText.match(/rice|चावल|धान|paddy|fertilizer|खाद/i) && lowerText.match(/suitable|उपयुक्त|best|अच्छा/i)) {
    return intentResponses.crop_rice_fertilizer[langKey];
  }
  if (lowerText.match(/tomato|टमाटर|pest|कीट|control|रोकना|बचाव/i)) {
    return intentResponses.crop_tomato_pests[langKey];
  }
  if (lowerText.match(/paddy|धान|water|पानी|irrigation|सिंचाई|how much/i)) {
    return intentResponses.crop_paddy_water[langKey];
  }
  if (lowerText.match(/yellow|पीले|spots|धब्बे|leaves|पत्तियों|leaf|appear|दिख|why/i)) {
    return intentResponses.crop_leaf_spots[langKey];
  }
  if (lowerText.match(/drip|ड्रिप|irrigation|सिंचाई|what|क्या|है/i)) {
    return intentResponses.crop_drip_irrigation[langKey];
  }
  if (lowerText.match(/organic|जैविक|farming|खेती|what|क्या/i)) {
    return intentResponses.crop_organic_farming[langKey];
  }

  // WEATHER INTENT DETECTION
  if (lowerText.match(/rain|बारिश|आज|today|weather|मौसम/i) && lowerText.match(/will|होगी|क्या|area|इलाका/i)) {
    return intentResponses.weather_rain[langKey];
  }
  if (lowerText.match(/high|अधिक|temperature|तापमान|heat|गर्मी|protect|बचाना|crops/i)) {
    return intentResponses.weather_high_temp[langKey];
  }
  if (lowerText.match(/frost|पाला|protect|बचाना|crops|फसल/i)) {
    return intentResponses.weather_frost[langKey];
  }
  if (lowerText.match(/drought|सूखा|dry|सूख|farmers|किसान/i)) {
    return intentResponses.weather_drought[langKey];
  }
  if (lowerText.match(/wind|हवा|strong|तेज|affect|असर/i)) {
    return intentResponses.weather_wind[langKey];
  }

  // PRICE & MARKET INTENT DETECTION
  if (lowerText.match(/wheat|गेहूँ|price|कीमत|current|वर्तमान/i)) {
    return intentResponses.price_wheat[langKey];
  }
  if (lowerText.match(/sell|बेचना|time|समय|good|अच्छा|price|कीमत|best/i)) {
    return intentResponses.price_best_time[langKey];
  }
  if (lowerText.match(/MSP|minimum|support|price|न्यूनतम|समर्थन/i)) {
    return intentResponses.price_msp[langKey];
  }
  if (lowerText.match(/vegetable|सब्जी|price|कीमत|change|बदल|frequent|बार/i)) {
    return intentResponses.price_vegetable[langKey];
  }
  if (lowerText.match(/profit|लाभ|good|अच्छा|short|कम|time|समय|crop|फसल/i)) {
    return intentResponses.price_profit_crops[langKey];
  }

  // COMBINED INTENT DETECTION
  if (lowerText.match(/weather|मौसम|affect|असर|price|कीमत/i)) {
    return intentResponses.combined_weather_price[langKey];
  }

  // Check weather first (highest priority)
  if (lowerText.match(/मौसम|weather|तापमान|temperature|बारिश|rain|आज|today|गर्मी|ठंड|सूरज|धूप|cloud|overcast|forecast|पूर्वानुमान/i)) {
    console.log('✅ Weather query detected');
    for (const region of Object.keys(regionCoordinates)) {
      if (lowerText.includes(region.toLowerCase())) {
        console.log(`📍 Region matched: ${region}`);
        const w = await getRealWeather(region);
        if (w) {
          if (language === 'hi') {
            return `🌾 ${region} का आज का मौसम:\n\n📊 तापमान: ${Math.round(w.temperature)}°C\n💧 नमी: ${w.humidity}%\n💨 हवा की गति: ${Math.round(w.windSpeed)} km/h\n☁️ मौसम: ${w.condition}\n\n💡 कृषि सलाह:\n• सिंचाई मौसम के अनुसार करें\n• ठंडे मौसम में कम पानी दें\n• वर्षा आने पर पानी देना रोकें`;
          } else {
            return `🌾 Weather for ${region} today:\n\n📊 Temperature: ${Math.round(w.temperature)}°C\n💧 Humidity: ${w.humidity}%\n💨 Wind Speed: ${Math.round(w.windSpeed)} km/h\n☁️ Condition: ${w.condition}\n\n💡 Farming Tips:\n• Adjust irrigation based on weather\n• Reduce watering in cold weather\n• Stop irrigation if rain is expected`;
          }
        }
      }
    }
  }

  // Check prices (high priority)
  if (lowerText.match(/कीमत|price|मंडी|बाजार|भाव|rate|दाम|कितना|how much|cost/i)) {
    console.log('✅ Price query detected');
    for (const [crop, data] of Object.entries(mockMandiPrices)) {
      if (lowerText.includes(crop.toLowerCase())) {
        console.log(`🌾 Crop matched: ${crop}`);
        if (language === 'hi') {
          return `💰 ${crop.toUpperCase()} की मंडी कीमत:\n\n₹${data.price} प्रति क्विंटल\n📍 बाजार: ${data.market}\n📈 प्रवृत्ति: ${data.trend}\n\n💡 सलाह: ${data.trend === 'बढ़ रही है' ? 'कीमत बढ़ रही है, बेचने का अच्छा समय है' : 'कीमत गिर रही है, अभी बेचने से बचें'}`;
        } else {
          return `💰 ${crop.toUpperCase()} Market Price:\n\n₹${data.price} per quintal\n📍 Market: ${data.market}\n📈 Trend: ${data.trend}\n\n💡 Tip: ${data.trend === 'बढ़ रही है' ? 'Price is increasing, good time to sell' : 'Price is decreasing, wait before selling'}`;
        }
      }
    }
  }

  // Check crop farming questions BEFORE Gemini (most reliable)
  console.log('🌾 Checking crop names...');
  for (const [key, info] of Object.entries(agriculturalAdvisory.hi.crops)) {
    if (lowerText.includes(key.toLowerCase()) || lowerText.match(new RegExp(key, 'i'))) {
      console.log(`✅ Crop matched: ${key}`);
      if (language === 'hi') {
        return `🌾 ${info.name} की खेती गाइड:\n\n📅 मौसम: ${info.season}\n🌱 बोने का समय: ${info.bestTime}\n💧 सिंचाई: ${info.watering}\n🥗 खाद: ${info.fertilizer}\n🪲 कीट नियंत्रण: ${info.pestControl}\n🏆 उपज: ${info.yield}\n🌍 मिट्टी: ${info.soilType}`;
      } else {
        return `🌾 ${info.name} Farming Guide:\n\nSeason: ${info.season}\nBest Time: ${info.bestTime}\nIrrigation: ${info.watering}\nFertilizer: ${info.fertilizer}\nPest Control: ${info.pestControl}\nYield: ${info.yield}\nSoil: ${info.soilType}`;
      }
    }
  }

  // Try Gemini AI for detailed answers (fallback)
  console.log('🤖 Attempting Gemini AI...');
  const crops = agriculturalAdvisory.hi.crops;
  const cropNames = Object.keys(crops).join(', ');
  
  const aiPrompt = `You are an expert Indian agricultural assistant fluent in ${language === 'hi' ? 'Hindi' : 'English'}. 

User Question: "${text}"

Available Crops: wheat, rice, sugarcane, potato, onion, tomato, cotton, sugarbeet
Pests: termite, stem borer, thrips, shoot fly, leaf folder, bug, pod borer

Instructions:
1. Answer the question with practical farming advice
2. Include specific details (timing, quantities)
3. Use simple language
4. Include emojis
5. Respond ONLY in ${language === 'hi' ? 'HINDI' : 'ENGLISH'}
6. Max 150 words`;

  try {
    const response = await axios.post(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, 
      { 
        contents: [{ 
          parts: [{ text: aiPrompt }] 
        }] 
      }, 
      { 
        timeout: 8000,
        headers: { 'Content-Type': 'application/json' }
      }
    );
    
    const aiText = response.data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    
    if (aiText && aiText.length > 10) {
      console.log('✅ Gemini responded successfully');
      return aiText;
    }
  } catch (e) {
    console.error('⚠️ Gemini API failed:', e.message);
  }

  // Fallback: Greeting
  if (lowerText.match(/नमस्ते|नमस्कार|hello|hi|hey|सुप्रभात|शुभ|greeting/i)) {
    if (language === 'hi') {
      return `नमस्ते किसान भाई! 🌾\n\nमैं आपका कृषि सहायक हूँ। मैं आपको मदद कर सकता हूँ:\n\n🌱 फसलें: गेहूँ, चावल, गन्ना, आलू, प्याज़, टमाटर, कपास\n💰 मंडी भाव\n☀️ मौसम की जानकारी\n🪲 कीटों से बचाव\n🥗 खाद और पोषण\n💧 सिंचाई की जानकारी\n\nबेझिझक पूछें! 😊`;
    } else {
      return `Hello farmer! 🌾\n\nI'm your agricultural assistant. I can help you with:\n\n🌱 Crops: Wheat, Rice, Sugarcane, Potato, Onion, Tomato, Cotton\n💰 Market prices\n☀️ Weather updates\n🪲 Pest control\n🥗 Fertilizer & nutrition\n💧 Irrigation methods\n\nFeel free to ask anything! 😊`;
    }
  }

  // Default fallback message - ALWAYS GIVE CONFIDENT, HELPFUL RESPONSE
  console.log('⚠️ No exact match found, providing general farming guidance');
  if (language === 'hi') {
    return `🌾 कृषि सहायक यहाँ है!\n\nआपका सवाल: "${text}"\n\n💡 मैं आपको इन विषयों पर सहायता दे सकता हूँ:\n\n📌 फसलें:\n• गेहूँ, चावल, गन्ना, आलू, प्याज़, टमाटर की खेती\n\n📌 कृषि प्रबंधन:\n• बीज बोना, सिंचाई, खाद, कीट नियंत्रण\n\n📌 बाजार व मौसम:\n• मंडी की कीमतें, फसल बेचने का सही समय\n• आपके इलाके का मौसम\n\n📌 सलाह:\n• ड्रिप सिंचाई, जैविक खेती, पाले/सूखे से सुरक्षा\n\nअपना सवाल फिर से पूछें या कोई विशेष फसल का नाम बताएं। 😊`;
  } else {
    return `🌾 Agricultural Assistant Here!\n\nYour Question: "${text}"\n\n💡 I can help you with:\n\n📌 Crops:\n• Wheat, Rice, Sugarcane, Potato, Onion, Tomato farming\n\n📌 Farm Management:\n• Sowing, Irrigation, Fertilizers, Pest Control\n\n📌 Market & Weather:\n• Mandi prices, Best time to sell crops\n• Weather updates for your region\n\n📌 Guidance:\n• Drip irrigation, Organic farming, Weather protection\n\nPlease ask your question again or mention a specific crop. 😊`;
  }
}

// ==================== FARMER SUPPORT API ====================

app.get('/api/farmer/tips/:language', (req, res) => {
  const { language } = req.params;

  const tips = {
    hi: [
      'खेत तैयारी के समय खरपतवार को पूरी तरह निकाल दें।',
      'बीज उपचार से बीज जनित रोग से बचा जा सकता है।',
      'जैव खाद का उपयोग मिट्टी की उर्वरता बढ़ाता है।',
      'सिंचाई का समय मिट्टी की नमी के अनुसार तय करें।'
    ],
    bho: [
      'खेत की तैयारी में खरपतवार निकाल दल।',
      'बीज उपचार से रोग से बचा सकत हौ।',
      'जैव खाद मिट्टी को उपजाऊ बनावत है।',
      'पानी देब का सही समय चुनल।'
    ],
    mai: [
      'खेतक तैयारी करत बेर खरपतवार निकालि।',
      'बीज उपचार से रोग बचाव हेतु करू।',
      'जैव खाद मिट्टीक उर्वरता बढ़ावै छै।',
      'सिंचाई समय के अनुसार करू।'
    ]
  };

  const langTips = tips[language] || tips['hi'];

  res.json({
    success: true,
    language: language,
    tips: langTips,
    timestamp: new Date().toISOString()
  });
});

// ==================== ERROR HANDLING ====================

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error', message: err.message });
});

// ==================== START SERVER ====================

app.listen(PORT, () => {
  console.log(`\n🚜 Voice-Based Farming Assistant Backend`);
  console.log(`📡 Server running on http://localhost:${PORT}`);
  console.log(`\n✅ Available APIs:`);
  console.log(`   Weather: GET /api/weather`);
  console.log(`   Mandi Prices: GET /api/mandi/prices`);
  console.log(`   Agricultural Advisory: POST /api/advisory/crop`);
  console.log(`   Pest Control: POST /api/advisory/pest-control`);
  console.log(`   Voice Processing: POST /api/voice/process`);
  console.log(`   Farmer Tips: GET /api/farmer/tips/:language`);
  console.log(`\n📚 Supported Languages: Hindi (hi), Bhojpuri (bho), Maithili (mai)\n`);
});
