export function speakText(text, optionsOrOnEnd) {
  const options =
    typeof optionsOrOnEnd === 'function' ? { onEnd: optionsOrOnEnd } : optionsOrOnEnd || {};
  const { lang = 'en-IN', onEnd } = options;

  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    onEnd?.();
    return false;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang;
  utterance.rate = 0.92; // Gentle pace for parents & grandparents
  utterance.pitch = 1.0;

  const voices = window.speechSynthesis.getVoices();
  const isHindi = lang.toLowerCase().startsWith('hi');
  const preferredVoice = isHindi
    ? voices.find((v) => v.lang.toLowerCase().startsWith('hi')) ||
      voices.find((v) => v.name.toLowerCase().includes('hindi'))
    : voices.find(
        (v) => v.lang.toLowerCase().includes('en-in') || v.name.toLowerCase().includes('india')
      );

  if (preferredVoice) {
    utterance.voice = preferredVoice;
  }

  utterance.onend = () => onEnd?.();
  utterance.onerror = () => onEnd?.();
  window.speechSynthesis.speak(utterance);
  return true;
}

export function stopSpeaking() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}
