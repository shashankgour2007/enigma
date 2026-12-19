import React, { useState } from 'react';
import {
  AlertOctagon,
  Building2,
  CheckCircle2,
  Globe,
  MapPin,
  SearchCheck,
  ShieldAlert,
  Sparkles,
  Volume2
} from 'lucide-react';
import { api } from '../utils/api';
import { speakText } from '../utils/speech';

const SAMPLE_PROMPTS = [
  {
    labelEn: 'Electricity Cut SMS',
    labelHi: 'बिजली कटने का SMS',
    text: 'Dear consumer your electricity power will disconnect tonight at 9.30 pm because previous month bill not update. Call 8927411902 immediately.'
  },
  {
    labelEn: 'Digital Arrest Call',
    labelHi: 'डिजिटल अरेस्ट कॉल',
    text: 'Your FedEx parcel to Taiwan with drugs was seized by Mumbai Customs. You are under Digital Arrest on WhatsApp video. Do not inform family and transfer ₹2,00,000 to RBI verification account.'
  },
  {
    labelEn: 'UPI QR Trap',
    labelHi: 'UPI QR कोड जाल',
    text: 'Namaste uncle, I am Army officer buying your sofa. Scan this QR code and enter your UPI PIN to receive ₹10,000 advance.'
  },
  {
    labelEn: 'Fake KYC .APK',
    labelHi: 'नकली KYC .APK',
    text: 'Dear SBI user your YONO account suspended today. Install http://sbi-kyc-verify88.xyz/SBI_KYC.apk immediately.'
  }
];

export default function ScamCheckerPanel({ compact = false, lang = 'en' }) {
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  // Free India Verifiers (IFSC + PIN Code)
  const [ifscInput, setIfscInput] = useState('');
  const [ifscResult, setIfscResult] = useState(null);
  const [ifscLoading, setIfscLoading] = useState(false);

  const [pinInput, setPinInput] = useState('');
  const [pinResult, setPinResult] = useState(null);
  const [pinLoading, setPinLoading] = useState(false);

  const isHi = lang === 'hi';

  const handleAnalyze = async (textOverride) => {
    const query = (textOverride ?? inputText).trim();
    if (!query) return;
    if (textOverride) setInputText(textOverride);
    setLoading(true);
    setError('');
    try {
      const data = await api.analyzeContent(query, lang);
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyIfsc = async (e) => {
    e.preventDefault();
    if (!ifscInput.trim()) return;
    setIfscLoading(true);
    try {
      const data = await api.verifyIfsc(ifscInput);
      setIfscResult(data);
    } catch (err) {
      setIfscResult({ valid: false, error: err.message });
    } finally {
      setIfscLoading(false);
    }
  };

  const handleVerifyPin = async (e) => {
    e.preventDefault();
    if (!pinInput.trim()) return;
    setPinLoading(true);
    try {
      const data = await api.verifyPincode(pinInput);
      setPinResult(data);
    } catch (err) {
      setPinResult({ valid: false, error: err.message });
    } finally {
      setPinLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="card-surface" style={{ padding: compact ? 16 : 22 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <div>
            <span className="mode-badge-pill" style={{ fontSize: '0.82rem', padding: '5px 12px' }}>
              <Sparkles size={14} /> {isHi ? 'मल्टी-API' : 'Multi-API'} <span>{isHi ? 'स्कैम जांच' : 'Scam Checker'}</span>
            </span>
            <h3 style={{ margin: '8px 0 4px' }}>
              {isHi
                ? 'कोई भी संदिग्ध SMS, WhatsApp संदेश या लिंक यहां पेस्ट करें'
                : 'Paste Any Suspicious SMS, WhatsApp Message, or Link'}
            </h3>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', margin: '10px 0' }}>
          {SAMPLE_PROMPTS.map((sample) => (
            <button
              key={sample.labelEn}
              type="button"
              className="filter-pill"
              style={{ fontSize: '0.76rem', padding: '5px 11px' }}
              onClick={() => handleAnalyze(sample.text)}
            >
              {isHi ? `उदाहरण: ${sample.labelHi}` : `Try: ${sample.labelEn}`}
            </button>
          ))}
        </div>

        <textarea
          rows={compact ? 3 : 4}
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder={
            isHi
              ? "उदाहरण: 'आपका SBI PAN KYC समाप्त हो गया है, bit.ly/... पर क्लिक करें' या कोई संदिग्ध लिंक पेस्ट करें..."
              : "Example: 'Dear customer your SBI PAN KYC expired, click bit.ly/...' or paste a suspicious URL..."
          }
          style={{
            width: '100%',
            borderRadius: 16,
            border: '2px solid rgba(28,28,30,0.14)',
            padding: 12,
            resize: 'vertical',
            background: '#faf9fc'
          }}
        />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 10, gap: 10, flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.78rem', color: '#5e5d6b' }}>
            {isHi
              ? 'भारत स्कैम इंजन + Google DNS + RDAP रजिस्ट्री + वैकल्पिक Gemini/Groq/Safe Browsing से जांच'
              : 'Uses India Scam Engine + Google DNS-over-HTTPS + RDAP Registry + optional Gemini/Groq/Safe Browsing'}
          </span>
          <button
            type="button"
            className="primary-btn"
            disabled={loading || !inputText.trim()}
            onClick={() => handleAnalyze()}
          >
            <SearchCheck size={17} />
            {loading
              ? isHi
                ? 'कई API से जांच हो रही है...'
                : 'Checking Multiple APIs...'
              : isHi
                ? 'अभी सुरक्षा जांचें'
                : 'Check Safety Now'}
          </button>
        </div>

        {error && (
          <div style={{ marginTop: 10, color: '#a62626', fontWeight: 700 }}>{error}</div>
        )}

        {result && (
          <div
            style={{
              marginTop: 16,
              padding: 16,
              borderRadius: 18,
              background:
                result.verdictLevel === 'danger'
                  ? '#fde2e1'
                  : result.verdictLevel === 'warning'
                    ? '#fff1cc'
                    : '#e7f8ef',
              border: '2px solid rgba(28,28,30,0.1)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                {result.verdictLevel === 'danger' ? (
                  <AlertOctagon size={22} color="#a62626" />
                ) : result.verdictLevel === 'warning' ? (
                  <ShieldAlert size={22} color="#8a5a00" />
                ) : (
                  <CheckCircle2 size={22} color="#165e3b" />
                )}
                <strong style={{ fontSize: '1.04rem' }}>{result.verdict}</strong>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span className="pill-btn" style={{ cursor: 'default' }}>
                  {isHi ? `जोखिम स्कोर: ${result.riskScore}/100` : `Risk Score: ${result.riskScore}/100`}
                </span>
                <button
                  type="button"
                  className="pill-btn"
                  onClick={() =>
                    speakText(
                      `${result.verdict}. ${result.redFlags.join('. ')}. ${result.elderGuidance.join('. ')}`,
                      { lang: isHi ? 'hi-IN' : 'en-IN' }
                    )
                  }
                >
                  <Volume2 size={15} /> {isHi ? 'सुनें' : 'Listen'}
                </button>
              </div>
            </div>

            {result.redFlags?.length > 0 && (
              <div style={{ marginTop: 10 }}>
                <strong>{isHi ? 'पहचाने गए सुराग:' : 'Detected Clues:'}</strong>
                <ul style={{ margin: '6px 0 0', paddingLeft: 20 }}>
                  {result.redFlags.map((f, i) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>
              </div>
            )}

            {result.domainReports?.length > 0 && (
              <div style={{ marginTop: 10, background: 'rgba(255,255,255,0.75)', padding: 10, borderRadius: 12 }}>
                <strong style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <Globe size={15} /> {isHi ? 'लाइव वेबसाइट/डोमेन जांच:' : 'Live Domain Check:'}
                </strong>
                {result.domainReports.map((d) => (
                  <div key={d.hostname} style={{ fontSize: '0.86rem', marginTop: 4 }}>
                    <code>{d.hostname}</code> — DNS:{' '}
                    <strong>
                      {d.resolves === null
                        ? isHi
                          ? 'अज्ञात'
                          : 'Unknown'
                        : d.resolves
                          ? isHi
                            ? 'सक्रिय'
                            : 'Yes'
                          : isHi
                            ? 'निष्क्रिय'
                            : 'No'}
                    </strong>
                    {d.domainAgeDays !== null &&
                      (isHi ? ` • ${d.domainAgeDays} दिन पुरानी` : ` • Registered ${d.domainAgeDays} days ago`)}
                  </div>
                ))}
              </div>
            )}

            {result.aiInsight && (
              <div style={{ marginTop: 10, background: '#ffffff', padding: 12, borderRadius: 12 }}>
                <strong>✨ {result.aiInsight.provider}:</strong>
                <p style={{ margin: '4px 0 0' }}>{result.aiInsight.text}</p>
              </div>
            )}

            <div style={{ marginTop: 10 }}>
              <strong>{isHi ? 'माता-पिता / दादा-दादी को क्या सलाह दें:' : 'What To Tell Parents / Grandparents:'}</strong>
              <ul style={{ margin: '6px 0 0', paddingLeft: 20 }}>
                {result.elderGuidance.map((g, i) => (
                  <li key={i}>{g}</li>
                ))}
              </ul>
            </div>

            <div style={{ marginTop: 10, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {result.sourcesUsed?.map((src) => (
                <span
                  key={src}
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    background: '#1c1c1e',
                    color: '#fae38c',
                    padding: '3px 9px',
                    borderRadius: 999
                  }}
                >
                  {src}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {!compact && (
        <div className="two-col-grid">
          {/* Free Razorpay Public IFSC Verifier */}
          <div className="card-surface">
            <h4 style={{ margin: '0 0 6px', display: 'flex', alignItems: 'center', gap: 7 }}>
              <Building2 size={18} /> {isHi ? 'मुफ्त भारतीय बैंक IFSC जांच' : 'Free Indian Bank IFSC Verifier'}
            </h4>
            <p style={{ margin: '0 0 10px', fontSize: '0.84rem', color: '#5e5d6b' }}>
              {isHi
                ? 'किसी कॉलर या खरीदार द्वारा दिए गए बैंक IFSC की असलियत जांचें (Razorpay Public IFSC API)।'
                : 'Verify if a bank IFSC shared by a caller or buyer is real (powered by Razorpay Public IFSC API).'}
            </p>
            <form onSubmit={handleVerifyIfsc} style={{ display: 'flex', gap: 8 }}>
              <input
                type="text"
                value={ifscInput}
                onChange={(e) => setIfscInput(e.target.value)}
                placeholder={isHi ? 'जैसे: SBIN0000691' : 'e.g., SBIN0000691'}
                style={{
                  flex: 1,
                  padding: '9px 12px',
                  borderRadius: 12,
                  border: '1.5px solid rgba(28,28,30,0.16)'
                }}
              />
              <button type="submit" className="primary-btn" disabled={ifscLoading}>
                {ifscLoading ? '...' : isHi ? 'जांचें' : 'Verify'}
              </button>
            </form>
            {ifscResult && (
              <div style={{ marginTop: 10, fontSize: '0.86rem', padding: 10, borderRadius: 12, background: '#f6f5fc' }}>
                {ifscResult.valid ? (
                  <>
                    <strong>✅ {ifscResult.bank}</strong> ({ifscResult.branch})
                    <div>{ifscResult.city}, {ifscResult.state}</div>
                    <div style={{ fontSize: '0.78rem', color: '#5e56c7' }}>{ifscResult.source}</div>
                  </>
                ) : (
                  <span style={{ color: '#a62626', fontWeight: 700 }}>{ifscResult.error}</span>
                )}
              </div>
            )}
          </div>

          {/* Free India Post PIN Code Verifier */}
          <div className="card-surface">
            <h4 style={{ margin: '0 0 6px', display: 'flex', alignItems: 'center', gap: 7 }}>
              <MapPin size={18} /> {isHi ? 'मुफ्त इंडिया पोस्ट PIN कोड जांच' : 'Free India Post PIN Code Verifier'}
            </h4>
            <p style={{ margin: '0 0 10px', fontSize: '0.84rem', color: '#5e5d6b' }}>
              {isHi
                ? 'संदिग्ध कूरियर या विक्रेता का पता इंडिया पोस्ट के आधिकारिक API से जांचें।'
                : 'Check suspicious courier/seller sender addresses using the official India Post API.'}
            </p>
            <form onSubmit={handleVerifyPin} style={{ display: 'flex', gap: 8 }}>
              <input
                type="text"
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder={isHi ? 'जैसे: 110001' : 'e.g., 110001'}
                style={{
                  flex: 1,
                  padding: '9px 12px',
                  borderRadius: 12,
                  border: '1.5px solid rgba(28,28,30,0.16)'
                }}
              />
              <button type="submit" className="primary-btn" disabled={pinLoading}>
                {pinLoading ? '...' : isHi ? 'जांचें' : 'Verify'}
              </button>
            </form>
            {pinResult && (
              <div style={{ marginTop: 10, fontSize: '0.86rem', padding: 10, borderRadius: 12, background: '#f6f5fc' }}>
                {pinResult.valid ? (
                  <>
                    <strong>✅ {pinResult.offices[0]?.district}, {pinResult.offices[0]?.state}</strong>
                    <div>{isHi ? 'डाकघर:' : 'Post Offices:'} {pinResult.offices.map((o) => o.name).join(', ')}</div>
                    <div style={{ fontSize: '0.78rem', color: '#5e56c7' }}>{pinResult.source}</div>
                  </>
                ) : (
                  <span style={{ color: '#a62626', fontWeight: 700 }}>{pinResult.error}</span>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
