import heroSalonLuxury from './images/hero_salon_luxury_1793464702288.jpg';
import homeServiceBeauty from './images/home_service_beauty_1793464703481.jpg';
import womenBeautyServices from './images/women_beauty_services_1793464702979.jpg';
import womenHairColorEditorial from './images/women_hair_color_editorial_1795779431251.jpg';
import womenMakeupFacialStudio from './images/women_makeup_facial_studio_1795779430581.jpg';
import menGroomingServices from './images/men_grooming_services_1793464703155.jpg';
import menBarberFadeCut from './images/men_barber_fade_cut_1795779432376.jpg';
import menStudioGroomingChair from './images/men_studio_grooming_chair_1795779432357.jpg';

export const SALON_IMAGES = {
  heroSalonLuxury,
  homeServiceBeauty,
  womenBeautyServices,
  womenHairColorEditorial,
  womenMakeupFacialStudio,
  menGroomingServices,
  menBarberFadeCut,
  menStudioGroomingChair
} as const;

const LEGACY_IMAGE_MAP: Record<string, string> = {
  '/src/assets/images/hero_salon_luxury_1793464702288.jpg': heroSalonLuxury,
  '/src/assets/images/home_service_beauty_1793464703481.jpg': homeServiceBeauty,
  '/src/assets/images/women_beauty_services_1793464702979.jpg': womenBeautyServices,
  '/src/assets/images/women_hair_color_editorial_1795779431251.jpg': womenHairColorEditorial,
  '/src/assets/images/women_makeup_facial_studio_1795779430581.jpg': womenMakeupFacialStudio,
  '/src/assets/images/men_grooming_services_1793464703155.jpg': menGroomingServices,
  '/src/assets/images/men_barber_fade_cut_1795779432376.jpg': menBarberFadeCut,
  '/src/assets/images/men_studio_grooming_chair_1795779432357.jpg': menStudioGroomingChair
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
