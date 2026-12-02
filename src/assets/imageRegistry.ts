import heroSalonLuxury from './images/hero_salon_luxury_1793464702288.jpg';
import homeServiceBeauty from './images/home_service_beauty_1793464703481.jpg';
import womenBeautyServices from './images/women_beauty_services_1793464702979.jpg';
import womenHairColorEditorial from './images/women_hair_color_editorial_1795779431251.jpg';
import womenMakeupFacialStudio from './images/women_makeup_facial_studio_1795779430581.jpg';
import womenHaircutLayered from './images/women_haircut_layered_1796193332070.jpg';
import womenChignonUpdo from './images/women_chignon_updo_1796193332800.jpg';
import womenNailArtManicure from './images/women_nail_art_manicure_1796193334109.jpg';
import womenHairBraiding from './images/women_hair_braiding_1796193335421.jpg';
import menGroomingServices from './images/men_grooming_services_1793464703155.jpg';
import menBarberFadeCut from './images/men_barber_fade_cut_1795779432376.jpg';
import menStudioGroomingChair from './images/men_studio_grooming_chair_1795779432357.jpg';
import menBeardTrimShaping from './images/men_beard_trim_shaping_1796193335716.jpg';
import menHairColorStyle from './images/men_hair_color_style_1796193336353.jpg';

export const SALON_IMAGES = {
  heroSalonLuxury,
  homeServiceBeauty,
  womenBeautyServices,
  womenHairColorEditorial,
  womenMakeupFacialStudio,
  womenHaircutLayered,
  womenChignonUpdo,
  womenNailArtManicure,
  womenHairBraiding,
  menGroomingServices,
  menBarberFadeCut,
  menStudioGroomingChair,
  menBeardTrimShaping,
  menHairColorStyle
} as const;

const LEGACY_IMAGE_MAP: Record<string, string> = {
  '/src/assets/images/hero_salon_luxury_1793464702288.jpg': heroSalonLuxury,
  '/src/assets/images/home_service_beauty_1793464703481.jpg': homeServiceBeauty,
  '/src/assets/images/women_beauty_services_1793464702979.jpg': womenBeautyServices,
  '/src/assets/images/women_hair_color_editorial_1795779431251.jpg': womenHairColorEditorial,
  '/src/assets/images/women_makeup_facial_studio_1795779430581.jpg': womenMakeupFacialStudio,
  '/src/assets/images/women_haircut_layered_1796193332070.jpg': womenHaircutLayered,
  '/src/assets/images/women_chignon_updo_1796193332800.jpg': womenChignonUpdo,
  '/src/assets/images/women_nail_art_manicure_1796193334109.jpg': womenNailArtManicure,
  '/src/assets/images/women_hair_braiding_1796193335421.jpg': womenHairBraiding,
  '/src/assets/images/men_grooming_services_1793464703155.jpg': menGroomingServices,
  '/src/assets/images/men_barber_fade_cut_1795779432376.jpg': menBarberFadeCut,
  '/src/assets/images/men_studio_grooming_chair_1795779432357.jpg': menStudioGroomingChair,
  '/src/assets/images/men_beard_trim_shaping_1796193335716.jpg': menBeardTrimShaping,
  '/src/assets/images/men_hair_color_style_1796193336353.jpg': menHairColorStyle
};

/**
 * Resolves both bundled Vite ES-module URLs and legacy localStorage `/src/assets/images/...` paths
 * so existing saved salons in localStorage never render broken images after production builds.
 */
export function resolveSalonImage(url?: string, fallbackGender: 'women' | 'men' | 'both' = 'women'): string {
  if (!url) {
    return fallbackGender === 'men' ? menStudioGroomingChair : womenBeautyServices;
  }
  return LEGACY_IMAGE_MAP[url] || url;
}

/**
 * Matches a service category/title to an appropriate bundled portfolio image
 * (never returning salon interior shots for service portfolio work).
 */
export function getPortfolioImageForCategory(
  category: string,
  gender: 'women' | 'men' | 'both' = 'women'
): string {
  const c = category.trim();
  if (gender === 'men') {
    if (c.includes('ریش')) return menBeardTrimShaping;
    if (c.includes('رنگ')) return menHairColorStyle;
    if (c.includes('فید')) return menBarberFadeCut;
    if (c.includes('پوست') || c.includes('داماد')) return menGroomingServices;
    return menBarberFadeCut;
  }

  if (c.includes('ناخن') || c.includes('مانیکور') || c.includes('ژلیش')) return womenNailArtManicure;
  if (c.includes('بافت')) return womenHairBraiding;
  if (c.includes('شینیون')) return womenChignonUpdo;
  if (c.includes('میکاپ') || c.includes('گریم') || c.includes('آرایش') || c.includes('ابرو') || c.includes('پوست')) {
    return womenMakeupFacialStudio;
  }
  if (c.includes('رنگ') || c.includes('مش') || c.includes('لایت') || c.includes('بالیاژ') || c.includes('آمبره')) {
    return womenHairColorEditorial;
  }
  if (c.includes('کوتاهی') || c.includes('کوپ')) return womenHaircutLayered;
  return womenBeautyServices;
}
