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
import { scamField } from '../i18n/uiStrings';

export default function ScamDetailModal({
  scam,
  lang = 'en',
  onClose,
  isCompleted,
  onMarkCompleted,
  activeMemberName
}) {
  const [wikiContext, setWikiContext] = useState(null);
  const [speaking, setSpeaking] = useState(false);

  const isHi = lang === 'hi';
  const viewScam = scamField(scam, lang);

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
    const script = isHi
      ? `${viewScam.name}. आसान समझ: ${viewScam.simpleExplanation}. खतरे के संकेत: ${viewScam.warningSigns.join('। ')}. सुनहरा नियम: ${viewScam.preventionRule}`
      : `${viewScam.name}. Simple explanation: ${viewScam.simpleExplanation}. Warning signs include: ${viewScam.warningSigns.join('. ')}. Golden rule: ${viewScam.preventionRule}`;
    setSpeaking(true);
    speakText(script, {
      lang: isHi ? 'hi-IN' : 'en-IN',
      onEnd: () => setSpeaking(false)
    });
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
              <span className={`severity-tag severity-${scam.severity}`}>
                {isHi
                  ? scam.severity === 'Critical'
                    ? 'अति गंभीर जोखिम'
                    : scam.severity === 'High'
                      ? 'उच्च जोखिम'
                      : 'मध्यम जोखिम'
                  : `${scam.severity} Risk`}
              </span>
              <span className="filter-pill" style={{ padding: '4px 10px', fontSize: '0.75rem' }}>
                {viewScam.categoryLabel}
              </span>
              <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#5e56c7' }}>
                {isHi ? `स्कैम #${scam.id} / 20` : `Scam #${scam.id} of 20`}
              </span>
            </div>
            <h2 style={{ margin: 0, fontSize: '1.45rem', lineHeight: 1.25 }}>{viewScam.name}</h2>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button
              type="button"
              className={`pill-btn ${speaking ? 'active-toggle' : ''}`}
              onClick={handleToggleReadAloud}
              title={isHi ? 'आवाज़ में सुनें' : 'Listen in simple voice for elders'}
            >
              {speaking ? <VolumeX size={16} /> : <Volume2 size={16} />}
              {speaking ? (isHi ? 'रोकें' : 'Stop') : isHi ? 'सुनें' : 'Listen'}
            </button>
            <button type="button" className="icon-circle-btn" onClick={onClose} aria-label="Close">
              <X size={18} />
            </button>
          </div>
        </div>

        {/* 1. Simple Explanation */}
        <div className="detail-section" style={{ background: '#fff9df', borderColor: '#f4cc4d' }}>
          <h4>
            <Lightbulb size={18} />{' '}
            {isHi ? 'आसान भाषा में समझ (दादा-दादी और माता-पिता के लिए)' : 'Simple Explanation (For Grandparents & Parents)'}
          </h4>
          <p style={{ margin: 0, fontSize: '1.02rem' }}>{viewScam.simpleExplanation}</p>
          <div
            style={{
              marginTop: 10,
              padding: '10px 12px',
              background: '#ffffff',
              borderRadius: 12,
              fontSize: '0.9rem'
            }}
          >
            <strong>👨‍👩‍👧 {isHi ? 'युवा परिवार इसे कैसे सिखाएं:' : 'How Younger Family Can Teach This:'}</strong>{' '}
            {viewScam.teachTogetherTip}
          </div>
        </div>

        {/* 2. How Scammers Approach Victims */}
        <div className="detail-section">
          <h4>
            <Footprints size={18} />{' '}
            {isHi ? 'ठग शिकार को कैसे फंसाते हैं (कदम-दर-कदम)' : 'How Scammers Approach Victims (Step-by-Step)'}
          </h4>
          <ol style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 6 }}>
            {viewScam.howScammersApproach.map((step, idx) => (
              <li key={idx}>{step}</li>
            ))}
          </ol>
        </div>

        {/* 3. Warning Signs */}
        <div className="detail-section" style={{ background: '#fff3f2', borderColor: '#f5bcbc' }}>
          <h4 style={{ color: '#a62626' }}>
            <AlertTriangle size={18} />{' '}
            {isHi ? 'खतरे के संकेत (सावधानियां)' : 'Warning Signs (Red Flags)'}
          </h4>
          <ul style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 6 }}>
            {viewScam.warningSigns.map((sign, idx) => (
              <li key={idx}>{sign}</li>
            ))}
          </ul>
        </div>

        {/* 4. Realistic Example */}
        <div className="realistic-mock-box">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
            <span style={{ color: '#fae38c', fontWeight: 800, fontSize: '0.85rem' }}>
              {isHi ? 'असली जैसा उदाहरण' : 'REALISTIC EXAMPLE'} • {viewScam.realisticExample.format.toUpperCase()}
            </span>
            <span style={{ fontSize: '0.78rem', color: '#c8c6da' }}>{viewScam.realisticExample.sender}</span>
          </div>
          <div style={{ fontWeight: 800, marginTop: 4 }}>{viewScam.realisticExample.title}</div>
          <div className="realistic-bubble">{viewScam.realisticExample.transcript}</div>
          <div style={{ fontSize: '0.88rem', color: '#e5e4fa' }}>
            <strong>{isHi ? 'यह जाल क्यों है:' : 'Why it’s a trap:'}</strong> {viewScam.realisticExample.breakdown}
          </div>
        </div>

        {/* 5. What to Do If You Encounter It */}
        <div className="detail-section" style={{ background: '#ecf9f1', borderColor: '#a7dfc0' }}>
          <h4 style={{ color: '#165e3b' }}>
            <ShieldCheck size={18} />{' '}
            {isHi ? 'ऐसा होने पर तुरंत क्या करें' : 'What To Do If You Encounter It'}
          </h4>
          <ul style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 6 }}>
            {viewScam.whatToDo.map((action, idx) => (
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
              <strong style={{ color: '#fae38c' }}>{isHi ? 'सुनहरा नियम:' : 'Golden Rule:'}</strong>{' '}
              {viewScam.preventionRule}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 800, color: '#fae38c' }}>
              <PhoneCall size={15} /> {isHi ? '1930 डायल करें (भारत हेल्पलाइन)' : 'Dial 1930 (India Helpline)'}
            </span>
          </div>
        </div>

        {/* Live Free Wikipedia API Context */}
        {wikiContext && (
          <div className="detail-section">
            <h4 style={{ justifyContent: 'space-between' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                <BookOpen size={17} /> {isHi ? 'पृष्ठभूमि जानकारी' : 'Background Context'} ({wikiContext.title})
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
              {isHi ? 'Wikipedia पर पूरा संदर्भ पढ़ें' : 'Read full Wikipedia reference'} <ExternalLink size={13} />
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
            {isHi ? 'सीखने वाले सदस्य:' : 'Learning as:'} <strong>{activeMemberName}</strong>
          </span>
          <button
            type="button"
            className="primary-btn"
            disabled={isCompleted}
            onClick={() => onMarkCompleted(scam.id)}
          >
            <CheckCircle2 size={18} />
            {isCompleted
              ? isHi
                ? 'सीखा और सिखाया गया (+15 अंक)'
                : 'Completed & Taught (+15 pts earned)'
              : isHi
                ? 'सीखा हुआ चिह्नित करें (+15 अंक)'
                : 'Mark as Learned & Taught (+15 pts)'}
          </button>
        </div>
      </div>
    </div>
  );
}
