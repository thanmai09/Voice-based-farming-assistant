# 🚀 Quick Start Guide

## One-Command Setup (Windows PowerShell)

Run this in the project root directory:

```powershell
# Terminal 1 - Backend
cd backend; npm install; npm start

# Terminal 2 - Frontend (separate terminal)
cd frontend; npm install; npm start
```

---

## Access Points

| Component | URL | Description |
|-----------|-----|-------------|
| **Frontend App** | http://localhost:3000 | Main web interface |
| **Backend API** | http://localhost:5000 | REST API server |
| **API Health** | http://localhost:5000/api/health | Server status |

---

## First Steps

1. **Open** http://localhost:3000 in your browser
2. **Allow microphone** permissions when prompted
3. **Select a language** (हिंदी, भोजपुरी, or मैथिली)
4. **Click the microphone** button and speak clearly
5. **View results** in different tabs

---

## Sample Voice Commands

### Hindi (हिंदी)
- "नमस्ते, आप कौन हो?" - Hello, who are you?
- "गेहूँ की खेती कैसे करें?" - How to grow wheat?
- "आज का मौसम क्या है?" - What's today's weather?
- "चावल की कीमत बताओ" - Tell me rice prices

### Bhojpuri (भोजपुरी)
- "नमस्कार!" - Greetings!
- "मौसम की जानकारी" - Weather information
- "कीमत बता" - Tell prices

### Maithili (मैथिली)
- "नमस्कार भैया" - Hello brother!
- "मौसम की खबर दि" - Give weather news

---

## Troubleshooting Checklist

- [ ] Both npm installs completed without errors
- [ ] Backend running on port 5000 (check terminal output)
- [ ] Frontend running on port 3000 (should auto-open)
- [ ] Browser microphone permissions granted
- [ ] Using Chrome or Chromium-based browser
- [ ] No firewall blocking localhost connections

---

## Project Endpoints

### GET Endpoints
```
/                              - Server info
/api/health                    - Health check
/api/weather                   - All weather
/api/weather/:region           - Regional weather
/api/mandi/prices              - All prices
/api/mandi/prices/:crop        - Crop price
/api/farmer/tips/:language     - Language-specific tips
```

### POST Endpoints
```
/api/voice/process             - Process voice command
/api/advisory/crop             - Get crop advice
/api/advisory/pest-control     - Get pest control info
```

---

## Browser Console Tips

Check your browser console (F12) for:
- API response times
- Microphone access status
- Any error messages
- Speech recognition logs

---

**Note**: The first-time setup takes about 3-4 minutes due to npm installs. Subsequent runs are instant!

---

*Created: December 2025*
*Project: Voice-Based Farming Assistant (Multilingual)*
