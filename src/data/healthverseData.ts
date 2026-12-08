export const LOGO_ASSETS = {
  color: '/assets/aistudio/Logo_Healthverse_R_85b34c5c.png',
  white: '/assets/aistudio/Logo_Healthverse_A_66683011.png',
  black: '/assets/aistudio/Logo_Healthverse_Reverse_39a563f4.png',
  timesNetwork: '/assets/times-network-logo.png',
  timesNetworkWhite: '/assets/times-network-logo-white.png',
} as const;

/**
 * Swappable Editorial Photography & Visual Assets.
 * Replace any path below with your own production photography anytime.
 */
export const EDITORIAL_PHOTOS = {
  heroHorizon: '/src/assets/images/hero_dramatic_horizon_1796644405931.jpg',
  urbanPrevention: '/src/assets/images/urban_prevention_delhi_1796643511385.jpg',
  ruralAccess: '/src/assets/images/rural_access_clinic_1796643521984.jpg',
  womenChildren: '/src/assets/images/chapter_women_children_1796644405727.jpg',
  smartHealth: '/src/assets/images/smart_health_optics_1796643513503.jpg',
  holisticAyush: '/src/assets/images/chapter_holistic_ayush_1796644407465.jpg',
  summitHall: '/src/assets/images/summit_hall_architecture_1796643515527.jpg',
  voicesStage: '/src/assets/images/voices_stage_spotlight_1796644408067.jpg',
  awardsTrophy: '/src/assets/images/awards_trophy_sculpture_1796644406839.jpg',
  delhiMonument: '/src/assets/images/delhi_civic_monument_1796644408534.jpg',
  pmModiCutout: '/assets/pm-modi-cutout.png',
  jpNaddaCutout: '/assets/jp-nadda-cutout.png',
  rekhaGuptaCutout: '/assets/rekha-gupta-cutout.png',
} as const;

export interface KeynoteSession {
  id: string;
  formatTag: string;
  sessionTitle: string;
  subtitle: string;
  plaqueName: string;
  plaqueRole: string;
  portraitImage: string;
  focusPillars: string[];
}

export const KEYNOTE_SESSIONS: KeynoteSession[] = [
  {
    id: 'session-jp-nadda',
    formatTag: 'Chief Guest · Special Address',
    sessionTitle: 'The New Architecture of Indian Health Security',
    subtitle: 'Chief Guest for Health First Summit 2026 & Healthcare Champions Awards.',
    plaqueName: 'SHRI JAGAT PRAKASH NADDA',
    plaqueRole: 'Union Minister of Health & Family Welfare',
    portraitImage: EDITORIAL_PHOTOS.jpNaddaCutout,
    focusPillars: [
      'Scarcity to Smart Care & Telemedicine',
      'Last-Mile Ayushman Bharat & Arogya Mandirs',
      'Treatment → Prevention → Prediction',
      'Surveillance, Diagnostics & Research',
    ],
  },
  {
    id: 'session-rekha-gupta',
    formatTag: 'Opening Keynote · Delhi Roadmap',
    sessionTitle: 'Strengthening the Foundations of Public Health',
    subtitle: 'Opening Keynote framing Delhi’s public-health transformation roadmap.',
    plaqueName: 'SMT. REKHA GUPTA',
    plaqueRole: 'Chief Minister, Delhi',
    portraitImage: EDITORIAL_PHOTOS.rekhaGuptaCutout,
    focusPillars: [
      'Ayushman Bharat & Arogya Mandirs',
      'Public Hospital & Critical-Care Upgrades',
      'Maternal, Child & Early Screening',
      'Digital Bed Tracking & ASHA Support',
    ],
  },
];

export interface HealthChapter {
  id: string;
  number: string;
  verb: string;
  title: string;
  domain: string;
  principle: string;
  objective: string;
  image: string;
  imageAlt: string;
  overlayMotif: 'pulse' | 'network' | 'halo' | 'reticle' | 'lotus';
  gridSpan: string;
}

export const HEALTH_CHAPTERS: HealthChapter[] = [
  {
    id: 'prevention-first',
    number: '01',
    verb: 'Prevent',
    title: 'Prevention First',
    domain: 'Urban India',
    principle: 'Prevent disease before it begins.',
    objective: 'Shift from reactive treatment to everyday preventive wellness.',
    image: EDITORIAL_PHOTOS.urbanPrevention,
    imageAlt: 'Morning runners illuminated by sunrise along sandstone colonnades in New Delhi',
    overlayMotif: 'pulse',
    gridSpan: 'lg:col-span-7',
  },
  {
    id: 'access-first',
    number: '02',
    verb: 'Access',
    title: 'Access First',
    domain: 'Rural India',
    principle: 'Take quality healthcare to every Indian.',
    objective: 'Bridge the missing middle via micro-hospitals and telemedicine.',
    image: EDITORIAL_PHOTOS.ruralAccess,
    imageAlt: 'Sunlit modern primary health wellness courtyard pavilion in rural India',
    overlayMotif: 'network',
    gridSpan: 'lg:col-span-5',
  },
  {
    id: 'future-first',
    number: '03',
    verb: 'Prioritise',
    title: 'Future First',
    domain: 'Women & Children',
    principle: 'Prioritise women and children for healthier generations.',
    objective: 'Strengthen maternal care, early nutrition, and newborn screening.',
    image: EDITORIAL_PHOTOS.womenChildren,
    imageAlt: 'Indian mother cradling her smiling child in royal blue silk beneath a sunlit sandstone archway',
    overlayMotif: 'halo',
    gridSpan: 'lg:col-span-4',
  },
  {
    id: 'smart-health-first',
    number: '04',
    verb: 'Innovate',
    title: 'Smart Health First',
    domain: 'Digital Health & AI',
    principle: 'Harness technology and AI responsibly.',
    objective: 'Scale predictive diagnostics and intelligent public-health systems.',
    image: EDITORIAL_PHOTOS.smartHealth,
    imageAlt: 'Sapphire optical diagnostic glass prisms refracting a warm saffron beam',
    overlayMotif: 'reticle',
    gridSpan: 'lg:col-span-4',
  },
  {
    id: 'holistic-health-first',
    number: '05',
    verb: 'Integrate',
    title: 'Holistic Health First',
    domain: 'Integrated Care',
    principle: 'Integrate care for the whole person.',
    objective: 'Converge modern medicine with evidence-based Yoga and AYUSH.',
    image: EDITORIAL_PHOTOS.holisticAyush,
    imageAlt: 'Tranquil Indian wellness pavilion with stone reflection pool and sunlit jali lattice shadows',
    overlayMotif: 'lotus',
    gridSpan: 'lg:col-span-4',
  },
];

export interface ImpactMilestone {
  id: string;
  index: string;
  cluster: 'Health Imperative' | 'Broadcast Scale';
  figure: string;
  unit: string;
  headline: string;
  detail: string;
  source: string;
  backdropImage: string;
  visualKind: 'matrix' | 'cardiac' | 'metabolic' | 'broadcast' | 'digital' | 'global';
}

export const IMPACT_MILESTONES: ImpactMilestone[] = [
  {
    id: 'diabetes-90m',
    index: '01',
    cluster: 'Health Imperative',
    figure: '90',
    unit: 'Million',
    headline: 'Adults Living with Diabetes',
    detail: 'Aged 20–79 across India — the second-largest diabetes population globally.',
    source: 'IDF Diabetes Atlas · 2024',
    backdropImage: EDITORIAL_PHOTOS.urbanPrevention,
    visualKind: 'matrix',
  },
  {
    id: 'heart-43',
    index: '02',
    cluster: 'Health Imperative',
    figure: '43',
    unit: '%',
    headline: 'Sudden Deaths Under Age 45',
    detail: 'Heart disease stands as the leading cause of sudden mortality in young Indians.',
    source: 'ICMR Project Study',
    backdropImage: EDITORIAL_PHOTOS.smartHealth,
    visualKind: 'cardiac',
  },
  {
    id: 'liver-389',
    index: '03',
    cluster: 'Health Imperative',
    figure: '38.9',
    unit: '%',
    headline: 'Adults at Fatty Liver Risk',
    detail: 'A silent metabolic crisis affecting productivity and national longevity.',
    source: 'Phenome India–CSIR Health Cohort',
    backdropImage: EDITORIAL_PHOTOS.holisticAyush,
    visualKind: 'metabolic',
  },
  {
    id: 'tv-213m',
    index: '04',
    cluster: 'Broadcast Scale',
    figure: '213',
    unit: 'Mn+',
    headline: 'Monthly Television Viewers',
    detail: 'Unmatched national broadcast authority across metros and Tier 2–3 India.',
    source: 'BARC India · 2+ Avg Monthly Reach',
    backdropImage: EDITORIAL_PHOTOS.summitHall,
    visualKind: 'broadcast',
  },
  {
    id: 'online-204m',
    index: '05',
    cluster: 'Broadcast Scale',
    figure: '204',
    unit: 'Mn+',
    headline: 'Monthly Digital Audience',
    detail: '100+ hours of daily TV & Digital journalism across 22 brands and 8 languages.',
    source: 'ComScore MMX · Times Digital Network',
    backdropImage: EDITORIAL_PHOTOS.voicesStage,
    visualKind: 'digital',
  },
  {
    id: 'global-100',
    index: '06',
    cluster: 'Broadcast Scale',
    figure: '100',
    unit: 'Countries',
    headline: 'Global Broadcast Footprint',
    detail: '2 Bn+ video views amplifying India’s Health First Code worldwide.',
    source: 'Times Network Global Distribution',
    backdropImage: EDITORIAL_PHOTOS.delhiMonument,
    visualKind: 'global',
  },
];

export interface GalleryPlate {
  id: string;
  caption: string;
  tag: string;
  image: string;
}

export const EXHIBITION_GALLERY: GalleryPlate[] = [
  {
    id: 'plate-delhi',
    caption: 'Raisina Hill · New Delhi',
    tag: 'Host Capital',
    image: EDITORIAL_PHOTOS.delhiMonument,
  },
  {
    id: 'plate-hall',
    caption: 'Main Plenary Amphitheatre',
    tag: 'Summit Stage',
    image: EDITORIAL_PHOTOS.summitHall,
  },
  {
    id: 'plate-broadcast',
    caption: 'Live National Broadcast Desk',
    tag: 'Times Network',
    image: EDITORIAL_PHOTOS.voicesStage,
  },
  {
    id: 'plate-honour',
    caption: 'Healthcare Champions Monolith',
    tag: 'EY Audited Awards',
    image: EDITORIAL_PHOTOS.awardsTrophy,
  },
];

export type VoiceCategory = 'all' | 'policy' | 'clinical' | 'innovation' | 'jury';

export interface VoiceEntry {
  id: string;
  name: string;
  role: string;
  organization: string;
  initials: string;
  /** Optional portrait image URL — swap in official speaker photos anytime */
  portraitUrl?: string;
  portraitTone: 'royal' | 'saffron' | 'obsidian';
  category: Exclude<VoiceCategory, 'all'>;
  sessionFormat: string;
  sessionTheme: string;
  featured?: boolean;
  keyPoints: string[];
}

export const VOICES_ENTRIES: VoiceEntry[] = [
  {
    id: 'jp-nadda',
    name: 'Shri J.P. Nadda',
    role: 'Union Minister of Health & Family Welfare',
    organization: 'Government of India',
    initials: 'JN',
    portraitUrl: EDITORIAL_PHOTOS.jpNaddaCutout,
    portraitTone: 'saffron',
    category: 'policy',
    sessionFormat: 'Chief Guest · Special Address',
    sessionTheme: 'The New Architecture of Indian Health Security',
    featured: true,
    keyPoints: [
      'Moving from scarcity to smart care via telemedicine and diagnostics',
      'Expanding Ayushman Bharat & Arogya Mandirs to the last mile',
      'Shifting national posture from treatment to prevention to prediction',
    ],
  },
  {
    id: 'rekha-gupta',
    name: 'Smt. Rekha Gupta',
    role: 'Chief Minister of Delhi',
    organization: 'Government of NCT of Delhi',
    initials: 'RG',
    portraitUrl: EDITORIAL_PHOTOS.rekhaGuptaCutout,
    portraitTone: 'royal',
    category: 'policy',
    sessionFormat: 'Keynote Address',
    sessionTheme: 'Strengthening the Foundations of Public Health: Delhi’s Roadmap',
    featured: true,
    keyPoints: [
      'Upgrading public hospitals and specialist critical-care capacity',
      'Early diagnosis, newborn screening, and maternal health priority',
      'Real-time digital hospital management and frontline ASHA support',
    ],
  },
  {
    id: 'sunil-barnwal',
    name: 'Sunil Kumar Barnwal',
    role: 'CEO, National Health Authority',
    organization: 'Ministry of Health & Family Welfare',
    initials: 'SB',
    portraitTone: 'royal',
    category: 'policy',
    sessionFormat: 'Fireside Chat',
    sessionTheme: 'Healthy Bharat 2047',
    keyPoints: [
      'Digital public infrastructure for universal health coverage',
      'Long-term national health architecture toward India@2047',
    ],
  },
  {
    id: 'naresh-trehan',
    name: 'Dr. Naresh Trehan',
    role: 'Chairman & Managing Director',
    organization: 'Medanta',
    initials: 'NT',
    portraitTone: 'obsidian',
    category: 'clinical',
    sessionFormat: 'Panel Discussion',
    sessionTheme: 'From Disease Care to Prevention',
    keyPoints: [
      'Rethinking India’s preventive cardiovascular and metabolic agenda',
      'Joined by Dr. Nikhil Tandon (AIIMS) & Prof. D. Prabhakaran (CCDC)',
    ],
  },
  {
    id: 'soumya-swaminathan',
    name: 'Dr. Soumya Swaminathan',
    role: 'Former Chief Scientist',
    organization: 'World Health Organization (WHO)',
    initials: 'SS',
    portraitTone: 'saffron',
    category: 'clinical',
    sessionFormat: 'Fireside Chat',
    sessionTheme: 'India’s Role in Global Health',
    keyPoints: [
      'Global vaccine equity, clinical research, and health diplomacy',
      'Strengthening pandemic preparedness and public-health surveillance',
    ],
  },
  {
    id: 'rajroshan-sawhney',
    name: 'Rajroshan Sawhney',
    role: 'Health-AI Leader',
    organization: 'Google',
    initials: 'RS',
    portraitTone: 'royal',
    category: 'innovation',
    sessionFormat: 'Panel Discussion',
    sessionTheme: 'Building a Responsible AI Ecosystem in Indian Healthcare',
    keyPoints: [
      'Clinically validated AI diagnostics at population scale',
      'Joined by Chaitanya Sarawate, President & CEO, GE Healthcare India',
    ],
  },
  {
    id: 'prashant-tandon',
    name: 'Prashant Tandon',
    role: 'Chief Executive Officer',
    organization: 'Tata 1mg',
    initials: 'PT',
    portraitTone: 'obsidian',
    category: 'innovation',
    sessionFormat: 'Panel Discussion',
    sessionTheme: 'The Missing Middle: Micro-Hospitals & Telemedicine',
    keyPoints: [
      'Rural healthcare blueprint connecting diagnostics and digital pharmacies',
      'Joined by Dr. K. Madan Gopal (ex-NITI Aayog) & Dr. Swadeep Srivastava',
    ],
  },
  {
    id: 'rujuta-diwekar',
    name: 'Rujuta Diwekar & Revant Himatsingka',
    role: 'Nutritionist & Health Advocate',
    organization: 'Citizen Wellness Movement',
    initials: 'RR',
    portraitTone: 'saffron',
    category: 'clinical',
    sessionFormat: 'Fireside Chat',
    sessionTheme: 'India Owns Its Health',
    keyPoints: [
      'Everyday nutrition literacy and reclaiming food transparency',
      'Turning individual habits into a national preventive movement',
    ],
  },
  {
    id: 'vaidya-kotecha',
    name: 'Vaidya Rajesh Kotecha',
    role: 'Secretary',
    organization: 'Ministry of AYUSH, Government of India',
    initials: 'RK',
    portraitTone: 'royal',
    category: 'policy',
    sessionFormat: 'Fireside Chat',
    sessionTheme: 'Integrating Tradition & Science: Role of AYUSH',
    keyPoints: [
      'Evidence-based integration of Yoga, Ayurveda, and modern clinical care',
      'Whole-person preventive frameworks for lifelong resilience',
    ],
  },
  {
    id: 'anand-roy',
    name: 'Anand Roy & Sarvbir Singh',
    role: 'MD & CEO · CEO',
    organization: 'Star Health · Policybazaar',
    initials: 'AS',
    portraitTone: 'obsidian',
    category: 'innovation',
    sessionFormat: 'Panel Discussion',
    sessionTheme: 'The Cost of Care: Making Healthcare Affordable',
    keyPoints: [
      'Reducing out-of-pocket medical expenditure through preventive cover',
      'Joined by Archana Verma, IAS, CEO, SACHIS',
    ],
  },
  {
    id: 'kiran-mazumdar-shaw',
    name: 'Kiran Mazumdar-Shaw',
    role: 'Executive Chairperson',
    organization: 'Biocon',
    initials: 'KM',
    portraitTone: 'saffron',
    category: 'jury',
    sessionFormat: 'Grand Jury Panel',
    sessionTheme: 'India’s Healthcare Champions Selection',
    keyPoints: [
      'Evaluating institutional excellence and biotech breakthroughs',
      'Independent Process Partner: EY',
    ],
  },
  {
    id: 'rajiv-bahl',
    name: 'Dr. Rajiv Bahl',
    role: 'Director General',
    organization: 'ICMR',
    initials: 'RB',
    portraitTone: 'royal',
    category: 'jury',
    sessionFormat: 'Grand Jury Panel',
    sessionTheme: 'India’s Healthcare Champions Selection',
    keyPoints: [
      'Scientific rigor and public-health research impact assessment',
      'Independent Process Partner: EY',
    ],
  },
  {
    id: 'indu-bhushan',
    name: 'Dr. Indu Bhushan',
    role: 'Founding CEO',
    organization: 'Ayushman Bharat',
    initials: 'IB',
    portraitTone: 'obsidian',
    category: 'jury',
    sessionFormat: 'Grand Jury Panel',
    sessionTheme: 'India’s Healthcare Champions Selection',
    keyPoints: [
      'Assessing population-scale healthcare access and equity models',
      'Independent Process Partner: EY',
    ],
  },
  {
    id: 'nikhil-tandon',
    name: 'Dr. Nikhil Tandon',
    role: 'Director (Interim Charge)',
    organization: 'AIIMS New Delhi',
    initials: 'NT',
    portraitTone: 'royal',
    category: 'jury',
    sessionFormat: 'Grand Jury Panel',
    sessionTheme: 'India’s Healthcare Champions Selection',
    keyPoints: [
      'Clinical leadership and academic medical excellence benchmark',
      'Independent Process Partner: EY',
    ],
  },
  {
    id: 'srinath-reddy',
    name: 'Dr. K. Srinath Reddy',
    role: 'Founder',
    organization: 'Public Health Foundation of India',
    initials: 'SR',
    portraitTone: 'saffron',
    category: 'jury',
    sessionFormat: 'Grand Jury Panel',
    sessionTheme: 'India’s Healthcare Champions Selection',
    keyPoints: [
      'Evaluating preventive public health and chronic disease control',
      'Independent Process Partner: EY',
    ],
  },
  {
    id: 'vinod-paul',
    name: 'Dr. Vinod Paul',
    role: 'Member',
    organization: 'NITI Aayog',
    initials: 'VP',
    portraitTone: 'obsidian',
    category: 'jury',
    sessionFormat: 'Grand Jury Panel',
    sessionTheme: 'India’s Healthcare Champions Selection',
    keyPoints: [
      'National health policy alignment and maternal-child wellness impact',
      'Independent Process Partner: EY',
    ],
  },
];

export interface EyStage {
  step: string;
  title: string;
  summary: string;
}

export const EY_PROCESS_STAGES: EyStage[] = [
  {
    step: '01',
    title: 'Framework & Criteria',
    summary: 'Transparent eligibility criteria and evaluation parameters established with EY.',
  },
  {
    step: '02',
    title: 'Research & Longlist',
    summary: 'Independent research identifying 5–10 high-impact contenders per category.',
  },
  {
    step: '03',
    title: 'Finalist Dossiers',
    summary: 'Evidence-backed impact dossiers prepared with shortlisted institutions.',
  },
  {
    step: '04',
    title: 'Grand Jury Scoring',
    summary: 'Finalist presentations, live Q&A, and winner determination by the Grand Jury.',
  },
];

export interface AwardCategory {
  id: string;
  number: string;
  title: string;
  focus: string;
  type: 'category' | 'honor';
}

export const AWARD_CATEGORIES: AwardCategory[] = [
  {
    id: 'lifestyle-prevention',
    number: '01',
    title: 'Lifestyle Disease Prevention',
    focus: 'Diabetes, hypertension, heart & fatty liver at scale',
    type: 'category',
  },
  {
    id: 'access-equity',
    number: '02',
    title: 'Healthcare Access & Equity',
    focus: 'Affordable quality care for remote communities',
    type: 'category',
  },
  {
    id: 'maternal-women',
    number: '03',
    title: 'Maternal, Child & Women’s Health',
    focus: 'Measurable maternal, newborn & women’s outcomes',
    type: 'category',
  },
  {
    id: 'cancer-care',
    number: '04',
    title: 'Cancer Prevention & Care',
    focus: 'Early detection, diagnosis & treatment access',
    type: 'category',
  },
  {
    id: 'sport-fitness',
    number: '05',
    title: 'Sport & Fitness for Health',
    focus: 'Active living across children, women & communities',
    type: 'category',
  },
  {
    id: 'mental-wellbeing',
    number: '06',
    title: 'Mental Health & Wellbeing',
    focus: 'Evidence-based mental care and early support',
    type: 'category',
  },
  {
    id: 'integrative-ayush',
    number: '07',
    title: 'Integrative Health, Yoga & AYUSH',
    focus: 'Evidence-led synergy of tradition & modern care',
    type: 'category',
  },
  {
    id: 'healthy-workplace',
    number: '08',
    title: 'Excellence in Healthy Workplace',
    focus: 'Measurable physical & mental workforce wellness',
    type: 'category',
  },
  {
    id: 'csr-philanthropy',
    number: '09',
    title: 'CSR & Philanthropy in Healthcare',
    focus: 'Sustained investment with scalable public impact',
    type: 'category',
  },
  {
    id: 'ai-robotics',
    number: '10',
    title: 'AI & Robotics Innovation',
    focus: 'Clinically proven AI & robotic care delivery',
    type: 'category',
  },
];

export const SPECIAL_JURY_HONORS: AwardCategory[] = [
  {
    id: 'global-health-impact',
    number: 'I',
    title: 'India’s Global Health Impact',
    focus: 'Institutional excellence in research, vaccines & health security',
    type: 'honor',
  },
  {
    id: 'lifetime-contribution',
    number: 'II',
    title: 'Lifetime Contribution to Public Health',
    focus: 'Enduring individual legacy advancing India’s public health',
    type: 'honor',
  },
  {
    id: 'health-changemaker',
    number: 'III',
    title: 'Health Changemaker of the Year',
    focus: 'Demonstrable breakthrough in access, awareness or delivery',
    type: 'honor',
  },
];

export const LANDMARK_PROPERTIES = [
  'India Economic Conclave',
  'Times Now Summit',
  'India Digital Fest',
  'Leaders of Tomorrow',
  'India Climate Summit',
  'Amazing Indians',
] as const;

export const AUDIENCE_COHORTS = [
  'Policymakers & Regulators',
  'Hospital & Clinical Leaders',
  'HealthTech & AI Pioneers',
  'Pharma, Nutrition & Insurers',
  'Academia & Development Bodies',
  'Wellness Changemakers',
] as const;
