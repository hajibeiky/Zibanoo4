import React, { useState } from 'react';
import { UserAccount, Salon } from '../../types';
import {
  X,
  User,
  Briefcase,
  Phone,
  ArrowLeft,
  Store
} from 'lucide-react';
import { IRAN_CITIES } from '../../data/mockData';
import { SALON_IMAGES } from '../../assets/imageRegistry';
import { ACCOUNTS_STORAGE_KEY } from './RoleSelectionView';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccessLogin: (account: UserAccount, newSalon?: Salon) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onSuccessLogin
}) => {
  const [role, setRole] = useState<'customer' | 'barber'>('customer');
  const [isRegister, setIsRegister] = useState(true);

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [customerGender, setCustomerGender] = useState<'women' | 'men'>('women');
  const [salonName, setSalonName] = useState('');
  const [city, setCity] = useState('یزد');
  const [district, setDistrict] = useState('');
  const [salonGender, setSalonGender] = useState<'women' | 'men'>('women');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const persistAccount = (acc: UserAccount) => {
    try {
      const raw = localStorage.getItem(ACCOUNTS_STORAGE_KEY);
      const list: UserAccount[] = raw ? JSON.parse(raw) : [];
      const filtered = list.filter(a => !(a.phone === acc.phone && a.role === acc.role));
      localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify([acc, ...filtered]));
    } catch {
      // ignore storage errors
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!fullName.trim() || fullName.trim().length < 3) {
      setErrorMsg('لطفاً نام و نام خانوادگی خود را کامل وارد کنید.');
      return;
    }

    const phoneRegex = /^09[0-9]{9}$/;
    if (!phoneRegex.test(phone.trim())) {
      setErrorMsg('شماره موبایل نامعتبر است. نمونه صحیح: 09123456789');
      return;
    }

    if (role === 'barber' && isRegister) {
      if (!salonName.trim() || salonName.trim().length < 3) {
        setErrorMsg('لطفاً نام سالن یا آرایشگاه را وارد کنید.');
        return;
      }

      const newSalonId = `salon-user-${Date.now()}`;
      const coverImg =
        salonGender === 'women'
          ? SALON_IMAGES.womenHairColorEditorial
          : SALON_IMAGES.menBarberFadeCut;

      const newSalon: Salon = {
        id: newSalonId,
        name: salonName.trim(),
        ownerName: fullName.trim(),
        ownerAvatar: coverImg,
        slogan: 'ارائه باکیفیت‌ترین خدمات زیبایی و آراستگی',
        gender: salonGender,
        city,
        district: district.trim() || 'مرکز شهر',
        address: `${city}، ${district.trim() || 'مرکز شهر'}، خیابان اصلی`,
        phone: phone.trim(),
        latitude: city === 'یزد' ? 31.86 : city === 'تهران' ? 35.75 : 32.65,
        longitude: city === 'یزد' ? 54.36 : city === 'تهران' ? 51.40 : 51.66,
        rating: 5.0,
        reviewsCount: 1,
        priceLevel: 'متوسط',
        priceRangeText: '۲۰۰,۰۰۰ الی ۱,۵۰۰,۰۰۰ تومان',
        hasHomeService: true,
        homeServiceFee: 120000,
        imageUrl: coverImg,
        galleryImages: [coverImg],
        description: `مرکز تخصصی ارائه خدمات زیبایی و پیرایش در ${city} با مدیریت ${fullName.trim()}.`,
        workingHours: 'همه روزه ۹:۰۰ الی ۲۱:۰۰',
        openingHour: '09:00',
        closingHour: '21:00',
        workingDays: ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه'],
        featuredServices:
          salonGender === 'women'
            ? ['کوتاهی و استایل', 'رنگ و لایت', 'میکاپ']
            : ['کوتاهی مو', 'اصلاح ریش', 'پاکسازی پوست'],
        services: [
          {
            id: `srv-${Date.now()}-1`,
            name: salonGender === 'women' ? 'کوتاهی و براشینگ مجلسی' : 'کوتاهی و هیرکات مدرن',
            category: salonGender === 'women' ? 'کوتاهی و اصلاح مو' : 'کوتاهی مو',
            price: 250000,
            priceFormatted: '۲۵۰,۰۰۰ تومان',
            durationMinutes: 45,
            homeServiceAvailable: true,
            homeServiceFeeExtra: 100000,
            description: 'کوتاهی تخصصی با ژورنال روز'
          }
        ],
        portfolio: [
          {
            id: `port-${Date.now()}-1`,
            title: salonGender === 'women' ? 'مدل کوتاهی ژورنالی' : 'مدل فید مردانه',
            category: salonGender === 'women' ? 'کوتاهی و اصلاح مو' : 'کوتاهی مو',
            imageUrl: salonGender === 'women' ? SALON_IMAGES.womenHaircutLayered : SALON_IMAGES.menBarberFadeCut,
            description: 'نمونه‌کار ثبت‌شده در بدو ثبت‌نام',
            isSample: true
          }
        ],
        reviews: []
      };

      const account: UserAccount = {
        id: `user-${Date.now()}`,
        name: fullName.trim(),
        fullName: fullName.trim(),
        phone: phone.trim(),
        role: 'barber',
        salonId: newSalonId
      };

      persistAccount(account);
      onSuccessLogin(account, newSalon);
    } else {
      const account: UserAccount = {
        id: `user-${Date.now()}`,
        name: fullName.trim(),
        fullName: fullName.trim(),
        phone: phone.trim(),
        role,
        gender: role === 'customer' ? customerGender : undefined
      };
      persistAccount(account);
      onSuccessLogin(account);
    }

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#241C33]/55 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl border border-[#EAE4F2] overflow-hidden my-6">
        <div className="bg-gradient-to-l from-[#472C70] to-[#5A3E8C] text-white p-5 flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-[#E7D8B9]">پلتفرم هوشمند زیبانو</span>
            <h3 className="text-lg font-extrabold mt-0.5">
              {isRegister ? 'ایجاد حساب کاربری جدید' : 'ورود به حساب کاربری'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 pb-2">
          <div className="grid grid-cols-2 gap-2 p-1 bg-[#F4F0F8] rounded-2xl">
            <button
              type="button"
              onClick={() => setRole('customer')}
              className={`py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                role === 'customer'
                  ? 'bg-white text-[#472C70] shadow-xs'
                  : 'text-[#645B75] hover:text-[#241C33]'
              }`}
            >
              <User className="w-4 h-4 text-[#5A3E8C]" />
              <span>حساب مشتری</span>
            </button>

            <button
              type="button"
              onClick={() => setRole('barber')}
              className={`py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                role === 'barber'
                  ? 'bg-[#2E3573] text-white shadow-xs'
                  : 'text-[#645B75] hover:text-[#241C33]'
              }`}
            >
              <Briefcase className="w-4 h-4" />
              <span>آرایشگر / صاحب سالن</span>
            </button>
          </div>
        </div>

        {errorMsg && (
          <div className="mx-5 p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="p-5 space-y-3.5 text-xs">
          <div className="space-y-1">
            <label className="font-bold text-[#241C33]">نام و نام خانوادگی:</label>
            <div className="relative">
              <input
                type="text"
                placeholder="مثلاً: سارا حسینی"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full bg-[#FAF8FB] border border-[#E5DFF0] rounded-xl px-3 py-2.5 pl-8 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#5A3E8C]/20 focus:border-[#5A3E8C]"
              />
              <User className="w-3.5 h-3.5 text-[#8E84A1] absolute left-2.5 top-3" />
            </div>
          </div>

          <div className="space-y-1">
            <label className="font-bold text-[#241C33]">شماره موبایل:</label>
            <div className="relative">
              <input
                type="tel"
                dir="ltr"
                placeholder="09123456789"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-[#FAF8FB] border border-[#E5DFF0] rounded-xl px-3 py-2.5 pl-8 text-xs font-medium text-left focus:outline-none focus:ring-2 focus:ring-[#5A3E8C]/20 focus:border-[#5A3E8C]"
              />
              <Phone className="w-3.5 h-3.5 text-[#8E84A1] absolute left-2.5 top-3" />
            </div>
          </div>

          {role === 'customer' && (
            <div className="space-y-1">
              <label className="font-bold text-[#241C33]">انتخاب بخش (بانوان / آقایان):</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setCustomerGender('women')}
                  className={`py-2 px-3 rounded-xl border text-xs font-bold cursor-pointer ${
                    customerGender === 'women'
                      ? 'bg-[#F9EBEE] border-[#B76E79] text-[#5B357A]'
                      : 'bg-[#FAF8FB] border-[#E5DFF0] text-[#645B75]'
                  }`}
                >
                  بخش بانوان
                </button>
                <button
                  type="button"
                  onClick={() => setCustomerGender('men')}
                  className={`py-2 px-3 rounded-xl border text-xs font-bold cursor-pointer ${
                    customerGender === 'men'
                      ? 'bg-[#EAF0F9] border-[#2E3573] text-[#2E3573]'
                      : 'bg-[#FAF8FB] border-[#E5DFF0] text-[#645B75]'
                  }`}
                >
                  بخش آقایان
                </button>
              </div>
            </div>
          )}

          {role === 'barber' && isRegister && (
            <div className="p-3.5 rounded-2xl bg-[#F7F9FC] border border-[#DCE5F2] space-y-3">
              <div className="font-bold text-[#2E3573] text-xs flex items-center gap-1.5">
                <Store className="w-4 h-4 text-[#C8A262]" />
                <span>اطلاعات سالن آرایشگاه:</span>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-[#241C33]">نام سالن یا کسب‌وکار:</label>
                <input
                  type="text"
                  placeholder="مثلاً: سالن زیبایی آناهیتا"
                  value={salonName}
                  onChange={(e) => setSalonName(e.target.value)}
                  className="w-full bg-white border border-[#DCE5F2] rounded-xl px-3 py-2 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="font-bold text-[#241C33]">نوع سالن:</label>
                  <select
                    value={salonGender}
                    onChange={(e) => setSalonGender(e.target.value as 'women' | 'men')}
                    className="w-full bg-white border border-[#DCE5F2] rounded-xl px-2 py-2 text-xs font-semibold"
                  >
                    <option value="women">بانوان</option>
                    <option value="men">آقایان</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-[#241C33]">شهر فعالیت:</label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-white border border-[#DCE5F2] rounded-xl px-2 py-2 text-xs font-semibold"
                  >
                    {IRAN_CITIES.filter(c => c !== 'همه شهرها').map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-[#241C33]">محله یا منطقه:</label>
                <input
                  type="text"
                  placeholder="مثلاً: صفائیه / سعادت‌آباد"
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="w-full bg-white border border-[#DCE5F2] rounded-xl px-3 py-2 text-xs"
                />
              </div>
            </div>
          )}

          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-3 bg-[#472C70] hover:bg-[#5A3E8C] text-white font-bold rounded-xl text-xs transition-colors shadow-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{isRegister ? (role === 'barber' ? 'ثبت سالن و ورود به پنل مدیریت' : 'تکمیل ثبت‌نام') : 'ورود'}</span>
              <ArrowLeft className="w-4 h-4 text-[#E7D8B9]" />
            </button>
          </div>

          <div className="text-center pt-2 text-[11px] text-[#645B75]">
            {isRegister ? 'قبلاً ثبت‌نام کرده‌اید؟ ' : 'حساب کاربری ندارید؟ '}
            <button
              type="button"
              onClick={() => setIsRegister(!isRegister)}
              className="text-[#472C70] font-bold underline hover:text-[#5A3E8C] cursor-pointer"
            >
              {isRegister ? 'ورود به حساب' : 'ایجاد حساب جدید'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
