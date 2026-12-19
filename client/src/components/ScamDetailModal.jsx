import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Footprints,
  Lightbulb,
  PhoneCall,
  ShieldCheck,
  Volume2,
  VolumeX,
  X
} from 'lucide-react';
import { api } from '../utils/api';
import { speakText, stopSpeaking } from '../utils/speech';

export default function ScamDetailModal({
  scam,
  onClose,
  isCompleted,
  onMarkCompleted,
  activeMemberName
}) {
  const [wikiContext, setWikiContext] = useState(null);
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    let active = true;
    setWikiContext(null);
    api
      .getScamDetail(scam.id)
      .then((res) => {
        if (active && res.wikiContext) {
          setWikiContext(res.wikiContext);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
      stopSpeaking();
    };
  }, [scam.id]);

  const handleToggleReadAloud = () => {
    if (speaking) {
      stopSpeaking();
      setSpeaking(false);
      return;
    }
    const script = `${scam.name}. Simple explanation: ${scam.simpleExplanation}. Warning signs include: ${scam.warningSigns.join('. ')}. Golden rule: ${scam.preventionRule}`;
    setSpeaking(true);
    speakText(script, () => setSpeaking(false));
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
              <span className={`severity-tag severity-${scam.severity}`}>{scam.severity} Risk</span>
              <span className="filter-pill" style={{ padding: '4px 10px', fontSize: '0.75rem' }}>
                {scam.category}
              </span>
              <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#5e56c7' }}>
                Scam #{scam.id} of 20
              </span>
            </div>
            <h2 style={{ margin: 0, fontSize: '1.45rem', lineHeight: 1.25 }}>{scam.name}</h2>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button
              type="button"
              className={`pill-btn ${speaking ? 'active-toggle' : ''}`}
              onClick={handleToggleReadAloud}
              title="Listen in simple voice for elders"
            >
              {speaking ? <VolumeX size={16} /> : <Volume2 size={16} />}
              {speaking ? 'Stop' : 'Listen'}
            </button>
            <button type="button" className="icon-circle-btn" onClick={onClose} aria-label="Close">
              <X size={18} />
            </button>
          </div>
        </div>

        {/* 1. Simple Explanation */}
        <div className="detail-section" style={{ background: '#fff9df', borderColor: '#f4cc4d' }}>
          <h4>
            <Lightbulb size={18} /> Simple Explanation (For Grandparents & Parents)
          </h4>
          <p style={{ margin: 0, fontSize: '1.02rem' }}>{scam.simpleExplanation}</p>
          <div
            style={{
              marginTop: 10,
              padding: '10px 12px',
              background: '#ffffff',
              borderRadius: 12,
              fontSize: '0.9rem'
            }}
          >
            <strong>👨‍👩‍👧 How Younger Family Can Teach This:</strong> {scam.teachTogetherTip}
          </div>
        </div>

        {/* 2. How Scammers Approach Victims */}
        <div className="detail-section">
          <h4>
            <Footprints size={18} /> How Scammers Approach Victims (Step-by-Step)
          </h4>
          <ol style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 6 }}>
            {scam.howScammersApproach.map((step, idx) => (
              <li key={idx}>{step}</li>
            ))}
          </ol>
        </div>

        {/* 3. Warning Signs */}
        <div className="detail-section" style={{ background: '#fff3f2', borderColor: '#f5bcbc' }}>
          <h4 style={{ color: '#a62626' }}>
            <AlertTriangle size={18} /> Warning Signs (Red Flags)
          </h4>
          <ul style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 6 }}>
            {scam.warningSigns.map((sign, idx) => (
              <li key={idx}>{sign}</li>
            ))}
          </ul>
        </div>

        {/* 4. Realistic Example */}
        <div className="realistic-mock-box">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
            <span style={{ color: '#fae38c', fontWeight: 800, fontSize: '0.85rem' }}>
              REALISTIC EXAMPLE • {scam.realisticExample.format.toUpperCase()}
            </span>
            <span style={{ fontSize: '0.78rem', color: '#c8c6da' }}>{scam.realisticExample.sender}</span>
          </div>
          <div style={{ fontWeight: 800, marginTop: 4 }}>{scam.realisticExample.title}</div>
          <div className="realistic-bubble">{scam.realisticExample.transcript}</div>
          <div style={{ fontSize: '0.88rem', color: '#e5e4fa' }}>
            <strong>Why it’s a trap:</strong> {scam.realisticExample.breakdown}
          </div>
        </div>

        {/* 5. What to Do If You Encounter It */}
        <div className="detail-section" style={{ background: '#ecf9f1', borderColor: '#a7dfc0' }}>
          <h4 style={{ color: '#165e3b' }}>
            <ShieldCheck size={18} /> What To Do If You Encounter It
          </h4>
          <ul style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 6 }}>
            {scam.whatToDo.map((action, idx) => (
              <li key={idx}>{action}</li>
            ))}
          </ul>
          <div
            style={{
              marginTop: 12,
              padding: '10px 14px',
              background: '#1c1c1e',
              color: '#fff',
              borderRadius: 12,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 10,
              flexWrap: 'wrap'
            }}
          >
            <span>
              <strong style={{ color: '#fae38c' }}>Golden Rule:</strong> {scam.preventionRule}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 800, color: '#fae38c' }}>
              <PhoneCall size={15} /> Dial 1930 (India Helpline)
            </span>
          </div>
        </div>

        {/* Live Free Wikipedia API Context */}
        {wikiContext && (
          <div className="detail-section">
            <h4 style={{ justifyContent: 'space-between' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                <BookOpen size={17} /> Background Context ({wikiContext.title})
              </span>
              <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#5e56c7' }}>
                {wikiContext.source}
              </span>
            </h4>
            <p style={{ margin: '0 0 8px', fontSize: '0.88rem', color: '#454454' }}>{wikiContext.extract}</p>
            <a
              href={wikiContext.pageUrl}
              target="_blank"
              rel="noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: '0.82rem', fontWeight: 700 }}
            >
              Read full Wikipedia reference <ExternalLink size={13} />
            </a>
          </div>
        )}

        {/* Footer Action */}
        <div
          style={{
            marginTop: 18,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            flexWrap: 'wrap'
          }}
        >
          <span style={{ fontSize: '0.86rem', color: '#5e5d6b' }}>
            Learning as: <strong>{activeMemberName}</strong>
          </span>
          <button
            type="button"
            className="primary-btn"
            disabled={isCompleted}
            onClick={() => onMarkCompleted(scam.id)}
          >
            <CheckCircle2 size={18} />
            {isCompleted ? 'Completed & Taught (+15 pts earned)' : 'Mark as Learned & Taught (+15 pts)'}
          </button>
        </div>
      </div>
    </div>
  );
}
