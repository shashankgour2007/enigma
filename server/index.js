import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { SCAMS } from './data/scamsData.js';
import {
  CHALLENGES_HI,
  DAILY_TIPS_HI,
  SAFETY_GUIDES_HI,
  SCAM_OF_THE_WEEK_HI,
  SCAMS_HI
} from './data/hindiData.js';
import {
  CHALLENGES,
  DAILY_TIPS,
  SAFETY_GUIDES,
  SCAM_OF_THE_WEEK,
  VIDEO_TUTORIALS
} from './data/learningData.js';
import {
  analyzeSuspiciousContent,
  fetchIndiaCyberNews,
  fetchWikipediaContext,
  verifyIndiaPincode,
  verifyIndianIfsc
} from './services/indiaApis.js';
import { getEffectiveApiKeys, readDb, writeDb } from './services/store.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = Number(process.env.PORT || 5000);

app.use(cors());
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'CyberMitra Family Scam Academy API',
    scamsCount: SCAMS.length,
    timestamp: new Date().toISOString()
  });
});

const attachScamHi = (s) => ({ ...s, hi: SCAMS_HI[s.id] || null });

// 20 Major Scams
app.get('/api/scams', (req, res) => {
  const { category, q } = req.query;
  let items = SCAMS.map(attachScamHi);
  if (category && category !== 'All') {
    items = items.filter((s) => s.category.toLowerCase() === String(category).toLowerCase());
  }
  if (q && String(q).trim()) {
    const query = String(q).trim().toLowerCase();
    items = items.filter(
      (s) =>
        s.name.toLowerCase().includes(query) ||
        s.shortTag.toLowerCase().includes(query) ||
        s.simpleExplanation.toLowerCase().includes(query) ||
        s.category.toLowerCase().includes(query) ||
        (s.hi?.name || '').toLowerCase().includes(query) ||
        (s.hi?.simpleExplanation || '').toLowerCase().includes(query)
    );
  }
  res.json({ total: items.length, scams: items });
});

app.get('/api/scams/:idOrSlug', async (req, res) => {
  const param = req.params.idOrSlug;
  const rawScam = SCAMS.find((s) => String(s.id) === param || s.slug === param);
  if (!rawScam) {
    return res.status(404).json({ error: 'Scam topic not found' });
  }
  const wikiContext = await fetchWikipediaContext(rawScam.wikipediaTopic);
  res.json({ scam: attachScamHi(rawScam), wikiContext });
});

// Daily Tip & Scam of the Week
app.get('/api/daily-tip', (_req, res) => {
  const now = new Date();
  const startOfYear = new Date(now.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((now - startOfYear) / 86400000);
  const enrichTip = (t) => ({ ...t, hi: DAILY_TIPS_HI[t.id] || null });
  const todayTip = enrichTip(DAILY_TIPS[dayOfYear % DAILY_TIPS.length]);
  res.json({
    todayTip,
    allTips: DAILY_TIPS.map(enrichTip),
    dateLabel: now.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short' }),
    dateLabelHi: now.toLocaleDateString('hi-IN', { weekday: 'long', day: 'numeric', month: 'short' })
  });
});

app.get('/api/scam-of-the-week', (_req, res) => {
  const featuredScam = SCAMS.find((s) => s.id === SCAM_OF_THE_WEEK.scamId) || SCAMS[1];
  res.json({
    spotlight: { ...SCAM_OF_THE_WEEK, hi: SCAM_OF_THE_WEEK_HI },
    scam: attachScamHi(featuredScam)
  });
});

// Interactive Challenges, Videos, Downloadable Guides
app.get('/api/challenges', (_req, res) => {
  const enriched = CHALLENGES.map((c) => ({ ...c, hi: CHALLENGES_HI[c.id] || null }));
  res.json({ total: enriched.length, challenges: enriched });
});

app.get('/api/videos', (_req, res) => {
  res.json({ total: VIDEO_TUTORIALS.length, videos: VIDEO_TUTORIALS });
});

app.get('/api/guides', (_req, res) => {
  const enriched = SAFETY_GUIDES.map((g) => ({ ...g, hi: SAFETY_GUIDES_HI[g.id] || null }));
  res.json({ total: enriched.length, guides: enriched });
});

app.get('/api/guides/:id/download', (req, res) => {
  const rawGuide = SAFETY_GUIDES.find((g) => g.id === req.params.id);
  if (!rawGuide) return res.status(404).json({ error: 'Guide not found' });
  const useHi = req.query.lang === 'hi' && SAFETY_GUIDES_HI[rawGuide.id];
  const guide = useHi ? { ...rawGuide, ...SAFETY_GUIDES_HI[rawGuide.id] } : rawGuide;

  const sectionsHtml = guide.sections
    .map(
      (sec) => `
      <div class="box">
        <h2>${sec.heading}</h2>
        <ul>
          ${sec.items.map((item) => `<li>${item}</li>`).join('\n')}
        </ul>
      </div>`
    )
    .join('\n');

  const html = `<!DOCTYPE html>
<html lang="${useHi ? 'hi' : 'en'}">
<head>
  <meta charset="UTF-8" />
  <title>${guide.title} - CyberMitra</title>
  <style>
    body { font-family: 'Segoe UI', Arial, sans-serif; max-width: 780px; margin: 32px auto; padding: 24px; color: #1c1c1e; background: #faf9fc; line-height: 1.6; }
    .banner { background: #1c1c1e; color: #fae38c; padding: 18px 24px; border-radius: 16px; }
    .banner h1 { margin: 0 0 6px; font-size: 24px; }
    .meta { color: #e5e4fa; font-size: 14px; }
    .desc { background: #fae38c; padding: 14px 18px; border-radius: 12px; margin: 18px 0; font-weight: 600; }
    .box { background: #ffffff; border: 2px solid #d5d4f7; border-radius: 16px; padding: 18px 22px; margin-bottom: 16px; }
    h2 { margin-top: 0; font-size: 17px; color: #2b294f; }
    li { margin-bottom: 10px; font-size: 16px; }
    .footer { text-align: center; margin-top: 24px; font-size: 13px; color: #555; }
    @media print { body { background: #fff; margin: 0; } }
  </style>
</head>
<body>
  <div class="banner">
    <h1>${guide.title}</h1>
    <div class="meta">${guide.format} • ${useHi ? 'किसके लिए' : 'For'}: ${guide.audience} • ${
      useHi ? 'प्रिंट करके फ्रिज या फोन के पास रखें' : 'Print & Keep Near Phone or Fridge'
    }</div>
  </div>
  <div class="desc">${guide.description}</div>
  ${sectionsHtml}
  <div class="footer">
    ${
      useHi
        ? 'CyberMitra परिवार डिजिटल सुरक्षा अकादमी • राष्ट्रीय साइबर हेल्पलाइन: <strong>1930</strong> • पोर्टल: <strong>cybercrime.gov.in</strong>'
        : 'CyberMitra Family Digital Safety Academy • India National Cyber Helpline: <strong>1930</strong> • Portal: <strong>cybercrime.gov.in</strong>'
    }
  </div>
</body>
</html>`;

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="${guide.id}-cybermitra-guide.html"`);
  res.send(html);
});

// Live India Scam News & Multi-API Verification Tools
app.get('/api/india-news', async (_req, res) => {
  const news = await fetchIndiaCyberNews();
  res.json(news);
});

app.post('/api/analyze', async (req, res) => {
  const { text, lang = 'en' } = req.body || {};
  const result = await analyzeSuspiciousContent(text, lang);
  if (result.error) {
    return res.status(400).json(result);
  }
  res.json(result);
});

app.get('/api/verify/ifsc/:code', async (req, res) => {
  const result = await verifyIndianIfsc(req.params.code);
  res.json(result);
});

app.get('/api/verify/pincode/:pin', async (req, res) => {
  const result = await verifyIndiaPincode(req.params.pin);
  res.json(result);
});

// Family Circle & Learning Progress Tracker
app.get('/api/family', (_req, res) => {
  const db = readDb();
  const activeMember = db.members.find((m) => m.id === db.activeMemberId) || db.members[0];
  res.json({
    activeMemberId: activeMember.id,
    members: db.members,
    familyReports: db.familyReports || [],
    totals: {
      totalScams: SCAMS.length,
      totalChallenges: CHALLENGES.length,
      totalVideos: VIDEO_TUTORIALS.length,
      totalGuides: SAFETY_GUIDES.length
    }
  });
});

app.post('/api/family/active', (req, res) => {
  const { memberId } = req.body || {};
  const db = readDb();
  const found = db.members.find((m) => m.id === memberId);
  if (!found) return res.status(404).json({ error: 'Family member not found' });
  db.activeMemberId = memberId;
  writeDb(db);
  res.json({ activeMemberId: memberId, member: found });
});

app.post('/api/family/members', (req, res) => {
  const { name, relation, emoji } = req.body || {};
  if (!name || !String(name).trim()) {
    return res.status(400).json({ error: 'Name is required' });
  }
  const db = readDb();
  const palette = ['#fae38c', '#d5d4f7', '#f7d098', '#d5ebd8', '#f5d0e6'];
  const newMember = {
    id: `member-${Date.now()}`,
    name: String(name).trim().slice(0, 32),
    relation: String(relation || 'Family Member').trim().slice(0, 28),
    avatarBg: palette[db.members.length % palette.length],
    emoji: emoji || '🙂',
    points: 20,
    streakDays: 1,
    completedScams: [],
    solvedChallenges: [],
    watchedVideos: [],
    downloadedGuides: [],
    checklist: {
      'tip-today': false,
      'save-1930': false,
      'teach-one-scam': false,
      'quiz-challenge': false
    }
  };
  db.members.push(newMember);
  db.activeMemberId = newMember.id;
  writeDb(db);
  res.status(201).json({ member: newMember, members: db.members, activeMemberId: db.activeMemberId });
});

app.post('/api/family/progress', (req, res) => {
  const { memberId, type, itemId, points = 15 } = req.body || {};
  const db = readDb();
  const member = db.members.find((m) => m.id === (memberId || db.activeMemberId));
  if (!member) return res.status(404).json({ error: 'Member not found' });

  let awarded = 0;
  if (type === 'scam' && !member.completedScams.includes(itemId)) {
    member.completedScams.push(itemId);
    awarded = points;
    member.checklist['teach-one-scam'] = true;
  } else if (type === 'challenge' && !member.solvedChallenges.includes(itemId)) {
    member.solvedChallenges.push(itemId);
    awarded = points;
    member.checklist['quiz-challenge'] = true;
  } else if (type === 'video' && !member.watchedVideos.includes(itemId)) {
    member.watchedVideos.push(itemId);
    awarded = points;
  } else if (type === 'guide' && !member.downloadedGuides.includes(itemId)) {
    member.downloadedGuides.push(itemId);
    awarded = points;
  } else if (type === 'checklist') {
    const prev = Boolean(member.checklist?.[itemId]);
    member.checklist[itemId] = !prev;
    awarded = !prev ? 20 : -20;
  }

  member.points = Math.max(0, (member.points || 0) + awarded);
  writeDb(db);
  res.json({ member, awarded, members: db.members });
});

app.post('/api/family/reports', (req, res) => {
  const { reportedBy, scamType, snippet } = req.body || {};
  if (!scamType || !snippet) {
    return res.status(400).json({ error: 'Scam type and description are required' });
  }
  const db = readDb();
  const entry = {
    id: `rep-${Date.now()}`,
    reportedBy: String(reportedBy || 'Family Member').slice(0, 40),
    scamType: String(scamType).slice(0, 80),
    snippet: String(snippet).slice(0, 300),
    status: 'Shared With Family Circle',
    createdAt: new Date().toISOString()
  };
  db.familyReports = [entry, ...(db.familyReports || [])].slice(0, 25);
  writeDb(db);
  res.status(201).json({ report: entry, familyReports: db.familyReports });
});

// Optional Free API Keys Configuration Status
app.get('/api/settings/api-keys', (_req, res) => {
  const keys = getEffectiveApiKeys();
  res.json({
    freeBuiltInApis: [
      { name: 'Google News India Cyber RSS', status: 'Active (No Key Needed)' },
      { name: 'Wikipedia REST API', status: 'Active (No Key Needed)' },
      { name: 'Razorpay Public IFSC API', status: 'Active (No Key Needed)' },
      { name: 'India Post PIN Code API', status: 'Active (No Key Needed)' },
      { name: 'Google DNS-over-HTTPS & RDAP', status: 'Active (No Key Needed)' }
    ],
    optionalKeys: {
      geminiApiKey: Boolean(keys.geminiApiKey),
      groqApiKey: Boolean(keys.groqApiKey),
      newsdataApiKey: Boolean(keys.newsdataApiKey),
      safeBrowsingKey: Boolean(keys.safeBrowsingKey)
    }
  });
});

app.post('/api/settings/api-keys', (req, res) => {
  const { geminiApiKey, groqApiKey, newsdataApiKey, safeBrowsingKey } = req.body || {};
  const db = readDb();
  db.apiKeys = {
    geminiApiKey: typeof geminiApiKey === 'string' ? geminiApiKey.trim() : db.apiKeys?.geminiApiKey || '',
    groqApiKey: typeof groqApiKey === 'string' ? groqApiKey.trim() : db.apiKeys?.groqApiKey || '',
    newsdataApiKey: typeof newsdataApiKey === 'string' ? newsdataApiKey.trim() : db.apiKeys?.newsdataApiKey || '',
    safeBrowsingKey: typeof safeBrowsingKey === 'string' ? safeBrowsingKey.trim() : db.apiKeys?.safeBrowsingKey || ''
  };
  writeDb(db);
  res.json({ saved: true });
});

// Serve built client if present
const clientDist = path.join(__dirname, '..', 'client', 'dist');
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(clientDist, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`CyberMitra backend running on http://localhost:${PORT}`);
});
