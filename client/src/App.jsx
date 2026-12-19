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
  Languages,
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
import { UI, catLabel, scamField } from './i18n/uiStrings';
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
  { id: 'tip-today', points: 20, icon: Lightbulb },
  { id: 'save-1930', points: 20, icon: PhoneCall },
  { id: 'teach-one-scam', points: 20, icon: BookOpen },
  { id: 'quiz-challenge', points: 20, icon: ShieldAlert }
];

const EMOJI_CHOICES = ['👵🏽', '👴🏽', '👩🏽', '👨🏽', '🧑🏽‍💻', '👧🏽', '👦🏽'];

export default function App() {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('cybermitra_lang') === 'hi' ? 'hi' : 'en';
    } catch {
      return 'en';
    }
  });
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

  const isHi = lang === 'hi';
  const t = UI[lang];

  const handleSetLang = (nextLang) => {
    stopSpeaking();
    setLang(nextLang);
    try {
      localStorage.setItem('cybermitra_lang', nextLang);
    } catch {
      // ignore storage failure
    }
  };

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
      const view = scamField(s, lang);
      const qOk =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.shortTag.toLowerCase().includes(q) ||
        s.simpleExplanation.toLowerCase().includes(q) ||
        view.name.toLowerCase().includes(q) ||
        view.shortTag.toLowerCase().includes(q) ||
        view.simpleExplanation.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [scams, selectedCategory, scamSearch, lang]);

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
    { id: 'home', label: t.nav.home, icon: Home },
    { id: 'progress', label: t.nav.progress, icon: TrendingUp },
    { id: 'explore', label: t.nav.explore, icon: Compass },
    { id: 'scams', label: t.nav.scams, icon: BookOpen },
    { id: 'help', label: t.nav.help, icon: HelpCircle }
  ];

  const featuredPaletteScams = scams.slice(0, 3);
  const popularDockScams = scams.slice(0, 10);

  const tipObj = dailyTip?.todayTip
    ? isHi && dailyTip.todayTip.hi
      ? { ...dailyTip.todayTip, ...dailyTip.todayTip.hi }
      : dailyTip.todayTip
    : null;

  const weekObj = scamOfWeek?.spotlight
    ? isHi && scamOfWeek.spotlight.hi
      ? { ...scamOfWeek.spotlight, ...scamOfWeek.spotlight.hi }
      : scamOfWeek.spotlight
    : null;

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
            {/* Site-Wide English / Hindi Toggle */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                background: '#ecebf7',
                padding: 3,
                borderRadius: 999,
                border: '1.5px solid rgba(28, 28, 30, 0.12)',
                gap: 2
              }}
              role="group"
              aria-label="Language switcher"
            >
              <Languages size={14} className="hide-sm" style={{ marginLeft: 6, marginRight: 2 }} />
              <button
                type="button"
                onClick={() => handleSetLang('en')}
                style={{
                  border: 'none',
                  borderRadius: 999,
                  padding: '5px 9px',
                  fontWeight: 800,
                  fontSize: '0.76rem',
                  cursor: 'pointer',
                  background: lang === 'en' ? '#1c1c1e' : 'transparent',
                  color: lang === 'en' ? '#fae38c' : '#5e5d6b'
                }}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => handleSetLang('hi')}
                style={{
                  border: 'none',
                  borderRadius: 999,
                  padding: '5px 10px',
                  fontWeight: 800,
                  fontSize: '0.76rem',
                  cursor: 'pointer',
                  background: lang === 'hi' ? '#1c1c1e' : 'transparent',
                  color: lang === 'hi' ? '#fae38c' : '#5e5d6b'
                }}
              >
                हिन्दी
              </button>
            </div>

            <button
              type="button"
              className={`pill-btn ${elderLargeText ? 'active-toggle' : ''}`}
              onClick={() => setElderLargeText((v) => !v)}
              title={isHi ? 'बड़े अक्षर (बुजुर्गों के लिए)' : 'Increase text size for grandparents & parents'}
            >
              Aa+ <span className="hide-sm">{t.elderText}</span>
            </button>

            <button
              type="button"
              className="icon-circle-btn"
              onClick={() => setShowSpotlightModal(true)}
              title={t.spotlightModal.title}
            >
              <Bell size={18} />
              <span className="notif-dot" />
            </button>

            <button
              type="button"
              className="avatar-chip"
              onClick={() => setActiveTab('progress')}
              title={isHi ? 'परिवार का सक्रिय सदस्य बदलें' : 'Switch or view active family member'}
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
              <strong>1930</strong> — {t.helplineText}
            </span>
          </div>
          <div className="helpline-badges">
            <button
              type="button"
              className="helpline-tag"
              style={{ border: 'none', cursor: 'pointer', background: '#fae38c', color: '#1c1c1e' }}
              onClick={() => setActiveTab('challenges')}
            >
              {t.playQuizBtn}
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
              {t.fridgeCardBtn}
            </button>
          </div>
        </div>

        {loading ? (
          <div className="card-surface" style={{ marginTop: 24, textAlign: 'center', padding: 40 }}>
            {isHi ? 'CyberMitra परिवार अकादमी लोड हो रही है...' : 'Loading CyberMitra Family Academy...'}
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
                      <h3>{t.bento.checkTitle}</h3>
                      <p>{t.bento.checkSub}</p>
                    </div>

                    <div className="bento-card lavender" onClick={() => setActiveTab('progress')}>
                      <div className="bento-icon-circle">
                        <TrendingUp size={20} />
                      </div>
                      <h3>{t.bento.progressTitle}</h3>
                      <p>
                        {activeMember.points || 0} {t.bento.progressSubSuffix}
                      </p>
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
                      <h3>{t.bento.scamsTitle}</h3>
                      <p>{t.bento.scamsSub}</p>
                    </div>

                    <div className="bento-card charcoal" onClick={() => setActiveTab('challenges')}>
                      <div className="bento-icon-circle">
                        <Sparkles size={20} />
                      </div>
                      <h3>{t.bento.spotTitle}</h3>
                      <p>{t.bento.spotSub}</p>
                    </div>
                  </div>

                  {/* Family Circle Strip */}
                  <div>
                    <div className="section-head-row">
                      <h4>{t.familyMembersCount(familyState.members.length)}</h4>
                      <button
                        type="button"
                        className="add-circle-btn"
                        onClick={() => setShowAddMember(true)}
                        title={t.addMember.title}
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

                  {/* Daily Family Checklist */}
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
                            <div className="checklist-title">{t.checklist[item.id]}</div>
                            <div className="checklist-pts">{t.pointsLabel(item.points)}</div>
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
                      <span>{t.canvas.teach}</span> {t.canvas.mode}
                    </div>

                    <div className="mode-switcher">
                      <button
                        type="button"
                        className={`mode-tab ${canvasMode === 'map' ? 'active' : ''}`}
                        onClick={() => setCanvasMode('map')}
                      >
                        {t.canvas.visualMap}
                      </button>
                      <button
                        type="button"
                        className={`mode-tab ${canvasMode === 'checker' ? 'active' : ''}`}
                        onClick={() => setCanvasMode('checker')}
                      >
                        {t.canvas.aiCheck}
                      </button>
                      <button
                        type="button"
                        className={`mode-tab ${canvasMode === 'daily' ? 'active' : ''}`}
                        onClick={() => setCanvasMode('daily')}
                      >
                        {t.canvas.dailyWeek}
                      </button>
                    </div>

                    <div className="canvas-action-circles">
                      <button
                        type="button"
                        className="icon-circle-btn"
                        title={t.nav.scams}
                        onClick={() => setActiveTab('scams')}
                      >
                        <Search size={16} />
                      </button>
                      <button
                        type="button"
                        className="icon-circle-btn"
                        title={t.canvas.listen}
                        onClick={() => {
                          if (tipObj) {
                            speakText(`${tipObj.title}. ${tipObj.tip}`, {
                              lang: isHi ? 'hi-IN' : 'en-IN'
                            });
                          }
                        }}
                      >
                        <Volume2 size={16} />
                      </button>
                      <button
                        type="button"
                        className="icon-circle-btn"
                        title={t.canvas.visualMap}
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
                          <span>{t.canvas.rootNode}</span>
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
                          <strong style={{ fontSize: '0.9rem' }}>{t.canvas.hubTitle}</strong>
                          <span style={{ fontSize: '0.74rem', color: '#d5d4f7', textAlign: 'center' }}>
                            {t.canvas.hubSub}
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
                                <div className="map-node-title">{catLabel(cat.name, lang)}</div>
                                <div className="map-node-count">{t.canvas.scamsCount(count)}</div>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Floating Side Quick-Pick Palette */}
                      <div className="floating-palette">
                        <div style={{ fontSize: '0.76rem', fontWeight: 800, color: '#5e56c7' }}>
                          {t.canvas.topAlerts}
                        </div>
                        {featuredPaletteScams.map((scam) => {
                          const view = scamField(scam, lang);
                          return (
                            <div
                              key={scam.id}
                              className="palette-card"
                              style={{ background: scam.accent }}
                              onClick={() => setSelectedScam(scam)}
                            >
                              <div className="palette-card-title">{view.shortTag}</div>
                              <div className="palette-card-sub">{view.name}</div>
                            </div>
                          );
                        })}
                        <button
                          type="button"
                          className="primary-btn"
                          style={{ width: '100%', padding: '9px 10px', fontSize: '0.8rem' }}
                          onClick={() => setActiveTab('help')}
                        >
                          <Video size={15} /> {t.canvas.videoTutorialsBtn}
                        </button>
                      </div>
                    </div>
                  )}

                  {canvasMode === 'checker' && <ScamCheckerPanel compact lang={lang} />}

                  {canvasMode === 'daily' && (
                    <div style={{ display: 'grid', gap: 14, minWidth: 0, width: '100%' }}>
                      {tipObj && (
                        <div className="card-surface" style={{ background: '#fff9df', borderColor: '#f4cc4d' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                            <span className="severity-tag" style={{ background: '#1c1c1e', color: '#fae38c' }}>
                              {t.canvas.dailyTipTag} • {isHi ? dailyTip.dateLabelHi : dailyTip.dateLabel}
                            </span>
                            <button
                              type="button"
                              className="pill-btn"
                              onClick={() =>
                                speakText(`${tipObj.title}. ${tipObj.tip}`, {
                                  lang: isHi ? 'hi-IN' : 'en-IN'
                                })
                              }
                            >
                              <Volume2 size={14} /> {t.canvas.listen}
                            </button>
                          </div>
                          <h3 style={{ margin: '10px 0 6px' }}>{tipObj.title}</h3>
                          <p style={{ margin: '0 0 8px' }}>{tipObj.tip}</p>
                          <div style={{ background: '#fff', padding: 10, borderRadius: 12, fontSize: '0.88rem' }}>
                            <strong>{t.canvas.familyActionToday}</strong> {tipObj.familyAction}
                          </div>
                        </div>
                      )}

                      {weekObj && (
                        <div className="card-surface" style={{ background: '#ffffff' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                            <span className="severity-tag severity-Critical">{t.canvas.scamOfWeekTag}</span>
                            <button
                              type="button"
                              className="secondary-btn"
                              onClick={() => setSelectedScam(scamOfWeek.scam)}
                            >
                              {t.canvas.openFullLesson}
                            </button>
                          </div>
                          <h3 style={{ margin: '10px 0 6px' }}>{weekObj.headline}</h3>
                          <p style={{ margin: '0 0 8px', fontSize: '0.92rem' }}>{weekObj.whyNow}</p>
                          <div style={{ background: '#f5f4fc', padding: 10, borderRadius: 12, fontSize: '0.88rem' }}>
                            <strong>{t.canvas.dinnerQuestion}</strong> {weekObj.dinnerQuestion}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Bottom Popular Scams Dock */}
                  <div className="popular-dock">
                    <div className="popular-dock-title">
                      <span>{t.canvas.quickJump}</span>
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
                        {t.canvas.seeAll20}
                      </button>
                    </div>
                    <div className="popular-icons-row">
                      {popularDockScams.map((s) => {
                        const view = scamField(s, lang);
                        return (
                          <button
                            key={s.id}
                            type="button"
                            className="popular-chip-btn"
                            onClick={() => setSelectedScam(s)}
                          >
                            #{s.id} {view.shortTag}
                          </button>
                        );
                      })}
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
                      {t.scamsView.badge1} <span>{t.scamsView.badge2}</span>
                    </span>
                    <h2>{t.scamsView.title}</h2>
                    <p>{t.scamsView.desc}</p>
                  </div>
                  <div className="search-bar-box" style={{ maxWidth: 340 }}>
                    <Search size={18} color="#5e5d6b" />
                    <input
                      type="text"
                      value={scamSearch}
                      onChange={(e) => setScamSearch(e.target.value)}
                      placeholder={t.scamsView.searchPlaceholder}
                    />
                  </div>
                </div>

                <div className="filter-pills-row">
                  <button
                    type="button"
                    className={`filter-pill ${selectedCategory === 'All' ? 'active' : ''}`}
                    onClick={() => setSelectedCategory('All')}
                  >
                    {catLabel('All', lang)} ({scams.length})
                  </button>
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.name}
                      type="button"
                      className={`filter-pill ${selectedCategory === cat.name ? 'active' : ''}`}
                      onClick={() => setSelectedCategory(cat.name)}
                    >
                      {catLabel(cat.name, lang)}
                    </button>
                  ))}
                </div>

                <div className="scams-grid">
                  {filteredScams.map((scam) => {
                    const completed = activeMember.completedScams?.includes(scam.id);
                    const view = scamField(scam, lang);
                    return (
                      <div key={scam.id} className="scam-card" onClick={() => setSelectedScam(scam)}>
                        <div>
                          <div className="scam-card-top">
                            <span className={`severity-tag severity-${scam.severity}`}>
                              #{scam.id} •{' '}
                              {isHi
                                ? scam.severity === 'Critical'
                                  ? 'अति गंभीर'
                                  : scam.severity === 'High'
                                    ? 'उच्च'
                                    : 'मध्यम'
                                : scam.severity}
                            </span>
                            {completed && (
                              <span style={{ fontSize: '0.76rem', fontWeight: 800, color: '#165e3b' }}>
                                {t.scamsView.learned}
                              </span>
                            )}
                          </div>
                          <h3 style={{ margin: '10px 0 4px', fontSize: '1.08rem' }}>{view.name}</h3>
                          <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#5e56c7', marginBottom: 8 }}>
                            {view.categoryLabel} • {view.shortTag}
                          </div>
                          <p style={{ margin: 0, fontSize: '0.88rem', color: '#454454' }}>
                            {view.simpleExplanation}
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
                            fontWeight: 800,
                            gap: 8
                          }}
                        >
                          <span>
                            {t.scamsView.goldenRule} {view.preventionRule}
                          </span>
                          <span style={{ color: '#5e56c7', whiteSpace: 'nowrap' }}>{t.scamsView.open}</span>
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
                lang={lang}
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
                lang={lang}
                onSelectMember={handleSelectMember}
                onSubmitReport={handleSubmitFamilyReport}
              />
            )}

            {/* EXPLORE & LIVE INDIA APIs VIEW */}
            {activeTab === 'explore' && <ExploreView lang={lang} />}

            {/* HELP VIEW: VIDEO TUTORIALS + DOWNLOADABLE GUIDES */}
            {activeTab === 'help' && (
              <div className="view-container">
                <div className="view-banner">
                  <div>
                    <span className="mode-badge-pill">
                      {t.helpView.badge1} <span>{t.helpView.badge2}</span>
                    </span>
                    <h2>{t.helpView.title}</h2>
                    <p>{t.helpView.desc}</p>
                  </div>
                  <div className="mode-switcher" style={{ background: '#ffffff' }}>
                    <button
                      type="button"
                      className={`mode-tab ${helpSubTab === 'videos' ? 'active' : ''}`}
                      onClick={() => setHelpSubTab('videos')}
                    >
                      <Video size={14} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                      {t.helpView.videosTab(videos.length)}
                    </button>
                    <button
                      type="button"
                      className={`mode-tab ${helpSubTab === 'guides' ? 'active' : ''}`}
                      onClick={() => setHelpSubTab('guides')}
                    >
                      <FileDown size={14} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                      {t.helpView.guidesTab(guides.length)}
                    </button>
                  </div>
                </div>

                {helpSubTab === 'videos' ? (
                  <VideoTutorialsView
                    videos={videos}
                    lang={lang}
                    onChangeLang={handleSetLang}
                    watchedIds={activeMember.watchedVideos || []}
                    onMarkWatched={(id) => recordProgress('video', id, 20)}
                  />
                ) : (
                  <SafetyGuidesView
                    guides={guides}
                    lang={lang}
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
          lang={lang}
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
              <h3 style={{ margin: 0 }}>{t.addMember.title}</h3>
              <button type="button" className="icon-circle-btn" onClick={() => setShowAddMember(false)}>
                <X size={18} />
              </button>
            </div>
            <p style={{ color: '#5e5d6b', fontSize: '0.88rem' }}>{t.addMember.desc}</p>
            <form onSubmit={handleAddMember} style={{ display: 'grid', gap: 12 }}>
              <input
                type="text"
                required
                value={newMemberName}
                onChange={(e) => setNewMemberName(e.target.value)}
                placeholder={t.addMember.namePlaceholder}
                style={{ padding: '10px 12px', borderRadius: 12, border: '1.5px solid rgba(28,28,30,0.18)' }}
              />
              <input
                type="text"
                value={newMemberRelation}
                onChange={(e) => setNewMemberRelation(e.target.value)}
                placeholder={t.addMember.relationPlaceholder}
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
                {t.addMember.submit}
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
                <Calendar size={20} /> {t.spotlightModal.title}
              </h3>
              <button type="button" className="icon-circle-btn" onClick={() => setShowSpotlightModal(false)}>
                <X size={18} />
              </button>
            </div>

            {tipObj && (
              <div className="detail-section" style={{ background: '#fff9df', borderColor: '#f4cc4d' }}>
                <h4>
                  {t.spotlightModal.todayTip} ({isHi ? dailyTip.dateLabelHi : dailyTip.dateLabel})
                </h4>
                <div style={{ fontWeight: 800, marginBottom: 4 }}>{tipObj.title}</div>
                <p style={{ margin: '0 0 6px' }}>{tipObj.tip}</p>
                <div style={{ fontSize: '0.86rem' }}>
                  <strong>{t.spotlightModal.familyAction}</strong> {tipObj.familyAction}
                </div>
              </div>
            )}

            {weekObj && (
              <div className="detail-section" style={{ background: '#fde2e1', borderColor: '#f5bcbc' }}>
                <h4 style={{ color: '#a62626' }}>{t.spotlightModal.scamOfWeek}</h4>
                <div style={{ fontWeight: 800, marginBottom: 4 }}>{weekObj.headline}</div>
                <p style={{ margin: '0 0 8px' }}>{weekObj.whyNow}</p>
                <button
                  type="button"
                  className="primary-btn"
                  onClick={() => {
                    setShowSpotlightModal(false);
                    setSelectedScam(scamOfWeek.scam);
                  }}
                >
                  <Award size={16} /> {t.spotlightModal.readLesson}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
