import { getEffectiveApiKeys } from './store.js';

const cache = new Map();

function getCached(key) {
  const entry = cache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    cache.delete(key);
    return null;
  }
  return entry.value;
}

function setCached(key, value, ttlMs = 10 * 60 * 1000) {
  cache.set(key, { value, expiresAt: Date.now() + ttlMs });
}

const CURATED_INDIA_ADVISORIES = [
  {
    title: 'RBI Kehta Hai: Never Share OTP, UPI PIN, or Click Unknown KYC Links',
    source: 'Reserve Bank of India (RBI)',
    publishedAt: 'Official Standing Advisory',
    url: 'https://www.rbi.org.in/',
    category: 'Banking Safety',
    summary:
      'RBI reiterates that banks never ask customers to update KYC/PAN via SMS links or download third-party APK files.'
  },
  {
    title: 'I4C Warning: "Digital Arrest" Does Not Exist in Indian Law',
    source: 'MHA Indian Cyber Crime Coordination Centre (I4C)',
    publishedAt: 'National Public Alert',
    url: 'https://cybercrime.gov.in/',
    category: 'Digital Arrest',
    summary:
      'Police, CBI, ED, and Customs never conduct interrogations over WhatsApp/Skype video calls or ask for money in "RBI verification accounts".'
  },
  {
    title: 'Golden Hour Rule: Dial 1930 Immediately After Any Cyber Financial Fraud',
    source: 'National Cyber Crime Reporting Portal',
    publishedAt: '24x7 Helpline Guide',
    url: 'https://cybercrime.gov.in/',
    category: 'Helpline 1930',
    summary:
      'Reporting fraud within the first 60 minutes enables I4C to trace and freeze stolen money across Indian banks before withdrawal.'
  },
  {
    title: 'Report Suspected Fraud Calls & SMS on Sanchar Saathi Chakshu Portal',
    source: 'Department of Telecommunications (DoT India)',
    publishedAt: 'Citizen Shield',
    url: 'https://sancharsaathi.gov.in/sfc/',
    category: 'Telecom Safety',
    summary:
      'Citizens can report fake TRAI, FedEx, electricity cut, and bank KYC call/SMS numbers directly to DoT to block scam SIMs.'
  }
];

function decodeXmlEntities(str = '') {
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/<[^>]*>/g, '')
    .trim();
}

export async function fetchIndiaCyberNews() {
  const cached = getCached('india-cyber-news');
  if (cached) return cached;

  const keys = getEffectiveApiKeys();
  const sourcesUsed = [];
  let liveArticles = [];

  // 1. Optional NewsData.io Free API (if key provided)
  if (keys.newsdataApiKey) {
    try {
      const ndUrl = `https://newsdata.io/api/1/latest?apikey=${encodeURIComponent(
        keys.newsdataApiKey
      )}&country=in&language=en&q=${encodeURIComponent('cyber fraud OR UPI scam OR digital arrest')}`;
      const res = await fetch(ndUrl, { signal: AbortSignal.timeout(5000) });
      if (res.ok) {
        const json = await res.json();
        if (Array.isArray(json.results)) {
          liveArticles = json.results.slice(0, 6).map((item) => ({
            title: item.title,
            source: item.source_name || item.source_id || 'India News',
            publishedAt: item.pubDate || 'Recent',
            url: item.link,
            category: 'NewsData India',
            summary: item.description || 'Indian cyber awareness news update.'
          }));
          sourcesUsed.push('NewsData.io India API');
        }
      }
    } catch {
      // Fallback below
    }
  }

  // 2. Free Zero-Key Google News India Cyber Fraud RSS
  if (liveArticles.length < 4) {
    try {
      const rssUrl =
        'https://news.google.com/rss/search?q=(%22digital+arrest%22+OR+%22UPI+scam%22+OR+%22cyber+fraud%22+OR+%22cybercrime+1930%22)+India&hl=en-IN&gl=IN&ceid=IN:en';
      const res = await fetch(rssUrl, {
        headers: { 'User-Agent': 'CyberMitra-Family-Education/1.0' },
        signal: AbortSignal.timeout(5000)
      });
      if (res.ok) {
        const xml = await res.text();
        const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].slice(0, 8);
        const parsed = items
          .map((match) => {
            const block = match[1];
            const title = decodeXmlEntities(block.match(/<title>([\s\S]*?)<\/title>/)?.[1] || '');
            const link = decodeXmlEntities(block.match(/<link>([\s\S]*?)<\/link>/)?.[1] || '');
            const pubDate = decodeXmlEntities(block.match(/<pubDate>([\s\S]*?)<\/pubDate>/)?.[1] || '');
            const source = decodeXmlEntities(block.match(/<source[^>]*>([\s\S]*?)<\/source>/)?.[1] || 'India Cyber News');
            return {
              title,
              source,
              publishedAt: pubDate ? new Date(pubDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Recent',
              url: link,
              category: 'Live India News',
              summary: `Reported by ${source}. Share key awareness takeaways with elderly family members.`
            };
          })
          .filter((a) => a.title && a.url);

        if (parsed.length > 0) {
          liveArticles = [...liveArticles, ...parsed].slice(0, 8);
          sourcesUsed.push('Google News India RSS (Free)');
        }
      }
    } catch {
      // Offline / sandbox fallback handled smoothly
    }
  }

  sourcesUsed.push('RBI / I4C / DoT Verified Advisories');
  const result = {
    liveCount: liveArticles.length,
    sourcesUsed,
    articles: [...liveArticles, ...CURATED_INDIA_ADVISORIES],
    fetchedAt: new Date().toISOString()
  };

  setCached('india-cyber-news', result, 15 * 60 * 1000);
  return result;
}

export async function fetchWikipediaContext(topic) {
  if (!topic) return null;
  const cacheKey = `wiki:${topic}`;
  const cached = getCached(cacheKey);
  if (cached) return cached;

  try {
    const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(topic)}`;
    const res = await fetch(url, {
      headers: { 'User-Agent': 'CyberMitra-Family-Education/1.0' },
      signal: AbortSignal.timeout(4500)
    });
    if (!res.ok) return null;
    const data = await res.json();
    const summary = {
      title: data.title,
      extract: data.extract,
      pageUrl: data.content_urls?.desktop?.page || `https://en.wikipedia.org/wiki/${encodeURIComponent(topic)}`,
      source: 'Wikipedia REST API (Free)'
    };
    setCached(cacheKey, summary, 60 * 60 * 1000);
    return summary;
  } catch {
    return null;
  }
}

export async function verifyIndianIfsc(ifscCode) {
  const clean = String(ifscCode || '').trim().toUpperCase();
  if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(clean)) {
    return {
      valid: false,
      error: 'Invalid IFSC format. An Indian IFSC code is 11 characters (e.g., SBIN0000691).'
    };
  }
  const cacheKey = `ifsc:${clean}`;
  const cached = getCached(cacheKey);
  if (cached) return cached;

  try {
    const res = await fetch(`https://ifsc.razorpay.com/${clean}`, { signal: AbortSignal.timeout(5000) });
    if (!res.ok) {
      return { valid: false, ifsc: clean, error: 'IFSC code not found in official RBI/NPCI bank directory.' };
    }
    const data = await res.json();
    const result = {
      valid: true,
      ifsc: data.IFSC,
      bank: data.BANK,
      branch: data.BRANCH,
      address: data.ADDRESS,
      city: data.CITY,
      state: data.STATE,
      upiSupported: Boolean(data.UPI),
      impsSupported: Boolean(data.IMPS),
      source: 'Razorpay Public IFSC API (Free)'
    };
    setCached(cacheKey, result, 60 * 60 * 1000);
    return result;
  } catch {
    return {
      valid: false,
      ifsc: clean,
      error: 'Could not reach live IFSC directory right now (offline/network restricted).'
    };
  }
}

export async function verifyIndiaPincode(pincode) {
  const clean = String(pincode || '').trim();
  if (!/^\d{6}$/.test(clean)) {
    return { valid: false, error: 'Please enter a valid 6-digit Indian PIN code (e.g., 110001).' };
  }
  const cacheKey = `pin:${clean}`;
  const cached = getCached(cacheKey);
  if (cached) return cached;

  try {
    const res = await fetch(`https://api.postalpincode.in/pincode/${clean}`, {
      signal: AbortSignal.timeout(5000)
    });
    if (!res.ok) {
      return { valid: false, error: 'India Post API did not respond.' };
    }
    const json = await res.json();
    const first = Array.isArray(json) ? json[0] : null;
    if (!first || first.Status !== 'Success' || !first.PostOffice?.length) {
      return { valid: false, pincode: clean, error: 'No official Indian Post Office found for this PIN code.' };
    }
    const result = {
      valid: true,
      pincode: clean,
      message: first.Message,
      offices: first.PostOffice.slice(0, 4).map((po) => ({
        name: po.Name,
        district: po.District,
        state: po.State,
        deliveryStatus: po.DeliveryStatus
      })),
      source: 'India Post Official PIN Code API (Free)'
    };
    setCached(cacheKey, result, 60 * 60 * 1000);
    return result;
  } catch {
    return {
      valid: false,
      pincode: clean,
      error: 'Could not reach India Post API right now (offline/network restricted).'
    };
  }
}

function extractUrls(text) {
  const matches = text.match(/https?:\/\/[^\s]+|(?:[a-z0-9-]+\.)+(?:com|in|org|net|xyz|top|tk|apk|co|info|biz)(?:\/[^\s]*)?/gi);
  return matches ? [...new Set(matches)].slice(0, 3) : [];
}

function getHostname(rawUrl) {
  try {
    const normalized = rawUrl.startsWith('http') ? rawUrl : `https://${rawUrl}`;
    return new URL(normalized).hostname.toLowerCase();
  } catch {
    return null;
  }
}

async function inspectDomainFreeApis(hostname) {
  const findings = {
    hostname,
    resolves: null,
    registeredDate: null,
    domainAgeDays: null,
    sources: []
  };

  // 1. Google Public DNS over HTTPS (Free, no key)
  try {
    const dnsRes = await fetch(`https://dns.google/resolve?name=${encodeURIComponent(hostname)}&type=A`, {
      signal: AbortSignal.timeout(3500)
    });
    if (dnsRes.ok) {
      const dnsJson = await dnsRes.json();
      findings.resolves = dnsJson.Status === 0 && Array.isArray(dnsJson.Answer) && dnsJson.Answer.length > 0;
      findings.sources.push('Google DNS-over-HTTPS');
    }
  } catch {
    // ignore
  }

  // 2. RDAP Domain Age Check (Free, no key)
  try {
    const parts = hostname.split('.');
    const rootDomain = parts.length >= 2 ? parts.slice(-2).join('.') : hostname;
    const rdapRes = await fetch(`https://rdap.org/domain/${encodeURIComponent(rootDomain)}`, {
      signal: AbortSignal.timeout(4000)
    });
    if (rdapRes.ok) {
      const rdapJson = await rdapRes.json();
      const regEvent = (rdapJson.events || []).find((e) => e.eventAction === 'registration');
      if (regEvent?.eventDate) {
        findings.registeredDate = regEvent.eventDate;
        const ageMs = Date.now() - new Date(regEvent.eventDate).getTime();
        findings.domainAgeDays = Math.max(0, Math.floor(ageMs / 86400000));
      }
      findings.sources.push('RDAP Registry');
    }
  } catch {
    // ignore
  }

  return findings;
}

async function checkGoogleSafeBrowsing(urls, apiKey) {
  if (!apiKey || urls.length === 0) return null;
  try {
    const normalized = urls.map((u) => ({ url: u.startsWith('http') ? u : `http://${u}` }));
    const res = await fetch(
      `https://safebrowsing.googleapis.com/v4/threatMatches:find?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          client: { clientId: 'cybermitra-family', clientVersion: '1.0.0' },
          threatInfo: {
            threatTypes: ['MALWARE', 'SOCIAL_ENGINEERING', 'UNWANTED_SOFTWARE'],
            platformTypes: ['ANY_PLATFORM'],
            threatEntryTypes: ['URL'],
            threatEntries: normalized
          }
        }),
        signal: AbortSignal.timeout(4000)
      }
    );
    if (!res.ok) return null;
    const data = await res.json();
    return {
      flagged: Array.isArray(data.matches) && data.matches.length > 0,
      matches: data.matches || []
    };
  } catch {
    return null;
  }
}

async function getOptionalAiAdvice(text, localAnalysis, keys, lang = 'en') {
  const langInstruction =
    lang === 'hi'
      ? 'Respond in very simple, warm Hindi (Devanagari script) that Indian grandparents can easily understand.'
      : 'Respond in 3 short, warm, simple English sentences (no jargon).';
  const prompt = `You are CyberMitra, helping an Indian grandchild protect their parents and grandparents from online scams.
Analyze this suspicious message/situation (${langInstruction}):
Message: "${text.slice(0, 600)}"
Local risk score: ${localAnalysis.riskScore}/100 (${localAnalysis.verdict}).
Explain: (1) Why it is risky or safe, (2) What the elder should do right now.`;

  if (keys.geminiApiKey) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(
          keys.geminiApiKey
        )}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
          signal: AbortSignal.timeout(6500)
        }
      );
      if (res.ok) {
        const json = await res.json();
        const reply = json.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        if (reply) return { text: reply, provider: 'Google Gemini API' };
      }
    } catch {
      // try Groq next
    }
  }

  if (keys.groqApiKey) {
    try {
      const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${keys.groqApiKey}`
        },
        body: JSON.stringify({
          model: 'llama-3.1-8b-instant',
          messages: [{ role: 'user', content: prompt }],
          max_tokens: 180
        }),
        signal: AbortSignal.timeout(6500)
      });
      if (res.ok) {
        const json = await res.json();
        const reply = json.choices?.[0]?.message?.content?.trim();
        if (reply) return { text: reply, provider: 'Groq Llama API' };
      }
    } catch {
      // fallback cleanly
    }
  }

  return null;
}

const INDIA_SCAM_RULES = [
  {
    pattern: /digital\s*arrest|cbi|narcotics|mumbai\s*crime|customs\s*seized|trai\s*(disconnect|block)|illegal\s*parcel|fedex.*parcel/i,
    weight: 45,
    matchedCategory: 'Digital Arrest / Fake Police / Customs Scam',
    flag: 'Mentions Digital Arrest, TRAI/CBI/Customs, or seized illegal parcel—classic intimidation tactic.',
    flagHi: 'इसमें डिजिटल अरेस्ट, TRAI/CBI/कस्टम या पकड़े गए पार्सल का डर दिखाया गया है—यह नकली पुलिस स्कैम का तरीका है।'
  },
  {
    pattern: /anydesk|teamviewer|quicksupport|rustdesk|screen\s*shar/i,
    weight: 45,
    matchedCategory: 'Remote Screen-Sharing Trap',
    flag: 'Mentions remote screen-sharing apps (AnyDesk/TeamViewer) that let strangers steal OTPs.',
    flagHi: 'इसमें स्क्रीन-शेयरिंग ऐप (AnyDesk/TeamViewer) का ज़िक्र है जिससे ठग आपके सारे OTP देख सकते हैं।'
  },
  {
    pattern: /\.apk\b/i,
    weight: 50,
    matchedCategory: 'Malicious Android .APK App',
    flag: 'Contains an `.apk` file—never install apps sent over WhatsApp or SMS.',
    flagHi: 'इसमें `.apk` फाइल है—WhatsApp या SMS से आए ऐसे ऐप कभी इंस्टॉल न करें।'
  },
  {
    pattern: /(scan.*qr|enter.*pin|upi\s*pin).*(receive|accept|credit|cashback|refund|prize)|(receive|accept|get).*(scan.*qr|upi\s*pin)/i,
    weight: 45,
    matchedCategory: 'UPI QR / Collect Request Trap',
    flag: 'Asks to scan a QR code or enter UPI PIN to RECEIVE money—you never need a PIN to receive funds!',
    flagHi: 'पैसे पाने के लिए QR स्कैन करने या UPI PIN डालने को कहा गया है—पैसे लेने के लिए कभी PIN नहीं लगता!'
  },
  {
    pattern: /(electricity|power|gas).*disconnect|9\.?30\s*pm|previous\s*month\s*bill\s*not\s*update/i,
    weight: 40,
    matchedCategory: 'Utility Disconnection Threat Scam',
    flag: 'Threatens imminent electricity/gas disconnection tonight to create panic.',
    flagHi: 'आज रात बिजली या गैस कटने की धमकी देकर डराने की कोशिश की जा रही है।'
  },
  {
    pattern: /(kyc|pan\s*card|yono|sbi|hdfc|icici).*(suspend|block|freeze|expire|update)|update\s*your\s*(kyc|pan)/i,
    weight: 35,
    matchedCategory: 'Bank KYC / PAN Freeze Phishing',
    flag: 'Threatens bank account or PAN suspension unless you click a link or update KYC immediately.',
    flagHi: 'बैंक खाता या PAN बंद होने का डर दिखाकर लिंक से KYC अपडेट करने को कहा गया है।'
  },
  {
    pattern: /(kbc|lottery|lucky\s*draw|won\s*₹?\s*\d+\s*lakh|scratch\s*card).*(fee|gst|tax|charge)/i,
    weight: 40,
    matchedCategory: 'Lottery / KBC Fee Scam',
    flag: 'Promises lottery/KBC prize money while asking for processing fee or tax.',
    flagHi: 'लॉटरी या KBC इनाम के नाम पर पहले फीस या टैक्स मांगने का झांसा दिया जा रहा है।'
  },
  {
    pattern: /(part[-\s]*time|like\s*youtube|telegram.*task|earn\s*₹?\s*\d{3,5}\s*\/?\s*day|prepaid\s*task)/i,
    weight: 35,
    matchedCategory: 'Telegram / YouTube Task Job Scam',
    flag: 'Offers unrealistic daily income for liking videos or Telegram tasks.',
    flagHi: 'वीडियो लाइक या Telegram टास्क से रोज़ मोटी कमाई का लालच दिया जा रहा है।'
  },
  {
    pattern: /(phone\s*(fell|broke)|new\s*number|mic\s*not\s*working|friend'?s\s*upi|don'?t\s*call).*(urgent|send|transfer|₹|rs)/i,
    weight: 35,
    matchedCategory: 'WhatsApp Family Impersonation Scam',
    flag: 'Claims to be family from a new number asking for urgent money without picking up calls.',
    flagHi: 'नए नंबर से परिवार का सदस्य बनकर बिना कॉल किए तुरंत पैसे मांगे जा रहे हैं।'
  },
  {
    pattern: /\b(cvv|atm\s*pin|share\s*otp|tell\s*me\s*the\s*otp|jeevan\s*pramaan.*otp|reward\s*points\s*expire)\b/i,
    weight: 40,
    matchedCategory: 'OTP / CVV / Reward Points Theft',
    flag: 'Tries to extract sensitive OTP, CVV, or ATM PIN.',
    flagHi: 'इसमें गुप्त OTP, CVV या ATM PIN निकलवाने की कोशिश की जा रही है।'
  },
  {
    pattern: /(bit\.ly|tinyurl\.com|cutt\.ly|rb\.gy|shorturl)/i,
    weight: 20,
    matchedCategory: 'Shortened Suspicious Link',
    flag: 'Uses a shortened link that hides the real website destination.',
    flagHi: 'इसमें छोटा लिंक इस्तेमाल किया गया है जो असली वेबसाइट को छुपाता है।'
  },
  {
    pattern: /(guaranteed\s*(profit|return)|ipo\s*allotment|vip\s*(stock|trading)\s*group)/i,
    weight: 35,
    matchedCategory: 'Fake Stock / IPO Investment Group',
    flag: 'Promises guaranteed stock/IPO returns—illegal under SEBI rules and a hallmark of trading scams.',
    flagHi: 'शेयर या IPO में पक्के मुनाफे का वादा किया गया है—यह नकली इन्वेस्टमेंट स्कैम की पहचान है।'
  }
];

export async function analyzeSuspiciousContent(inputText, lang = 'en') {
  const isHi = lang === 'hi';
  const text = String(inputText || '').trim();
  if (!text) {
    return {
      error: isHi
        ? 'जांचने के लिए कृपया कोई संदिग्ध SMS, WhatsApp संदेश या लिंक पेस्ट करें।'
        : 'Please paste a suspicious SMS, WhatsApp message, phone claim, or link to check.'
    };
  }

  const keys = getEffectiveApiKeys();
  const sourcesUsed = ['CyberMitra India Scam Engine'];
  let riskScore = 0;
  const redFlags = [];
  const matchedCategories = [];

  for (const rule of INDIA_SCAM_RULES) {
    if (rule.pattern.test(text)) {
      riskScore += rule.weight;
      redFlags.push(isHi ? rule.flagHi : rule.flag);
      matchedCategories.push(rule.matchedCategory);
    }
  }

  // Urgency / personal mobile number heuristics
  if (/call\s*(this|on)?\s*(\+91[\s-]?)?[6-9]\d{9}/i.test(text)) {
    riskScore += 15;
    redFlags.push(
      isHi
        ? 'आधिकारिक 1800 नंबर के बजाय 10-अंकों के निजी मोबाइल नंबर पर कॉल करने को कहा गया है।'
        : 'Asks you to call a personal 10-digit mobile number instead of an official 1800 toll-free helpline.'
    );
  }
  if (/within\s*\d+\s*(hour|hr|min)|tonight|immediately|urgent|last\s*chance/i.test(text) && riskScore > 0) {
    riskScore += 10;
    redFlags.push(
      isHi
        ? 'ताकि आप परिवार से सलाह न ले सकें, नकली जल्दबाजी और समय की धमकी दी जा रही है।'
        : 'Uses artificial time urgency to stop you from checking with family.'
    );
  }

  const urls = extractUrls(text);
  const domainReports = [];

  for (const rawUrl of urls) {
    const hostname = getHostname(rawUrl);
    if (!hostname) continue;
    const isOfficialGovOrBank = /(\.gov\.in|\.nic\.in|sbi\.co\.in|onlinesbi\.sbi|hdfcbank\.com|icicibank\.com|irctc\.co\.in|npci\.org\.in)$/i.test(
      hostname
    );
    if (isOfficialGovOrBank) {
      redFlags.push(
        isHi
          ? `डोमेन "${hostname}" सरकारी या बैंक डोमेन जैसा दिखता है (फिर भी स्पेलिंग ध्यान से जांचें)।`
          : `Domain "${hostname}" matches an official Indian government/bank domain pattern (still verify no typos).`
      );
    } else {
      riskScore += 15;
      redFlags.push(
        isHi
          ? `इसमें बाहरी लिंक "${hostname}" है—क्लिक करने से पहले सावधानी से जांचें।`
          : `Contains external link "${hostname}"—verify carefully before tapping.`
      );
    }

    const report = await inspectDomainFreeApis(hostname);
    report.sources.forEach((s) => {
      if (!sourcesUsed.includes(s)) sourcesUsed.push(s);
    });
    if (report.domainAgeDays !== null && report.domainAgeDays < 90) {
      riskScore += 25;
      redFlags.push(
        isHi
          ? `RDAP अलर्ट: वेबसाइट "${hostname}" सिर्फ ${report.domainAgeDays} दिन पुरानी है—नई बनी साइटें अक्सर फिशिंग के लिए होती हैं।`
          : `RDAP Alert: Domain "${hostname}" is only ${report.domainAgeDays} days old—newly created domains are heavily used in phishing.`
      );
    }
    domainReports.push(report);
  }

  // Optional Google Safe Browsing API
  const safeBrowsing = await checkGoogleSafeBrowsing(urls, keys.safeBrowsingKey);
  if (safeBrowsing) {
    sourcesUsed.push('Google Safe Browsing API');
    if (safeBrowsing.flagged) {
      riskScore += 50;
      redFlags.push(
        isHi
          ? 'Google Safe Browsing ने इस लिंक को खतरनाक / फिशिंग घोषित किया है!'
          : 'Google Safe Browsing flagged this URL as dangerous / phishing!'
      );
    }
  }

  riskScore = Math.min(100, riskScore);
  let verdict = isHi ? 'कम जोखिम / फिर भी सावधानी रखें' : 'Low Risk / Needs Care';
  let verdictLevel = 'safe';
  if (riskScore >= 55) {
    verdict = isHi ? 'खतरनाक स्कैम अलर्ट — जवाब न दें और पैसे न भेजें' : 'HIGH SCAM ALERT — Do Not Respond or Pay';
    verdictLevel = 'danger';
  } else if (riskScore >= 25) {
    verdict = isHi ? 'संदिग्ध संदेश — पहले परिवार से जांच करवाएं' : 'SUSPICIOUS — Verify With Family First';
    verdictLevel = 'warning';
  } else if (urls.length === 0 && redFlags.length === 0) {
    verdict = isHi
      ? 'कोई आम स्कैम पैटर्न नहीं मिला (फिर भी भेजने वाले की जांच करें)'
      : 'No Common Scam Patterns Detected (Still Verify Sender)';
    verdictLevel = 'safe';
  }

  const elderGuidance =
    verdictLevel === 'danger'
      ? isHi
        ? [
            'किसी भी लिंक पर क्लिक न करें, न QR स्कैन करें और न अंदर दिए मोबाइल नंबर पर कॉल करें।',
            'OTP, UPI PIN, CVV कभी साझा न करें और AnyDesk या `.apk` ऐप न डालें।',
            'नंबर को ब्लॉक करें और sancharsaathi.gov.in (Chakshu) पर रिपोर्ट करें। पैसे गए हों तो तुरंत 1930 डायल करें।'
          ]
        : [
            'Do NOT click any link, scan any QR code, or call any mobile number inside this message.',
            'Do NOT share OTP, UPI PIN, CVV, or install AnyDesk/APK files.',
            'Block the sender and report the number on sancharsaathi.gov.in (Chakshu). If money was sent, dial 1930 immediately.'
          ]
      : verdictLevel === 'warning'
      ? isHi
        ? [
            'जल्दबाजी न करें—पहले परिवार के किसी भरोसेमंद सदस्य को यह संदेश दिखाएं।',
            'मैसेज के लिंक के बजाय सीधे बैंक या बिजली कंपनी का आधिकारिक ऐप खोलें।'
          ]
        : [
            'Pause before acting—show this message to a trusted family member first.',
            'Open your bank/utility app directly instead of tapping links inside the message.'
          ]
      : isHi
        ? [
            'कोई स्पष्ट स्कैम शब्द नहीं मिला, लेकिन भेजने वाले को हमेशा जांचें और OTP या PIN कभी न बताएं।'
          ]
        : [
            'No glaring scam trigger words matched, but always double-check who sent it and never share OTPs or PINs.'
          ];

  const aiInsight = await getOptionalAiAdvice(text, { riskScore, verdict }, keys, lang);
  if (aiInsight) {
    sourcesUsed.push(aiInsight.provider);
  }

  return {
    verdict,
    verdictLevel,
    riskScore,
    matchedCategories: [...new Set(matchedCategories)],
    redFlags: [...new Set(redFlags)],
    elderGuidance,
    domainReports,
    aiInsight,
    sourcesUsed
  };
}
