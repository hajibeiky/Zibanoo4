import React, { useEffect, useMemo, useState } from 'react';
import { AdminDashboardData, AdminHairstyleModel, Salon } from '../../types';
import { resolveSalonImage, SALON_IMAGES } from '../../assets/imageRegistry';
import {
  compressImageFileToDataUrl,
  createHairstyleModel,
  deleteHairstyleModel,
  fetchAdminAuthStatus,
  fetchAdminDashboard,
  loginAdmin,
  logoutAdmin,
  saveProviderConfig,
  saveSalonModelAssignments,
  setupAdminPassword,
  testProviderConnection,
  updateHairstyleModel,
} from '../../services/simulatorApi';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Cpu,
  Database,
  Edit3,
  Eye,
  EyeOff,
  ImagePlus,
  KeyRound,
  Lock,
  LogOut,
  Plus,
  RefreshCw,
  Save,
  Scissors,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Store,
  Trash2,
  AlertCircle,
  X,
} from 'lucide-react';

interface SimulatorAdminViewProps {
  salons: Salon[];
  onBackHome: () => void;
}

type AdminTab = 'provider' | 'models' | 'salons';

const STUDIO_PORTRAIT_PRESETS: Array<{ label: string; path: string; gender: 'women' | 'men' }> = [
  { label: 'موی فر طبیعی با فرهای مشخص (کلاژ)', path: '/src/assets/images/collage_w_curly_natural.jpg', gender: 'women' },
  { label: 'موی فر بلند و پرحجم (کلاژ)', path: '/src/assets/images/collage_w_curly_long_voluminous.jpg', gender: 'women' },
  { label: 'موی فر درشت و باز (کلاژ)', path: '/src/assets/images/collage_w_curly_loose_waves.jpg', gender: 'women' },
  { label: 'موی فر ریز و فنری بانوان', path: '/src/assets/images/women_hair_curly_1797520298956.jpg', gender: 'women' },
  { label: 'موی صاف ابریشمی بلند (کلاژ)', path: '/src/assets/images/collage_w_straight_long.jpg', gender: 'women' },
  { label: 'مدل باب کلاسیک (کلاژ)', path: '/src/assets/images/collage_w_bob.jpg', gender: 'women' },
  { label: 'مدل لایه‌ای بلند (کلاژ)', path: '/src/assets/images/collage_w_layered_long.jpg', gender: 'women' },
  { label: 'مدل چتری پرده‌ای (کلاژ)', path: '/src/assets/images/collage_w_curtain_bangs.jpg', gender: 'women' },
  { label: 'پیکسی کوتاه بانوان', path: '/src/assets/images/women_hair_pixie_short_1797520299030.jpg', gender: 'women' },
  { label: 'موج‌دار ادیتوریال بانوان', path: '/src/assets/images/women_hair_color_editorial_1795779431251.jpg', gender: 'women' },
  { label: 'کلاسیک و فرق بغل آقایان', path: '/src/assets/images/men_hair_classic_sidepart_1797520301257.jpg', gender: 'men' },
  { label: 'کراپ فرانسوی آقایان', path: '/src/assets/images/men_hair_french_crop_1797520300021.jpg', gender: 'men' },
  { label: 'کویف و رو به عقب آقایان', path: '/src/assets/images/men_hair_slickback_quiff_1797520300856.jpg', gender: 'men' },
  { label: 'فید سایه‌روشن آقایان', path: '/src/assets/images/men_barber_fade_cut_1795779432376.jpg', gender: 'men' },
  { label: 'تکسچر مدرن آقایان', path: '/src/assets/images/men_hair_color_style_1796193336353.jpg', gender: 'men' },
  { label: 'استایل کلاسیک سالن آقایان', path: '/src/assets/images/men_grooming_services_1793464703155.jpg', gender: 'men' },
];

function getDefaultIdsForSalon(models: AdminHairstyleModel[], salon: Salon): string[] {
  if (salon.gender === 'both') return models.map((m) => m.id);
  return models.filter((m) => m.gender === salon.gender).map((m) => m.id);
}

export const SimulatorAdminView: React.FC<SimulatorAdminViewProps> = ({
  salons,
  onBackHome,
}) => {
  // Auth state
  const [authLoading, setAuthLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [needsSetup, setNeedsSetup] = useState(false);
  const [authSource, setAuthSource] = useState<'env' | 'saved-hash' | 'unset'>('unset');
  const [passwordInput, setPasswordInput] = useState('');
  const [confirmPasswordInput, setConfirmPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authSubmitting, setAuthSubmitting] = useState(false);

  // Dashboard data state
  const [dashboard, setDashboard] = useState<AdminDashboardData | null>(null);
  const [loadingDashboard, setLoadingDashboard] = useState(false);
  const [activeTab, setActiveTab] = useState<AdminTab>('provider');
  const [notice, setNotice] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Provider config state
  const [accountIdInput, setAccountIdInput] = useState('');
  const [apiTokenInput, setApiTokenInput] = useState('');
  const [showApiTokenInput, setShowApiTokenInput] = useState(false);
  const [savingConfig, setSavingConfig] = useState(false);
  const [testingConnection, setTestingConnection] = useState(false);
  const [connectionResult, setConnectionResult] = useState<{ ok: boolean; message: string } | null>(null);

  // Models tab state
  const [genderFilter, setGenderFilter] = useState<'all' | 'women' | 'men'>('all');
  const [modelSearch, setModelSearch] = useState('');
  const [editingModel, setEditingModel] = useState<AdminHairstyleModel | null>(null);
  const [isCreatingModel, setIsCreatingModel] = useState(false);
  const [modelForm, setModelForm] = useState<{
    name: string;
    gender: 'women' | 'men';
    description: string;
    prompt: string;
    front: string;
    threeQuarter: string;
    side: string;
    active: boolean;
    tagsText: string;
  }>({
    name: '',
    gender: 'women',
    description: '',
    prompt: '',
    front: STUDIO_PORTRAIT_PRESETS[0].path,
    threeQuarter: '',
    side: '',
    active: true,
    tagsText: '',
  });
  const [savingModel, setSavingModel] = useState(false);

  // Salon assignments tab state
  const [selectedSalonId, setSelectedSalonId] = useState<string>(salons[0]?.id || '');
  const [salonSelectedModelIds, setSalonSelectedModelIds] = useState<string[]>([]);
  const [savingSalonMap, setSavingSalonMap] = useState(false);

  const loadDashboardData = async () => {
    setLoadingDashboard(true);
    try {
      const data = await fetchAdminDashboard();
      setDashboard(data);
      const cf = data.providers.find((p) => p.id === data.activeProvider);
      if (cf?.lastTestMessage && typeof cf.lastTestOk === 'boolean') {
        setConnectionResult({ ok: cf.lastTestOk, message: cf.lastTestMessage });
      }
    } catch (err) {
      setNotice({
        type: 'error',
        text: err instanceof Error ? err.message : 'خطا در دریافت اطلاعات پنل مدیریت.',
      });
      setAuthenticated(false);
    } finally {
      setLoadingDashboard(false);
    }
  };

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const status = await fetchAdminAuthStatus();
        if (!mounted) return;
        setNeedsSetup(status.needsSetup);
        setAuthSource(status.authSource);
        setAuthenticated(status.authenticated);
        if (status.authenticated) {
          await loadDashboardData();
        }
      } catch {
        if (mounted) {
          setAuthError('ارتباط با سرور احراز هویت برقرار نشد.');
        }
      } finally {
        if (mounted) setAuthLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  // Keep selected salon assignment list synced when salon or dashboard changes
  const selectedSalon = useMemo(
    () => salons.find((s) => s.id === selectedSalonId) || salons[0] || null,
    [salons, selectedSalonId]
  );

  useEffect(() => {
    if (!dashboard || !selectedSalon) return;
    const mapped = dashboard.salonModelMap[selectedSalon.id];
    if (Array.isArray(mapped)) {
      setSalonSelectedModelIds(mapped);
    } else {
      setSalonSelectedModelIds(getDefaultIdsForSalon(dashboard.models, selectedSalon));
    }
  }, [dashboard, selectedSalon]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthSubmitting(true);
    try {
      if (needsSetup) {
        if (passwordInput.length < 8) {
          throw new Error('رمز عبور اولیه مدیر باید حداقل ۸ کاراکتر باشد.');
        }
        if (passwordInput !== confirmPasswordInput) {
          throw new Error('رمز عبور و تکرار آن یکسان نیستند.');
        }
        await setupAdminPassword(passwordInput);
        setNeedsSetup(false);
      } else {
        await loginAdmin(passwordInput);
      }
      setPasswordInput('');
      setConfirmPasswordInput('');
      setAuthenticated(true);
      await loadDashboardData();
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'ورود ناموفق بود.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleLogout = async () => {
    await logoutAdmin();
    setAuthenticated(false);
    setDashboard(null);
    setAccountIdInput('');
    setApiTokenInput('');
    setNotice(null);
  };

  const handleSaveProvider = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotice(null);
    setSavingConfig(true);
    try {
      await saveProviderConfig({
        activeProvider: dashboard?.activeProvider || 'cloudflare-flux-2-klein-4b',
        accountId: accountIdInput.trim() || undefined,
        apiToken: apiTokenInput.trim() || undefined,
      });
      setAccountIdInput('');
      setApiTokenInput('');
      await loadDashboardData();
      setNotice({
        type: 'success',
        text: 'تنظیمات ارائه‌دهنده و کلیدهای API به‌صورت رمزنگاری‌شده در سرور ذخیره شدند.',
      });
    } catch (err) {
      setNotice({
        type: 'error',
        text: err instanceof Error ? err.message : 'ذخیره تنظیمات ناموفق بود.',
      });
    } finally {
      setSavingConfig(false);
    }
  };

  const handleClearCredentials = async () => {
    setNotice(null);
    setSavingConfig(true);
    try {
      await saveProviderConfig({ clearStoredKeys: true });
      setConnectionResult(null);
      await loadDashboardData();
      setNotice({
        type: 'success',
        text: 'کلیدهای ذخیره‌شده در سرور با موفقیت حذف شدند.',
      });
    } catch (err) {
      setNotice({
        type: 'error',
        text: err instanceof Error ? err.message : 'حذف کلیدها ناموفق بود.',
      });
    } finally {
      setSavingConfig(false);
    }
  };

  const handleTestConnection = async () => {
    setNotice(null);
    setTestingConnection(true);
    try {
      const res = await testProviderConnection({
        accountId: accountIdInput.trim() || undefined,
        apiToken: apiTokenInput.trim() || undefined,
      });
      setConnectionResult(res);
      await loadDashboardData();
    } catch (err) {
      setConnectionResult({
        ok: false,
        message: err instanceof Error ? err.message : 'تست اتصال ناموفق بود.',
      });
    } finally {
      setTestingConnection(false);
    }
  };

  const filteredModels = useMemo(() => {
    if (!dashboard) return [];
    const q = modelSearch.trim().toLowerCase();
    return dashboard.models.filter((m) => {
      if (genderFilter !== 'all' && m.gender !== genderFilter) return false;
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.description.toLowerCase().includes(q) ||
        m.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [dashboard, genderFilter, modelSearch]);

  const openCreateModal = () => {
    const defaultGender = genderFilter === 'men' ? 'men' : 'women';
    const defaultFront =
      STUDIO_PORTRAIT_PRESETS.find((p) => p.gender === defaultGender)?.path ||
      SALON_IMAGES.womenBeautyServices;
    setEditingModel(null);
    setIsCreatingModel(true);
    setModelForm({
      name: '',
      gender: defaultGender,
      description: '',
      prompt: '',
      front: defaultFront,
      threeQuarter: '',
      side: '',
      active: true,
      tagsText: '',
    });
  };

  const openEditModal = (model: AdminHairstyleModel) => {
    setIsCreatingModel(false);
    setEditingModel(model);
    setModelForm({
      name: model.name,
      gender: model.gender,
      description: model.description,
      prompt: model.prompt,
      front: model.sampleImages.front || '',
      threeQuarter: model.sampleImages.threeQuarter || '',
      side: model.sampleImages.side || '',
      active: model.active,
      tagsText: model.tags.join('، '),
    });
  };

  const handleSampleFileUpload = async (
    field: 'front' | 'threeQuarter' | 'side',
    file: File | undefined
  ) => {
    if (!file) return;
    try {
      const dataUrl = await compressImageFileToDataUrl(file, 512, 0.88);
      setModelForm((prev) => ({ ...prev, [field]: dataUrl }));
    } catch (err) {
      setNotice({
        type: 'error',
        text: err instanceof Error ? err.message : 'خطا در آماده‌سازی تصویر نمونه.',
      });
    }
  };

  const handleSaveModelForm = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotice(null);
    setSavingModel(true);
    try {
      const tags = modelForm.tagsText
        .split(/[،,]/)
        .map((t) => t.trim())
        .filter(Boolean);

      const payload = {
        name: modelForm.name.trim(),
        gender: modelForm.gender,
        description: modelForm.description.trim(),
        prompt: modelForm.prompt.trim(),
        sampleImages: {
          front: modelForm.front.trim(),
          threeQuarter: modelForm.threeQuarter.trim() || undefined,
          side: modelForm.side.trim() || undefined,
        },
        active: modelForm.active,
        tags,
      };

      if (isCreatingModel) {
        await createHairstyleModel(payload);
        setNotice({ type: 'success', text: 'مدل موی جدید با موفقیت ایجاد و ذخیره شد.' });
      } else if (editingModel) {
        await updateHairstyleModel(editingModel.id, payload);
        setNotice({ type: 'success', text: `مدل «${payload.name}» با موفقیت به‌روزرسانی شد.` });
      }

      setIsCreatingModel(false);
      setEditingModel(null);
      await loadDashboardData();
    } catch (err) {
      setNotice({
        type: 'error',
        text: err instanceof Error ? err.message : 'ذخیره مدل مو ناموفق بود.',
      });
    } finally {
      setSavingModel(false);
    }
  };

  const handleToggleModelActive = async (model: AdminHairstyleModel) => {
    setNotice(null);
    try {
      await updateHairstyleModel(model.id, { active: !model.active });
      await loadDashboardData();
    } catch (err) {
      setNotice({
        type: 'error',
        text: err instanceof Error ? err.message : 'تغییر وضعیت مدل ناموفق بود.',
      });
    }
  };

  const handleDeleteModel = async (model: AdminHairstyleModel) => {
    setNotice(null);
    try {
      await deleteHairstyleModel(model.id);
      await loadDashboardData();
      setNotice({ type: 'success', text: `مدل «${model.name}» حذف شد.` });
    } catch (err) {
      setNotice({
        type: 'error',
        text: err instanceof Error ? err.message : 'حذف مدل ناموفق بود.',
      });
    }
  };

  const handleToggleSalonModel = (modelId: string) => {
    setSalonSelectedModelIds((prev) =>
      prev.includes(modelId) ? prev.filter((id) => id !== modelId) : [...prev, modelId]
    );
  };

  const handleSaveSalonAssignments = async () => {
    if (!selectedSalon) return;
    setNotice(null);
    setSavingSalonMap(true);
    try {
      await saveSalonModelAssignments(selectedSalon.id, salonSelectedModelIds);
      await loadDashboardData();
      setNotice({
        type: 'success',
        text: `مدل‌های شبیه‌ساز سالن «${selectedSalon.name}» با موفقیت ذخیره شدند.`,
      });
    } catch (err) {
      setNotice({
        type: 'error',
        text: err instanceof Error ? err.message : 'ذخیره ارتباط مدل‌های سالن ناموفق بود.',
      });
    } finally {
      setSavingSalonMap(false);
    }
  };

  const activeProviderInfo = dashboard?.providers.find(
    (p) => p.id === dashboard.activeProvider
  );

  // ---------------- Loading / Login Gate ----------------
  if (authLoading) {
    return (
      <div className="min-h-[75vh] bg-[#FAF8FB] flex items-center justify-center p-6">
        <div className="flex items-center gap-3 text-sm font-bold text-[#472C70]">
          <RefreshCw className="w-5 h-5 animate-spin text-[#5A3E8C]" />
          <span>در حال بررسی وضعیت احراز هویت پنل مدیریت...</span>
        </div>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-[82vh] bg-[#FAF8FB] py-12 px-4 sm:px-6 flex items-center justify-center">
        <div className="w-full max-w-md bg-white rounded-3xl border border-[#EAE4F2] shadow-sm p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between">
            <div className="w-11 h-11 rounded-2xl bg-[#F3EEF9] border border-[#D8CCEC] text-[#472C70] flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <button
              type="button"
              onClick={onBackHome}
              className="text-xs font-bold text-[#564D68] hover:text-[#472C70] flex items-center gap-1 cursor-pointer whitespace-nowrap"
            >
              <span>بازگشت به صفحه اصلی</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-1.5 text-right">
            <h1 className="text-xl font-black text-[#241C33]">
              {needsSetup ? 'تنظیم رمز عبور اولیه مدیر شبیه‌ساز' : 'مدیریت شبیه‌ساز زیبایی'}
            </h1>
            <p className="text-xs text-[#645B75] leading-relaxed">
              {needsSetup
                ? 'برای محافظت از کلیدهای API، مدل‌های مو و پرامپت‌های سرور، یک رمز عبور قوی (حداقل ۸ کاراکتر) تعیین کنید.'
                : 'دسترسی به تنظیمات هوش مصنوعی، کلید کلادفلر و مدیریت مدل‌های مو با احراز هویت سمت سرور محافظت می‌شود.'}
            </p>
          </div>

          {authError && (
            <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{authError}</span>
            </div>
          )}

          <form onSubmit={handleAuthSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-[#4E4660]">
                {needsSetup ? 'رمز عبور جدید مدیر' : 'رمز عبور مدیر'}
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="حداقل ۸ کاراکتر"
                  autoComplete={needsSetup ? 'new-password' : 'current-password'}
                  className="w-full px-3.5 py-2.5 pl-10 rounded-xl border border-[#D8CCEC] bg-[#FAF8FB] focus:bg-white focus:outline-none focus:border-[#472C70] text-sm text-[#241C33] dir-ltr text-left"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#645B75] hover:text-[#241C33] cursor-pointer"
                  aria-label="نمایش یا مخفی کردن رمز عبور"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {needsSetup && (
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-[#4E4660]">
                  تکرار رمز عبور جدید
                </label>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={confirmPasswordInput}
                  onChange={(e) => setConfirmPasswordInput(e.target.value)}
                  placeholder="تکرار رمز عبور"
                  autoComplete="new-password"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CCEC] bg-[#FAF8FB] focus:bg-white focus:outline-none focus:border-[#472C70] text-sm text-[#241C33] dir-ltr text-left"
                  required
                />
              </div>
            )}

            <button
              type="submit"
              disabled={authSubmitting}
              className="w-full py-2.5 px-4 rounded-xl bg-[#472C70] hover:bg-[#5A3E8C] disabled:opacity-60 text-white text-sm font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4 text-[#E7D8B9]" />
              <span>
                {authSubmitting
                  ? 'در حال بررسی...'
                  : needsSetup
                    ? 'ثبت رمز عبور و ورود به پنل'
                    : 'ورود به پنل مدیریت'}
              </span>
            </button>
          </form>

          <div className="pt-3 border-t border-[#F2EEF8] text-[11px] text-[#645B75] leading-relaxed">
            منبع احراز هویت فعلی:{' '}
            <strong className="text-[#241C33]">
              {authSource === 'env'
                ? 'متغیر محیطی سرور (ADMIN_PASSWORD)'
                : authSource === 'saved-hash'
                  ? 'هش رمز عبور ذخیره‌شده روی سرور'
                  : 'آماده راه‌اندازی اولیه'}
            </strong>
          </div>
        </div>
      </div>
    );
  }

  // ---------------- Authenticated Admin Dashboard ----------------
  return (
    <div className="min-h-screen bg-[#FAF8FB] pb-20">
      {/* Admin Top Header */}
      <div className="bg-white border-b border-[#EAE4F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#F3EEF9] border border-[#D8CCEC] text-[#472C70] flex items-center justify-center shrink-0">
              <SlidersHorizontal className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-black text-[#241C33]">
                مدیریت شبیه‌ساز زیبایی
              </h1>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#645B75]">
                <span>پیکربندی مدل هوش مصنوعی، کلید امن کلادفلر و کاتالوگ مدل‌های مو</span>
                {dashboard && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      ذخیره‌سازی:{' '}
                      {dashboard.persistence.driver === 'upstash-kv'
                        ? 'پایگاه داده ابری Upstash'
                        : dashboard.persistence.driver === 'persistent-disk'
                          ? 'ذخیره دائمی سرور'
                          : 'حافظه موقت Serverless'}
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onBackHome}
              className="px-3.5 py-2 rounded-xl border border-[#EAE4F2] bg-white hover:bg-[#FAF8FB] text-xs font-bold text-[#4E4660] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              بازگشت به سایت
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="px-3.5 py-2 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-xs font-bold text-rose-700 flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>خروج مدیر</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {notice && (
          <div
            className={`mb-6 p-3.5 rounded-2xl border text-xs flex items-center justify-between gap-3 ${
              notice.type === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-rose-50 border-rose-200 text-rose-900'
            }`}
          >
            <div className="flex items-center gap-2 font-medium">
              {notice.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-700" />
              ) : (
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-700" />
              )}
              <span>{notice.text}</span>
            </div>
            <button
              type="button"
              onClick={() => setNotice(null)}
              className="p-1 rounded-lg hover:bg-black/5 cursor-pointer"
              aria-label="بستن اعلان"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Sidebar Navigation (240px+ on Desktop) */}
          <aside className="lg:col-span-3 bg-white rounded-2xl border border-[#EAE4F2] p-2.5 space-y-1">
            <button
              type="button"
              onClick={() => setActiveTab('provider')}
              className={`w-full text-right px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2.5 transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'provider'
                  ? 'bg-[#F3EEF9] text-[#472C70]'
                  : 'text-[#4E4660] hover:bg-[#FAF8FB]'
              }`}
            >
              <Cpu className="w-4 h-4 shrink-0" />
              <span>مدل هوش مصنوعی و کلید API</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('models')}
              className={`w-full text-right px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center justify-between transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'models'
                  ? 'bg-[#F3EEF9] text-[#472C70]'
                  : 'text-[#4E4660] hover:bg-[#FAF8FB]'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Scissors className="w-4 h-4 shrink-0" />
                <span>مدل‌های مو و پرامپت‌ها</span>
              </span>
              {dashboard && (
                <span className="text-[11px] font-bold text-[#645B75] tabular-nums">
                  {dashboard.models.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('salons')}
              className={`w-full text-right px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center justify-between transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'salons'
                  ? 'bg-[#F3EEF9] text-[#472C70]'
                  : 'text-[#4E4660] hover:bg-[#FAF8FB]'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Store className="w-4 h-4 shrink-0" />
                <span>تخصیص مدل به آرایشگاه‌ها</span>
              </span>
              <span className="text-[11px] font-bold text-[#645B75] tabular-nums">
                {salons.length}
              </span>
            </button>

            {dashboard && (
              <div className="pt-3 mt-3 border-t border-[#F2EEF8] px-2.5 pb-1.5 space-y-1.5 text-[11px] text-[#645B75]">
                <div className="flex items-center justify-between">
                  <span>وضعیت اتصال کلادفلر:</span>
                  <span
                    className={`font-bold ${
                      activeProviderInfo?.configured ? 'text-emerald-700' : 'text-amber-700'
                    }`}
                  >
                    {activeProviderInfo?.configured ? 'پیکربندی‌شده' : 'نیازمند کلید'}
                  </span>
                </div>
                <div className="flex items-center justify-between tabular-nums">
                  <span>مدل‌های فعال:</span>
                  <strong className="text-[#241C33]">
                    {dashboard.models.filter((m) => m.active).length} از {dashboard.models.length}
                  </strong>
                </div>
              </div>
            )}
          </aside>

          {/* Main Content Area */}
          <main className="lg:col-span-9 space-y-6">
            {loadingDashboard && !dashboard ? (
              <div className="bg-white rounded-2xl border border-[#EAE4F2] p-10 text-center text-xs text-[#645B75]">
                در حال بارگذاری تنظیمات از سرور...
              </div>
            ) : (
              <>
                {/* TAB 1: AI Provider & API Key Configuration */}
                {activeTab === 'provider' && dashboard && (
                  <div className="bg-white rounded-2xl border border-[#EAE4F2] p-6 space-y-6">
                    <div className="border-b border-[#F2EEF8] pb-4 space-y-1">
                      <h2 className="text-base font-black text-[#241C33]">
                        انتخاب مدل هوش مصنوعی و پیکربندی امن کلید API
                      </h2>
                      <p className="text-xs text-[#645B75]">
                        کلیدها پس از ثبت، در سرور با الگوریتم AES-256-GCM رمزنگاری می‌شوند و هرگز به مرورگر یا کد فرانت‌اند منتقل نمی‌شوند.
                      </p>
                    </div>

                    {/* Provider Selector */}
                    <div className="space-y-3">
                      <span className="text-xs font-bold text-[#4E4660] block">
                        ارائه‌دهنده و مدل فعال ویرایش تصویر
                      </span>
                      <div className="grid grid-cols-1 gap-3">
                        {dashboard.providers.map((provider) => {
                          const isSelected = dashboard.activeProvider === provider.id;
                          return (
                            <div
                              key={provider.id}
                              className={`p-4 rounded-2xl border transition-colors ${
                                isSelected
                                  ? 'border-[#472C70] bg-[#FAF8FB]'
                                  : 'border-[#EAE4F2] bg-white'
                              }`}
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="space-y-1">
                                  <div className="font-bold text-sm text-[#241C33]">
                                    {provider.name}
                                  </div>
                                  <div className="text-[11px] font-mono text-[#5A3E8C] dir-ltr text-right">
                                    {provider.modelSlug}
                                  </div>
                                </div>
                                <div className="text-xs text-[#645B75]">
                                  <span>پشتیبانی مرجع تصویری: </span>
                                  <strong className="text-[#241C33]">
                                    {provider.supportsReferenceImage ? 'فعال' : 'غیرفعال'}
                                  </strong>
                                </div>
                              </div>
                              <p className="text-xs text-[#645B75] mt-2 leading-relaxed">
                                {provider.description}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Current Masked Credentials Summary */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-2xl bg-[#FAF8FB] border border-[#EAE4F2] text-xs">
                      <div className="space-y-1">
                        <span className="text-[#645B75] block">وضعیت کلیدها</span>
                        <strong
                          className={
                            activeProviderInfo?.configured ? 'text-emerald-700' : 'text-amber-700'
                          }
                        >
                          {activeProviderInfo?.configured
                            ? activeProviderInfo.source === 'admin-panel'
                              ? 'ذخیره‌شده در سرور (پنل مدیریت)'
                              : 'خوانده‌شده از متغیر محیطی سرور'
                            : 'تنظیم‌نشده'}
                        </strong>
                      </div>
                      <div className="space-y-1">
                        <span className="text-[#645B75] block">Account ID فعلی</span>
                        <strong className="font-mono text-[#241C33] tabular-nums dir-ltr inline-block">
                          {activeProviderInfo?.maskedAccountId || '—'}
                        </strong>
                      </div>
                      <div className="space-y-1">
                        <span className="text-[#645B75] block">API Token فعلی</span>
                        <strong className="font-mono text-[#241C33] tabular-nums dir-ltr inline-block">
                          {activeProviderInfo?.maskedApiKey || '—'}
                        </strong>
                      </div>
                    </div>

                    {/* Form to Update Keys */}
                    <form onSubmit={handleSaveProvider} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-[#4E4660]">
                            Cloudflare Account ID
                          </label>
                          <input
                            type="text"
                            value={accountIdInput}
                            onChange={(e) => setAccountIdInput(e.target.value)}
                            placeholder={
                              activeProviderInfo?.maskedAccountId
                                ? `در حال حاضر ثبت شده (${activeProviderInfo.maskedAccountId})`
                                : 'مثلاً 32 کاراکتر شناسه حساب کلادفلر'
                            }
                            className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CCEC] bg-white focus:outline-none focus:border-[#472C70] text-xs font-mono dir-ltr text-left"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-[#4E4660]">
                            Cloudflare Workers AI API Token
                          </label>
                          <div className="relative">
                            <input
                              type={showApiTokenInput ? 'text' : 'password'}
                              value={apiTokenInput}
                              onChange={(e) => setApiTokenInput(e.target.value)}
                              placeholder={
                                activeProviderInfo?.maskedApiKey
                                  ? `برای تغییر، توکن جدید وارد کنید (${activeProviderInfo.maskedApiKey})`
                                  : 'توکن دارای دسترسی Workers AI'
                              }
                              className="w-full px-3.5 py-2.5 pl-10 rounded-xl border border-[#D8CCEC] bg-white focus:outline-none focus:border-[#472C70] text-xs font-mono dir-ltr text-left"
                            />
                            <button
                              type="button"
                              onClick={() => setShowApiTokenInput((v) => !v)}
                              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#645B75] hover:text-[#241C33] cursor-pointer"
                              aria-label="نمایش یا مخفی کردن توکن"
                            >
                              {showApiTokenInput ? (
                                <EyeOff className="w-4 h-4" />
                              ) : (
                                <Eye className="w-4 h-4" />
                              )}
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <button
                          type="submit"
                          disabled={savingConfig || (!accountIdInput.trim() && !apiTokenInput.trim())}
                          className="px-4 py-2.5 rounded-xl bg-[#472C70] hover:bg-[#5A3E8C] disabled:opacity-50 text-white text-xs font-bold flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
                        >
                          <KeyRound className="w-4 h-4 text-[#E7D8B9]" />
                          <span>{savingConfig ? 'در حال ذخیره...' : 'ذخیره امن کلیدها در سرور'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={handleTestConnection}
                          disabled={testingConnection}
                          className="px-4 py-2.5 rounded-xl border border-[#D8CCEC] bg-[#F3EEF9] hover:bg-[#EAE1F5] text-[#472C70] text-xs font-bold flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
                        >
                          <RefreshCw
                            className={`w-4 h-4 ${testingConnection ? 'animate-spin' : ''}`}
                          />
                          <span>
                            {testingConnection ? 'در حال بررسی اتصال...' : 'تست اتصال به کلادفلر'}
                          </span>
                        </button>

                        {activeProviderInfo?.source === 'admin-panel' && (
                          <button
                            type="button"
                            onClick={handleClearCredentials}
                            disabled={savingConfig}
                            className="px-3.5 py-2.5 rounded-xl border border-rose-200 text-rose-700 hover:bg-rose-50 text-xs font-bold cursor-pointer whitespace-nowrap shrink-0"
                          >
                            حذف کلیدهای ذخیره‌شده
                          </button>
                        )}
                      </div>
                    </form>

                    {connectionResult && (
                      <div
                        className={`p-3.5 rounded-2xl border text-xs flex items-start gap-2.5 ${
                          connectionResult.ok
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                            : 'bg-rose-50 border-rose-200 text-rose-900'
                        }`}
                      >
                        {connectionResult.ok ? (
                          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-700" />
                        ) : (
                          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-700" />
                        )}
                        <div className="space-y-0.5">
                          <div className="font-bold">
                            {connectionResult.ok ? 'اتصال برقرار است' : 'خطا در اتصال کلادفلر'}
                          </div>
                          <p>{connectionResult.message}</p>
                        </div>
                      </div>
                    )}

                    {!dashboard.persistence.isDurable && (
                      <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-2">
                        <Database className="w-4 h-4 shrink-0 mt-0.5" />
                        <p className="leading-relaxed">
                          سرور در حالت Serverless موقت اجرا شده است؛ برای ماندگاری دائمی تغییرات پنل مدیریت روی Netlify، متغیرهای <code>UPSTASH_REDIS_REST_URL</code> و <code>UPSTASH_REDIS_REST_TOKEN</code> (یا کلیدهای کلادفلر در Environment Variables) را تنظیم کنید.
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {/* TAB 2: Hairstyle Models & Dedicated Prompts */}
                {activeTab === 'models' && dashboard && (
                  <div className="bg-white rounded-2xl border border-[#EAE4F2] p-6 space-y-6">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F2EEF8] pb-4">
                      <div>
                        <h2 className="text-base font-black text-[#241C33]">
                          مدیریت مدل‌های موی زنانه و مردانه و Prompt اختصاصی
                        </h2>
                        <p className="text-xs text-[#645B75]">
                          هر مدل مو با کلید یکتا، تصاویر نمونه چندزاویه‌ای و دستورالعمل اختصاصی صرفاً برای تغییر مدل مو ذخیره می‌شود.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={openCreateModal}
                        className="px-4 py-2.5 rounded-xl bg-[#472C70] hover:bg-[#5A3E8C] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <Plus className="w-4 h-4 text-[#E7D8B9]" />
                        <span>افزودن مدل موی جدید</span>
                      </button>
                    </div>

                    {/* Filters */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-1 p-1 bg-[#FAF8FB] border border-[#EAE4F2] rounded-xl">
                        {(
                          [
                            { id: 'all', label: 'همه مدل‌ها' },
                            { id: 'women', label: 'مدل‌های بانوان' },
                            { id: 'men', label: 'مدل‌های آقایان' },
                          ] as const
                        ).map((tab) => (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => setGenderFilter(tab.id)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                              genderFilter === tab.id
                                ? 'bg-white text-[#472C70] shadow-xs'
                                : 'text-[#645B75] hover:text-[#241C33]'
                            }`}
                          >
                            {tab.label}
                          </button>
                        ))}
                      </div>

                      <div className="relative flex-1 min-w-[220px] max-w-xs">
                        <Search className="w-4 h-4 text-[#8E84A1] absolute right-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={modelSearch}
                          onChange={(e) => setModelSearch(e.target.value)}
                          placeholder="جست‌وجو در نام یا تگ مدل..."
                          className="w-full pr-9 pl-3 py-2 rounded-xl border border-[#EAE4F2] bg-[#FAF8FB] focus:bg-white focus:outline-none focus:border-[#472C70] text-xs"
                        />
                      </div>
                    </div>

                    {/* Models List */}
                    <div className="divide-y divide-[#F2EEF8] border border-[#EAE4F2] rounded-2xl overflow-hidden">
                      {filteredModels.length === 0 ? (
                        <div className="p-8 text-center text-xs text-[#645B75]">
                          مدل مویی مطابق فیلتر فعلی یافت نشد.
                        </div>
                      ) : (
                        filteredModels.map((model) => (
                          <div
                            key={model.id}
                            className="p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#FAF8FB] transition-colors"
                          >
                            <div className="flex items-start gap-3.5">
                              <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#F3EEF9] border border-[#EAE4F2] shrink-0">
                                <img
                                  src={resolveSalonImage(model.sampleImages.front, model.gender)}
                                  alt={model.name}
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover"
                                />
                              </div>

                              <div className="space-y-1">
                                <div className="flex flex-wrap items-center gap-2 text-xs">
                                  <strong className="text-sm text-[#241C33]">{model.name}</strong>
                                  <span className="text-[#8E84A1]">·</span>
                                  <span
                                    className={`font-bold ${
                                      model.gender === 'women' ? 'text-[#8C4D65]' : 'text-[#2E3573]'
                                    }`}
                                  >
                                    {model.gender === 'women' ? 'بانوان' : 'آقایان'}
                                  </span>
                                  <span className="text-[#8E84A1]">·</span>
                                  <span
                                    className={`font-semibold ${
                                      model.active ? 'text-emerald-700' : 'text-[#8E84A1]'
                                    }`}
                                  >
                                    {model.active ? 'فعال' : 'غیرفعال'}
                                  </span>
                                </div>
                                <p className="text-xs text-[#645B75] line-clamp-1">
                                  {model.description}
                                </p>
                                <div className="text-[11px] font-mono text-[#564D68] line-clamp-1 dir-ltr text-right opacity-85">
                                  Prompt: {model.prompt}
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                              <button
                                type="button"
                                onClick={() => handleToggleModelActive(model)}
                                className={`px-3 py-1.5 rounded-lg border text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                                  model.active
                                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                                    : 'border-[#EAE4F2] bg-white text-[#645B75] hover:bg-[#FAF8FB]'
                                }`}
                              >
                                {model.active ? 'فعال است' : 'فعال‌سازی'}
                              </button>

                              <button
                                type="button"
                                onClick={() => openEditModal(model)}
                                className="p-2 rounded-lg border border-[#EAE4F2] bg-white hover:bg-[#F3EEF9] text-[#472C70] cursor-pointer"
                                aria-label="ویرایش مدل"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>

                              <button
                                type="button"
                                onClick={() => handleDeleteModel(model)}
                                className="p-2 rounded-lg border border-rose-200 bg-white hover:bg-rose-50 text-rose-700 cursor-pointer"
                                aria-label="حذف مدل"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}

                {/* TAB 3: Salon <-> Hairstyle Model Assignments */}
                {activeTab === 'salons' && dashboard && (
                  <div className="bg-white rounded-2xl border border-[#EAE4F2] p-6 space-y-6">
                    <div className="border-b border-[#F2EEF8] pb-4 space-y-1">
                      <h2 className="text-base font-black text-[#241C33]">
                        ارتباط مدل‌های مو با هر آرایشگاه
                      </h2>
                      <p className="text-xs text-[#645B75]">
                        تعیین کنید هنگام انتخاب هر آرایشگاه در شبیه‌ساز، دقیقاً کدام مدل‌های مو به مشتری نمایش داده شوند.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                      {/* Salons Selector List */}
                      <div className="md:col-span-5 space-y-2 border border-[#EAE4F2] rounded-2xl p-2 bg-[#FAF8FB]">
                        {salons.map((salon) => {
                          const isSelected = selectedSalon?.id === salon.id;
                          const assignedCount = Array.isArray(dashboard.salonModelMap[salon.id])
                            ? dashboard.salonModelMap[salon.id].length
                            : getDefaultIdsForSalon(dashboard.models, salon).length;

                          return (
                            <button
                              key={salon.id}
                              type="button"
                              onClick={() => setSelectedSalonId(salon.id)}
                              className={`w-full text-right p-3 rounded-xl border transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                                isSelected
                                  ? 'bg-white border-[#472C70] shadow-xs'
                                  : 'border-transparent hover:bg-white/70'
                              }`}
                            >
                              <div className="min-w-0">
                                <div className="font-bold text-xs text-[#241C33] truncate">
                                  {salon.name}
                                </div>
                                <div className="text-[11px] text-[#645B75]">
                                  {salon.city} ·{' '}
                                  {salon.gender === 'women'
                                    ? 'بانوان'
                                    : salon.gender === 'men'
                                      ? 'آقایان'
                                      : 'مشترک'}
                                </div>
                              </div>
                              <span className="text-[11px] font-bold text-[#472C70] tabular-nums shrink-0">
                                {assignedCount} مدل
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      {/* Compatible Hairstyle Models Checklist */}
                      {selectedSalon && (
                        <div className="md:col-span-7 space-y-4">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <h3 className="font-bold text-sm text-[#241C33]">
                                مدل‌های قابل ارائه در «{selectedSalon.name}»
                              </h3>
                              <span className="text-[11px] text-[#645B75] tabular-nums">
                                {salonSelectedModelIds.length} مدل انتخاب‌شده
                              </span>
                            </div>

                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() =>
                                  setSalonSelectedModelIds(
                                    dashboard.models
                                      .filter(
                                        (m) =>
                                          m.active &&
                                          (selectedSalon.gender === 'both' ||
                                            m.gender === selectedSalon.gender)
                                      )
                                      .map((m) => m.id)
                                  )
                                }
                                className="px-2.5 py-1.5 rounded-lg border border-[#EAE4F2] text-[11px] font-bold text-[#472C70] hover:bg-[#F3EEF9] cursor-pointer whitespace-nowrap"
                              >
                                انتخاب همه فعال‌ها
                              </button>
                              <button
                                type="button"
                                onClick={() => setSalonSelectedModelIds([])}
                                className="px-2.5 py-1.5 rounded-lg border border-[#EAE4F2] text-[11px] font-bold text-[#645B75] hover:bg-[#FAF8FB] cursor-pointer whitespace-nowrap"
                              >
                                پاک‌کردن انتخاب
                              </button>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-96 overflow-y-auto p-0.5">
                            {dashboard.models
                              .filter(
                                (m) =>
                                  selectedSalon.gender === 'both' || m.gender === selectedSalon.gender
                              )
                              .map((model) => {
                                const checked = salonSelectedModelIds.includes(model.id);
                                return (
                                  <button
                                    key={model.id}
                                    type="button"
                                    onClick={() => handleToggleSalonModel(model.id)}
                                    className={`p-2.5 rounded-xl border text-right flex items-center justify-between gap-2.5 transition-colors cursor-pointer ${
                                      checked
                                        ? 'border-[#472C70] bg-[#F3EEF9]/70'
                                        : 'border-[#EAE4F2] bg-white hover:bg-[#FAF8FB]'
                                    }`}
                                  >
                                    <div className="flex items-center gap-2.5 min-w-0">
                                      <img
                                        src={resolveSalonImage(model.sampleImages.front, model.gender)}
                                        alt={model.name}
                                        referrerPolicy="no-referrer"
                                        className="w-10 h-10 rounded-lg object-cover shrink-0 border border-[#EAE4F2]"
                                      />
                                      <div className="min-w-0">
                                        <div className="text-xs font-bold text-[#241C33] truncate">
                                          {model.name}
                                        </div>
                                        <div className="text-[10px] text-[#645B75]">
                                          {model.active ? 'فعال' : 'غیرفعال در کل سایت'}
                                        </div>
                                      </div>
                                    </div>
                                    <span
                                      className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${
                                        checked
                                          ? 'bg-[#472C70] border-[#472C70] text-white'
                                          : 'border-[#D8CCEC] bg-white'
                                      }`}
                                    >
                                      {checked && <Check className="w-3.5 h-3.5" />}
                                    </span>
                                  </button>
                                );
                              })}
                          </div>

                          <div className="pt-2 flex justify-end">
                            <button
                              type="button"
                              onClick={handleSaveSalonAssignments}
                              disabled={savingSalonMap}
                              className="px-5 py-2.5 rounded-xl bg-[#472C70] hover:bg-[#5A3E8C] disabled:opacity-60 text-white text-xs font-bold flex items-center gap-2 cursor-pointer whitespace-nowrap"
                            >
                              <Save className="w-4 h-4 text-[#E7D8B9]" />
                              <span>
                                {savingSalonMap
                                  ? 'در حال ذخیره...'
                                  : 'ذخیره مدل‌های متصل به این سالن'}
                              </span>
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </>
            )}
          </main>
        </div>
      </div>

      {/* Create / Edit Model Modal */}
      {(isCreatingModel || editingModel) && (
        <div className="fixed inset-0 z-50 bg-[#241C33]/50 backdrop-blur-xs flex items-center justify-center p-3 overflow-y-auto">
          <div className="bg-white w-full max-w-2xl rounded-3xl border border-[#EAE4F2] shadow-xl overflow-hidden my-6">
            <div className="px-6 py-4 bg-[#FAF8FB] border-b border-[#EAE4F2] flex items-center justify-between">
              <h3 className="font-black text-base text-[#241C33]">
                {isCreatingModel ? 'افزودن مدل موی جدید' : `ویرایش مدل: ${editingModel?.name}`}
              </h3>
              <button
                type="button"
                onClick={() => {
                  setIsCreatingModel(false);
                  setEditingModel(null);
                }}
                className="p-1.5 rounded-xl hover:bg-[#EAE4F2] text-[#4E4660] cursor-pointer"
                aria-label="بستن"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveModelForm} className="p-6 space-y-4 text-xs max-h-[80vh] overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block font-bold text-[#4E4660]">نام فارسی مدل مو</label>
                  <input
                    type="text"
                    value={modelForm.name}
                    onChange={(e) => setModelForm((p) => ({ ...p, name: e.target.value }))}
                    placeholder="مثلاً مدل چتری پرده‌ای"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CCEC] focus:outline-none focus:border-[#472C70]"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block font-bold text-[#4E4660]">جنسیت هدف</label>
                  <select
                    value={modelForm.gender}
                    onChange={(e) =>
                      setModelForm((p) => ({
                        ...p,
                        gender: e.target.value === 'men' ? 'men' : 'women',
                      }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CCEC] bg-white focus:outline-none focus:border-[#472C70]"
                  >
                    <option value="women">بانوان</option>
                    <option value="men">آقایان</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block font-bold text-[#4E4660]">توضیح کوتاه برای مشتری</label>
                <input
                  type="text"
                  value={modelForm.description}
                  onChange={(e) => setModelForm((p) => ({ ...p, description: e.target.value }))}
                  placeholder="توضیح مختصر درباره فرم و ظاهر این مدل مو"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CCEC] focus:outline-none focus:border-[#472C70]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block font-bold text-[#4E4660]">
                  Prompt اختصاصی مدل مو (ارسالی به FLUX.2 Klein 4B)
                </label>
                <textarea
                  rows={3}
                  value={modelForm.prompt}
                  onChange={(e) => setModelForm((p) => ({ ...p, prompt: e.target.value }))}
                  placeholder="توصیف دقیق انگلیسی مدل مو برای هوش مصنوعی (قوانین حفظ چهره و هویت توسط سرور اضافه می‌شوند)"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CCEC] focus:outline-none focus:border-[#472C70] font-mono dir-ltr text-left"
                  required
                />
              </div>

              {/* Sample Images (Multi-angle) */}
              <div className="space-y-3 pt-1">
                <span className="block font-bold text-[#4E4660]">
                  تصاویر نمونه چندزاویه‌ای (نمای روبه‌رو به‌عنوان مرجع اصلی هوش مصنوعی استفاده می‌شود)
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {(
                    [
                      { key: 'front', label: 'نمای روبه‌رو (الزامی)' },
                      { key: 'threeQuarter', label: 'نمای سه‌رخ (اختیاری)' },
                      { key: 'side', label: 'نمای نیم‌رخ (اختیاری)' },
                    ] as const
                  ).map((slot) => {
                    const currentVal = modelForm[slot.key];
                    return (
                      <div
                        key={slot.key}
                        className="p-3 rounded-2xl border border-[#EAE4F2] bg-[#FAF8FB] space-y-2"
                      >
                        <div className="font-bold text-[11px] text-[#241C33]">{slot.label}</div>
                        <div className="aspect-[3/4] rounded-xl overflow-hidden bg-white border border-[#EAE4F2] flex items-center justify-center">
                          {currentVal ? (
                            <img
                              src={resolveSalonImage(currentVal, modelForm.gender)}
                              alt={slot.label}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <span className="text-[11px] text-[#8E84A1]">بدون تصویر</span>
                          )}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <label className="flex-1 py-1.5 px-2 rounded-lg bg-white border border-[#D8CCEC] hover:bg-[#F3EEF9] text-[#472C70] font-bold text-[11px] text-center cursor-pointer flex items-center justify-center gap-1">
                            <ImagePlus className="w-3.5 h-3.5" />
                            <span>آپلود تصویر</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) =>
                                handleSampleFileUpload(slot.key, e.target.files?.[0])
                              }
                            />
                          </label>
                          {slot.key !== 'front' && currentVal && (
                            <button
                              type="button"
                              onClick={() => setModelForm((p) => ({ ...p, [slot.key]: '' }))}
                              className="px-2 py-1.5 rounded-lg border border-rose-200 text-rose-700 text-[11px] font-bold cursor-pointer"
                            >
                              حذف
                            </button>
                          )}
                        </div>
                        <select
                          value={
                            STUDIO_PORTRAIT_PRESETS.some((p) => p.path === currentVal)
                              ? currentVal
                              : ''
                          }
                          onChange={(e) => {
                            if (e.target.value) {
                              setModelForm((p) => ({ ...p, [slot.key]: e.target.value }));
                            }
                          }}
                          className="w-full px-2 py-1 rounded-lg border border-[#EAE4F2] bg-white text-[10px] text-[#4E4660]"
                        >
                          <option value="">انتخاب از گالری استودیویی...</option>
                          {STUDIO_PORTRAIT_PRESETS.filter(
                            (p) => p.gender === modelForm.gender
                          ).map((preset) => (
                            <option key={preset.path} value={preset.path}>
                              {preset.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center pt-1">
                <div className="space-y-1.5">
                  <label className="block font-bold text-[#4E4660]">برچسب‌ها (با کاما جدا کنید)</label>
                  <input
                    type="text"
                    value={modelForm.tagsText}
                    onChange={(e) => setModelForm((p) => ({ ...p, tagsText: e.target.value }))}
                    placeholder="کلاسیک، مدرن، پرحجم"
                    className="w-full px-3.5 py-2 rounded-xl border border-[#D8CCEC] focus:outline-none focus:border-[#472C70]"
                  />
                </div>

                <label className="flex items-center gap-2 pt-5 cursor-pointer font-bold text-[#241C33]">
                  <input
                    type="checkbox"
                    checked={modelForm.active}
                    onChange={(e) => setModelForm((p) => ({ ...p, active: e.target.checked }))}
                    className="w-4 h-4 accent-[#472C70]"
                  />
                  <span>مدل فعال باشد و در شبیه‌ساز سالن‌ها نمایش داده شود</span>
                </label>
              </div>

              <div className="pt-4 border-t border-[#F2EEF8] flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsCreatingModel(false);
                    setEditingModel(null);
                  }}
                  className="px-4 py-2 rounded-xl border border-[#EAE4F2] text-[#4E4660] font-bold cursor-pointer"
                >
                  انصراف
                </button>
                <button
                  type="submit"
                  disabled={savingModel}
                  className="px-5 py-2 rounded-xl bg-[#472C70] hover:bg-[#5A3E8C] disabled:opacity-60 text-white font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-4 h-4 text-[#E7D8B9]" />
                  <span>{savingModel ? 'در حال ذخیره...' : 'ذخیره مدل مو'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
