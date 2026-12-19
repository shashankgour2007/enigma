import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Award,
  Bell,
  BookOpen,
  Briefcase,
  Calendar,
  Check,
  Compass,
  FileDown,
  Headphones,
  HelpCircle,
  Home,
  Landmark,
  Lightbulb,
  MessageCircleWarning,
  PhoneCall,
  Plus,
  QrCode,
  RotateCcw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Video,
  Volume2,
  X
} from 'lucide-react';
import { api } from './utils/api';
import { speakText, stopSpeaking } from './utils/speech';
import ScamDetailModal from './components/ScamDetailModal';
import ScamCheckerPanel from './components/ScamCheckerPanel';
import ChallengesView from './components/ChallengesView';
import VideoTutorialsView from './components/VideoTutorialsView';
import SafetyGuidesView from './components/SafetyGuidesView';
import ProgressView from './components/ProgressView';
import ExploreView from './components/ExploreView';

const CATEGORIES = [
  { name: 'Payments & UPI', icon: QrCode },
  { name: 'Calls & Impersonation', icon: PhoneCall },
  { name: 'Banking & KYC', icon: Landmark },
  { name: 'Messaging & Links', icon: MessageCircleWarning },
  { name: 'Investments & Jobs', icon: Briefcase },
  { name: 'Travel & Marketplace', icon: Compass }
];

const CHECKLIST_ITEMS = [
  { id: 'tip-today', label: 'Read & share today’s safety tip', points: 20, icon: Lightbulb },
  { id: 'save-1930', label: 'Save 1930 helpline on elder’s phone', points: 20, icon: PhoneCall },
  { id: 'teach-one-scam', label: 'Explain 1 major scam together', points: 20, icon: BookOpen },
  { id: 'quiz-challenge', label: 'Solve 1 identify-the-scam quiz', points: 20, icon: ShieldAlert }
];

const EMOJI_CHOICES = ['👵🏽', '👴🏽', '👩🏽', '👨🏽', '🧑🏽‍💻', '👧🏽', '👦🏽'];

export default function App() {
  const [activeTab, setActiveTab] = useState('home'); // home | progress | explore | scams | help | challenges
  const [canvasMode, setCanvasMode] = useState('map'); // map | checker | daily
  const [helpSubTab, setHelpSubTab] = useState('videos'); // videos | guides
  const [elderLargeText, setElderLargeText] = useState(false);

  const [scams, setScams] = useState([]);
  const [dailyTip, setDailyTip] = useState(null);
  const [scamOfWeek, setScamOfWeek] = useState(null);
  const [challenges, setChallenges] = useState([]);
  const [videos, setVideos] = useState([]);
  const [guides, setGuides] = useState([]);
  const [familyState, setFamilyState] = useState({
    activeMemberId: 'member-1',
    members: [],
    familyReports: [],
    totals: { totalScams: 20, totalChallenges: 10, totalVideos: 4, totalGuides: 4 }
  });

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [scamSearch, setScamSearch] = useState('');
  const [selectedScam, setSelectedScam] = useState(null);
  const [showAddMember, setShowAddMember] = useState(false);
  const [showSpotlightModal, setShowSpotlightModal] = useState(false);
  const [newMemberName, setNewMemberName] = useState('');
  const [newMemberRelation, setNewMemberRelation] = useState('Grandparent');
  const [newMemberEmoji, setNewMemberEmoji] = useState('👵🏽');
  const [loading, setLoading] = useState(true);

  const loadAll = useCallback(async () => {
    try {
      const [scamsRes, tipRes, weekRes, chRes, vidRes, guideRes, famRes] = await Promise.all([
        api.getScams(),
        api.getDailyTip(),
        api.getScamOfWeek(),
        api.getChallenges(),
        api.getVideos(),
        api.getGuides(),
        api.getFamily()
      ]);
      setScams(scamsRes.scams || []);
      setDailyTip(tipRes);
      setScamOfWeek(weekRes);
      setChallenges(chRes.challenges || []);
      setVideos(vidRes.videos || []);
      setGuides(guideRes.guides || []);
      setFamilyState(famRes);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const activeMember = useMemo(
    () =>
      familyState.members.find((m) => m.id === familyState.activeMemberId) ||
      familyState.members[0] || {
        id: 'member-1',
        name: 'Aarav',
        emoji: '🧑‍💻',
        points: 0,
        completedScams: [],
        solvedChallenges: [],
        watchedVideos: [],
        downloadedGuides: [],
        checklist: {}
      },
    [familyState]
  );

  const filteredScams = useMemo(() => {
    return scams.filter((s) => {
      const catOk = selectedCategory === 'All' || s.category === selectedCategory;
      const q = scamSearch.trim().toLowerCase();
      const qOk =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.shortTag.toLowerCase().includes(q) ||
        s.simpleExplanation.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [scams, selectedCategory, scamSearch]);

  const handleSelectMember = async (memberId) => {
    const res = await api.setActiveMember(memberId);
    setFamilyState((prev) => ({ ...prev, activeMemberId: res.activeMemberId }));
  };

  const handleAddMember = async (e) => {
    e.preventDefault();
    if (!newMemberName.trim()) return;
    const res = await api.addMember({
      name: newMemberName,
      relation: newMemberRelation,
      emoji: newMemberEmoji
    });
    setFamilyState((prev) => ({
      ...prev,
      members: res.members,
      activeMemberId: res.activeMemberId
    }));
    setNewMemberName('');
    setShowAddMember(false);
  };

  const recordProgress = useCallback(
    async (type, itemId, points) => {
      const res = await api.recordProgress({
        memberId: activeMember.id,
        type,
        itemId,
        points
      });
      setFamilyState((prev) => ({ ...prev, members: res.members }));
    },
    [activeMember.id]
  );

  const handleSubmitFamilyReport = async (payload) => {
    const res = await api.submitFamilyReport(payload);
    setFamilyState((prev) => ({ ...prev, familyReports: res.familyReports }));
  };

  const openCategoryFromMap = (catName) => {
    setSelectedCategory(catName);
    setActiveTab('scams');
  };

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'progress', label: 'Progress', icon: TrendingUp },
    { id: 'explore', label: 'Explore', icon: Compass },
    { id: 'scams', label: '20 Scams', icon: BookOpen },
    { id: 'help', label: 'Guides & Video', icon: HelpCircle }
  ];

  const featuredPaletteScams = scams.slice(0, 3);
  const popularDockScams = scams.slice(0, 10);

  return (
    <div className={`app-viewport ${elderLargeText ? 'elder-large-text' : ''}`}>
      <div className="app-shell">
        {/* Top Navigation Header (EduHere Inspired) */}
        <header className="top-header">
          <div className="brand-group" onClick={() => setActiveTab('home')}>
            <div className="brand-icon-wrap">
              <Headphones size={22} />
            </div>
            <div className="brand-pill">
              Cyber <span>Mitra</span>
            </div>
          </div>

          <nav className="desktop-nav" aria-label="Primary Navigation">
            {navItems.map((item) => {
              const active = activeTab === item.id || (activeTab === 'challenges' && item.id === 'explore');
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`nav-link ${active ? 'active' : ''}`}
                  onClick={() => setActiveTab(item.id)}
                >
                  {item.label}
                  {active && (
                    <svg className="nav-squiggle" viewBox="0 0 80 10" preserveAspectRatio="none">
                      <path
                        d="M2 6 Q 12 1, 22 6 T 42 6 T 62 6 T 78 6"
                        fill="none"
                        stroke="#8f87f1"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                      />
                    </svg>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className={`pill-btn ${elderLargeText ? 'active-toggle' : ''}`}
              onClick={() => setElderLargeText((v) => !v)}
              title="Increase text size for grandparents & parents"
            >
              Aa+ <span className="hide-sm">Elder Text</span>
            </button>

            <button
              type="button"
              className="icon-circle-btn"
              onClick={() => setShowSpotlightModal(true)}
              title="Scam of the Week & Daily Safety Tip"
            >
              <Bell size={18} />
              <span className="notif-dot" />
            </button>

            <button
              type="button"
              className="avatar-chip"
              onClick={() => setActiveTab('progress')}
              title="Switch or view active family member"
            >
              <span className="avatar-emoji" style={{ background: activeMember.avatarBg || '#fae38c' }}>
                {activeMember.emoji}
              </span>
              <span className="hide-sm">{activeMember.name}</span>
            </button>
          </div>
        </header>

        {/* Always-Visible India Emergency Helpline Strip */}
        <div className="helpline-strip">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.88rem' }}>
            <PhoneCall size={17} color="#fae38c" />
            <span>
              <strong>India Cyber Helpline: 1930</strong> — Call within 1 hour of any online fraud • Report at{' '}
              <strong>cybercrime.gov.in</strong>
            </span>
          </div>
          <div className="helpline-badges">
            <button
              type="button"
              className="helpline-tag"
              style={{ border: 'none', cursor: 'pointer', background: '#fae38c', color: '#1c1c1e' }}
              onClick={() => setActiveTab('challenges')}
            >
              🎯 Play Identify-the-Scam
            </button>
            <button
              type="button"
              className="helpline-tag"
              style={{ border: 'none', cursor: 'pointer' }}
              onClick={() => {
                setActiveTab('help');
                setHelpSubTab('guides');
              }}
            >
              📥 Printable Fridge Card
            </button>
          </div>
        </div>

        {loading ? (
          <div className="card-surface" style={{ marginTop: 24, textAlign: 'center', padding: 40 }}>
            Loading CyberMitra Family Academy...
          </div>
        ) : (
          <>
            {/* HOME VIEW: Authentic EduHere Split-Pane Bento + Interactive Canvas */}
            {activeTab === 'home' && (
              <div className="home-split">
                {/* LEFT COLUMN */}
                <div className="left-column">
                  {/* 2x2 Bento Action Grid */}
                  <div className="bento-grid">
                    <div
                      className="bento-card yellow"
                      onClick={() => {
                        setCanvasMode('checker');
                      }}
                    >
                      <div className="bento-icon-circle">
                        <Search size={20} />
                      </div>
                      <h3>Scam Check</h3>
                      <p>Check any SMS, link, or caller claim in seconds!</p>
                    </div>

                    <div className="bento-card lavender" onClick={() => setActiveTab('progress')}>
                      <div className="bento-icon-circle">
                        <TrendingUp size={20} />
                      </div>
                      <h3>Family Progress</h3>
                      <p>{activeMember.points || 0} pts • Track lessons together.</p>
                    </div>

                    <div
                      className="bento-card peach"
                      onClick={() => {
                        setSelectedCategory('All');
                        setActiveTab('scams');
                      }}
                    >
                      <div className="bento-icon-circle">
                        <BookOpen size={20} />
                      </div>
                      <h3>20 Major Scams</h3>
                      <p>Simple guides & real Indian examples.</p>
                    </div>

                    <div className="bento-card charcoal" onClick={() => setActiveTab('challenges')}>
                      <div className="bento-icon-circle">
                        <Sparkles size={20} />
                      </div>
                      <h3>Spot the Scam</h3>
                      <p>Interactive quiz to train parents & elders.</p>
                    </div>
                  </div>

                  {/* Family Circle Strip (Like Reference "10 members") */}
                  <div>
                    <div className="section-head-row">
                      <h4>{familyState.members.length} family members</h4>
                      <button
                        type="button"
                        className="add-circle-btn"
                        onClick={() => setShowAddMember(true)}
                        title="Add grandparent, parent, or family member"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                    <div className="family-avatars-row">
                      {familyState.members.map((member) => {
                        const isActive = member.id === activeMember.id;
                        return (
                          <button
                            key={member.id}
                            type="button"
                            className={`family-member-pill ${isActive ? 'active' : ''}`}
                            onClick={() => handleSelectMember(member.id)}
                          >
                            <span className="family-avatar-ring" style={{ background: member.avatarBg }}>
                              {member.emoji}
                            </span>
                            <span className="family-member-name">{member.name.split(' ')[0]}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Daily Family Checklist (Like Reference "+20 points") */}
                  <div className="checklist-stack">
                    {CHECKLIST_ITEMS.map((item) => {
                      const Icon = item.icon;
                      const checked = Boolean(activeMember.checklist?.[item.id]);
                      return (
                        <div
                          key={item.id}
                          className="checklist-item"
                          onClick={() => recordProgress('checklist', item.id, item.points)}
                        >
                          <div className="checklist-badge-icon">
                            <Icon size={18} />
                          </div>
                          <div className="checklist-text">
                            <div className="checklist-title">{item.label}</div>
                            <div className="checklist-pts">+{item.points} points</div>
                          </div>
                          <div className={`check-box ${checked ? 'checked' : ''}`}>
                            {checked && <Check size={14} strokeWidth={3} />}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* RIGHT COLUMN: Lavender Grid Interactive Canvas */}
                <div className="canvas-panel">
                  <div className="canvas-toolbar">
                    <div className="mode-badge-pill">
                      <span>Teach</span> Mode
                    </div>

                    <div className="mode-switcher">
                      <button
                        type="button"
                        className={`mode-tab ${canvasMode === 'map' ? 'active' : ''}`}
                        onClick={() => setCanvasMode('map')}
                      >
                        Visual Map
                      </button>
                      <button
                        type="button"
                        className={`mode-tab ${canvasMode === 'checker' ? 'active' : ''}`}
                        onClick={() => setCanvasMode('checker')}
                      >
                        AI Scam Check
                      </button>
                      <button
                        type="button"
                        className={`mode-tab ${canvasMode === 'daily' ? 'active' : ''}`}
                        onClick={() => setCanvasMode('daily')}
                      >
                        Daily Tip & Week
                      </button>
                    </div>

                    <div className="canvas-action-circles">
                      <button
                        type="button"
                        className="icon-circle-btn"
                        title="Search 20 scams"
                        onClick={() => setActiveTab('scams')}
                      >
                        <Search size={16} />
                      </button>
                      <button
                        type="button"
                        className="icon-circle-btn"
                        title="Read today’s safety tip aloud for grandparents"
                        onClick={() => {
                          if (dailyTip?.todayTip) {
                            speakText(
                              `Today's Digital Safety Tip: ${dailyTip.todayTip.title}. ${dailyTip.todayTip.tip}`
                            );
                          }
                        }}
                      >
                        <Volume2 size={16} />
                      </button>
                      <button
                        type="button"
                        className="icon-circle-btn"
                        title="Reset to Visual Map"
                        onClick={() => {
                          stopSpeaking();
                          setCanvasMode('map');
                        }}
                      >
                        <RotateCcw size={16} />
                      </button>
                    </div>
                  </div>

                  {/* CANVAS BODY */}
                  {canvasMode === 'map' && (
                    <div className="mindmap-stage">
                      <div className="mindmap-graph">
                        <div className="map-root-node">
                          <span>20 DAY-TO-DAY SCAMS</span>
                          <span
                            style={{
                              width: 22,
                              height: 22,
                              borderRadius: '50%',
                              background: '#1c1c1e',
                              color: '#fae38c',
                              display: 'grid',
                              placeItems: 'center',
                              cursor: 'pointer'
                            }}
                            onClick={() => setActiveTab('scams')}
                          >
                            +
                          </span>
                        </div>

                        <div className="map-center-hub">
                          <ShieldCheck size={28} color="#fae38c" />
                          <strong style={{ fontSize: '0.9rem' }}>Family Cyber Shield</strong>
                          <span style={{ fontSize: '0.74rem', color: '#d5d4f7' }}>
                            Tap any scam group to teach elders
                          </span>
                        </div>

                        <div className="map-nodes-grid">
                          {CATEGORIES.map((cat) => {
                            const CatIcon = cat.icon;
                            const count = scams.filter((s) => s.category === cat.name).length;
                            return (
                              <div
                                key={cat.name}
                                className="map-category-node"
                                onClick={() => openCategoryFromMap(cat.name)}
                              >
                                <span className="map-node-plus">+</span>
                                <CatIcon size={20} />
                                <div className="map-node-title">{cat.name}</div>
                                <div className="map-node-count">{count} scams</div>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Floating Side Quick-Pick Palette (Matches Reference Right Cards) */}
                      <div className="floating-palette">
                        <div style={{ fontSize: '0.76rem', fontWeight: 800, color: '#5e56c7' }}>
                          TOP ALERTS FOR ELDERS
                        </div>
                        {featuredPaletteScams.map((scam) => (
                          <div
                            key={scam.id}
                            className="palette-card"
                            style={{ background: scam.accent }}
                            onClick={() => setSelectedScam(scam)}
                          >
                            <div className="palette-card-title">{scam.shortTag}</div>
                            <div className="palette-card-sub">{scam.name}</div>
                          </div>
                        ))}
                        <button
                          type="button"
                          className="primary-btn"
                          style={{ width: '100%', padding: '9px 10px', fontSize: '0.8rem' }}
                          onClick={() => setActiveTab('help')}
                        >
                          <Video size={15} /> Video Tutorials
                        </button>
                      </div>
                    </div>
                  )}

                  {canvasMode === 'checker' && <ScamCheckerPanel compact />}

                  {canvasMode === 'daily' && (
                    <div style={{ display: 'grid', gap: 14, minWidth: 0, width: '100%' }}>
                      {dailyTip?.todayTip && (
                        <div className="card-surface" style={{ background: '#fff9df', borderColor: '#f4cc4d' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                            <span className="severity-tag" style={{ background: '#1c1c1e', color: '#fae38c' }}>
                              ☀️ DAILY DIGITAL SAFETY TIP • {dailyTip.dateLabel}
                            </span>
                            <button
                              type="button"
                              className="pill-btn"
                              onClick={() =>
                                speakText(`${dailyTip.todayTip.title}. ${dailyTip.todayTip.tip}`)
                              }
                            >
                              <Volume2 size={14} /> Listen
                            </button>
                          </div>
                          <h3 style={{ margin: '10px 0 6px' }}>{dailyTip.todayTip.title}</h3>
                          <p style={{ margin: '0 0 8px' }}>{dailyTip.todayTip.tip}</p>
                          <div style={{ background: '#fff', padding: 10, borderRadius: 12, fontSize: '0.88rem' }}>
                            <strong>👨‍👩‍👧 Family Action Today:</strong> {dailyTip.todayTip.familyAction}
                          </div>
                        </div>
                      )}

                      {scamOfWeek && (
                        <div className="card-surface" style={{ background: '#ffffff' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                            <span className="severity-tag severity-Critical">
                              🚨 SCAM OF THE WEEK
                            </span>
                            <button
                              type="button"
                              className="secondary-btn"
                              onClick={() => setSelectedScam(scamOfWeek.scam)}
                            >
                              Open Full Lesson
                            </button>
                          </div>
                          <h3 style={{ margin: '10px 0 6px' }}>{scamOfWeek.spotlight.headline}</h3>
                          <p style={{ margin: '0 0 8px', fontSize: '0.92rem' }}>{scamOfWeek.spotlight.whyNow}</p>
                          <div style={{ background: '#f5f4fc', padding: 10, borderRadius: 12, fontSize: '0.88rem' }}>
                            <strong>💬 Dinner-Table Question:</strong> {scamOfWeek.spotlight.dinnerQuestion}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Bottom Popular Scams Dock */}
                  <div className="popular-dock">
                    <div className="popular-dock-title">
                      <span>Quick-Jump: Popular Day-to-Day Scams</span>
                      <button
                        type="button"
                        style={{
                          background: 'transparent',
                          border: 'none',
                          fontWeight: 800,
                          color: '#5e56c7',
                          cursor: 'pointer'
                        }}
                        onClick={() => setActiveTab('scams')}
                      >
                        See all 20 →
                      </button>
                    </div>
                    <div className="popular-icons-row">
                      {popularDockScams.map((s) => (
                        <button
                          key={s.id}
                          type="button"
                          className="popular-chip-btn"
                          onClick={() => setSelectedScam(s)}
                        >
                          #{s.id} {s.shortTag}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 20 MAJOR SCAMS LIBRARY VIEW */}
            {activeTab === 'scams' && (
              <div className="view-container">
                <div className="view-banner">
                  <div>
                    <span className="mode-badge-pill">
                      20 Major <span>Day-to-Day Scams</span>
                    </span>
                    <h2>Simple Lessons to Teach Parents & Grandparents</h2>
                    <p>
                      Click any scam to see its <strong>simple explanation</strong>, <strong>how scammers approach victims</strong>,{' '}
                      <strong>warning signs</strong>, <strong>realistic Indian example</strong>, and <strong>what to do</strong>.
                    </p>
                  </div>
                  <div className="search-bar-box" style={{ maxWidth: 340 }}>
                    <Search size={18} color="#5e5d6b" />
                    <input
                      type="text"
                      value={scamSearch}
                      onChange={(e) => setScamSearch(e.target.value)}
                      placeholder="Search UPI, Digital Arrest, KYC, FedEx..."
                    />
                  </div>
                </div>

                <div className="filter-pills-row">
                  <button
                    type="button"
                    className={`filter-pill ${selectedCategory === 'All' ? 'active' : ''}`}
                    onClick={() => setSelectedCategory('All')}
                  >
                    All ({scams.length})
                  </button>
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.name}
                      type="button"
                      className={`filter-pill ${selectedCategory === cat.name ? 'active' : ''}`}
                      onClick={() => setSelectedCategory(cat.name)}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>

                <div className="scams-grid">
                  {filteredScams.map((scam) => {
                    const completed = activeMember.completedScams?.includes(scam.id);
                    return (
                      <div key={scam.id} className="scam-card" onClick={() => setSelectedScam(scam)}>
                        <div>
                          <div className="scam-card-top">
                            <span className={`severity-tag severity-${scam.severity}`}>
                              #{scam.id} • {scam.severity}
                            </span>
                            {completed && (
                              <span style={{ fontSize: '0.76rem', fontWeight: 800, color: '#165e3b' }}>
                                ✅ Learned
                              </span>
                            )}
                          </div>
                          <h3 style={{ margin: '10px 0 4px', fontSize: '1.08rem' }}>{scam.name}</h3>
                          <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#5e56c7', marginBottom: 8 }}>
                            {scam.category} • {scam.shortTag}
                          </div>
                          <p style={{ margin: 0, fontSize: '0.88rem', color: '#454454' }}>
                            {scam.simpleExplanation}
                          </p>
                        </div>

                        <div
                          style={{
                            paddingTop: 10,
                            borderTop: '1px solid rgba(28,28,30,0.06)',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            fontSize: '0.82rem',
                            fontWeight: 800
                          }}
                        >
                          <span>Golden Rule: {scam.preventionRule}</span>
                          <span style={{ color: '#5e56c7' }}>Open →</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* CHALLENGES VIEW */}
            {activeTab === 'challenges' && (
              <ChallengesView
                challenges={challenges}
                solvedIds={activeMember.solvedChallenges || []}
                onSolveChallenge={(id, pts) => recordProgress('challenge', id, pts)}
                activeMemberName={activeMember.name}
              />
            )}

            {/* PROGRESS VIEW */}
            {activeTab === 'progress' && (
              <ProgressView
                members={familyState.members}
                activeMember={activeMember}
                totals={familyState.totals}
                familyReports={familyState.familyReports || []}
                onSelectMember={handleSelectMember}
                onSubmitReport={handleSubmitFamilyReport}
              />
            )}

            {/* EXPLORE & LIVE INDIA APIs VIEW */}
            {activeTab === 'explore' && <ExploreView />}

            {/* HELP VIEW: VIDEO TUTORIALS + DOWNLOADABLE GUIDES */}
            {activeTab === 'help' && (
              <div className="view-container">
                <div className="view-banner">
                  <div>
                    <span className="mode-badge-pill">
                      Videos & <span>Printable Guides</span>
                    </span>
                    <h2>Beginner Video Walkthroughs & Downloadable Family Guides</h2>
                    <p>
                      Watch step-by-step interactive demonstrations with voice narration, or download large-font safety sheets to print and stick on the fridge!
                    </p>
                  </div>
                  <div className="mode-switcher" style={{ background: '#ffffff' }}>
                    <button
                      type="button"
                      className={`mode-tab ${helpSubTab === 'videos' ? 'active' : ''}`}
                      onClick={() => setHelpSubTab('videos')}
                    >
                      <Video size={14} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                      Video Tutorials ({videos.length})
                    </button>
                    <button
                      type="button"
                      className={`mode-tab ${helpSubTab === 'guides' ? 'active' : ''}`}
                      onClick={() => setHelpSubTab('guides')}
                    >
                      <FileDown size={14} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                      Safety Guides ({guides.length})
                    </button>
                  </div>
                </div>

                {helpSubTab === 'videos' ? (
                  <VideoTutorialsView
                    videos={videos}
                    watchedIds={activeMember.watchedVideos || []}
                    onMarkWatched={(id) => recordProgress('video', id, 20)}
                  />
                ) : (
                  <SafetyGuidesView
                    guides={guides}
                    downloadedIds={activeMember.downloadedGuides || []}
                    onTrackDownload={(id) => recordProgress('guide', id, 15)}
                  />
                )}
              </div>
            )}
          </>
        )}
      </div>

      {/* MOBILE BOTTOM NAVIGATION */}
      <nav className="mobile-bottom-nav" aria-label="Mobile Navigation">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              className={`mobile-nav-btn ${active ? 'active' : ''}`}
              onClick={() => setActiveTab(item.id)}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* SCAM DETAIL MODAL */}
      {selectedScam && (
        <ScamDetailModal
          scam={selectedScam}
          onClose={() => setSelectedScam(null)}
          isCompleted={activeMember.completedScams?.includes(selectedScam.id)}
          onMarkCompleted={(id) => recordProgress('scam', id, 15)}
          activeMemberName={activeMember.name}
        />
      )}

      {/* ADD FAMILY MEMBER MODAL */}
      {showAddMember && (
        <div className="modal-backdrop" onClick={() => setShowAddMember(false)}>
          <div className="modal-card" style={{ maxWidth: 460 }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0 }}>Add Family Member</h3>
              <button type="button" className="icon-circle-btn" onClick={() => setShowAddMember(false)}>
                <X size={18} />
              </button>
            </div>
            <p style={{ color: '#5e5d6b', fontSize: '0.88rem' }}>
              Add your parent, grandparent, aunt, or uncle to track their cyber safety lessons together.
            </p>
            <form onSubmit={handleAddMember} style={{ display: 'grid', gap: 12 }}>
              <input
                type="text"
                required
                value={newMemberName}
                onChange={(e) => setNewMemberName(e.target.value)}
                placeholder="Name (e.g., Bua ji, Dadu)"
                style={{ padding: '10px 12px', borderRadius: 12, border: '1.5px solid rgba(28,28,30,0.18)' }}
              />
              <input
                type="text"
                value={newMemberRelation}
                onChange={(e) => setNewMemberRelation(e.target.value)}
                placeholder="Relation (e.g., Grandmother, Father)"
                style={{ padding: '10px 12px', borderRadius: 12, border: '1.5px solid rgba(28,28,30,0.18)' }}
              />
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {EMOJI_CHOICES.map((em) => (
                  <button
                    key={em}
                    type="button"
                    onClick={() => setNewMemberEmoji(em)}
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: '50%',
                      border: newMemberEmoji === em ? '2.5px solid #1c1c1e' : '1px solid #ddd',
                      background: newMemberEmoji === em ? '#fae38c' : '#fff',
                      fontSize: '1.25rem',
                      cursor: 'pointer'
                    }}
                  >
                    {em}
                  </button>
                ))}
              </div>
              <button type="submit" className="primary-btn">
                Add to Family Circle
              </button>
            </form>
          </div>
        </div>
      )}

      {/* DAILY TIP & SCAM OF THE WEEK NOTIFICATION MODAL */}
      {showSpotlightModal && (
        <div className="modal-backdrop" onClick={() => setShowSpotlightModal(false)}>
          <div className="modal-card" style={{ maxWidth: 620 }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: 8 }}>
                <Calendar size={20} /> Daily Safety Tip & Scam of the Week
              </h3>
              <button type="button" className="icon-circle-btn" onClick={() => setShowSpotlightModal(false)}>
                <X size={18} />
              </button>
            </div>

            {dailyTip?.todayTip && (
              <div className="detail-section" style={{ background: '#fff9df', borderColor: '#f4cc4d' }}>
                <h4>☀️ Today’s Digital Safety Tip ({dailyTip.dateLabel})</h4>
                <div style={{ fontWeight: 800, marginBottom: 4 }}>{dailyTip.todayTip.title}</div>
                <p style={{ margin: '0 0 6px' }}>{dailyTip.todayTip.tip}</p>
                <div style={{ fontSize: '0.86rem' }}>
                  <strong>Family Action:</strong> {dailyTip.todayTip.familyAction}
                </div>
              </div>
            )}

            {scamOfWeek && (
              <div className="detail-section" style={{ background: '#fde2e1', borderColor: '#f5bcbc' }}>
                <h4 style={{ color: '#a62626' }}>🚨 Scam of the Week</h4>
                <div style={{ fontWeight: 800, marginBottom: 4 }}>{scamOfWeek.spotlight.headline}</div>
                <p style={{ margin: '0 0 8px' }}>{scamOfWeek.spotlight.whyNow}</p>
                <button
                  type="button"
                  className="primary-btn"
                  onClick={() => {
                    setShowSpotlightModal(false);
                    setSelectedScam(scamOfWeek.scam);
                  }}
                >
                  <Award size={16} /> Read Full Lesson & Teach Family
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
