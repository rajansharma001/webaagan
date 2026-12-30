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
    highlight: "Live · Fleet, Flights & Tour Packages",
    statusLabel: "Live Client",
    tags: ["Travel Website", "Tour Packages", "WhatsApp"],
    summary:
      "Production travel agency website featuring destinations, tour packages, fleet & flights overview, recent trips, feedback, Google Maps, and WhatsApp contact.",
    goal: "Ambikeshori Tour & Travels needed a clear website in Nepalgunj to show their destinations, tour packages, and vehicle/flight services.",
    solution:
      "Built a fast responsive travel site with Destinations, Tour Packages, Recent Trips, Services, Feedback, Google Maps, and direct phone/WhatsApp links.",
    outcome:
      "Travelers browse packages and contact the agency directly via WhatsApp, phone, or email.",
    image: "/assets/work-ambikeshori.webp",
    mobileImage: "/assets/work-ambikeshori-mobile.webp",
    service: "Business Website",
    features: [
      "Destinations, Tour Packages & Recent Trips",
      "Fleet, Flights & Services Pages",
      "Direct WhatsApp, Phone & Google Maps",
      "Client Feedback & Contact Forms",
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
    highlight: "Live · Apparel & Footwear Store",
    statusLabel: "Live Client",
    tags: ["E-Commerce", "Cart & Wishlist", "Dark / Light"],
    summary:
      "Online fashion storefront for Banau Clothing featuring Clothing, Footwear, and Accessories categories, account login, wishlist, shopping cart, and dark/light theme toggle.",
    goal: "Banau Clothing wanted a clean, modern online store for footwear, apparel, and accessories tailored for mobile and desktop shoppers.",
    solution:
      "Built a custom WooCommerce storefront with category browsing, customer accounts, wishlist, shopping cart, and light/dark mode toggle.",
    outcome:
      "Shoppers browse collections, save favorites to their wishlist, and place orders online.",
    image: "/assets/work-banau.webp",
    mobileImage: "/assets/work-banau-mobile.webp",
    service: "Online Store",
    features: [
      "Clothing, Footwear & Accessories Catalog",
      "Customer Account, Wishlist & Shopping Cart",
      "Light & Dark Theme Toggle",
      "Direct Phone & Email Support",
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
    statusLabel: "Live Client",
    tags: ["Travel Website", "Multi-Currency", "WhatsApp"],
    summary:
      "Travel agency website in Kohalpur showcasing tour packages, destinations, air ticketing, vehicle rentals, blog, multi-currency pricing, Google Maps, and WhatsApp trip quotes.",
    goal: "Best Mid West Tours & Travels needed a modern travel site in Kohalpur to present tour packages, air ticketing, and vehicle rentals clearly.",
    solution:
      "Built a responsive travel portal with Packages, Destinations, Blog, Plan A Trip flow, NPR/USD currency display, Google Maps, and WhatsApp quote links.",
    outcome:
      "Domestic and international travelers browse packages and request custom trip quotes directly on WhatsApp.",
    image: "/assets/work-bmw.webp",
    mobileImage: "/assets/work-bmw-mobile.webp",
    service: "Business Website",
    features: [
      "Tour Packages, Destinations & Blog",
      "Air Ticketing & Vehicle Rentals",
      "Multi-Currency Display (NPR / USD)",
      "Plan A Trip, Google Maps & WhatsApp",
    ],
  },
  {
    slug: "webaagan-dental-care",
    title: "WebAagan Dental Care",
    shortTitle: "Dental Demo",
    category: "Clinic Website Demo",
    filterKey: "showcase",
    url: "bd.rajansharma.info.np",
    liveUrl: "https://bd.rajansharma.info.np/",
    location: "Kathmandu (Sample Demo)",
    highlight: "7-Page Clinic Website Demo",
    statusLabel: "Website Demo",
    tags: ["Clinic Demo", "12 Services", "WhatsApp Book"],
    summary:
      "7-page dental clinic website demo with an above-the-fold appointment form, 12 treatment listings, orthodontics EMI info, sample doctor profile, FAQs, Google Maps link, and sticky mobile Call / Book / WhatsApp bar.",
    goal: "Show how a dental or medical clinic can present treatments, doctor info, and easy phone or WhatsApp appointment booking.",
    solution:
      "Built a 7-page sample clinic website with Quick Appointment form, 12 treatment details, orthodontics overview, FAQs, Google Maps link, and mobile Call, Book Visit, and WhatsApp buttons.",
    outcome:
      "Interactive live demo ready to customize for any dental or medical clinic.",
    image: "/assets/work-webaagan-dental.webp",
    mobileImage: "/assets/work-webaagan-dental-mobile.webp",
    service: "Hotel / Clinic Site",
    features: [
      "7-Page Dental Clinic Layout",
      "Above-the-Fold Appointment Form",
      "12 Services, Orthodontics & FAQs",
      "Google Maps & Mobile Action Bar",
    ],
  },
  {
    slug: "bee-group-nepal",
    title: "BEE Group Nepal",
    shortTitle: "BEE Group",
    category: "Bilingual NGO Demo",
    filterKey: "showcase",
    url: "beegroup.org.np",
    location: "Nepalgunj, Banke",
    highlight: "EN / नेपाली NGO Portal Demo",
    statusLabel: "Website Demo",
    tags: ["NGO Demo", "EN / नेपाली", "Projects & Docs"],
    summary:
      "Bilingual EN / नेपाली institutional website demo showcasing field projects, gallery, team & board pages, careers, procurement notices, and downloadable reports.",
    goal: "Demonstrate a clear bilingual web structure for NGOs and institutions sharing projects, tenders, and publications.",
    solution:
      "Built an English & नेपाली institutional portal with structured sections for projects, gallery, team, board, careers, procurement, and downloads.",
    outcome:
      "Interactive institutional demo ready to adapt for NGOs, foundations, and public organizations.",
    image: "/assets/work-bee-group.webp",
    mobileImage: "/assets/work-bee-group-mobile.webp",
    service: "Business Website",
    features: [
      "EN / नेपाली Bilingual Switcher",
      "Projects, Gallery & Board Pages",
      "Careers, Procurement & Downloads",
      "Clean Institutional Navigation",
    ],
  },
  {
    slug: "nexzen-restro-pos",
    title: "NexZen Restro",
    shortTitle: "NexZen Restro",
    category: "Restaurant Website Demo",
    filterKey: "showcase",
    url: "restrofrontend-bice.vercel.app",
    liveUrl: "https://restrofrontend-bice.vercel.app/",
    location: "Nepal",
    highlight: "Restaurant & Table Booking Demo",
    statusLabel: "Website Demo",
    tags: ["Restaurant Demo", "Digital Menu", "Table Booking"],
    summary:
      "Modern restaurant website demo featuring categorized digital menus, signature dishes, chef profile, gallery, blog, events, Book a Table flow, and dark/light toggle.",
    goal: "Demonstrate a hospitality-focused restaurant storefront built for menu browsing and table reservations.",
    solution:
      "Built a responsive dining interface with Menu Categories, Signature Dishes, Book a Table button, Gallery, Blog, Events, and theme toggle.",
    outcome:
      "Interactive live demo ready to customize for restaurants, cafes, and lounges.",
    image: "/assets/work-restroos.webp",
    mobileImage: "/assets/work-restroos-mobile.webp",
    service: "Online Store",
    features: [
      "Menu Categories & Signature Dishes",
      "Online 'Book a Table' Flow",
      "Gallery, Blog & Events Sections",
      "Light & Dark Theme Toggle",
    ],
  },
  {
    slug: "peoples-model-college",
    title: "People's Model College",
    shortTitle: "People's College",
    category: "College Website Demo",
    filterKey: "showcase",
    url: "peoplescollege.vercel.app",
    liveUrl: "https://peoplescollege.vercel.app/",
    location: "Kohalpur, Banke",
    highlight: "College Website Demo · Kohalpur",
    statusLabel: "Website Demo",
    tags: ["College Demo", "Curriculum", "EN / नेपाली"],
    summary:
      "College website demo featuring 3-Year Diploma in Pharmacy program & curriculum details, notices, results, campus gallery, EN / नेपाली toggle, dark mode, and inquiry contact.",
    goal: "Demonstrate how a technical college can present programs, curriculum roadmaps, notices, and admission inquiries online.",
    solution:
      "Created a bilingual college demo with Program, Curriculum, Notices, Results, Gallery, Contact pages, and light/dark mode.",
    outcome:
      "Interactive demo showcasing an academic portal layout for colleges and institutes.",
    image: "/assets/work-peoples-college.webp",
    mobileImage: "/assets/work-peoples-college-mobile.webp",
    service: "Business Website",
    features: [
      "Program & 3-Year Curriculum Pages",
      "Notices, Merit Lists & Results",
      "EN / नेपाली Bilingual & Dark Mode",
      "Campus Gallery & Direct Call Contact",
    ],
  },
  {
    slug: "gangamala-polyclinic",
    title: "Gangamala Polyclinic",
    shortTitle: "Gangamala Clinic",
    category: "Polyclinic Website Demo",
    filterKey: "showcase",
    url: "gangamalapoly.vercel.app",
    liveUrl: "https://gangamalapoly.vercel.app/",
    location: "Birendranagar, Surkhet",
    highlight: "Polyclinic Website Demo · Surkhet",
    statusLabel: "Website Demo",
    tags: ["Polyclinic Demo", "Book OPD", "EN / नेपाली"],
    summary:
      "Multi-specialty polyclinic website demo featuring specialist OPD & doctor profiles, diagnostic services, patient stories, health blog, Book OPD form, Google Maps, and EN / नेपाली switching.",
    goal: "Demonstrate a clear multi-specialty clinic experience with visiting specialist info, diagnostics, and OPD booking.",
    solution:
      "Built a bilingual healthcare demo with Services, Doctors, Patient Stories, Health Blog, Book OPD CTA, Google Maps, and theme toggle.",
    outcome:
      "Interactive demo ready to adapt for polyclinics, hospitals, and diagnostic centers.",
    image: "/assets/work-gangamala.webp",
    mobileImage: "/assets/work-gangamala-mobile.webp",
    service: "Hotel / Clinic Site",
    features: [
      "Specialist OPD & Doctors Directory",
      "Diagnostics, Patient Stories & Blog",
      "EN / नेपाली Bilingual & Dark Mode",
      "Book OPD Form, Call & Google Maps",
    ],
  },
  {
    slug: "chhinchu-paradise-montessori",
    title: "Chhinchu Paradise Montessori",
    shortTitle: "Chhinchu Montessori",
    category: "School Website Demo",
    filterKey: "showcase",
    url: "cpmsurkhet.vercel.app",
    liveUrl: "https://cpmsurkhet.vercel.app/",
    location: "Chhinchu, Surkhet",
    highlight: "Montessori School Demo · Surkhet",
    statusLabel: "Website Demo",
    tags: ["School Demo", "Admissions", "Campus"],
    summary:
      "Montessori school website demo showcasing early-childhood programs, brochure & campus overview, mentors, updates & events, Apply Now admissions, and direct phone contact.",
    goal: "Demonstrate a friendly, informative school website layout for parents exploring early-childhood programs.",
    solution:
      "Designed a responsive school demo with About, Services, Campus, Updates, Contact pages, and an Apply Now CTA.",
    outcome:
      "Interactive demo ready to tailor for Montessori schools and academies.",
    image: "/assets/work-cpmsurkhet.webp",
    mobileImage: "/assets/work-cpmsurkhet-mobile.webp",
    service: "Business Website",
    features: [
      "Montessori Services & Brochure View",
      "Founder, Mentors & Campus Gallery",
      "School Updates, Events & Notices",
      "Apply Now & Direct Call Access",
    ],
  },
  {
    slug: "ali-mobile-center",
    title: "Ali Mobile Center & Apple Fix",
    shortTitle: "Ali Mobile",
    category: "Mobile Shop Demo",
    filterKey: "showcase",
    url: "alimobile-chi.vercel.app",
    liveUrl: "https://alimobile-chi.vercel.app/",
    location: "Gulariya, Bardiya",
    highlight: "Mobile & Repair Shop Demo · Bardiya",
    statusLabel: "Website Demo",
    tags: ["Retail Demo", "WhatsApp", "Google Maps"],
    summary:
      "Smartphone retail and repair website demo featuring top mobile brands, Apple repair counter services, direct counter estimate callouts, WhatsApp chat, call buttons, and Google Maps.",
    goal: "Demonstrate an approachable mobile retail & repair storefront built for instant WhatsApp price and repair inquiries.",
    solution:
      "Created a dark-contrast storefront demo with Shop, Services, Repair Counter overview, WhatsApp chat, Call buttons, and Google Maps.",
    outcome:
      "Interactive demo ready to customize for mobile shops, electronics stores, and repair centers.",
    image: "/assets/work-ali-mobile.webp",
    mobileImage: "/assets/work-ali-mobile-mobile.webp",
    service: "Online Store",
    features: [
      "Smartphone Shop & Top Brands Showcase",
      "Apple Fix & Counter Repair Services",
      "Direct Counter Estimate & Call Buttons",
      "Chat on WhatsApp & Google Maps",
    ],
  },
  {
    slug: "himchuli-guest-house",
    title: "Himchuli Guest House",
    shortTitle: "Himchuli Stay",
    category: "Hospitality Demo",
    filterKey: "showcase",
    url: "himchuli-one.vercel.app",
    liveUrl: "https://himchuli-one.vercel.app/",
    location: "Bandipur, Nepal",
    highlight: "Guest House Website Demo",
    statusLabel: "Website Demo",
    tags: ["Hospitality Demo", "Rooms", "Experiences"],
    summary:
      "Mountain-view guest house website demo featuring room listings, guest facilities, local Bandipur experiences, photo gallery, guest reviews, currency display, and Book Your Stay flow.",
    goal: "Demonstrate a scenic hospitality website that showcases rooms and experiences clearly for direct guest bookings.",
    solution:
      "Built a full-bleed editorial hospitality demo with Rooms, Facilities, Experiences, Gallery, Contact pages, and direct phone access.",
    outcome:
      "Interactive demo ready to adapt for hotels, resorts, and homestays.",
    image: "/assets/work-himchuli.webp",
    mobileImage: "/assets/work-himchuli-mobile.webp",
    service: "Hotel / Clinic Site",
    features: [
      "Rooms, Facilities & Photo Gallery",
      "Local Experiences & Guest Reviews",
      "Currency Display & Direct Call",
      "Book Your Stay Inquiry Flow",
    ],
  },
  {
    slug: "g2-royal-salon",
    title: "G2 Royal Unisex Salon & Academy",
    shortTitle: "G2 Royal Salon",
    category: "Salon & Academy Demo",
    filterKey: "showcase",
    url: "g2royalunisexsalon.vercel.app",
    liveUrl: "https://g2royalunisexsalon.vercel.app/",
    location: "Bafal, Kathmandu",
    highlight: "Salon & Training Academy Demo",
    statusLabel: "Website Demo",
    tags: ["Salon Demo", "Academy", "Dark / Light"],
    summary:
      "Salon and beauty training academy website demo featuring salon services, before-and-after gallery, video reels, training academy overview, dark/light toggle, call, and Google Maps directions.",
    goal: "Demonstrate a dual-purpose website for beauty salons that also run hands-on training courses.",
    solution:
      "Designed a black-and-gold editorial demo with Services, Academy, Gallery, Before & After work, Directions, Call, and appointment booking.",
    outcome:
      "Interactive demo ready to customize for salons, spas, and training academies.",
    image: "/assets/work-g2royal.webp",
    mobileImage: "/assets/work-g2royal-mobile.webp",
    service: "Business Website",
    features: [
      "Salon Services & Before/After Gallery",
      "Training Academy & Video Reels",
      "Light & Dark Mode Toggle",
      "Book Appointment, Call & Directions",
    ],
  },
];

export const CLIENT_WALL = [
  { abbr: "AT", name: "Ambikeshori Travels", loc: "Nepalgunj", accent: "" },
  { abbr: "BN", name: "BANAU Store", loc: "Nepal", accent: "cl-emerald" },
  { abbr: "BM", name: "Best Mid West Tours", loc: "Kohalpur", accent: "cl-orange" },
  { abbr: "WD", name: "WebAagan Dental Demo", loc: "Sample Demo", accent: "cl-emerald" },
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
    image: "/assets/work-ambikeshori.webp",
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
    image: "/assets/work-banau.webp",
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
    image: "/assets/work-webaagan-dental.webp",
    badge: "7-Page Clinic UI",
    mockName: "WebAagan Dental Care",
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
    image: "/assets/work-bee-group.webp",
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
    image: "/assets/work-bmw.webp",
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
      "Easy to use mobile-friendly layout & fast loading",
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
      "Best for clinics, schools, travel companies, hotels & NGOs that want custom design and stronger Google search setup.",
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
      "For online shops, showrooms, NGOs & brands that need a product catalog or a fast Next.js website.",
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
    a: "You get 4 to 7 pages, domain and hosting for first year, mobile friendly design, Google Maps location, WhatsApp and call button, SSL, and a link page for your social media. From second year, domain and hosting renewal is separate.",
  },
  {
    q: "Is online payment integration included in Rs. 39,999?",
    a: "The Rs. 39,999 package covers a custom WordPress / WooCommerce shop or Next.js frontend website with Cash-on-Delivery and WhatsApp/email order alerts. Online payment gateways (eSewa, Khalti, Fonepay, cards) start from Rs. 15,000+ (excluding bank/provider fees), and full-stack Next.js/React/Node.js custom web apps start from Rs. 55,000+.",
  },
  {
    q: "Do you work with international clients as well as local Nepali businesses?",
    a: "Yes. We mainly work in Banke, Bardiya and Surkhet. We also make websites for businesses in other parts of Nepal and for clients outside Nepal.",
  },
  {
    q: "What happens after the 1st year for domain & hosting?",
    a: "Domain and hosting for the first year are included in every package. From the second year, standard yearly renewal applies (typically Rs. 6,000 to 10,000/yr), with optional monthly care plans if you want regular updates.",
  },
] as const;
