import { useCallback, useEffect, useRef, useState } from 'react';

export const useSpeechRecognition = () => {
  const recognitionRef = useRef(null);
  const [transcript, setTranscript] = useState('');
  const [listening, setListening] = useState(false);
  const [error, setError] = useState('');
  const browserSupportsSpeechRecognition =
    typeof window !== 'undefined' && Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);

  useEffect(() => {
    if (!browserSupportsSpeechRecognition) {
      return undefined;
    }

    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new Recognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-IN';

    recognition.onresult = (event) => {
      const text = Array.from(event.results)
        .map((result) => result[0]?.transcript || '')
        .join(' ')
        .trim();
      setTranscript(text);
    };
recognition.onerror = (event) => {
  console.log("Speech Recognition Error:", event);
  console.log("Error Type:", event.error);

  setError(event.error || 'Speech recognition failed');
  setListening(false);
};

    recognition.onend = () => {
  console.log("Speech Recognition Ended");
  setListening(false);
};

    recognitionRef.current = recognition;

    return () => {
      recognition.stop();
      recognitionRef.current = null;
    };
  }, [browserSupportsSpeechRecognition]);

  const resetTranscript = useCallback(() => {
    setTranscript('');
    setError('');
  }, []);

  const startListening = useCallback(() => {
    if (!recognitionRef.current) {
      setError('Speech recognition is not supported in this browser');
      return;
    }

    try {
      setError('');
      recognitionRef.current.start();
      setListening(true);
    } catch (error) {
      setError(error?.message || 'Unable to start speech recognition');
      setListening(false);
    }
  }, []);

  const stopListening = useCallback(() => {
    recognitionRef.current?.stop();
    setListening(false);
  }, []);

  return {
    transcript,
    listening,
    error,
    browserSupportsSpeechRecognition,
    resetTranscript,
    startListening,
    stopListening
  };
};
