export type ServiceCategory =
  | 'all'
  | 'performance'
  | 'video-ugc'
  | 'social-design';

export interface MarketingService {
  id: string;
  number: string;
  title: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  summary: string;
  outcomeMetric: string;
  timeline: string;
  span: 'wide' | 'standard';
  image?: string;
  imageAlt?: string;
  deliverables: string[];
  channels: string[];
  idealFor: string;
}

export interface CaseStudy {
  id: string;
  client: string;
  industry: string;
  timeframe: string;
  headline: string;
  primaryMetric: string;
  primaryMetricLabel: string;
  secondaryMetrics: { value: string; label: string }[];
  image: string;
  imageAlt: string;
  challenge: string;
  execution: string;
  servicesUsed: string[];
}

export interface ApproachStep {
  number: string;
  title: string;
  duration: string;
  description: string;
  deliverable: string;
}

export interface ClientTestimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  verifiedImpact: string;
}

export interface TeamLeader {
  name: string;
  role: string;
  office: string;
  specialty: string;
  bio: string;
}

export interface OfficeLocation {
  city: string;
  region: string;
  address: string;
  email: string;
  phone: string;
  focus: string;
}

export interface InsightArticle {
  id: string;
  title: string;
  category: string;
  publishedAt: string;
  readTime: string;
  author: string;
  authorRole: string;
  excerpt: string;
  keyTakeaway: string;
  sections: { heading: string; body: string }[];
}

export interface EngagementModel {
  id: string;
  name: string;
  tag: string;
  startingRate: string;
  cadence: string;
  summary: string;
  bestFor: string;
  included: string[];
}

export interface AgencyFaq {
  question: string;
  answer: string;
}

export const IMPACT_METRICS = [
  {
    value: '₹42.6 Cr',
    label: 'Verified client sales and qualified pipeline generated across India in 2025',
  },
  {
    value: '1,40,000+',
    label: 'High-intent B2B, real estate, D2C, and healthcare leads delivered',
  },
  {
    value: '4.4x',
    label: 'Blended return on ad spend across Meta, Google, and YouTube campaigns',
  },
  {
    value: '93%',
    label: 'Annual client retention across Indian growth and studio retainers',
  },
];

export const MARKETING_SERVICES: MarketingService[] = [
  {
    id: 'lead-generation',
    number: '01',
    title: 'Lead Generation',
    category: 'performance',
    categoryLabel: 'Performance & Leads',
    summary:
      'High-intent Meta Lead Ads, Google Search campaigns, and WhatsApp CRM qualification funnels built to deliver sales-ready enquiries—not junk form fills.',
    outcomeMetric: '-42% Cost Per Qualified Lead',
    timeline: 'Live campaigns in 7–10 days',
    span: 'wide',
    deliverables: [
      'Google Search, Meta, and LinkedIn lead-capture campaign architecture',
      'OTP-verified forms and WhatsApp automated lead qualification flows',
      'CRM pipeline sync (Zoho, LeadSquared, HubSpot, Google Sheets)',
      'Daily CPL optimization, negative keyword pruning, and city-tier targeting',
    ],
    channels: ['Meta Ads', 'Google Search', 'LinkedIn Ads', 'WhatsApp Funnels'],
    idealFor: 'Real estate developers, clinics, edtech, B2B manufacturers, and local service brands across India.',
  },
  {
    id: 'social-media-management',
    number: '02',
    title: 'Social Media Management',
    category: 'social-design',
    categoryLabel: 'Social & Design',
    summary:
      'End-to-end monthly management of Instagram, LinkedIn, YouTube Shorts, and Facebook—combining cultural timing, Reels momentum, and community growth.',
    outcomeMetric: '3.2x Organic Reach Growth in 90 Days',
    timeline: 'Monthly editorial & publishing calendar',
    span: 'standard',
    deliverables: [
      'Monthly content calendar covering product stories & Indian festive moments',
      '16–24 Reels, carousels, and static posts published and scheduled',
      'DM, comment moderation, and influencer/brand collaboration outreach',
      'Monthly audience growth and engagement analytics report',
    ],
    channels: ['Instagram', 'LinkedIn', 'YouTube Shorts', 'Facebook'],
    idealFor: 'Consumer brands, restaurants, founders, and D2C labels building daily recall in India.',
  },
  {
    id: 'content-creation',
    number: '03',
    title: 'Content Creation',
    category: 'social-design',
    categoryLabel: 'Social & Design',
    summary:
      'Sharp English and Hinglish brand storytelling—from short-form video scripts and founder thought leadership to product hooks and ad copywriting.',
    outcomeMetric: '+58% Average Reel Watch-Through',
    timeline: 'Weekly batch production',
    span: 'standard',
    deliverables: [
      'Conversion-focused ad copy, Reels scripts, and storyboarding',
      'English, Hindi, and regional-adapted brand messaging playbooks',
      'Founder LinkedIn ghostwriting and carousel educational series',
      'Product launch campaign themes and campaign hook matrices',
    ],
    channels: ['Reels Scripts', 'LinkedIn Content', 'Ad Copywriting', 'Brand Storytelling'],
    idealFor: 'Brands struggling with inconsistent messaging or low audience engagement.',
  },
  {
    id: 'video-shoot-editing',
    number: '04',
    title: 'Video Shoot & Video Editing',
    category: 'video-ugc',
    categoryLabel: 'Video & UGC Studio',
    summary:
      'On-location and studio commercial shoots across Mumbai, Bengaluru, and Delhi NCR paired with crisp editing, sound design, color grading, and motion captions.',
    outcomeMetric: '+68% Thumb-Stop Rate on Paid Video',
    timeline: 'Shoot + 5-day edit turnaround',
    span: 'wide',
    image: '/src/assets/images/service_creative_production_1796412817785.jpg',
    imageAlt: 'RYN Marketing Agency commercial video production team shooting on a studio set',
    deliverables: [
      'Full 4K camera, lighting, audio crew for brand, product & founder shoots',
      'High-retention Reels, YouTube commercial cuts, and motion typography',
      'Professional color grading, sound design, and dynamic Hinglish/English captions',
      'Multiple aspect ratios (9:16, 4:5, 16:9) ready for organic and paid ads',
    ],
    channels: ['Commercial Shoots', 'Instagram Reels', 'YouTube Ads', 'Founder Podcasts'],
    idealFor: 'D2C brands, hospitality, real estate walkthroughs, and founders scaling video authority.',
  },
  {
    id: 'graphic-design',
    number: '05',
    title: 'Graphic Design',
    category: 'social-design',
    categoryLabel: 'Social & Design',
    summary:
      'Scroll-stopping static performance ads, social media visual systems, product packaging, pitch decks, and Diwali-to-New-Year festive campaign creatives.',
    outcomeMetric: '+44% Ad CTR Over Generic Templates',
    timeline: '48–72 hour creative sprint turnaround',
    span: 'standard',
    deliverables: [
      'High-converting Meta & Google Display static ad creative packs',
      'Brand identity guidelines, logo systems, and packaging visuals',
      'Carousel decks, product catalogs, brochures, and investor pitch decks',
      'Festive, seasonal, and marketplace (Amazon/Flipkart) visual assets',
    ],
    channels: ['Performance Creatives', 'Brand Identity', 'Marketplace A+ Content', 'Decks'],
    idealFor: 'Growing Indian brands upgrading from generic Canva templates to cohesive design.',
  },
  {
    id: 'website-development',
    number: '06',
    title: 'Website Development',
    category: 'performance',
    categoryLabel: 'Performance & Leads',
    summary:
      'Fast, mobile-first business websites and high-converting Shopify / custom web storefronts engineered for Indian 4G/5G speeds, Razorpay/UPI checkout, and SEO.',
    outcomeMetric: '<1.4s Mobile Load · +39% Store Conversion',
    timeline: '3–5 weeks end-to-end launch',
    span: 'standard',
    deliverables: [
      'Custom React / Next.js business websites or Shopify D2C storefronts',
      'Razorpay, Cashfree, Shiprocket, and WhatsApp Business API integration',
      'Mobile-first UX architecture with Core Web Vitals optimization',
      'On-page SEO schema, GA4, and Meta Pixel / Conversions API setup',
    ],
    channels: ['Shopify India', 'Custom Web Apps', 'Corporate Sites', 'UPI & COD Flows'],
    idealFor: 'D2C brands and B2B companies replacing slow, outdated websites.',
  },
  {
    id: 'landing-pages-creation',
    number: '07',
    title: 'Landing Pages Creation',
    category: 'performance',
    categoryLabel: 'Performance & Leads',
    summary:
      'Dedicated campaign landing pages tailored to specific ad sets—built for instant mobile clarity, social proof, OTP/WhatsApp capture, and A/B split testing.',
    outcomeMetric: '+47% Conversion Lift vs Homepage Traffic',
    timeline: 'Delivered in 5–7 business days',
    span: 'standard',
    deliverables: [
      'Direct-response wireframe, persuasive copywriting, and mobile UI design',
      'Ad-to-page message matching for Google Search and Meta campaigns',
      'Sticky WhatsApp / click-to-call actions and instant lead form validation',
      'Heatmap tracking and bi-weekly conversion split tests',
    ],
    channels: ['Ad Funnels', 'Webinar Pages', 'Real Estate Microsites', 'Product Drops'],
    idealFor: 'Advertisers losing budget by sending paid ad clicks to cluttered homepages.',
  },
  {
    id: 'ai-video-creation',
    number: '08',
    title: 'AI Video Creation',
    category: 'video-ugc',
    categoryLabel: 'Video & UGC Studio',
    summary:
      'Studio-directed AI commercial explainers, hyper-realistic product visualizers, and multilingual Hindi/regional-language video localization at a fraction of shoot cost.',
    outcomeMetric: '4x Faster Video Ad Scaling at 60% Lower Cost',
    timeline: '3–5 day production turnaround',
    span: 'standard',
    deliverables: [
      'AI product commercials, motion visuals, and SaaS explainer reels',
      'Multilingual voiceovers & lip-sync (English, Hindi, Marathi, Tamil, Telugu)',
      'AI presenter/avatar product walkthroughs with human creative direction',
      'Rapid A/B hook variations for Meta and YouTube performance testing',
    ],
    channels: ['Multilingual India Ads', 'Product Explainers', 'Meta Video Ads', 'YouTube'],
    idealFor: 'Pan-India brands testing regional languages and rapid creative angles.',
  },
  {
    id: 'ugc-ad-creation',
    number: '09',
    title: 'UGC Ad Creation',
    category: 'video-ugc',
    categoryLabel: 'Video & UGC Studio',
    summary:
      'Authentic creator-shot product reviews, unboxing demos, problem-solution hooks, and testimonial ads scripted by performance marketers to scale paid ROAS.',
    outcomeMetric: '4.6x Average ROAS on UGC Ad Sets',
    timeline: '10–14 days from brief to edited ad pack',
    span: 'standard',
    deliverables: [
      'Vetted Indian creator casting matched to your target demographic & language',
      'Performance-scripted hooks, unboxing sequences, and testimonial angles',
      'Full commercial ad usage rights with 3 hook variations per video',
      'Clean edits with native captions, B-roll overlays, and CTA end-cards',
    ],
    channels: ['Meta Reels Ads', 'YouTube Shorts Ads', 'Creator Whitelisting', 'D2C Funnels'],
    idealFor: 'D2C skincare, wellness, food, fashion, and mobile apps scaling paid social.',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'aarav-homes',
    client: 'Aarav Homes & Infra',
    industry: 'Real Estate · Pune & Mumbai',
    timeframe: '6 Months · Leads, Video & Landing Pages',
    headline: 'Generated 3,420 OTP-verified site-visit enquiries at ₹310 per qualified lead.',
    primaryMetric: '₹18.4 Cr',
    primaryMetricLabel: 'Verified Property Bookings Closed',
    secondaryMetrics: [
      { value: '3,420', label: 'Verified Project Leads' },
      { value: '-44%', label: 'Cost Per Site Visit' },
      { value: '5.8%', label: 'Landing Page Conversion' },
    ],
    image: '/src/assets/images/case_b2b_enterprise_1796412818803.jpg',
    imageAlt: 'Aarav Homes strategy presentation and architectural project review in Mumbai',
    challenge:
      'High-cost property portal listings and unverified Facebook Lead Forms flooded the sales team with unreachable numbers and low site-visit turnout.',
    execution:
      'RYN shot on-site walkthrough reels, launched dedicated project landing pages with OTP verification and WhatsApp brochure delivery, and restructured Google + Meta geo-fenced campaigns.',
    servicesUsed: [
      'Lead Generation',
      'Landing Pages Creation',
      'Video Shoot & Video Editing',
    ],
  },
  {
    id: 'vanaura-botanicals',
    client: 'Vanaura Botanicals',
    industry: 'Ayurvedic Skincare D2C · Bengaluru',
    timeframe: '7 Months · UGC, AI Video, Website & Social',
    headline: 'Scaled monthly Shopify revenue from ₹14 Lakhs to ₹62 Lakhs with UGC and AI video ads.',
    primaryMetric: '4.6x',
    primaryMetricLabel: 'Blended Paid Return on Ad Spend',
    secondaryMetrics: [
      { value: '₹62L/mo', label: 'Monthly Storefront Revenue' },
      { value: '+41%', label: 'Checkout Conversion Lift' },
      { value: '28', label: 'UGC & AI Ads Shipped Monthly' },
    ],
    image: '/src/assets/images/case_retail_brand_1796412817586.jpg',
    imageAlt: 'Vanaura Botanicals skincare packaging photographed on stone surface for campaign launch',
    challenge:
      'Static catalog ads suffered severe creative fatigue on Meta, while slow mobile product pages caused 74% cart abandonment across Tier-1 and Tier-2 shoppers.',
    execution:
      'We rebuilt their mobile-first Shopify store with UPI express checkout, produced 20+ Hindi and English UGC & AI video variations monthly, and took over daily Instagram Reels management.',
    servicesUsed: [
      'UGC Ad Creation',
      'AI Video Creation',
      'Website Development',
      'Social Media Management',
    ],
  },
  {
    id: 'finedge-advisory',
    client: 'FinEdge Capital',
    industry: 'SME Lending & Wealth · Gurugram',
    timeframe: '5 Months · Lead Gen, Graphic Design & Content',
    headline: 'Cut qualified business-loan acquisition cost by 39% across 12 Indian metro cities.',
    primaryMetric: '₹15.8 Cr',
    primaryMetricLabel: 'Qualified Loan Disbursal Pipeline',
    secondaryMetrics: [
      { value: '-39%', label: 'Cost Per Qualified SQL' },
      { value: '+165%', label: 'LinkedIn Inbound Enquiries' },
      { value: '72 hr', label: 'Creative Refresh Turnaround' },
    ],
    image: '/src/assets/images/case_fintech_growth_1796412817705.jpg',
    imageAlt: 'FinEdge Capital financial growth analytics team working in Gurugram office',
    challenge:
      'FinEdge relied on cold-calling agencies with rising drop-offs and lacked crisp visual trust signals on their campaign pages and LinkedIn presence.',
    execution:
      'RYN redesigned their brand collateral and performance graphics, built city-specific landing pages with instant eligibility checks, and launched founder-led LinkedIn content + Google Search ads.',
    servicesUsed: [
      'Lead Generation',
      'Graphic Design',
      'Content Creation',
      'Landing Pages Creation',
    ],
  },
];

export const APPROACH_STEPS: ApproachStep[] = [
  {
    number: '01',
    title: 'Audit, Offer & Funnel Mapping',
    duration: 'Week 1',
    description:
      'We audit your current ad accounts, website speed, creative library, and WhatsApp/CRM handoff to locate where Indian mobile buyers drop off.',
    deliverable: '90-day growth blueprint & pixel/WhatsApp tracking setup',
  },
  {
    number: '02',
    title: 'Web, Landing Pages & Shoot Production',
    duration: 'Weeks 2–3',
    description:
      'Our web developers, graphic designers, and video crew build high-converting landing pages, static ad packs, UGC scripts, and studio/AI video assets.',
    deliverable: 'Live campaign landing pages & initial 15–20 ad creative pack',
  },
  {
    number: '03',
    title: 'Performance Launch & Creative Sprints',
    duration: 'Ongoing Weekly',
    description:
      'We launch Meta, Google, and social calendars while shipping fresh UGC, AI video, and graphic variations every week to beat ad fatigue.',
    deliverable: 'Weekly lead-quality reviews & creative iteration reports',
  },
  {
    number: '04',
    title: 'Scale Winners & Pan-India Expansion',
    duration: 'Month 2+',
    description:
      'Once cost-per-lead and ROAS stabilize, we localize winning video ads into Hindi and regional languages to unlock Tier-2 and Tier-3 profitability.',
    deliverable: 'Regional campaign scaling & monthly executive ROI review',
  },
];

export const CLIENT_TESTIMONIALS: ClientTestimonial[] = [
  {
    id: 't1',
    quote:
      'Earlier we were burning budget on low-quality property leads that never picked up the phone. RYN built our project landing pages, shot on-site walkthrough reels, and set up WhatsApp verification—our cost per site visit dropped by 44% in 60 days.',
    author: 'Rohan Deshmukh',
    role: 'Director of Sales & Marketing',
    organization: 'Aarav Homes & Infra, Pune',
    verifiedImpact: '3,420 Verified Leads · ₹18.4 Cr Bookings',
  },
  {
    id: 't2',
    quote:
      'Having website development, UGC creators, AI video variations, and Meta media buying inside one Indian team changed our unit economics completely. We scaled from ₹14L to ₹62L monthly revenue while keeping blended ROAS above 4.5x.',
    author: 'Meera Krishnan',
    role: 'Founder',
    organization: 'Vanaura Botanicals, Bengaluru',
    verifiedImpact: '4.6x Blended ROAS · ₹62L/mo Revenue',
  },
  {
    id: 't3',
    quote:
      'RYN understands Indian B2B buyers. Their graphic design refresh, Hinglish explainer reels, and high-intent search funnels cut our cost per qualified business loan enquiry by 39% within one quarter.',
    author: 'Siddharth Kapoor',
    role: 'Head of Growth',
    organization: 'FinEdge Capital, Gurugram',
    verifiedImpact: '₹15.8 Cr Disbursal Pipeline in 5 Months',
  },
];

export const LEADERSHIP_TEAM: TeamLeader[] = [
  {
    name: 'Vikramaditya Mehta',
    role: 'Managing Partner & Head of Performance Marketing',
    office: 'Mumbai',
    specialty: 'Lead Generation & Funnel Economics',
    bio: 'Has managed ₹85 Cr+ in Meta and Google ad spend for Indian real estate, fintech, healthcare, and D2C brands over 11 years.',
  },
  {
    name: 'Ananya Iyer',
    role: 'Partner, Web Development & Conversion Design',
    office: 'Bengaluru',
    specialty: 'Shopify India, React & Landing Pages',
    bio: 'Leads RYN’s engineering and UX practice building ultra-fast mobile websites, UPI-ready storefronts, and high-converting campaign pages.',
  },
  {
    name: 'Kabir Malhotra',
    role: 'Creative Director — Video, AI & UGC Studio',
    office: 'Delhi NCR',
    specialty: 'Commercial Shoots, AI Video & UGC Ads',
    bio: 'Directs RYN’s in-house production team, 120+ Indian creator network, and multilingual AI video workflows.',
  },
  {
    name: 'Sneha Kulkarni',
    role: 'Head of Social Media, Content & Brand Design',
    office: 'Mumbai',
    specialty: 'Reels Strategy, Copy & Graphic Systems',
    bio: 'Oversees social calendars, Hinglish/English content creation, and performance graphic design for consumer and founder-led brands.',
  },
];

export const OFFICE_LOCATIONS: OfficeLocation[] = [
  {
    city: 'Mumbai',
    region: 'Headquarters · West India',
    address: 'One Lodha Place, Level 14, Lower Parel, Mumbai, Maharashtra 400013',
    email: 'mumbai@rynmarketing.in',
    phone: '+91 22 4890 3100',
    focus: 'Lead Generation · Commercial Video Shoots · Brand Design',
  },
  {
    city: 'Bengaluru',
    region: 'Tech & D2C Studio · South India',
    address: '100 Feet Road, HAL 2nd Stage, Indiranagar, Bengaluru, Karnataka 560038',
    email: 'bengaluru@rynmarketing.in',
    phone: '+91 80 4120 8450',
    focus: 'Website Development · Landing Pages · D2C Performance',
  },
  {
    city: 'Delhi NCR',
    region: 'North India Studio · Gurugram',
    address: 'DLF Cyber Hub, Building 10B, Gurugram, Haryana 122002',
    email: 'delhi@rynmarketing.in',
    phone: '+91 124 456 9200',
    focus: 'AI Video Studio · UGC Creator Network · B2B Growth',
  },
];

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    id: 'whatsapp-landing-pages-india',
    title: 'Why Dedicated Landing Pages + WhatsApp Verification Beat Meta Native Lead Forms in India',
    category: 'Performance & Leads',
    publishedAt: 'November 2026',
    readTime: '5 min read',
    author: 'Vikramaditya Mehta',
    authorRole: 'Managing Partner',
    excerpt:
      'How adding a fast mobile landing page with OTP or WhatsApp confirmation cuts junk leads by over 40% for Indian real estate, clinics, and B2B teams.',
    keyTakeaway: 'A 2-second friction step on a custom landing page increases sales-team connect rates from 28% to 71%.',
    sections: [
      {
        heading: 'The Auto-Fill Trap in Instant Lead Forms',
        body: 'In India, Meta Instant Forms auto-fill outdated phone numbers and trigger accidental taps from low-intent scrollers. Sales teams waste hours dialing switched-off numbers while true prospects go cold.',
      },
      {
        heading: 'Direct-to-Landing-Page + WhatsApp Handshake',
        body: 'Sending ad traffic to a lightweight landing page under 1.2MB—paired with OTP verification or an instant WhatsApp brochure trigger—filters out casual clicks while delivering immediate trust to genuine buyers.',
      },
      {
        heading: 'Closing the Loop Back to Meta & Google',
        body: 'Once your CRM tags a lead as Site Visit Booked or Qualified, feeding that offline conversion back to ad platforms trains the algorithm to find more serious buyers.',
      },
    ],
  },
  {
    id: 'ugc-vs-studio-reels-india',
    title: 'Combining Studio Video Shoots With UGC Ads for 4x+ D2C Scaling in India',
    category: 'Video & UGC Studio',
    publishedAt: 'October 2026',
    readTime: '5 min read',
    author: 'Kabir Malhotra',
    authorRole: 'Creative Director',
    excerpt:
      'Studio commercials build premium brand trust, while raw creator UGC drives lower CPA. Here is the exact 60/40 creative split we run for Indian brands.',
    keyTakeaway: 'Testing 3 distinct 3-second opening hooks per shoot reduces creative production cost per winner by 55%.',
    sections: [
      {
        heading: 'Why Polished Brand Films Alone Struggle on Paid Social',
        body: 'Indian Instagram and YouTube Shorts users skip obvious commercials in the first 1.5 seconds. Creator-led UGC ads feel like honest peer recommendations and consistently earn higher thumb-stop rates.',
      },
      {
        heading: 'Pairing Studio Authority With Creator Proof',
        body: 'At RYN, we use studio video shoots to anchor hero brand credibility and product close-ups, then weave creator UGC demonstrations and motion captions into weekly performance ad variations.',
      },
    ],
  },
  {
    id: 'ai-video-regional-india',
    title: 'Using AI Video Localization to Unlock Tier-2 & Tier-3 Indian Markets',
    category: 'Video & UGC Studio',
    publishedAt: 'September 2026',
    readTime: '4 min read',
    author: 'Kabir Malhotra',
    authorRole: 'Creative Director',
    excerpt:
      'Re-shooting every product ad in Hindi, Marathi, Tamil, and Telugu is expensive. AI voiceover and lip-sync workflows let brands test regional markets in 72 hours.',
    keyTakeaway: 'Localized Hindi and regional-language AI video ads lower CPMs by 22%–35% outside metro cities.',
    sections: [
      {
        heading: 'Beyond Metro English-Only Targeting',
        body: 'Over 65% of India’s incremental e-commerce and lead growth now comes from Tier-2 and Tier-3 cities. Running English-only ads in Jaipur, Surat, Kochi, or Lucknow leaves massive conversion upside on the table.',
      },
      {
        heading: 'Human Creative Direction + AI Production Speed',
        body: 'We never publish robotic raw AI clips. Our editors combine real product footage, human-written Hinglish/regional scripts, and AI presenter or voice localization for crisp, trustworthy ads.',
      },
    ],
  },
  {
    id: 'indian-mobile-website-cro',
    title: 'Designing High-Converting Indian Websites: UPI Trust, COD Clarity & 4G Speed',
    category: 'Social & Design',
    publishedAt: 'August 2026',
    readTime: '5 min read',
    author: 'Ananya Iyer',
    authorRole: 'Partner, Web & CRO',
    excerpt:
      'Over 84% of Indian ad clicks arrive on mid-range Android smartphones. Here is our checklist for sub-1.5s load times and frictionless checkouts.',
    keyTakeaway: 'Trimming hero scripts and adding clear UPI + COD badges lifts mobile checkout completion by 31%.',
    sections: [
      {
        heading: 'Build for Real Indian Mobile Bandwidth',
        body: 'Heavy uncompressed videos and bloated Shopify apps stall on congested mobile networks. Every RYN website and landing page is engineered to render above-the-fold proof and the primary CTA in under 1.4 seconds.',
      },
      {
        heading: 'Trust Signals That Matter to Indian Buyers',
        body: 'Visible delivery timelines by pincode, transparent Cash-on-Delivery / UPI checkout options, and WhatsApp support access dramatically reduce hesitation for first-time buyers.',
      },
    ],
  },
];

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    id: 'growth-starter',
    name: 'Growth & Content Starter',
    tag: 'Social, Design & Content · 90-Day Initial Term',
    startingRate: '₹35,000 / mo',
    cadence: 'Weekly content & creative sprints',
    summary:
      'Ideal for growing Indian businesses needing consistent Social Media Management, Content Creation, Graphic Design, and Reels editing.',
    bestFor: 'Local businesses, clinics, boutiques, and early-stage D2C brands.',
    included: [
      'Full management of Instagram, LinkedIn & Facebook',
      '16 custom creatives/month (Reels edits + Graphic Design posts)',
      'English & Hinglish copywriting + festive campaign creatives',
      'Monthly growth & engagement analytics report',
    ],
  },
  {
    id: 'full-funnel',
    name: 'Full-Funnel Performance & Video',
    tag: 'Most Popular · Leads, Video, UGC & Web',
    startingRate: '₹75,000 / mo',
    cadence: 'Bi-weekly optimization & creative refresh sprints',
    summary:
      'Our flagship India growth retainer combining Lead Generation, Landing Pages, Video Shoot & Editing, UGC Ads, and AI Video creation.',
    bestFor: 'Scaling D2C brands, real estate projects, edtech, and B2B companies.',
    included: [
      'Meta, Google Search & YouTube Lead Generation management',
      'Dedicated high-converting Landing Pages + WhatsApp CRM sync',
      'Monthly Video Shoot / Edit + 8–12 UGC & AI Video ad variations',
      'Performance Graphic Design + A/B creative testing every week',
      'Live CPL, ROAS & pipeline dashboard',
    ],
  },
  {
    id: 'scale-partner',
    name: 'Pan-India Scale Partner',
    tag: 'All 9 Services · Custom Enterprise Scope',
    startingRate: '₹1,60,000+ / mo',
    cadence: 'Embedded daily pod across Mumbai, Bengaluru & NCR',
    summary:
      'Complete digital marketing department covering Website Development, multi-city Lead Gen, Studio Shoots, Creator UGC, AI localization, and Social.',
    bestFor: 'Funded startups, multi-city enterprises, and national consumer brands.',
    included: [
      'All 9 services available inside one dedicated multi-specialist pod',
      'Custom Website / Shopify Plus builds & ongoing CRO testing',
      'Monthly studio video production + regional-language AI video ads',
      'Pan-India creator UGC sourcing with full commercial usage rights',
      'Dedicated account director & weekly founder/CMO reviews',
    ],
  },
];

export const AGENCY_FAQS: AgencyFaq[] = [
  {
    question: 'Do you handle both on-location video shoots and remote UGC/AI video?',
    answer:
      'Yes. Our production crews run physical shoots in Mumbai, Bengaluru, and Delhi NCR (and travel across India for projects), while our UGC creator network and AI video studio serve brands nationwide with 5–14 day turnarounds.',
  },
  {
    question: 'Is ad spend included in your monthly retainer pricing?',
    answer:
      'No—your Meta, Google, and YouTube ad budgets are paid directly from your own ad account to the platforms so you have 100% billing transparency and GST invoicing.',
  },
  {
    question: 'Can we hire RYN for a one-time Website, Landing Page, or Video Shoot project?',
    answer:
      'Yes. While most clients partner with us on monthly growth retainers, we also deliver standalone Website Development, Landing Pages Creation, Brand Identity, and Commercial Shoot sprints.',
  },
  {
    question: 'How do you prevent junk leads in Indian Lead Generation campaigns?',
    answer:
      'We combine dedicated fast-loading landing pages, OTP or WhatsApp verification, qualifying dropdown questions, and negative-keyword/placement exclusions so your sales team only speaks with genuine prospects.',
  },
];
