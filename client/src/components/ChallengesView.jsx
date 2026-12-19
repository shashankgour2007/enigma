import React, { useState } from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight, ShieldAlert, Trophy, Volume2, XCircle } from 'lucide-react';
import { speakText } from '../utils/speech';

export default function ChallengesView({
  challenges,
  lang = 'en',
  solvedIds,
  onSolveChallenge,
  activeMemberName
}) {
  const [index, setIndex] = useState(0);
  const [selectedGuess, setSelectedGuess] = useState(null); // true = Scam, false = Safe

  const raw = challenges[index];
  if (!raw) return null;

  const isHi = lang === 'hi';
  const current = isHi && raw.hi ? { ...raw, ...raw.hi } : raw;

  const alreadySolved = solvedIds.includes(current.id);
  const answered = selectedGuess !== null;
  const isCorrect = answered && selectedGuess === current.isScam;

  const handleChoose = (guessIsScam) => {
    setSelectedGuess(guessIsScam);
    if (guessIsScam === current.isScam && !alreadySolved) {
      onSolveChallenge(current.id, current.points);
    }
  };

  const goTo = (nextIdx) => {
    setIndex(nextIdx);
    setSelectedGuess(null);
  };

  return (
    <div className="view-container">
      <div className="view-banner">
        <div>
          <span className="mode-badge-pill">
            {isHi ? (
              <>
                स्कैम <span>पहचान लैब</span>
              </>
            ) : (
              <>
                Spot the <span>Scam Lab</span>
              </>
            )}
          </span>
          <h2>
            {isHi
              ? 'इंटरैक्टिव "स्कैम पहचानो" अभ्यास'
              : 'Interactive Identify-the-Scam Challenges'}
          </h2>
          <p>
            {isHi
              ? 'माता-पिता व दादा-दादी के साथ अभ्यास करें! हर वास्तविक SMS, WhatsApp या कॉल को पढ़ें/सुनें और तय करें कि यह स्कैम है या सुरक्षित।'
              : 'Practice together with parents & grandparents! Read or listen to each real-life Indian SMS, WhatsApp, or call—and decide if it is Scam or Safe.'}
          </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div className="card-surface" style={{ padding: '10px 16px', display: 'flex', alignItems: 'center', gap: 8 }}>
            <Trophy size={20} color="#d97706" />
            <div>
              <div style={{ fontWeight: 800 }}>
                {solvedIds.length} / {challenges.length} {isHi ? 'हल किए' : 'Solved'}
              </div>
              <div style={{ fontSize: '0.75rem', color: '#5e5d6b' }}>{activeMemberName}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scenario Selector Dots */}
      <div className="filter-pills-row">
        {challenges.map((ch, idx) => {
          const solved = solvedIds.includes(ch.id);
          return (
            <button
              key={ch.id}
              type="button"
              className={`filter-pill ${idx === index ? 'active' : ''}`}
              onClick={() => goTo(idx)}
            >
              {solved ? '✅ ' : ''}#{idx + 1} {ch.channel}
            </button>
          );
        })}
      </div>

      <div className="card-surface" style={{ maxWidth: 860, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <div>
            <span className="severity-tag severity-Medium">
              {current.channel} • {current.difficulty} • +{current.points} {isHi ? 'अंक' : 'pts'}
            </span>
            <h3 style={{ margin: '8px 0 2px', fontSize: '1.25rem' }}>{current.title}</h3>
          </div>
          <button
            type="button"
            className="pill-btn"
            onClick={() =>
              speakText(`${current.title}. ${current.message}`, {
                lang: isHi ? 'hi-IN' : 'en-IN'
              })
            }
          >
            <Volume2 size={16} /> {isHi ? 'सुनें' : 'Read Aloud'}
          </button>
        </div>

        {/* Simulated Phone Message Card */}
        <div className="realistic-mock-box" style={{ marginTop: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', color: '#c8c6da' }}>
            <span>
              {isHi ? 'भेजने वाला:' : 'From:'} {current.sender}
            </span>
            <span>{current.channel}</span>
          </div>
          <div className="realistic-bubble" style={{ fontSize: '1.05rem', lineHeight: 1.55 }}>
            {current.message}
          </div>
        </div>

        {/* Decision Buttons */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 18 }}>
          <button
            type="button"
            onClick={() => handleChoose(true)}
            style={{
              padding: '16px 14px',
              borderRadius: 18,
              border: '2px solid #a62626',
              background: selectedGuess === true ? '#a62626' : '#fde2e1',
              color: selectedGuess === true ? '#ffffff' : '#a62626',
              fontWeight: 800,
              fontSize: '1rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8
            }}
          >
            <ShieldAlert size={20} /> {isHi ? '🚨 यह स्कैम (धोखा) है!' : '🚨 It’s a SCAM!'}
          </button>
          <button
            type="button"
            onClick={() => handleChoose(false)}
            style={{
              padding: '16px 14px',
              borderRadius: 18,
              border: '2px solid #165e3b',
              background: selectedGuess === false ? '#165e3b' : '#dff5e9',
              color: selectedGuess === false ? '#ffffff' : '#165e3b',
              fontWeight: 800,
              fontSize: '1rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8
            }}
          >
            <CheckCircle2 size={20} /> {isHi ? '✅ सुरक्षित लग रहा है' : '✅ Looks SAFE'}
          </button>
        </div>

        {answered && (
          <div
            style={{
              marginTop: 16,
              padding: 16,
              borderRadius: 18,
              background: isCorrect ? '#e7f8ef' : '#fff1cc',
              border: '2px solid rgba(28,28,30,0.1)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 800, fontSize: '1.05rem' }}>
              {isCorrect ? (
                <>
                  <CheckCircle2 color="#165e3b" />{' '}
                  {isHi
                    ? `बिल्कुल सही! ${alreadySolved ? 'बहुत बढ़िया अभ्यास!' : `+${current.points} अंक मिले!`}`
                    : `Correct! ${alreadySolved ? 'Great practice!' : `+${current.points} points earned!`}`}
                </>
              ) : (
                <>
                  <XCircle color="#a62626" />{' '}
                  {isHi ? 'अच्छा प्रयास—आइए सुराग ध्यान से देखें:' : 'Good try—let’s check the clues carefully:'}
                </>
              )}
            </div>
            <p style={{ margin: '8px 0' }}>{current.explanation}</p>
            <strong>{isHi ? 'बुजुर्गों को दिखाने वाले मुख्य सुराग:' : 'Key Clues to Point Out to Elders:'}</strong>
            <ul style={{ margin: '6px 0 0', paddingLeft: 20 }}>
              {current.redFlags.map((rf, i) => (
                <li key={i}>{rf}</li>
              ))}
            </ul>
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 18 }}>
          <button
            type="button"
            className="secondary-btn"
            disabled={index === 0}
            onClick={() => goTo(index - 1)}
          >
            <ChevronLeft size={16} /> {isHi ? 'पिछला' : 'Previous'}
          </button>
          <button
            type="button"
            className="primary-btn"
            disabled={index === challenges.length - 1}
            onClick={() => goTo(index + 1)}
          >
            {isHi ? 'अगला सवाल' : 'Next Scenario'} <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
