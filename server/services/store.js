import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH = path.join(__dirname, '..', 'data', 'db.json');

const DEFAULT_DB = {
  activeMemberId: 'member-1',
  members: [
    {
      id: 'member-1',
      name: 'Aarav (You)',
      relation: 'Family Mentor',
      avatarBg: '#d5d4f7',
      emoji: '🧑‍💻',
      points: 140,
      streakDays: 5,
      completedScams: [1, 2, 3],
      solvedChallenges: ['ch-1', 'ch-2'],
      watchedVideos: ['vid-1'],
      downloadedGuides: ['guide-1'],
      checklist: {
        'tip-today': true,
        'save-1930': true,
        'teach-one-scam': false,
        'quiz-challenge': false
      }
    },
    {
      id: 'member-2',
      name: 'Dadi (Kamla)',
      relation: 'Grandmother',
      avatarBg: '#f7d098',
      emoji: '👵🏽',
      points: 85,
      streakDays: 3,
      completedScams: [1, 2],
      solvedChallenges: ['ch-1'],
      watchedVideos: ['vid-1'],
      downloadedGuides: [],
      checklist: {
        'tip-today': true,
        'save-1930': true,
        'teach-one-scam': false,
        'quiz-challenge': false
      }
    },
    {
      id: 'member-3',
      name: 'Nanaji (Ramesh)',
      relation: 'Grandfather',
      avatarBg: '#fae38c',
      emoji: '👴🏽',
      points: 95,
      streakDays: 4,
      completedScams: [2, 4, 9],
      solvedChallenges: ['ch-4'],
      watchedVideos: ['vid-2'],
      downloadedGuides: [],
      checklist: {
        'tip-today': false,
        'save-1930': true,
        'teach-one-scam': true,
        'quiz-challenge': false
      }
    },
    {
      id: 'member-4',
      name: 'Maa (Sunita)',
      relation: 'Mother',
      avatarBg: '#e2d9f3',
      emoji: '👩🏽',
      points: 110,
      streakDays: 4,
      completedScams: [1, 3, 6],
      solvedChallenges: ['ch-1', 'ch-3'],
      watchedVideos: [],
      downloadedGuides: ['guide-1'],
      checklist: {
        'tip-today': true,
        'save-1930': true,
        'teach-one-scam': false,
        'quiz-challenge': false
      }
    },
    {
      id: 'member-5',
      name: 'Papa (Rajesh)',
      relation: 'Father',
      avatarBg: '#d5ebd8',
      emoji: '👨🏽',
      points: 70,
      streakDays: 2,
      completedScams: [3, 12],
      solvedChallenges: [],
      watchedVideos: ['vid-3'],
      downloadedGuides: [],
      checklist: {
        'tip-today': false,
        'save-1930': true,
        'teach-one-scam': false,
        'quiz-challenge': false
      }
    }
  ],
  familyReports: [
    {
      id: 'rep-1',
      reportedBy: 'Papa (Rajesh)',
      scamType: 'Electricity Bill Disconnection SMS',
      snippet: 'Got an SMS threatening power cut at 9:30 PM from +91 89274XXXXX.',
      status: 'Blocked & Reported on Chakshu',
      createdAt: new Date(Date.now() - 86400000 * 2).toISOString()
    },
    {
      id: 'rep-2',
      reportedBy: 'Dadi (Kamla)',
      scamType: 'Fake FedEx Customs IVR Call',
      snippet: 'Automated voice told me to press 1 for a Mumbai parcel. Hung up right away!',
      status: 'Safely Ignored',
      createdAt: new Date(Date.now() - 86400000).toISOString()
    }
  ],
  apiKeys: {
    geminiApiKey: '',
    groqApiKey: '',
    newsdataApiKey: '',
    safeBrowsingKey: ''
  }
};

function ensureDb() {
  if (!fs.existsSync(DB_PATH)) {
    fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
    fs.writeFileSync(DB_PATH, JSON.stringify(DEFAULT_DB, null, 2), 'utf-8');
  }
}

export function readDb() {
  ensureDb();
  try {
    const raw = fs.readFileSync(DB_PATH, 'utf-8');
    return JSON.parse(raw);
  } catch {
    return structuredClone(DEFAULT_DB);
  }
}

export function writeDb(data) {
  ensureDb();
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
  return data;
}

export function getEffectiveApiKeys() {
  const db = readDb();
  return {
    geminiApiKey: process.env.GEMINI_API_KEY || db.apiKeys?.geminiApiKey || '',
    groqApiKey: process.env.GROQ_API_KEY || db.apiKeys?.groqApiKey || '',
    newsdataApiKey: process.env.NEWSDATA_API_KEY || db.apiKeys?.newsdataApiKey || '',
    safeBrowsingKey: process.env.GOOGLE_SAFE_BROWSING_KEY || db.apiKeys?.safeBrowsingKey || ''
  };
}
