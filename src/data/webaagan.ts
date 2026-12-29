export const BRAND = {
  name: "WebAagan",
  tagline: "WEBSITES FOR BUSINESS",
  phoneDisplay: "+977 984-9809355",
  phoneShort: "984-9809355",
  phoneTel: "+9779849809355",
  whatsappNumber: "9779849809355",
  email: "webaagan@gmail.com",
  location: "Kohalpur, Banke, Nepal",
  founderPortfolio: "https://rajansharma.info.np/",
  socials: [
    { name: "Facebook", handle: "@webaagan", href: "https://www.facebook.com/profile.php?id=61595312536743" },
    { name: "Instagram", handle: "@webaagan", href: "https://www.instagram.com/webaagan/" },
    { name: "TikTok", handle: "@web.aagan", href: "https://www.tiktok.com/@web.aagan" },
    { name: "Threads", handle: "@webaagan", href: "https://www.threads.com/@webaagan" },
    { name: "YouTube", handle: "@webaagan", href: "https://www.youtube.com/@webaagan" },
    { name: "LinkedIn", handle: "@webaagan", href: "https://www.linkedin.com/company/webaagan/" },
  ],
} as const;

export function buildWhatsAppUrl(message?: string): string {
  if (!message) return `https://wa.me/${BRAND.whatsappNumber}`;
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export interface ProjectCase {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  filterKey: "live" | "showcase";
  url: string;
  liveUrl?: string;
  location: string;
  highlight: string;
  statusLabel: string;
  tags: string[];
  summary: string;
  goal: string;
  solution: string;
  outcome: string;
  image: string;
  mobileImage: string;
  service: string;
  features: string[];
}

export const PROJECTS: ProjectCase[] = [
  {
    slug: "ambikeshori-travels",
    title: "Ambikeshori Tour & Travels",
    shortTitle: "Ambikeshori",
    category: "Travel Website",
    filterKey: "live",
    url: "ambikeshoritravels.com",
    liveUrl: "https://ambikeshoritravels.com/",
    location: "Nepalgunj, Banke",
    highlight: "Live · Tour Packages & WhatsApp",
    statusLabel: "Live Site",
    tags: ["Travel Website", "Tour Packages", "WhatsApp Booking"],
    summary:
      "Fast, mobile-first travel agency website showcasing Western Nepal jungle safaris, tour packages, vehicle rentals, and direct WhatsApp trip booking.",
    goal: "Ambikeshori Tour & Travels needed a trustworthy digital storefront in Nepalgunj where travelers could browse Bardia & Western Nepal packages and inquire directly without digging through social posts.",
    solution:
      "WebAagan designed and launched a clean, fast-loading travel website with curated tour itineraries, clear phone/WhatsApp call-to-action buttons, language support, and local SEO for Banke and Western Nepal.",
    outcome:
      "Travelers now explore packages seamlessly on mobile 4G and send direct booking inquiries straight to the agency’s WhatsApp and reservation desk.",
    image: "/assets/work-ambikeshori.jpg",
    mobileImage: "/assets/work-ambikeshori-mobile.jpg",
    service: "Business Website",
    features: [
      "Tour Packages & Safari Showcase",
      "Direct 1-Tap WhatsApp & Call Booking",
      "Fast Mobile-First Navigation",
      "Google Search & Local Banke SEO",
    ],
  },
  {
    slug: "banau-store",
    title: "BANAU Luxury Store",
    shortTitle: "BANAU Store",
    category: "E-Commerce Store",
    filterKey: "live",
    url: "banau.com.np",
    liveUrl: "https://banau.com.np/",
    location: "Nepal",
    highlight: "Live · Full Online Shopping Store",
    statusLabel: "Live Site",
    tags: ["E-Commerce", "Cart & Search", "Light / Dark UI"],
    summary:
      "Editorial luxury fashion, capsules, and footwear e-commerce storefront featuring smart product search, wishlist, shopping cart, and seamless dark/light shopping.",
    goal: "BANAU wanted an unmistakable modern e-commerce brand experience in Nepal that felt like an international luxury label while remaining effortless on smartphones.",
    solution:
      "We engineered a responsive storefront with clean product discovery, smart search, wishlist & bag flows, category curation, and crisp editorial photography framing.",
    outcome:
      "Customers browse collections across footwear, clothing, and accessories smoothly on any device with instant checkout and direct support.",
    image: "/assets/work-banau.jpg",
    mobileImage: "/assets/work-banau-mobile.jpg",
    service: "Online Store",
    features: [
      "Full Apparel & Footwear Storefront",
      "Smart Product Search & Filters",
      "Wishlist & Shopping Cart System",
      "Light & Dark Mode Support",
    ],
  },
  {
    slug: "bheri-dental-clinic",
    title: "Bheri Dental Clinic",
    shortTitle: "Bheri Dental",
    category: "Clinic Website",
    filterKey: "showcase",
    url: "bheridentalclinic.com.np",
    location: "B.P. Chowk, Nepalgunj",
    highlight: "7 Pages · 1-Tap WhatsApp Book",
    statusLabel: "Completed",
    tags: ["Clinic Website", "12 Services", "WhatsApp Book"],
    summary:
      "Complete 7-page specialist orthodontics & family dental clinic website led by Dr. Dev Raj Neupane, featuring an above-the-fold Quick Book bar, 12 interactive treatment drawers, and Google Maps.",
    goal: "Patients searching Google for dental care and braces in Nepalgunj needed clear doctor credentials, treatment explanations, clinic timings, and a friction-free way to book on WhatsApp.",
    solution:
      "WebAagan built a warm, high-trust 7-page clinical website with Quick WhatsApp Booking, interactive service drawers, braces/aligners comparison, live Google Map embed, and a sticky mobile Call/Book/WhatsApp bar.",
    outcome:
      "Patients can inspect all 12 treatments, verify NMC credentials, get directions, and send a pre-filled WhatsApp appointment in two taps.",
    image: "/assets/work-bheri-dental.jpg",
    mobileImage: "/assets/work-bheri-dental-mobile.jpg",
    service: "Hotel / Clinic Site",
    features: [
      "7-Page Complete Clinic Architecture",
      "Above-the-Fold Quick WhatsApp Booking",
      "12 Interactive Treatment Drawers",
      "Live Google Maps & Sticky Mobile Bar",
    ],
  },
  {
    slug: "bee-group-nepal",
    title: "BEE Group Nepal",
    shortTitle: "BEE Group",
    category: "Bilingual NGO Portal",
    filterKey: "showcase",
    url: "beegroup.org.np",
    location: "Nepalgunj-12, Banke",
    highlight: "EN / नेपाली Bilingual Portal",
    statusLabel: "Completed",
    tags: ["NGO Portal", "EN / नेपाली", "Projects & Docs"],
    summary:
      "Institutional web portal for Bheri Environmental Excellence Group serving Lumbini, Karnali, and Sudurpaschim with English/Nepali switching, field projects, tenders, careers, and downloadable reports.",
    goal: "BEE Group needed a structured, transparent institutional website for international partners, donors, and local communities to explore 26+ years of field impact and procurement notices.",
    solution:
      "We crafted a clean bilingual portal featuring dedicated templates for projects, team, board members, partners, careers, procurement, downloads, and a custom staff-friendly CMS importer.",
    outcome:
      "Donors, staff, and community members easily access reports, open tenders, and field stories in both English and Nepali.",
    image: "/assets/work-bee-group.jpg",
    mobileImage: "/assets/work-bee-group-mobile.jpg",
    service: "Business Website",
    features: [
      "Full English & नेपाली Bilingual UI",
      "Field Projects, Gallery & Impact Stats",
      "Procurement, Careers & PDF Downloads",
      "Staff Training & Easy Content Updates",
    ],
  },
  {
    slug: "bmw-tours-travels",
    title: "Best Mid West Tours & Travels",
    shortTitle: "BMW Travels",
    category: "Travel Website",
    filterKey: "live",
    url: "bmwtoursandtravels.com",
    liveUrl: "https://bmwtoursandtravels.com/",
    location: "Kohalpur, Banke",
    highlight: "Live · Multi-Currency Travel Site",
    statusLabel: "Live Site",
    tags: ["Travel Website", "Multi-Currency", "Rara & Bardia"],
    summary:
      "Modern travel & destination discovery website for Best Mid West Tours & Travels in Kohalpur, showcasing curated Mid-Western Nepal itineraries with USD currency switching and instant WhatsApp support.",
    goal: "Serving domestic and international travelers since 2013 AD, Best Mid West Tours wanted a crisp modern platform to present Rara Lake, Bardia, and Western Nepal trips professionally.",
    solution:
      "WebAagan built a visually engaging travel platform with destination cards, package details, multi-currency display, Plan-a-Trip CTA, and floating WhatsApp support.",
    outcome:
      "Travelers across Nepal and abroad discover Mid-Western Nepal tour packages easily and initiate trip planning directly from mobile or desktop.",
    image: "/assets/work-bmw.jpg",
    mobileImage: "/assets/work-bmw-mobile.jpg",
    service: "Business Website",
    features: [
      "Curated Destination & Package Pages",
      "Multi-Currency Display (NPR / USD)",
      "Floating WhatsApp & Plan-a-Trip CTA",
      "Responsive Desktop & Mobile Design",
    ],
  },
  {
    slug: "nexzen-restro-pos",
    title: "NexZen Restro & POS",
    shortTitle: "NexZen Restro",
    category: "Restaurant & POS App",
    filterKey: "live",
    url: "restrofrontend-bice.vercel.app",
    liveUrl: "https://restrofrontend-bice.vercel.app/",
    location: "Nepal",
    highlight: "Full-Stack Restaurant & POS",
    statusLabel: "Live Demo",
    tags: ["Next.js + Node.js", "Table Booking", "KOT & POS"],
    summary:
      "Full-stack restaurant storefront and operations platform featuring digital menu, table booking, floor plan management, kitchen order tickets (KOT), POS billing, and inventory.",
    goal: "Restaurants and cafes need both an appetizing customer-facing storefront for table reservations and a sub-second internal engine for KOT, billing, and stock tracking.",
    solution:
      "Engineered with Next.js, TypeScript, Node.js, Express, and PostgreSQL (Prisma) combining an editorial bilingual dining site with full POS & restaurant operations.",
    outcome:
      "Diners browse menus and reserve tables effortlessly on mobile while staff manage floor tables, kitchen tickets, and billing in real time.",
    image: "/assets/work-restroos.jpg",
    mobileImage: "/assets/work-restroos-mobile.jpg",
    service: "Online Store",
    features: [
      "Bilingual Restaurant Website & Digital Menu",
      "Online Table Reservation & Event Inquiries",
      "Full-Stack KOT, POS Billing & Inventory",
      "Next.js, React, Node.js & PostgreSQL Stack",
    ],
  },
  {
    slug: "peoples-model-college",
    title: "People's Model College",
    shortTitle: "People's College",
    category: "College Website",
    filterKey: "showcase",
    url: "peoplescollege.vercel.app",
    liveUrl: "https://peoplescollege.vercel.app/",
    location: "Kohalpur-10, Banke",
    highlight: "College · Admissions & Results",
    statusLabel: "Showcase",
    tags: ["Education", "Admissions", "EN / नेपाली"],
    summary:
      "Academic portal for People's Model College of Science & Technology in Kohalpur offering CTEVT-affiliated Diploma in Pharmacy with notices, results, curriculum, and admission inquiries.",
    goal: "Prospective pharmacy students and parents across Banke and Western Nepal needed clear program eligibility, lab details, notices, and direct online admission inquiries.",
    solution:
      "WebAagan crafted a high-trust bilingual college website with dedicated Program, Curriculum, Notices, Results, Gallery, and instant Admission Inquiry flows.",
    outcome:
      "Students and parents access admission deadlines, merit results, and direct office contacts cleanly from any mobile device.",
    image: "/assets/work-peoples-college.jpg",
    mobileImage: "/assets/work-peoples-college-mobile.jpg",
    service: "Business Website",
    features: [
      "Academic Programs & Curriculum Architecture",
      "Notices, Merit Lists & Results Section",
      "EN / नेपाली Bilingual & Dark Mode Support",
      "Direct Admission Inquiry & Contact Desk",
    ],
  },
  {
    slug: "gangamala-polyclinic",
    title: "Gangamala Polyclinic",
    shortTitle: "Gangamala Clinic",
    category: "Polyclinic Website",
    filterKey: "showcase",
    url: "gangamalapoly.vercel.app",
    liveUrl: "https://gangamalapoly.vercel.app/",
    location: "Birendranagar, Surkhet",
    highlight: "Multi-Specialty OPD · Surkhet",
    statusLabel: "Showcase",
    tags: ["Healthcare", "OPD Booking", "Surkhet"],
    summary:
      "Multi-specialty polyclinic website for Gangamala Polyclinic Pvt. Ltd. on Jumla Road, Surkhet featuring specialist OPD schedules, diagnostics (Lab, USG, ECG, X-Ray), and instant OPD booking.",
    goal: "Patients across Surkhet and Karnali Province needed quick clarity on visiting specialists, diagnostic services, reception phone numbers, and OPD consultation booking.",
    solution:
      "Designed a warm, accessible healthcare site with clear doctor listings, diagnostic capabilities, EN/NP switching, and above-the-fold Book OPD & Call actions.",
    outcome:
      "Families verify visiting specialist dates and book OPD visits directly without waiting on hold.",
    image: "/assets/work-gangamala.jpg",
    mobileImage: "/assets/work-gangamala-mobile.jpg",
    service: "Hotel / Clinic Site",
    features: [
      "Specialist OPD & Visiting Doctor Directory",
      "Diagnostics, Lab & Pharmacy Overview",
      "1-Tap OPD Booking & Reception Call Bar",
      "Bilingual EN / नेपाली Support",
    ],
  },
  {
    slug: "chhinchu-paradise-montessori",
    title: "Chhinchu Paradise Montessori",
    shortTitle: "Chhinchu Montessori",
    category: "Montessori School",
    filterKey: "showcase",
    url: "cpmsurkhet.vercel.app",
    liveUrl: "https://cpmsurkhet.vercel.app/",
    location: "Chhinchu, Surkhet",
    highlight: "Montessori School · Surkhet",
    statusLabel: "Showcase",
    tags: ["School Website", "Admissions", "Surkhet"],
    summary:
      "Warm, parent-friendly early childhood school website for Chhinchu Paradise Montessori in Bheriganga-10, Surkhet showcasing campus facilities, programs, updates, and admission inquiries.",
    goal: "Parents in Chhinchu and Surkhet wanted a clear window into Montessori learning programs, campus safety, and easy admission contact before visiting.",
    solution:
      "Built a welcoming, mobile-first school site with structured program highlights, campus gallery, parent updates, and direct Apply Now inquiry buttons.",
    outcome:
      "Parents explore early-childhood programs effortlessly on mobile and contact admissions in one tap.",
    image: "/assets/work-cpmsurkhet.jpg",
    mobileImage: "/assets/work-cpmsurkhet-mobile.jpg",
    service: "Business Website",
    features: [
      "Early-Childhood Program & Lab Highlights",
      "Campus Gallery & School Updates Hub",
      "1-Tap Admission Inquiry & Phone Access",
      "Fast Mobile-First Responsive Layout",
    ],
  },
  {
    slug: "ali-mobile-center",
    title: "Ali Mobile Center & Apple Fix",
    shortTitle: "Ali Mobile",
    category: "Mobile & Repair Shop",
    filterKey: "showcase",
    url: "alimobile-chi.vercel.app",
    liveUrl: "https://alimobile-chi.vercel.app/",
    location: "Gulariya, Bardiya",
    highlight: "Flagship Retail & Repair · Bardiya",
    statusLabel: "Showcase",
    tags: ["Retail Shop", "WhatsApp Price", "Bardiya"],
    summary:
      "Sleek dark-editorial smartphone retail and Apple repair website for Ali Mobile Center in Gulariya, Bardiya with flagship lineup showcase, repair counter details, and instant WhatsApp pricing.",
    goal: "Local smartphone buyers in Bardiya needed a trustworthy online catalog showing genuine NTA-approved stock, repair services, and instant today's price quotes.",
    solution:
      "Crafted a high-contrast retail storefront with featured flagship models, repair counter breakdown, store timings, and floating WhatsApp counter chat.",
    outcome:
      "Shoppers check featured models and ask today's price on WhatsApp directly from their phones.",
    image: "/assets/work-ali-mobile.jpg",
    mobileImage: "/assets/work-ali-mobile-mobile.jpg",
    service: "Online Store",
    features: [
      "Flagship Smartphone Catalog Showcase",
      "Precision Apple & Mobile Repair Section",
      "Instant WhatsApp 'Ask Today's Price' Flow",
      "High-Contrast Mobile-First Storefront",
    ],
  },
  {
    slug: "himchuli-guest-house",
    title: "Himchuli Guest House",
    shortTitle: "Himchuli Stay",
    category: "Hospitality Website",
    filterKey: "showcase",
    url: "himchuli-one.vercel.app",
    liveUrl: "https://himchuli-one.vercel.app/",
    location: "Bandipur, Tanahun",
    highlight: "Hospitality & Direct Stay Booking",
    statusLabel: "Showcase",
    tags: ["Guest House", "Rooms & Gallery", "Direct Book"],
    summary:
      "Scenic mountain-view hospitality website for Himchuli Guest House in Bandipur featuring room categories, local experiences, photo gallery, and direct commission-free stay booking.",
    goal: "Independent hotels and guest houses lose heavy commissions to booking aggregators when travelers cannot explore rooms and book directly online.",
    solution:
      "Built a full-bleed editorial hospitality website highlighting Himalayan views, room rates, curated Bandipur experiences, and direct Book Your Stay CTAs.",
    outcome:
      "Domestic and international travelers explore rooms visually and send direct room bookings with zero OTA commission.",
    image: "/assets/work-himchuli.jpg",
    mobileImage: "/assets/work-himchuli-mobile.jpg",
    service: "Hotel / Clinic Site",
    features: [
      "Editorial Full-Bleed Hospitality Hero",
      "Room Categories, Gallery & Local Experiences",
      "Direct Commission-Free Stay Booking",
      "Tuned for Domestic & International Guests",
    ],
  },
  {
    slug: "g2-royal-salon",
    title: "G2 Royal Unisex Salon & Academy",
    shortTitle: "G2 Royal Salon",
    category: "Salon & Academy",
    filterKey: "showcase",
    url: "g2royalunisexsalon.vercel.app",
    liveUrl: "https://g2royalunisexsalon.vercel.app/",
    location: "Bafal, Kathmandu",
    highlight: "Luxury Salon & Beauty Academy",
    statusLabel: "Showcase",
    tags: ["Salon & Spa", "Training Academy", "Booking"],
    summary:
      "Luxury black-and-gold salon and beauty training academy website in Bafal, Kathmandu presenting hair & grooming services, hands-on training courses, gallery, and instant appointment booking.",
    goal: "G2 Royal needed a refined digital presence that appeals equally to everyday salon clients and prospective beauty academy students.",
    solution:
      "Created an unmistakable dark-luxury editorial interface with dual Services & Academy architecture, opening hours, Google Maps directions, and WhatsApp booking.",
    outcome:
      "Clients book appointments and inquire about beauty training batches directly from mobile.",
    image: "/assets/work-g2royal.jpg",
    mobileImage: "/assets/work-g2royal-mobile.jpg",
    service: "Business Website",
    features: [
      "Dark-Luxury Editorial Brand Aesthetic",
      "Dual Salon Services & Training Academy Flows",
      "1-Tap Appointment Booking & Directions",
      "Floating WhatsApp Concierge Button",
    ],
  },
];

export const CLIENT_WALL = [
  { abbr: "AT", name: "Ambikeshori Travels", loc: "Nepalgunj", accent: "" },
  { abbr: "BN", name: "BANAU Store", loc: "Nepal", accent: "cl-emerald" },
  { abbr: "BM", name: "Best Mid West Tours", loc: "Kohalpur", accent: "cl-orange" },
  { abbr: "BD", name: "Bheri Dental Clinic", loc: "Nepalgunj", accent: "cl-emerald" },
  { abbr: "BG", name: "BEE Group Nepal", loc: "Banke", accent: "" },
  { abbr: "WA", name: "Your Business Next", loc: "All Nepal", accent: "cl-orange" },
] as const;

export interface ClientFocusItem {
  key: string;
  label: string;
  eyebrow: string;
  title: string;
  benefits: string[];
  ctaLabel: string;
  servicePick: string;
  timeline: string;
  image: string;
  badge: string;
  mockName: string;
  mockSub: string;
  mockBtn: string;
}

export const CLIENT_FOCUS_TABS: ClientFocusItem[] = [
  {
    key: "travel",
    label: "Travel",
    eyebrow: "For Travel & Tour Agencies",
    title: "Turn trip researchers into direct WhatsApp bookings.",
    benefits: [
      "Curated tour packages, itineraries & destination photos",
      "Multi-currency support & instant WhatsApp inquiry buttons",
      "Google Search visibility for Western Nepal, Rara & Bardia tours",
    ],
    ctaLabel: "Build My Travel Website",
    servicePick: "Business Website",
    timeline: "Launch in 10–14 days",
    image: "/assets/work-ambikeshori.jpg",
    badge: "Live Travel UI",
    mockName: "Ambikeshori & BMW Travels",
    mockSub: "Packages · Multi-Currency · WhatsApp",
    mockBtn: "Plan Trip on WhatsApp",
  },
  {
    key: "shop",
    label: "E-Commerce",
    eyebrow: "For Online Stores & Brands",
    title: "Sell products 24/7 with an unforgettable storefront.",
    benefits: [
      "Clean product catalog, smart search, wishlist & shopping cart",
      "eSewa, Khalti, Fonepay & Cash-on-Delivery order flows",
      "Fast mobile checkout tailored for Nepal’s smartphone shoppers",
    ],
    ctaLabel: "Build My Online Store",
    servicePick: "Online Store",
    timeline: "Launch in 2–3 weeks",
    image: "/assets/work-banau.jpg",
    badge: "Live E-Commerce",
    mockName: "BANAU Online Store",
    mockSub: "Catalog · Search · Cart & Checkout",
    mockBtn: "Shop Collection",
  },
  {
    key: "clinic",
    label: "Clinics",
    eyebrow: "For Dental & Medical Clinics",
    title: "Help local patients trust your doctors and book in two taps.",
    benefits: [
      "Clear treatment listings, doctor NMC credentials & clinic hours",
      "Above-the-fold Quick Book bar straight to clinic WhatsApp",
      "Live Google Maps directions & mobile Call/Book/WhatsApp dock",
    ],
    ctaLabel: "Build My Clinic Website",
    servicePick: "Hotel / Clinic Site",
    timeline: "Launch in 10–14 days",
    image: "/assets/work-bheri-dental.jpg",
    badge: "7-Page Clinic UI",
    mockName: "Bheri Dental Clinic",
    mockSub: "12 Services · Quick Book · Google Maps",
    mockBtn: "Book Appointment",
  },
  {
    key: "ngo",
    label: "NGOs & Schools",
    eyebrow: "For NGOs, Schools & Institutions",
    title: "Present your impact, notices & reports with full clarity.",
    benefits: [
      "English & नेपाली bilingual interface for communities and donors",
      "Organized field projects, photo galleries, tenders & PDF downloads",
      "Simple admin workflow so your staff can post updates easily",
    ],
    ctaLabel: "Build Institutional Portal",
    servicePick: "Business Website",
    timeline: "Launch in 2–3 weeks",
    image: "/assets/work-bee-group.jpg",
    badge: "EN / नेपाली Portal",
    mockName: "BEE Group Nepal",
    mockSub: "Projects · Notices · Reports Hub",
    mockBtn: "Explore Projects",
  },
  {
    key: "hotel",
    label: "Hotels & Local",
    eyebrow: "For Hotels, Resorts & Local Businesses",
    title: "Show up on Google Maps and capture direct calls without commissions.",
    benefits: [
      "High-impact room/service gallery, clear pricing & location pin",
      "One-tap WhatsApp booking & direct phone call buttons",
      "Fast loading on Nepali 4G with zero messy templates",
    ],
    ctaLabel: "Build My Business Website",
    servicePick: "Hotel / Clinic Site",
    timeline: "Launch in 7–14 days",
    image: "/assets/work-bmw.jpg",
    badge: "Direct Inquiries",
    mockName: "Your Business Courtyard",
    mockSub: "Gallery · Services · Google Maps",
    mockBtn: "Book on WhatsApp",
  },
];

export interface VerifiedOutcome {
  lead: boolean;
  slug: string;
  tag: string;
  liveUrl?: string;
  domain: string;
  headline: string;
  summary: string;
  deliverables: string[];
  initials: string;
  name: string;
  role: string;
  avatarClass: string;
}

export const VERIFIED_OUTCOMES: VerifiedOutcome[] = [
  {
    lead: true,
    slug: "ambikeshori-travels",
    tag: "Live Travel Site",
    liveUrl: "https://ambikeshoritravels.com/",
    domain: "ambikeshoritravels.com",
    headline: "Western Nepal tour packages structured for instant 4G mobile inquiry",
    summary:
      "Replaced scattered social posts with a fast-loading travel storefront featuring Bardia & regional safari packages, clear itineraries, and 1-tap WhatsApp trip planning.",
    deliverables: ["Tour Packages", "WhatsApp Inquiry", "Local SEO"],
    initials: "AT",
    name: "Ambikeshori Tour & Travels",
    role: "Nepalgunj, Banke · Live Production Site",
    avatarClass: "",
  },
  {
    lead: false,
    slug: "banau-store",
    tag: "Live E-Commerce",
    liveUrl: "https://banau.com.np/",
    domain: "banau.com.np",
    headline: "Full online fashion & footwear storefront with smart search and cart",
    summary:
      "Engineered a responsive Nepali e-commerce storefront with category curation, wishlist, shopping bag, and light/dark browsing tuned for smartphones.",
    deliverables: ["Product Search", "Cart & Wishlist", "Mobile Checkout"],
    initials: "BN",
    name: "BANAU Luxury Store",
    role: "Nepal · Live E-Commerce Store",
    avatarClass: "av-emerald",
  },
  {
    lead: false,
    slug: "bee-group-nepal",
    tag: "Bilingual Portal",
    domain: "beegroup.org.np",
    headline: "English & नेपाली institutional hub for 26+ years of field impact",
    summary:
      "Organized projects, procurement tenders, careers, and downloadable reports into a clear bilingual portal built for donors, staff, and local communities.",
    deliverables: ["EN / नेपाली Toggle", "Tenders & Docs", "Staff-Friendly CMS"],
    initials: "BG",
    name: "BEE Group Nepal",
    role: "Nepalgunj-12, Banke · Institutional Build",
    avatarClass: "",
  },
];

export const NPR_PACKAGES = [
  {
    key: "starter",
    badge: "Starter · 4–7 Pages",
    featured: false,
    title: "Business Starter Website",
    price: "From Rs. 14,999",
    priceUsd: "From $199",
    priceNote: "Template WordPress Theme · 1st-yr Domain & Hosting",
    summary:
      "Ideal entry package for local clinics, travel agencies, hotels & shops across Nepal & worldwide.",
    features: [
      "4–7 pages built on a clean WordPress template theme",
      "1st-year domain & shared hosting included (renewal Yr 2+)",
      "Mobile-first responsive layout & clean speed setup",
      "Google Search Console & basic SEO setup",
      "Google Maps pin + 1-tap WhatsApp & call",
      "Custom branded Link-in-Bio (Linktree) & SSL",
    ],
    cta: "Choose Starter",
    serviceQuery: "Business Website",
  },
  {
    key: "growth",
    badge: "Most Popular · 8–14 Pages",
    featured: true,
    title: "Multi-Page Growth Website",
    price: "Starting Rs. 29,999",
    priceUsd: "Starting $349",
    priceNote: "Custom WordPress Theme · 1st-yr Domain & Hosting",
    summary:
      "Best for growing clinics, schools, travel companies, hotels & NGOs needing bespoke design and deeper SEO.",
    features: [
      "8–14 pages with a Custom WordPress Theme",
      "1st-year domain & hosting included (renewal Yr 2+)",
      "EN / नेपाली bilingual language switcher",
      "90+ PageSpeed, Search Console & local/global SEO",
      "Booking/quote forms, Google Maps & custom Linktree",
      "Business email setup & launch in 10–14 days",
    ],
    cta: "Choose Growth",
    serviceQuery: "Hotel / Clinic Site",
  },
  {
    key: "commerce",
    badge: "E-Commerce / Custom",
    featured: false,
    title: "Online Store or Next.js Site",
    price: "From Rs. 39,999",
    priceUsd: "From $499",
    priceNote: "Custom WordPress Store or Next.js Frontend Site",
    summary:
      "For online stores, showrooms, NGOs & brands needing product catalogs or ultra-fast Next.js architecture.",
    features: [
      "Custom WordPress / WooCommerce or Next.js Frontend",
      "1st-year domain & hosting included (renewal Yr 2+)",
      "Product catalog, smart search & easy admin updates",
      "Cash-on-Delivery & WhatsApp / email order alerts",
      "EN / नेपाली bilingual, 90+ PageSpeed, SEO & Linktree",
      "Payment gateways & full-stack apps quoted separately",
    ],
    cta: "Choose Store / Custom",
    serviceQuery: "Online Store",
  },
] as const;

export const PACKAGE_ADDONS = [
  {
    title: "Online Payment Gateway",
    price: "From Rs. 15,000+",
    priceUsd: "From $149+",
    desc: "eSewa, Khalti, Fonepay, Stripe or card checkout integration (excludes bank/provider merchant fees).",
  },
  {
    title: "Full-Stack Custom Web App",
    price: "From Rs. 55,000+",
    priceUsd: "From $699+",
    desc: "Custom Next.js, React & Node.js backend with database, auth & admin dashboard.",
  },
  {
    title: "Monthly Care Plan",
    price: "Rs. 1,500–2,500 / mo",
    priceUsd: "$29–$49 / mo",
    desc: "Regular backups, photo & price updates, security checks & WhatsApp support.",
  },
] as const;

export const FAQS = [
  {
    q: "What is included in the Rs. 14,999 Starter package?",
    a: "4–7 pages built on a clean WordPress template theme, 1st-year domain & shared hosting (annual renewal applies from Year 2), mobile-first responsive design, Google Search Console & basic SEO, Google Maps pin, 1-tap WhatsApp/call buttons, SSL, and a custom branded Link-in-Bio (Linktree).",
  },
  {
    q: "Is online payment integration included in Rs. 39,999?",
    a: "The Rs. 39,999 E-Commerce / Custom package covers a Custom WordPress / WooCommerce store or Next.js frontend site with Cash-on-Delivery and WhatsApp/email order alerts. Online payment gateways (eSewa, Khalti, Fonepay, cards) start from Rs. 15,000+ (excluding bank/provider merchant fees), and full-stack Next.js/React/Node.js custom apps start from Rs. 55,000+.",
  },
  {
    q: "Do you work with international clients as well as local Nepali businesses?",
    a: "Yes — we focus strongly on Banke, Bardiya, and Surkhet, serve businesses across all of Nepal in NPR, and build websites for international clients quoted in USD.",
  },
  {
    q: "What happens after the 1st year for domain & hosting?",
    a: "1st-year domain and hosting are included in every package. From Year 2 onward, standard annual domain & hosting renewal applies (typically Rs. 6,000–10,000/yr), with optional monthly care plans if you want ongoing updates.",
  },
] as const;
