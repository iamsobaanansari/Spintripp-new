import { IMAGES } from './siteConfig';
import { PAN_INDIA_PACKAGES } from './panIndiaPackages';

export interface ItineraryDay {
  day: number;
  title: string;
  route: string;
  distance?: string;
  altitude?: string;
  meals: string;
  stay: string;
  description: string;
  highlights: string[];
}

export interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
  location: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface HotelTier {
  category: string;
  pricePerPerson: string;
  numericPrice: number;
  stayStyle: string;
  properties: string;
  idealFor: string;
}

export interface DepartureBatch {
  month: string;
  dates: string;
  availability: string;
}

export interface TourPackage {
  slug: string;
  sku: string;
  path: string;
  title: string;
  primaryKeyword: string;
  seoTitle: string;
  metaDescription: string;
  category: 'circuit' | 'single-dham' | 'delhi' | 'helicopter' | 'pan-india';
  isFlagship?: boolean;
  duration: string;
  durationDays: number;
  pickup: string;
  travelMode: string;
  startingPrice: string;
  numericPrice: number;
  shortHighlight: string;
  heroImage: string;
  heroAlt: string;
  overviewParagraphs: string[];
  quickFacts: {
    duration: string;
    pickup: string;
    mode: string;
    startingPrice: string;
    bestSeason: string;
    groupStyle: string;
    mealPlan?: string;
    assistance?: string;
  };
  itinerary: ItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  hotelTiers: HotelTier[];
  departureDates: DepartureBatch[];
  gallery: GalleryItem[];
  faqs: FaqItem[];
  destinationSlugs: string[];
  relatedPackagePaths: string[];
  blogSlugs: string[];
}

export const CHARDHAM_PACKAGES: TourPackage[] = [
  {
    slug: 'chardham-yatra-package',
    sku: 'SPT-CHARDHAM-01',
    path: '/chardham-yatra-package',
    title: 'Chardham Yatra Package',
    primaryKeyword: 'Chardham Yatra Package',
    seoTitle: 'Chardham Yatra Package 2027 (12 Days) — Delhi & Haridwar | SpinTripp',
    metaDescription:
      'Book our 12-day Chardham Yatra Package from Delhi & Haridwar covering Yamunotri, Gangotri, Kedarnath & Badrinath with verified stays, meals & darshan support.',
    category: 'circuit',
    isFlagship: true,
    duration: '12 Days / 11 Nights',
    durationDays: 12,
    pickup: 'Delhi / Haridwar',
    travelMode: 'Private AC Innova / Tempo Traveller',
    startingPrice: '₹32,500',
    numericPrice: 32500,
    shortHighlight:
      'Complete traditional west-to-east circuit covering Haridwar, Yamunotri, Gangotri, Kedarnath, Badrinath, and Mana Village.',
    heroImage: IMAGES.kedarnath,
    heroAlt: 'Kedarnath Temple against snow-capped Himalayan peaks during the SpinTripp Chardham Yatra Package',
    overviewParagraphs: [
      'The SpinTripp Chardham Yatra Package is a 12-day, 11-night guided Himalayan pilgrimage starting from Delhi or Haridwar, priced from ₹32,500 per person. It follows the traditional parikrama sequence from west to east—Yamunotri, Gangotri, Kedarnath, and Badrinath—designed with gradual altitude acclimatisation so families and senior citizens travel safely without rushed overnight drives.',
      'Every departure includes clean, pre-inspected Himalayan hotels with hot water and pure vegetarian sattvik meals (breakfast and dinner), hill-certified mountain drivers, Uttarakhand Yatra Registration assistance, and a dedicated 24/7 on-route SpinTripp coordinator stationed in Garhwal. Whether you opt for a private family Innova Crysta or our small-group Tempo Traveller departures, every transfer and darshan window is paced thoughtfully.',
      'Beyond the four sacred shrines, our itinerary includes evening Ganga Aarti at Har Ki Pauri, Kashi Vishwanath Temple at Uttarkashi, the scenic Bhagirathi gorge near Harsil, Mana Village (the first Indian village along the Indo-Tibetan border), and Devprayag Sangam on the return journey.',
    ],
    quickFacts: {
      duration: '12 Days / 11 Nights',
      pickup: 'Delhi / Haridwar',
      mode: 'Private SUV / Tempo Traveller',
      startingPrice: '₹32,500 / person',
      bestSeason: 'May – June & Sept – Oct',
      groupStyle: 'Private Family & Small Group',
    },
    itinerary: [
      {
        day: 1,
        title: 'Delhi to Haridwar — Evening Ganga Aarti',
        route: 'New Delhi → Haridwar',
        distance: '220 km (5–6 hrs)',
        altitude: '314 m',
        meals: 'Dinner',
        stay: 'Haridwar',
        description:
          'Meet your SpinTripp chauffeur at New Delhi Railway Station, IGI Airport, or Connaught Place. Drive smoothly along the expressway to Haridwar, check into your hotel, and attend the illuminated evening Ganga Aarti at Har Ki Pauri.',
        highlights: ['Expressway transfer from Delhi', 'Biometric registration verification', 'Evening Ganga Aarti at Har Ki Pauri'],
      },
      {
        day: 2,
        title: 'Haridwar to Barkot via Mussoorie',
        route: 'Haridwar → Dehradun → Mussoorie → Barkot',
        distance: '185 km (7 hrs)',
        altitude: '1,220 m',
        meals: 'Breakfast & Dinner',
        stay: 'Barkot',
        description:
          'Ascend into the lower Garhwal foothills via Dehradun and Kempty Falls. Arrive in the quiet riverside valley of Barkot by late afternoon for rest and acclimatisation ahead of the Yamunotri trek.',
        highlights: ['Scenic Mussoorie ridge drive', 'Kempty Falls tea stop', 'Early briefing for Yamunotri trek'],
      },
      {
        day: 3,
        title: 'Barkot to Yamunotri Dham Darshan & Return',
        route: 'Barkot → Janki Chatti (Drive) → Yamunotri (6 km Trek) → Barkot',
        distance: '90 km drive + 12 km round trek',
        altitude: '3,293 m',
        meals: 'Breakfast & Dinner',
        stay: 'Barkot',
        description:
          'Depart early to Janki Chatti and complete the 6 km stone-paved ascent to Yamunotri Temple on foot, pony, or palki. Offer prayers to Goddess Yamuna, cook prasad rice in the natural thermal waters of Surya Kund, and return to Barkot by evening.',
        highlights: ['Yamunotri Temple darshan', 'Surya Kund hot thermal spring', 'Divya Shila worship'],
      },
      {
        day: 4,
        title: 'Barkot to Uttarkashi — Kashi Vishwanath Temple',
        route: 'Barkot → Dharasu Bend → Uttarkashi',
        distance: '85 km (4 hrs)',
        altitude: '1,158 m',
        meals: 'Breakfast & Dinner',
        stay: 'Uttarkashi',
        description:
          'Enjoy a relaxed mountain transfer along the Bhagirathi valley to Uttarkashi. Check in by lunchtime and visit the revered Kashi Vishwanath Temple and Shakti Temple for evening aarti.',
        highlights: ['Unrushed half-day scenic drive', 'Kashi Vishwanath Temple visit', 'Bhagirathi riverside stay'],
      },
      {
        day: 5,
        title: 'Uttarkashi to Gangotri Dham via Harsil Valley',
        route: 'Uttarkashi → Gangnani → Harsil → Gangotri → Uttarkashi',
        distance: '200 km round trip (8 hrs)',
        altitude: '3,100 m',
        meals: 'Breakfast & Dinner',
        stay: 'Uttarkashi',
        description:
          'Drive early through the cedar forests of Harsil Valley and Gangnani hot springs to reach Gangotri Temple directly by road (zero trek required). Take a sacred dip in the Bhagirathi, perform puja at the white granite shrine, and return to Uttarkashi.',
        highlights: ['Gangnani thermal spring stop', 'Harsil apple orchard valley', 'Gangotri Temple road-head darshan'],
      },
      {
        day: 6,
        title: 'Uttarkashi to Guptkashi / Sitapur',
        route: 'Uttarkashi → Tehri Dam → Srinagar → Rudraprayag → Guptkashi',
        distance: '220 km (8–9 hrs)',
        altitude: '1,319 m',
        meals: 'Breakfast & Dinner',
        stay: 'Guptkashi / Sitapur',
        description:
          'Cross into the Mandakini river valley passing Tehri Lake and Rudraprayag Sangam. Check into your Guptkashi or Sitapur hotel, visit Ardhnarishwar Temple if time permits, and prepare light daypacks for Kedarnath.',
        highlights: ['Tehri Dam panoramic viewpoint', 'Mandakini valley approach', 'Kedarnath luggage storage at base hotel'],
      },
      {
        day: 7,
        title: 'Guptkashi to Kedarnath Dham — Evening Aarti',
        route: 'Guptkashi → Sonprayag → Gaurikund → Kedarnath (16 km Trek / Heli)',
        distance: '30 km drive + 16 km ascent',
        altitude: '3,583 m',
        meals: 'Breakfast & Dinner',
        stay: 'Kedarnath Top',
        description:
          'Transfer to Sonprayag and take the local shuttle to Gaurikund to begin the 16 km climb to Kedarnath (or board your pre-booked helicopter from Phata/Sirsi/Guptkashi). Witness the deeply moving evening Shayan Aarti under snow-covered Kedar Dome.',
        highlights: ['Kedarnath Jyotirlinga evening darshan', 'Shayan Aarti ceremony', 'Heated/thermal-blanket stay near shrine'],
      },
      {
        day: 8,
        title: 'Kedarnath Morning Darshan & Descent to Guptkashi',
        route: 'Kedarnath → Gaurikund → Sonprayag → Guptkashi',
        distance: '16 km descent + 30 km drive',
        altitude: '1,319 m',
        meals: 'Breakfast & Dinner',
        stay: 'Guptkashi',
        description:
          'Attend early morning Abhishek darshan and visit Adi Shankaracharya Samadhi behind the temple. Descend comfortably to Gaurikund where your SpinTripp vehicle awaits to take you back to Guptkashi for a hot meal and full rest.',
        highlights: ['Early morning temple darshan', 'Adi Shankaracharya Samadhi', 'Recovery evening in Guptkashi'],
      },
      {
        day: 9,
        title: 'Guptkashi to Badrinath via Joshimath',
        route: 'Guptkashi → Chopta / Ukhimath → Joshimath → Badrinath',
        distance: '190 km (7–8 hrs)',
        altitude: '3,133 m',
        meals: 'Breakfast & Dinner',
        stay: 'Badrinath',
        description:
          'Travel along the scenic Chopta–Gopeshwar ridge or Alaknanda corridor through Joshimath (Narsingh Temple) to Badrinath. Bathe in the warm Tapt Kund spring and attend evening darshan at Badrinath Temple.',
        highlights: ['Joshimath Narsingh Temple', 'Tapt Kund natural hot bath', 'Evening Badrinath Temple darshan'],
      },
      {
        day: 10,
        title: 'Badrinath Morning Puja, Mana Village & Drive to Rudraprayag',
        route: 'Badrinath → Mana Village → Vishnuprayag → Karnaprayag → Rudraprayag',
        distance: '160 km (6 hrs)',
        altitude: '895 m',
        meals: 'Breakfast & Dinner',
        stay: 'Rudraprayag / Pipalkoti',
        description:
          'After morning darshan and Brahma Kapal rituals, explore Mana Village—visiting Vyas Gufa, Ganesh Gufa, and Bhim Pul over the Saraswati River. Begin your descent along the Alaknanda river to Rudraprayag.',
        highlights: ['Mana Village heritage walk', 'Vyas Gufa & Bhim Pul', 'Panch Prayag river confluences'],
      },
      {
        day: 11,
        title: 'Rudraprayag to Rishikesh / Haridwar via Devprayag',
        route: 'Rudraprayag → Srinagar → Devprayag → Rishikesh → Haridwar',
        distance: '165 km (5–6 hrs)',
        altitude: '372 m',
        meals: 'Breakfast & Dinner',
        stay: 'Rishikesh / Haridwar',
        description:
          'Pause at Devprayag where the Alaknanda and Bhagirathi merge to form the Ganga. Arrive in Rishikesh by afternoon to visit Ram Jhula, Parmarth Niketan, and celebrate the completion of your Chardham circuit.',
        highlights: ['Devprayag sacred confluence', 'Rishikesh Ram Jhula & ghats', 'Farewell sattvik dinner'],
      },
      {
        day: 12,
        title: 'Haridwar / Rishikesh to New Delhi Departure',
        route: 'Haridwar → New Delhi',
        distance: '220 km (5–6 hrs)',
        altitude: '216 m',
        meals: 'Breakfast',
        stay: 'Tour concludes',
        description:
          'After a relaxed breakfast, drive back to New Delhi for drop-off at IGI Airport, New Delhi Railway Station, or your residence with prasad and lifetime blessings from the four Himalayan shrines.',
        highlights: ['On-time airport / station drop', 'Complimentary Gangajal & prasad kit'],
      },
    ],
    inclusions: [
      '11 nights verified hotel accommodation (Deluxe or Premium tier) with attached western baths & hot water',
      'Pure vegetarian sattvik breakfast and dinner (MAP plan) at all hotels',
      'Private AC vehicle (Sedan / Innova Crysta / Tempo Traveller) from Delhi or Haridwar (AC switched off on steep hill climbs)',
      'Experienced Garhwal hill-route driver, fuel, state permits, green card, tolls, and parking',
      'Mandatory Uttarakhand Chardham Yatra online registration assistance for every traveller',
      'Dedicated 24/7 SpinTripp Garhwal operations helpline and daily weather/route briefings',
    ],
    exclusions: [
      'Kedarnath helicopter shuttle tickets, pony/mule, palki, or dandi charges (arranged at actuals on request)',
      'Lunches, snacks, bottled mineral water, and personal tips or temple donations',
      'Sonprayag to Gaurikund shared government shuttle jeep fare (approx. ₹50/person each way)',
      'VIP darshan or special temple puja fees payable directly at shrine counters',
      '5% GST and personal travel or medical evacuation insurance',
      'Extra hotel nights caused by landslides, roadblocks, or unforeseen Himalayan weather delays',
    ],
    hotelTiers: [
      {
        category: 'Deluxe Comfort',
        pricePerPerson: '₹32,500',
        numericPrice: 32500,
        stayStyle: 'Clean 3-star mountain hotels & camps',
        properties: 'Hotel Alpana (Haridwar), Camp Nirvana / Rigveda (Barkot), Hotel Shivlinga (Uttarkashi), Kedar River Retreat (Guptkashi), GMVN / Behl Ashram (Kedarnath), Hotel Narayan Palace (Badrinath)',
        idealFor: 'Families & small groups seeking reliable warmth and hygiene',
      },
      {
        category: 'Premium Heritage',
        pricePerPerson: '₹44,800',
        numericPrice: 44800,
        stayStyle: 'Top-rated boutique resorts & heated rooms',
        properties: 'Haveli Hari Ganga / Godwin (Haridwar), Advaita Resort (Barkot), Prakriti Retreat (Uttarkashi), Char Machan / Villa Aadhya (Guptkashi), Best Available Near Shrine (Kedarnath), Sarovar Portico / Amritara (Badrinath)',
        idealFor: 'Senior citizens & discerning pilgrims prioritising extra comfort',
      },
    ],
    departureDates: [
      { month: 'May 2027 (Opening Window)', dates: 'May 10, May 15, May 21, May 27', availability: 'Filling fast' },
      { month: 'June 2027 (Peak Summer)', dates: 'June 03, June 09, June 15, June 21', availability: 'Available' },
      { month: 'September 2027 (Post-Monsoon)', dates: 'Sept 12, Sept 18, Sept 24, Sept 30', availability: 'Available' },
      { month: 'October 2027 (Autumn Clear Skies)', dates: 'Oct 05, Oct 11, Oct 17, Oct 23', availability: 'Limited seats' },
    ],
    gallery: [
      {
        src: IMAGES.haridwar,
        alt: 'Evening Ganga Aarti ceremony at Har Ki Pauri in Haridwar on Day 1 of Chardham Yatra',
        caption: 'Evening Ganga Aarti at Har Ki Pauri, Haridwar',
        location: 'Haridwar',
      },
      {
        src: IMAGES.yamunotri,
        alt: 'Yamunotri Temple perched against steep Himalayan cliffs with rising thermal spring steam',
        caption: 'Yamunotri Dham & Surya Kund thermal springs',
        location: 'Yamunotri (3,293 m)',
      },
      {
        src: IMAGES.gangotri,
        alt: 'White granite Gangotri Temple beside the Bhagirathi river surrounded by deodar trees',
        caption: 'Gangotri Dham beside the emerald Bhagirathi',
        location: 'Gangotri (3,100 m)',
      },
      {
        src: IMAGES.kedarnath,
        alt: 'Ancient stone Kedarnath Temple framed by snow-covered Kedar Dome peaks at sunrise',
        caption: 'Kedarnath Jyotirlinga beneath Kedar Dome',
        location: 'Kedarnath (3,583 m)',
      },
      {
        src: IMAGES.badrinath,
        alt: 'Colourful Badrinath Temple facade along the Alaknanda river with Neelkanth Peak behind',
        caption: 'Badrinath Dham & Neelkanth Peak morning view',
        location: 'Badrinath (3,133 m)',
      },
      {
        src: IMAGES.helicopter,
        alt: 'Optional helicopter flight over snow-capped Garhwal Himalayan ridges near Kedarnath',
        caption: 'Optional Kedarnath helicopter shuttle views',
        location: 'Garhwal Himalayas',
      },
    ],
    faqs: [
      {
        question: 'How much does the 12-day Chardham Yatra Package cost from Delhi or Haridwar?',
        answer:
          'The 12-day Chardham Yatra Package starts at ₹32,500 per person for Deluxe Comfort hotels and ₹44,800 per person for Premium Heritage stays (based on 4–6 travellers sharing a private vehicle). Ex-Haridwar packages of 10 days start at ₹27,500 per person.',
      },
      {
        question: 'What is the best time to take the Chardham Yatra in 2027?',
        answer:
          'The two safest and clearest travel windows are May to mid-June (before monsoon) and mid-September to late October (post-monsoon). SpinTripp pauses standard road departures during heavy July–August monsoon weeks for passenger safety.',
      },
      {
        question: 'Is the Chardham Yatra suitable for senior citizens?',
        answer:
          'Yes. Gangotri and Badrinath are directly accessible by car, Yamunotri offers palki and pony options for its 6 km path, and for Kedarnath we assist with helicopter shuttles or palki bookings so elders avoid the 16 km uphill trek.',
      },
      {
        question: 'Is Uttarakhand Chardham Yatra Registration mandatory and included?',
        answer:
          'Yes, biometric/online Uttarakhand Tourism Yatra Registration is mandatory for all pilgrims. SpinTripp completes your official registration and issues verified QR Yatra passes before departure at no extra service fee.',
      },
      {
        question: 'What meals are provided during the Chardham Yatra?',
        answer:
          'All SpinTripp packages include freshly prepared, hygienic pure-vegetarian breakfasts and dinners (MAP plan) at your hotels. Jain and no-onion-no-garlic meals can be arranged on advance request.',
      },
      {
        question: 'Can I book a private customised family departure instead of a group tour?',
        answer:
          'Absolutely. Over 70% of our pilgrims travel on private custom dates with their own dedicated Innova Crysta or Tempo Traveller, allowing flexible start times and hotel category upgrades.',
      },
    ],
    destinationSlugs: ['yamunotri', 'gangotri', 'kedarnath', 'badrinath'],
    relatedPackagePaths: ['/chardham-helicopter-package', '/do-dham-yatra', '/kedarnath-yatra-from-delhi'],
    blogSlugs: ['chardham-yatra-complete-guide-2027', 'chardham-yatra-budget-from-delhi', 'chardham-yatra-packing-checklist'],
  },
  {
    slug: 'kedarnath-tour-package',
    sku: 'SPT-KEDARNATH-01',
    path: '/kedarnath-tour-package',
    title: 'Kedarnath Tour Package',
    primaryKeyword: 'Kedarnath Tour Package',
    seoTitle: 'Kedarnath Tour Package 2027 (5 Days Ex-Haridwar) | SpinTripp',
    metaDescription:
      '5-day Kedarnath Tour Package from Haridwar starting at ₹13,900 with verified stays, pure veg meals, Yatra registration, and helicopter or trek support.',
    category: 'single-dham',
    duration: '5 Days / 4 Nights',
    durationDays: 5,
    pickup: 'Haridwar / Rishikesh',
    travelMode: 'Private SUV / Tempo Traveller',
    startingPrice: '₹13,900',
    numericPrice: 13900,
    shortHighlight:
      'Focused 5-day pilgrimage from Haridwar to Shri Kedarnath Jyotirlinga with Guptkashi base stay, evening aarti, and Devprayag visit.',
    heroImage: IMAGES.kedarnath,
    heroAlt: 'Kedarnath Temple stone architecture beneath snow-covered Himalayan peaks on SpinTripp Kedarnath Tour Package',
    overviewParagraphs: [
      'Our 5-day, 4-night Kedarnath Tour Package from Haridwar starts at ₹13,900 per person and is built for devotees seeking an unhurried, deeply spiritual visit to one of India’s twelve sacred Jyotirlingas at 3,583 metres.',
      'Unlike rushed 3-day weekend sprints, this itinerary includes two recovery nights in Guptkashi/Sitapur and a dedicated overnight stay near Kedarnath Temple so you can witness both the evening Shayan Aarti and early morning Abhishek darshan without altitude exhaustion.',
    ],
    quickFacts: {
      duration: '5 Days / 4 Nights',
      pickup: 'Haridwar / Rishikesh',
      mode: 'Private SUV / Tempo Traveller',
      startingPrice: '₹13,900 / person',
      bestSeason: 'May – June & Sept – Oct',
      groupStyle: 'Private & Fixed Group',
    },
    itinerary: [
      {
        day: 1,
        title: 'Haridwar to Guptkashi via Devprayag & Rudraprayag',
        route: 'Haridwar → Rishikesh → Devprayag → Rudraprayag → Guptkashi',
        distance: '205 km (7–8 hrs)',
        altitude: '1,319 m',
        meals: 'Dinner',
        stay: 'Guptkashi / Sitapur',
        description:
          'Morning pickup from Haridwar Railway Station or Rishikesh. Drive along the Alaknanda and Mandakini valleys with a photo halt at Devprayag Sangam. Check into your Guptkashi hotel for a warm dinner and trek briefing.',
        highlights: ['Devprayag confluence view', 'Rudraprayag Mandakini entry', 'Trek & registration briefing'],
      },
      {
        day: 2,
        title: 'Guptkashi to Kedarnath Dham — Trek or Helicopter',
        route: 'Guptkashi → Sonprayag → Gaurikund → Kedarnath',
        distance: '30 km drive + 16 km trek',
        altitude: '3,583 m',
        meals: 'Breakfast & Dinner',
        stay: 'Kedarnath Top',
        description:
          'Early breakfast and transfer to Sonprayag (or Phata/Sirsi helipad for helicopter guests). Ascend the 16 km stone trail to Kedarnath Shrine, check into your pre-booked stay near the temple, and join the evening aarti.',
        highlights: ['Gaurikund hot spring start', 'Kedarnath evening aarti', 'Overnight stay at Kedarnath'],
      },
      {
        day: 3,
        title: 'Kedarnath Morning Darshan & Descent to Guptkashi',
        route: 'Kedarnath → Gaurikund → Sonprayag → Guptkashi',
        distance: '16 km descent + 30 km drive',
        altitude: '1,319 m',
        meals: 'Breakfast & Dinner',
        stay: 'Guptkashi',
        description:
          'Wake early for morning darshan at Kedarnath Jyotirlinga and visit Bhairavnath Temple or Adi Shankaracharya Samadhi. Descend at your pace to Gaurikund and return to Guptkashi for rest.',
        highlights: ['Morning Jyotirlinga darshan', 'Adi Shankaracharya Samadhi', 'Relaxed evening in Guptkashi'],
      },
      {
        day: 4,
        title: 'Guptkashi to Rishikesh / Haridwar via Triyuginarayan (Optional)',
        route: 'Guptkashi → Rudraprayag → Rishikesh / Haridwar',
        distance: '205 km (7 hrs)',
        altitude: '372 m',
        meals: 'Breakfast & Dinner',
        stay: 'Rishikesh / Haridwar',
        description:
          'Optional morning visit to Triyuginarayan Temple (wedding site of Lord Shiva and Parvati) before driving back to Rishikesh or Haridwar in time for evening Ganga Aarti.',
        highlights: ['Optional Triyuginarayan Temple', 'Evening Ganga Aarti by the river'],
      },
      {
        day: 5,
        title: 'Haridwar Departure',
        route: 'Haridwar Hotel → Railway Station / Dehradun Airport',
        distance: 'Local / 38 km',
        altitude: '314 m',
        meals: 'Breakfast',
        stay: 'Tour concludes',
        description:
          'After breakfast, drop-off at Haridwar Railway Station or Jolly Grant Airport (Dehradun) for your onward journey home.',
        highlights: ['Punctual station or airport drop'],
      },
    ],
    inclusions: [
      '4 nights verified hotel accommodation (2 nights Guptkashi, 1 night Kedarnath, 1 night Haridwar/Rishikesh)',
      'Pure vegetarian breakfast and dinner throughout the yatra',
      'Private AC cab / Tempo Traveller from Haridwar with hill-experienced driver',
      'All road tolls, green card, mountain permits, and driver allowances',
      'Uttarakhand Yatra Registration & Kedarnath slot booking assistance',
    ],
    exclusions: [
      'Kedarnath helicopter ticket, pony, or palki charges (assisted at actuals)',
      'Sonprayag–Gaurikund local government shuttle fare',
      'Lunches, personal expenses, and special temple puja donations',
      '5% GST and personal travel insurance',
    ],
    hotelTiers: [
      {
        category: 'Deluxe Comfort',
        pricePerPerson: '₹13,900',
        numericPrice: 13900,
        stayStyle: 'Clean mountain hotels & verified Kedarnath lodge',
        properties: 'Kedar River Retreat (Guptkashi), Behl Ashram / GMVN (Kedarnath), Hotel Alpana (Haridwar)',
        idealFor: 'Solo devotees, couples, and families',
      },
      {
        category: 'Premium Stay',
        pricePerPerson: '₹19,500',
        numericPrice: 19500,
        stayStyle: 'Boutique valley resorts + best available heated Kedarnath stay',
        properties: 'Villa Aadhya / Char Machan (Guptkashi), Premium Camp / Cottage (Kedarnath), Haveli Hari Ganga (Haridwar)',
        idealFor: 'Families and elders seeking maximum comfort',
      },
    ],
    departureDates: [
      { month: 'May 2027', dates: 'Every Tuesday, Thursday & Saturday', availability: 'Filling fast' },
      { month: 'June 2027', dates: 'Every Tuesday & Saturday', availability: 'Available' },
      { month: 'Sept – Oct 2027', dates: 'Every Wednesday & Saturday', availability: 'Available' },
    ],
    gallery: [
      { src: IMAGES.kedarnath, alt: 'Kedarnath Temple against snow peaks at golden sunrise', caption: 'Shri Kedarnath Jyotirlinga at dawn', location: 'Kedarnath (3,583 m)' },
      { src: IMAGES.haridwar, alt: 'Haridwar evening Ganga Aarti lamps on the Ganges', caption: 'Evening Ganga Aarti in Haridwar', location: 'Haridwar' },
      { src: IMAGES.helicopter, alt: 'Helicopter approaching Kedarnath valley over Himalayan ridges', caption: 'Optional Phata–Kedarnath helicopter shuttle', location: 'Mandakini Valley' },
      { src: IMAGES.gangotri, alt: 'Garhwal Himalayan pine valleys and glacial river en route', caption: 'Scenic Garhwal river valleys', location: 'Garhwal Route' },
    ],
    faqs: [
      {
        question: 'How long is the Kedarnath trek from Gaurikund?',
        answer:
          'The paved Kedarnath trek from Gaurikund is approximately 16 km one way, taking 6 to 8 hours uphill at a steady walking pace. Ponies, palkis, pithus, and helicopter shuttles are available for pilgrims who prefer not to walk.',
      },
      {
        question: 'Can SpinTripp assist with Kedarnath helicopter shuttle tickets?',
        answer:
          'Yes. While Kedarnath shuttle tickets are issued exclusively through the official IRCTC HeliYatra portal, our team guides you through exact booking windows and coordinates helipad transfers from Guptkashi, Phata, or Sirsi.',
      },
      {
        question: 'Is accommodation at Kedarnath top included in the package?',
        answer:
          'Yes, 1 night clean accommodation near Kedarnath Temple with warm bedding and hot water is included in your 5-day Kedarnath Tour Package.',
      },
      {
        question: 'What is the starting cost of the Kedarnath Tour Package from Haridwar?',
        answer:
          'The 5-day Kedarnath Tour Package from Haridwar starts at ₹13,900 per person for Deluxe Comfort hotels including transport, breakfast, dinner, and registration assistance.',
      },
    ],
    destinationSlugs: ['kedarnath'],
    relatedPackagePaths: ['/kedarnath-yatra-from-delhi', '/do-dham-yatra', '/chardham-yatra-package'],
    blogSlugs: ['kedarnath-yatra-registration-guide-2027', 'kedarnath-trek-difficulty-and-preparation'],
  },
  {
    slug: 'kedarnath-yatra-from-delhi',
    sku: 'SPT-KEDARNATH-02',
    path: '/kedarnath-yatra-from-delhi',
    title: 'Kedarnath Yatra from Delhi',
    primaryKeyword: 'Kedarnath Yatra from Delhi',
    seoTitle: 'Kedarnath Yatra from Delhi 2027 (6 Days) — All-Inclusive | SpinTripp',
    metaDescription:
      '6-day Kedarnath Yatra from Delhi starting at ₹16,500. Includes Delhi pickup, Guptkashi & Kedarnath stays, veg meals, Yatra registration & trek support.',
    category: 'delhi',
    duration: '6 Days / 5 Nights',
    durationDays: 6,
    pickup: 'New Delhi (Airport / Station / Home)',
    travelMode: 'AC Tempo Traveller / Innova Crysta',
    startingPrice: '₹16,500',
    numericPrice: 16500,
    shortHighlight:
      'Door-to-door 6-day Kedarnath pilgrimage from New Delhi via Haridwar and Guptkashi with zero train or bus transfer hassles.',
    heroImage: IMAGES.kedarnath,
    heroAlt: 'Kedarnath Temple morning light for SpinTripp Kedarnath Yatra from Delhi pilgrims',
    overviewParagraphs: [
      'Our 6-day, 5-night Kedarnath Yatra from Delhi (starting at ₹16,500 per person) takes care of every kilometre from your pickup point in Delhi NCR right to Gaurikund and back—eliminating train ticket waitlists and multiple taxi handoffs in Haridwar.',
      'Designed specifically for working professionals, families, and weekend-plus travellers from Delhi, Noida, and Gurugram, the route includes an overnight acclimatisation pause in Haridwar/Rishikesh, two comfortable nights in Guptkashi, and one night at Kedarnath shrine.',
    ],
    quickFacts: {
      duration: '6 Days / 5 Nights',
      pickup: 'New Delhi / NCR',
      mode: 'Private Innova / AC Tempo Traveller',
      startingPrice: '₹16,500 / person',
      bestSeason: 'May – June & Sept – Oct',
      groupStyle: 'Weekly Fixed & Private',
    },
    itinerary: [
      {
        day: 1,
        title: 'New Delhi to Haridwar / Rishikesh',
        route: 'New Delhi → Meerut Expressway → Haridwar / Rishikesh',
        distance: '235 km (5–6 hrs)',
        altitude: '372 m',
        meals: 'Dinner',
        stay: 'Haridwar / Rishikesh',
        description:
          'Morning pickup from New Delhi Airport, Railway Station, or Connaught Place. Drive smoothly via the Delhi–Meerut Expressway, check in at Haridwar or Rishikesh, and attend evening Ganga Aarti.',
        highlights: ['Direct Delhi NCR pickup', 'Evening Ganga Aarti', 'Early rest before mountain ascent'],
      },
      {
        day: 2,
        title: 'Haridwar to Guptkashi via Devprayag',
        route: 'Haridwar → Devprayag → Srinagar → Rudraprayag → Guptkashi',
        distance: '205 km (7–8 hrs)',
        altitude: '1,319 m',
        meals: 'Breakfast & Dinner',
        stay: 'Guptkashi',
        description:
          'Scenic full-day mountain drive along the Ganga and Alaknanda valleys. Stop at Devprayag Sangam before reaching Guptkashi by late afternoon.',
        highlights: ['Devprayag Sangam', 'Mandakini Valley drive', 'Kedarnath trek briefing'],
      },
      {
        day: 3,
        title: 'Guptkashi to Kedarnath Dham — Evening Aarti',
        route: 'Guptkashi → Sonprayag → Gaurikund → Kedarnath (16 km)',
        distance: '30 km drive + 16 km trek',
        altitude: '3,583 m',
        meals: 'Breakfast & Dinner',
        stay: 'Kedarnath Top',
        description:
          'Head early to Sonprayag and Gaurikund to ascend to Kedarnath Temple via trek, pony, palki, or pre-booked helicopter. Attend evening darshan and Shayan Aarti.',
        highlights: ['Kedarnath Jyotirlinga darshan', 'Evening temple aarti', 'Stay steps from the shrine'],
      },
      {
        day: 4,
        title: 'Kedarnath Morning Darshan & Return to Guptkashi',
        route: 'Kedarnath → Gaurikund → Sonprayag → Guptkashi',
        distance: '16 km descent + 30 km drive',
        altitude: '1,319 m',
        meals: 'Breakfast & Dinner',
        stay: 'Guptkashi',
        description:
          'Complete morning prayers, visit Adi Shankaracharya Samadhi, and descend comfortably to Gaurikund for transfer back to your Guptkashi hotel.',
        highlights: ['Morning Abhishek darshan', 'Full evening rest in Guptkashi'],
      },
      {
        day: 5,
        title: 'Guptkashi to Rishikesh / Haridwar',
        route: 'Guptkashi → Rudraprayag → Rishikesh',
        distance: '190 km (6–7 hrs)',
        altitude: '372 m',
        meals: 'Breakfast & Dinner',
        stay: 'Rishikesh',
        description:
          'Return to the plains of Rishikesh with an afternoon stroll across Ram Jhula and peaceful evening by the Ganges.',
        highlights: ['Rishikesh ghats & cafes', 'Celebratory vegetarian dinner'],
      },
      {
        day: 6,
        title: 'Rishikesh to New Delhi Drop-off',
        route: 'Rishikesh → New Delhi',
        distance: '240 km (5–6 hrs)',
        altitude: '216 m',
        meals: 'Breakfast',
        stay: 'Tour concludes',
        description:
          'Post-breakfast drive back to New Delhi for afternoon drop-off at IGI Airport, Railway Station, or home.',
        highlights: ['Direct Delhi NCR drop-off by late afternoon'],
      },
    ],
    inclusions: [
      'Round-trip AC transport directly from New Delhi / NCR',
      '5 nights clean hotel accommodation across Haridwar, Guptkashi, Kedarnath & Rishikesh',
      'Daily vegetarian breakfast and dinner (MAP plan)',
      'Uttarakhand Chardham/Kedarnath biometric registration assistance',
      'All interstate taxes, tolls, hill permits, parking, and driver expenses',
    ],
    exclusions: [
      'Helicopter shuttle tickets, pony/palki charges, and Sonprayag local jeep',
      'Lunches, snacks, personal tips, and temple puja donations',
      '5% GST and personal travel insurance',
    ],
    hotelTiers: [
      {
        category: 'Deluxe Comfort',
        pricePerPerson: '₹16,500',
        numericPrice: 16500,
        stayStyle: 'Verified 3-star hotels & Kedarnath camp/lodge',
        properties: 'Hotel Alpana (Haridwar), Kedar River Retreat (Guptkashi), GMVN / Behl Ashram (Kedarnath)',
        idealFor: 'Groups & families departing from Delhi NCR',
      },
      {
        category: 'Premium Comfort',
        pricePerPerson: '₹22,900',
        numericPrice: 22900,
        stayStyle: 'Boutique Himalayan stays + Innova Crysta',
        properties: 'Divine Resort (Rishikesh), Villa Aadhya (Guptkashi), Best Available Near Temple (Kedarnath)',
        idealFor: 'Private families preferring extra comfort',
      },
    ],
    departureDates: [
      { month: 'May 2027', dates: 'May 08, May 14, May 22, May 29', availability: 'Filling fast' },
      { month: 'June 2027', dates: 'June 05, June 12, June 19', availability: 'Available' },
      { month: 'Sept – Oct 2027', dates: 'Sept 11, Sept 25, Oct 09, Oct 16', availability: 'Available' },
    ],
    gallery: [
      { src: IMAGES.kedarnath, alt: 'Kedarnath Temple beneath Himalayan peaks', caption: 'Kedarnath Shrine at 3,583 m', location: 'Kedarnath' },
      { src: IMAGES.haridwar, alt: 'Haridwar Ganga Aarti ceremony on Day 1 from Delhi', caption: 'Day 1 evening Ganga Aarti', location: 'Haridwar' },
      { src: IMAGES.helicopter, alt: 'Helicopter service option over Garhwal Himalayas', caption: 'Optional helicopter upgrade from Phata', location: 'Phata Helipad' },
      { src: IMAGES.badrinath, alt: 'Himalayan peaks and rivers of Uttarakhand', caption: 'Easy add-on to Badrinath (Do Dham)', location: 'Garhwal Himalayas' },
    ],
    faqs: [
      {
        question: 'How many days are needed for Kedarnath Yatra from Delhi?',
        answer:
          'A comfortable Kedarnath Yatra from Delhi takes 6 days and 5 nights by road, allowing safe driving hours, acclimatisation in Guptkashi, and one overnight stay at Kedarnath.',
      },
      {
        question: 'What is the total distance from Delhi to Kedarnath?',
        answer:
          'The road distance from New Delhi to Gaurikund is approximately 455 km, followed by the 16 km trek (or 8-minute helicopter flight from Phata/Sirsi) to Kedarnath Temple.',
      },
      {
        question: 'Where in Delhi does SpinTripp pick up passengers?',
        answer:
          'For private cars, we pick up directly from your home, IGI Airport, or New Delhi Railway Station. For group Tempo Travellers, boarding points are Akshardham, Connaught Place, and Kaushambi Metro.',
      },
    ],
    destinationSlugs: ['kedarnath'],
    relatedPackagePaths: ['/kedarnath-tour-package', '/do-dham-yatra', '/chardham-yatra-package'],
    blogSlugs: ['chardham-yatra-budget-from-delhi', 'kedarnath-yatra-registration-guide-2027'],
  },
  {
    slug: 'badrinath-tour-package',
    sku: 'SPT-BADRINATH-01',
    path: '/badrinath-tour-package',
    title: 'Badrinath Tour Package',
    primaryKeyword: 'Badrinath Tour Package',
    seoTitle: 'Badrinath Tour Package 2027 (4 Days Ex-Haridwar) | SpinTripp',
    metaDescription:
      '4-day Badrinath Tour Package from Haridwar starting at ₹11,800. Zero-trek road shrine for elders, including Tapt Kund, Mana Village & Joshimath stays.',
    category: 'single-dham',
    duration: '4 Days / 3 Nights',
    durationDays: 4,
    pickup: 'Haridwar / Rishikesh',
    travelMode: 'Private Sedan / Innova / Tempo Traveller',
    startingPrice: '₹11,800',
    numericPrice: 11800,
    shortHighlight:
      'Zero-trek pilgrimage to Shri Badrinath Dham, Tapt Kund hot springs, Mana Village, and Panch Prayag confluences—ideal for senior citizens.',
    heroImage: IMAGES.badrinath,
    heroAlt: 'Badrinath Temple colorful facade beside Alaknanda river with Neelkanth Peak on SpinTripp Badrinath Tour Package',
    overviewParagraphs: [
      'The 4-day, 3-night Badrinath Tour Package from Haridwar starts at ₹11,800 per person and requires zero mountain trekking—your vehicle drives right up to Badrinath town beside the Alaknanda River.',
      'This makes Badrinath the most accessible Himalayan Dham for senior citizens and multi-generational families. Our route includes Joshimath’s Narsingh Temple, sacred dips in Tapt Kund, Brahma Kapal rituals, Mana Village (Vyas Gufa & Bhim Pul), and scenic stops at Devprayag and Rudraprayag.',
    ],
    quickFacts: {
      duration: '4 Days / 3 Nights',
      pickup: 'Haridwar / Rishikesh',
      mode: 'Private AC Car / Innova',
      startingPrice: '₹11,800 / person',
      bestSeason: 'May – June & Sept – Nov',
      groupStyle: 'Private & Senior-Friendly',
    },
    itinerary: [
      {
        day: 1,
        title: 'Haridwar to Joshimath / Pipalkoti',
        route: 'Haridwar → Devprayag → Rudraprayag → Karnaprayag → Joshimath',
        distance: '255 km (8 hrs)',
        altitude: '1,875 m',
        meals: 'Dinner',
        stay: 'Joshimath / Pipalkoti',
        description:
          'Depart Haridwar after breakfast and journey through the sacred Panch Prayag river confluences—Devprayag, Rudraprayag, Karnaprayag, and Nandprayag. Arrive in Joshimath for evening check-in.',
        highlights: ['Four Panch Prayag viewpoints', 'Alaknanda gorge drive', 'Overnight acclimatisation at Joshimath'],
      },
      {
        day: 2,
        title: 'Joshimath to Badrinath Dham & Mana Village',
        route: 'Joshimath → Vishnuprayag → Badrinath → Mana Village',
        distance: '45 km (2 hrs)',
        altitude: '3,133 m',
        meals: 'Breakfast & Dinner',
        stay: 'Badrinath',
        description:
          'Visit Narsingh Temple in Joshimath before a short 2-hour drive to Badrinath. Bathe in warm Tapt Kund, have darshan of Lord Badri Vishal, and spend the afternoon exploring Mana Village—Vyas Gufa, Ganesh Gufa, and Bhim Pul.',
        highlights: ['Narsingh Temple Joshimath', 'Tapt Kund & Badrinath Darshan', 'Mana Village & Saraswati origin'],
      },
      {
        day: 3,
        title: 'Badrinath Morning Puja to Rudraprayag / Srinagar',
        route: 'Badrinath → Pandukeshwar → Karnaprayag → Rudraprayag',
        distance: '160 km (5–6 hrs)',
        altitude: '895 m',
        meals: 'Breakfast & Dinner',
        stay: 'Rudraprayag / Srinagar',
        description:
          'Attend early morning Maha Abhishek or general darshan and optional Brahma Kapal rituals. Stop at Yogdhyan Badri in Pandukeshwar on your scenic drive down to Rudraprayag.',
        highlights: ['Morning Badrinath darshan', 'Pandukeshwar Yogdhyan Badri', 'Riverside hotel stay'],
      },
      {
        day: 4,
        title: 'Rudraprayag to Haridwar Departure',
        route: 'Rudraprayag → Devprayag → Rishikesh → Haridwar',
        distance: '165 km (5 hrs)',
        altitude: '314 m',
        meals: 'Breakfast',
        stay: 'Tour concludes',
        description:
          'After breakfast, drive back through Rishikesh to Haridwar Railway Station or Dehradun Airport for your onward return.',
        highlights: ['Rishikesh short stop', 'On-time Haridwar / Airport drop'],
      },
    ],
    inclusions: [
      '3 nights clean hotel stay (Joshimath/Pipalkoti, Badrinath, Rudraprayag)',
      'Pure vegetarian breakfast and dinner (MAP plan)',
      'Private AC vehicle from Haridwar with experienced Garhwal driver',
      'Mana Village local sightseeing, road tolls, green card, and permits',
      'Mandatory Uttarakhand Yatra Registration assistance',
    ],
    exclusions: [
      'Lunches, temple Maha Abhishek puja tickets, and personal tips',
      '5% GST and personal medical/travel insurance',
    ],
    hotelTiers: [
      {
        category: 'Deluxe Comfort',
        pricePerPerson: '₹11,800',
        numericPrice: 11800,
        stayStyle: 'Clean 3-star hotels near Badrinath Temple',
        properties: 'Hotel Mount View (Joshimath), Hotel Narayan Palace (Badrinath), Monal Resort (Rudraprayag)',
        idealFor: 'Families & elders',
      },
      {
        category: 'Premium Heritage',
        pricePerPerson: '₹17,400',
        numericPrice: 17400,
        stayStyle: 'Heated premium properties with mountain views',
        properties: 'Tattva Top (Joshimath), Sarovar Portico / Amritara (Badrinath), Sterling Rudraprayag',
        idealFor: 'Luxury & senior comfort',
      },
    ],
    departureDates: [
      { month: 'May – June 2027', dates: 'Daily private departures & Friday group batches', availability: 'Available' },
      { month: 'Sept – Nov 2027', dates: 'Daily private departures until kapat closing', availability: 'Available' },
    ],
    gallery: [
      { src: IMAGES.badrinath, alt: 'Badrinath Temple with Neelkanth Peak in morning sun', caption: 'Shri Badrinath Temple & Alaknanda River', location: 'Badrinath (3,133 m)' },
      { src: IMAGES.haridwar, alt: 'Haridwar Ganga Aarti ceremony before departure', caption: 'Sacred Ganga Aarti at Haridwar', location: 'Haridwar' },
      { src: IMAGES.gangotri, alt: 'Mountain valleys and pine forests of Garhwal', caption: 'Alaknanda valley alpine scenery', location: 'Joshimath Route' },
      { src: IMAGES.helicopter, alt: 'Helicopter views of Neelkanth snow peaks', caption: 'High Himalayan peaks around Badrinath', location: 'Chamoli District' },
    ],
    faqs: [
      {
        question: 'Is there any walking or trekking required for Badrinath Temple?',
        answer:
          'No trekking is required. Vehicles reach the Badrinath parking area about 400 metres from the temple, and e-rickshaws/wheelchairs are readily available for senior citizens.',
      },
      {
        question: 'Is Mana Village included in the Badrinath Tour Package?',
        answer:
          'Yes, Mana Village—just 3 km beyond Badrinath Temple, featuring Vyas Gufa, Ganesh Gufa, and Bhim Pul—is included in every SpinTripp Badrinath itinerary.',
      },
      {
        question: 'When does Badrinath Temple close for winter?',
        answer:
          'Badrinath Temple usually remains open from early May until mid-November (around Bhai Dooj), making it the longest-open shrine of the four Dhams.',
      },
    ],
    destinationSlugs: ['badrinath'],
    relatedPackagePaths: ['/do-dham-yatra', '/chardham-yatra-package', '/chardham-helicopter-package'],
    blogSlugs: ['chardham-yatra-complete-guide-2027', 'chardham-yatra-packing-checklist'],
  },
  {
    slug: 'do-dham-yatra',
    sku: 'SPT-DODHAM-01',
    path: '/do-dham-yatra',
    title: 'Do Dham Yatra Package',
    primaryKeyword: 'Do Dham Yatra Package',
    seoTitle: 'Do Dham Yatra Package 2027 — Kedarnath & Badrinath (7 Days) | SpinTripp',
    metaDescription:
      '7-day Do Dham Yatra Package covering Kedarnath & Badrinath from Haridwar or Delhi at ₹21,500 with verified stays, veg meals, Chopta route & Mana Village.',
    category: 'circuit',
    duration: '7 Days / 6 Nights',
    durationDays: 7,
    pickup: 'Haridwar / Delhi',
    travelMode: 'Private Innova / Tempo Traveller',
    startingPrice: '₹21,500',
    numericPrice: 21500,
    shortHighlight:
      'Combine Lord Shiva’s Kedarnath Jyotirlinga and Lord Vishnu’s Badrinath Dham in one balanced 7-day pilgrimage via Chopta and Mana Village.',
    heroImage: IMAGES.badrinath,
    heroAlt: 'Badrinath Temple and Himalayan peaks featured in the SpinTripp Do Dham Yatra Package',
    overviewParagraphs: [
      'Our 7-day, 6-night Do Dham Yatra Package (starting at ₹21,500 per person from Haridwar) unites Uttarakhand’s two most revered shrines—Kedarnath and Badrinath—in a single well-paced itinerary ideal for travellers who have one week off work.',
      'Between the two Dhams, you cross the lush alpine meadows of Chopta (often called the Mini Switzerland of Uttarakhand) and visit Joshimath, Tapt Kund, and Mana Village before returning along the sacred Panch Prayag river confluences.',
    ],
    quickFacts: {
      duration: '7 Days / 6 Nights',
      pickup: 'Haridwar / Delhi',
      mode: 'Private SUV / Tempo Traveller',
      startingPrice: '₹21,500 / person',
      bestSeason: 'May – June & Sept – Oct',
      groupStyle: 'Private & Fixed Group',
    },
    itinerary: [
      {
        day: 1,
        title: 'Haridwar to Guptkashi via Devprayag',
        route: 'Haridwar → Devprayag → Rudraprayag → Guptkashi',
        distance: '205 km (7–8 hrs)',
        altitude: '1,319 m',
        meals: 'Dinner',
        stay: 'Guptkashi',
        description: 'Begin from Haridwar along the Ganga and Alaknanda valleys to Guptkashi. Evening briefing for Kedarnath darshan.',
        highlights: ['Devprayag Sangam', 'Guptkashi valley stay'],
      },
      {
        day: 2,
        title: 'Guptkashi to Kedarnath Dham',
        route: 'Guptkashi → Sonprayag → Gaurikund → Kedarnath',
        distance: '30 km drive + 16 km trek/heli',
        altitude: '3,583 m',
        meals: 'Breakfast & Dinner',
        stay: 'Kedarnath Top',
        description: 'Ascend to Kedarnath via trek, pony, palki, or helicopter shuttle. Attend evening darshan and Shayan Aarti.',
        highlights: ['Kedarnath Jyotirlinga darshan', 'Evening temple aarti'],
      },
      {
        day: 3,
        title: 'Kedarnath Morning Darshan & Descent to Guptkashi',
        route: 'Kedarnath → Gaurikund → Guptkashi',
        distance: '16 km descent + 30 km drive',
        altitude: '1,319 m',
        meals: 'Breakfast & Dinner',
        stay: 'Guptkashi',
        description: 'Morning temple prayers and unhurried descent back to your comfortable Guptkashi base hotel.',
        highlights: ['Morning Abhishek darshan', 'Full recovery evening'],
      },
      {
        day: 4,
        title: 'Guptkashi to Badrinath via Chopta & Joshimath',
        route: 'Guptkashi → Ukhimath → Chopta → Gopeshwar → Joshimath → Badrinath',
        distance: '190 km (7–8 hrs)',
        altitude: '3,133 m',
        meals: 'Breakfast & Dinner',
        stay: 'Badrinath',
        description: 'Drive across the cedar-lined meadows of Chopta and Joshimath into Badrinath valley. Evening darshan after Tapt Kund dip.',
        highlights: ['Chopta alpine meadow crossing', 'Tapt Kund & evening Badrinath darshan'],
      },
      {
        day: 5,
        title: 'Badrinath, Mana Village & Drive to Rudraprayag',
        route: 'Badrinath → Mana Village → Karnaprayag → Rudraprayag',
        distance: '160 km (6 hrs)',
        altitude: '895 m',
        meals: 'Breakfast & Dinner',
        stay: 'Rudraprayag',
        description: 'Morning Badrinath prayers and Mana Village sightseeing (Vyas Gufa, Bhim Pul) before driving down to Rudraprayag.',
        highlights: ['Mana Village walk', 'Alaknanda valley descent'],
      },
      {
        day: 6,
        title: 'Rudraprayag to Rishikesh / Haridwar',
        route: 'Rudraprayag → Devprayag → Rishikesh / Haridwar',
        distance: '165 km (5 hrs)',
        altitude: '372 m',
        meals: 'Breakfast & Dinner',
        stay: 'Rishikesh / Haridwar',
        description: 'Arrive in Rishikesh/Haridwar by afternoon to visit Ram Jhula and attend evening Ganga Aarti.',
        highlights: ['Ram Jhula & Parmarth Niketan', 'Evening Ganga Aarti'],
      },
      {
        day: 7,
        title: 'Haridwar Departure (or Extension to Delhi)',
        route: 'Haridwar Station / Dehradun Airport',
        distance: 'Local / 38 km',
        altitude: '314 m',
        meals: 'Breakfast',
        stay: 'Tour concludes',
        description: 'Post-breakfast drop-off at Haridwar Station, Dehradun Airport, or optional highway drop to New Delhi.',
        highlights: ['Timely onward drop-off'],
      },
    ],
    inclusions: [
      '6 nights verified hotel accommodation across Guptkashi, Kedarnath, Badrinath, Rudraprayag & Haridwar',
      'Pure vegetarian breakfast and dinner throughout',
      'Private AC vehicle with mountain-certified driver, fuel, tolls & permits',
      'Mandatory Uttarakhand Yatra Registration for Kedarnath & Badrinath',
      '24/7 SpinTripp Garhwal on-route assistance',
    ],
    exclusions: [
      'Kedarnath helicopter, pony, or palki charges',
      'Lunches, Sonprayag local jeep fare, and temple puja donations',
      '5% GST and travel insurance',
    ],
    hotelTiers: [
      {
        category: 'Deluxe Comfort',
        pricePerPerson: '₹21,500',
        numericPrice: 21500,
        stayStyle: 'Clean 3-star hotels + verified Kedarnath stay',
        properties: 'Kedar River Retreat, GMVN Kedarnath, Hotel Narayan Palace (Badrinath), Monal Resort',
        idealFor: 'Families & couples on a 1-week schedule',
      },
      {
        category: 'Premium Heritage',
        pricePerPerson: '₹29,800',
        numericPrice: 29800,
        stayStyle: 'Top-rated resorts & heated mountain rooms',
        properties: 'Villa Aadhya, Best Available Kedarnath, Sarovar Portico Badrinath, Sterling Rudraprayag',
        idealFor: 'Senior pilgrims & luxury comfort',
      },
    ],
    departureDates: [
      { month: 'May 2027', dates: 'May 11, May 18, May 25', availability: 'Filling fast' },
      { month: 'June 2027', dates: 'June 04, June 11, June 18', availability: 'Available' },
      { month: 'Sept – Oct 2027', dates: 'Sept 14, Sept 28, Oct 12, Oct 19', availability: 'Available' },
    ],
    gallery: [
      { src: IMAGES.kedarnath, alt: 'Kedarnath Temple during Do Dham Yatra', caption: 'Kedarnath Jyotirlinga', location: 'Kedarnath' },
      { src: IMAGES.badrinath, alt: 'Badrinath Temple beside Alaknanda River', caption: 'Badrinath Dham & Neelkanth Peak', location: 'Badrinath' },
      { src: IMAGES.haridwar, alt: 'Haridwar evening Ganga Aarti', caption: 'Evening Ganga Aarti in Haridwar', location: 'Haridwar' },
      { src: IMAGES.helicopter, alt: 'Optional helicopter flight over Kedarnath valley', caption: 'Optional Kedarnath helicopter shuttle', location: 'Phata / Sirsi' },
    ],
    faqs: [
      {
        question: 'Which two shrines are included in the Do Dham Yatra Package?',
        answer:
          'SpinTripp’s Do Dham Yatra Package covers Shri Kedarnath Dham (Lord Shiva) and Shri Badrinath Dham (Lord Vishnu), plus Mana Village and Panch Prayag viewpoints.',
      },
      {
        question: 'Can we start the Do Dham Yatra from Delhi instead of Haridwar?',
        answer:
          'Yes. Adding Delhi round-trip transfers extends the itinerary to 8 days / 7 nights for an additional ₹3,200 per person.',
      },
      {
        question: 'Is Do Dham Yatra suitable for pilgrims with limited leave?',
        answer:
          'Yes—7 days ex-Haridwar fits cleanly inside a single working week plus two weekends while still preserving safe daytime driving and full acclimatisation.',
      },
    ],
    destinationSlugs: ['kedarnath', 'badrinath'],
    relatedPackagePaths: ['/chardham-yatra-package', '/kedarnath-tour-package', '/badrinath-tour-package'],
    blogSlugs: ['chardham-yatra-complete-guide-2027', 'kedarnath-trek-difficulty-and-preparation'],
  },
  {
    slug: 'yamunotri-tour-package',
    sku: 'SPT-YAMUNOTRI-01',
    path: '/yamunotri-tour-package',
    title: 'Yamunotri Tour Package',
    primaryKeyword: 'Yamunotri Tour Package',
    seoTitle: 'Yamunotri Tour Package 2027 (4 Days Ex-Haridwar) | SpinTripp',
    metaDescription:
      '4-day Yamunotri Tour Package from Haridwar starting at ₹11,400. Includes Mussoorie, Barkot valley stay, Janki Chatti transfer, Surya Kund & Yatra registration.',
    category: 'single-dham',
    duration: '4 Days / 3 Nights',
    durationDays: 4,
    pickup: 'Haridwar / Dehradun',
    travelMode: 'Private Sedan / Innova',
    startingPrice: '₹11,400',
    numericPrice: 11400,
    shortHighlight:
      'Serene 4-day pilgrimage to the source of River Yamuna via Mussoorie, Barkot apple valleys, Janki Chatti, and thermal Surya Kund.',
    heroImage: IMAGES.yamunotri,
    heroAlt: 'Yamunotri Temple against Himalayan cliffs with thermal spring mist on SpinTripp Yamunotri Tour Package',
    overviewParagraphs: [
      'Our 4-day, 3-night Yamunotri Tour Package from Haridwar or Dehradun starts at ₹11,400 per person and carries you smoothly into the western Garhwal Himalayas to the sacred seat of Goddess Yamuna at 3,293 metres.',
      'With two peaceful nights in Barkot valley, early transfer to Janki Chatti, and full assistance for pony or palki hire on the 6 km stone pathway, this short yatra combines spiritual devotion with uncrowded Himalayan mountain beauty.',
    ],
    quickFacts: {
      duration: '4 Days / 3 Nights',
      pickup: 'Haridwar / Dehradun',
      mode: 'Private AC Car / Innova',
      startingPrice: '₹11,400 / person',
      bestSeason: 'May – June & Sept – Oct',
      groupStyle: 'Private Family Tours',
    },
    itinerary: [
      {
        day: 1,
        title: 'Haridwar / Dehradun to Barkot via Mussoorie',
        route: 'Haridwar → Dehradun → Mussoorie → Kempty Falls → Barkot',
        distance: '185 km (7 hrs)',
        altitude: '1,220 m',
        meals: 'Dinner',
        stay: 'Barkot',
        description:
          'Drive up through Mussoorie and Kempty Falls into the tranquil Yamuna valley of Barkot. Check into your valley resort and prepare for the next morning’s darshan.',
        highlights: ['Mussoorie ridge views', 'Kempty Falls stop', 'Barkot riverside dinner'],
      },
      {
        day: 2,
        title: 'Barkot to Yamunotri Dham Darshan & Return',
        route: 'Barkot → Janki Chatti → Yamunotri (6 km Trek) → Barkot',
        distance: '90 km drive + 12 km round trek',
        altitude: '3,293 m',
        meals: 'Breakfast & Dinner',
        stay: 'Barkot',
        description:
          'Early transfer to Janki Chatti followed by the 6 km trek (or pony/palki ride) to Yamunotri Temple. Worship Divya Shila, prepare prasad rice in boiling Surya Kund, and return to Barkot.',
        highlights: ['Yamunotri Temple darshan', 'Surya Kund prasad ritual', 'Pony/palki coordination'],
      },
      {
        day: 3,
        title: 'Barkot to Rishikesh / Haridwar via Lakhamandal',
        route: 'Barkot → Lakhamandal Ancient Temple → Mussoorie → Haridwar',
        distance: '195 km (7 hrs)',
        altitude: '314 m',
        meals: 'Breakfast & Dinner',
        stay: 'Haridwar / Rishikesh',
        description:
          'En route back to the plains, visit the ancient Mahabharata-era Lakhamandal Shiva Temple before reaching Haridwar for evening Ganga Aarti.',
        highlights: ['Ancient Lakhamandal Shiva shrine', 'Evening Ganga Aarti'],
      },
      {
        day: 4,
        title: 'Haridwar / Dehradun Departure',
        route: 'Haridwar Station / Jolly Grant Airport',
        distance: 'Local / 38 km',
        altitude: '314 m',
        meals: 'Breakfast',
        stay: 'Tour concludes',
        description: 'Breakfast and punctual transfer to Haridwar Railway Station or Dehradun Airport.',
        highlights: ['Smooth onward drop'],
      },
    ],
    inclusions: [
      '3 nights clean hotel accommodation (2 nights Barkot, 1 night Haridwar)',
      'Daily vegetarian breakfast and dinner',
      'Private AC vehicle with mountain-certified chauffeur, tolls & permits',
      'Uttarakhand Yatra Registration assistance',
    ],
    exclusions: [
      'Pony, palki, or dandi charges from Janki Chatti to Yamunotri',
      'Lunches, snacks, personal tips, and 5% GST',
    ],
    hotelTiers: [
      {
        category: 'Deluxe Comfort',
        pricePerPerson: '₹11,400',
        numericPrice: 11400,
        stayStyle: 'Clean mountain resorts in Barkot & Haridwar',
        properties: 'Rigveda Resort / Camp Nirvana (Barkot), Hotel Alpana (Haridwar)',
        idealFor: 'Couples & families',
      },
      {
        category: 'Premium Comfort',
        pricePerPerson: '₹15,900',
        numericPrice: 15900,
        stayStyle: 'Boutique Himalayan cottages with valley views',
        properties: 'Advaita Resort (Barkot), Haveli Hari Ganga (Haridwar)',
        idealFor: 'Elders & boutique comfort seekers',
      },
    ],
    departureDates: [
      { month: 'May – June 2027', dates: 'Daily private departures', availability: 'Available' },
      { month: 'Sept – Oct 2027', dates: 'Daily private departures', availability: 'Available' },
    ],
    gallery: [
      { src: IMAGES.yamunotri, alt: 'Yamunotri Temple against rugged cliffs', caption: 'Yamunotri Temple & Surya Kund steam', location: 'Yamunotri (3,293 m)' },
      { src: IMAGES.haridwar, alt: 'Haridwar evening Ganga Aarti', caption: 'Evening Ganga Aarti in Haridwar', location: 'Haridwar' },
      { src: IMAGES.gangotri, alt: 'Garhwal cedar valleys near Barkot', caption: 'Western Garhwal river valleys', location: 'Barkot Valley' },
      { src: IMAGES.helicopter, alt: 'Aerial view of Garhwal peaks near Bandarpoonch', caption: 'Bandarpoonch Himalayan massif', location: 'Uttarkashi' },
    ],
    faqs: [
      {
        question: 'How difficult is the Yamunotri trek from Janki Chatti?',
        answer:
          'The Yamunotri trail from Janki Chatti is 6 km one way on a well-paved path with railings and resting sheds. Most fit adults walk it in 2.5 to 3.5 hours, while ponies and palkis are easily available at the trailhead.',
      },
      {
        question: 'Can Yamunotri be combined with Gangotri in one short trip?',
        answer:
          'Yes—we can easily extend this itinerary by 2 nights into a 6-day Yamunotri + Gangotri pilgrimage via Uttarkashi and Harsil.',
      },
    ],
    destinationSlugs: ['yamunotri'],
    relatedPackagePaths: ['/gangotri-tour-package', '/chardham-yatra-package', '/chardham-helicopter-package'],
    blogSlugs: ['chardham-yatra-complete-guide-2027', 'chardham-yatra-packing-checklist'],
  },
  {
    slug: 'gangotri-tour-package',
    sku: 'SPT-GANGOTRI-01',
    path: '/gangotri-tour-package',
    title: 'Gangotri Tour Package',
    primaryKeyword: 'Gangotri Tour Package',
    seoTitle: 'Gangotri Tour Package 2027 (4 Days Ex-Haridwar) | SpinTripp',
    metaDescription:
      '4-day Gangotri Tour Package from Haridwar starting at ₹11,600. Zero-trek road darshan via Harsil cedar valley, Gangnani hot springs & Uttarkashi stays.',
    category: 'single-dham',
    duration: '4 Days / 3 Nights',
    durationDays: 4,
    pickup: 'Haridwar / Dehradun',
    travelMode: 'Private Sedan / Innova',
    startingPrice: '₹11,600',
    numericPrice: 11600,
    shortHighlight:
      'Road-accessible pilgrimage to Maa Ganga’s Himalayan abode via Uttarkashi Kashi Vishwanath, Gangnani springs, and Harsil cedar forests.',
    heroImage: IMAGES.gangotri,
    heroAlt: 'White stone Gangotri Temple surrounded by deodar trees beside Bhagirathi river on SpinTripp Gangotri Tour Package',
    overviewParagraphs: [
      'The 4-day, 3-night Gangotri Tour Package from Haridwar starts at ₹11,600 per person and delivers one of Uttarakhand’s most scenic and serene pilgrimages—with zero steep trekking because your car drives directly to Gangotri road-head.',
      'Along the emerald Bhagirathi valley, you visit Kashi Vishwanath Temple in Uttarkashi, pause at Gangnani’s natural thermal springs, pass through the famed deodar forests and apple orchards of Harsil, and perform unhurried darshan at Gangotri Dham.',
    ],
    quickFacts: {
      duration: '4 Days / 3 Nights',
      pickup: 'Haridwar / Dehradun',
      mode: 'Private AC Car / Innova',
      startingPrice: '₹11,600 / person',
      bestSeason: 'May – June & Sept – Oct',
      groupStyle: 'Private & Senior-Friendly',
    },
    itinerary: [
      {
        day: 1,
        title: 'Haridwar to Uttarkashi via Tehri Lake',
        route: 'Haridwar → Rishikesh → Chamba → Tehri → Uttarkashi',
        distance: '190 km (6–7 hrs)',
        altitude: '1,158 m',
        meals: 'Dinner',
        stay: 'Uttarkashi',
        description:
          'Drive into the Bhagirathi valley with views of turquoise Tehri Lake. Arrive in Uttarkashi by afternoon and attend evening aarti at Kashi Vishwanath Temple.',
        highlights: ['Tehri Lake viewpoint', 'Kashi Vishwanath Temple Uttarkashi'],
      },
      {
        day: 2,
        title: 'Uttarkashi to Gangotri Dham via Harsil Valley',
        route: 'Uttarkashi → Gangnani → Harsil → Gangotri → Uttarkashi / Harsil',
        distance: '200 km round trip',
        altitude: '3,100 m',
        meals: 'Breakfast & Dinner',
        stay: 'Harsil / Uttarkashi',
        description:
          'Early drive past Gangnani hot springs and Harsil deodar forests to Gangotri Temple. Take a holy bath in the Bhagirathi, visit Bhagirath Shila and Suryakund waterfall, and return to Harsil or Uttarkashi.',
        highlights: ['Gangotri Temple road-head darshan', 'Harsil cedar valley & apple orchards', 'Suryakund waterfall'],
      },
      {
        day: 3,
        title: 'Uttarkashi / Harsil to Rishikesh / Haridwar',
        route: 'Uttarkashi → Chamba → Rishikesh / Haridwar',
        distance: '190 km (6 hrs)',
        altitude: '372 m',
        meals: 'Breakfast & Dinner',
        stay: 'Rishikesh / Haridwar',
        description:
          'Leisurely morning by the river followed by a scenic descent to Rishikesh or Haridwar in time for evening Ganga Aarti.',
        highlights: ['Bhagirathi morning calm', 'Evening Ganga Aarti'],
      },
      {
        day: 4,
        title: 'Haridwar / Dehradun Departure',
        route: 'Haridwar Station / Jolly Grant Airport',
        distance: 'Local / 38 km',
        altitude: '314 m',
        meals: 'Breakfast',
        stay: 'Tour concludes',
        description: 'After breakfast, drop-off at Haridwar Station or Dehradun Airport.',
        highlights: ['Smooth departure transfer'],
      },
    ],
    inclusions: [
      '3 nights clean hotel accommodation in Uttarkashi/Harsil & Haridwar',
      'Pure vegetarian breakfast and dinner throughout',
      'Private AC vehicle with mountain-certified driver, fuel & permits',
      'Uttarakhand Yatra Registration assistance',
    ],
    exclusions: [
      'Lunches, temple puja donations, personal tips, and 5% GST',
      'Gaumukh glacier trek permits (available as a separate 3-day extension)',
    ],
    hotelTiers: [
      {
        category: 'Deluxe Comfort',
        pricePerPerson: '₹11,600',
        numericPrice: 11600,
        stayStyle: 'Clean riverside hotels in Uttarkashi & Haridwar',
        properties: 'Hotel Shivlinga / Bhagirathi Palace (Uttarkashi), Hotel Alpana (Haridwar)',
        idealFor: 'Families & senior citizens',
      },
      {
        category: 'Premium Harsil Stay',
        pricePerPerson: '₹16,800',
        numericPrice: 16800,
        stayStyle: 'Boutique cedar-forest retreat in Harsil Valley',
        properties: 'Prakriti Retreat (Uttarkashi), Harsil Village Resort, Divine Resort (Rishikesh)',
        idealFor: 'Nature lovers & luxury pilgrims',
      },
    ],
    departureDates: [
      { month: 'May – June 2027', dates: 'Daily private departures', availability: 'Available' },
      { month: 'Sept – Oct 2027', dates: 'Daily private departures', availability: 'Available' },
    ],
    gallery: [
      { src: IMAGES.gangotri, alt: 'Gangotri Temple white marble shrine beside turquoise Bhagirathi', caption: 'Gangotri Dham beside the Bhagirathi', location: 'Gangotri (3,100 m)' },
      { src: IMAGES.haridwar, alt: 'Haridwar Ganga Aarti ceremony', caption: 'Evening Ganga Aarti at Har Ki Pauri', location: 'Haridwar' },
      { src: IMAGES.yamunotri, alt: 'Neighboring western Garhwal peaks', caption: 'Garhwal Himalayan peaks', location: 'Uttarkashi District' },
      { src: IMAGES.badrinath, alt: 'Himalayan alpine river valleys', caption: 'Sacred river valleys of Uttarakhand', location: 'Uttarakhand' },
    ],
    faqs: [
      {
        question: 'Does Gangotri Temple require any trekking?',
        answer:
          'No. Gangotri Temple is directly connected by motorable highway, with just a flat 250-metre stone walk from the parking zone to the temple courtyard.',
      },
      {
        question: 'Can we stay overnight in Harsil Valley instead of Uttarkashi?',
        answer:
          'Yes, our Premium Harsil Stay tier includes an overnight stay amidst the quiet deodar forests and apple orchards of Harsil, only 25 km from Gangotri Temple.',
      },
    ],
    destinationSlugs: ['gangotri'],
    relatedPackagePaths: ['/yamunotri-tour-package', '/chardham-yatra-package', '/chardham-helicopter-package'],
    blogSlugs: ['chardham-yatra-complete-guide-2027', 'chardham-yatra-packing-checklist'],
  },
  {
    slug: 'chardham-helicopter-package',
    sku: 'SPT-CHARDHAM-HELI-01',
    path: '/chardham-helicopter-package',
    title: 'Chardham Yatra by Helicopter',
    primaryKeyword: 'Chardham Yatra by Helicopter',
    seoTitle: 'Chardham Yatra by Helicopter 2027 (6 Days Ex-Dehradun) | SpinTripp',
    metaDescription:
      '6-day Chardham Yatra by Helicopter from Dehradun starting at ₹2,05,000 with charter flights, VIP darshan, luxury stays, Yamunotri palki & all veg meals.',
    category: 'helicopter',
    duration: '6 Days / 5 Nights',
    durationDays: 6,
    pickup: 'Dehradun (Sahastradhara Helipad)',
    travelMode: 'Charter Helicopter + Private VIP Transfers',
    startingPrice: '₹2,05,000',
    numericPrice: 205000,
    shortHighlight:
      'Complete all four Himalayan Dhams effortlessly in 6 days from Dehradun with VIP darshan, luxury boutique hotels, and full ground hospitality.',
    heroImage: IMAGES.helicopter,
    heroAlt: 'White and gold charter helicopter flying above snow-capped Garhwal Himalayas on SpinTripp Chardham Yatra by Helicopter',
    overviewParagraphs: [
      'Our 6-day, 5-night Chardham Yatra by Helicopter from Dehradun starts at ₹2,05,000 per person and is the finest, most effortless way for senior citizens, NRIs, and time-conscious families to complete Yamunotri, Gangotri, Kedarnath, and Badrinath without mountain road fatigue.',
      'Operating from Dehradun’s Sahastradhara Helipad with DGCA-compliant mountain pilots, every departure includes 1 complimentary night in Dehradun prior to flying, all helicopter charters, priority VIP darshan passes at every shrine, complimentary palki at Yamunotri, boutique stays at Harsil, Sersi/Guptkashi, and Badrinath, plus all sattvik meals and dedicated SpinTripp ground concierges at each helipad.',
    ],
    quickFacts: {
      duration: '6 Days / 5 Nights',
      pickup: 'Dehradun Airport / Hotel',
      mode: 'Charter Helicopter + VIP SUV',
      startingPrice: '₹2,05,000 / person',
      bestSeason: 'May – June & Sept – Oct',
      groupStyle: '6-Seat Charter / Per Seat',
    },
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Dehradun — Pre-Flight Briefing & Duffel Handover',
        route: 'Jolly Grant Airport → Dehradun Luxury Hotel',
        distance: '30 km (50 mins)',
        altitude: '435 m',
        meals: 'Dinner',
        stay: 'Dehradun (Hyatt / Marriott / Four Points)',
        description:
          'VIP pickup from Dehradun Airport and transfer to your 5-star hotel. In the evening, SpinTripp’s aviation coordinator conducts your flight briefing, weighs luggage, and hands over 5 kg soft aviation duffels (main suitcases remain safely stored in Dehradun).',
        highlights: ['VIP airport pickup', 'Aviation briefing & 5 kg duffel kit', '5-star Dehradun dinner'],
      },
      {
        day: 2,
        title: 'Dehradun to Kharsali — Yamunotri Dham VIP Darshan',
        route: 'Sahastradhara Helipad → Kharsali Helipad (40 mins flight)',
        distance: '40 min flight + 6 km palki',
        altitude: '3,293 m',
        meals: 'Breakfast, Lunch & Dinner',
        stay: 'Kharsali Boutique Resort',
        description:
          'Board your morning helicopter from Sahastradhara to Kharsali Helipad. After check-in and refreshment, proceed to Yamunotri Temple comfortably by pre-arranged palki for priority VIP darshan and Surya Kund visit.',
        highlights: ['Scenic aerial entry over Yamuna valley', 'Complimentary palki included', 'Priority Yamunotri VIP darshan'],
      },
      {
        day: 3,
        title: 'Kharsali to Harsil — Gangotri Dham VIP Darshan',
        route: 'Kharsali Helipad → Harsil Helipad (35 mins) → Gangotri (25 km SUV)',
        distance: '35 min flight + 25 km drive',
        altitude: '3,100 m',
        meals: 'Breakfast, Lunch & Dinner',
        stay: 'Harsil Luxury Cottages',
        description:
          'Fly into the breathtaking deodar valley of Harsil. Our private Innova escorts you 25 km to Gangotri Temple for priority VIP darshan, followed by an unhurried afternoon amid Harsil’s riverside apple orchards and evening bonfire.',
        highlights: ['Aerial view of Bhagirathi gorge', 'Gangotri VIP darshan', 'Riverside luxury stay in Harsil'],
      },
      {
        day: 4,
        title: 'Harsil to Sersi / Guptkashi — Kedarnath Dham VIP Darshan',
        route: 'Harsil → Sersi Base (40 mins) → Kedarnath Shuttle (8 mins)',
        distance: '48 min total flying',
        altitude: '3,583 m',
        meals: 'Breakfast, Lunch & Dinner',
        stay: 'Guptkashi / Sersi Premium Resort',
        description:
          'Fly to Sersi helipad base, transfer to the Kedarnath shuttle helicopter, and land 500 metres from Kedarnath Temple. Complete peaceful VIP darshan with our shrine host before returning to your luxury Guptkashi/Sersi resort for the night.',
        highlights: ['Direct shuttle to Kedarnath helipad', 'Zero 16 km trek required', 'VIP Kedarnath Jyotirlinga darshan'],
      },
      {
        day: 5,
        title: 'Sersi to Badrinath Dham — VIP Darshan & Mana Village',
        route: 'Sersi Helipad → Badrinath Helipad (45 mins flight)',
        distance: '45 min scenic flight',
        altitude: '3,133 m',
        meals: 'Breakfast, Lunch & Dinner',
        stay: 'Badrinath (Sarovar Portico / Amritara)',
        description:
          'Soar past snow-clad Chaukhamba and Neelkanth peaks to Badrinath Helipad. Check into your heated luxury hotel, perform priority VIP darshan at Badrinath Temple, visit Mana Village in the afternoon, and optionally attend Shayan Aarti.',
        highlights: ['Aerial views of Chaukhamba & Neelkanth', 'Badrinath VIP darshan', 'Private SUV tour of Mana Village'],
      },
      {
        day: 6,
        title: 'Badrinath to Dehradun — Return Flight & Airport Drop',
        route: 'Badrinath Helipad → Sahastradhara Helipad (60 mins) → Airport',
        distance: '60 min flight',
        altitude: '435 m',
        meals: 'Breakfast',
        stay: 'Tour concludes',
        description:
          'Morning helicopter flight back to Sahastradhara Helipad in Dehradun. Collect your stored luggage from the hotel and enjoy a private transfer to Jolly Grant Airport for your flight home.',
        highlights: ['Morning return flight to Dehradun', 'Luggage reunion & airport transfer'],
      },
    ],
    inclusions: [
      'All Chardham helicopter charter flights ex-Sahastradhara (Dehradun) with DGCA-certified crew',
      '5 nights top-category luxury hotels (Dehradun, Kharsali, Harsil, Sersi/Guptkashi & Badrinath)',
      'All pure vegetarian meals (Breakfast, Lunch & Dinner) across the yatra',
      'Priority VIP Darshan slips at Yamunotri, Gangotri, Kedarnath, and Badrinath',
      'Complimentary palki / pony at Yamunotri + private SUVs at Gangotri & Badrinath',
      'Dedicated SpinTripp ground concierge at every single helipad & temple',
    ],
    exclusions: [
      'Overweight passenger surcharge above 75 kg (charged per kg as per aviation norms)',
      'Special Maha Abhishek or Rudrabhishek private temple pujas (can be pre-booked)',
      '5% GST and extra hotel nights in Dehradun/Dhams due to mountain weather holds',
    ],
    hotelTiers: [
      {
        category: 'Per-Seat Luxury Sharing',
        pricePerPerson: '₹2,05,000',
        numericPrice: 205000,
        stayStyle: 'Luxury stays on twin sharing + 6-seat helicopter',
        properties: 'Hyatt Centric / Four Points (Dehradun), Yamuna Kriti (Kharsali), Harsil Retreat, Villa Aadhya (Guptkashi), Sarovar Portico (Badrinath)',
        idealFor: 'Couples, elders, and solo luxury pilgrims',
      },
      {
        category: 'Private Full-Helicopter Charter (Up to 6 Pax)',
        pricePerPerson: '₹11,90,000 / charter',
        numericPrice: 1190000,
        stayStyle: 'Exclusive private helicopter + bespoke dates & Maha Abhishek option',
        properties: 'Top luxury suites at every stop with private host throughout',
        idealFor: 'Joint families & NRI groups wanting complete privacy',
      },
    ],
    departureDates: [
      { month: 'May 2027', dates: 'May 12, May 17, May 22, May 27', availability: 'Limited seats' },
      { month: 'June 2027', dates: 'June 02, June 08, June 14, June 20', availability: 'Available' },
      { month: 'Sept – Oct 2027', dates: 'Sept 16, Sept 23, Oct 02, Oct 10, Oct 18', availability: 'Available' },
    ],
    gallery: [
      { src: IMAGES.helicopter, alt: 'Charter helicopter flying above Uttarakhand Himalayan peaks', caption: 'Dedicated Himalayan helicopter charter', location: 'Garhwal Skies' },
      { src: IMAGES.kedarnath, alt: 'Kedarnath Temple 500 metres from Kedarnath Helipad', caption: 'Priority VIP darshan at Kedarnath', location: 'Kedarnath' },
      { src: IMAGES.badrinath, alt: 'Badrinath Temple with Neelkanth Peak behind', caption: 'Badrinath VIP darshan & heated stays', location: 'Badrinath' },
      { src: IMAGES.gangotri, alt: 'Gangotri Temple near Harsil Helipad', caption: 'Harsil Helipad & Gangotri Dham', location: 'Harsil / Gangotri' },
      { src: IMAGES.yamunotri, alt: 'Yamunotri Dham visited by palki from Kharsali Helipad', caption: 'Yamunotri Dham with complimentary palki', location: 'Kharsali / Yamunotri' },
    ],
    faqs: [
      {
        question: 'What is the luggage and body-weight limit on the Chardham Helicopter Yatra?',
        answer:
          'Each passenger is permitted 5 kg of soft luggage in SpinTripp’s complimentary aviation duffel bag; extra suitcases are stored safely in Dehradun. Combined helicopter payload limits apply, and passengers weighing above 75 kg incur an aviation overweight surcharge.',
      },
      {
        question: 'Is Chardham Yatra by Helicopter safe for 70+ year old senior citizens?',
        answer:
          'Yes—it is specifically designed for senior pilgrims. Walking is minimal, palki is included at Yamunotri, oxygen cylinders are stationed at every stay, and VIP darshan cuts temple waiting queues dramatically.',
      },
      {
        question: 'What happens if mountain weather delays a helicopter flight?',
        answer:
          'Mountain flying operates strictly under visual flight rules for safety. We recommend keeping 1 buffer day in Dehradun at the end of your trip; our aviation desk reschedules slots seamlessly at the first clear weather window.',
      },
    ],
    destinationSlugs: ['yamunotri', 'gangotri', 'kedarnath', 'badrinath'],
    relatedPackagePaths: ['/chardham-yatra-package', '/do-dham-yatra', '/badrinath-tour-package'],
    blogSlugs: ['chardham-yatra-complete-guide-2027', 'chardham-yatra-packing-checklist'],
  },
];

export const PACKAGES: TourPackage[] = [...CHARDHAM_PACKAGES, ...PAN_INDIA_PACKAGES];

export function getPackageBySlug(slug: string): TourPackage | undefined {
  return PACKAGES.find((p) => p.slug === slug);
}

export function getPackageByPath(path: string): TourPackage | undefined {
  return PACKAGES.find((p) => p.path === path);
}
