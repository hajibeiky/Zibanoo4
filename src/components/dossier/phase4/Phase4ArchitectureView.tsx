import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  Layers,
  Cpu,
  HardDrive,
  MapPin,
  Server,
  Sparkles,
  Cloud,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  CheckCircle2,
  FlaskConical,
  KeyRound,
  ArrowLeft,
  Coins,
  Megaphone,
  Percent,
  Presentation,
  GitBranch,
  Activity,
  Info,
  Move
} from 'lucide-react';

type ArchMainTab = 'technical' | 'business';
type TechSubView = 'architecture' | 'sequence';

type NodeStatus = 'implemented' | 'simulated' | 'env-required';

interface ArchNode {
  id: string;
  title: string;
  shortRole: string;
  status: NodeStatus;
  statusLabel: string;
  x: number;
  y: number;
  w: number;
  h: number;
  accent: string;
  softBg: string;
  border: string;
  files: string[];
  details: string[];
  Icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
}

interface ArchEdge {
  id: string;
  from: string;
  to: string;
  label: string;
  dashed?: boolean;
  path: string;
  labelX: number;
  labelY: number;
}

const ARCH_NODES: ArchNode[] = [
  {
    id: 'frontend',
    title: 'رابط کاربری (Frontend)',
    shortRole: 'React 19 · Vite · Tailwind v4 · RTL',
    status: 'implemented',
    statusLabel: 'پیاده‌سازی‌شده',
    x: 40,
    y: 44,
    w: 230,
    h: 96,
    accent: '#472C70',
    softBg: '#F3EEF9',
    border: '#C5B4E3',
    files: [
      'src/components/home/',
      'src/components/customer/',
      'src/components/barber/',
      'src/components/dossier/'
    ],
    details: [
      'صفحات فارسی و راست‌چین با فونت Vazirmatn و پالت اختصاصی زیبانو.',
      'پنل مشتری، پنل اختصاصی سالن، مقایسه و پرونده تحلیلی چهارفازه.',
      'پشتیبانی از انیمیشن نرم (motion/react) و تقویم شمسی واقعی (jalaali-js).'
    ],
    Icon: Layers
  },
  {
    id: 'logic',
    title: 'منطق و پردازش برنامه',
    shortRole: 'مدیریت وضعیت و قوانین سمت کلاینت',
    status: 'implemented',
    statusLabel: 'پیاده‌سازی‌شده',
    x: 345,
    y: 44,
    w: 245,
    h: 96,
    accent: '#5A3E8C',
    softBg: '#FAF8FB',
    border: '#D8CCEC',
    files: [
      'src/App.tsx',
      'src/utils/storageManager.ts',
      'src/components/booking/BookingModal.tsx'
    ],
    details: [
      'مدیریت وضعیت با React Hooks (useState / useMemo / useEffect).',
      'جست‌وجو، فیلتر جنسیت و خدمت، مقایسه سالن‌ها و ثبت/پیگیری رزرو.',
      'سهمیه‌بندی ماهانه شبیه‌ساز (۲۰ مشتری در سالن، ۲ خروجی موفق برای هر مشتری).'
    ],
    Icon: Cpu
  },
  {
    id: 'storage',
    title: 'ذخیره‌سازی اطلاعات',
    shortRole: 'LocalStorage (حافظه محلی مرورگر)',
    status: 'simulated',
    statusLabel: 'داده نمایشی / محلی',
    x: 670,
    y: 44,
    w: 245,
    h: 96,
    accent: '#9C7840',
    softBg: '#F7F1E5',
    border: '#E7D8B9',
    files: ['src/App.tsx', 'src/utils/storageManager.ts'],
    details: [
      'zibano_salons_v1: اطلاعات سالن‌ها، خدمات و نمونه‌کارها.',
      'zibano_bookings_v1 و zibano_compare_v1: رزروها و لیست مقایسه.',
      'zibano_account_v1 و zibano_accounts_v1: حساب‌های آزمایشی.',
      'zibano_simulator_quota_v1 و zibano_simulator_client_id_v1: کنترل سهمیه.',
      'فاقد پایگاه‌داده ابری برای رکوردهای مشتری و سالن در نسخه فعلی.'
    ],
    Icon: HardDrive
  },
  {
    id: 'map',
    title: 'نقشه و موقعیت مکانی',
    shortRole: 'Leaflet 1.9.4 + OpenStreetMap',
    status: 'implemented',
    statusLabel: 'پیاده‌سازی‌شده',
    x: 40,
    y: 230,
    w: 230,
    h: 96,
    accent: '#2E3573',
    softBg: '#EAF1F9',
    border: '#C7D6EA',
    files: ['src/components/common/SalonMapView.tsx'],
    details: [
      'نمایش موقعیت سالن‌ها روی نقشه واقعی OpenStreetMap با کتابخانه Leaflet.',
      'پشتیبانی از نشانگرهای اختصاصی سالن و پاپ‌آپ فارسی راست‌چین.',
      'بارگذاری کاشی‌های نقشه از tile.openstreetmap.org در مرورگر.'
    ],
    Icon: MapPin
  },
  {
    id: 'api',
    title: 'سرور و API میانی',
    shortRole: 'Express 4.21 · /api/*',
    status: 'implemented',
    statusLabel: 'پیاده‌سازی‌شده',
    x: 345,
    y: 230,
    w: 245,
    h: 96,
    accent: '#472C70',
    softBg: '#F3EEF9',
    border: '#C5B4E3',
    files: ['server.ts', 'server/app.ts', 'src/services/simulatorApi.ts'],
    details: [
      'ارائه مسیرهای عمومی /api/health، /api/simulator/catalog و /api/simulator/generate.',
      'محافظت از مسیرهای مدیریتی /api/admin/* با احراز هویت سمت سرور.',
      'جلوگیری از نگهداری کلیدهای API در کد فرانت‌اند یا LocalStorage.'
    ],
    Icon: Server
  },
  {
    id: 'ai',
    title: 'شبیه‌ساز هوشمند مو',
    shortRole: 'Cloudflare Workers AI · FLUX.2 Klein 4B',
    status: 'env-required',
    statusLabel: 'نیازمند کلید سمت سرور',
    x: 670,
    y: 230,
    w: 245,
    h: 96,
    accent: '#5A3E8C',
    softBg: '#F3EEF9',
    border: '#BFA9E6',
    files: [
      'src/components/simulator/BeautySimulatorModal.tsx',
      'server/ai/cloudflareFluxAdapter.ts',
      'server/store/simulatorStore.ts'
    ],
    details: [
      'دریافت و فشرده‌سازی تصویر مشتری، انتخاب مدل موی مرجع سالن و ارسال به سرور.',
      'اتصال سمت سرور به مدل FLUX.2 Klein 4B با متغیرهای CLOUDFLARE_ACCOUNT_ID و CLOUDFLARE_API_TOKEN.',
      'تولید زنده تصویر فقط در صورت پیکربندی کلیدهای معتبر سمت سرور انجام می‌شود.'
    ],
    Icon: Sparkles
  },
  {
    id: 'hosting',
    title: 'استقرار و میزبانی',
    shortRole: 'Netlify Static Build + Functions',
    status: 'implemented',
    statusLabel: 'پیاده‌سازی‌شده',
    x: 345,
    y: 388,
    w: 245,
    h: 82,
    accent: '#2E3573',
    softBg: '#EAF1F9',
    border: '#C7D6EA',
    files: ['netlify.toml', 'netlify/functions/api.ts', 'vite.config.ts'],
    details: [
      'خروجی ایستا توسط vite build در پوشه dist/ منتشر می‌شود.',
      'درخواست‌های /api/* از طریق قانون redirect در netlify.toml به /.netlify/functions/api/:splat هدایت می‌شوند.',
      'همین روتر Express هم در توسعه محلی (tsx server.ts) و هم در Netlify اجرا می‌شود.'
    ],
    Icon: Cloud
  }
];

const ARCH_EDGES: ArchEdge[] = [
  {
    id: 'e-fe-logic',
    from: 'frontend',
    to: 'logic',
    label: 'تعامل کاربر',
    path: 'M 270 92 L 345 92',
    labelX: 307,
    labelY: 82
  },
  {
    id: 'e-logic-storage',
    from: 'logic',
    to: 'storage',
    label: 'خواندن / ذخیره',
    path: 'M 590 92 L 670 92',
    labelX: 630,
    labelY: 82,
    dashed: true
  },
  {
    id: 'e-fe-map',
    from: 'frontend',
    to: 'map',
    label: 'نمایش موقعیت',
    path: 'M 155 140 L 155 230',
    labelX: 155,
    labelY: 186
  },
  {
    id: 'e-logic-api',
    from: 'logic',
    to: 'api',
    label: '/api/simulator/*',
    path: 'M 468 140 L 468 230',
    labelX: 468,
    labelY: 186
  },
  {
    id: 'e-api-ai',
    from: 'api',
    to: 'ai',
    label: 'FLUX.2 Klein 4B',
    path: 'M 590 278 L 670 278',
    labelX: 630,
    labelY: 267,
    dashed: true
  },
  {
    id: 'e-api-hosting',
    from: 'api',
    to: 'hosting',
    label: 'redirect /api/*',
    path: 'M 468 326 L 468 388',
    labelX: 468,
    labelY: 358
  }
];

const SEQUENCE_STEPS = [
  {
    num: '۱',
    actor: 'مرورگر مشتری',
    target: 'BeautySimulatorModal.tsx',
    title: 'بارگذاری تصویر و انتخاب مدل مو',
    detail: 'عکس مشتری در سمت مرورگر فشرده و تغییر اندازه داده می‌شود و شناسه مدل موی مرجع سالن انتخاب می‌شود.'
  },
  {
    num: '۲',
    actor: 'کنترل سهمیه',
    target: 'storageManager.ts',
    title: 'بررسی سهمیه ماهانه پیش از ارسال',
    detail: 'بررسی می‌شود مشتری در این سالن هنوز سهمیه ماهانه (حداکثر ۲ خروجی موفق از سقف ۲۰ مشتری) دارد یا خیر.'
  },
  {
    num: '۳',
    actor: 'کلاینت وب',
    target: 'POST /api/simulator/generate',
    title: 'ارسال درخواست به API سمت سرور',
    detail: 'تصویر فشرده‌شده و شناسه مدل به روتر Express ارسال می‌شوند تا کلید API هرگز در مرورگر قرار نگیرد.'
  },
  {
    num: '۴',
    actor: 'آداپتور هوش مصنوعی',
    target: 'cloudflareFluxAdapter.ts',
    title: 'ارتباط امن با Cloudflare Workers AI',
    detail: 'پرامپت اختصاصی مدل مو به همراه تصویر ورودی به مدل FLUX.2 Klein 4B ارسال می‌شود (نیازمند کلید معتبر سرور).'
  },
  {
    num: '۵',
    actor: 'نمایش و کسر سهمیه',
    target: 'BeautySimulatorModal.tsx',
    title: 'نمایش مقایسه قبل/بعد و کسر فقط پس از موفقیت',
    detail: 'خروجی تصویری در حالت مقایسه نمایش داده می‌شود و سهمیه فقط و فقط در صورت تولید موفق تصویر کسر می‌شود.'
  }
];

const BUSINESS_WORKFLOW = [
  { num: '۱', actor: 'مشتری', title: 'ورود به سامانه', desc: 'ورود به زیبانو به‌عنوان مشتری با حساب نمایشی یا مرور مستقیم.' },
  { num: '۲', actor: 'مشتری', title: 'جست‌وجو و فیلتر سالن‌ها', desc: 'پیدا کردن سالن مناسب بر اساس نام، دسته‌بندی، جنسیت و موقعیت مکانی.' },
  { num: '۳', actor: 'مشتری', title: 'مشاهده اطلاعات و نمونه‌کارها', desc: 'بررسی خدمات، قیمت‌ها، آدرس روی نقشه و گالری نمونه‌کارهای هر سالن.' },
  { num: '۴', actor: 'مشتری', title: 'مقایسه سالن‌ها', desc: 'قراردادن چند سالن در کنار یکدیگر برای انتخاب آگاهانه‌تر.' },
  { num: '۵', actor: 'مشتری', title: 'انتخاب سالن و خدمت', desc: 'تعیین خدمت، تاریخ شمسی و بازه زمانی دلخواه.' },
  { num: '۶', actor: 'مشتری ← زیبانو', title: 'ثبت درخواست رزرو', desc: 'ثبت درخواست همراه با کد پیگیری (بدون پرداخت آنلاین؛ پرداخت در محل سالن).' },
  { num: '۷', actor: 'سالن زیبایی', title: 'بررسی و مدیریت درخواست', desc: 'مشاهده و مدیریت وضعیت رزرو، خدمات و نمونه‌کارها در پنل اختصاصی سالن.' },
  { num: '۸', actor: 'مشتری ← شبیه‌ساز', title: 'شبیه‌ساز هوشمند مدل مو', desc: 'پیش‌نمایش تقریبی مدل موی منتخب روی تصویر خود پیش از مراجعه به سالن.' }
];

const REVENUE_TIERS = [
  {
    id: 'subscription',
    title: 'اشتراک سالن‌ها',
    stage: 'مدل درآمدی اولیه',
    badgeColor: '#472C70',
    softBg: '#F3EEF9',
    border: '#C5B4E3',
    desc: 'در نسخه اولیه، اشتراک ماهانه سالن‌ها مبنای اصلی درآمدزایی است تا بدون نیاز به درگاه پرداخت درون‌برنامه‌ای، درآمد پایدارتری ایجاد شود.',
    Icon: Coins
  },
  {
    id: 'ads',
    title: 'تبلیغات ویژه',
    stage: 'مسیر قابل توسعه',
    badgeColor: '#9C7840',
    softBg: '#F7F1E5',
    border: '#E7D8B9',
    desc: 'معرفی ویژه و جایگاه تبلیغاتی سالن‌های منتخب به‌عنوان منبع درآمد مکمل در مراحل بعدی توسعه در نظر گرفته شده است.',
    Icon: Megaphone
  },
  {
    id: 'commission',
    title: 'کمیسیون رزرو',
    stage: 'گزینه آینده',
    badgeColor: '#2E3573',
    softBg: '#EAF1F9',
    border: '#C7D6EA',
    desc: 'چون پرداخت در نسخه فعلی خارج از سامانه و در سالن انجام می‌شود، کمیسیون رزرو صرفاً پس از راه‌اندازی زیرساخت پرداخت قابل بررسی است.',
    Icon: Percent
  }
];

const STATUS_BADGE_STYLE: Record<
  NodeStatus,
  { color: string; bg: string; Icon: React.ComponentType<{ className?: string }> }
> = {
  implemented: { color: '#472C70', bg: '#F3EEF9', Icon: CheckCircle2 },
  simulated: { color: '#9C7840', bg: '#F7F1E5', Icon: FlaskConical },
  'env-required': { color: '#2E3573', bg: '#EAF1F9', Icon: KeyRound }
};

export const Phase4ArchitectureView: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [mainTab, setMainTab] = useState<ArchMainTab>('technical');
  const [techSubView, setTechSubView] = useState<TechSubView>('architecture');
  const [selectedNodeId, setSelectedNodeId] = useState<string>('frontend');
  const [selectedStepNum, setSelectedStepNum] = useState<string>('۱');
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const dragStartRef = useRef<{ x: number; y: number; origX: number; origY: number } | null>(
    null
  );

  const activeNode = ARCH_NODES.find((n) => n.id === selectedNodeId) || ARCH_NODES[0];
  const ActiveNodeIcon = activeNode.Icon;
  const activeNodeStatus = STATUS_BADGE_STYLE[activeNode.status];
  const ActiveStatusIcon = activeNodeStatus.Icon;

  const isEdgeHighlighted = (edge: ArchEdge) =>
    edge.from === selectedNodeId || edge.to === selectedNodeId;

  const handleZoomIn = () => setZoom((z) => Math.min(1.5, Number((z + 0.15).toFixed(2))));
  const handleZoomOut = () => setZoom((z) => Math.max(0.7, Number((z - 0.15).toFixed(2))));
  const handleResetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('g[role="button"]')) return;
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      origX: pan.x,
      origY: pan.y
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) return;
    setPan({
      x: dragStartRef.current.origX + (e.clientX - dragStartRef.current.x),
      y: dragStartRef.current.origY + (e.clientY - dragStartRef.current.y)
    });
  };

  const handlePointerUp = () => {
    dragStartRef.current = null;
  };

  return (
    <div className="space-y-7">
      {/* Main Switcher: Technical Architecture vs Business Flow */}
      <div className="rounded-2xl border border-[#EAE4F2] bg-[#FAF8FB] p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs font-bold text-[#9C7840]">
            بخش ۲۳ · الهام‌گرفته از سبک نمودارهای تعاملی Archify
          </div>
          <p className="text-xs text-[#4E4660] leading-relaxed">
            نمای معماری فنی مستقیماً بر اساس کدهای واقعی پروژه ساخته شده است. بین نمای فنی و جریان کسب‌وکار جابه‌جا شوید.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="انتخاب نمای نقشه معماری یا جریان کسب‌وکار"
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-white border border-[#D8CCEC]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mainTab === 'technical'}
            onClick={() => setMainTab('technical')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
              mainTab === 'technical'
                ? 'bg-[#472C70] text-white shadow-sm'
                : 'text-[#645B75] hover:bg-[#F3EEF9] hover:text-[#472C70]'
            }`}
          >
            <Server className="w-3.5 h-3.5" />
            <span>معماری فنی زیبانو</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mainTab === 'business'}
            onClick={() => setMainTab('business')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
              mainTab === 'business'
                ? 'bg-[#472C70] text-white shadow-sm'
                : 'text-[#645B75] hover:bg-[#F3EEF9] hover:text-[#472C70]'
            }`}
          >
            <GitBranch className="w-3.5 h-3.5" />
            <span>جریان کسب‌وکار و مدل درآمدی</span>
          </button>
        </div>
      </div>

      {/* TAB 1: TECHNICAL ARCHITECTURE & SEQUENCE */}
      {mainTab === 'technical' && (
        <div className="space-y-5">
          {/* Sub-view toggle + Legend + Zoom controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#F3EEF9] border border-[#D8CCEC]">
              <button
                type="button"
                onClick={() => setTechSubView('architecture')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  techSubView === 'architecture'
                    ? 'bg-white text-[#472C70] shadow-sm'
                    : 'text-[#645B75] hover:text-[#472C70]'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>معماری و جریان داده</span>
              </button>
              <button
                type="button"
                onClick={() => setTechSubView('sequence')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  techSubView === 'sequence'
                    ? 'bg-white text-[#472C70] shadow-sm'
                    : 'text-[#645B75] hover:text-[#472C70]'
                }`}
              >
                <Activity className="w-3.5 h-3.5" />
                <span>توالی درخواست شبیه‌ساز</span>
              </button>
            </div>

            {techSubView === 'architecture' && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="hidden sm:inline-flex items-center gap-1 text-[11px] text-[#645B75]">
                  <Move className="w-3.5 h-3.5" />
                  <span>بکشید یا بزرگ‌نمایی کنید</span>
                </span>
                <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-white border border-[#EAE4F2]">
                  <button
                    type="button"
                    onClick={handleZoomOut}
                    aria-label="کوچک‌نمایی نمودار"
                    className="p-1.5 rounded-lg text-[#472C70] hover:bg-[#F3EEF9] cursor-pointer"
                  >
                    <ZoomOut className="w-4 h-4" />
                  </button>
                  <span className="text-[11px] font-bold text-[#241C33] px-1.5 tabular-nums">
                    {Math.round(zoom * 100)}٪
                  </span>
                  <button
                    type="button"
                    onClick={handleZoomIn}
                    aria-label="بزرگ‌نمایی نمودار"
                    className="p-1.5 rounded-lg text-[#472C70] hover:bg-[#F3EEF9] cursor-pointer"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleResetView}
                    aria-label="بازنشانی نمای نمودار"
                    className="p-1.5 rounded-lg text-[#645B75] hover:bg-[#F3EEF9] hover:text-[#472C70] cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {techSubView === 'architecture' ? (
            <>
              {/* Legend */}
              <div className="flex flex-wrap items-center gap-4 text-[11px] font-bold px-1">
                <span className="inline-flex items-center gap-1.5 text-[#472C70]">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>پیاده‌سازی‌شده در کد</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#9C7840]">
                  <FlaskConical className="w-3.5 h-3.5" />
                  <span>داده نمایشی / محلی (LocalStorage)</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#2E3573]">
                  <KeyRound className="w-3.5 h-3.5" />
                  <span>کد آماده · نیازمند کلید سمت سرور</span>
                </span>
              </div>

              {/* Interactive Pan/Zoom Architecture SVG Canvas */}
              <div
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerLeave={handlePointerUp}
                className="rounded-3xl border border-[#D8CCEC] bg-[radial-gradient(#D8CCEC_1px,transparent_1px)] bg-[length:20px_20px] bg-[#FAF8FB] overflow-hidden cursor-grab active:cursor-grabbing select-none"
              >
                <div className="overflow-x-auto">
                  <div
                    dir="ltr"
                    style={{
                      transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
                      transformOrigin: 'center center',
                      transition: dragStartRef.current ? 'none' : 'transform 0.2s ease-out'
                    }}
                    className="min-w-[820px] p-2 sm:p-4"
                  >
                    <svg
                      viewBox="0 0 955 495"
                      className="w-full h-auto block"
                      role="img"
                      aria-label="نمودار معماری فنی واقعی زیبانو"
                    >
                      <defs>
                        <marker
                          id="archArrowDefault"
                          viewBox="0 0 10 10"
                          refX="8"
                          refY="5"
                          markerWidth="6"
                          markerHeight="6"
                          orient="auto-start-reverse"
                        >
                          <path d="M 0 1 L 10 5 L 0 9 z" fill="#8F85A3" />
                        </marker>
                        <marker
                          id="archArrowActive"
                          viewBox="0 0 10 10"
                          refX="8"
                          refY="5"
                          markerWidth="6.5"
                          markerHeight="6.5"
                          orient="auto-start-reverse"
                        >
                          <path d="M 0 1 L 10 5 L 0 9 z" fill="#472C70" />
                        </marker>
                      </defs>

                      {/* Layer grouping zones */}
                      <rect
                        x="20"
                        y="18"
                        width="915"
                        height="146"
                        rx="22"
                        fill="#FFFFFF"
                        fillOpacity="0.6"
                        stroke="#E2D8F2"
                        strokeDasharray="6 6"
                      />
                      <text
                        x="915"
                        y="35"
                        textAnchor="end"
                        fill="#645B75"
                        fontSize="10.5"
                        fontWeight="700"
                        fontFamily="Vazirmatn, sans-serif"
                      >
                        لایه مرورگر کاربر (Client-Side)
                      </text>

                      <rect
                        x="325"
                        y="204"
                        width="610"
                        height="146"
                        rx="22"
                        fill="#FFFFFF"
                        fillOpacity="0.6"
                        stroke="#C5B4E3"
                        strokeDasharray="6 6"
                      />
                      <text
                        x="915"
                        y="221"
                        textAnchor="end"
                        fill="#472C70"
                        fontSize="10.5"
                        fontWeight="700"
                        fontFamily="Vazirmatn, sans-serif"
                      >
                        لایه سرور و هوش مصنوعی (Server-Side)
                      </text>

                      {/* Connecting Edges */}
                      {ARCH_EDGES.map((edge) => {
                        const active = isEdgeHighlighted(edge);
                        return (
                          <g key={edge.id}>
                            <path
                              d={edge.path}
                              fill="none"
                              stroke={active ? '#472C70' : '#B6A8CE'}
                              strokeWidth={active ? 2.8 : 1.9}
                              strokeDasharray={edge.dashed ? '6 5' : undefined}
                              markerEnd={
                                active ? 'url(#archArrowActive)' : 'url(#archArrowDefault)'
                              }
                            />
                            <rect
                              x={edge.labelX - 46}
                              y={edge.labelY - 9}
                              width="92"
                              height="18"
                              rx="9"
                              fill={active ? '#472C70' : '#FFFFFF'}
                              stroke={active ? '#472C70' : '#EAE4F2'}
                              strokeWidth="1"
                            />
                            <text
                              x={edge.labelX}
                              y={edge.labelY + 3.5}
                              textAnchor="middle"
                              fill={active ? '#FFFFFF' : '#4E4660'}
                              fontSize="9.5"
                              fontWeight="700"
                              fontFamily="Vazirmatn, sans-serif"
                            >
                              {edge.label}
                            </text>
                          </g>
                        );
                      })}

                      {/* Interactive Architecture Nodes */}
                      {ARCH_NODES.map((node) => {
                        const isSelected = node.id === selectedNodeId;
                        return (
                          <g
                            key={node.id}
                            transform={`translate(${node.x}, ${node.y})`}
                            onClick={() => setSelectedNodeId(node.id)}
                            role="button"
                            tabIndex={0}
                            aria-label={`جزئیات بخش ${node.title}`}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                setSelectedNodeId(node.id);
                              }
                            }}
                            className="cursor-pointer"
                          >
                            <rect
                              width={node.w}
                              height={node.h}
                              rx="18"
                              fill={isSelected ? '#FFFFFF' : node.softBg}
                              stroke={isSelected ? '#472C70' : node.border}
                              strokeWidth={isSelected ? 2.8 : 1.5}
                            />
                            {isSelected && (
                              <rect
                                x="-4"
                                y="-4"
                                width={node.w + 8}
                                height={node.h + 8}
                                rx="21"
                                fill="none"
                                stroke="#C8A262"
                                strokeWidth="1.5"
                                strokeOpacity="0.85"
                              />
                            )}
                            <text
                              x={node.w - 16}
                              y="24"
                              textAnchor="end"
                              fill={node.accent}
                              fontSize="10"
                              fontWeight="700"
                              fontFamily="Vazirmatn, sans-serif"
                            >
                              {node.statusLabel}
                            </text>
                            <text
                              x={node.w - 16}
                              y="48"
                              textAnchor="end"
                              fill="#241C33"
                              fontSize="13"
                              fontWeight="800"
                              fontFamily="Vazirmatn, sans-serif"
                            >
                              {node.title}
                            </text>
                            <text
                              x={node.w - 16}
                              y={node.h - 14}
                              textAnchor="end"
                              fill="#645B75"
                              fontSize="10"
                              fontWeight="500"
                              fontFamily="Vazirmatn, sans-serif"
                            >
                              {node.shortRole}
                            </text>
                          </g>
                        );
                      })}
                    </svg>
                  </div>
                </div>
              </div>

              {/* Mobile quick node chips */}
              <div className="flex flex-wrap gap-2">
                {ARCH_NODES.map((node) => {
                  const active = node.id === selectedNodeId;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setSelectedNodeId(node.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#472C70] text-white border-[#472C70]'
                          : 'bg-white text-[#4E4660] border-[#EAE4F2] hover:bg-[#F3EEF9]'
                      }`}
                    >
                      {node.title}
                    </button>
                  );
                })}
              </div>

              {/* Synchronized Node Inspector */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeNode.id}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                  className="rounded-3xl border border-[#D8CCEC] bg-white p-5 sm:p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[#EAE4F2]">
                    <div className="flex items-center gap-3">
                      <span
                        className="w-11 h-11 rounded-2xl flex items-center justify-center text-white shrink-0"
                        style={{ backgroundColor: activeNode.accent }}
                      >
                        <ActiveNodeIcon className="w-5 h-5" />
                      </span>
                      <div>
                        <h4 className="text-base font-extrabold text-[#241C33]">
                          {activeNode.title}
                        </h4>
                        <div className="text-xs text-[#645B75] mt-0.5">
                          {activeNode.shortRole}
                        </div>
                      </div>
                    </div>

                    <span
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold"
                      style={{
                        color: activeNodeStatus.color,
                        backgroundColor: activeNodeStatus.bg
                      }}
                    >
                      <ActiveStatusIcon className="w-3.5 h-3.5" />
                      <span>{activeNode.statusLabel}</span>
                    </span>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                    <div className="lg:col-span-8 space-y-2">
                      <div className="text-xs font-bold text-[#472C70]">
                        وظیفه و شواهد واقعی در پروژه
                      </div>
                      <ul className="space-y-2">
                        {activeNode.details.map((line, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-xs sm:text-sm text-[#4E4660] leading-relaxed"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#5A3E8C] shrink-0 mt-0.5" />
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="lg:col-span-4 rounded-2xl bg-[#FAF8FB] border border-[#EAE4F2] p-4 space-y-2">
                      <div className="text-xs font-bold text-[#9C7840]">
                        فایل‌های مرجع در کد
                      </div>
                      <div className="space-y-1.5">
                        {activeNode.files.map((f) => (
                          <div
                            key={f}
                            dir="ltr"
                            className="text-left text-[11px] font-mono text-[#241C33] bg-white border border-[#EAE4F2] rounded-lg px-2.5 py-1.5 break-all"
                          >
                            {f}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </>
          ) : (
            /* Sequence Diagram Sub-View */
            <div className="space-y-4">
              <p className="text-xs text-[#645B75]">
                توالی گام‌به‌گام ارسال یک درخواست تولید تصویر در شبیه‌ساز هوشمند مو (بر اساس کدهای واقعی کلاینت و سرور):
              </p>

              <div className="space-y-2.5">
                {SEQUENCE_STEPS.map((step) => {
                  const isOpen = selectedStepNum === step.num;
                  return (
                    <button
                      key={step.num}
                      type="button"
                      onClick={() => setSelectedStepNum(step.num)}
                      className={`w-full text-right rounded-2xl border p-4 transition-all cursor-pointer ${
                        isOpen
                          ? 'bg-[#F3EEF9] border-[#472C70] shadow-sm'
                          : 'bg-white border-[#EAE4F2] hover:bg-[#FAF8FB]'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <span
                            className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-extrabold tabular-nums shrink-0 ${
                              isOpen
                                ? 'bg-[#472C70] text-[#E7D8B9]'
                                : 'bg-[#F3EEF9] text-[#472C70]'
                            }`}
                          >
                            {step.num}
                          </span>
                          <div className="space-y-0.5">
                            <div className="text-xs sm:text-sm font-extrabold text-[#241C33]">
                              {step.title}
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold text-[#645B75]">
                              <span>{step.actor}</span>
                              <ArrowLeft className="w-3 h-3 text-[#C8A262]" />
                              <span dir="ltr" className="font-mono text-[#472C70]">
                                {step.target}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={
                              shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }
                            }
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={
                              shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }
                            }
                            transition={{ duration: 0.18 }}
                            className="overflow-hidden"
                          >
                            <p className="mt-3 pt-3 border-t border-[#D8CCEC] text-xs sm:text-sm text-[#4E4660] leading-relaxed">
                              {step.detail}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: BUSINESS WORKFLOW & REVENUE MODEL */}
      {mainTab === 'business' && (
        <div className="space-y-7">
          {/* 8-Step Customer-Zibano-Salon Workflow */}
          <section className="space-y-4">
            <div className="space-y-1">
              <div className="text-xs font-bold text-[#9C7840] tabular-nums">
                جریان کسب‌وکار زیبانو · ۸ گام ارتباط مشتری و سالن
              </div>
              <h3 className="text-base sm:text-lg font-extrabold text-[#241C33]">
                گردش کار بازارگاه دوطرفه زیبانو
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {BUSINESS_WORKFLOW.map((step, idx) => (
                <motion.div
                  key={step.num}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, delay: idx * 0.03 }}
                  className="rounded-2xl border border-[#EAE4F2] bg-white p-4 space-y-2 relative flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="w-7 h-7 rounded-lg bg-[#472C70] text-[#E7D8B9] flex items-center justify-center text-xs font-extrabold tabular-nums">
                        {step.num}
                      </span>
                      <span className="text-[11px] font-bold text-[#9C7840]">
                        {step.actor}
                      </span>
                    </div>
                    <h4 className="text-xs sm:text-sm font-extrabold text-[#241C33] leading-snug">
                      {step.title}
                    </h4>
                    <p className="text-[11px] sm:text-xs text-[#4E4660] leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Pay-at-salon transparency banner */}
            <div className="rounded-2xl border border-[#E7D8B9] bg-[#F7F1E5] p-4 text-xs sm:text-sm text-[#6D4E1D] leading-relaxed flex items-start gap-2.5">
              <Info className="w-4 h-4 text-[#9C7840] shrink-0 mt-0.5" />
              <span>
                <strong>شفافیت پرداخت در نسخه فعلی:</strong> ثبت درخواست رزرو به معنی پرداخت آنلاین نیست و هزینه خدمات مستقیماً در سالن زیبایی پرداخت می‌شود.
              </span>
            </div>
          </section>

          {/* Visual 3-Tier Revenue Model */}
          <section className="space-y-4 pt-6 border-t border-[#EAE4F2]">
            <div className="space-y-1">
              <div className="text-xs font-bold text-[#9C7840]">
                مدل درآمدی و تمایز وضعیت‌ها
              </div>
              <h3 className="text-base sm:text-lg font-extrabold text-[#241C33]">
                مسیرهای درآمدی زیبانو (اولیه، قابل توسعه و آینده)
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
              {REVENUE_TIERS.map((tier) => {
                const Icon = tier.Icon;
                return (
                  <div
                    key={tier.id}
                    className="rounded-2xl border p-5 space-y-3 flex flex-col"
                    style={{
                      borderColor: tier.border,
                      backgroundColor: tier.softBg
                    }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0"
                        style={{ backgroundColor: tier.badgeColor }}
                      >
                        <Icon className="w-5 h-5" />
                      </span>
                      <span
                        className="text-[11px] font-extrabold"
                        style={{ color: tier.badgeColor }}
                      >
                        {tier.stage}
                      </span>
                    </div>
                    <h4 className="text-sm sm:text-base font-extrabold text-[#241C33]">
                      {tier.title}
                    </h4>
                    <p className="text-xs text-[#4E4660] leading-relaxed flex-1">
                      {tier.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* Presentation-Ready 1–2 Minute Script Card */}
      <section className="rounded-3xl bg-gradient-to-l from-[#472C70] via-[#5A3E8C] to-[#2E3573] text-white p-6 sm:p-7 space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold text-[#E7D8B9]">
          <Presentation className="w-4 h-4" />
          <span>توضیح کوتاه آماده ارائه دانشگاهی (۱ تا ۲ دقیقه)</span>
        </div>
        <p className="text-xs sm:text-sm text-[#F3EEF9] leading-relaxed">
          «زیبانو یک بازارگاه وب‌محور فارسی با React و TypeScript است که روی Netlify منتشر می‌شود. در لایه کلاینت، جست‌وجو، فیلتر، مقایسه سالن‌ها، نقشه واقعی OpenStreetMap با Leaflet، تقویم شمسی رزرو و پنل‌های مشتری و سالن قرار دارند و داده‌های آزمایشی آن‌ها در LocalStorage مرورگر نگهداری می‌شوند. در نسخه فعلی پرداخت خدمات در محل سالن انجام می‌شود؛ به همین دلیل اشتراک ماهانه سالن‌ها به‌عنوان مدل درآمدی اولیه انتخاب شده و تبلیغات ویژه و کمیسیون رزرو برای مراحل آینده در نظر گرفته شده‌اند. نقطه تمایز فنی زیبانو شبیه‌ساز هوشمند مدل مو است که درخواست‌ها را از طریق یک API امن سمت سرور (Express / Netlify Functions) به مدل FLUX.2 Klein 4B روی Cloudflare Workers AI هدایت می‌کند و سهمیه استفاده مشتری را فقط پس از تولید موفق تصویر کسر می‌کند.»
        </p>
      </section>
    </div>
  );
};
