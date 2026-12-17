import React, { useState } from 'react';
import { Logo } from './Logo';
import { ActiveView, UserAccount } from '../../types';
import {
  Sparkles,
  Home,
  Scissors,
  MapPin,
  ArrowLeftRight,
  CalendarCheck,
  Briefcase,
  BookOpen,
  Menu,
  X,
  User,
  LogOut,
  SlidersHorizontal
} from 'lucide-react';

interface NavbarProps {
  activeView: ActiveView;
  onNavigate: (view: ActiveView, extra?: any) => void;
  compareCount: number;
  bookingsCount: number;
  currentUser: UserAccount | null;
  onOpenAuth: () => void;
  onLogout: () => void;
  onOpenSimulator: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeView,
  onNavigate,
  compareCount,
  bookingsCount,
  currentUser,
  onOpenAuth,
  onLogout,
  onOpenSimulator
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isDossier = activeView === 'dossier';
  const isBarber = currentUser?.role === 'barber';
  const isCustomerMen = currentUser?.role === 'customer' && currentUser.gender === 'men';
  const isCustomerWomen = currentUser?.role === 'customer' && currentUser.gender !== 'men';

  const logoTheme: 'shared' | 'women' | 'men' = isBarber || isCustomerMen
    ? 'men'
    : isCustomerWomen
    ? 'women'
    : 'shared';

  const topBarBg = isBarber || isCustomerMen
    ? 'bg-[#2E3573]'
    : isCustomerWomen
    ? 'bg-gradient-to-l from-[#5B357A] to-[#8C4D65]'
    : 'bg-[#472C70]';

  const primaryBtnCls = isBarber || isCustomerMen
    ? 'bg-[#2E3573] hover:bg-[#3F3A8F]'
    : 'bg-[#472C70] hover:bg-[#5A3E8C]';

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#EAE4F2] shadow-xs">
      {/* Top Dual-Mode Academic / MVP Bar */}
      <div className={`${topBarBg} text-white px-4 py-2 border-b border-white/10`}>
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 font-semibold text-[#E7D8B9]">
              <Sparkles className="w-3.5 h-3.5 text-[#E7D8B9]" />
              زیبانو | سامانه هوشمند رزرو و مقایسه آنلاین آرایشگاه
            </span>
            <span className="hidden md:inline text-white/40">|</span>
            <span className="hidden md:inline text-white/80 text-[11px]">
              انتخاب آگاهانه خدمات زنانه، مردانه و در محل
            </span>
          </div>

          <div className="flex items-center gap-1.5 p-0.5 bg-black/15 rounded-xl border border-white/15">
            <button
              onClick={() => onNavigate(currentUser ? (isBarber ? 'barber-panel' : 'customer-home') : 'home')}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
                !isDossier
                  ? 'bg-white text-[#241C33] shadow-xs font-bold'
                  : 'text-white/85 hover:text-white'
              }`}
            >
              سامانه و رزرو آنلاین (MVP)
            </button>
            <button
              onClick={() => onNavigate('dossier')}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                isDossier
                  ? 'bg-white text-[#241C33] shadow-xs font-bold'
                  : 'text-white/85 hover:text-white'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              پرونده تحلیلی کسب‌وکار
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18">
          <div
            onClick={() => onNavigate(currentUser ? (isBarber ? 'barber-panel' : 'customer-home') : 'home')}
            className="cursor-pointer transition-transform hover:scale-[1.01]"
          >
            <Logo showSlogan size="md" theme={logoTheme} />
          </div>

          {/* Desktop Navigation — strictly role-scoped */}
          {!currentUser && (
            <nav className="hidden lg:flex items-center gap-1.5 text-sm font-medium text-[#4E4660]">
              <button
                onClick={() => onNavigate('home')}
                className={`px-3.5 py-2 rounded-xl transition-colors cursor-pointer whitespace-nowrap ${
                  activeView === 'home'
                    ? 'text-[#472C70] font-bold bg-[#F3EEF9]'
                    : 'hover:text-[#472C70] hover:bg-[#FAF8FB]'
                }`}
              >
                صفحه اصلی
              </button>

              <button
                onClick={() => onNavigate('dossier')}
                className={`px-3.5 py-2 rounded-xl transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
                  activeView === 'dossier'
                    ? 'text-[#472C70] font-bold bg-[#F3EEF9]'
                    : 'hover:text-[#472C70] hover:bg-[#FAF8FB]'
                }`}
              >
                <BookOpen className="w-4 h-4 text-[#C8A262]" />
                <span>پرونده تحلیلی کسب‌وکار</span>
              </button>

              <button
                onClick={() => onNavigate('role-select')}
                className={`px-3.5 py-2 rounded-xl transition-colors cursor-pointer whitespace-nowrap ${
                  activeView === 'role-select'
                    ? 'text-[#472C70] font-bold bg-[#F3EEF9]'
                    : 'hover:text-[#472C70] hover:bg-[#FAF8FB]'
                }`}
              >
                ورود به دمو (مشتری / آرایشگر)
              </button>

              <button
                onClick={() => onNavigate('simulator-admin')}
                className={`px-3.5 py-2 rounded-xl transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
                  activeView === 'simulator-admin'
                    ? 'text-[#472C70] font-bold bg-[#F3EEF9]'
                    : 'hover:text-[#472C70] hover:bg-[#FAF8FB]'
                }`}
              >
                <SlidersHorizontal className="w-4 h-4 text-[#C8A262]" />
                <span>مدیریت شبیه‌ساز زیبایی</span>
              </button>
            </nav>
          )}

          {currentUser && !isBarber && (
            <nav className="hidden lg:flex items-center gap-1 text-xs xl:text-sm font-medium text-[#4E4660]">
              <button
                onClick={() => onNavigate('customer-home')}
                className={`px-3 py-2 rounded-xl transition-colors cursor-pointer whitespace-nowrap ${
                  activeView === 'customer-home'
                    ? 'text-[#472C70] font-bold bg-[#F3EEF9]'
                    : 'hover:text-[#472C70] hover:bg-[#FAF8FB]'
                }`}
              >
                خانه کاربری
              </button>

              {!isCustomerMen ? (
                <button
                  onClick={() => onNavigate('women-salons')}
                  className={`px-3 py-2 rounded-xl transition-colors cursor-pointer whitespace-nowrap ${
                    activeView === 'women-salons'
                      ? 'text-[#8C4D65] font-bold bg-[#F9EBEE]'
                      : 'hover:text-[#8C4D65] hover:bg-[#FFF9FA]'
                  }`}
                >
                  آرایشگاه‌های زنانه
                </button>
              ) : (
                <button
                  onClick={() => onNavigate('men-salons')}
                  className={`px-3 py-2 rounded-xl transition-colors cursor-pointer whitespace-nowrap ${
                    activeView === 'men-salons'
                      ? 'text-[#2E3573] font-bold bg-[#EAF0F9]'
                      : 'hover:text-[#2E3573] hover:bg-[#F7F9FC]'
                  }`}
                >
                  آرایشگاه‌های مردانه
                </button>
              )}

              <button
                onClick={onOpenSimulator}
                className="px-3 py-2 rounded-xl transition-colors text-[#472C70] hover:bg-[#F3EEF9] font-bold flex items-center gap-1 cursor-pointer whitespace-nowrap"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#C8A262]" />
                <span>شبیه‌ساز چهره</span>
              </button>

              <button
                onClick={() => onNavigate('search', { homeServiceOnly: true })}
                className="px-3 py-2 rounded-xl transition-colors hover:text-[#472C70] hover:bg-[#FAF8FB] text-[#8C6A36] font-medium cursor-pointer whitespace-nowrap"
              >
                خدمات در محل
              </button>

              <button
                onClick={() => onNavigate('compare')}
                className={`px-3 py-2 rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                  activeView === 'compare'
                    ? 'text-[#472C70] font-bold bg-[#F3EEF9]'
                    : 'hover:text-[#472C70] hover:bg-[#FAF8FB]'
                }`}
              >
                <ArrowLeftRight className="w-4 h-4 text-[#C8A262]" />
                <span>مقایسه</span>
                {compareCount > 0 && (
                  <span className="inline-flex items-center justify-center w-5 h-5 text-[11px] font-bold bg-[#F3EEF9] text-[#472C70] border border-[#D8CCEC] rounded-full tabular-nums">
                    {compareCount}
                  </span>
                )}
              </button>

              <button
                onClick={() => onNavigate('my-bookings')}
                className={`px-3 py-2 rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                  activeView === 'my-bookings'
                    ? 'text-[#472C70] font-bold bg-[#F3EEF9]'
                    : 'hover:text-[#472C70] hover:bg-[#FAF8FB]'
                }`}
              >
                <CalendarCheck className="w-4 h-4 text-[#5A3E8C]" />
                <span>نوبت‌های من</span>
                {bookingsCount > 0 && (
                  <span className="inline-flex items-center justify-center px-1.5 py-0.5 text-[10px] font-bold bg-[#EAF1F9] text-[#2E3573] rounded-md tabular-nums">
                    {bookingsCount}
                  </span>
                )}
              </button>
            </nav>
          )}

          {isBarber && (
            <nav className="hidden lg:flex items-center gap-2 text-sm font-medium text-[#4E4660]">
              <button
                onClick={() => onNavigate('barber-panel')}
                className={`px-3.5 py-2 rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                  activeView === 'barber-panel'
                    ? 'text-[#2E3573] font-bold bg-[#EAF0F9]'
                    : 'hover:text-[#2E3573] hover:bg-[#F7F9FC]'
                }`}
              >
                <Briefcase className="w-4 h-4 text-[#2E3573]" />
                <span>پنل مدیریت سالن</span>
              </button>

              <button
                onClick={() => onNavigate('home')}
                className={`px-3.5 py-2 rounded-xl transition-colors cursor-pointer whitespace-nowrap ${
                  activeView === 'home'
                    ? 'text-[#2E3573] font-bold bg-[#EAF0F9]'
                    : 'hover:text-[#2E3573] hover:bg-[#F7F9FC]'
                }`}
              >
                صفحه معرفی زیبانو
              </button>

              <button
                onClick={() => onNavigate('dossier')}
                className={`px-3.5 py-2 rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                  activeView === 'dossier'
                    ? 'text-[#2E3573] font-bold bg-[#EAF0F9]'
                    : 'hover:text-[#2E3573] hover:bg-[#F7F9FC]'
                }`}
              >
                <BookOpen className="w-4 h-4 text-[#C8A262]" />
                <span>پرونده تحلیلی</span>
              </button>
            </nav>
          )}

          {/* Desktop Right Action Controls */}
          <div className="hidden lg:flex items-center gap-2.5">
            {currentUser ? (
              <div className="flex items-center gap-2 bg-[#FAF8FB] border border-[#EAE4F2] px-3 py-1.5 rounded-2xl text-xs">
                <button
                  onClick={() => onNavigate(isBarber ? 'barber-panel' : 'customer-profile')}
                  className="flex items-center gap-2 text-right cursor-pointer"
                >
                  <div
                    className={`w-7 h-7 rounded-full text-white flex items-center justify-center font-bold text-xs ${
                      isBarber || isCustomerMen ? 'bg-[#2E3573]' : 'bg-[#B76E79]'
                    }`}
                  >
                    {isBarber ? 'آ' : 'م'}
                  </div>
                  <div>
                    <span className="font-bold text-[#241C33] block">
                      {currentUser.fullName || currentUser.name}
                    </span>
                    <span className="text-[10px] text-[#645B75]">
                      {isBarber
                        ? 'آرایشگر / صاحب سالن'
                        : isCustomerMen
                        ? 'مشتری · آقایان'
                        : 'مشتری · بانوان'}
                    </span>
                  </div>
                </button>
                <button
                  onClick={onLogout}
                  title="خروج از حساب"
                  className="p-1.5 hover:text-rose-600 text-[#8E84A1] transition-colors mr-1 cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenAuth}
                className="px-4 py-2 text-xs font-bold text-[#472C70] bg-[#F3EEF9] hover:bg-[#EAE1F5] border border-[#D8CCEC] rounded-xl transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <User className="w-3.5 h-3.5" />
                <span>ورود به دمو / ثبت‌نام</span>
              </button>
            )}

            {!isBarber && (
              <button
                onClick={() => onNavigate(currentUser ? 'search' : 'role-select')}
                className={`px-4 py-2 text-xs font-bold text-white ${primaryBtnCls} rounded-xl shadow-xs transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap`}
              >
                <Scissors className="w-3.5 h-3.5 text-[#E7D8B9]" />
                <span>{currentUser ? 'جستجوی آرایشگاه' : 'ورود و شروع رزرو'}</span>
              </button>
            )}
          </div>

          {/* Mobile Header Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            {currentUser && !isBarber && (
              <button
                onClick={() => onNavigate('compare')}
                className="p-2 text-[#4E4660] hover:text-[#472C70] relative cursor-pointer"
                aria-label="مقایسه"
              >
                <ArrowLeftRight className="w-5 h-5" />
                {compareCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 text-[10px] font-bold bg-[#472C70] text-white rounded-full flex items-center justify-center tabular-nums">
                    {compareCount}
                  </span>
                )}
              </button>
            )}

            {!currentUser && (
              <button
                onClick={onOpenAuth}
                className="px-3 py-1.5 rounded-xl bg-[#472C70] text-white text-[11px] font-bold cursor-pointer whitespace-nowrap"
              >
                ورود به دمو
              </button>
            )}

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-[#4E4660] hover:bg-[#F3EEF9] cursor-pointer"
              aria-label="منو"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#EAE4F2] bg-white px-4 pt-3 pb-6 space-y-2">
          <div className="p-3 rounded-2xl bg-[#FAF8FB] border border-[#EAE4F2] mb-2 flex items-center justify-between">
            {currentUser ? (
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center gap-2 text-xs">
                  <div
                    className={`w-7 h-7 rounded-full text-white flex items-center justify-center font-bold text-xs ${
                      isBarber || isCustomerMen ? 'bg-[#2E3573]' : 'bg-[#B76E79]'
                    }`}
                  >
                    {isBarber ? 'آ' : 'م'}
                  </div>
                  <div>
                    <span className="font-bold text-[#241C33] block">
                      {currentUser.fullName || currentUser.name}
                    </span>
                    <span className="text-[10px] text-[#645B75]">
                      {currentUser.phone} ({isBarber ? 'آرایشگر' : isCustomerMen ? 'مشتری آقایان' : 'مشتری بانوان'})
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => {
                    onLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="px-2.5 py-1 text-xs text-rose-600 font-bold hover:bg-rose-50 rounded-lg flex items-center gap-1 cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  خروج
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAuth();
                }}
                className="w-full py-2.5 bg-[#472C70] text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
              >
                <User className="w-4 h-4 text-[#E7D8B9]" />
                ورود به دمو / انتخاب نقش (مشتری یا آرایشگر)
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2 pb-3 border-b border-[#EAE4F2]">
            <button
              onClick={() => {
                onNavigate(currentUser ? (isBarber ? 'barber-panel' : 'customer-home') : 'home');
                setMobileMenuOpen(false);
              }}
              className="p-2.5 rounded-xl text-xs font-bold bg-[#F3EEF9] text-[#472C70] text-center cursor-pointer"
            >
              محیط اصلی (MVP)
            </button>
            <button
              onClick={() => {
                onNavigate('dossier');
                setMobileMenuOpen(false);
              }}
              className="p-2.5 rounded-xl text-xs font-bold bg-[#EAF1F9] text-[#2E3573] text-center flex items-center justify-center gap-1 cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              پرونده تحلیلی
            </button>
          </div>

          {!currentUser && (
            <>
              <button
                onClick={() => {
                  onNavigate('home');
                  setMobileMenuOpen(false);
                }}
                className="w-full text-right py-2.5 px-3 rounded-xl text-sm font-medium hover:bg-[#FAF8FB] flex items-center gap-2 cursor-pointer"
              >
                <Home className="w-4 h-4 text-[#472C70]" />
                صفحه معرفی زیبانو
              </button>
              <button
                onClick={() => {
                  onNavigate('role-select');
                  setMobileMenuOpen(false);
                }}
                className="w-full text-right py-2.5 px-3 rounded-xl text-sm font-bold text-[#472C70] bg-[#F3EEF9] flex items-center gap-2 cursor-pointer"
              >
                <User className="w-4 h-4" />
                ورود به دمو (انتخاب نقش)
              </button>
              <button
                onClick={() => {
                  onNavigate('simulator-admin');
                  setMobileMenuOpen(false);
                }}
                className="w-full text-right py-2.5 px-3 rounded-xl text-sm font-medium text-[#472C70] hover:bg-[#FAF8FB] flex items-center gap-2 cursor-pointer"
              >
                <SlidersHorizontal className="w-4 h-4 text-[#C8A262]" />
                مدیریت شبیه‌ساز زیبایی
              </button>
            </>
          )}

          {currentUser && !isBarber && (
            <>
              <button
                onClick={() => {
                  onNavigate('customer-home');
                  setMobileMenuOpen(false);
                }}
                className="w-full text-right py-2 px-3 rounded-xl text-sm font-medium hover:bg-[#FAF8FB] flex items-center gap-2 cursor-pointer"
              >
                <Home className="w-4 h-4 text-[#472C70]" />
                خانه کاربری
              </button>

              {!isCustomerMen ? (
                <button
                  onClick={() => {
                    onNavigate('women-salons');
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-right py-2 px-3 rounded-xl text-sm font-medium hover:bg-[#FFF9FA] text-[#8C4D65] flex items-center gap-2 cursor-pointer"
                >
                  <Scissors className="w-4 h-4 text-[#B76E79]" />
                  آرایشگاه‌های زنانه
                </button>
              ) : (
                <button
                  onClick={() => {
                    onNavigate('men-salons');
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-right py-2 px-3 rounded-xl text-sm font-medium hover:bg-[#F7F9FC] text-[#2E3573] flex items-center gap-2 cursor-pointer"
                >
                  <Scissors className="w-4 h-4 text-[#2E3573]" />
                  آرایشگاه‌های مردانه
                </button>
              )}

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSimulator();
                }}
                className="w-full text-right py-2 px-3 rounded-xl text-sm font-bold text-[#472C70] bg-[#F3EEF9]/70 hover:bg-[#F3EEF9] flex items-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#C8A262]" />
                شبیه‌ساز زیبایی چهره
              </button>

              <button
                onClick={() => {
                  onNavigate('search', { homeServiceOnly: true });
                  setMobileMenuOpen(false);
                }}
                className="w-full text-right py-2 px-3 rounded-xl text-sm font-medium hover:bg-[#FAF8FB] flex items-center gap-2 text-[#8C6A36] cursor-pointer"
              >
                <MapPin className="w-4 h-4 text-[#C8A262]" />
                خدمات زیبایی در محل
              </button>

              <button
                onClick={() => {
                  onNavigate('compare');
                  setMobileMenuOpen(false);
                }}
                className="w-full text-right py-2 px-3 rounded-xl text-sm font-medium hover:bg-[#FAF8FB] flex items-center justify-between cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <ArrowLeftRight className="w-4 h-4 text-[#C8A262]" />
                  لیست مقایسه آرایشگاه‌ها
                </span>
                {compareCount > 0 && (
                  <span className="text-xs bg-[#F3EEF9] text-[#472C70] px-2 py-0.5 rounded-full font-bold tabular-nums">
                    {compareCount}
                  </span>
                )}
              </button>

              <button
                onClick={() => {
                  onNavigate('my-bookings');
                  setMobileMenuOpen(false);
                }}
                className="w-full text-right py-2 px-3 rounded-xl text-sm font-medium hover:bg-[#FAF8FB] flex items-center justify-between cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <CalendarCheck className="w-4 h-4 text-[#5A3E8C]" />
                  نوبت‌ها و رهگیری رزرو
                </span>
                {bookingsCount > 0 && (
                  <span className="text-xs bg-[#EAF1F9] text-[#2E3573] px-2 py-0.5 rounded-full font-bold tabular-nums">
                    {bookingsCount}
                  </span>
                )}
              </button>

              <button
                onClick={() => {
                  onNavigate('customer-profile');
                  setMobileMenuOpen(false);
                }}
                className="w-full text-right py-2 px-3 rounded-xl text-sm font-medium hover:bg-[#FAF8FB] flex items-center gap-2 cursor-pointer"
              >
                <User className="w-4 h-4 text-[#5A3E8C]" />
                پروفایل کاربری من
              </button>
            </>
          )}

          {isBarber && (
            <button
              onClick={() => {
                onNavigate('barber-panel');
                setMobileMenuOpen(false);
              }}
              className="w-full text-right py-2.5 px-3 rounded-xl text-sm font-bold text-[#2E3573] bg-[#EAF0F9] flex items-center gap-2 cursor-pointer"
            >
              <Briefcase className="w-4 h-4" />
              پنل مدیریت اختصاصی سالن
            </button>
          )}
        </div>
      )}
    </header>
  );
};
