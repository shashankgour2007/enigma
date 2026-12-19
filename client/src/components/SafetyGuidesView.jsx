import React, { useState } from 'react';
import { CheckCircle2, Download, Eye, FileText, Printer } from 'lucide-react';

export default function SafetyGuidesView({ guides, lang = 'en', downloadedIds, onTrackDownload }) {
  const [previewId, setPreviewId] = useState(guides[0]?.id || null);

  const isHi = lang === 'hi';
  const mapGuide = (g) => (isHi && g.hi ? { ...g, ...g.hi } : g);
  const localizedGuides = guides.map(mapGuide);
  const previewGuide = localizedGuides.find((g) => g.id === previewId) || localizedGuides[0] || null;

  const handleDownload = (guide) => {
    onTrackDownload(guide.id);
    window.open(`/api/guides/${encodeURIComponent(guide.id)}/download?lang=${lang}`, '_blank');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="two-col-grid">
        {localizedGuides.map((guide) => {
          const downloaded = downloadedIds.includes(guide.id);
          return (
            <div
              key={guide.id}
              className="card-surface"
              style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 12 }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <span
                    style={{
                      background: guide.accent,
                      padding: '4px 10px',
                      borderRadius: 999,
                      fontSize: '0.76rem',
                      fontWeight: 800
                    }}
                  >
                    <FileText size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                    {guide.format}
                  </span>
                  <span style={{ fontSize: '0.76rem', fontWeight: 700, color: '#5e5d6b' }}>
                    {guide.audience}
                  </span>
                </div>
                <h3 style={{ margin: '10px 0 6px' }}>{guide.title}</h3>
                <p style={{ margin: 0, fontSize: '0.88rem', color: '#5e5d6b' }}>{guide.description}</p>
              </div>

              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={() => setPreviewId(guide.id)}
                >
                  <Eye size={15} /> {isHi ? 'देखें' : 'Preview'}
                </button>
                <button
                  type="button"
                  className="primary-btn"
                  onClick={() => handleDownload(guide)}
                >
                  <Download size={15} />
                  {downloaded
                    ? isHi
                      ? 'फिर से डाउनलोड करें'
                      : 'Download Again'
                    : isHi
                      ? 'गाइड डाउनलोड करें (+15 अंक)'
                      : 'Download Guide (+15 pts)'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {previewGuide && (
        <div className="card-surface" style={{ background: '#fffdf5', borderColor: '#f4cc4d' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <div>
              <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#5e56c7' }}>
                {isHi ? 'प्रिंट करने के लिए तैयार' : 'PRINT-READY PREVIEW'} • {previewGuide.pages}
              </span>
              <h3 style={{ margin: '4px 0 0' }}>{previewGuide.title}</h3>
            </div>
            <button type="button" className="pill-btn" onClick={() => window.print()}>
              <Printer size={15} /> {isHi ? 'पेज प्रिंट करें' : 'Print Page'}
            </button>
          </div>

          {previewGuide.sections.map((sec) => (
            <div key={sec.heading} className="detail-section" style={{ background: '#ffffff' }}>
              <h4>
                <CheckCircle2 size={17} color="#165e3b" /> {sec.heading}
              </h4>
              <ul style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 6 }}>
                {sec.items.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
