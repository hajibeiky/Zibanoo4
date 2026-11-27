import React from 'react';
import { UserAccount, ActiveView } from '../../types';
import {
  User,
  Phone,
  CalendarCheck,
  ArrowLeftRight,
  LogOut,
  Sparkles,
  Scissors,
  ShieldCheck,
  ArrowLeft
} from 'lucide-react';

interface CustomerProfileViewProps {
  currentUser: UserAccount;
  myBookingsCount: number;
  compareCount: number;
  onChangeGenderPreference: (gender: 'women' | 'men') => void;
  onNavigate: (view: ActiveView) => void;
  onLogout: () => void;
}

export const CustomerProfileView: React.FC<CustomerProfileViewProps> = ({
  currentUser,
  myBookingsCount,
  compareCount,
  onChangeGenderPreference,
  onNavigate,
  onLogout
}) => {
  const isMen = currentUser.gender === 'men';

  return (
    <div
      className={`min-h-[calc(100vh-120px)] py-8 px-4 sm:px-6 lg:px-8 ${
        isMen ? 'bg-[#F7F9FC]' : 'bg-[#FFF9FA]'
      }`}
    >
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Profile Header Card */}
        <div
          className={`rounded-3xl p-6 sm:p-8 text-white shadow-sm ${
            isMen
              ? 'bg-gradient-to-l from-[#2E3573] via-[#3F3A8F] to-[#5572A8]'
              : 'bg-gradient-to-l from-[#5B357A] via-[#7A437A] to-[#B76E79]'
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-white/15 backdrop-blur-xs border border-white/25 flex items-center justify-center text-2xl font-black">
                {(currentUser.fullName || currentUser.name)[0]}
              </div>
              <div className="space-y-1">
                <span className="text-[11px] font-semibold text-[#E7D8B9]">
                  حساب کاربری مشتری زیبانو
                </span>
                <h1 className="text-xl sm:text-2xl font-black">
                  {currentUser.fullName || currentUser.name}
                </h1>
                <div className="flex items-center gap-2 text-xs text-white/85 tabular-nums">
                  <Phone className="w-3.5 h-3.5" />
                  <span dir="ltr">{currentUser.phone}</span>
                </div>
              </div>
            </div>

            <button
              onClick={onLogout}
              className="self-start sm:self-auto px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>خروج از حساب</span>
            </button>
          </div>
        </div>

        {/* Summary Metrics */}
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => onNavigate('my-bookings')}
            className="bg-white rounded-2xl border border-[#EAE4F2] p-5 text-right hover:shadow-sm transition-shadow cursor-pointer space-y-2"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#645B75]">نوبت‌های ثبت‌شده من</span>
              <CalendarCheck className={`w-5 h-5 ${isMen ? 'text-[#2E3573]' : 'text-[#B76E79]'}`} />
            </div>
            <div className="text-2xl font-black text-[#241C33] tabular-nums">{myBookingsCount}</div>
            <div className="text-[11px] font-semibold text-[#5A3E8C] flex items-center gap-1">
              <span>مشاهده تاریخچه نوبت‌ها</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </div>
          </button>

          <button
            onClick={() => onNavigate('compare')}
            className="bg-white rounded-2xl border border-[#EAE4F2] p-5 text-right hover:shadow-sm transition-shadow cursor-pointer space-y-2"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#645B75]">لیست مقایسه سالن‌ها</span>
              <ArrowLeftRight className={`w-5 h-5 ${isMen ? 'text-[#2E3573]' : 'text-[#B76E79]'}`} />
            </div>
            <div className="text-2xl font-black text-[#241C33] tabular-nums">{compareCount}</div>
            <div className="text-[11px] font-semibold text-[#5A3E8C] flex items-center gap-1">
              <span>باز کردن جدول مقایسه</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </div>
          </button>
        </div>

        {/* Preferred Experience Switcher */}
        <div className="bg-white rounded-3xl border border-[#EAE4F2] p-6 space-y-4">
          <div>
            <h2 className="text-base font-extrabold text-[#241C33]">بخش و تم تجربه کاربری</h2>
            <p className="text-xs text-[#645B75] mt-0.5">
              می‌توانید بخش پیش‌فرض خود را بین سالن‌های بانوان و آقایان تغییر دهید.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              onClick={() => onChangeGenderPreference('women')}
              className={`p-4 rounded-2xl border text-right transition-all cursor-pointer ${
                !isMen
                  ? 'bg-[#F9EBEE] border-[#B76E79] text-[#5B357A] font-bold shadow-xs'
                  : 'bg-[#FAF8FB] border-[#E5DFF0] text-[#645B75] hover:bg-white'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-extrabold">بخش زیبایی بانوان</span>
                <Scissors className="w-4 h-4 text-[#B76E79]" />
              </div>
              <p className="text-[11px] opacity-80 mt-1">
                پیشنهاد سالن‌های رنگ و لایت، میکاپ، کراتین و خدمات در محل بانوان
              </p>
            </button>

            <button
              onClick={() => onChangeGenderPreference('men')}
              className={`p-4 rounded-2xl border text-right transition-all cursor-pointer ${
                isMen
                  ? 'bg-[#EAF0F9] border-[#2E3573] text-[#2E3573] font-bold shadow-xs'
                  : 'bg-[#FAF8FB] border-[#E5DFF0] text-[#645B75] hover:bg-white'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-extrabold">بخش پیرایش آقایان</span>
                <Scissors className="w-4 h-4 text-[#2E3573]" />
              </div>
              <p className="text-[11px] opacity-80 mt-1">
                پیشنهاد استودیوهای گرومینگ، هیرکات، اصلاح ریش و فیشیال آقایان
              </p>
            </button>
          </div>
        </div>

        {/* Quick Shortcuts */}
        <div className="bg-white rounded-3xl border border-[#EAE4F2] p-5 flex flex-wrap items-center justify-between gap-3 text-xs">
          <button
            onClick={() => onNavigate(isMen ? 'men-salons' : 'women-salons')}
            className={`px-4 py-2.5 rounded-xl font-bold text-white flex items-center gap-1.5 cursor-pointer ${
              isMen ? 'bg-[#2E3573] hover:bg-[#3F3A8F]' : 'bg-[#5B357A] hover:bg-[#472C70]'
            }`}
          >
            <Scissors className="w-4 h-4 text-[#E7D8B9]" />
            <span>{isMen ? 'مشاهده آرایشگاه‌های آقایان' : 'مشاهده سالن‌های بانوان'}</span>
          </button>

          <button
            onClick={() => onNavigate('simulator')}
            className="px-4 py-2.5 rounded-xl bg-[#F3EEF9] text-[#472C70] hover:bg-[#EAE1F5] font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-[#C8A262]" />
            <span>باز کردن شبیه‌ساز چهره</span>
          </button>
        </div>

        {/* Client-side persistence disclaimer */}
        <div className="p-3.5 rounded-2xl bg-white/80 border border-[#EAE4F2] text-[11px] text-[#645B75] flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#5A3E8C] shrink-0" />
          <span>
            نوبت‌های نمایش‌داده‌شده در حساب شما صرفاً متعلق به همین شماره موبایل و شناسه کاربری در مرورگر فعلی هستند.
          </span>
        </div>
      </div>
    </div>
  );
};
