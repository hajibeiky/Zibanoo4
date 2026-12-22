import React, { useState, useEffect } from 'react';
import { Salon, BookingRequest, ServiceItem, PortfolioItem } from '../../types';
import { BarberCalendarView } from './BarberCalendarView';
import { resolveSalonImage, getPortfolioImageForCategory } from '../../assets/imageRegistry';
import {
  Briefcase,
  Plus,
  Trash2,
  Edit3,
  Calendar,
  Home,
  CheckCircle2,
  Save,
  Scissors,
  Image as ImageIcon,
  ShieldCheck,
  Clock,
  Star,
  Upload
} from 'lucide-react';
import { IRAN_CITIES } from '../../data/mockData';

interface BarberPanelViewProps {
  salons: Salon[];
  lockedSalonId?: string;
  bookings: BookingRequest[];
  onUpdateSalon: (updatedSalon: Salon) => void;
  onUpdateBookingStatus: (bookingId: string, status: BookingRequest['status']) => void;
}

export const BarberPanelView: React.FC<BarberPanelViewProps> = ({
  salons,
  lockedSalonId,
  bookings,
  onUpdateSalon,
  onUpdateBookingStatus
}) => {
  const [activeTab, setActiveTab] = useState<'calendar' | 'profile' | 'services' | 'portfolio'>('calendar');

  // Strictly bound to the logged-in barber's own salon
  const currentSalon = (lockedSalonId ? salons.find(s => s.id === lockedSalonId) : undefined) || salons[0];

  const [name, setName] = useState(currentSalon?.name || '');
  const [ownerName, setOwnerName] = useState(currentSalon?.ownerName || '');
  const [ownerAvatar, setOwnerAvatar] = useState(currentSalon?.ownerAvatar || currentSalon?.imageUrl || '');
  const [salonImage, setSalonImage] = useState(currentSalon?.imageUrl || '');
  const [phone, setPhone] = useState(currentSalon?.phone || '');
  const [city, setCity] = useState(currentSalon?.city || 'یزد');
  const [district, setDistrict] = useState(currentSalon?.district || '');
  const [address, setAddress] = useState(currentSalon?.address || '');
  const [slogan, setSlogan] = useState(currentSalon?.slogan || '');
  const [description, setDescription] = useState(currentSalon?.description || '');
  const [openingHour, setOpeningHour] = useState(currentSalon?.openingHour || '09:00');
  const [closingHour, setClosingHour] = useState(currentSalon?.closingHour || '21:00');
  const [workingDays, setWorkingDays] = useState<string[]>(
    currentSalon?.workingDays || ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه']
  );
  const [hasHomeService, setHasHomeService] = useState(currentSalon?.hasHomeService || false);
  const [homeServiceFee, setHomeServiceFee] = useState(currentSalon?.homeServiceFee || 0);
  const [lat, setLat] = useState(currentSalon?.latitude || 31.89);
  const [lng, setLng] = useState(currentSalon?.longitude || 54.36);
  const [saveSuccessMsg, setSaveSuccessMsg] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  // Sync editable form state whenever bound salon changes
  useEffect(() => {
    if (!currentSalon) return;
    setName(currentSalon.name);
    setOwnerName(currentSalon.ownerName || '');
    setOwnerAvatar(currentSalon.ownerAvatar || currentSalon.imageUrl);
    setSalonImage(currentSalon.imageUrl);
    setPhone(currentSalon.phone);
    setCity(currentSalon.city);
    setDistrict(currentSalon.district);
    setAddress(currentSalon.address);
    setSlogan(currentSalon.slogan || '');
    setDescription(currentSalon.description);
    setOpeningHour(currentSalon.openingHour || '09:00');
    setClosingHour(currentSalon.closingHour || '21:00');
    setWorkingDays(
      currentSalon.workingDays || ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه']
    );
    setHasHomeService(currentSalon.hasHomeService);
    setHomeServiceFee(currentSalon.homeServiceFee);
    setLat(currentSalon.latitude);
    setLng(currentSalon.longitude);
  }, [currentSalon?.id]);

  // Add new service state
  const [newServiceName, setNewServiceName] = useState('');
  const [newServicePrice, setNewServicePrice] = useState('');
  const [newServiceDuration, setNewServiceDuration] = useState('45');
  const [newServiceCategory, setNewServiceCategory] = useState('کوتاهی و اصلاح مو');
  const [newServiceDesc, setNewServiceDesc] = useState('');

  // Add new portfolio item state
  const [newPortTitle, setNewPortTitle] = useState('');
  const [newPortCategory, setNewPortCategory] = useState(
    currentSalon?.services[0]?.category || 'کوتاهی مو'
  );
  const [newPortServiceId, setNewPortServiceId] = useState(currentSalon?.services[0]?.id || '');
  const [newPortDesc, setNewPortDesc] = useState('');
  const [newPortImageDataUrl, setNewPortImageDataUrl] = useState<string | null>(null);

  if (!currentSalon) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center text-sm text-[#645B75]">
        اطلاعات سالنی برای این حساب یافت نشد.
      </div>
    );
  }

  const salonBookings = bookings.filter(b => b.salonId === currentSalon.id);
  const pendingCount = salonBookings.filter(b => b.status === 'pending').length;
  const approvedCount = salonBookings.filter(b => b.status === 'approved').length;

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!name.trim() || name.trim().length < 3) {
      setFormError('نام سالن باید حداقل ۳ کاراکتر باشد.');
      return;
    }
    if (!phone.trim() || phone.trim().replace(/\D/g, '').length < 8) {
      setFormError('شماره تماس سالن معتبر نیست.');
      return;
    }
    if (!district.trim() || !address.trim()) {
      setFormError('لطفاً منطقه و نشانی کامل سالن را وارد کنید.');
      return;
    }
    if (openingHour >= closingHour) {
      setFormError('ساعت پایان کار باید پس از ساعت شروع کار باشد.');
      return;
    }
    const updated: Salon = {
      ...currentSalon,
      name: name.trim(),
      ownerName: ownerName.trim(),
      ownerAvatar,
      imageUrl: salonImage,
      phone: phone.trim(),
      city,
      district: district.trim(),
      address: address.trim(),
      slogan: slogan.trim(),
      description: description.trim(),
      openingHour,
      closingHour,
      workingHours: `${openingHour} الی ${closingHour}`,
      workingDays,
      hasHomeService,
      homeServiceFee: Math.max(0, Number(homeServiceFee) || 0),
      latitude: Number(lat),
      longitude: Number(lng)
    };

    onUpdateSalon(updated);
    setSaveSuccessMsg(true);
    setTimeout(() => setSaveSuccessMsg(false), 3000);
  };

  const handleToggleBlockSlot = (date: string, timeSlot: string) => {
    const blocked = currentSalon.blockedSlots || [];
    const exists = blocked.some(b => b.date === date && b.timeSlot === timeSlot);
    const updatedSlots = exists
      ? blocked.filter(b => !(b.date === date && b.timeSlot === timeSlot))
      : [...blocked, { date, timeSlot }];

    onUpdateSalon({
      ...currentSalon,
      blockedSlots: updatedSlots
    });
  };

  const handleAddService = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!newServiceName.trim() || newServiceName.trim().length < 2) {
      setFormError('لطفاً نام خدمت را وارد کنید.');
      return;
    }
    const priceNum = Number(newServicePrice);
    if (!Number.isFinite(priceNum) || priceNum <= 0) {
      setFormError('مبلغ خدمت باید عددی مثبت باشد.');
      return;
    }
    const durNum = Number(newServiceDuration);
    if (!Number.isFinite(durNum) || durNum < 10 || durNum > 480) {
      setFormError('مدت زمان خدمت باید بین ۱۰ تا ۴۸۰ دقیقه باشد.');
      return;
    }

    const newSrv: ServiceItem = {
      id: `srv-${Date.now()}`,
      name: newServiceName.trim(),
      category: newServiceCategory,
      price: priceNum,
      priceFormatted: `${priceNum.toLocaleString('fa-IR')} تومان`,
      durationMinutes: durNum,
      homeServiceAvailable: hasHomeService,
      description: newServiceDesc.trim() || undefined
    };

    onUpdateSalon({
      ...currentSalon,
      services: [...currentSalon.services, newSrv]
    });
    setNewServiceName('');
    setNewServicePrice('');
    setNewServiceDesc('');
    setSaveSuccessMsg(true);
    setTimeout(() => setSaveSuccessMsg(false), 2500);
  };

  const handleDeleteService = (serviceId: string) => {
    onUpdateSalon({
      ...currentSalon,
      services: currentSalon.services.filter(s => s.id !== serviceId),
      portfolio: currentSalon.portfolio.filter(p => p.serviceId !== serviceId)
    });
  };

  const handlePortfolioImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setFormError('فرمت فایل انتخاب‌شده باید تصویر باشد.');
      return;
    }
    setFormError(null);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setNewPortImageDataUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddPortfolio = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!newPortTitle.trim() || newPortTitle.trim().length < 2) {
      setFormError('لطفاً عنوان نمونه‌کار را وارد کنید.');
      return;
    }

    const matchedPreset = getPortfolioImageForCategory(
      `${newPortCategory} ${newPortTitle}`,
      currentSalon.gender
    );

    const newPort: PortfolioItem = {
      id: `port-${Date.now()}`,
      title: newPortTitle.trim(),
      category: newPortCategory,
      serviceId: newPortServiceId,
      imageUrl: newPortImageDataUrl || matchedPreset,
      description: newPortDesc.trim() || 'نمونه‌کار ثبت‌شده در پنل آرایشگر',
      isSample: !newPortImageDataUrl
    };

    onUpdateSalon({
      ...currentSalon,
      portfolio: [...currentSalon.portfolio, newPort]
    });
    setNewPortTitle('');
    setNewPortDesc('');
    setNewPortImageDataUrl(null);
    setSaveSuccessMsg(true);
    setTimeout(() => setSaveSuccessMsg(false), 2500);
  };

  const handleDeletePortfolio = (portId: string) => {
    onUpdateSalon({
      ...currentSalon,
      portfolio: currentSalon.portfolio.filter(p => p.id !== portId)
    });
  };

  const daysList = ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه'];

  return (
    <div className="min-h-screen bg-[#F7F9FC] pb-24 lg:pb-12 pt-6">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Locked-Salon Banner */}
        <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-l from-[#2E3573] via-[#3F3A8F] to-[#472C70] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm border border-white/10">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-white/15 border border-white/25 text-[#E7D8B9] flex items-center justify-center font-black shrink-0">
              <Briefcase className="w-6 h-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-lg sm:text-xl font-black">پنل اختصاصی مدیریت آرایشگر</h1>
                <span className="text-[10px] bg-white/15 text-[#E7D8B9] border border-white/25 px-2.5 py-0.5 rounded-full font-bold">
                  دسترسی اختصاصی سالن
                </span>
              </div>
              <p className="text-xs text-white/85 mt-0.5">
                مدیریت اطلاعات سالن، ویرایش تعرفه‌ها، تقویم نوبت‌ها و نمونه‌کارها با ذخیره‌سازی پایدار
              </p>
            </div>
          </div>

          {/* Single Locked Salon Badge (Cross-salon switcher intentionally removed) */}
          <div className="flex items-center gap-2.5 self-start sm:self-auto bg-white/10 backdrop-blur-xs px-3.5 py-2.5 rounded-2xl border border-white/20">
            <ShieldCheck className="w-4 h-4 text-[#E7D8B9] shrink-0" />
            <div className="text-right">
              <span className="text-[10px] text-white/75 block">سالن تحت مدیریت شما:</span>
              <span className="text-xs font-extrabold text-[#E7D8B9]">
                {currentSalon.name} ({currentSalon.city})
              </span>
            </div>
          </div>
        </div>

        {/* 4-Card KPI Summary */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          <div className="bg-white rounded-2xl border border-[#DCE5F2] p-4 space-y-1">
            <div className="flex items-center justify-between text-xs text-[#645B75]">
              <span>در انتظار بررسی</span>
              <Clock className="w-4 h-4 text-[#9C7840]" />
            </div>
            <div className="text-2xl font-black text-[#241C33] tabular-nums">{pendingCount}</div>
          </div>

          <div className="bg-white rounded-2xl border border-[#DCE5F2] p-4 space-y-1">
            <div className="flex items-center justify-between text-xs text-[#645B75]">
              <span>نوبت‌های تأییدشده</span>
              <Calendar className="w-4 h-4 text-[#2E3573]" />
            </div>
            <div className="text-2xl font-black text-[#2E3573] tabular-nums">{approvedCount}</div>
          </div>

          <div className="bg-white rounded-2xl border border-[#DCE5F2] p-4 space-y-1">
            <div className="flex items-center justify-between text-xs text-[#645B75]">
              <span>خدمات فعال سالن</span>
              <Scissors className="w-4 h-4 text-[#472C70]" />
            </div>
            <div className="text-2xl font-black text-[#241C33] tabular-nums">
              {currentSalon.services.length}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-[#DCE5F2] p-4 space-y-1">
            <div className="flex items-center justify-between text-xs text-[#645B75]">
              <span>امتیاز و نظرات</span>
              <Star className="w-4 h-4 text-[#C8A262] fill-[#C8A262]" />
            </div>
            <div className="text-2xl font-black text-[#241C33] tabular-nums">
              {currentSalon.rating}
              <span className="text-xs font-medium text-[#645B75] mr-1.5">
                ({currentSalon.reviewsCount} نظر)
              </span>
            </div>
          </div>
        </div>

        {formError && (
          <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold flex items-center justify-between gap-2">
            <span>{formError}</span>
            <button
              type="button"
              onClick={() => setFormError(null)}
              className="text-rose-600 hover:underline text-[11px] cursor-pointer shrink-0"
            >
              بستن
            </button>
          </div>
        )}

        {/* Tabs */}
        <div className="bg-white rounded-2xl border border-[#DCE5F2] p-1.5 flex items-center gap-1.5 shadow-xs overflow-x-auto text-xs">
          <button
            onClick={() => { setFormError(null); setActiveTab('calendar'); }}
            className={`py-2 px-4 rounded-xl font-bold transition-colors whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'calendar'
                ? 'bg-[#2E3573] text-white shadow-xs'
                : 'text-[#645B75] hover:text-[#241C33]'
            }`}
          >
            <Calendar className="w-4 h-4 text-[#E7D8B9]" />
            <span>تقویم و مدیریت نوبت‌ها</span>
          </button>

          <button
            onClick={() => setActiveTab('profile')}
            className={`py-2 px-4 rounded-xl font-bold transition-colors whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'profile'
                ? 'bg-[#2E3573] text-white shadow-xs'
                : 'text-[#645B75] hover:text-[#241C33]'
            }`}
          >
            <Edit3 className="w-4 h-4 text-[#E7D8B9]" />
            <span>اطلاعات سالن و پروفایل</span>
          </button>

          <button
            onClick={() => setActiveTab('services')}
            className={`py-2 px-4 rounded-xl font-bold transition-colors whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'services'
                ? 'bg-[#2E3573] text-white shadow-xs'
                : 'text-[#645B75] hover:text-[#241C33]'
            }`}
          >
            <Scissors className="w-4 h-4 text-[#E7D8B9]" />
            <span>مدیریت خدمات و لیست قیمت ({currentSalon.services.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('portfolio')}
            className={`py-2 px-4 rounded-xl font-bold transition-colors whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'portfolio'
                ? 'bg-[#2E3573] text-white shadow-xs'
                : 'text-[#645B75] hover:text-[#241C33]'
            }`}
          >
            <ImageIcon className="w-4 h-4 text-[#E7D8B9]" />
            <span>مدیریت نمونه‌کارها ({currentSalon.portfolio.length})</span>
          </button>
        </div>

        {/* Tab 1: Calendar & Bookings */}
        {activeTab === 'calendar' && (
          <BarberCalendarView
            salon={currentSalon}
            bookings={salonBookings}
            onUpdateBookingStatus={onUpdateBookingStatus}
            onToggleBlockSlot={handleToggleBlockSlot}
          />
        )}

        {/* Tab 2: Profile & Salon Info */}
        {activeTab === 'profile' && (
          <form
            onSubmit={handleSaveProfile}
            className="bg-white rounded-3xl border border-[#DCE5F2] p-6 sm:p-8 space-y-6 shadow-xs text-xs"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EEF2FA] pb-4">
              <div>
                <h2 className="font-extrabold text-base text-[#241C33]">
                  اطلاعات سالن و پروفایل آرایشگر
                </h2>
                <p className="text-[11px] text-[#645B75] mt-0.5">
                  تکمیل اطلاعات سالن جهت نمایش در صفحه اختصاصی و نقشه زیبانو
                </p>
              </div>

              {saveSuccessMsg && (
                <span className="text-[#2E3573] font-bold bg-[#EAF0F9] border border-[#D3E0F2] px-3 py-1 rounded-xl flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" />
                  تغییرات با موفقیت ذخیره شد
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-1">
                <label className="font-bold text-[#4E4660]">نام سالن یا مغازه:</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#F7F9FC] border border-[#DCE5F2] rounded-xl p-2.5 text-xs font-semibold"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-[#4E4660]">نام و نام خانوادگی آرایشگر / مسئول:</label>
                <input
                  type="text"
                  value={ownerName}
                  onChange={(e) => setOwnerName(e.target.value)}
                  className="w-full bg-[#F7F9FC] border border-[#DCE5F2] rounded-xl p-2.5 text-xs font-semibold"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-[#4E4660]">شماره تماس سالن یا همراه:</label>
                <input
                  type="text"
                  dir="ltr"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-[#F7F9FC] border border-[#DCE5F2] rounded-xl p-2.5 text-xs font-semibold text-left"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-[#4E4660]">شعار یا متن معرفی کوتاه:</label>
                <input
                  type="text"
                  value={slogan}
                  onChange={(e) => setSlogan(e.target.value)}
                  className="w-full bg-[#F7F9FC] border border-[#DCE5F2] rounded-xl p-2.5 text-xs"
                  placeholder="مثال: آراستگی مدرن، استایل ماندگار"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-[#4E4660]">استان / شهر:</label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-[#F7F9FC] border border-[#DCE5F2] rounded-xl p-2.5 text-xs font-semibold"
                >
                  {IRAN_CITIES.filter(c => c !== 'همه شهرها').map(c => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-[#4E4660]">محله یا منطقه:</label>
                <input
                  type="text"
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="w-full bg-[#F7F9FC] border border-[#DCE5F2] rounded-xl p-2.5 text-xs"
                  required
                />
              </div>

              <div className="space-y-1 sm:col-span-2">
                <label className="font-bold text-[#4E4660]">نشانی کامل پستی:</label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-[#F7F9FC] border border-[#DCE5F2] rounded-xl p-2.5 text-xs"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-[#4E4660]">ساعت شروع کار:</label>
                <input
                  type="time"
                  value={openingHour}
                  onChange={(e) => setOpeningHour(e.target.value)}
                  className="w-full bg-[#F7F9FC] border border-[#DCE5F2] rounded-xl p-2.5 text-xs font-semibold"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-[#4E4660]">ساعت پایان کار:</label>
                <input
                  type="time"
                  value={closingHour}
                  onChange={(e) => setClosingHour(e.target.value)}
                  className="w-full bg-[#F7F9FC] border border-[#DCE5F2] rounded-xl p-2.5 text-xs font-semibold"
                />
              </div>

              <div className="space-y-2 sm:col-span-2">
                <label className="font-bold text-[#4E4660]">روزهای کاری سالن:</label>
                <div className="flex flex-wrap gap-2">
                  {daysList.map(d => {
                    const isChecked = workingDays.includes(d);
                    return (
                      <button
                        type="button"
                        key={d}
                        onClick={() => {
                          if (isChecked) {
                            setWorkingDays(workingDays.filter(item => item !== d));
                          } else {
                            setWorkingDays([...workingDays, d]);
                          }
                        }}
                        className={`px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                          isChecked
                            ? 'bg-[#2E3573] text-white border-[#2E3573]'
                            : 'bg-[#F7F9FC] text-[#645B75] border-[#DCE5F2] hover:bg-white'
                        }`}
                      >
                        {d}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-1 sm:col-span-2">
                <label className="font-bold text-[#4E4660]">توضیحات و معرفی سالن:</label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-[#F7F9FC] border border-[#DCE5F2] rounded-xl p-3 text-xs leading-relaxed"
                />
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#F7F1E5]/70 border border-[#E7D8B9] space-y-3">
              <label className="flex items-center gap-2 cursor-pointer font-bold text-[#6D4E1D] text-xs">
                <input
                  type="checkbox"
                  checked={hasHomeService}
                  onChange={(e) => setHasHomeService(e.target.checked)}
                  className="w-4 h-4 rounded accent-[#2E3573]"
                />
                <span>ارائه خدمات آرایشگری در محل (منزل مشتری) فعال باشد</span>
              </label>

              {hasHomeService && (
                <div className="max-w-xs space-y-1">
                  <label className="font-bold text-[#4E4660]">تعرفه ایاب‌وذهاب اضافه در محدوده شهر (تومان):</label>
                  <input
                    type="number"
                    value={homeServiceFee}
                    onChange={(e) => setHomeServiceFee(Number(e.target.value))}
                    className="w-full bg-white border border-[#E7D8B9] rounded-xl p-2 text-xs font-bold"
                  />
                </div>
              )}
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="py-3 px-8 bg-[#2E3573] hover:bg-[#3F3A8F] text-white font-bold rounded-xl text-xs transition-colors shadow-sm flex items-center gap-2 cursor-pointer"
              >
                <Save className="w-4 h-4 text-[#E7D8B9]" />
                <span>ذخیره تغییرات پروفایل</span>
              </button>
            </div>
          </form>
        )}

        {/* Tab 3: Services & Prices */}
        {activeTab === 'services' && (
          <div className="space-y-6">
            <form
              onSubmit={handleAddService}
              className="bg-white rounded-3xl border border-[#DCE5F2] p-6 space-y-4 shadow-xs text-xs"
            >
              <h3 className="font-extrabold text-sm text-[#241C33] border-b border-[#EEF2FA] pb-3">
                افزودن خدمت جدید به لیست قیمت سالن
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <div className="space-y-1 sm:col-span-2">
                  <label className="font-bold text-[#4E4660]">عنوان خدمت:</label>
                  <input
                    type="text"
                    placeholder="مثال: براشینگ هالیوودی، فید تکسچر"
                    value={newServiceName}
                    onChange={(e) => setNewServiceName(e.target.value)}
                    className="w-full bg-[#F7F9FC] border border-[#DCE5F2] rounded-xl p-2 text-xs"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-[#4E4660]">قیمت به تومان:</label>
                  <input
                    type="number"
                    placeholder="مثال: 350000"
                    value={newServicePrice}
                    onChange={(e) => setNewServicePrice(e.target.value)}
                    className="w-full bg-[#F7F9FC] border border-[#DCE5F2] rounded-xl p-2 text-xs font-bold"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-[#4E4660]">مدت زمان (دقیقه):</label>
                  <input
                    type="number"
                    placeholder="45"
                    value={newServiceDuration}
                    onChange={(e) => setNewServiceDuration(e.target.value)}
                    className="w-full bg-[#F7F9FC] border border-[#DCE5F2] rounded-xl p-2 text-xs"
                  />
                </div>

                <div className="space-y-1 sm:col-span-2">
                  <label className="font-bold text-[#4E4660]">دسته‌بندی خدمت:</label>
                  <select
                    value={newServiceCategory}
                    onChange={(e) => setNewServiceCategory(e.target.value)}
                    className="w-full bg-[#F7F9FC] border border-[#DCE5F2] rounded-xl p-2 text-xs font-semibold"
                  >
                    <option value="کوتاهی و اصلاح مو">کوتاهی و اصلاح مو</option>
                    <option value="کوتاهی مو">کوتاهی مو</option>
                    <option value="رنگ، مش و لایت">رنگ، مش و لایت</option>
                    <option value="شینیون و براشینگ">شینیون و براشینگ</option>
                    <option value="میکاپ">میکاپ</option>
                    <option value="اصلاح و مرتب‌سازی ریش">اصلاح و مرتب‌سازی ریش</option>
                    <option value="خدمات ناخن">خدمات ناخن</option>
                    <option value="ابرو و مژه">ابرو و مژه</option>
                    <option value="پاکسازی و مراقبت پوست">پاکسازی و مراقبت پوست</option>
                    <option value="خدمات تخصصی مو">خدمات تخصصی مو</option>
                    <option value="خدمات داماد">خدمات داماد</option>
                  </select>
                </div>

                <div className="space-y-1 sm:col-span-2">
                  <label className="font-bold text-[#4E4660]">توضیحات تکمیلی خدمت:</label>
                  <input
                    type="text"
                    placeholder="توضیح کوتاه درباره مواد یا تکنیک"
                    value={newServiceDesc}
                    onChange={(e) => setNewServiceDesc(e.target.value)}
                    className="w-full bg-[#F7F9FC] border border-[#DCE5F2] rounded-xl p-2 text-xs"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="py-2.5 px-6 bg-[#2E3573] hover:bg-[#3F3A8F] text-white font-bold rounded-xl text-xs transition-colors flex items-center gap-1.5 shadow-xs cursor-pointer"
              >
                <Plus className="w-4 h-4 text-[#E7D8B9]" />
                <span>ثبت خدمت جدید</span>
              </button>
            </form>

            <div className="bg-white rounded-3xl border border-[#DCE5F2] p-6 shadow-xs space-y-4 text-xs">
              <h3 className="font-extrabold text-sm text-[#241C33] border-b border-[#EEF2FA] pb-3">
                لیست خدمات فعال «{currentSalon.name}»
              </h3>
              <div className="divide-y divide-[#EEF2FA]">
                {currentSalon.services.map((s) => (
                  <div key={s.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-[#241C33] text-sm">{s.name}</span>
                        <span className="text-[10px] px-2 py-0.5 rounded-md bg-[#EAF0F9] text-[#2E3573] font-semibold">
                          {s.category}
                        </span>
                        {s.homeServiceAvailable && (
                          <span className="text-[10px] px-2 py-0.5 rounded-md bg-[#F7F1E5] text-[#8C6A36] font-semibold flex items-center gap-1">
                            <Home className="w-3 h-3" />
                            امکان ارائه در محل
                          </span>
                        )}
                      </div>
                      {s.description && <p className="text-[#645B75] text-[11px]">{s.description}</p>}
                      <span className="text-[10px] text-[#8E84A1] tabular-nums">
                        مدت تقریبی: {s.durationMinutes} دقیقه
                      </span>
                    </div>

                    <div className="flex items-center gap-4 self-end sm:self-center">
                      <span className="font-black text-sm text-[#2E3573] tabular-nums">
                        {s.priceFormatted}
                      </span>
                      <button
                        onClick={() => handleDeleteService(s.id)}
                        className="p-1.5 text-rose-500 hover:text-rose-700 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                        title="حذف خدمت"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Portfolio Management */}
        {activeTab === 'portfolio' && (
          <div className="space-y-6">
            <form
              onSubmit={handleAddPortfolio}
              className="bg-white rounded-3xl border border-[#DCE5F2] p-6 space-y-4 shadow-xs text-xs"
            >
              <h3 className="font-extrabold text-sm text-[#241C33] border-b border-[#EEF2FA] pb-3">
                افزودن نمونه‌کار جدید به آلبوم ژورنالی
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-[#4E4660]">عنوان نمونه‌کار:</label>
                  <input
                    type="text"
                    placeholder="مثال: بالیاژ شنی کاراملی"
                    value={newPortTitle}
                    onChange={(e) => setNewPortTitle(e.target.value)}
                    className="w-full bg-[#F7F9FC] border border-[#DCE5F2] rounded-xl p-2 text-xs"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-[#4E4660]">اتصال به خدمت مشخص:</label>
                  <select
                    value={newPortServiceId}
                    onChange={(e) => {
                      setNewPortServiceId(e.target.value);
                      const srv = currentSalon.services.find(s => s.id === e.target.value);
                      if (srv) setNewPortCategory(srv.category);
                    }}
                    className="w-full bg-[#F7F9FC] border border-[#DCE5F2] rounded-xl p-2 text-xs font-semibold"
                  >
                    {currentSalon.services.map(s => (
                      <option key={s.id} value={s.id}>
                        {s.name} ({s.category})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-[#4E4660]">دسته‌بندی:</label>
                  <input
                    type="text"
                    value={newPortCategory}
                    onChange={(e) => setNewPortCategory(e.target.value)}
                    className="w-full bg-[#F7F9FC] border border-[#DCE5F2] rounded-xl p-2 text-xs"
                  />
                </div>

                <div className="space-y-1 sm:col-span-2">
                  <label className="font-bold text-[#4E4660]">توضیح کوتاه درباره متریال یا نتیجه:</label>
                  <input
                    type="text"
                    placeholder="مثال: بدون آسیب و خشکی، پایه ۹ با مواد ارگانیک"
                    value={newPortDesc}
                    onChange={(e) => setNewPortDesc(e.target.value)}
                    className="w-full bg-[#F7F9FC] border border-[#DCE5F2] rounded-xl p-2 text-xs"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-[#4E4660]">تصویر اختصاصی (اختیاری):</label>
                  <label className="w-full bg-[#F7F9FC] border border-dashed border-[#C7B7DE] hover:border-[#2E3573] rounded-xl p-2 text-xs flex items-center justify-center gap-1.5 cursor-pointer text-[#4E4660]">
                    <Upload className="w-3.5 h-3.5 text-[#2E3573]" />
                    <span>{newPortImageDataUrl ? 'تصویر انتخاب شد (تغییر)' : 'آپلود تصویر یا استفاده از پیش‌فرض خدمت'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePortfolioImageChange}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <button
                type="submit"
                className="py-2.5 px-6 bg-[#2E3573] hover:bg-[#3F3A8F] text-white font-bold rounded-xl text-xs transition-colors flex items-center gap-1.5 shadow-xs cursor-pointer"
              >
                <Plus className="w-4 h-4 text-[#E7D8B9]" />
                <span>بارگذاری و افزودن نمونه‌کار</span>
              </button>
            </form>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {currentSalon.portfolio.map((port) => (
                <div
                  key={port.id}
                  className="bg-white rounded-2xl border border-[#DCE5F2] overflow-hidden shadow-xs space-y-2 text-xs p-3"
                >
                  <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-[#F7F9FC] border border-[#EEF2FA]">
                    <img
                      src={resolveSalonImage(port.imageUrl, currentSalon.gender)}
                      alt={port.title}
                      className="w-full h-full object-cover"
                    />
                    {port.isSample !== false && (
                      <span className="absolute top-2 right-2 px-2 py-0.5 rounded-md bg-[#241C33]/75 backdrop-blur-xs text-white text-[9px] font-semibold">
                        نمونه‌کار نمایشی
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-[#241C33]">{port.title}</h4>
                    <button
                      onClick={() => handleDeletePortfolio(port.id)}
                      className="p-1 text-rose-500 hover:text-rose-700 hover:bg-rose-50 rounded cursor-pointer"
                      title="حذف نمونه‌کار"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <span className="text-[10px] text-[#2E3573] font-semibold block">{port.category}</span>
                  <p className="text-[11px] text-[#645B75] line-clamp-2">{port.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
