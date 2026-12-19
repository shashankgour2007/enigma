import React, { useEffect, useState } from 'react';
import { CheckCircle2, Pause, Play, RotateCcw, Video, Volume2, VolumeX } from 'lucide-react';
import { speakText, stopSpeaking } from '../utils/speech';

export default function VideoTutorialsView({ videos, watchedIds, onMarkWatched }) {
  const [selectedVideo, setSelectedVideo] = useState(videos[0] || null);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [voiceOn, setVoiceOn] = useState(true);

  useEffect(() => {
    if (!selectedVideo && videos.length > 0) {
      setSelectedVideo(videos[0]);
    }
  }, [videos, selectedVideo]);

  useEffect(() => {
    if (!playing || !selectedVideo) return undefined;
    const currentStep = selectedVideo.steps[stepIdx];
    if (voiceOn && currentStep) {
      speakText(`${currentStep.heading}. ${currentStep.narration}`);
    }
    const timer = setTimeout(() => {
      if (stepIdx < selectedVideo.steps.length - 1) {
        setStepIdx((prev) => prev + 1);
      } else {
        setPlaying(false);
        onMarkWatched(selectedVideo.id);
      }
    }, 8500);
    return () => clearTimeout(timer);
  }, [playing, stepIdx, selectedVideo, voiceOn, onMarkWatched]);

  useEffect(() => () => stopSpeaking(), []);

  if (!selectedVideo) return null;
  const currentStep = selectedVideo.steps[stepIdx] || selectedVideo.steps[0];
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
            <button
              type="button"
              className="pill-btn"
              onClick={() => {
                setVoiceOn((v) => !v);
                if (voiceOn) stopSpeaking();
              }}
            >
              {voiceOn ? <Volume2 size={15} /> : <VolumeX size={15} />}
              {voiceOn ? 'Voiceover ON' : 'Muted'}
            </button>
          </div>

          <h3 style={{ margin: '12px 0 6px', fontSize: '1.25rem' }}>{selectedVideo.title}</h3>

          {/* Animated Phone Screen Visual Demonstration */}
          <div
            style={{
              background: '#2c2a3e',
              borderRadius: 20,
              padding: 20,
              marginTop: 12,
              border: '2px solid rgba(255,255,255,0.12)',
              minHeight: 200,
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
                {currentStep.visualMock.badge}
              </span>
              <span style={{ fontSize: '0.8rem', color: '#c8c6da' }}>Chapter {currentStep.time}</span>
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
              <div style={{ fontWeight: 800, fontSize: '1.08rem' }}>{currentStep.visualMock.title}</div>
              <div style={{ fontSize: '0.86rem', color: '#5e5d6b', marginTop: 4 }}>
                {currentStep.visualMock.subtitle}
              </div>
            </div>

            <div style={{ background: 'rgba(0,0,0,0.38)', padding: 12, borderRadius: 12 }}>
              <div style={{ color: '#fae38c', fontWeight: 800, fontSize: '0.92rem' }}>
                {currentStep.heading}
              </div>
              <p style={{ margin: '4px 0 0', fontSize: '0.95rem', lineHeight: 1.5 }}>
                {currentStep.narration}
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
                {playing ? 'Pause Walkthrough' : 'Play Walkthrough'}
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
                <RotateCcw size={15} /> Restart
              </button>
            </div>

            <button
              type="button"
              className="pill-btn"
              disabled={isWatched}
              onClick={() => onMarkWatched(selectedVideo.id)}
            >
              <CheckCircle2 size={15} />
              {isWatched ? 'Watched (+20 pts)' : 'Mark Completed (+20 pts)'}
            </button>
          </div>

          {/* Chapter Buttons */}
          <div style={{ display: 'flex', gap: 8, marginTop: 12, flexWrap: 'wrap' }}>
            {selectedVideo.steps.map((st, idx) => (
              <button
                key={st.time}
                type="button"
                onClick={() => {
                  setStepIdx(idx);
                  if (voiceOn) speakText(`${st.heading}. ${st.narration}`);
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
                {st.time} • Step {idx + 1}
              </button>
            ))}
          </div>
        </div>

        {/* Video Tutorial Playlist */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <h4 style={{ margin: 0 }}>Beginner-Friendly Video Lessons ({videos.length})</h4>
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
                      ✅ Watched
                    </span>
                  )}
                </div>
                <div style={{ fontWeight: 800, marginTop: 4 }}>{vid.title}</div>
                <div style={{ fontSize: '0.8rem', color: '#454454', marginTop: 4 }}>{vid.summary}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
