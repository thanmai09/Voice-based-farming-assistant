import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import './VoiceInterface.css';

function VoiceInterface({ language }) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [response, setResponse] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const recognitionRef = useRef(null);

  const prompts = {
    hi: {
      listening: 'सुन रहा हूँ...',
      processing: 'प्रक्रिया कर रहा हूँ...',
      speak: 'बोलें',
      stop: 'रोकें',
      clear: 'साफ़ करें',
      error: 'त्रुटि हुई'
    },
    bho: {
      listening: 'सुन रहल हउ...',
      processing: 'काम कर रहल हउ...',
      speak: 'बोलल',
      stop: 'रोकल',
      clear: 'साफ़ करल',
      error: 'त्रुटि भइल'
    },
    mai: {
      listening: 'सुनि रहल छी...',
      processing: 'काज कर रहल छी...',
      speak: 'बोलू',
      stop: 'रोकू',
      clear: 'साफ करू',
      error: 'त्रुटि भेल'
    }
  };

  const prompt = prompts[language];

  // Initialize Speech Recognition
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.lang = language === 'hi' ? 'hi-IN' : language === 'bho' ? 'hi-IN' : 'hi-IN';
      recognitionRef.current.interimResults = true;

      recognitionRef.current.onstart = () => setIsListening(true);
      recognitionRef.current.onend = () => setIsListening(false);

      recognitionRef.current.onresult = (event) => {
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            setTranscript(transcript);
          }
        }
      };

      recognitionRef.current.onerror = () => {
        alert(prompt.error);
      };
    }
  }, [language, prompt]);

  const startListening = () => {
    if (recognitionRef.current) {
      setTranscript('');
      setResponse('');
      recognitionRef.current.start();
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
  };

  const processCommand = async () => {
    if (!transcript) return;

    setIsProcessing(true);
    try {
      const res = await axios.post('http://localhost:5000/api/voice/process', {
        text: transcript,
        language: language
      });

      const responseText = res.data.response;
      setResponse(responseText);
      speakResponse(responseText);
    } catch (error) {
      setResponse('Error processing command: ' + error.message);
    } finally {
      setIsProcessing(false);
    }
  };

  const speakResponse = (text) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language === 'hi' ? 'hi-IN' : language === 'bho' ? 'hi-IN' : 'hi-IN';
      utterance.rate = 0.9;
      speechSynthesis.speak(utterance);
    }
  };

  const clearAll = () => {
    setTranscript('');
    setResponse('');
    if ('speechSynthesis' in window) {
      speechSynthesis.cancel();
    }
  };

  return (
    <div className="voice-interface">
      <div className="voice-card">
        <h2>🎤 आवाज़ सहायक | Voice Assistant</h2>

        <div className="microphone-section">
          <div className={`microphone-button ${isListening ? 'listening' : ''}`}>
            <button
              onClick={isListening ? stopListening : startListening}
              className={`mic-btn ${isListening ? 'active' : ''}`}
              disabled={isProcessing}
            >
              🎤
            </button>
          </div>
          <p className="listening-status">
            {isListening ? prompt.listening : prompt.speak}
          </p>
        </div>

        <div className="transcript-box">
          <h3>आपने कहा:</h3>
          <p className="transcript-text">{transcript || 'कुछ नहीं सुना गया...'}</p>
        </div>

        <div className="action-buttons">
          <button
            onClick={processCommand}
            disabled={!transcript || isProcessing}
            className="process-btn"
          >
            {isProcessing ? prompt.processing : '⚙️ प्रक्रिया'}
          </button>
          <button onClick={clearAll} className="clear-btn">
            🗑️ {prompt.clear}
          </button>
        </div>

        {response && (
          <div className="response-box">
            <h3>जवाब:</h3>
            <p className="response-text">{response}</p>
          </div>
        )}

        <div className="info-box">
          <h4>💡 सुझाव:</h4>
          <ul>
            <li>माइक्रोफोन बटन दबाएँ और स्पष्ट बोलें</li>
            <li>मौसम, कीमतें, या कृषि सलाह के बारे में पूछें</li>
            <li>उदाहरण: "गेहूँ की खेती कैसे करें?" या "आज का मौसम क्या है?"</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default VoiceInterface;
