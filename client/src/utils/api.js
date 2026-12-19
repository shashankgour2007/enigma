const API_BASE = '/api';

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export const api = {
  getScams: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/scams${qs ? `?${qs}` : ''}`);
  },
  getScamDetail: (idOrSlug) => request(`/scams/${encodeURIComponent(idOrSlug)}`),
  getDailyTip: () => request('/daily-tip'),
  getScamOfWeek: () => request('/scam-of-the-week'),
  getChallenges: () => request('/challenges'),
  getVideos: () => request('/videos'),
  getGuides: () => request('/guides'),
  getIndiaNews: () => request('/india-news'),
  analyzeContent: (text, lang = 'en') =>
    request('/analyze', { method: 'POST', body: JSON.stringify({ text, lang }) }),
  verifyIfsc: (code) => request(`/verify/ifsc/${encodeURIComponent(code)}`),
  verifyPincode: (pin) => request(`/verify/pincode/${encodeURIComponent(pin)}`),
  getFamily: () => request('/family'),
  setActiveMember: (memberId) =>
    request('/family/active', { method: 'POST', body: JSON.stringify({ memberId }) }),
  addMember: (payload) =>
    request('/family/members', { method: 'POST', body: JSON.stringify(payload) }),
  recordProgress: (payload) =>
    request('/family/progress', { method: 'POST', body: JSON.stringify(payload) }),
  submitFamilyReport: (payload) =>
    request('/family/reports', { method: 'POST', body: JSON.stringify(payload) }),
  getApiSettings: () => request('/settings/api-keys'),
  saveApiSettings: (payload) =>
    request('/settings/api-keys', { method: 'POST', body: JSON.stringify(payload) })
};
