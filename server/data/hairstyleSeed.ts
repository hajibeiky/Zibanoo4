import type { HairstyleModel } from '../types.ts';

const SEED_TIMESTAMP = '2026-12-17T08:15:00.000Z';

export const INITIAL_HAIRSTYLE_MODELS: HairstyleModel[] = [
  // ================= Women's Curly Hair Models (Requested 5 Variants) =================
  {
    id: 'hs-w-curly-natural',
    name: 'موی فر طبیعی با فرهای مشخص و منظم',
    gender: 'women',
    description: 'فرهای طبیعی، منظم و خوش‌فرم در اطراف صورت همراه با بافت زنده و افت متناسب روی شانه‌ها',
    prompt:
      'Natural realistic medium-length curly hairstyle with well-defined, uniform spiral curls and soft curly forehead wisps, preserving natural individual hair strand texture and authentic crown volume aligned seamlessly with the person head angle and posture, photorealistic lighting with zero plastic or over-processed artifacts.',
    sampleImages: {
      front: '/src/assets/images/collage_w_curly_natural.jpg',
      threeQuarter: '/src/assets/images/collage_w_curly_long_voluminous.jpg',
      side: '/src/assets/images/women_hair_curly_1797520298956.jpg',
    },
    active: true,
    tags: ['فر طبیعی', 'فر مشخص', 'منظم'],
    updatedAt: SEED_TIMESTAMP,
  },
  {
    id: 'hs-w-curly-long',
    name: 'موی فر بلند و پرحجم',
    gender: 'women',
    description: 'موی فر بلند، پرپشت و پرحجم با فرهای مارپیچی کشیده تا پایین شانه‌ها',
    prompt:
      'Long lush voluminous curly women hairstyle cascading well past the shoulders with rich cascading spiral curls, natural root lift, realistic fine curl separation and individual hair strands aligned naturally to the head tilt and neck angle, completely natural photorealistic texture without synthetic sheen.',
    sampleImages: {
      front: '/src/assets/images/collage_w_curly_long_voluminous.jpg',
      threeQuarter: '/src/assets/images/collage_w_curly_natural.jpg',
      side: '/src/assets/images/collage_w_curly_loose_waves.jpg',
    },
    active: true,
    tags: ['فر بلند', 'پرحجم', 'مجلسی'],
    updatedAt: SEED_TIMESTAMP,
  },
  {
    id: 'hs-w-curly-medium-layered',
    name: 'موی فر متوسط با حالت لایه‌ای',
    gender: 'women',
    description: 'کوتاهی لایه‌لایه تا سرشانه روی موی فر برای سبک‌شدن حجم و فرم‌دهی متعادل صورت',
    prompt:
      'Shoulder-length layered curly haircut for women featuring softly graduated curly layers around the cheekbones and jawline, balanced medium volume, defined springy curls and crisp authentic hair strand detail matching the exact head orientation, natural non-artificial finish.',
    sampleImages: {
      front: '/src/assets/images/collage_w_curly_natural.jpg',
      threeQuarter: '/src/assets/images/women_hair_curly_1797520298956.jpg',
      side: '/src/assets/images/collage_w_curly_long_voluminous.jpg',
    },
    active: true,
    tags: ['فر متوسط', 'لایه‌ای', 'فرم‌دهی'],
    updatedAt: SEED_TIMESTAMP,
  },
  {
    id: 'hs-w-curly-tight',
    name: 'موی فر ریز و فنری',
    gender: 'women',
    description: 'فرهای ریز، متراکم و فنری با حالت انعطاف‌پذیر و پرانرژی روی کل سر',
    prompt:
      'Tight springy small ringlets curly hairstyle for women with dense fine-diameter coiled curls, lively natural bounce, realistic hairline, visible individual micro-curl texture and authentic depth aligned precisely with the person head angle, never plastic or airbrushed.',
    sampleImages: {
      front: '/src/assets/images/women_hair_curly_1797520298956.jpg',
      threeQuarter: '/src/assets/images/collage_w_curly_natural.jpg',
      side: '/src/assets/images/collage_w_curly_long_voluminous.jpg',
    },
    active: true,
    tags: ['فر ریز', 'فنری', 'پرپشت'],
    updatedAt: SEED_TIMESTAMP,
  },
  {
    id: 'hs-w-curly-loose',
    name: 'موی فر درشت و باز',
    gender: 'women',
    description: 'فرهای درشت، نرم و باز با موج‌های هالیوودی براق و ریزش آزاد روی شانه‌ها',
    prompt:
      'Large open loose barrel curls hairstyle for women with soft wide sculptural curls falling effortlessly around the shoulders, realistic natural hair movement, subtle layered framing and genuine salon hair strand texture aligned cleanly to the head pose without over-processed AI gloss.',
    sampleImages: {
      front: '/src/assets/images/collage_w_curly_loose_waves.jpg',
      threeQuarter: '/src/assets/images/women_hair_color_editorial_1795779431251.jpg',
      side: '/src/assets/images/collage_w_layered_long.jpg',
    },
    active: true,
    tags: ['فر درشت', 'فر باز', 'کلاسیک'],
    updatedAt: SEED_TIMESTAMP,
  },

  // ================= Existing Core Women's Hairstyles (Preserved + Upgraded Collage Images) =================
  {
    id: 'hs-w-straight',
    name: 'موی صاف ابریشمی',
    gender: 'women',
    description: 'موی کاملاً صاف، یکدست و براق با افت طبیعی روی شانه‌ها و فرق وسط ملایم',
    prompt:
      'Sleek straight silky long women hairstyle with natural movement, smooth authentic hair strands falling naturally past the shoulders, realistic hairline and soft face framing aligned cleanly with the head angle.',
    sampleImages: {
      front: '/src/assets/images/collage_w_straight_long.jpg',
      threeQuarter: '/src/assets/images/women_beauty_services_1793464702979.jpg',
      side: '/src/assets/images/collage_w_layered_long.jpg',
    },
    active: true,
    tags: ['صاف', 'کلاسیک', 'مجلسی'],
    updatedAt: SEED_TIMESTAMP,
  },
  {
    id: 'hs-w-curly',
    name: 'موی فر کلاسیک سالنی',
    gender: 'women',
    description: 'فرهای منظم، فنری و خوش‌حالت با حجم طبیعی و بافت زنده در اطراف صورت',
    prompt:
      'Defined voluminous natural curly women hairstyle with bouncy springy curls, realistic individual strand texture and curl definition framing the face naturally aligned to the head angle, never plastic.',
    sampleImages: {
      front: '/src/assets/images/collage_w_curly_natural.jpg',
      threeQuarter: '/src/assets/images/women_hair_curly_1797520298956.jpg',
      side: '/src/assets/images/collage_w_curly_long_voluminous.jpg',
    },
    active: true,
    tags: ['فر', 'حجم‌دار', 'جوان‌پسند'],
    updatedAt: SEED_TIMESTAMP,
  },
  {
    id: 'hs-w-wavy',
    name: 'موی موج‌دار ساحلی',
    gender: 'women',
    description: 'موج‌های نرم و باز با حرکت طبیعی تارها و ظاهر مدرن سالنی',
    prompt:
      'Soft glamorous wavy women hairstyle with loose flowing salon waves, natural movement, realistic hair texture and gentle waves resting cleanly around the shoulders aligned with the head orientation.',
    sampleImages: {
      front: '/src/assets/images/collage_w_curly_loose_waves.jpg',
      threeQuarter: '/src/assets/images/women_hair_color_editorial_1795779431251.jpg',
      side: '/src/assets/images/collage_w_layered_long.jpg',
    },
    active: true,
    tags: ['موج‌دار', 'مدرن', 'طبیعی'],
    updatedAt: SEED_TIMESTAMP,
  },
  {
    id: 'hs-w-long',
    name: 'موی بلند پرپشت',
    gender: 'women',
    description: 'موی بلند و پرحجم با بافت طبیعی و ریزش نرم تا پایین شانه‌ها',
    prompt:
      'Long lush healthy women hairstyle reaching well below the shoulders, rich volume, soft natural ends and realistic parting aligned cleanly with the portrait lighting and head pose.',
    sampleImages: {
      front: '/src/assets/images/collage_w_layered_long.jpg',
      threeQuarter: '/src/assets/images/collage_w_straight_long.jpg',
      side: '/src/assets/images/women_beauty_services_1793464702979.jpg',
    },
    active: true,
    tags: ['بلند', 'پرپشت', 'لوکس'],
    updatedAt: SEED_TIMESTAMP,
  },
  {
    id: 'hs-w-short',
    name: 'موی کوتاه پیکسی مدرن',
    gender: 'women',
    description: 'مدل کوتاه پیکسی ظریف و شیک با خردهای نرم در بالای سر و پشت گوش',
    prompt:
      'Chic modern short pixie haircut for women, neatly tapered at the sides and nape with soft textured layers on top, exposing the ears and neck naturally aligned with head angle while keeping the exact face intact.',
    sampleImages: {
      front: '/src/assets/images/women_hair_pixie_short_1797520299030.jpg',
      threeQuarter: '/src/assets/images/collage_w_bob.jpg',
      side: '/src/assets/images/women_chignon_updo_1796193332800.jpg',
    },
    active: true,
    tags: ['کوتاه', 'پیکسی', 'سبک'],
    updatedAt: SEED_TIMESTAMP,
  },
  {
    id: 'hs-w-bob',
    name: 'مدل باب کلاسیک',
    gender: 'women',
    description: 'کوتاهی باب تا خط چانه با لبه‌های مرتب و قوس ملایم به سمت داخل',
    prompt:
      'Classic chin-length sleek bob haircut for women with clean blunt ends curving gently inward at the jawline, realistic natural parting and fine strand detail aligned with head tilt.',
    sampleImages: {
      front: '/src/assets/images/collage_w_bob.jpg',
      threeQuarter: '/src/assets/images/women_hair_bob_bangs_1797520298297.jpg',
      side: '/src/assets/images/women_haircut_layered_1796193332070.jpg',
    },
    active: true,
    tags: ['باب', 'ژورنالی', 'چانه'],
    updatedAt: SEED_TIMESTAMP,
  },
  {
    id: 'hs-w-bangs',
    name: 'مدل چتری پرده‌ای',
    gender: 'women',
    description: 'چتری نرم و پرده‌ای در دو طرف پیشانی همراه با موهای حالت‌دار متعادل',
    prompt:
      'Medium-length layered women hairstyle featuring soft wispy curtain bangs gently parted across the forehead and blending naturally into face-framing layers with authentic strand detail.',
    sampleImages: {
      front: '/src/assets/images/collage_w_curtain_bangs.jpg',
      threeQuarter: '/src/assets/images/women_hair_bob_bangs_1797520298297.jpg',
      side: '/src/assets/images/collage_w_straight_long.jpg',
    },
    active: true,
    tags: ['چتری', 'پرده‌ای', 'فیس‌فریم'],
    updatedAt: SEED_TIMESTAMP,
  },
  {
    id: 'hs-w-layered',
    name: 'مدل لایه‌ای (لِیر ژورنالی)',
    gender: 'women',
    description: 'کوتاهی طبقه‌طبقه و سبک با فرم‌دهی پلکانی اطراف گونه و خط فک',
    prompt:
      'Feathered long layered haircut for women with airy face-framing graduations starting at the cheekbones, natural salon blowout texture and realistic volume aligned cleanly to head angle.',
    sampleImages: {
      front: '/src/assets/images/collage_w_layered_long.jpg',
      threeQuarter: '/src/assets/images/women_haircut_layered_1796193332070.jpg',
      side: '/src/assets/images/collage_w_curtain_bangs.jpg',
    },
    active: true,
    tags: ['لایه‌ای', 'لِیر', 'خرد'],
    updatedAt: SEED_TIMESTAMP,
  },

  // ================= Men's Hairstyles (Preserved 8 Starter Models) =================
  {
    id: 'hs-m-classic',
    name: 'مدل کلاسیک مردانه',
    gender: 'men',
    description: 'اصلاح مرتب و متعادل کلاسیک با قیچی و شانه‌زدن تمیز در کناره‌ها',
    prompt:
      'Timeless classic gentleman haircut for men, neatly scissor-trimmed sides and back with natural medium length neatly combed on top, clean hairline and realistic natural hair texture.',
    sampleImages: {
      front: '/src/assets/images/men_hair_classic_sidepart_1797520301257.jpg',
      side: '/src/assets/images/men_grooming_services_1793464703155.jpg',
    },
    active: true,
    tags: ['کلاسیک', 'رسمی', 'مرتب'],
    updatedAt: SEED_TIMESTAMP,
  },
  {
    id: 'hs-m-fade',
    name: 'مدل فید (سایه‌روشن حرفه‌ای)',
    gender: 'men',
    description: 'فید تمیز از پایین به بالا با مرزبندی یکدست شقیقه و حجم متناسب در بالا',
    prompt:
      'Sharp clean mid skin fade haircut for men, smooth seamless gradient fade along the temples and sides, neat textured hair on top with crisp natural hairline.',
    sampleImages: {
      front: '/src/assets/images/men_barber_fade_cut_1795779432376.jpg',
      side: '/src/assets/images/men_hair_french_crop_1797520300021.jpg',
    },
    active: true,
    tags: ['فید', 'سایه‌روشن', 'پرطرفدار'],
    updatedAt: SEED_TIMESTAMP,
  },
  {
    id: 'hs-m-short',
    name: 'مدل کوتاه (باز کات / کرو کات)',
    gender: 'men',
    description: 'کوتاهی بسیار تمیز، کم‌حجم و مرتب متناسب با فرم سر و خط پیشانی طبیعی',
    prompt:
      'Clean short crew cut haircut for men, evenly short tapered sides and slightly longer neat crown length, crisp natural hairline and realistic hair density.',
    sampleImages: {
      front: '/src/assets/images/men_barber_fade_cut_1795779432376.jpg',
      side: '/src/assets/images/men_grooming_services_1793464703155.jpg',
    },
    active: true,
    tags: ['کوتاه', 'ورزشی', 'سبک'],
    updatedAt: SEED_TIMESTAMP,
  },
  {
    id: 'hs-m-textured',
    name: 'مدل تکسچر (بافت‌دار مدرن)',
    gender: 'men',
    description: 'بافت طبیعی و خردهای نامنظم مدرن در بالای سر با کناره‌های کوتاه و تمیز',
    prompt:
      'Modern textured messy-neat men haircut, choppy textured layers on top with matte natural finish and clean tapered sides blending smoothly around the ears.',
    sampleImages: {
      front: '/src/assets/images/men_hair_color_style_1796193336353.jpg',
      side: '/src/assets/images/men_hair_french_crop_1797520300021.jpg',
    },
    active: true,
    tags: ['تکسچر', 'مدرن', 'اسپرت'],
    updatedAt: SEED_TIMESTAMP,
  },
  {
    id: 'hs-m-sidepart',
    name: 'مدل فرق از بغل',
    gender: 'men',
    description: 'استایل رسمی و خوش‌فرم با خط فرق طبیعی از کنار و حالت‌دهی منظم',
    prompt:
      'Sophisticated side-part haircut for men, defined natural side parting with smooth combed top hair swept neatly to one side and clean tapered sides.',
    sampleImages: {
      front: '/src/assets/images/men_hair_classic_sidepart_1797520301257.jpg',
      side: '/src/assets/images/men_studio_grooming_chair_1795779432357.jpg',
    },
    active: true,
    tags: ['فرق بغل', 'رسمی', 'کلاسیک'],
    updatedAt: SEED_TIMESTAMP,
  },
  {
    id: 'hs-m-slickback',
    name: 'مدل رو به عقب (اسلیک‌بک)',
    gender: 'men',
    description: 'موهای شانه‌شده رو به عقب با حجم کنترل‌شده و کناره‌های مرتب',
    prompt:
      'Clean modern slick-back men hairstyle, medium-length top hair brushed smoothly backward away from the forehead with natural volume and neatly tapered sides.',
    sampleImages: {
      front: '/src/assets/images/men_hair_slickback_quiff_1797520300856.jpg',
      side: '/src/assets/images/men_hair_classic_sidepart_1797520301257.jpg',
    },
    active: true,
    tags: ['رو به عقب', 'اسلیک‌بک', 'جذاب'],
    updatedAt: SEED_TIMESTAMP,
  },
  {
    id: 'hs-m-crop',
    name: 'مدل کراپ فرانسوی',
    gender: 'men',
    description: 'جلو موی کوتاه و صاف روی پیشانی همراه با بافت بالای سر و فید تمیز',
    prompt:
      'Sharp French crop men haircut with a short straight textured fringe resting cleanly at the upper forehead, textured crown and clean low-to-mid tapered fade on the sides.',
    sampleImages: {
      front: '/src/assets/images/men_hair_french_crop_1797520300021.jpg',
      side: '/src/assets/images/men_barber_fade_cut_1795779432376.jpg',
    },
    active: true,
    tags: ['کراپ', 'فید', 'جدید'],
    updatedAt: SEED_TIMESTAMP,
  },
  {
    id: 'hs-m-quiff',
    name: 'مدل کویف (حجم‌دار جلو)',
    gender: 'men',
    description: 'حجم‌دهی ملایم در جلوی مو رو به بالا و کناره‌های کوتاه متناسب با چهره',
    prompt:
      'Stylish modern textured quiff haircut for men, lifted voluminous front section brushed upward and slightly back with natural texture and clean tapered sides.',
    sampleImages: {
      front: '/src/assets/images/men_hair_slickback_quiff_1797520300856.jpg',
      side: '/src/assets/images/men_hair_color_style_1796193336353.jpg',
    },
    active: true,
    tags: ['کویف', 'حجم‌دار', 'مدل‌دار'],
    updatedAt: SEED_TIMESTAMP,
  },
];

// Accurate salon-to-hairstyle mappings matching mockData.ts:
// Women's salons: salon-1, salon-3, salon-5, salon-7
// Men's salons: salon-2, salon-4, salon-6, salon-8
export const INITIAL_SALON_MODEL_MAP: Record<string, string[]> = {
  'salon-1': [
    'hs-w-curly-natural',
    'hs-w-curly-long',
    'hs-w-curly-loose',
    'hs-w-straight',
    'hs-w-bob',
    'hs-w-layered',
  ],
  'salon-2': ['hs-m-classic', 'hs-m-fade', 'hs-m-short', 'hs-m-textured', 'hs-m-crop', 'hs-m-quiff'],
  'salon-3': [
    'hs-w-curly-long',
    'hs-w-curly-medium-layered',
    'hs-w-curly-loose',
    'hs-w-bangs',
    'hs-w-layered',
    'hs-w-wavy',
  ],
  'salon-4': ['hs-m-classic', 'hs-m-fade', 'hs-m-sidepart', 'hs-m-slickback', 'hs-m-quiff'],
  'salon-5': [
    'hs-w-curly-natural',
    'hs-w-curly-medium-layered',
    'hs-w-curly-tight',
    'hs-w-straight',
    'hs-w-bob',
    'hs-w-bangs',
  ],
  'salon-6': ['hs-m-fade', 'hs-m-short', 'hs-m-textured', 'hs-m-sidepart', 'hs-m-crop'],
  'salon-7': [
    'hs-w-curly-natural',
    'hs-w-curly-long',
    'hs-w-curly-tight',
    'hs-w-curly-loose',
    'hs-w-short',
    'hs-w-long',
  ],
  'salon-8': ['hs-m-classic', 'hs-m-fade', 'hs-m-textured', 'hs-m-crop', 'hs-m-slickback'],
};

export function getDefaultModelIdsForGender(gender: 'women' | 'men' | 'both'): string[] {
  if (gender === 'both') {
    return INITIAL_HAIRSTYLE_MODELS.map((m) => m.id);
  }
  return INITIAL_HAIRSTYLE_MODELS.filter((m) => m.gender === gender).map((m) => m.id);
}
