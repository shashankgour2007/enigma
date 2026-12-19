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
    duration: '3 min interactive walkthrough',
    level: 'Beginner',
    category: 'Payments & UPI',
    thumbnailColor: '#fae38c',
    summary:
      'Visual step-by-step demonstration showing the exact difference between Paying Money vs. Receiving Money on PhonePe/GPay.',
    steps: [
      {
        time: '0:00',
        heading: 'Receiving Money = Zero Action Needed',
        narration:
          'When your grandson or a customer sends you money on UPI, you do NOT need to open a QR scanner, tap "Pay", or type your 4-digit PIN. The money just lands in your bank and you get an SMS.',
        visualMock: {
          badge: 'SAFE RECEIVE',
          title: '₹2,000 Received from Rohan',
          subtitle: 'Credited automatically • No PIN required',
          status: 'safe'
        }
      },
      {
        time: '1:05',
        heading: 'The Red Alert Screen: "Enter UPI PIN"',
        narration:
          'Any time your phone screen asks for your 4 or 6-digit UPI PIN, STOP and look at the top of the screen. If it says "Sending ₹..." or "Paying to...", money is LEAVING your account!',
        visualMock: {
          badge: 'DANGER CHECK',
          title: 'Sending ₹5,000 to Unknown Merchant',
          subtitle: 'Enter 6-digit UPI PIN • Money leaves YOUR bank',
          status: 'danger'
        }
      },
      {
        time: '2:15',
        heading: 'How to Press "Decline" on Collect Requests',
        narration:
          'If a stranger sends a "Request Money" popup, simply tap DECLINE and then BLOCK. Practice tapping Decline once with a family member today!',
        visualMock: {
          badge: 'GOLDEN RULE',
          title: 'Tap DECLINE on Unknown Requests',
          subtitle: 'PIN = Pay Out, NEVER Pay In',
          status: 'tip'
        }
      }
    ]
  },
  {
    id: 'vid-2',
    title: 'Surviving a "Digital Arrest" Fake Police Call in 10 Seconds',
    duration: '3 min interactive walkthrough',
    level: 'Beginner',
    category: 'Calls & Impersonation',
    thumbnailColor: '#f7d098',
    summary:
      'See exactly how fake CBI/TRAI callers stage a police video call—and the 3 calm steps to shut them down instantly.',
    steps: [
      {
        time: '0:00',
        heading: 'How the Trap Starts: Automated Fear Call',
        narration:
          'It begins with a recorded voice saying your mobile number will be blocked in 2 hours or a FedEx parcel has illegal items. Press 1 connects you to a fake officer.',
        visualMock: {
          badge: 'STAGE 1: FEAR',
          title: '"Press 1 — TRAI / Customs Alert"',
          subtitle: 'Designed to make your heart race before you think',
          status: 'danger'
        }
      },
      {
        time: '1:10',
        heading: 'The Fake WhatsApp Video Uniform',
        narration:
          'The scammer switches to WhatsApp or Skype video wearing a khaki uniform in front of a printed police logo. They forbid you from hanging up or calling your children.',
        visualMock: {
          badge: 'STAGE 2: ISOLATION',
          title: '"Do NOT hang up or tell your family!"',
          subtitle: 'Real police NEVER arrest or investigate on WhatsApp video',
          status: 'danger'
        }
      },
      {
        time: '2:20',
        heading: 'Your 10-Second Defense: Hang Up & Verify',
        narration:
          'Remember: Indian law has ZERO Digital Arrest. Tap the red Hang Up button, block the number, and immediately call your child or 1930.',
        visualMock: {
          badge: 'YOUR SHIELD',
          title: 'Hang Up -> Call Family -> Report 1930',
          subtitle: 'Secrecy is the scammer’s only weapon',
          status: 'safe'
        }
      }
    ]
  },
  {
    id: 'vid-3',
    title: 'Spotting Fake Bank KYC & Electricity SMS Links',
    duration: '2.5 min interactive walkthrough',
    level: 'Beginner',
    category: 'Banking & KYC',
    thumbnailColor: '#d5d4f7',
    summary:
      'Learn the 3-second "Sender & Link Inspection" trick that exposes 95% of phishing SMS and WhatsApp messages.',
    steps: [
      {
        time: '0:00',
        heading: 'Check Who Sent the SMS',
        narration:
          'Real Indian banks use short 6-letter codes like VM-HDFCBK or AD-SBIINB. If an account-freeze warning comes from a normal +91 10-digit mobile number, it is fake!',
        visualMock: {
          badge: 'CLUE #1: SENDER',
          title: '+91 74182 99012 vs. VM-SBIINB',
          subtitle: 'Personal mobile number = Instant Red Flag',
          status: 'danger'
        }
      },
      {
        time: '1:00',
        heading: 'Spot Strange Links & .APK Files',
        narration:
          'Never tap shortened links (`bit.ly`) or files ending in `.apk`. An `.apk` file installs a spy app that steals all your OTPs quietly.',
        visualMock: {
          badge: 'CLUE #2: LINK',
          title: 'sbi-kyc-update88.apk',
          subtitle: 'Never install apps from WhatsApp or SMS',
          status: 'danger'
        }
      },
      {
        time: '1:50',
        heading: 'The Safe Habit: Open Official App Directly',
        narration:
          'If you ever feel worried about your KYC or power bill, close the SMS and open your bank’s official app from your phone home screen—or visit the branch.',
        visualMock: {
          badge: 'SAFE HABIT',
          title: 'Delete SMS -> Open Official Bank App',
          subtitle: 'Zero panic, zero link clicking',
          status: 'safe'
        }
      }
    ]
  },
  {
    id: 'vid-4',
    title: 'Locking Your Aadhaar Biometrics & WhatsApp Privacy in 2 Minutes',
    duration: '3 min practical setup',
    level: 'Practical Setup',
    category: 'Banking & KYC',
    thumbnailColor: '#fae38c',
    summary:
      'A guided setup checklist younger family members can do alongside grandparents right now to block AePS cloning & scam groups.',
    steps: [
      {
        time: '0:00',
        heading: 'Step 1: Lock Aadhaar Biometrics via mAadhaar',
        narration:
          'Open the official mAadhaar app, log in with Aadhaar + OTP, tap "Biometrics Lock" and turn it ON. This blocks unauthorized thumbprint cash withdrawals.',
        visualMock: {
          badge: 'mAADHAAR SHIELD',
          title: 'Biometric Status: LOCKED',
          subtitle: 'Unlock for 10 mins only when needed',
          status: 'safe'
        }
      },
      {
        time: '1:20',
        heading: 'Step 2: Silence Unknown WhatsApp Callers',
        narration:
          'In WhatsApp -> Settings -> Privacy -> Calls, turn ON "Silence unknown callers". International scam calls will no longer ring and frighten elders.',
        visualMock: {
          badge: 'WHATSAPP PRIVACY',
          title: 'Silence Unknown Callers: ON',
          subtitle: 'Missed calls still show safely in log',
          status: 'safe'
        }
      },
      {
        time: '2:15',
        heading: 'Step 3: Block Random Group Adds',
        narration:
          'In WhatsApp -> Settings -> Privacy -> Groups, switch from "Everyone" to "My Contacts". Fake IPO & stock tip groups can no longer auto-add you.',
        visualMock: {
          badge: 'GROUP LOCK',
          title: 'Who can add me to groups: My Contacts',
          subtitle: 'Stops fake stock & crypto traps',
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
