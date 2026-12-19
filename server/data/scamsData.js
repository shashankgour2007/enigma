export const SCAMS = [
  {
    id: 1,
    slug: 'upi-collect-qr-scam',
    name: 'UPI Collect Request & QR Code Scam',
    shortTag: 'Scan to Receive Trap',
    category: 'Payments & UPI',
    severity: 'Critical',
    icon: 'QrCode',
    accent: '#fae38c',
    wikipediaTopic: 'Unified_Payments_Interface',
    simpleExplanation:
      'In UPI apps (GPay, PhonePe, Paytm), you NEVER need to enter your UPI PIN or scan a QR code to RECEIVE money. Your PIN is only like an ATM password—it is only used when money LEAVES your account.',
    teachTogetherTip:
      'Compare a UPI PIN to handing cash out of your wallet: you open your wallet only to pay someone, never when someone is paying you. Have your parent repeat: "PIN means Pay Out, never Pay In."',
    howScammersApproach: [
      'Pretends to buy furniture, an old phone, or rent a flat from you online.',
      'Offers to pay an advance immediately via UPI without even seeing the item.',
      'Sends a QR code or a "Collect Money" request on WhatsApp/UPI app.',
      'Tells you: "Scan this QR and enter your PIN to accept ₹5,000 into your bank."'
    ],
    warningSigns: [
      'Anyone asking you to scan a QR code to RECEIVE money.',
      'A notification saying "Pay ₹5,000" or asking for your 4/6-digit UPI PIN.',
      'Buyer rushing you with "I am at the ATM / Army camp, accept fast."',
      'Fake payment screenshot sent on WhatsApp before your bank SMS arrives.'
    ],
    realisticExample: {
      format: 'WhatsApp',
      title: 'The "Second-Hand Sofa Buyer" Trap',
      sender: '+91 98XXX XXXXX (Unknown Buyer)',
      transcript:
        '"Uncle ji, I am sending ₹8,000 token for your sofa. Open PhonePe, scan this QR code and put your PIN so the payment gets deposited into your account."',
      breakdown:
        'Scanning that QR and entering the PIN actually DEBITS ₹8,000 from Uncle ji’s account straight to the scammer!'
    },
    whatToDo: [
      'Decline the Collect Request immediately and block the caller on WhatsApp.',
      'Never enter your UPI PIN unless you are buying something.',
      'If money was deducted, call 1930 (National Cyber Crime Helpline) within the golden hour.',
      'Report the UPI ID on cybercrime.gov.in and notify your bank branch to freeze unauthorized transfers.'
    ],
    preventionRule: 'No PIN, No Scan to Receive Money!'
  },
  {
    id: 2,
    slug: 'digital-arrest-scam',
    name: 'Digital Arrest & Fake Police / CBI Video Call',
    shortTag: 'Fake Uniform Intimidation',
    category: 'Calls & Impersonation',
    severity: 'Critical',
    icon: 'ShieldAlert',
    accent: '#f7d098',
    wikipediaTopic: 'Technical_support_scam',
    simpleExplanation:
      'There is NO such thing as "Digital Arrest" in Indian law. Real Indian police, CBI, ED, or judges NEVER interrogate or arrest anyone over Skype or WhatsApp video calls, and they NEVER ask you to transfer money to "verify" your innocence.',
    teachTogetherTip:
      'Tell grandparents firmly: "If someone in a police uniform calls on WhatsApp video and tells you not to hang up or tell your children, that is the #1 proof it is a scam. Hang up and call me right away."',
    howScammersApproach: [
      'Automated IVR call says your mobile number or Aadhaar will be blocked in 2 hours (pretending to be TRAI or Mumbai Police).',
      'Transfers the call to a fake "IPS officer" on WhatsApp/Skype video wearing a uniform with a fake police station backdrop.',
      'Claims your Aadhaar is linked to drugs, money laundering, or a seized FedEx parcel.',
      'Orders you to stay on video call ("digital arrest"), not tell family, and transfer savings to an "RBI verification account."'
    ],
    warningSigns: [
      'Police or CBI conducting a video-call investigation from WhatsApp/Skype.',
      'Threatening you NOT to hang up or speak to your children/spouse.',
      'Demanding money transfer to "prove innocence" or "clear RBI audit" (refundable later).',
      'Fake arrest warrant PDFs sent on WhatsApp with spelling mistakes.'
    ],
    realisticExample: {
      format: 'Phone Call',
      title: 'Fake TRAI + Mumbai Crime Branch Call',
      sender: 'Video Call: "Inspector Vikram Rathore"',
      transcript:
        '"Your Aadhaar was used to open a bank account in Mumbai for ₹2 crore fraud. You are under Digital Arrest. Do not cut this video call or inform anyone, and transfer ₹3,50,000 to RBI Safe Account for verification."',
      breakdown:
        'Indian agencies never conduct "digital arrests" or demand verification deposits. The fear and secrecy are designed to stop elders from calling their family for a reality check.'
    },
    whatToDo: [
      'Disconnect the call immediately—no real officer can arrest you over a phone screen.',
      'Call your children or a trusted family member right away.',
      'Report the caller number on Sanchar Saathi Chakshu (sancharsaathi.gov.in).',
      'If any money was sent, dial 1930 immediately and file a complaint at cybercrime.gov.in.'
    ],
    preventionRule: 'Real police come in person—never on WhatsApp video for money!'
  },
  {
    id: 3,
    slug: 'bank-kyc-pan-scam',
    name: 'Bank KYC Update & PAN Suspension SMS Scam',
    shortTag: 'Fake Account Freeze Link',
    category: 'Banking & KYC',
    severity: 'Critical',
    icon: 'Landmark',
    accent: '#d5d4f7',
    wikipediaTopic: 'Phishing',
    simpleExplanation:
      'Banks never ask you to update KYC or PAN by clicking an SMS link or downloading an app from WhatsApp. Scammers send panic messages saying your bank account will be closed today so you rush and type your passwords on a fake website.',
    teachTogetherTip:
      'Show your parents how to look at the web address (URL). Real SBI is onlinesbi.sbi, not "sbi-kyc-update-19.apk" or "bit.ly/...". Better yet, bookmark their real bank app on their home screen.',
    howScammersApproach: [
      'Sends bulk SMS saying "Dear Customer, your SBI/HDFC YONO account will be blocked today. Update PAN/KYC immediately."',
      'Includes a short link (bit.ly / tinyurl) or fake domain looking close to your bank name.',
      'Opens a clone login page asking for Customer ID, ATM PIN, DOB, and OTP.',
      'Or downloads a malicious `.apk` file that reads all SMS OTPs on Android phones.'
    ],
    warningSigns: [
      'Sent from a personal 10-digit mobile number (+91...) instead of official bank sender ID.',
      'Extreme urgency: "Account blocked in 2 hours / tonight."',
      'Link ends in `.apk`, `.xyz`, `.top`, or random numbers.',
      'Asks for ATM PIN, CVV, or NetBanking password to "verify KYC."'
    ],
    realisticExample: {
      format: 'SMS',
      title: 'Fake Bank PAN Freeze Alert',
      sender: '+91 74182 XXXXX',
      transcript:
        '"Dear SBI user your YONO account has been suspended today due to PAN not updated. Click http://sbi-kyc-verify88.in immediately to avoid freeze."',
      breakdown:
        'Notice the personal mobile number and fake domain (`sbi-kyc-verify88.in`). Real banks never send third-party links for PAN/KYC.'
    },
    whatToDo: [
      'Do NOT click the link. Delete the SMS and block the number.',
      'Open your official bank app directly or walk into your local bank branch to check KYC status.',
      'If you clicked and entered details, call your bank’s official toll-free number immediately to block cards & NetBanking.',
      'Call 1930 if any money moved out.'
    ],
    preventionRule: 'Never click bank links in SMS—always visit the branch or official app!'
  },
  {
    id: 4,
    slug: 'electricity-bill-disconnection',
    name: 'Electricity / Gas Bill Disconnection Threat',
    shortTag: '9:30 PM Power Cut Threat',
    category: 'Calls & Impersonation',
    severity: 'High',
    icon: 'Zap',
    accent: '#fae38c',
    wikipediaTopic: 'Social_engineering_(security)',
    simpleExplanation:
      'Scammers text seniors warning that their electricity or piped gas will be cut off at 9:30 PM tonight because last month’s bill wasn’t updated—and give a personal mobile number to call "the electricity officer."',
    teachTogetherTip:
      'Remind elders: electricity boards (BESCOM, MSEDCL, Tata Power, BSES, etc.) send printed notices or official emails—they NEVER cut power at 9:30 PM over a random WhatsApp call.',
    howScammersApproach: [
      'Sends SMS/WhatsApp: "Your electricity power will be disconnected tonight at 9.30 PM because previous month bill was not updated."',
      'Asks you to immediately call a mobile number listed in the message.',
      'When you call, the fake officer asks you to install a screen-sharing app or pay ₹10–₹50 to "update the system."',
      'While you pay ₹10 on screen share, they steal your card/UPI PIN and empty the account.'
    ],
    warningSigns: [
      'Message claims power will be cut specifically "tonight at 9:30 PM" or within hours.',
      'Asks you to call a 10-digit personal mobile number for the electricity board.',
      'Doesn’t even mention your consumer number, meter number, or full name.',
      'Asks to install AnyDesk / TeamViewer or pay a small ₹10 verification fee.'
    ],
    realisticExample: {
      format: 'SMS',
      title: 'Night-Time Power Cut Threat',
      sender: '+91 89274 XXXXX',
      transcript:
        '"Dear consumer your electricity power will disconnect tonight at 9.30 pm from electricity office because your previous month bill not update. Please immediately contact with our electricity officer 89274XXXXX."',
      breakdown:
        'Broken English, no Consumer ID, and a personal 10-digit mobile number are classic hallmarks of the Jamtara-style utility scam.'
    },
    whatToDo: [
      'Check your real electricity status using your official provider’s app (or ask a family member to check).',
      'Never call personal phone numbers listed inside warning SMS messages.',
      'Report the scam number on Chakshu (`sancharsaathi.gov.in`).'
    ],
    preventionRule: 'No real electricity officer asks you to call a personal mobile number at night!'
  },
  {
    id: 5,
    slug: 'screen-sharing-app-trap',
    name: 'Screen-Sharing App Trap (AnyDesk / TeamViewer)',
    shortTag: 'Remote Phone Takeover',
    category: 'Messaging & Links',
    severity: 'Critical',
    icon: 'Smartphone',
    accent: '#f7d098',
    wikipediaTopic: 'Remote_desktop_software',
    simpleExplanation:
      'Apps like AnyDesk, TeamViewer, or QuickSupport allow a stranger to see EVERYTHING on your phone screen—even your passwords and bank OTPs—just like handing your unlocked phone across the room.',
    teachTogetherTip:
      'Check your parents’ phones right now and make sure no unknown remote-support apps are installed. Explain that sharing a 9-digit screen code is like giving someone the master key to their house.',
    howScammersApproach: [
      'Poses as bank customer care, courier support, or telecom helpline.',
      'Says "To fix your refund / KYC / SIM error, download QuickSupport / AnyDesk from Play Store."',
      'Asks you to read out the 9-digit code shown on your screen.',
      'Watches your screen as you open your banking app or reads incoming OTP notifications silently.'
    ],
    warningSigns: [
      'Any "customer care" agent asking you to install AnyDesk, TeamViewer, RustDesk, or AirDroid.',
      'Asking you to read out a 9-digit connection code and click "Allow / Accept."',
      'Asking you to make a ₹1 or ₹10 test transaction while they watch.'
    ],
    realisticExample: {
      format: 'Phone Call',
      title: 'Fake Refund Helpline Remote Control',
      sender: 'Fake Telecom Support',
      transcript:
        '"Sir, your ₹499 double recharge refund is stuck. Just install AnyDesk from Play Store and tell me the 9-digit number so our server can push the refund."',
      breakdown:
        'Refunds are automatic to the source account. Once AnyDesk connects, the scammer sees every OTP and steals funds.'
    },
    whatToDo: [
      'Uninstall AnyDesk / TeamViewer / unknown support apps immediately.',
      'Turn off Mobile Data / Wi-Fi right away if someone currently has remote access.',
      'Change your NetBanking & UPI PINs from a different clean device.',
      'Call 1930 and alert your bank.'
    ],
    preventionRule: 'Never install screen-sharing apps for any caller—ever!'
  },
  {
    id: 6,
    slug: 'whatsapp-hi-mom-emergency',
    name: 'WhatsApp "Hi Mom / Dad" Family Emergency Scam',
    shortTag: 'Fake Child in Trouble',
    category: 'Messaging & Links',
    severity: 'High',
    icon: 'MessageCircleWarning',
    accent: '#d5d4f7',
    wikipediaTopic: 'Impersonation',
    simpleExplanation:
      'Scammers message parents from a new unknown number pretending to be their son or daughter whose phone broke—and then urgently ask for ₹25,000–₹80,000 for a hospital bill, lost wallet, or college fee.',
    teachTogetherTip:
      'Set a secret "Family Safe Word" (like your pet’s first name or a favorite dish). If a child ever texts from a new number asking for money, parents must ask for the safe word or call the OLD saved number first!',
    howScammersApproach: [
      'Texts on WhatsApp from a new number: "Hi Maa / Papa, my phone fell in water, this is my friend’s / temporary number."',
      'Builds trust over 2–3 affectionate messages and asks you not to call because the mic isn’t working.',
      'Suddenly says they need urgent UPI transfer for a bill, stranded cab, or friend’s hospital emergency.',
      'Gives a random UPI ID ("my friend’s account") so the name mismatch looks normal.'
    ],
    warningSigns: [
      'Unknown number claiming to be your son, daughter, or relative.',
      'Excuses for why they cannot pick up a voice/video call ("mic broken", "in a meeting").',
      'Asking to send money to a stranger’s UPI ID urgently.'
    ],
    realisticExample: {
      format: 'WhatsApp',
      title: 'The "Broken Phone" Urgent Transfer',
      sender: '+91 91234 XXXXX (Saved as unknown)',
      transcript:
        '"Papa, my phone dropped and screen broke so texting from friend’s number. My UPI isn’t working and I have to pay ₹32,000 hostel fee before 4 PM. Please send to my friend Rohan’s UPI right now, I’ll call tonight."',
      breakdown:
        'A 10-second call to your child’s real saved number immediately exposes this lie.'
    },
    whatToDo: [
      'ALWAYS call your child’s original saved phone number before sending even ₹1.',
      'Ask a personal family question only your child would know.',
      'Block and report the fake WhatsApp number.'
    ],
    preventionRule: 'Always call the OLD saved number before trusting a "new number" emergency!'
  },
  {
    id: 7,
    slug: 'fake-courier-customs-parcel',
    name: 'Fake Courier / Customs Parcel Scam (FedEx / India Post)',
    shortTag: 'Illegal Parcel in Your Name',
    category: 'Calls & Impersonation',
    severity: 'High',
    icon: 'PackageX',
    accent: '#fae38c',
    wikipediaTopic: 'Advance-fee_scam',
    simpleExplanation:
      'An automated call claims a parcel sent in your name to Thailand/Iran/Taiwan was caught by Customs containing illegal items (passports, drugs, laptops)—even though you never sent any parcel.',
    teachTogetherTip:
      'Tell parents: "If you didn’t book a FedEx/DHL parcel, nobody can arrest you for it. Hang up immediately—you can verify genuine India Post tracking only on indiapost.gov.in."',
    howScammersApproach: [
      'Pre-recorded voice: "Press 1 to speak to FedEx / DHL / India Post executive about your returned parcel."',
      'Gives a fake tracking number and claims your Aadhaar was linked to illegal drugs inside the parcel.',
      'Offers to "connect you to Customs / Narcotics Police" to clear your name.',
      'Demands heavy "clearance fee" or "security deposit" to avoid arrest.'
    ],
    warningSigns: [
      'Automated "Press 1" call from FedEx/DHL/India Post.',
      'Claims a parcel you never booked contains MDMA drugs, fake passports, or SIM cards.',
      'Pressures you to pay customs duty via UPI or bank transfer.'
    ],
    realisticExample: {
      format: 'Phone Call',
      title: 'Fake FedEx Mumbai-to-Taiwan Parcel',
      sender: 'IVR Call (+91 78XXX XXXXX)',
      transcript:
        '"This is FedEx India. Your parcel containing 5 passports, 3 credit cards, and 200g illegal drugs has been seized by Mumbai Customs. Press 1 to avoid immediate police warrant."',
      breakdown:
        'Real courier companies and Customs NEVER resolve seized contraband by asking for UPI transfers over the phone.'
    },
    whatToDo: [
      'Hang up immediately without pressing 1.',
      'Never share your Aadhaar number or bank details to "verify" a parcel you didn’t send.',
      'Report the number at sancharsaathi.gov.in (Chakshu).'
    ],
    preventionRule: 'Didn’t send a parcel? Hang up at "Press 1"!'
  },
  {
    id: 8,
    slug: 'sim-swap-esim-fraud',
    name: 'SIM Swap & eSIM Upgrade Fraud',
    shortTag: 'Sudden "No Network" Hijack',
    category: 'Banking & KYC',
    severity: 'Critical',
    icon: 'SimCard',
    accent: '#f7d098',
    wikipediaTopic: 'SIM_swap_scam',
    simpleExplanation:
      'Scammers trick you into forwarding an SMS or sharing an OTP to "upgrade to 5G / eSIM." Within minutes, your phone loses all mobile signal—meaning your SIM was moved to their phone so they get all your bank OTPs!',
    teachTogetherTip:
      'Teach elders this crucial alarm bell: "If your phone suddenly shows NO SIGNAL / Emergency Calls Only for hours when everyone else at home has network, check your bank account right away!"',
    howScammersApproach: [
      'Calls claiming to be Airtel/Jio/Vi offering free 5G upgrade or threatening SIM deactivation.',
      'Tricks you into forwarding a 20-digit SIM serial SMS or reading an eSIM activation QR/OTP.',
      'Your physical SIM suddenly loses signal ("No Service").',
      'Scammer receives all your banking OTPs on their phone and drains accounts at night.'
    ],
    warningSigns: [
      'Caller asking you to forward an SMS containing long numbers or QR code.',
      'Asking for an OTP to "keep your SIM active" or "upgrade to 5G/eSIM."',
      'Phone suddenly losing mobile network while family members on the same network have bars.'
    ],
    realisticExample: {
      format: 'Phone Call',
      title: 'Fake 5G eSIM Upgrade Trap',
      sender: 'Fake Telecom Executive',
      transcript:
        '"Sir, 4G SIMs are closing this week. Just forward the SMS you received to 121 and tell me the 6-digit confirmation code so your pension SMS doesn’t stop."',
      breakdown:
        'That SMS activates an eSIM on the scammer’s phone, instantly cutting off your SIM and stealing your OTPs.'
    },
    whatToDo: [
      'Never forward SIM activation messages or share telecom OTPs.',
      'If your SIM suddenly shows "No Service" unexpectedly, call your telecom operator from another phone immediately to block the SIM.',
      'Call your bank to freeze NetBanking/UPI and dial 1930.'
    ],
    preventionRule: 'Sudden "No Signal" + strange calls = Run to check your bank!'
  },
  {
    id: 9,
    slug: 'aeps-fingerprint-cloning',
    name: 'AePS (Aadhaar Fingerprint) Cloning Scam',
    shortTag: 'Biometric Thumbprint Theft',
    category: 'Banking & KYC',
    severity: 'High',
    icon: 'Fingerprint',
    accent: '#d5d4f7',
    wikipediaTopic: 'Aadhaar',
    simpleExplanation:
      'Many senior citizens withdraw cash using their thumbprint and Aadhaar (AePS). Scammers secretly copy your fingerprint from property papers or unauthorized biometric camps and withdraw money without any OTP!',
    teachTogetherTip:
      'Help your grandparents lock their Aadhaar Biometrics using the official **mAadhaar** app (takes 2 minutes!). They can temporarily unlock it only for 10 minutes whenever they actually need it.',
    howScammersApproach: [
      'Sets up fake "free ration / pension KYC / SIM verification" biometric stalls or takes extra thumbprints at shady shops.',
      'Captures high-resolution fingerprint mold or silicone clone.',
      'Uses Aadhaar Enabled Payment System (AePS) at corrupt micro-ATMs to withdraw ₹10,000 per transaction.',
      'Often targets elders who don’t have SMS alerts enabled.'
    ],
    warningSigns: [
      'Unauthorized person asking you to scan your thumb multiple times ("machine didn’t read it").',
      'Small ₹1,000–₹10,000 AePS withdrawal alerts when you haven’t visited any bank or CSC center.'
    ],
    realisticExample: {
      format: 'SMS',
      title: 'Silent AePS Withdrawal Alert',
      sender: 'Bank SMS Alert',
      transcript:
        '"A/c XX4312 debited for Rs.10,000.00 via AEPS Cash Withdrawal at CSP-9921. If not done by you, report immediately."',
      breakdown:
        'Because AePS works with just Aadhaar + Fingerprint (no OTP), locking biometrics in mAadhaar is the strongest shield.'
    },
    whatToDo: [
      'Lock your Aadhaar biometrics immediately via the official `mAadhaar` app or `myaadhaar.uidai.gov.in`.',
      'Ask your bank to disable AePS if you use regular ATM cards/UPI instead.',
      'Report unauthorized AePS withdrawals immediately at 1930 and your bank.'
    ],
    preventionRule: 'Lock Aadhaar Biometrics in mAadhaar when not in use!'
  },
  {
    id: 10,
    slug: 'fake-customer-care-google',
    name: 'Fake Customer Care Number on Google Search',
    shortTag: 'Poisoned Helpline Search Results',
    category: 'Calls & Impersonation',
    severity: 'High',
    icon: 'PhoneOff',
    accent: '#fae38c',
    wikipediaTopic: 'Search_engine_poisoning',
    simpleExplanation:
      'When you search Google for "IndiGo helpline", "SBI customer care", or "Zomato refund number", scammers pay for fake ads or edit Google Maps listings so THEIR number shows up at the top!',
    teachTogetherTip:
      'Save official toll-free numbers (Bank, Gas, Electricity, Railways 139, Cyber 1930) directly in your parents’ phone contacts so they NEVER have to Google a helpline number.',
    howScammersApproach: [
      'Creates fake Google Ads or Google Business listings named "Official Bank / Airline / Courier Care."',
      'You call the number asking for a refund or order help.',
      'Scammer speaks politely, asks you to verify card details or install screen-sharing / open a fake refund link.',
      'Drains money while pretending to process your refund.'
    ],
    warningSigns: [
      'Helpline number found via a Google Search snippet or "Sponsored" ad.',
      'Number starts with a normal mobile prefix (+91 98/89/70...) instead of 1800/official landline.',
      'Agent asks for card CVV, PIN, or asks you to open a refund form link.'
    ],
    realisticExample: {
      format: 'Phone Call',
      title: 'Fake Airline Ticket Refund Number',
      sender: 'Google Top Result "Airline Helpdesk"',
      transcript:
        '"Hello ma’am, your ₹6,400 flight refund is ready. Open this link and enter your debit card number and OTP so we can credit the refund."',
      breakdown:
        'Airlines never ask for card OTP to issue a refund. Always get helpline numbers ONLY from inside the official app or back of your bank card.'
    },
    whatToDo: [
      'Get customer care numbers ONLY from the back of your debit/credit card or inside the official app.',
      'Pre-save all key numbers in your grandparents’ contacts.',
      'Hang up immediately if any support agent asks for OTP, PIN, or screen sharing.'
    ],
    preventionRule: 'Never Google a bank or airline helpline—check inside the official app!'
  },
  {
    id: 11,
    slug: 'part-time-telegram-task-scam',
    name: 'Part-Time Job / YouTube Like & Telegram Task Scam',
    shortTag: 'Earn ₹3,000/Day Trap',
    category: 'Investments & Jobs',
    severity: 'High',
    icon: 'Briefcase',
    accent: '#f7d098',
    wikipediaTopic: 'Task_scam',
    simpleExplanation:
      'Scammers offer easy work from home—like liking YouTube videos or rating hotels on Google Maps—for ₹150 per like. They actually pay you ₹300–₹600 first to win your trust, then ask YOU to deposit thousands for "VIP prepaid tasks"!',
    teachTogetherTip:
      'Explain the golden rule of work: "A real job PAYS you. If a job asks you to DEPOSIT your own money to unlock bigger payouts, it is 100% a trap."',
    howScammersApproach: [
      'WhatsApp message offers easy part-time work: ₹150 per YouTube video like, ₹2,000–₹5,000 daily.',
      'Moves you to a Telegram group full of fake members posting screenshots of huge profits.',
      'Pays you ₹300–₹800 for the first 3 small tasks—so you believe it’s genuine!',
      'Introduces "Prepaid Merchant Tasks": deposit ₹5,000 to get ₹7,500 back, then escalates to ₹50,000 and freezes withdrawals.'
    ],
    warningSigns: [
      'Unsolicited WhatsApp job offer from an international or random number.',
      'Moving communication to Telegram channels.',
      'Asking you to deposit your own money to complete "VIP / Prepaid tasks" or "fix credit score."'
    ],
    realisticExample: {
      format: 'WhatsApp',
      title: 'Hotel Review Work-From-Home Offer',
      sender: '+62 / +91 Unknown Recruiter',
      transcript:
        '"Hello! Earn ₹3,000/day by liking 5-star hotels on Google Maps from home. No experience needed. Send screenshots on Telegram @TaskManager88 to get your first ₹300 bonus."',
      breakdown:
        'The first ₹300 is bait! Once hooked, victims lose lakhs trying to "unlock" stuck deposits.'
    },
    whatToDo: [
      'If you already received ₹300 bait, STOP immediately—do not deposit a single rupee.',
      'Exit and report the Telegram/WhatsApp group.',
      'If money was lost, call 1930 with transaction UTR numbers.'
    ],
    preventionRule: 'Real jobs pay you—you never pay to work!'
  },
  {
    id: 12,
    slug: 'whatsapp-stock-ipo-group',
    name: 'Fake Stock Market / IPO & Crypto WhatsApp Group',
    shortTag: 'Guaranteed 200% Return Trap',
    category: 'Investments & Jobs',
    severity: 'Critical',
    icon: 'TrendingUp',
    accent: '#d5d4f7',
    wikipediaTopic: 'Ponzi_scheme',
    simpleExplanation:
      'Retirees are added to WhatsApp groups pretending to be famous fund managers or SEBI-registered advisors offering "institutional IPO allotments" or "guaranteed 15% weekly profits" through a fake trading app.',
    teachTogetherTip:
      'Show parents how to check real apps: stock investing in India ONLY happens through SEBI-registered brokers (Zerodha, Groww, AngelOne, HDFC Sec, etc.)—never via `.apk` apps shared in WhatsApp groups.',
    howScammersApproach: [
      'Adds you to a WhatsApp group ("VIP Wealth Club") via Facebook/Instagram stock ads.',
      'Fake group members post daily screenshots of ₹50,000 profits.',
      'Makes you download a fake trading app that shows huge fake profits on your screen.',
      'When you try to withdraw your money, demands 20% "tax" or "SEBI fee" upfront and disappears.'
    ],
    warningSigns: [
      'Added to unknown stock/crypto WhatsApp groups without consent.',
      'Promises of "guaranteed daily returns" or "guaranteed IPO allotment."',
      'Asking you to transfer investment money to random personal/company bank accounts instead of your Demat broker.'
    ],
    realisticExample: {
      format: 'WhatsApp',
      title: 'Institutional IPO Upper-Circuit Group',
      sender: 'Group: "Motilal VIP Institutional Desk"',
      transcript:
        '"Sir, our institutional block trade guarantees 40% profit in 3 days! Install our VIP Pro app and transfer ₹1,00,000 to our escrow account before market opens."',
      breakdown:
        'The app numbers are completely fake animations. No genuine broker takes funds into random bank accounts via WhatsApp.'
    },
    whatToDo: [
      'Leave and report unsolicited investment WhatsApp groups immediately.',
      'Verify any advisor on SEBI’s official website (`sebi.gov.in`) before investing.',
      'Dial 1930 immediately if you transferred funds.'
    ],
    preventionRule: 'Guaranteed huge stock profits = 100% guaranteed scam!'
  },
  {
    id: 13,
    slug: 'lottery-kbc-scratch-card',
    name: 'Lottery, KBC & Gift Scratch Card Scam',
    shortTag: 'Pay Tax to Claim ₹25 Lakh',
    category: 'Messaging & Links',
    severity: 'Medium',
    icon: 'Gift',
    accent: '#fae38c',
    wikipediaTopic: 'Lottery_scam',
    simpleExplanation:
      'You get a WhatsApp voice note or physical courier with a scratch card saying you won ₹25 Lakh in KBC or an online shopping lucky draw—but you must pay ₹2,500 "GST / processing fee" first to receive the prize.',
    teachTogetherTip:
      'Remind grandparents: "You cannot win a lottery you never bought a ticket for! And in India, real prizes deduct tax from the winnings—you NEVER pay tax out of your own pocket first."',
    howScammersApproach: [
      'Sends edited photo of Amitabh Bachchan / KBC logo or physical scratch card inside a fake parcel.',
      'Congratulates you on winning ₹15–₹25 Lakh or a Tata Safari car.',
      'Asks for ₹2,500 "registration fee", then ₹12,000 "RBI tax", then ₹25,000 "GST clearance."'
    ],
    warningSigns: [
      'Prize from a contest or show you never entered.',
      'Asking you to pay processing fee, GST, or courier charges before receiving prize money.',
      'Edited WhatsApp certificates with blurred stamps.'
    ],
    realisticExample: {
      format: 'WhatsApp',
      title: 'KBC ₹25 Lakh Lucky Number Alert',
      sender: '+92 / +91 Unknown WhatsApp',
      transcript:
        '"Congratulations! Your mobile number won ₹25,00,000 in Kaun Banega Crorepati Jio Lucky Draw. Call Manager Rana Pratap and deposit ₹5,500 file charge to release cheque."',
      breakdown:
        'KBC has issued repeated public warnings that it never runs WhatsApp lotteries or asks for fees.'
    },
    whatToDo: [
      'Never pay a single rupee to claim a "free" prize.',
      'Block the sender and warn family members who received similar scratch cards.'
    ],
    preventionRule: 'If you have to pay to claim a prize, there is no prize!'
  },
  {
    id: 14,
    slug: 'olx-army-officer-scam',
    name: 'OLX / Marketplace "Army Officer" Buyer Scam',
    shortTag: 'Fake Uniform ID + QR Trick',
    category: 'Travel & Marketplace',
    severity: 'High',
    icon: 'BadgeAlert',
    accent: '#f7d098',
    wikipediaTopic: 'Online_classifieds_fraud',
    simpleExplanation:
      'When selling old items on OLX or Facebook Marketplace, a scammer sends a fake Army/CISF ID card to win instant respect and trust, then uses the UPI QR code trick to steal money from you instead of paying.',
    teachTogetherTip:
      'Respect for soldiers is deep in Indian families—scammers exploit this emotion deliberately. Teach parents: "Never accept digital advance payments from strangers on OLX; meet in person and verify cash or bank SMS directly."',
    howScammersApproach: [
      'Contacts you minutes after posting a sofa, scooter, or fridge for sale—agrees to your full price without bargaining!',
      'Sends a stolen Indian Army ID card + uniform photo saying "I am posted at border, sending my driver to pick up."',
      'Sends a ₹1 test payment, then sends a QR code / Collect request for ₹15,000 claiming "Army canteen account requires scan to receive."'
    ],
    warningSigns: [
      'Buyer agrees instantly without negotiating or inspecting the item.',
      'Sends Army/CISF ID photo unprompted to build emotional trust.',
      'Claims "Defence/Merchant account needs you to scan QR or enter PIN to receive money."'
    ],
    realisticExample: {
      format: 'WhatsApp',
      title: 'Fake CISF Officer Buying Used Scooter',
      sender: 'DP: Soldier in Uniform',
      transcript:
        '"Bhaiya, I am in CISF duty so sending full ₹35,000 now. My canteen UPI is merchant type—please scan this QR and enter PIN, ₹35,000 will credit to your account."',
      breakdown:
        'Real Army personnel do not share ID cards on OLX or ask sellers to scan QR codes.'
    },
    whatToDo: [
      'Only sell locally face-to-face; verify money in your bank passbook/app, NOT on screenshots.',
      'Never scan QR codes sent by buyers.'
    ],
    preventionRule: 'Soldiers don’t send Army IDs to buy sofas—never scan a buyer’s QR!'
  },
  {
    id: 15,
    slug: 'pension-jeevan-pramaan-scam',
    name: 'Pension / Jeevan Pramaan & Senior Benefit Scam',
    shortTag: 'Targeting Retirees Directly',
    category: 'Banking & KYC',
    severity: 'High',
    icon: 'HeartHandshake',
    accent: '#d5d4f7',
    wikipediaTopic: 'Pension',
    simpleExplanation:
      'Scammers pose as Treasury, EPFO, or Bank Pension Officers calling seniors to "update Life Certificate (Jeevan Pramaan) online" or claim "pending Dearness Allowance (DA) arrears" in exchange for bank OTPs.',
    teachTogetherTip:
      'Make a family calendar reminder every November to help your grandparents complete genuine Jeevan Pramaan via `jeevanpramaan.gov.in` or their bank branch together.',
    howScammersApproach: [
      'Calls knowing the senior’s full name or retirement department (sometimes leaked from old lists).',
      'Threatens: "Your monthly pension will stop from the 1st unless you update Life Certificate over this call."',
      'Asks for PPO number, Aadhaar, bank account, and OTP to "verify your Jeevan Pramaan."'
    ],
    warningSigns: [
      'Phone caller claiming your pension will stop today unless you share an OTP.',
      'Promising sudden "unclaimed DA arrears" if you pay a registration fee.',
      'Asking for bank OTP or ATM card number for Life Certificate.'
    ],
    realisticExample: {
      format: 'Phone Call',
      title: 'Fake Pension Treasury Officer Call',
      sender: 'Unknown Mobile (+91 81XXX XXXXX)',
      transcript:
        '"Namaste uncle ji, calling from Central Pension Cell. Your Jeevan Pramaan expired yesterday. Tell me your PPO number and the 6-digit OTP coming to your phone so next month’s pension isn’t blocked."',
      breakdown:
        'Jeevan Pramaan requires your biometric/face authentication at an authorized center or official app—never an OTP read over a phone call.'
    },
    whatToDo: [
      'Hang up and verify pension status directly at your home bank branch or official UMANG app.',
      'Never share pension OTPs over phone calls.'
    ],
    preventionRule: 'Life Certificates are done face-to-face or in official apps—never via phone OTP!'
  },
  {
    id: 16,
    slug: 'fake-loan-app-harassment',
    name: 'Fake Instant Loan App & Contact Blackmail',
    shortTag: '7-Day Loan Extortion',
    category: 'Investments & Jobs',
    severity: 'High',
    icon: 'FileWarning',
    accent: '#fae38c',
    wikipediaTopic: 'Predatory_lending',
    simpleExplanation:
      'Fraudulent loan apps promise instant ₹10,000 loans in 2 minutes with zero paperwork—but secretly steal your entire phone contact list and photo gallery, then blackmail you and your family even after you repay!',
    teachTogetherTip:
      'Explain to family members: "If a loan app asks permission for your Contacts and Photos, deny it and delete the app. Only borrow from RBI-registered banks or verified NBFCs."',
    howScammersApproach: [
      'Advertises "Instant ₹20,000 loan in 5 minutes" via SMS/Instagram ads.',
      'App demands permissions to Contacts, Gallery, Call Logs, and Location.',
      'Credits only ₹5,500 out of ₹10,000 and demands ₹12,000 back in just 7 days.',
      'Even if paid, sends morphed obscene photos to all your family contacts to extort more.'
    ],
    warningSigns: [
      'Loan app downloaded via WhatsApp APK link instead of verified RBI-listed NBFC.',
      'Demands access to your Contacts and Photo Gallery.',
      'Repayment period is 7 days with absurd interest.'
    ],
    realisticExample: {
      format: 'WhatsApp',
      title: '7-Day Loan Harassment Threat',
      sender: 'International WhatsApp Number',
      transcript:
        '"Pay ₹18,000 within 2 hours or we will send your edited photos to your daughter, brother, and all 340 numbers in your contact list!"',
      breakdown:
        'Paying them never stops the blackmail—reporting to 1930 and warning contacts cuts off their leverage.'
    },
    whatToDo: [
      'Stop paying extortionists—paying encourages more demands.',
      'Dial 1930 and file a complaint at cybercrime.gov.in immediately.',
      'Warn close contacts simply: "My phone contacts were hacked by a scam app, please ignore and block any weird messages."'
    ],
    preventionRule: 'Never install unverified loan apps or grant Contacts/Gallery permission!'
  },
  {
    id: 17,
    slug: 'matrimonial-romance-scam',
    name: 'Matrimonial & Online Friendship Trust Scam',
    shortTag: 'Emotional Grooming -> Emergency Cash',
    category: 'Travel & Marketplace',
    severity: 'Medium',
    icon: 'HeartCrack',
    accent: '#f7d098',
    wikipediaTopic: 'Romance_scam',
    simpleExplanation:
      'Lonely seniors or families looking for matches on matrimonial/Facebook sites meet a charming NRI doctor/engineer who avoids video calls, builds deep affection for weeks, and then claims to be stuck at Delhi Airport customs needing urgent money.',
    teachTogetherTip:
      'Keep family conversations warm and judgment-free! Remind elders: "Anyone you haven’t met in real life who suddenly needs money for customs, gifts, or medical emergencies is almost certainly a scammer."',
    howScammersApproach: [
      'Creates fake NRI/doctor/architect profile on Facebook or matrimonial sites.',
      'Talks warmly every day for weeks, builds emotional trust, promises marriage or sending expensive gifts.',
      'Claims they sent a parcel with iPhone/gold OR landed at airport and got detained by Customs.',
      'Fake "Customs officer" calls asking for ₹45,000 clearance fee.'
    ],
    warningSigns: [
      'Refuses live unscripted video calls or meeting in person.',
      'Too-good-to-be-true profile moving very fast emotionally.',
      'Suddenly asks for money for airport customs, visa fee, or family emergency.'
    ],
    realisticExample: {
      format: 'WhatsApp',
      title: 'The "London Doctor Stuck at Delhi Customs" Story',
      sender: 'Online Match',
      transcript:
        '"Dear, I landed in Delhi to surprise you with gold gifts, but Customs stopped me because I carried £20,000 cash. Please transfer ₹48,000 duty right now so they release me!"',
      breakdown:
        'Airport Customs never releases detained passengers via personal UPI transfers.'
    },
    whatToDo: [
      'Do a reverse image search on their profile photo (often stolen from models/doctors).',
      'Never send money to anyone you have only met online.',
      'Talk openly with trusted family before making any financial decision.'
    ],
    preventionRule: 'Real love never asks for airport customs money over WhatsApp!'
  },
  {
    id: 18,
    slug: 'ai-voice-cloning-deepfake',
    name: 'AI Voice Cloning & Deepfake Family Scam',
    shortTag: 'Fake Cloned Loved One’s Voice',
    category: 'Calls & Impersonation',
    severity: 'Critical',
    icon: 'AudioLines',
    accent: '#d5d4f7',
    wikipediaTopic: 'Deepfake',
    simpleExplanation:
      'Using just 3 seconds of your voice from a public Instagram reel or voicemail, AI tools can copy a grandson’s or daughter’s exact voice—calling grandparents crying "Dadi, I had an accident, send money fast!"',
    teachTogetherTip:
      'Create a 1-word **Family Code Word** today! Even if the voice on the phone sounds 100% identical to your grandchild, asking "What is our family code word?" breaks an AI scam instantly.',
    howScammersApproach: [
      'Scrapes short voice clips from public social media reels or spam-call recordings.',
      'Uses AI voice synthesis to call elders from an unknown number sounding panicked and crying.',
      'Claims they met with a car accident / police station trouble and hands phone to a fake "lawyer/officer."',
      'Pressures grandparents to transfer ₹50,000 before "parents find out."'
    ],
    warningSigns: [
      'Sounds exactly like a family member, but calling from an unknown number with background noise.',
      'Panicked urgency ("Don’t tell Mom/Dad, send fast!").',
      'Cannot answer a simple personal question or family code word.'
    ],
    realisticExample: {
      format: 'Phone Call',
      title: 'Cloned Grandson Accident Call',
      sender: '+91 90XXX XXXXX',
      transcript:
        '"Nanaji please help, I hit someone’s bike, police are taking me! Don’t call Papa, just send ₹40,000 to this advocate’s UPI right now!"',
      breakdown:
        'Scammers rely on panic overriding logic. Hanging up and calling the grandchild’s real number stops it cold.'
    },
    whatToDo: [
      'Set up a secret Family Code Word with parents and grandparents today.',
      'Hang up and call the family member directly on their real saved number.',
      'Warn elders never to keep "secret emergencies" hidden from the rest of the family.'
    ],
    preventionRule: 'Trust the Family Code Word—even if the voice sounds 100% real!'
  },
  {
    id: 19,
    slug: 'credit-card-reward-points-scam',
    name: 'Credit Card Reward Points & Limit Increase Scam',
    shortTag: 'Stealing CVV & OTP via Perks',
    category: 'Banking & KYC',
    severity: 'High',
    icon: 'CreditCard',
    accent: '#fae38c',
    wikipediaTopic: 'Credit_card_fraud',
    simpleExplanation:
      'Callers pretending to be your bank’s credit card department say you have ₹8,500 worth of reward points expiring tonight—and send a fake link asking for your card number, expiry, CVV, and OTP to "redeem cash."',
    teachTogetherTip:
      'Show parents the back of their credit card and point at the 3-digit CVV number: "Never type or read this 3-digit code to anyone calling you—reward points are redeemed only inside your bank’s official app."',
    howScammersApproach: [
      'Calls knowing your bank name and last 4 digits of your card.',
      'Says "8,450 reward points worth ₹4,200 expire tonight—we can credit cash directly to your card."',
      'Sends a WhatsApp `.apk` app or phishing link asking for full card details + CVV.',
      'Triggers a purchase and asks for the OTP claiming "this OTP is to cancel annual fee / credit points."'
    ],
    warningSigns: [
      'Caller offering to convert reward points into instant cash over phone/WhatsApp.',
      'Asking for full 16-digit card number, CVV, or transaction OTP.',
      'Sending `.apk` file like "HDFC_Rewards.apk".'
    ],
    realisticExample: {
      format: 'Phone Call',
      title: 'Expiring Reward Points Call',
      sender: 'Fake Bank Card Desk',
      transcript:
        '"Sir, your 12,000 reward points expire at midnight. Just open the link I sent on WhatsApp, verify your CVV and tell me the 6-digit OTP to get ₹3,000 cashback."',
      breakdown:
        'An OTP for ₹3,000 is actually charging ₹30,000 or ₹3,000 OUT of your credit limit!'
    },
    whatToDo: [
      'Always read the FULL OTP SMS carefully (it clearly says "for transaction of Rs. XX at Merchant").',
      'Never share CVV or OTP with any caller.',
      'Freeze the card immediately via bank app if details were shared.'
    ],
    preventionRule: 'Read every OTP SMS slowly—an OTP to PAY is never an OTP to RECEIVE!'
  },
  {
    id: 20,
    slug: 'pilgrimage-hotel-booking-scam',
    name: 'Fake Pilgrimage / Helicopter & Hotel Booking Scam',
    shortTag: 'Chardham, Tirupati & Hotel Clones',
    category: 'Travel & Marketplace',
    severity: 'High',
    icon: 'MapPinOff',
    accent: '#f7d098',
    wikipediaTopic: 'Travel_scam',
    simpleExplanation:
      'Senior citizens planning religious yatras (Kedarnath helicopter, Vaishno Devi, Tirupati darshan, or dharamshala rooms) find professional-looking clone websites on Google that take 100% advance via UPI and give fake PDF tickets.',
    teachTogetherTip:
      'Help elders book yatra tickets ONLY through official government portals (like `heliyatra.irctc.co.in` for Kedarnath, `tirupatibalaji.ap.gov.in` for Tirupati, `maavaishnodevi.org`)—never via random WhatsApp travel agents.',
    howScammersApproach: [
      'Runs paid Google Ads for "Kedarnath Helicopter Official Booking" or "Tirupati VIP Dharamshala."',
      'Website looks identical to government tourism sites and connects you to a WhatsApp agent.',
      'Pressures you: "Only 2 helicopter seats left today, send ₹18,500 via UPI QR immediately."',
      'Sends a fake PDF booking voucher and blocks your number before travel day.'
    ],
    warningSigns: [
      'Helicopter/temple booking asking for payment to a PERSONAL UPI ID instead of official govt gateway.',
      'Website domain ends in `-online.com`, `.co.in`, or random hyphens instead of `.gov.in` / `irctc.co.in`.',
      'Promising "VIP shortcuts" or guaranteed sold-out darshan slots via WhatsApp.'
    ],
    realisticExample: {
      format: 'WhatsApp',
      title: 'Fake Kedarnath Helicopter Ticket',
      sender: '"Uttarakhand Heli Seva Booking"',
      transcript:
        '"Jai Baba Kedarnath ji! 2 helicopter seats available for May 14th. Total ₹16,400. Scan this personal QR code within 15 minutes or seats will go to next pilgrim."',
      breakdown:
        'Official IRCTC HeliYatra never takes bookings via personal WhatsApp QR codes.'
    },
    whatToDo: [
      'Only book pilgrimage helicopters/darshan through `.gov.in` or `irctc.co.in` websites.',
      'Ask younger family members to double-check website URLs before paying for trips.',
      'Report fake booking portals at cybercrime.gov.in and 1930.'
    ],
    preventionRule: 'Book yatras only on official `.gov.in` / IRCTC portals—never personal WhatsApp QRs!'
  }
];
