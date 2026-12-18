export const SITE_CONFIG = {
  brandName: 'SpinTripp',
  legalName: 'Spintripp',
  tagline:
    'Guided Chardham Yatra, Himalayan pilgrimages, and curated pan-India holiday packages from New Delhi.',
  siteUrl: 'https://spintripp.in',
  websiteDisplay: 'spintripp.in',
  phoneDisplay: '09953223647',
  phoneHref: 'tel:+919953223647',
  phoneSchema: '+919953223647',
  whatsappNumber: '919953223647',
  email: 'info@spintripp.in',
  address: 'D1B Block, D1-A Block, Janakpuri, New Delhi, 110046',
  addressParts: {
    streetAddress: 'D1B Block, D1-A Block, Janakpuri',
    addressLocality: 'New Delhi',
    addressRegion: 'Delhi',
    postalCode: '110046',
    addressCountry: 'IN',
  },
  hours: 'Mon–Sun, 9:30 AM – 8:00 PM',
  openingHoursSchema: 'Mo-Su 09:30-20:00',
  sitePublishedIso: '2026-01-15',
  siteUpdatedIso: '2026-12-12',
  siteUpdatedDisplay: '12 Dec 2026',
  logo: {
    src: '/assets/aistudio/spintripp-logo_c9482bbb.png',
    width: 640,
    height: 324,
    squareSrc: '/assets/spintripp-logo-square.png',
    squareWidth: 512,
    squareHeight: 512,
    alt: 'SpinTripp — Chardham Yatra & India Tour Packages',
  },
  founder: {
    name: 'Ranjan Mahajan',
    title: 'Founder, SpinTripp',
    experience: '20+ Years in Travel',
    photo: '/assets/aistudio/b3c13338ec8ddea562224f047e4b070c_9d3bd99a.webp',
    photoAlt: 'Ranjan Mahajan, Founder of SpinTripp',
  },
  socials: {
    instagram: 'https://instagram.com/spintripp',
    facebook: 'https://facebook.com/spintripp',
    youtube: 'https://youtube.com/@spintripp',
  },
} as const;

export interface ImageAssetMeta {
  webp: string;
  webp800?: string;
  fallback: string;
  width: number;
  height: number;
}

export const IMAGES = {
  kedarnath: '/src/assets/images/kedarnath_temple_hero_1796894469913.webp',
  badrinath: '/src/assets/images/badrinath_temple_dham_1796894468251.webp',
  gangotri: '/src/assets/images/gangotri_temple_valley_1796894468463.webp',
  yamunotri: '/src/assets/images/yamunotri_temple_peaks_1796894469019.webp',
  haridwar: '/src/assets/images/haridwar_ganga_aarti_1796894470936.webp',
  helicopter: '/src/assets/images/chardham_helicopter_himalayas_1796894471504.webp',
  goa: '/src/assets/images/goa_beach_sunset_1797096453769.webp',
  kashmir: '/src/assets/images/kashmir_dal_lake_1797096456142.webp',
  goldenTriangle: '/src/assets/images/golden_triangle_heritage_1797096456763.webp',
  kerala: '/src/assets/images/kerala_backwaters_houseboat_1797096457272.webp',
  manali: '/src/assets/images/manali_solang_valley_1797096473684.webp',
  rishikesh: '/src/assets/images/rishikesh_river_rafting_1797096473845.webp',
  jaipur: '/src/assets/images/jaipur_hawa_mahal_1797096474452.webp',
  agra: '/src/assets/images/agra_taj_sunrise_1797096475277.webp',
  founder: '/assets/aistudio/b3c13338ec8ddea562224f047e4b070c_9d3bd99a.webp',
} as const;

export const IMAGE_META: Record<string, ImageAssetMeta> = {
  [IMAGES.kedarnath]: {
    webp: '/src/assets/images/kedarnath_temple_hero_1796894469913.webp',
    webp800: '/src/assets/images/kedarnath_temple_hero_1796894469913-800.webp',
    fallback: '/src/assets/images/kedarnath_temple_hero_1796894469913.jpg',
    width: 1376,
    height: 768,
  },
  [IMAGES.badrinath]: {
    webp: '/src/assets/images/badrinath_temple_dham_1796894468251.webp',
    webp800: '/src/assets/images/badrinath_temple_dham_1796894468251-800.webp',
    fallback: '/src/assets/images/badrinath_temple_dham_1796894468251.jpg',
    width: 1200,
    height: 896,
  },
  [IMAGES.gangotri]: {
    webp: '/src/assets/images/gangotri_temple_valley_1796894468463.webp',
    webp800: '/src/assets/images/gangotri_temple_valley_1796894468463-800.webp',
    fallback: '/src/assets/images/gangotri_temple_valley_1796894468463.jpg',
    width: 1200,
    height: 896,
  },
  [IMAGES.yamunotri]: {
    webp: '/src/assets/images/yamunotri_temple_peaks_1796894469019.webp',
    webp800: '/src/assets/images/yamunotri_temple_peaks_1796894469019-800.webp',
    fallback: '/src/assets/images/yamunotri_temple_peaks_1796894469019.jpg',
    width: 1200,
    height: 896,
  },
  [IMAGES.haridwar]: {
    webp: '/src/assets/images/haridwar_ganga_aarti_1796894470936.webp',
    webp800: '/src/assets/images/haridwar_ganga_aarti_1796894470936-800.webp',
    fallback: '/src/assets/images/haridwar_ganga_aarti_1796894470936.jpg',
    width: 1376,
    height: 768,
  },
  [IMAGES.helicopter]: {
    webp: '/src/assets/images/chardham_helicopter_himalayas_1796894471504.webp',
    webp800: '/src/assets/images/chardham_helicopter_himalayas_1796894471504-800.webp',
    fallback: '/src/assets/images/chardham_helicopter_himalayas_1796894471504.jpg',
    width: 1376,
    height: 768,
  },
  [IMAGES.goa]: {
    webp: '/src/assets/images/goa_beach_sunset_1797096453769.webp',
    webp800: '/src/assets/images/goa_beach_sunset_1797096453769-800.webp',
    fallback: '/src/assets/images/goa_beach_sunset_1797096453769.jpg',
    width: 1200,
    height: 896,
  },
  [IMAGES.kashmir]: {
    webp: '/src/assets/images/kashmir_dal_lake_1797096456142.webp',
    webp800: '/src/assets/images/kashmir_dal_lake_1797096456142-800.webp',
    fallback: '/src/assets/images/kashmir_dal_lake_1797096456142.jpg',
    width: 1200,
    height: 896,
  },
  [IMAGES.goldenTriangle]: {
    webp: '/src/assets/images/golden_triangle_heritage_1797096456763.webp',
    webp800: '/src/assets/images/golden_triangle_heritage_1797096456763-800.webp',
    fallback: '/src/assets/images/golden_triangle_heritage_1797096456763.jpg',
    width: 1200,
    height: 896,
  },
  [IMAGES.kerala]: {
    webp: '/src/assets/images/kerala_backwaters_houseboat_1797096457272.webp',
    webp800: '/src/assets/images/kerala_backwaters_houseboat_1797096457272-800.webp',
    fallback: '/src/assets/images/kerala_backwaters_houseboat_1797096457272.jpg',
    width: 1200,
    height: 896,
  },
  [IMAGES.manali]: {
    webp: '/src/assets/images/manali_solang_valley_1797096473684.webp',
    webp800: '/src/assets/images/manali_solang_valley_1797096473684-800.webp',
    fallback: '/src/assets/images/manali_solang_valley_1797096473684.jpg',
    width: 1200,
    height: 896,
  },
  [IMAGES.rishikesh]: {
    webp: '/src/assets/images/rishikesh_river_rafting_1797096473845.webp',
    webp800: '/src/assets/images/rishikesh_river_rafting_1797096473845-800.webp',
    fallback: '/src/assets/images/rishikesh_river_rafting_1797096473845.jpg',
    width: 1200,
    height: 896,
  },
  [IMAGES.jaipur]: {
    webp: '/src/assets/images/jaipur_hawa_mahal_1797096474452.webp',
    webp800: '/src/assets/images/jaipur_hawa_mahal_1797096474452-800.webp',
    fallback: '/src/assets/images/jaipur_hawa_mahal_1797096474452.jpg',
    width: 1200,
    height: 896,
  },
  [IMAGES.agra]: {
    webp: '/src/assets/images/agra_taj_sunrise_1797096475277.webp',
    webp800: '/src/assets/images/agra_taj_sunrise_1797096475277-800.webp',
    fallback: '/src/assets/images/agra_taj_sunrise_1797096475277.jpg',
    width: 1200,
    height: 896,
  },
  [IMAGES.founder]: {
    webp: '/assets/aistudio/b3c13338ec8ddea562224f047e4b070c_9d3bd99a.webp',
    fallback: '/assets/aistudio/b3c13338ec8ddea562224f047e4b070c_9d3bd99a.webp',
    width: 719,
    height: 758,
  },
};

export function getWhatsAppUrl(message?: string): string {
  const defaultMsg =
    'Namaste Spintripp! I would like to enquire about your Chardham Yatra and India holiday tour packages.';
  const text = encodeURIComponent(message || defaultMsg);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${text}`;
}
