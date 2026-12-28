import { useState, useEffect, useCallback } from 'react';

/**
 * Offline proofreading Read-Aloud hook powered by the browser/WebView Web Speech API.
 * Speaks provided text locally with zero network calls and cleans up automatically.
 */
export function useReadAloud(resetKey?: string | null) {
  const isSupported =
    typeof window !== 'undefined' &&
    typeof window.speechSynthesis !== 'undefined' &&
    typeof SpeechSynthesisUtterance !== 'undefined';

  const [isSpeaking, setIsSpeaking] = useState(false);

  const stop = useCallback(() => {
    if (isSupported) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, [isSupported]);

  // Automatically stop speech when switching chapters/scenes or unmounting
  useEffect(() => {
    stop();
    return () => {
      if (isSupported) {
        window.speechSynthesis.cancel();
      }
    };
  }, [resetKey, stop, isSupported]);

  const toggleSpeak = useCallback(
    (text: string) => {
      if (!isSupported) return;

      if (isSpeaking) {
        stop();
        return;
      }

      const cleaned = text.trim();
      if (!cleaned) return;

      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(cleaned);
      utterance.rate = 1.0;
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      setIsSpeaking(true);
      window.speechSynthesis.speak(utterance);
    },
    [isSupported, isSpeaking, stop]
  );

  return {
    isSupported,
    isSpeaking,
    toggleSpeak,
    stop,
  };
}
