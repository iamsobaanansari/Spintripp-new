import { IMAGES } from './siteConfig';

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface BlogPost {
  slug: string;
  path: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  category: string;
  readTime: string;
  publishedDate: string;
  updatedDate: string;
  isoPublished: string;
  isoUpdated: string;
  author: {
    name: string;
    role: string;
  };
  reviewer: {
    name: string;
    role: string;
  };
  excerpt: string;
  heroImage: string;
  heroAlt: string;
  sections: BlogSection[];
  linkedPackages: { label: string; path: string }[];
  linkedDestinations: { label: string; path: string }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'chardham-yatra-complete-guide-2027',
    path: '/blog/chardham-yatra-complete-guide-2027',
    title: 'Chardham Yatra Complete Guide 2027',
    seoTitle: 'Chardham Yatra Complete Guide 2027 — Dates, Route, Cost & Tips | SpinTripp',
    metaDescription:
      'Everything you need to plan the 2027 Chardham Yatra: expected kapat opening dates, ideal 12-day west-to-east route, registration rules, weather & budget tips.',
    category: 'Planning Guide',
    readTime: '8 min read',
    publishedDate: '12 Jan 2027',
    updatedDate: '04 Feb 2027',
    isoPublished: '2027-01-12',
    isoUpdated: '2027-02-04',
    author: {
      name: 'Ranjan Mahajan',
      role: 'Founder, SpinTripp · 20+ Years Travel Industry Experience',
    },
    reviewer: {
      name: 'Dr. Meenakshi Rawat',
      role: 'High-Altitude Travel & Pilgrim Safety Advisor',
    },
    excerpt:
      'Expected 2027 opening dates, the traditional west-to-east route sequence, realistic daily driving times, and how to choose between road and helicopter pilgrimages.',
    heroImage: IMAGES.kedarnath,
    heroAlt: 'Kedarnath Temple under golden Himalayan skies representing the 2027 Chardham Yatra Complete Guide',
    sections: [
      {
        heading: 'What Is the Chardham Yatra & Traditional Route Sequence?',
        paragraphs: [
          'The Uttarakhand Chardham Yatra connects four revered Himalayan shrines—Yamunotri, Gangotri, Kedarnath, and Badrinath—within the Garhwal division. Traditionally, devotees travel clockwise from west to east, beginning with Yamunotri and concluding with Badrinath.',
          'This sequence is both spiritually auspicious and physiologically smart: starting at moderate elevation in Barkot (1,220 m) and Uttarkashi (1,158 m) prepares your lungs for the 3,583-metre climb to Kedarnath mid-journey.',
        ],
        table: {
          headers: ['Dham', 'Deity', 'Altitude', 'Trek Distance', 'Base Town'],
          rows: [
            ['Yamunotri', 'Goddess Yamuna', '3,293 m', '6 km from Janki Chatti', 'Barkot'],
            ['Gangotri', 'Goddess Ganga', '3,100 m', 'Zero trek (Road-head)', 'Uttarkashi / Harsil'],
            ['Kedarnath', 'Lord Shiva', '3,583 m', '16 km from Gaurikund', 'Guptkashi / Sitapur'],
            ['Badrinath', 'Lord Vishnu', '3,133 m', 'Zero trek (Road-head)', 'Joshimath / Badrinath'],
          ],
        },
      },
      {
        heading: 'Expected 2027 Opening & Closing Windows',
        paragraphs: [
          'Yamunotri and Gangotri portals (kapat) open every year on the auspicious day of Akshaya Tritiya in late April or early May. Kedarnath and Badrinath opening dates are announced formally on Mahashivratri and Basant Panchami respectively, usually within days of Akshaya Tritiya.',
          'The two best travel windows are May 10 – June 20 (warm days, snow walls along higher valleys) and September 12 – October 28 (crystal-clear post-monsoon skies and shorter queues). Avoid peak monsoon between July 5 and August 31 when landslides disrupt mountain highways.',
        ],
      },
      {
        heading: 'Road Yatra vs. Helicopter Yatra: Which Suits Your Family?',
        paragraphs: [
          'A comfortable road pilgrimage takes 10 days from Haridwar or 12 days from Delhi, costing between ₹27,500 and ₹45,000 per person depending on hotel tier and group size. It is ideal for families who enjoy scenic river valleys, Panch Prayag stops, and unhurried darshan.',
          'If your group includes elders above 65 or travellers with only 5–6 days available, the Chardham Yatra by Helicopter from Dehradun (starting around ₹2,05,000 per person) eliminates mountain drives and includes priority VIP darshan at all four shrines.',
        ],
      },
    ],
    linkedPackages: [
      { label: 'Chardham Yatra Package (12 Days)', path: '/chardham-yatra-package' },
      { label: 'Chardham Yatra by Helicopter (6 Days)', path: '/chardham-helicopter-package' },
    ],
    linkedDestinations: [
      { label: 'Kedarnath Guide', path: '/destinations/kedarnath' },
      { label: 'Badrinath Guide', path: '/destinations/badrinath' },
    ],
  },
  {
    slug: 'kedarnath-yatra-registration-guide-2027',
    path: '/blog/kedarnath-yatra-registration-guide-2027',
    title: 'Kedarnath Yatra Registration Guide 2027',
    seoTitle: 'Kedarnath Yatra Registration Guide 2027 — Step-by-Step Online Pass | SpinTripp',
    metaDescription:
      'Step-by-step 2027 Kedarnath & Chardham Yatra registration guide: official portal steps, documents needed, QR verification checkpoints & IRCTC helicopter booking tips.',
    category: 'Registration & Permits',
    readTime: '6 min read',
    publishedDate: '18 Jan 2027',
    updatedDate: '06 Feb 2027',
    isoPublished: '2027-01-18',
    isoUpdated: '2027-02-06',
    author: {
      name: 'Priya Nautiyal',
      role: 'Pilgrim Permit & Concierge Manager, SpinTripp',
    },
    reviewer: {
      name: 'Ranjan Mahajan',
      role: 'Founder, SpinTripp · 20+ Years Travel Industry Experience',
    },
    excerpt:
      'Mandatory Uttarakhand Tourism registration steps, required ID proofs, WhatsApp registration option, and how your Yatra pass links to IRCTC Kedarnath helicopter tickets.',
    heroImage: IMAGES.haridwar,
    heroAlt: 'Haridwar evening Ganga Aarti where Kedarnath Yatra passes are verified before entering the hills',
    sections: [
      {
        heading: 'Why Is Yatra Registration Mandatory for Kedarnath in 2027?',
        paragraphs: [
          'The Uttarakhand Tourism Development Board (UTDB) requires every pilgrim—whether travelling by road, on foot, or by helicopter—to hold a free official Yatra Registration QR pass. Checkpoints at Haridwar, Rishikesh, Sonprayag, and Gaurikund scan this QR code to manage daily shrine capacity and maintain real-time pilgrim safety records.',
          'Without a valid QR pass matching your darshan date, travellers are not permitted to cross the Sonprayag barrier or book official IRCTC HeliYatra shuttle tickets.',
        ],
      },
      {
        heading: 'Documents Required Before You Start',
        paragraphs: [
          'Keep clear digital copies (JPG/PDF under 2 MB) ready on your phone before opening the UTDB portal:',
        ],
        bullets: [
          'Government Photo ID: Aadhaar Card, Voter ID, Driving Licence, or Passport (passport mandatory for NRI & foreign nationals)',
          'Recent passport-sized front-facing photograph for each traveller',
          'Active Indian mobile number capable of receiving OTP verification',
          'Emergency contact name and phone number of a relative not travelling with you',
        ],
      },
      {
        heading: 'How to Register Online & Link Helicopter Tickets',
        paragraphs: [
          'Visit the official Uttarakhand Tourism Registration portal (registrationandtouristcare.uk.gov.in), create a family/group account, select your travel dates and shrines, upload ID proofs, and download your PDF Yatra Registration Letter containing the unique QR code.',
          'Only after generating this Registration Group ID can you log into heliyatra.irctc.co.in to purchase official Phata, Sirsi, or Guptkashi helicopter shuttle tickets. All SpinTripp guests receive complimentary end-to-end registration processing once their tour dates are confirmed.',
        ],
      },
    ],
    linkedPackages: [
      { label: 'Kedarnath Tour Package (5 Days)', path: '/kedarnath-tour-package' },
      { label: 'Kedarnath Yatra from Delhi (6 Days)', path: '/kedarnath-yatra-from-delhi' },
    ],
    linkedDestinations: [{ label: 'Kedarnath Travel Guide', path: '/destinations/kedarnath' }],
  },
  {
    slug: 'kedarnath-trek-difficulty-and-preparation',
    path: '/blog/kedarnath-trek-difficulty-and-preparation',
    title: 'Kedarnath Trek Difficulty & Preparation',
    seoTitle: 'Kedarnath Trek Difficulty & Preparation — 16 km Trail Breakdown | SpinTripp',
    metaDescription:
      'Honest breakdown of the 16 km Gaurikund to Kedarnath trek: elevation gain, steep stretches, 4-week fitness prep, oxygen tips, and pony/palki/helicopter alternatives.',
    category: 'Trek & Fitness',
    readTime: '7 min read',
    publishedDate: '22 Jan 2027',
    updatedDate: '05 Feb 2027',
    isoPublished: '2027-01-22',
    isoUpdated: '2027-02-05',
    author: {
      name: 'Vikram Singh Bisht',
      role: 'Certified Himalayan Trek Leader, SpinTripp',
    },
    reviewer: {
      name: 'Dr. Meenakshi Rawat',
      role: 'High-Altitude Travel & Pilgrim Safety Advisor',
    },
    excerpt:
      'A kilometre-by-kilometre realism check on the 16 km ascent from Gaurikund (1,982 m) to Kedarnath (3,583 m), plus a practical 4-week walking plan.',
    heroImage: IMAGES.kedarnath,
    heroAlt: 'Stone pathway approaching Kedarnath Temple surrounded by high Himalayan peaks',
    sections: [
      {
        heading: 'How Difficult Is the 16 km Kedarnath Trek?',
        paragraphs: [
          'The Kedarnath trek is rated Moderate-to-Challenging—not because the trail is technical (the entire path is wide and stone-paved), but because you gain roughly 1,600 metres of continuous vertical altitude over 16 km, ending in thinner alpine air at 3,583 metres.',
          'First-time walkers with regular daily walking habits generally finish the ascent in 6 to 8 hours with unhurried tea breaks at Jungle Chatti, Bheembali, and Lincholi. The final 4 km from Lincholi to Base Camp feels steepest as oxygen levels drop.',
        ],
      },
      {
        heading: 'A Practical 4-Week Fitness Plan Before Departure',
        paragraphs: [
          'Starting simple conditioning four weeks before your trip transforms the Kedarnath climb from a struggle into a joyful pilgrimage:',
        ],
        bullets: [
          'Weeks 1–2: Walk 4–5 km briskly five days a week and climb 6–8 flights of stairs daily to condition calves and knees.',
          'Weeks 3–4: Walk 6–7 km carrying a light 3 kg daypack in the exact trekking shoes you plan to wear on the trail.',
          'Breathing practice: 10 minutes of deep diaphragmatic breathing (Anulom Vilom) daily builds calm lung pacing at altitude.',
          'Health check: Pilgrims over 55 or with asthma, hypertension, or cardiac history should complete a basic physician checkup before booking.',
        ],
      },
      {
        heading: 'Pony, Palki, Kandi & Helicopter Alternatives',
        paragraphs: [
          'You never need to push past physical discomfort on the trail. Registered ponies (approx. ₹3,200–₹4,000 one way) and 4-bearer palkis (approx. ₹7,500–₹10,500 one way) operate from Gaurikund with government-printed prepaid counters. Alternatively, our Chardham Helicopter package or IRCTC shuttle drops you 500 metres from the temple.',
        ],
      },
    ],
    linkedPackages: [
      { label: 'Kedarnath Tour Package', path: '/kedarnath-tour-package' },
      { label: 'Do Dham Yatra Package', path: '/do-dham-yatra' },
    ],
    linkedDestinations: [{ label: 'Kedarnath Destination Guide', path: '/destinations/kedarnath' }],
  },
  {
    slug: 'chardham-yatra-budget-from-delhi',
    path: '/blog/chardham-yatra-budget-from-delhi',
    title: 'Chardham Yatra Budget from Delhi',
    seoTitle: 'Chardham Yatra Budget from Delhi 2027 — Transparent Cost Breakdown | SpinTripp',
    metaDescription:
      'Realistic 2027 Chardham Yatra cost breakdown from Delhi: road package tiers, private cab vs group Tempo Traveller pricing, pony/heli extras, and money-saving tips.',
    category: 'Budget & Costs',
    readTime: '6 min read',
    publishedDate: '27 Jan 2027',
    updatedDate: '08 Feb 2027',
    isoPublished: '2027-01-27',
    isoUpdated: '2027-02-08',
    author: {
      name: 'Ranjan Mahajan',
      role: 'Founder, SpinTripp · 20+ Years Travel Industry Experience',
    },
    reviewer: {
      name: 'Priya Nautiyal',
      role: 'Pilgrim Permit & Concierge Manager, SpinTripp',
    },
    excerpt:
      'Clear per-person cost breakdown for a 12-day Chardham Yatra from Delhi across Budget Group, Deluxe Family, Premium Heritage, and Charter Helicopter tiers.',
    heroImage: IMAGES.badrinath,
    heroAlt: 'Badrinath Temple along the Alaknanda River illustrating Chardham Yatra value and comfort from Delhi',
    sections: [
      {
        heading: '2027 Per-Person Chardham Cost Comparison from Delhi',
        paragraphs: [
          'Pricing for the 12-day Chardham Yatra from Delhi depends primarily on three variables: group size (sharing a vehicle vs private Innova), hotel category (clean 3-star vs heated boutique properties), and travel month (peak May vs shoulder September).',
        ],
        table: {
          headers: ['Travel Style', 'Duration', 'Vehicle', 'Approx. Cost / Person'],
          rows: [
            ['Small-Group Fixed Departure', '12 Days', 'AC Tempo Traveller (12–16 pax)', '₹32,500 – ₹36,000'],
            ['Private Family Deluxe', '12 Days', 'Private Innova Crysta (4–6 pax)', '₹36,500 – ₹41,000'],
            ['Premium Heritage Comfort', '12 Days', 'Private Innova Crysta + Boutique Stays', '₹44,800 – ₹52,000'],
            ['Chardham by Helicopter (Ex-Dehradun)', '6 Days', 'Charter Helicopter + VIP Darshan', '₹2,05,000 – ₹2,20,000'],
          ],
        },
      },
      {
        heading: 'Out-of-Pocket Extras to Factor Into Your Budget',
        paragraphs: [
          'Even on an all-inclusive MAP package (stays, vehicle, breakfast, and dinner included), set aside ₹5,000 to ₹12,000 per person for personal on-route items:',
        ],
        bullets: [
          'Lunches & highway chai stops: approx. ₹400–₹500 per person per day',
          'Yamunotri pony (₹2,800 RT) or palki (₹6,000 RT) if skipping the 6 km walk',
          'Kedarnath helicopter shuttle (₹5,500–₹8,500 RT via IRCTC) or pony (₹6,500 RT)',
          'Temple prasad, special Maha Abhishek puja, and modest cash tips (ATMs are sparse above Uttarkashi)',
        ],
      },
    ],
    linkedPackages: [
      { label: 'Chardham Yatra Package (12 Days)', path: '/chardham-yatra-package' },
      { label: 'Kedarnath Yatra from Delhi (6 Days)', path: '/kedarnath-yatra-from-delhi' },
    ],
    linkedDestinations: [
      { label: 'Yamunotri Guide', path: '/destinations/yamunotri' },
      { label: 'Gangotri Guide', path: '/destinations/gangotri' },
    ],
  },
  {
    slug: 'chardham-yatra-packing-checklist',
    path: '/blog/chardham-yatra-packing-checklist',
    title: 'Chardham Yatra Packing Checklist',
    seoTitle: 'Chardham Yatra Packing Checklist 2027 — Clothing, Gear & Medicines | SpinTripp',
    metaDescription:
      'Printable 2027 Chardham Yatra packing checklist: 3-layer Himalayan clothing, rain gear, trekking shoes, essential medicines, documents & helicopter duffel rules.',
    category: 'Packing & Gear',
    readTime: '5 min read',
    publishedDate: '01 Feb 2027',
    updatedDate: '09 Feb 2027',
    isoPublished: '2027-02-01',
    isoUpdated: '2027-02-09',
    author: {
      name: 'Vikram Singh Bisht',
      role: 'Certified Himalayan Trek Leader, SpinTripp',
    },
    reviewer: {
      name: 'Dr. Meenakshi Rawat',
      role: 'High-Altitude Travel & Pilgrim Safety Advisor',
    },
    excerpt:
      'What to actually pack (and what to leave behind) for shifting temperatures between 36°C in Haridwar and 2°C at Kedarnath top.',
    heroImage: IMAGES.gangotri,
    heroAlt: 'Crisp mountain morning at Gangotri Temple showing why layered clothing matters on the Chardham Yatra',
    sections: [
      {
        heading: 'The 3-Layer Mountain Clothing Rule',
        paragraphs: [
          'During a single Chardham trip you transition from warm plains in Delhi/Haridwar (35°C) to freezing alpine nights at Kedarnath and Badrinath (0°C–4°C). Instead of one bulky overcoat, pack three adaptable layers:',
        ],
        bullets: [
          'Base layer: 2 pairs of lightweight thermal tops and bottoms (merino or synthetic)',
          'Mid layer: 2 warm fleece pullovers or light woollen sweaters',
          'Outer shell: 1 windproof, down or padded winter jacket plus 1 breathable rain poncho (essential for afternoon mountain showers)',
          'Extremities: Woollen beanie covering ears, warm gloves, neck gaiter, and 4 pairs of cushioned woollen socks',
        ],
      },
      {
        heading: 'Footwear, Daypack & Documents',
        paragraphs: [
          'Blisters and wet shoes are the most common preventable discomforts on Yamunotri and Kedarnath trails.',
        ],
        bullets: [
          'Broken-in ankle-support trekking shoes with rubber grip (avoid smooth leather soles or brand-new shoes)',
          '20–25 L light daypack with rain cover for the overnight stay at Kedarnath (main bags stay safely at Guptkashi hotel)',
          'Printed & phone copies of Uttarakhand Yatra QR Pass, Aadhaar/Passport, and emergency contacts',
          'Power bank (10,000–20,000 mAh), headlamp/small torch, SPF 50 sunscreen, lip balm, and ₹5,000–₹8,000 in small cash denominations',
        ],
      },
      {
        heading: 'Personal Medical Kit',
        paragraphs: [
          'Carry your regular prescription medicines in original blister packs for the full duration plus 3 extra buffer days, along with basic doctor-approved motion sickness tablets, ORS electrolyte sachets, antiseptic band-aids, pain-relief spray, and a pocket pulse oximeter for senior travellers.',
        ],
      },
    ],
    linkedPackages: [
      { label: 'Chardham Yatra Package', path: '/chardham-yatra-package' },
      { label: 'Chardham Yatra by Helicopter', path: '/chardham-helicopter-package' },
    ],
    linkedDestinations: [
      { label: 'Kedarnath Guide', path: '/destinations/kedarnath' },
      { label: 'Yamunotri Guide', path: '/destinations/yamunotri' },
    ],
  },
];

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((b) => b.slug === slug);
}
