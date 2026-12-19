# CyberMitra — Family Digital Safety & Scam Academy

An interactive, mobile- and desktop-optimized React + Vite.js + Express platform designed to help younger generations teach their parents, grandparents, and elderly family members how to recognize and stay safe from online fraud in India.

## Features

- **EduHere-Inspired Split-Pane & Mobile-Responsive UI**: 2x2 pastel Bento dashboard, Family Circle avatars, daily checklist, interactive visual scam mind-map, and a mobile bottom navigation bar.
- **20 Major Day-to-Day Scams (India-Focused)**: Each includes:
  - Scam Name & Severity
  - Simple Explanation (plus a "How Younger Family Can Teach This" tip & Listen/Read-Aloud voice)
  - How Scammers Approach Victims (step-by-step)
  - Warning Signs (red flags)
  - Realistic Indian Example (WhatsApp, SMS, Call, or UPI transcript + breakdown)
  - What To Do If You Encounter It (`1930`, `cybercrime.gov.in`, `sancharsaathi.gov.in`)
- **Daily Digital Safety Tip & Scam of the Week**: Fresh daily tip and weekly family discussion spotlight.
- **Interactive Identify-the-Scam Challenges**: 10 realistic Indian SMS, WhatsApp, UPI, and phone call scenarios (including real safe bank/RBI alerts).
- **Beginner-Friendly Video Tutorials**: 4 interactive step-by-step visual walkthroughs with simulated phone screens, chapters, and optional voiceover.
- **Downloadable & Printable Safety Guides**: 1-click downloadable HTML/print-ready fridge cards, checklists, and family teaching scripts.
- **Learning Progress Tracker & Family Circle**: Switch between family members (`Aarav`, `Dadi`, `Nanaji`, `Maa`, `Papa`, or add new members) and track points, streaks, completed scams, solved challenges, and family scam logs.
- **Free Indian & Cyber Intelligence APIs**:
  - **Zero-key built-in APIs**: Google News India Cyber Fraud RSS, Wikipedia REST API, Razorpay Public IFSC API, India Post PIN Code API, Google DNS-over-HTTPS, and RDAP domain age check.
  - **Optional Multi-API Keys** (`.env` or in-app settings): `GEMINI_API_KEY`, `GROQ_API_KEY`, `NEWSDATA_API_KEY`, `GOOGLE_SAFE_BROWSING_KEY`.

## Running Locally

```powershell
# 1. Install dependencies (if not already installed)
npm.cmd install
npm.cmd --prefix server install
npm.cmd --prefix client install

# 2. Run both backend (port 5000) and Vite frontend (port 5173)
npm.cmd run dev
```

Or run production build served by Express on port `5000`:

```powershell
npm.cmd run build
npm.cmd start
```
