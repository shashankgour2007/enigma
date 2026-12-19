import React, { useState } from 'react';
import { Award, CheckCircle2, Flame, MessageSquarePlus, ShieldCheck, Users } from 'lucide-react';

export default function ProgressView({
  members,
  activeMember,
  totals,
  familyReports,
  onSelectMember,
  onSubmitReport
}) {
  const [scamType, setScamType] = useState('');
  const [snippet, setSnippet] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleReportSubmit = async (e) => {
    e.preventDefault();
    if (!scamType.trim() || !snippet.trim()) return;
    setSubmitting(true);
    try {
      await onSubmitReport({
        reportedBy: activeMember?.name || 'Family Member',
        scamType: scamType.trim(),
        snippet: snippet.trim()
      });
      setScamType('');
      setSnippet('');
    } finally {
      setSubmitting(false);
    }
  };

  const getPct = (member) => {
    const done =
      (member.completedScams?.length || 0) +
      (member.solvedChallenges?.length || 0) +
      (member.watchedVideos?.length || 0) +
      (member.downloadedGuides?.length || 0);
    const total =
      (totals.totalScams || 20) +
      (totals.totalChallenges || 10) +
      (totals.totalVideos || 4) +
      (totals.totalGuides || 4);
    return Math.min(100, Math.round((done / total) * 100));
  };

  const sortedMembers = [...members].sort((a, b) => (b.points || 0) - (a.points || 0));

  return (
    <div className="view-container">
      <div className="view-banner">
        <div>
          <span className="mode-badge-pill">
            Family <span>Progress Tracker</span>
          </span>
          <h2>Learning Progress Across Your Family Circle</h2>
          <p>
            Track how many of the 20 major scams, spot-the-scam challenges, and video lessons each parent or grandparent has completed together with you.
          </p>
        </div>
        <div className="card-surface" style={{ padding: '12px 18px', display: 'flex', alignItems: 'center', gap: 12 }}>
          <Award size={26} color="#5e56c7" />
          <div>
            <div style={{ fontWeight: 800, fontSize: '1.1rem' }}>
              {activeMember?.points || 0} Points
            </div>
            <div style={{ fontSize: '0.78rem', color: '#5e5d6b' }}>
              Active: {activeMember?.name} • {activeMember?.streakDays || 1}-day streak
            </div>
          </div>
        </div>
      </div>

      {/* Per-Member Progress Cards */}
      <div className="two-col-grid">
        {sortedMembers.map((member, rank) => {
          const pct = getPct(member);
          const isCurrent = member.id === activeMember?.id;
          return (
            <div
              key={member.id}
              className="card-surface"
              onClick={() => onSelectMember(member.id)}
              style={{
                cursor: 'pointer',
                borderColor: isCurrent ? '#1c1c1e' : 'rgba(28,28,30,0.08)',
                background: isCurrent ? '#f9f8ff' : '#ffffff'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div
                    className="family-avatar-ring"
                    style={{ background: member.avatarBg, borderColor: isCurrent ? '#1c1c1e' : 'transparent' }}
                  >
                    {member.emoji}
                  </div>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: '1.05rem' }}>
                      #{rank + 1} {member.name}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: '#5e5d6b' }}>
                      {member.relation} • <Flame size={13} style={{ verticalAlign: 'middle' }} /> {member.streakDays}d streak
                    </div>
                  </div>
                </div>
                <span className="pill-btn" style={{ background: '#fae38c', borderColor: 'transparent' }}>
                  {member.points} pts
                </span>
              </div>

              <div style={{ marginTop: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', fontWeight: 700, marginBottom: 6 }}>
                  <span>Overall Safety Mastery</span>
                  <span>{pct}%</span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${pct}%` }} />
                </div>
              </div>

              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 12, fontSize: '0.78rem', fontWeight: 700 }}>
                <span className="filter-pill" style={{ padding: '4px 10px' }}>
                  <CheckCircle2 size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                  {member.completedScams?.length || 0}/{totals.totalScams} Scams
                </span>
                <span className="filter-pill" style={{ padding: '4px 10px' }}>
                  {member.solvedChallenges?.length || 0}/{totals.totalChallenges} Challenges
                </span>
                <span className="filter-pill" style={{ padding: '4px 10px' }}>
                  {member.watchedVideos?.length || 0}/{totals.totalVideos} Videos
                </span>
                <span className="filter-pill" style={{ padding: '4px 10px' }}>
                  {member.downloadedGuides?.length || 0}/{totals.totalGuides} Guides
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Family Alert Board ("Share a Scam We Received") */}
      <div className="two-col-grid" style={{ marginTop: 20 }}>
        <div className="card-surface">
          <h3 style={{ margin: '0 0 8px', display: 'flex', alignItems: 'center', gap: 8 }}>
            <MessageSquarePlus size={19} /> Log a Suspicious Call/SMS for Your Family
          </h3>
          <p style={{ margin: '0 0 12px', fontSize: '0.86rem', color: '#5e5d6b' }}>
            Whenever anyone in your family gets a suspicious WhatsApp or call, log it here so Dadi, Nanaji, Maa, and Papa stay warned!
          </p>
          <form onSubmit={handleReportSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <input
              type="text"
              value={scamType}
              onChange={(e) => setScamType(e.target.value)}
              placeholder="Scam type (e.g., Fake Electricity Bill Call)"
              style={{ padding: '10px 12px', borderRadius: 12, border: '1.5px solid rgba(28,28,30,0.16)' }}
            />
            <textarea
              rows={3}
              value={snippet}
              onChange={(e) => setSnippet(e.target.value)}
              placeholder="What did they say or send?"
              style={{ padding: '10px 12px', borderRadius: 12, border: '1.5px solid rgba(28,28,30,0.16)' }}
            />
            <button type="submit" className="primary-btn" disabled={submitting}>
              {submitting ? 'Saving...' : 'Warn Family Circle'}
            </button>
          </form>
        </div>

        <div className="card-surface">
          <h3 style={{ margin: '0 0 10px', display: 'flex', alignItems: 'center', gap: 8 }}>
            <Users size={19} /> Recent Family Scam Logs
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {familyReports.map((rep) => (
              <div
                key={rep.id}
                style={{
                  padding: 12,
                  borderRadius: 14,
                  background: '#f7f6fc',
                  border: '1px solid rgba(28,28,30,0.08)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', fontWeight: 700 }}>
                  <span>{rep.reportedBy}</span>
                  <span style={{ color: '#165e3b', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    <ShieldCheck size={13} /> {rep.status}
                  </span>
                </div>
                <div style={{ fontWeight: 800, marginTop: 3 }}>{rep.scamType}</div>
                <div style={{ fontSize: '0.84rem', color: '#454454', marginTop: 2 }}>{rep.snippet}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
