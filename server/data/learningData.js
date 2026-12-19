export const DAILY_TIPS = [
  {
    id: 1,
    title: 'The "PIN Means Pay Out" Rule',
    tip: 'Your UPI PIN is NEVER needed to receive money—not for refunds, not for OLX sales, not for cashbacks. Only enter your PIN when money is leaving your bank.',
    familyAction: 'Ask Dadi or Papa to show you how they decline an unknown UPI Collect request in GPay/PhonePe today.',
    tag: 'UPI Safety'
  },
  {
    id: 2,
    title: 'Create a 1-Word Family Code Word',
    tip: 'AI voice cloning can copy a loved one’s voice in 3 seconds. Pick a secret family word (like a childhood pet or favorite sweet) to verify any urgent money call.',
    familyAction: 'Agree on one secret family word at dinner tonight and write it inside your wallet—never in WhatsApp.',
    tag: 'AI & Deepfakes'
  },
  {
    id: 3,
    title: 'Save 1930 on Speed Dial',
    tip: '1930 is India’s official National Cyber Crime Helpline. Calling within the first 1–2 hours ("Golden Hour") gives police the best chance to freeze stolen money.',
    familyAction: 'Save "1930 Cyber Helpline" in your parents’ and grandparents’ phone contacts right now.',
    tag: 'Emergency Prep'
  },
  {
    id: 4,
    title: 'Lock Aadhaar Biometrics in mAadhaar',
    tip: 'Locking your Aadhaar fingerprint stops unauthorized AePS cash withdrawals without affecting your normal bank ATM card or UPI.',
    familyAction: 'Install the official mAadhaar app for your elders and turn on Biometric Lock together.',
    tag: 'Aadhaar Shield'
  },
  {
    id: 5,
    title: 'Turn Off Unknown WhatsApp Group Adds',
    tip: 'Stop fake stock-tip and crypto scammers from adding your parents to WhatsApp groups by changing Settings -> Privacy -> Groups -> "My Contacts".',
    familyAction: 'Open WhatsApp Privacy settings on your parents’ phones and set Groups & Calls from Unknown Callers to "Silence / Contacts Only".',
    tag: 'WhatsApp Privacy'
  },
  {
    id: 6,
    title: 'Read the Full OTP SMS Before Saying It',
    tip: 'Every real bank OTP SMS clearly writes WHAT the OTP is for (e.g., "Rs. 25,000 debited at Amazon"). Never share an OTP without reading the full sentence.',
    familyAction: 'Increase the font size on your grandparents’ SMS app so they can easily read the full OTP message.',
    tag: 'OTP Awareness'
  },
  {
    id: 7,
    title: 'Never Google Customer Care Numbers',
    tip: 'Scammers buy Google Ads with fake helpline numbers for banks, airlines, and couriers. Always get customer care numbers from inside the official app or back of your bank card.',
    familyAction: 'Save your parents’ bank toll-free, electricity board, and LPG numbers directly in their contacts.',
    tag: 'Helpline Safety'
  }
];

export const SCAM_OF_THE_WEEK = {
  weekLabel: 'This Week’s Spotlight',
  scamId: 2,
  headline: 'Digital Arrest & Fake Police Video Calls Surge Across India',
  whyNow:
    'I4C (Indian Cyber Crime Coordination Centre) & RBI have issued urgent public alerts: scammers impersonating TRAI, Mumbai Police, CBI, and Customs are keeping senior citizens isolated on WhatsApp/Skype video calls for hours.',
  goldenTakeaway:
    'Indian law has NO "Digital Arrest." Police NEVER ask you to stay on video call or transfer money to an "RBI verification account."',
  dinnerQuestion:
    'Ask your grandparents: "If someone in a police uniform on WhatsApp video told you NOT to tell me and to send money to prove you’re innocent—what would you do?"'
};

export const CHALLENGES = [
  {
    id: 'ch-1',
    title: 'The "Electricity Cut Tonight" SMS',
    channel: 'SMS',
    sender: '+91 89274 11902',
    message:
      'Dear Consumer, your electricity power will be disconnected tonight at 9:30 PM because your last month bill was not updated. Immediately call our electricity officer 8927411902.',
    isScam: true,
    difficulty: 'Beginner',
    points: 20,
    redFlags: [
      'Sent from a personal 10-digit mobile number instead of an official board ID',
      'Fake "tonight 9:30 PM" panic deadline',
      'No Consumer ID or meter number mentioned'
    ],
    explanation:
      'SCAM! Electricity boards never disconnect power at 9:30 PM over an anonymous SMS or ask you to call a personal mobile number. Always check your bill inside your official power provider app.'
  },
  {
    id: 'ch-2',
    title: 'Legitimate Bank Transaction Alert',
    channel: 'SMS',
    sender: 'VM-HDFCBK',
    message:
      'Rs.1,250.00 debited from A/c **4821 on 19-12-26 to ZOMATO via UPI (Ref 6354129801). Not you? Call 18002586161 or report on hdfcbank.com.',
    isScam: false,
    difficulty: 'Beginner',
    points: 20,
    redFlags: [
      'Official verified sender header (VM-HDFCBK)',
      'Exact partial account number (**4821) and merchant name',
      'Gives official 1800 toll-free helpline—does NOT ask you to click a random link or call a mobile number'
    ],
    explanation:
      'SAFE / LEGITIMATE ALERT! Notice it comes from an official bank header, shows your real last 4 digits, and gives a 1800 toll-free number without forcing any suspicious link.'
  },
  {
    id: 'ch-3',
    title: 'OLX Buyer Sending QR Code',
    channel: 'WhatsApp',
    sender: 'Rajesh Sharma (CISF Officer)',
    message:
      'Namaste uncle ji, I want to buy your dining table for full ₹12,000. Sending my Army ID card. Because mine is a Defence merchant account, please scan this QR code and enter your UPI PIN to receive ₹12,000 immediately.',
    isScam: true,
    difficulty: 'Beginner',
    points: 25,
    redFlags: [
      'Uses fake Army/CISF ID card to build instant trust',
      'Asks you to SCAN a QR code and ENTER UPI PIN to receive money',
      'Agrees to full price without even seeing the dining table'
    ],
    explanation:
      'SCAM! Scanning a QR code and entering your UPI PIN ALWAYS sends money OUT of your bank—never IN.'
  },
  {
    id: 'ch-4',
    title: 'Fake FedEx Customs & CBI Video Call',
    channel: 'Phone Call',
    sender: 'IVR -> WhatsApp Video',
    message:
      '"Your FedEx parcel to Taiwan with 4 passports and 150g MDMA drugs was seized. I am transferring you to Mumbai Crime Branch on WhatsApp video. Do not disconnect or tell anyone—you are under Digital Arrest."',
    isScam: true,
    difficulty: 'Intermediate',
    points: 30,
    redFlags: [
      'You never booked any parcel to Taiwan',
      'Police/CBI NEVER conduct interrogations on WhatsApp video',
      'Threatens secrecy ("do not tell your family") to isolate you'
    ],
    explanation:
      'SCAM! "Digital Arrest" does not exist in Indian law. Hang up immediately, breathe calmly, and tell your family.'
  },
  {
    id: 'ch-5',
    title: 'Official UPI App Payment Confirmation',
    channel: 'UPI App',
    sender: 'BHIM / GPay Screen',
    message:
      'You received ₹2,500 from ANITA VERMA. Balance updated. Note: No PIN was asked.',
    isScam: false,
    difficulty: 'Beginner',
    points: 15,
    redFlags: [
      'Money arrived automatically inside the official app without asking for a PIN',
      'Matched by an official SMS credit alert from your bank'
    ],
    explanation:
      'SAFE! When someone genuinely pays you on UPI, money simply arrives—you never scan anything or enter a PIN.'
  },
  {
    id: 'ch-6',
    title: 'YouTube Like Part-Time Job',
    channel: 'WhatsApp',
    sender: '+62 813-XXXX-992',
    message:
      'Earn ₹3,000–₹5,000 daily from home! Just like 3 YouTube videos and send screenshots on Telegram @HR_Meera88. Instant ₹300 welcome bonus paid!',
    isScam: true,
    difficulty: 'Intermediate',
    points: 25,
    redFlags: [
      'International +62 number offering huge Indian daily wages for 2 minutes of work',
      'Asks to switch to Telegram',
      'Part of the "Prepaid Task Scam" pipeline'
    ],
    explanation:
      'SCAM! They pay ₹300 once to gain trust, then trap victims into depositing ₹5,000–₹2,00,000 for "VIP tasks" that never pay out.'
  },
  {
    id: 'ch-7',
    title: '"Hi Papa, My Phone Broke" Message',
    channel: 'WhatsApp',
    sender: '+91 93102 XXXXX (Unsaved)',
    message:
      'Papa my phone fell and screen went black, using friend’s phone. My mic isn’t working so don’t call. Please UPI ₹28,500 to my friend’s GPay (amit99@okaxis) for urgent college fee before 3 PM!',
    isScam: true,
    difficulty: 'Intermediate',
    points: 25,
    redFlags: [
      'Unsaved number claiming to be your child',
      'Convenient excuse ("don’t call, mic broken")',
      'Urgent transfer to a stranger’s UPI ID'
    ],
    explanation:
      'SCAM! Always call your child’s OLD saved number (or ask for your secret Family Code Word) before sending money.'
  },
  {
    id: 'ch-8',
    title: 'RBI Official Awareness SMS ("RBI Kehta Hai")',
    channel: 'SMS',
    sender: 'JD-RBISAY',
    message:
      'RBI Kehta Hai: Never share OTP, PIN, CVV, or click unknown links. Report cyber financial fraud immediately at 1930 or cybercrime.gov.in.',
    isScam: false,
    difficulty: 'Beginner',
    points: 15,
    redFlags: [
      'Verified RBISAY awareness header',
      'No personal phone number, no money demand, no suspicious link',
      'Points strictly to official 1930 & cybercrime.gov.in'
    ],
    explanation:
      'SAFE! This is a real Reserve Bank of India ("RBI Kehta Hai") awareness SMS encouraging safe habits.'
  },
  {
    id: 'ch-9',
    title: 'Bank KYC Update ".apk" Attachment',
    channel: 'WhatsApp',
    sender: 'SBI_KYC_Support',
    message:
      'Dear customer your SBI YONO KYC expired. Download and install SBI_KYC_Update_2026.apk sent below and enter ATM PIN to prevent account block.',
    isScam: true,
    difficulty: 'Intermediate',
    points: 30,
    redFlags: [
      'Sends an `.apk` installation file over WhatsApp (malware!)',
      'Asks for ATM PIN outside an ATM',
      'Fake urgent account block threat'
    ],
    explanation:
      'SCAM! Never install `.apk` files from WhatsApp/SMS—they spy on your screen and forward every bank OTP straight to scammers.'
  },
  {
    id: 'ch-10',
    title: 'Expiring Credit Card Reward Points',
    channel: 'Phone Call',
    sender: 'Caller claiming to be HDFC Cards',
    message:
      '"Sir, your 9,800 reward points worth ₹4,900 expire tonight at 11:59 PM. Just tell me your card expiry, CVV on the back, and the 6-digit OTP coming right now so I can credit ₹4,900 to your bank."',
    isScam: true,
    difficulty: 'Beginner',
    points: 20,
    redFlags: [
      'Asks for 3-digit CVV and OTP over the phone',
      'Creates fake midnight expiry panic',
      'Real reward points are redeemed inside the bank’s official app'
    ],
    explanation:
      'SCAM! Never share CVV or OTP with any caller. That OTP will authorize a fraudulent purchase on your card.'
  }
];

export const VIDEO_TUTORIALS = [
  {
    id: 'vid-1',
    title: 'How UPI Actually Works (For Parents & Grandparents)',
    titleHi: 'UPI असल में कैसे काम करता है (माता-पिता और दादा-दादी के लिए)',
    duration: '3 min interactive walkthrough',
    level: 'Beginner',
    category: 'Payments & UPI',
    thumbnailColor: '#fae38c',
    summary:
      'Visual step-by-step demonstration showing the exact difference between Paying Money vs. Receiving Money on PhonePe/GPay.',
    summaryHi:
      'PhonePe या Google Pay पर पैसे भेजने और पैसे पाने के बीच का अंतर आसान उदाहरणों के साथ समझें।',
    steps: [
      {
        time: '0:00',
        heading: 'Receiving Money = Zero Action Needed',
        headingHi: 'पैसे पाने के लिए कुछ भी करने की ज़रूरत नहीं',
        narration:
          'When your grandson or a customer sends you money on UPI, you do NOT need to open a QR scanner, tap "Pay", or type your 4-digit PIN. The money just lands in your bank and you get an SMS.',
        narrationHi:
          'जब कोई आपको UPI से पैसे भेजता है, तो आपको न कोई QR कोड स्कैन करना है, न "Pay" दबाना है और न ही अपना UPI PIN डालना है। पैसे अपने-आप आपके बैंक खाते में आ जाते हैं और SMS मिल जाता है।',
        visualMock: {
          badge: 'SAFE RECEIVE',
          badgeHi: 'सुरक्षित प्राप्ति',
          title: '₹2,000 Received from Rohan',
          titleHi: 'रोहन से ₹2,000 प्राप्त हुए',
          subtitle: 'Credited automatically • No PIN required',
          subtitleHi: 'खाते में सीधे जमा • कोई PIN नहीं चाहिए',
          status: 'safe'
        }
      },
      {
        time: '1:05',
        heading: 'The Red Alert Screen: "Enter UPI PIN"',
        headingHi: 'सावधान! "Enter UPI PIN" स्क्रीन का मतलब पैसे जाना है',
        narration:
          'Any time your phone screen asks for your 4 or 6-digit UPI PIN, STOP and look at the top of the screen. If it says "Sending ₹..." or "Paying to...", money is LEAVING your account!',
        narrationHi:
          'जब भी फोन पर 4 या 6 अंकों का UPI PIN मांगा जाए, तो तुरंत रुकें और स्क्रीन के ऊपर पढ़ें। अगर वहां "Sending" या "Paying" लिखा है, तो पैसे आपके खाते से कट रहे हैं, आ नहीं रहे!',
        visualMock: {
          badge: 'DANGER CHECK',
          badgeHi: 'खतरे की जांच',
          title: 'Sending ₹5,000 to Unknown Merchant',
          titleHi: 'अनजान व्यक्ति को ₹5,000 भेजे जा रहे हैं',
          subtitle: 'Enter 6-digit UPI PIN • Money leaves YOUR bank',
          subtitleHi: 'PIN डालते ही आपके बैंक से पैसे कट जाएंगे',
          status: 'danger'
        }
      },
      {
        time: '2:15',
        heading: 'How to Press "Decline" on Collect Requests',
        headingHi: 'अनजान रिक्वेस्ट पर "Decline" (अस्वीकार) कैसे दबाएं',
        narration:
          'If a stranger sends a "Request Money" popup, simply tap DECLINE and then BLOCK. Practice tapping Decline once with a family member today!',
        narrationHi:
          'अगर कोई अनजान व्यक्ति "Request Money" भेजे, तो बिना सोचे "Decline" दबाएं और उस नंबर को ब्लॉक करें। आज परिवार के किसी सदस्य के साथ इसका अभ्यास जरूर करें।',
        visualMock: {
          badge: 'GOLDEN RULE',
          badgeHi: 'सुनहरा नियम',
          title: 'Tap DECLINE on Unknown Requests',
          titleHi: 'अनजान रिक्वेस्ट पर DECLINE दबाएं',
          subtitle: 'PIN = Pay Out, NEVER Pay In',
          subtitleHi: 'PIN सिर्फ पैसे देने के लिए है, लेने के लिए नहीं',
          status: 'tip'
        }
      }
    ]
  },
  {
    id: 'vid-2',
    title: 'Surviving a "Digital Arrest" Fake Police Call in 10 Seconds',
    titleHi: '"डिजिटल अरेस्ट" (नकली पुलिस कॉल) से 10 सेकंड में कैसे बचें',
    duration: '3 min interactive walkthrough',
    level: 'Beginner',
    category: 'Calls & Impersonation',
    thumbnailColor: '#f7d098',
    summary:
      'See exactly how fake CBI/TRAI callers stage a police video call—and the 3 calm steps to shut them down instantly.',
    summaryHi:
      'जानें कि नकली CBI/पुलिस वाले वीडियो कॉल पर कैसे डराते हैं और 3 आसान कदमों में उनसे कैसे बचें।',
    steps: [
      {
        time: '0:00',
        heading: 'How the Trap Starts: Automated Fear Call',
        headingHi: 'जाल की शुरुआत: डराने वाला रिकॉर्डेड कॉल',
        narration:
          'It begins with a recorded voice saying your mobile number will be blocked in 2 hours or a FedEx parcel has illegal items. Press 1 connects you to a fake officer.',
        narrationHi:
          'शुरुआत एक कंप्यूटर आवाज़ से होती है जो कहती है कि आपका सिम 2 घंटे में बंद होगा या आपके नाम का पार्सल पकड़ा गया है। 1 दबाते ही नकली अफसर बात करने लगता है।',
        visualMock: {
          badge: 'STAGE 1: FEAR',
          badgeHi: 'चरण 1: डर का माहौल',
          title: '"Press 1 — TRAI / Customs Alert"',
          titleHi: '"1 दबाएं — TRAI / कस्टम चेतावनी"',
          subtitle: 'Designed to make your heart race before you think',
          subtitleHi: 'ताकि आप घबरा जाएं और सोचने का समय न मिले',
          status: 'danger'
        }
      },
      {
        time: '1:10',
        heading: 'The Fake WhatsApp Video Uniform',
        headingHi: 'WhatsApp वीडियो पर नकली पुलिस वर्दी का नाटक',
        narration:
          'The scammer switches to WhatsApp or Skype video wearing a khaki uniform in front of a printed police logo. They forbid you from hanging up or calling your children.',
        narrationHi:
          'ठग WhatsApp या Skype वीडियो कॉल पर पुलिस की वर्दी पहनकर बैठता है और कहता है कि फोन मत काटना और न ही अपने बच्चों को बताना। यही सबसे बड़ा झूठ है!',
        visualMock: {
          badge: 'STAGE 2: ISOLATION',
          badgeHi: 'चरण 2: अकेला करना',
          title: '"Do NOT hang up or tell your family!"',
          titleHi: '"फोन मत काटना और परिवार को मत बताना!"',
          subtitle: 'Real police NEVER arrest or investigate on WhatsApp video',
          subtitleHi: 'असली पुलिस कभी WhatsApp वीडियो पर जांच या अरेस्ट नहीं करती',
          status: 'danger'
        }
      },
      {
        time: '2:20',
        heading: 'Your 10-Second Defense: Hang Up & Verify',
        headingHi: 'आपकी 10-सेकंड की सुरक्षा: फोन काटें और परिवार से बात करें',
        narration:
          'Remember: Indian law has ZERO Digital Arrest. Tap the red Hang Up button, block the number, and immediately call your child or 1930.',
        narrationHi:
          'याद रखें: भारतीय कानून में "डिजिटल अरेस्ट" नाम की कोई चीज़ नहीं होती। तुरंत लाल बटन दबाकर कॉल काटें और अपने बच्चों या 1930 पर फोन करें।',
        visualMock: {
          badge: 'YOUR SHIELD',
          badgeHi: 'आपका सुरक्षा कवच',
          title: 'Hang Up -> Call Family -> Report 1930',
          titleHi: 'कॉल काटें -> परिवार को बताएं -> 1930 पर शिकायत करें',
          subtitle: 'Secrecy is the scammer’s only weapon',
          subtitleHi: 'बात छुपाना ही ठगों का सबसे बड़ा हथियार है',
          status: 'safe'
        }
      }
    ]
  },
  {
    id: 'vid-3',
    title: 'Spotting Fake Bank KYC & Electricity SMS Links',
    titleHi: 'नकली बैंक KYC और बिजली बिल कटने के SMS कैसे पहचानें',
    duration: '2.5 min interactive walkthrough',
    level: 'Beginner',
    category: 'Banking & KYC',
    thumbnailColor: '#d5d4f7',
    summary:
      'Learn the 3-second "Sender & Link Inspection" trick that exposes 95% of phishing SMS and WhatsApp messages.',
    summaryHi:
      'सिर्फ 3 सेकंड में मैसेज भेजने वाले और लिंक को जांचकर नकली बैंक या बिजली SMS पकड़ना सीखें।',
    steps: [
      {
        time: '0:00',
        heading: 'Check Who Sent the SMS',
        headingHi: 'सबसे पहले देखें कि SMS किस नंबर से आया है',
        narration:
          'Real Indian banks use short 6-letter codes like VM-HDFCBK or AD-SBIINB. If an account-freeze warning comes from a normal +91 10-digit mobile number, it is fake!',
        narrationHi:
          'असली बैंक हमेशा VM-HDFCBK या AD-SBIINB जैसे छोटे नाम से SMS भेजते हैं। अगर खाता बंद होने की धमकी किसी +91 वाले 10 अंकों के मोबाइल नंबर से आए, तो वह 100% नकली है!',
        visualMock: {
          badge: 'CLUE #1: SENDER',
          badgeHi: 'सुराग #1: भेजने वाला',
          title: '+91 74182 99012 vs. VM-SBIINB',
          titleHi: '+91 74182 99012 बनाम VM-SBIINB',
          subtitle: 'Personal mobile number = Instant Red Flag',
          subtitleHi: 'निजी मोबाइल नंबर से बैंक चेतावनी = पक्का धोखा',
          status: 'danger'
        }
      },
      {
        time: '1:00',
        heading: 'Spot Strange Links & .APK Files',
        headingHi: 'अजीब लिंक और .APK फाइलों से सावधान रहें',
        narration:
          'Never tap shortened links (`bit.ly`) or files ending in `.apk`. An `.apk` file installs a spy app that steals all your OTPs quietly.',
        narrationHi:
          'WhatsApp या SMS में आए छोटे लिंक या `.apk` फाइल पर कभी क्लिक न करें। `.apk` फाइल आपके फोन में जासूसी ऐप डाल देती है जो चुपके से सारे OTP चुरा लेती है।',
        visualMock: {
          badge: 'CLUE #2: LINK',
          badgeHi: 'सुराग #2: नकली फाइल',
          title: 'sbi-kyc-update88.apk',
          titleHi: 'sbi-kyc-update88.apk',
          subtitle: 'Never install apps from WhatsApp or SMS',
          subtitleHi: 'WhatsApp या SMS से कभी कोई ऐप इंस्टॉल न करें',
          status: 'danger'
        }
      },
      {
        time: '1:50',
        heading: 'The Safe Habit: Open Official App Directly',
        headingHi: 'सुरक्षित आदत: सीधे असली बैंक ऐप या ब्रांच जाएं',
        narration:
          'If you ever feel worried about your KYC or power bill, close the SMS and open your bank’s official app from your phone home screen—or visit the branch.',
        narrationHi:
          'अगर KYC या बिजली बिल को लेकर चिंता हो, तो SMS बंद करें और सीधे अपने फोन में मौजूद असली बैंक ऐप खोलें या बैंक ब्रांच जाकर पता करें।',
        visualMock: {
          badge: 'SAFE HABIT',
          badgeHi: 'सही आदत',
          title: 'Delete SMS -> Open Official Bank App',
          titleHi: 'SMS डिलीट करें -> असली बैंक ऐप खोलें',
          subtitle: 'Zero panic, zero link clicking',
          subtitleHi: 'न घबराएं, न किसी अनजान लिंक पर क्लिक करें',
          status: 'safe'
        }
      }
    ]
  },
  {
    id: 'vid-4',
    title: 'Locking Your Aadhaar Biometrics & WhatsApp Privacy in 2 Minutes',
    titleHi: '2 मिनट में अपना आधार बायोमेट्रिक और WhatsApp सुरक्षित करें',
    duration: '3 min practical setup',
    level: 'Practical Setup',
    category: 'Banking & KYC',
    thumbnailColor: '#fae38c',
    summary:
      'A guided setup checklist younger family members can do alongside grandparents right now to block AePS cloning & scam groups.',
    summaryHi:
      'दादा-दादी के फोन में तुरंत ये 3 सेटिंग्स चालू करें ताकि अंगूठे की क्लोनिंग और अनजान कॉल्स से सुरक्षा मिले।',
    steps: [
      {
        time: '0:00',
        heading: 'Step 1: Lock Aadhaar Biometrics via mAadhaar',
        headingHi: 'कदम 1: mAadhaar ऐप से आधार बायोमेट्रिक लॉक करें',
        narration:
          'Open the official mAadhaar app, log in with Aadhaar + OTP, tap "Biometrics Lock" and turn it ON. This blocks unauthorized thumbprint cash withdrawals.',
        narrationHi:
          'सरकारी mAadhaar ऐप खोलें, आधार और OTP से लॉगिन करें और "Biometrics Lock" चालू कर दें। इससे कोई आपके नकली अंगूठे का निशान बनाकर पैसे नहीं निकाल पाएगा।',
        visualMock: {
          badge: 'mAADHAAR SHIELD',
          badgeHi: 'mAadhaar सुरक्षा',
          title: 'Biometric Status: LOCKED',
          titleHi: 'बायोमेट्रिक स्थिति: लॉक (सुरक्षित)',
          subtitle: 'Unlock for 10 mins only when needed',
          subtitleHi: 'ज़रूरत पड़ने पर केवल 10 मिनट के लिए अनलॉक करें',
          status: 'safe'
        }
      },
      {
        time: '1:20',
        heading: 'Step 2: Silence Unknown WhatsApp Callers',
        headingHi: 'कदम 2: WhatsApp पर अनजान कॉल साइलेंट करें',
        narration:
          'In WhatsApp -> Settings -> Privacy -> Calls, turn ON "Silence unknown callers". International scam calls will no longer ring and frighten elders.',
        narrationHi:
          'WhatsApp में Settings -> Privacy -> Calls में जाकर "Silence unknown callers" चालू कर दें। अब विदेशी या अनजान ठगों की घंटी बजकर आपको परेशान नहीं करेगी।',
        visualMock: {
          badge: 'WHATSAPP PRIVACY',
          badgeHi: 'WhatsApp गोपनीयता',
          title: 'Silence Unknown Callers: ON',
          titleHi: 'अनजान कॉल साइलेंट: चालू',
          subtitle: 'Missed calls still show safely in log',
          subtitleHi: 'ज़रूरी मिस्ड कॉल फिर भी लिस्ट में दिखती रहेगी',
          status: 'safe'
        }
      },
      {
        time: '2:15',
        heading: 'Step 3: Block Random Group Adds',
        headingHi: 'कदम 3: अनजान WhatsApp ग्रुप में जुड़ना बंद करें',
        narration:
          'In WhatsApp -> Settings -> Privacy -> Groups, switch from "Everyone" to "My Contacts". Fake IPO & stock tip groups can no longer auto-add you.',
        narrationHi:
          'WhatsApp की Settings -> Privacy -> Groups में जाकर "Everyone" से बदलकर "My Contacts" चुनें। अब कोई भी नकली शेयर मार्केट या लॉटरी ग्रुप आपको जोड़ नहीं पाएगा।',
        visualMock: {
          badge: 'GROUP LOCK',
          badgeHi: 'ग्रुप सुरक्षा',
          title: 'Who can add me to groups: My Contacts',
          titleHi: 'मुझे ग्रुप में कौन जोड़ सकता है: My Contacts',
          subtitle: 'Stops fake stock & crypto traps',
          subtitleHi: 'नकली निवेश और स्टॉक ग्रुप से पक्की सुरक्षा',
          status: 'tip'
        }
      }
    ]
  }
];

export const SAFETY_GUIDES = [
  {
    id: 'guide-1',
    title: 'Fridge-Door Emergency Card (1930 & 5 Golden Rules)',
    format: 'Printable Poster',
    audience: 'Grandparents & Parents',
    pages: '1-Page Quick Sheet',
    accent: '#fae38c',
    description:
      'Big-font emergency reference card designed to stick on the fridge or next to the landline with India’s 1930 helpline and the 5 unbreakable safety rules.',
    sections: [
      {
        heading: 'EMERGENCY HELPLINES (SAVE IN CONTACTS)',
        items: [
          'National Cyber Crime Helpline: 1930 (Call within 1 hour of fraud!)',
          'Online Cyber Crime Portal: cybercrime.gov.in',
          'Report Scam Calls/SMS (Chakshu): sancharsaathi.gov.in',
          'Our Family Code Word: _______________________ (Write by hand)'
        ]
      },
      {
        heading: '5 UNBREAKABLE GOLDEN RULES',
        items: [
          '1. NO PIN, NO SCAN TO RECEIVE MONEY: You never enter a UPI PIN or scan a QR code when money is coming IN.',
          '2. NO "DIGITAL ARREST" EXISTS: Police/CBI never investigate on WhatsApp video or ask for verification money.',
          '3. NEVER INSTALL ANYDESK / TEAMVIEWER / .APK FILES for any caller or customer care agent.',
          '4. ALWAYS CALL THE OLD NUMBER FIRST if a child or relative texts from a new number asking for urgent cash.',
          '5. NEVER RUSH: Scammers always create panic ("account blocked in 2 hours!"). Pause, breathe, and ask family first.'
        ]
      }
    ]
  },
  {
    id: 'guide-2',
    title: 'UPI & Banking Safety Guide for Senior Citizens',
    format: 'Step-by-Step Checklist',
    audience: 'Elders & Retirees',
    pages: '2-Page Checklist',
    accent: '#d5d4f7',
    description:
      'Clear checklist covering UPI daily limits, reading OTP messages carefully, Jeevan Pramaan safety, and locking Aadhaar biometrics.',
    sections: [
      {
        heading: 'SAFE BANKING CHECKLIST',
        items: [
          'Set a comfortable daily UPI transfer limit (e.g. ₹10,000–₹20,000) inside your bank app.',
          'Save your exact bank branch manager’s & official 1800 toll-free numbers in your phonebook.',
          'Read the FULL OTP SMS—check the amount and merchant name before using any code.',
          'Complete Life Certificate (Jeevan Pramaan) only via jeevanpramaan.gov.in, UMANG, or your bank branch—never via phone OTP.',
          'Lock Aadhaar Biometrics in the official mAadhaar app to block AePS thumbprint fraud.'
        ]
      }
    ]
  },
  {
    id: 'guide-3',
    title: 'Young Mentor’s 15-Minute Family Teaching Script',
    format: 'Conversation Guide',
    audience: 'Children & Grandchildren',
    pages: 'Teaching Playbook',
    accent: '#f7d098',
    description:
      'How to teach parents and grandparents without lecturing or making them feel embarrassed—with gentle analogies and a 15-minute phone tune-up.',
    sections: [
      {
        heading: 'HOW TO TEACH WITHOUT OVERWHELMING',
        items: [
          'Start with empathy: "Scammers fool even doctors, engineers, and bankers today—it’s a team effort to protect our family."',
          'Use real-world analogies: UPI PIN = opening your physical wallet; AnyDesk = handing your unlocked phone across the table.',
          'Do the 5-minute phone setup together: Silence unknown WhatsApp callers, restrict group adds, increase font size, save 1930.',
          'Practice once: Send them a ₹1 test request and let them practice tapping DECLINE.'
        ]
      }
    ]
  },
  {
    id: 'guide-4',
    title: 'First 60 Minutes Action Plan (If You Get Scammed)',
    format: 'Crisis Checklist',
    audience: 'Whole Family',
    pages: '1-Page Action Plan',
    accent: '#fae38c',
    description:
      'What to do immediately in the "Golden Hour" after clicking a bad link, sharing an OTP, or sending money to a fraudster.',
    sections: [
      {
        heading: 'GOLDEN HOUR STEPS (DO IN ORDER)',
        items: [
          'MINUTE 1–5: Call 1930 immediately! Keep the transaction UTR/Ref number, bank account, and scammer UPI ID/phone ready.',
          'MINUTE 5–10: Call your bank’s official 1800 helpline to freeze Debit/Credit cards, NetBanking, and UPI.',
          'MINUTE 10–20: Uninstall any `.apk` or AnyDesk/TeamViewer app and turn off Wi-Fi/Data if remote access happened.',
          'MINUTE 20–45: Submit the detailed complaint at cybercrime.gov.in and download the acknowledgement PDF.',
          'MINUTE 45–60: Take screenshots of WhatsApp chats, call logs, and payment receipts before blocking.'
        ]
      }
    ]
  }
];
