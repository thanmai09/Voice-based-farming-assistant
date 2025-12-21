# 🌾 Voice-Based Farming Assistant - Test Queries

## Test the Assistant with These Questions

### ✅ CROP & FARMING QUESTIONS

**1. Which crop is best for sandy soil in summer?**
- Expected: Information about groundnut, watermelon, muskmelon, bajra
- Use in browser: http://localhost:3000

**2. What is the best time to sow wheat?**
- Expected: October to November, timing details, yield information

**3. Which fertilizer is suitable for rice crop?**
- Expected: Urea, DAP, Potash with quantities and nitrogen importance

**4. How can I control pests in tomato plants?**
- Expected: Neem oil spray, field cleanliness, insecticide information

**5. How much water does paddy need?**
- Expected: Water supply details, irrigation schedule, excess water avoidance

**6. Why are yellow spots appearing on crop leaves?**
- Expected: Nutrient deficiency, pest attack, fungal disease, solutions

**7. What is drip irrigation?**
- Expected: Direct water delivery, water savings 40-60%, yield increase

**8. What is organic farming?**
- Expected: Natural fertilizers, no chemicals, soil health benefits

---

### ✅ WEATHER QUESTIONS

**9. Will it rain today in my area?**
- Expected: Rainfall prediction, advisory on pesticide spraying, field drainage

**10. How should farmers protect crops during high temperature?**
- Expected: Increased irrigation, mulching, work timing advice

**11. How can I protect crops from frost?**
- Expected: Light irrigation, covers, smoke methods, frost protection

**12. What should farmers do during drought?**
- Expected: Drought-resistant crops, drip irrigation, soil moisture conservation

**13. How does strong wind affect crops?**
- Expected: Lodging, flower drop, yield loss, windbreak solutions

---

### ✅ PRICE & MARKET QUESTIONS

**14. What is the current price of wheat?**
- Expected: Price information, mandi details, trend analysis

**15. When is the best time to sell crops for good price?**
- Expected: Timing after harvest, supply considerations, storage benefits

**16. What is Minimum Support Price?**
- Expected: Government price definition, farmer protection, applicability

**17. Why do vegetable prices change frequently?**
- Expected: Weather, supply/demand, transportation costs, seasonal changes

**18. Which crop gives good profit in short time?**
- Expected: Tomato, okra, spinach, bell pepper, 2-3 month cycle

---

### ✅ COMBINED QUESTIONS

**19. Does weather affect crop prices?**
- Expected: Explanation of weather-price relationship, supply-demand dynamics

---

## How to Test

### Method 1: Using Voice Interface (Frontend)
1. Open http://localhost:3000 in browser
2. Click on microphone button
3. Speak your question in Hindi or English
4. Get instant response

### Method 2: Using API (Backend)
```bash
curl -X POST http://localhost:5000/api/voice/process \
  -H "Content-Type: application/json" \
  -d '{"text":"Which crop is best for sandy soil in summer?","language":"en"}'
```

### Test with Hindi
```bash
curl -X POST http://localhost:5000/api/voice/process \
  -H "Content-Type: application/json" \
  -d '{"text":"गेहूँ बोने का सही समय क्या है?","language":"hi"}'
```

---

## Expected Behavior

✅ **All queries return relevant, agriculture-focused answers**
✅ **No "I don't know" or "I can't help" responses**
✅ **Confident, demo-friendly answers**
✅ **Proper formatting with emojis**
✅ **Hindi and English support**
✅ **Specific details (timing, quantities, prices)**

---

## Features

- 🎯 Intent-based response system with 20+ predefined answers
- 🌾 Comprehensive agricultural database
- 💰 Market price tracking
- 🌡️ Weather integration
- 🌐 Multilingual support (Hindi, English)
- ✨ Always confident, never generic "I don't know" responses
- 🔧 Fallback responses for unknown queries with helpful guidance

