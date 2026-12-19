import React, { useEffect, useState } from 'react';
import { CheckCircle2, Languages, Pause, Play, RotateCcw, Video, Volume2, VolumeX } from 'lucide-react';
import { speakText, stopSpeaking } from '../utils/speech';

export default function VideoTutorialsView({
  videos,
  lang: controlledLang,
  onChangeLang,
  watchedIds,
  onMarkWatched
}) {
  const [selectedVideo, setSelectedVideo] = useState(videos[0] || null);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [voiceOn, setVoiceOn] = useState(true);
  const [localLang, setLocalLang] = useState(controlledLang || 'en');

  const lang = controlledLang ?? localLang;
  const setLang = onChangeLang ?? setLocalLang;

  useEffect(() => {
    if (!selectedVideo && videos.length > 0) {
      setSelectedVideo(videos[0]);
    }
  }, [videos, selectedVideo]);

  const isHi = lang === 'hi';
  const speechLang = isHi ? 'hi-IN' : 'en-IN';

  const getStepText = (step) => ({
    heading: isHi ? step.headingHi || step.heading : step.heading,
    narration: isHi ? step.narrationHi || step.narration : step.narration,
    badge: isHi ? step.visualMock.badgeHi || step.visualMock.badge : step.visualMock.badge,
    mockTitle: isHi ? step.visualMock.titleHi || step.visualMock.title : step.visualMock.title,
    mockSubtitle: isHi ? step.visualMock.subtitleHi || step.visualMock.subtitle : step.visualMock.subtitle
  });

  useEffect(() => {
    if (!playing || !selectedVideo) return undefined;
    const currentStep = selectedVideo.steps[stepIdx];
    if (voiceOn && currentStep) {
      const heading = isHi ? currentStep.headingHi || currentStep.heading : currentStep.heading;
      const narration = isHi ? currentStep.narrationHi || currentStep.narration : currentStep.narration;
      speakText(`${heading}. ${narration}`, { lang: speechLang });
    }
    const timer = setTimeout(() => {
      if (stepIdx < selectedVideo.steps.length - 1) {
        setStepIdx((prev) => prev + 1);
      } else {
        setPlaying(false);
        onMarkWatched(selectedVideo.id);
      }
    }, 9000);
    return () => clearTimeout(timer);
  }, [playing, stepIdx, selectedVideo, voiceOn, isHi, speechLang, onMarkWatched]);

  useEffect(() => () => stopSpeaking(), []);

  if (!selectedVideo) return null;
  const currentStep = selectedVideo.steps[stepIdx] || selectedVideo.steps[0];
  const stepCopy = getStepText(currentStep);
  const isWatched = watchedIds.includes(selectedVideo.id);

  const selectVideo = (vid) => {
    stopSpeaking();
    setPlaying(false);
    setSelectedVideo(vid);
    setStepIdx(0);
  };

  const togglePlay = () => {
    if (playing) {
      setPlaying(false);
      stopSpeaking();
    } else {
      setPlaying(true);
    }
  };

  const handleLanguageChange = (nextLang) => {
    stopSpeaking();
    setLang(nextLang);
    if (voiceOn && currentStep) {
      const useHi = nextLang === 'hi';
      const heading = useHi ? currentStep.headingHi || currentStep.heading : currentStep.heading;
      const narration = useHi ? currentStep.narrationHi || currentStep.narration : currentStep.narration;
      speakText(`${heading}. ${narration}`, { lang: useHi ? 'hi-IN' : 'en-IN' });
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="two-col-grid" style={{ gridTemplateColumns: '1.35fr 1fr' }}>
        {/* Interactive Video Player Stage */}
        <div className="card-surface" style={{ background: '#1c1c1e', color: '#ffffff' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <span
              style={{
                background: '#fae38c',
                color: '#1c1c1e',
                padding: '4px 12px',
                borderRadius: 999,
                fontWeight: 800,
                fontSize: '0.78rem'
              }}
            >
              <Video size={13} style={{ verticalAlign: 'middle', marginRight: 5 }} />
              {selectedVideo.level} • {selectedVideo.duration}
            </span>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              {/* Language Switcher: English / हिन्दी */}
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  background: '#2f2f37',
                  padding: 3,
                  borderRadius: 999,
                  gap: 3
                }}
              >
                <Languages size={14} color="#fae38c" style={{ marginLeft: 7, marginRight: 3 }} />
                <button
                  type="button"
                  onClick={() => handleLanguageChange('en')}
                  style={{
                    border: 'none',
                    borderRadius: 999,
                    padding: '5px 11px',
                    fontWeight: 800,
                    fontSize: '0.78rem',
                    cursor: 'pointer',
                    background: lang === 'en' ? '#fae38c' : 'transparent',
                    color: lang === 'en' ? '#1c1c1e' : '#e5e4fa'
                  }}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => handleLanguageChange('hi')}
                  style={{
                    border: 'none',
                    borderRadius: 999,
                    padding: '5px 11px',
                    fontWeight: 800,
                    fontSize: '0.78rem',
                    cursor: 'pointer',
                    background: lang === 'hi' ? '#fae38c' : 'transparent',
                    color: lang === 'hi' ? '#1c1c1e' : '#e5e4fa'
                  }}
                >
                  हिन्दी (Hindi)
                </button>
              </div>

              <button
                type="button"
                className="pill-btn"
                onClick={() => {
                  setVoiceOn((v) => !v);
                  if (voiceOn) stopSpeaking();
                }}
              >
                {voiceOn ? <Volume2 size={15} /> : <VolumeX size={15} />}
                {voiceOn ? (isHi ? 'आवाज़ चालू' : 'Voiceover ON') : isHi ? 'म्यूट' : 'Muted'}
              </button>
            </div>
          </div>

          <h3 style={{ margin: '12px 0 6px', fontSize: '1.25rem' }}>
            {isHi ? selectedVideo.titleHi || selectedVideo.title : selectedVideo.title}
          </h3>

          {/* Animated Phone Screen Visual Demonstration */}
          <div
            style={{
              background: '#2c2a3e',
              borderRadius: 20,
              padding: 20,
              marginTop: 12,
              border: '2px solid rgba(255,255,255,0.12)',
              minHeight: 210,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 12
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span
                style={{
                  background:
                    currentStep.visualMock.status === 'danger'
                      ? '#ef4444'
                      : currentStep.visualMock.status === 'safe'
                        ? '#22c55e'
                        : '#fae38c',
                  color: currentStep.visualMock.status === 'tip' ? '#1c1c1e' : '#ffffff',
                  padding: '4px 10px',
                  borderRadius: 999,
                  fontSize: '0.75rem',
                  fontWeight: 800
                }}
              >
                {stepCopy.badge}
              </span>
              <span style={{ fontSize: '0.8rem', color: '#c8c6da' }}>
                {isHi ? `अध्याय ${currentStep.time}` : `Chapter ${currentStep.time}`}
              </span>
            </div>

            <div
              style={{
                background: '#ffffff',
                color: '#1c1c1e',
                borderRadius: 16,
                padding: 16,
                textAlign: 'center'
              }}
            >
              <div style={{ fontWeight: 800, fontSize: '1.08rem' }}>{stepCopy.mockTitle}</div>
              <div style={{ fontSize: '0.86rem', color: '#5e5d6b', marginTop: 4 }}>
                {stepCopy.mockSubtitle}
              </div>
            </div>

            <div style={{ background: 'rgba(0,0,0,0.38)', padding: 12, borderRadius: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <div style={{ color: '#fae38c', fontWeight: 800, fontSize: '0.95rem' }}>
                  {stepCopy.heading}
                </div>
                <button
                  type="button"
                  onClick={() => speakText(`${stepCopy.heading}. ${stepCopy.narration}`, { lang: speechLang })}
                  style={{
                    border: '1px solid rgba(250,227,140,0.45)',
                    background: 'rgba(250,227,140,0.14)',
                    color: '#fae38c',
                    borderRadius: 999,
                    padding: '3px 10px',
                    fontSize: '0.74rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4
                  }}
                >
                  <Volume2 size={13} /> {isHi ? 'सुनें' : 'Listen Step'}
                </button>
              </div>
              <p style={{ margin: '6px 0 0', fontSize: '0.96rem', lineHeight: 1.55 }}>
                {stepCopy.narration}
              </p>
            </div>
          </div>

          {/* Video Timeline Controls */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 14, gap: 10, flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', gap: 8 }}>
              <button
                type="button"
                className="primary-btn"
                style={{ background: '#fae38c', color: '#1c1c1e' }}
                onClick={togglePlay}
              >
                {playing ? <Pause size={16} /> : <Play size={16} />}
                {playing
                  ? isHi
                    ? 'रोकें'
                    : 'Pause Walkthrough'
                  : isHi
                    ? 'वीडियो चलाएं'
                    : 'Play Walkthrough'}
              </button>
              <button
                type="button"
                className="pill-btn"
                onClick={() => {
                  setPlaying(false);
                  setStepIdx(0);
                  stopSpeaking();
                }}
              >
                <RotateCcw size={15} /> {isHi ? 'फिर से' : 'Restart'}
              </button>
            </div>

            <button
              type="button"
              className="pill-btn"
              disabled={isWatched}
              onClick={() => onMarkWatched(selectedVideo.id)}
            >
              <CheckCircle2 size={15} />
              {isWatched
                ? isHi
                  ? 'पूरा देखा (+20 अंक)'
                  : 'Watched (+20 pts)'
                : isHi
                  ? 'पूरा हुआ (+20 अंक)'
                  : 'Mark Completed (+20 pts)'}
            </button>
          </div>

          {/* Chapter Buttons */}
          <div style={{ display: 'flex', gap: 8, marginTop: 12, flexWrap: 'wrap' }}>
            {selectedVideo.steps.map((st, idx) => {
              const sc = getStepText(st);
              return (
                <button
                  key={st.time}
                  type="button"
                  onClick={() => {
                    setStepIdx(idx);
                    if (voiceOn) speakText(`${sc.heading}. ${sc.narration}`, { lang: speechLang });
                  }}
                  style={{
                    border: 'none',
                    borderRadius: 10,
                    padding: '6px 10px',
                    cursor: 'pointer',
                    fontWeight: 700,
                    fontSize: '0.78rem',
                    background: idx === stepIdx ? '#8f87f1' : '#323238',
                    color: '#fff'
                  }}
                >
                  {st.time} • {isHi ? `कदम ${idx + 1}` : `Step ${idx + 1}`}
                </button>
              );
            })}
          </div>
        </div>

        {/* Video Tutorial Playlist */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <h4 style={{ margin: 0 }}>
            {isHi ? `आसान वीडियो पाठ (${videos.length})` : `Beginner-Friendly Video Lessons (${videos.length})`}
          </h4>
          {videos.map((vid) => {
            const active = vid.id === selectedVideo.id;
            const done = watchedIds.includes(vid.id);
            return (
              <div
                key={vid.id}
                onClick={() => selectVideo(vid)}
                className="card-surface"
                style={{
                  padding: 14,
                  cursor: 'pointer',
                  background: active ? vid.thumbnailColor : '#ffffff',
                  borderColor: active ? '#1c1c1e' : 'rgba(28,28,30,0.08)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: '0.74rem', fontWeight: 800 }}>{vid.category}</span>
                  {done && (
                    <span style={{ fontSize: '0.74rem', fontWeight: 800, color: '#165e3b' }}>
                      ✅ {isHi ? 'देखा गया' : 'Watched'}
                    </span>
                  )}
                </div>
                <div style={{ fontWeight: 800, marginTop: 4 }}>
                  {isHi ? vid.titleHi || vid.title : vid.title}
                </div>
                <div style={{ fontSize: '0.8rem', color: '#454454', marginTop: 4 }}>
                  {isHi ? vid.summaryHi || vid.summary : vid.summary}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
