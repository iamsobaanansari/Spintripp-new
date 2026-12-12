import { IMAGES } from './siteConfig';
import { FaqItem, GalleryItem } from './packages';

export interface Destination {
  slug: string;
  path: string;
  name: string;
  deity: string;
  river: string;
  district: string;
  altitude: string;
  trekDistance: string;
  bestTime: string;
  openingWindow: string;
  seoTitle: string;
  metaDescription: string;
  shortDescription: string;
  heroImage: string;
  heroAlt: string;
  spiritualSignificance: string[];
  altitudeAndClimate: string;
  trekAndAccessibility: string;
  howToReach: {
    byAir: string;
    byRail: string;
    byRoad: string;
  };
  gallery: GalleryItem[];
  packagePaths: string[];
  blogSlugs: string[];
  faqs: FaqItem[];
}

export const DESTINATIONS: Destination[] = [
  {
    slug: 'kedarnath',
    path: '/destinations/kedarnath',
    name: 'Kedarnath',
    deity: 'Lord Shiva (One of 12 Jyotirlingas)',
    river: 'Mandakini River',
    district: 'Rudraprayag, Uttarakhand',
    altitude: '3,583 m (11,755 ft)',
    trekDistance: '16 km from Gaurikund (Trek / Pony / Palki / Helicopter)',
    bestTime: 'May – June & Sept – Oct',
    openingWindow: 'Akshaya Tritiya / Early May to Bhai Dooj (Nov)',
    seoTitle: 'Kedarnath Dham Travel Guide 2027 — Altitude, Trek, How to Reach | SpinTripp',
    metaDescription:
      'Complete Kedarnath Dham guide: 3,583 m altitude, 16 km Gaurikund trek & helicopter options, temple significance, best time to visit, and curated tour packages.',
    shortDescription:
      'Ancient 8th-century stone Jyotirlinga of Lord Shiva standing beneath snow-crowned Kedar Dome in the Mandakini valley.',
    heroImage: IMAGES.kedarnath,
    heroAlt: 'Ancient stone Kedarnath Temple framed by Himalayan peaks in Rudraprayag, Uttarakhand',
    spiritualSignificance: [
      'Kedarnath is the highest of the twelve sacred Jyotirlingas of Lord Shiva and the most emotionally resonant shrine of the Uttarakhand Chardham circuit. According to the Mahabharata, the Pandavas sought Shiva’s forgiveness here after the Kurukshetra war, and the present grey-stone temple is revered as having been revived by Adi Shankaracharya in the 8th century.',
      'Behind the main temple stands the newly restored Adi Shankaracharya Samadhi, while a short hike uphill leads to Bhairavnath Temple—the guardian deity believed to protect the valley during the six snowbound winter months when Lord Kedarnath’s palanquin moves to Omkareshwar Temple in Ukhimath.',
    ],
    altitudeAndClimate:
      'At 3,583 metres (11,755 ft), Kedarnath experiences crisp alpine weather even in May and June, with daytime temperatures around 8°C–15°C and nighttime lows dipping between 0°C and 4°C. Afternoon clouds and light showers are common, making waterproof layers and thermal innerwear essential.',
    trekAndAccessibility:
      'Road vehicles stop at Sonprayag, from where government jeeps shuttle pilgrims 5 km to Gaurikund. The 16 km paved footpath from Gaurikund to Kedarnath has gradual switchbacks, medical aid booths, and shelter sheds. Senior citizens or pilgrims preferring not to trek can book official IRCTC helicopter shuttles from Phata, Sirsi, or Guptkashi (8-minute flight) or hire registered ponies and palkis at Gaurikund.',
    howToReach: {
      byAir: 'Jolly Grant Airport, Dehradun (238 km to Sonprayag; 7–8 hrs drive). Helicopter charters also operate from Sahastradhara Helipad.',
      byRail: 'Rishikesh (212 km) and Haridwar (235 km) are the nearest major railheads connected daily to New Delhi.',
      byRoad: 'Well-maintained NH-7 and NH-107 connect Delhi → Haridwar → Rishikesh → Devprayag → Rudraprayag → Guptkashi → Sonprayag.',
    },
    gallery: [
      { src: IMAGES.kedarnath, alt: 'Kedarnath Temple against snow-capped Kedar Dome peaks', caption: 'Kedarnath Temple courtyard at golden hour', location: 'Kedarnath' },
      { src: IMAGES.helicopter, alt: 'Helicopter approaching Kedarnath valley over snow peaks', caption: 'Aerial approach via Phata/Sirsi helicopter shuttle', location: 'Mandakini Valley' },
      { src: IMAGES.haridwar, alt: 'Haridwar evening Ganga Aarti gateway to Kedarnath', caption: 'Sacred departure gateway at Haridwar', location: 'Haridwar' },
    ],
    packagePaths: ['/kedarnath-tour-package', '/kedarnath-yatra-from-delhi', '/do-dham-yatra', '/chardham-yatra-package', '/chardham-helicopter-package'],
    blogSlugs: ['kedarnath-yatra-registration-guide-2027', 'kedarnath-trek-difficulty-and-preparation'],
    faqs: [
      {
        question: 'What is the altitude of Kedarnath Temple and does it cause altitude sickness?',
        answer:
          'Kedarnath sits at 3,583 metres (11,755 ft). Staying one night in Guptkashi (1,319 m) beforehand, hydrating steadily, and ascending slowly prevents mild altitude discomfort for most travellers.',
      },
      {
        question: 'How far is Kedarnath Temple from the helicopter helipad?',
        answer:
          'The Kedarnath helipad is roughly 500 to 600 metres on a mostly flat stone walkway from the main temple entrance—an easy 10-minute stroll.',
      },
      {
        question: 'When is the best time to visit Kedarnath in 2027?',
        answer:
          'May to mid-June offers snow-rimmed backdrops and pleasant daytime temperatures, while mid-September to late October brings crystal-clear skies and lighter pilgrim queues.',
      },
    ],
  },
  {
    slug: 'badrinath',
    path: '/destinations/badrinath',
    name: 'Badrinath',
    deity: 'Lord Vishnu (Badri Vishal)',
    river: 'Alaknanda River',
    district: 'Chamoli, Uttarakhand',
    altitude: '3,133 m (10,279 ft)',
    trekDistance: 'Zero Trek (Motorable right up to town)',
    bestTime: 'May – June & Sept – Nov',
    openingWindow: 'Early May to Mid-November',
    seoTitle: 'Badrinath Dham Travel Guide 2027 — Darshan, Tapt Kund & Mana Village | SpinTripp',
    metaDescription:
      'Plan your Badrinath Dham pilgrimage: 3,133 m altitude, zero-trek road access, Tapt Kund hot springs, Mana Village sightseeing, best time & tour packages.',
    shortDescription:
      'Vibrant temple of Lord Vishnu nestled between Nar and Narayan mountain ranges along the Alaknanda River, minutes from historic Mana Village.',
    heroImage: IMAGES.badrinath,
    heroAlt: 'Colourful Badrinath Temple facade along the rushing Alaknanda river beneath Neelkanth Peak',
    spiritualSignificance: [
      'Badrinath is the only shrine included in both India’s pan-Indian Char Dham (established by Adi Shankaracharya) and Uttarakhand’s Chota Char Dham. Set between the twin peaks of Nar and Narayan with the pyramid of Neelkanth towering above, the temple houses a black Shaligram stone idol of Lord Vishnu in meditative Padmasana posture.',
      'Directly below the temple steps bubbles Tapt Kund, a medicinal natural sulphur thermal spring (approx. 45°C) where pilgrims bathe before darshan. Three kilometres further lies Mana Village—India’s first border village—home to Vyas Gufa (where Sage Ved Vyasa dictated the Mahabharata), Ganesh Gufa, and Bhim Pul.',
    ],
    altitudeAndClimate:
      'At 3,133 metres (10,279 ft), Badrinath stays cool throughout summer (10°C–18°C daytime, 2°C–6°C nights) and turns crisp in October–November with brilliant golden sunrises on Neelkanth Peak.',
    trekAndAccessibility:
      'Badrinath requires zero mountain trekking. Cars and Tempo Travellers drive directly into Badrinath town, with hotels located 300 m to 1 km from the temple plaza. Battery carts and wheelchairs are available for elderly devotees.',
    howToReach: {
      byAir: 'Jolly Grant Airport, Dehradun (315 km via Joshimath) or direct helicopter landing at Badrinath Helipad.',
      byRail: 'Rishikesh (295 km) and Haridwar (318 km) connect smoothly by highway along the Panch Prayag route.',
      byRoad: 'All-weather NH-7 highway via Devprayag, Rudraprayag, Karnaprayag, Nandprayag, and Joshimath leads straight into Badrinath.',
    },
    gallery: [
      { src: IMAGES.badrinath, alt: 'Badrinath Temple along Alaknanda River with Neelkanth Peak', caption: 'Morning sunlight over Badrinath & Neelkanth Peak', location: 'Badrinath' },
      { src: IMAGES.helicopter, alt: 'Helicopter approach over snowy Chamoli mountains', caption: 'Helicopter approach over Chamoli Himalayas', location: 'Chamoli' },
      { src: IMAGES.haridwar, alt: 'Ganga Aarti at Haridwar before Badrinath road journey', caption: 'Gateway to the Panch Prayag highway', location: 'Haridwar' },
    ],
    packagePaths: ['/badrinath-tour-package', '/do-dham-yatra', '/chardham-yatra-package', '/chardham-helicopter-package'],
    blogSlugs: ['chardham-yatra-complete-guide-2027', 'chardham-yatra-packing-checklist'],
    faqs: [
      {
        question: 'Is Badrinath easy for senior citizens to visit?',
        answer:
          'Yes, Badrinath is the easiest of the four Dhams to access because vehicles reach right inside town and there is no uphill trek required.',
      },
      {
        question: 'What is special about Tapt Kund at Badrinath?',
        answer:
          'Tapt Kund is a natural geothermal spring directly below Badrinath Temple whose warm mineral waters stay around 45°C even when the Alaknanda River beside it is near freezing.',
      },
      {
        question: 'How far is Mana Village from Badrinath Temple?',
        answer:
          'Mana Village is only 3 km (10 minutes by car) from Badrinath Temple and can be visited comfortably in 1.5 to 2 hours.',
      },
    ],
  },
  {
    slug: 'gangotri',
    path: '/destinations/gangotri',
    name: 'Gangotri',
    deity: 'Goddess Ganga (Maa Ganga)',
    river: 'Bhagirathi River',
    district: 'Uttarkashi, Uttarakhand',
    altitude: '3,100 m (10,170 ft)',
    trekDistance: 'Zero Trek (Direct road access via Harsil)',
    bestTime: 'May – June & Sept – Oct',
    openingWindow: 'Akshaya Tritiya to Diwali (Oct/Nov)',
    seoTitle: 'Gangotri Dham Travel Guide 2027 — Altitude, Harsil Route & Packages | SpinTripp',
    metaDescription:
      'Discover Gangotri Dham at 3,100 m: zero-trek road access via scenic Harsil Valley, spiritual history of Maa Ganga, best time to visit, and curated tour packages.',
    shortDescription:
      'Peaceful white-granite shrine of Goddess Ganga framed by towering deodar forests and the emerald Bhagirathi River.',
    heroImage: IMAGES.gangotri,
    heroAlt: 'White granite Gangotri Temple nestled in deodar forests beside the Bhagirathi River',
    spiritualSignificance: [
      'Gangotri marks the sacred spot where Goddess Ganga descended from heaven onto earth after King Bhagirath’s centuries of penance—which is why the river here is revered as the Bhagirathi before joining the Alaknanda at Devprayag to form the Ganga.',
      'Built in the early 18th century in pristine white mountain granite, Gangotri Temple stands beside Bhagirath Shila (the sacred boulder where the king meditated) and a short walk from the thunderous Suryakund waterfall. During winter, Maa Ganga’s idol rests at Mukhba village near Harsil.',
    ],
    altitudeAndClimate:
      'Set at 3,100 metres (10,170 ft) in a sheltered cedar gorge, Gangotri enjoys crisp sunshine in May–June (12°C–20°C daytime) and vivid golden autumn light in September–October.',
    trekAndAccessibility:
      'Gangotri is completely motorable right up to the town bus/car park, followed by a gentle 250-metre stone path over a footbridge to the temple courtyard—making it effortless for children and elderly pilgrims.',
    howToReach: {
      byAir: 'Jolly Grant Airport, Dehradun (250 km via Tehri & Uttarkashi). Charter helicopters land 25 km away at Harsil Helipad.',
      byRail: 'Rishikesh (234 km) and Haridwar (258 km) are the primary railheads.',
      byRoad: 'Motorable NH-34 highway runs through Rishikesh, Chamba, Tehri, Uttarkashi, Gangnani, and Harsil directly to Gangotri.',
    },
    gallery: [
      { src: IMAGES.gangotri, alt: 'White marble Gangotri Temple surrounded by Himalayan cedar trees', caption: 'Gangotri Dham & Bhagirathi River', location: 'Gangotri' },
      { src: IMAGES.helicopter, alt: 'Helicopter soaring over snow-capped Uttarkashi valley', caption: 'Aerial views around Harsil Valley', location: 'Harsil' },
      { src: IMAGES.haridwar, alt: 'Evening Ganga Aarti at Haridwar', caption: 'Maa Ganga worship from Gangotri to Haridwar', location: 'Haridwar' },
    ],
    packagePaths: ['/gangotri-tour-package', '/chardham-yatra-package', '/chardham-helicopter-package'],
    blogSlugs: ['chardham-yatra-complete-guide-2027', 'chardham-yatra-packing-checklist'],
    faqs: [
      {
        question: 'Is there any trek to reach Gangotri Temple?',
        answer:
          'No. Vehicles drive directly to Gangotri parking, and the temple is just a flat 250-metre walk away. Only pilgrims continuing to Gaumukh Glacier undertake an additional 18 km trek.',
      },
      {
        question: 'Why do itineraries pause at Harsil Valley on the way to Gangotri?',
        answer:
          'Harsil (25 km before Gangotri) sits at a gentler altitude of 2,620 m amidst fragrant deodar trees and apple orchards, offering superior boutique stays and effortless acclimatisation.',
      },
    ],
  },
  {
    slug: 'yamunotri',
    path: '/destinations/yamunotri',
    name: 'Yamunotri',
    deity: 'Goddess Yamuna (Maa Yamuna)',
    river: 'Yamuna River',
    district: 'Uttarkashi, Uttarakhand',
    altitude: '3,293 m (10,804 ft)',
    trekDistance: '6 km from Janki Chatti (Foot / Pony / Palki)',
    bestTime: 'May – June & Sept – Oct',
    openingWindow: 'Akshaya Tritiya to Bhai Dooj (Nov)',
    seoTitle: 'Yamunotri Dham Travel Guide 2027 — 6 km Trek, Surya Kund & Packages | SpinTripp',
    metaDescription:
      'Complete Yamunotri Dham travel guide: 3,293 m altitude, 6 km Janki Chatti trek & palki tips, Surya Kund boiling spring ritual, how to reach & tour packages.',
    shortDescription:
      'The traditional starting point of the Chardham Yatra—dramatically perched beside thermal Surya Kund under the peaks of Bandarpoonch.',
    heroImage: IMAGES.yamunotri,
    heroAlt: 'Yamunotri Temple perched against steep Himalayan cliffs with rising hot spring steam',
    spiritualSignificance: [
      'Yamunotri is the westernmost shrine and the customary first stop of the Chardham pilgrimage. Dedicated to Goddess Yamuna—sister of Yama, the Lord of Dharma—devotees believe bathing in her sacred waters protects the soul from untimely fear and grants serenity.',
      'Right beside the saffron-roofed temple lies Surya Kund, a steaming natural geothermal spring hot enough to cook rice and potatoes tied in a muslin cloth, which pilgrims offer at the sanctum and carry home as sacred prasad. Before entering the main shrine, pilgrims offer prayers at Divya Shila, a revered rock pillar.',
    ],
    altitudeAndClimate:
      'Perched in a narrow alpine gorge at 3,293 metres (10,804 ft), Yamunotri stays cool and misty (10°C–18°C in summer daytime), with refreshing mountain breezes rising off the Yamuna gorge.',
    trekAndAccessibility:
      'Road vehicles reach Janki Chatti (45 km from Barkot). From there, a paved 6 km uphill path with sturdy railings leads to Yamunotri Temple. Walkers take 2.5 to 3.5 hours each way, while registered ponies, horses, and 4-bearer palkis are readily available at Janki Chatti for elders and families.',
    howToReach: {
      byAir: 'Jolly Grant Airport, Dehradun (210 km to Janki Chatti via Mussoorie & Barkot). Charter helicopters land at Kharsali Helipad, 6 km below the temple.',
      byRail: 'Dehradun (172 km) and Haridwar (222 km) are the closest major railway stations.',
      byRoad: 'Scenic mountain highway via Dehradun → Mussoorie → Kempty Falls → Barkot → Janki Chatti.',
    },
    gallery: [
      { src: IMAGES.yamunotri, alt: 'Yamunotri Temple and Surya Kund hot spring mist against steep cliffs', caption: 'Yamunotri Shrine & Surya Kund thermal spring', location: 'Yamunotri' },
      { src: IMAGES.helicopter, alt: 'Helicopter flying near Bandarpoonch peaks', caption: 'Helicopter arrival at Kharsali Helipad', location: 'Kharsali' },
      { src: IMAGES.haridwar, alt: 'Haridwar Ganga Aarti ceremony', caption: 'Traditional departure from Haridwar', location: 'Haridwar' },
    ],
    packagePaths: ['/yamunotri-tour-package', '/chardham-yatra-package', '/chardham-helicopter-package'],
    blogSlugs: ['chardham-yatra-complete-guide-2027', 'chardham-yatra-packing-checklist'],
    faqs: [
      {
        question: 'Why does the Chardham Yatra traditionally begin at Yamunotri?',
        answer:
          'Following the ancient clockwise parikrama from west to east, pilgrims begin at Yamunotri, move to Gangotri, continue to Kedarnath, and conclude at Badrinath—a route that also supports natural altitude acclimatisation.',
      },
      {
        question: 'How much does a pony or palki cost from Janki Chatti to Yamunotri?',
        answer:
          'Government-regulated rates at Janki Chatti typically range around ₹2,500–₹3,200 round trip for a pony and ₹5,500–₹7,500 round trip for a palki (doli), depending on passenger weight and season.',
      },
    ],
  },
];

export function getDestinationBySlug(slug: string): Destination | undefined {
  return DESTINATIONS.find((d) => d.slug === slug);
}
