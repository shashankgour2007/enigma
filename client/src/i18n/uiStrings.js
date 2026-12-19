export const CATEGORY_HI = {
  'All': 'सभी',
  'Payments & UPI': 'भुगतान और UPI',
  'Calls & Impersonation': 'कॉल और नकली अधिकारी',
  'Banking & KYC': 'बैंकिंग और KYC',
  'Messaging & Links': 'संदेश और लिंक',
  'Investments & Jobs': 'निवेश और नौकरी',
  'Travel & Marketplace': 'यात्रा और खरीद-बिक्री'
};

export function catLabel(category, lang) {
  if (lang === 'hi') return CATEGORY_HI[category] || category;
  return category;
}

export function scamField(scam, lang) {
  if (lang === 'hi' && scam?.hi) {
    return {
      ...scam,
      ...scam.hi,
      categoryLabel: CATEGORY_HI[scam.category] || scam.category,
      realisticExample: {
        ...scam.realisticExample,
        ...(scam.hi.realisticExample || {})
      }
    };
  }
  return {
    ...scam,
    categoryLabel: scam?.category
  };
}

export const UI = {
  en: {
    nav: {
      home: 'Home',
      progress: 'Progress',
      explore: 'Explore',
      scams: '20 Scams',
      help: 'Guides & Video'
    },
    elderText: 'Elder Text',
    helplineText: 'India Cyber Helpline: 1930 — Call within 1 hour of any online fraud • Report at cybercrime.gov.in',
    playQuizBtn: '🎯 Play Identify-the-Scam',
    fridgeCardBtn: '📥 Printable Fridge Card',
    bento: {
      checkTitle: 'Scam Check',
      checkSub: 'Check any SMS, link, or caller claim in seconds!',
      progressTitle: 'Family Progress',
      progressSubSuffix: 'pts • Track lessons together.',
      scamsTitle: '20 Major Scams',
      scamsSub: 'Simple guides & real Indian examples.',
      spotTitle: 'Spot the Scam',
      spotSub: 'Interactive quiz to train parents & elders.'
    },
    familyMembersCount: (n) => `${n} family members`,
    checklist: {
      'tip-today': 'Read & share today’s safety tip',
      'save-1930': 'Save 1930 helpline on elder’s phone',
      'teach-one-scam': 'Explain 1 major scam together',
      'quiz-challenge': 'Solve 1 identify-the-scam quiz'
    },
    pointsLabel: (p) => `+${p} points`,
    canvas: {
      teach: 'Teach',
      mode: 'Mode',
      visualMap: 'Visual Map',
      aiCheck: 'AI Scam Check',
      dailyWeek: 'Daily Tip & Week',
      rootNode: '20 DAY-TO-DAY SCAMS',
      hubTitle: 'Family Cyber Shield',
      hubSub: 'Tap any scam group to teach elders',
      scamsCount: (n) => `${n} scams`,
      topAlerts: 'TOP ALERTS FOR ELDERS',
      videoTutorialsBtn: 'Video Tutorials',
      quickJump: 'Quick-Jump: Popular Day-to-Day Scams',
      seeAll20: 'See all 20 →',
      dailyTipTag: '☀️ DAILY DIGITAL SAFETY TIP',
      familyActionToday: '👨‍👩‍👧 Family Action Today:',
      scamOfWeekTag: '🚨 SCAM OF THE WEEK',
      openFullLesson: 'Open Full Lesson',
      dinnerQuestion: '💬 Dinner-Table Question:',
      listen: 'Listen'
    },
    scamsView: {
      badge1: '20 Major',
      badge2: 'Day-to-Day Scams',
      title: 'Simple Lessons to Teach Parents & Grandparents',
      desc: 'Click any scam to see its simple explanation, how scammers approach victims, warning signs, realistic Indian example, and what to do.',
      searchPlaceholder: 'Search UPI, Digital Arrest, KYC, FedEx...',
      learned: '✅ Learned',
      goldenRule: 'Golden Rule:',
      open: 'Open →'
    },
    helpView: {
      badge1: 'Videos &',
      badge2: 'Printable Guides',
      title: 'Beginner Video Walkthroughs & Downloadable Family Guides',
      desc: 'Watch step-by-step interactive demonstrations with voice narration, or download large-font safety sheets to print and stick on the fridge!',
      videosTab: (n) => `Video Tutorials (${n})`,
      guidesTab: (n) => `Safety Guides (${n})`
    },
    addMember: {
      title: 'Add Family Member',
      desc: 'Add your parent, grandparent, aunt, or uncle to track their cyber safety lessons together.',
      namePlaceholder: 'Name (e.g., Bua ji, Dadu)',
      relationPlaceholder: 'Relation (e.g., Grandmother, Father)',
      submit: 'Add to Family Circle'
    },
    spotlightModal: {
      title: 'Daily Safety Tip & Scam of the Week',
      todayTip: '☀️ Today’s Digital Safety Tip',
      familyAction: 'Family Action:',
      scamOfWeek: '🚨 Scam of the Week',
      readLesson: 'Read Full Lesson & Teach Family'
    }
  },
  hi: {
    nav: {
      home: 'होम',
      progress: 'प्रगति',
      explore: 'खोजें',
      scams: '20 धोखाधड़ी',
      help: 'वीडियो व गाइड'
    },
    elderText: 'बड़ा फॉन्ट',
    helplineText: 'राष्ट्रीय साइबर हेल्पलाइन: 1930 — ठगी के 1 घंटे के भीतर कॉल करें • रिपोर्ट: cybercrime.gov.in',
    playQuizBtn: '🎯 स्कैम पहचानो खेलें',
    fridgeCardBtn: '📥 फ्रिज सुरक्षा कार्ड',
    bento: {
      checkTitle: 'स्कैम जांचें',
      checkSub: 'किसी भी संदिग्ध SMS, लिंक या कॉल को सेकंड में जांचें!',
      progressTitle: 'परिवार प्रगति',
      progressSubSuffix: 'अंक • साथ मिलकर सीखें।',
      scamsTitle: '20 प्रमुख स्कैम',
      scamsSub: 'आसान भाषा और असली भारतीय उदाहरण।',
      spotTitle: 'स्कैम पहचानें',
      spotSub: 'माता-पिता व बुजुर्गों के लिए मज़ेदार क्विज़।'
    },
    familyMembersCount: (n) => `${n} परिवार के सदस्य`,
    checklist: {
      'tip-today': 'आज का सुरक्षा सुझाव पढ़ें और साझा करें',
      'save-1930': 'बुजुर्गों के फोन में 1930 नंबर सेव करें',
      'teach-one-scam': 'साथ बैठकर 1 प्रमुख स्कैम समझाएं',
      'quiz-challenge': '1 स्कैम-पहचानो क्विज़ हल करें'
    },
    pointsLabel: (p) => `+${p} अंक`,
    canvas: {
      teach: 'सिखाने का',
      mode: 'मोड',
      visualMap: 'विज़ुअल मैप',
      aiCheck: 'AI स्कैम जांच',
      dailyWeek: 'आज का सुझाव व सप्ताह',
      rootNode: 'रोज़मर्रा के 20 प्रमुख स्कैम',
      hubTitle: 'परिवार साइबर सुरक्षा कवच',
      hubSub: 'बुजुर्गों को सिखाने के लिए किसी भी समूह पर टैप करें',
      scamsCount: (n) => `${n} स्कैम`,
      topAlerts: 'बुजुर्गों के लिए मुख्य अलर्ट',
      videoTutorialsBtn: 'वीडियो पाठ देखें',
      quickJump: 'तेज़ पहुँच: रोज़मर्रा के आम स्कैम',
      seeAll20: 'सभी 20 देखें →',
      dailyTipTag: '☀️ आज का डिजिटल सुरक्षा सुझाव',
      familyActionToday: '👨‍👩‍👧 आज का पारिवारिक कदम:',
      scamOfWeekTag: '🚨 सप्ताह का प्रमुख स्कैम',
      openFullLesson: 'पूरा पाठ खोलें',
      dinnerQuestion: '💬 परिवार के साथ चर्चा सवाल:',
      listen: 'सुनें'
    },
    scamsView: {
      badge1: '20 प्रमुख',
      badge2: 'रोज़मर्रा के स्कैम',
      title: 'माता-पिता और दादा-दादी को सिखाने के आसान पाठ',
      desc: 'सरल व्याख्या, ठगों का तरीका, खतरे के संकेत, असली भारतीय उदाहरण और बचाव के उपाय देखने के लिए किसी भी स्कैम पर क्लिक करें।',
      searchPlaceholder: 'UPI, डिजिटल अरेस्ट, KYC, FedEx खोजें...',
      learned: '✅ सीख लिया',
      goldenRule: 'सुनहरा नियम:',
      open: 'खोलें →'
    },
    helpView: {
      badge1: 'वीडियो और',
      badge2: 'प्रिंटेबल गाइड',
      title: 'शुरुआती वीडियो पाठ और डाउनलोड करने योग्य गाइड',
      desc: 'हिंदी/अंग्रेज़ी आवाज़ के साथ कदम-दर-कदम वीडियो देखें या बड़े फॉन्ट वाले सुरक्षा पोस्टर डाउनलोड करके फ्रिज पर लगाएं!',
      videosTab: (n) => `वीडियो पाठ (${n})`,
      guidesTab: (n) => `सुरक्षा गाइड (${n})`
    },
    addMember: {
      title: 'परिवार के सदस्य को जोड़ें',
      desc: 'माता-पिता, दादा-दादी या बुजुर्गों को जोड़कर उनकी डिजिटल सुरक्षा प्रगति साथ ट्रैक करें।',
      namePlaceholder: 'नाम (जैसे: बुआ जी, दादू)',
      relationPlaceholder: 'रिश्ता (जैसे: दादी, पिताजी)',
      submit: 'परिवार में जोड़ें'
    },
    spotlightModal: {
      title: 'आज का सुरक्षा सुझाव व सप्ताह का स्कैम',
      todayTip: '☀️ आज का डिजिटल सुरक्षा सुझाव',
      familyAction: 'परिवार का कदम:',
      scamOfWeek: '🚨 सप्ताह का प्रमुख स्कैम',
      readLesson: 'पूरा पाठ पढ़ें व परिवार को सिखाएं'
    }
  }
};
