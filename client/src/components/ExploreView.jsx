import React, { useEffect, useState } from 'react';
import { ExternalLink, KeyRound, Newspaper, RefreshCw, ShieldCheck } from 'lucide-react';
import { api } from '../utils/api';
import ScamCheckerPanel from './ScamCheckerPanel';

export default function ExploreView({ lang = 'en' }) {
  const [newsData, setNewsData] = useState(null);
  const [loadingNews, setLoadingNews] = useState(true);
  const [apiSettings, setApiSettings] = useState(null);
  const [keysForm, setKeysForm] = useState({
    geminiApiKey: '',
    groqApiKey: '',
    newsdataApiKey: '',
    safeBrowsingKey: ''
  });
  const [savedBanner, setSavedBanner] = useState('');

  const isHi = lang === 'hi';

  const loadExploreData = async () => {
    setLoadingNews(true);
    try {
      const [news, settings] = await Promise.all([api.getIndiaNews(), api.getApiSettings()]);
      setNewsData(news);
      setApiSettings(settings);
    } catch {
      // handled gracefully
    } finally {
      setLoadingNews(false);
    }
  };

  useEffect(() => {
    loadExploreData();
  }, []);

  const handleSaveKeys = async (e) => {
    e.preventDefault();
    await api.saveApiSettings(keysForm);
    setSavedBanner(
      isHi
        ? 'वैकल्पिक मुफ्त API कुंजियां सहेज ली गईं!'
        : 'Optional free API keys saved! Re-fetching settings...'
    );
    setKeysForm({ geminiApiKey: '', groqApiKey: '', newsdataApiKey: '', safeBrowsingKey: '' });
    await loadExploreData();
    setTimeout(() => setSavedBanner(''), 4000);
  };

  return (
    <div className="view-container">
      <div className="view-banner">
        <div>
          <span className="mode-badge-pill">
            {isHi ? (
              <>
                लाइव भारत <span>इंटेलिजेंस हब</span>
              </>
            ) : (
              <>
                Live India <span>Intelligence Hub</span>
              </>
            )}
          </span>
          <h2>
            {isHi
              ? 'मल्टी-API स्कैम जांच, बैंक/PIN वेरिफायर और साइबर अलर्ट'
              : 'Multi-API Scam Analyzer, India Verifiers & Cyber Alerts'}
          </h2>
          <p>
            {isHi
              ? 'भारत के मुफ्त सार्वजनिक API (Google News India RSS, RBI/I4C सलाह, Razorpay IFSC, India Post PIN, Wikipedia, Google DNS और RDAP) द्वारा संचालित।'
              : 'Powered by free Indian & cyber-safety APIs (Google News India RSS, RBI/I4C Advisories, Razorpay Public IFSC, India Post PIN Code, Wikipedia REST, Google DNS-over-HTTPS & RDAP) plus optional free AI keys.'}
          </p>
        </div>
        <button type="button" className="secondary-btn" onClick={loadExploreData}>
          <RefreshCw size={15} /> {isHi ? 'ताज़ा करें' : 'Refresh Feeds'}
        </button>
      </div>

      {/* Multi-API Scam Checker + IFSC + PIN Verifiers */}
      <ScamCheckerPanel lang={lang} />

      {/* Live India Cyber News & Advisories */}
      <div className="card-surface" style={{ marginTop: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 12 }}>
          <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Newspaper size={20} />{' '}
            {isHi ? 'लाइव भारतीय साइबर धोखाधड़ी समाचार व चेतावनियां' : 'Live India Cyber Fraud Alerts & Advisories'}
          </h3>
          {newsData?.sourcesUsed && (
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {newsData.sourcesUsed.map((src) => (
                <span
                  key={src}
                  style={{
                    fontSize: '0.73rem',
                    fontWeight: 700,
                    background: '#d5d4f7',
                    padding: '4px 10px',
                    borderRadius: 999
                  }}
                >
                  {src}
                </span>
              ))}
            </div>
          )}
        </div>

        {loadingNews ? (
          <p>{isHi ? 'भारतीय साइबर अलर्ट लोड हो रहे हैं...' : 'Loading India cyber awareness alerts...'}</p>
        ) : (
          <div className="two-col-grid">
            {(newsData?.articles || []).map((art, idx) => (
              <a
                key={`${art.title}-${idx}`}
                href={art.url}
                target="_blank"
                rel="noreferrer"
                style={{
                  textDecoration: 'none',
                  color: 'inherit',
                  background: '#f8f7fc',
                  padding: 15,
                  borderRadius: 16,
                  border: '1.5px solid rgba(28,28,30,0.08)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 8
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontWeight: 700, color: '#5e56c7' }}>
                    <span>{art.category}</span>
                    <span>{art.publishedAt}</span>
                  </div>
                  <div style={{ fontWeight: 800, marginTop: 4 }}>{art.title}</div>
                  <p style={{ margin: '6px 0 0', fontSize: '0.84rem', color: '#5e5d6b' }}>{art.summary}</p>
                </div>
                <div style={{ fontSize: '0.78rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 5 }}>
                  {art.source} <ExternalLink size={12} />
                </div>
              </a>
            ))}
          </div>
        )}
      </div>

      {/* Free Built-in APIs & Optional Multi-Key Configuration */}
      <div className="two-col-grid" style={{ marginTop: 20 }}>
        <div className="card-surface">
          <h3 style={{ margin: '0 0 10px', display: 'flex', alignItems: 'center', gap: 8 }}>
            <ShieldCheck size={19} color="#165e3b" />{' '}
            {isHi ? 'बिना API कुंजी के सक्रिय मुफ्त स्रोत' : 'Active Free Zero-Key APIs'}
          </h3>
          <div style={{ display: 'grid', gap: 8 }}>
            {(apiSettings?.freeBuiltInApis || []).map((item) => (
              <div
                key={item.name}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '9px 12px',
                  borderRadius: 12,
                  background: '#f6f5fc',
                  fontSize: '0.86rem'
                }}
              >
                <strong>{item.name}</strong>
                <span style={{ color: '#165e3b', fontWeight: 700 }}>
                  {isHi ? 'सक्रिय (मुफ्त)' : item.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="card-surface">
          <h3 style={{ margin: '0 0 6px', display: 'flex', alignItems: 'center', gap: 8 }}>
            <KeyRound size={19} />{' '}
            {isHi ? 'वैकल्पिक मुफ्त AI / सुरक्षा API कुंजियां' : 'Optional Free-Tier API Keys (Multi-API Boost)'}
          </h3>
          <p style={{ margin: '0 0 12px', fontSize: '0.83rem', color: '#5e5d6b' }}>
            {isHi
              ? 'वेबसाइट बिना किसी कुंजी के भी 100% चलती है। अतिरिक्त AI सलाह के लिए आप मुफ्त Gemini, Groq, NewsData.io या Google Safe Browsing कुंजी जोड़ सकते हैं।'
              : 'Already works 100% without keys. Optionally connect free keys (Google AI Studio Gemini, Groq, NewsData.io India, Google Safe Browsing) for extra AI & threat-feed fusion.'}
          </p>
          <form onSubmit={handleSaveKeys} style={{ display: 'grid', gap: 8 }}>
            <input
              type="password"
              value={keysForm.geminiApiKey}
              onChange={(e) => setKeysForm((p) => ({ ...p, geminiApiKey: e.target.value }))}
              placeholder={`Gemini Free API Key ${apiSettings?.optionalKeys?.geminiApiKey ? '(Configured ✅)' : '(Optional)'}`}
              style={{ padding: '9px 12px', borderRadius: 12, border: '1.5px solid rgba(28,28,30,0.16)' }}
            />
            <input
              type="password"
              value={keysForm.groqApiKey}
              onChange={(e) => setKeysForm((p) => ({ ...p, groqApiKey: e.target.value }))}
              placeholder={`Groq Free API Key ${apiSettings?.optionalKeys?.groqApiKey ? '(Configured ✅)' : '(Optional)'}`}
              style={{ padding: '9px 12px', borderRadius: 12, border: '1.5px solid rgba(28,28,30,0.16)' }}
            />
            <input
              type="password"
              value={keysForm.newsdataApiKey}
              onChange={(e) => setKeysForm((p) => ({ ...p, newsdataApiKey: e.target.value }))}
              placeholder={`NewsData.io India Key ${apiSettings?.optionalKeys?.newsdataApiKey ? '(Configured ✅)' : '(Optional)'}`}
              style={{ padding: '9px 12px', borderRadius: 12, border: '1.5px solid rgba(28,28,30,0.16)' }}
            />
            <input
              type="password"
              value={keysForm.safeBrowsingKey}
              onChange={(e) => setKeysForm((p) => ({ ...p, safeBrowsingKey: e.target.value }))}
              placeholder={`Google Safe Browsing Key ${apiSettings?.optionalKeys?.safeBrowsingKey ? '(Configured ✅)' : '(Optional)'}`}
              style={{ padding: '9px 12px', borderRadius: 12, border: '1.5px solid rgba(28,28,30,0.16)' }}
            />
            <button type="submit" className="primary-btn">
              {isHi ? 'वैकल्पिक कुंजियां सहेजें' : 'Save Optional Keys'}
            </button>
            {savedBanner && <div style={{ color: '#165e3b', fontWeight: 700, fontSize: '0.84rem' }}>{savedBanner}</div>}
          </form>
        </div>
      </div>
    </div>
  );
}
