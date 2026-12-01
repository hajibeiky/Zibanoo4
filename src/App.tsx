import React, { useState, useEffect, useMemo } from 'react';
import {
  Salon,
  BookingRequest,
  ActiveView,
  ServiceItem,
  UserAccount,
  PortfolioItem
} from './types';
import { INITIAL_SALONS, INITIAL_BOOKINGS, resolveSalonCoordinates } from './data/mockData';
import { Navbar } from './components/common/Navbar';
import { MobileBottomNav } from './components/common/MobileBottomNav';
import { HomeView } from './components/home/HomeView';
import { RoleSelectionView, ACCOUNTS_STORAGE_KEY } from './components/auth/RoleSelectionView';
import { CustomerHomeView } from './components/customer/CustomerHomeView';
import { CustomerProfileView } from './components/profile/CustomerProfileView';
import { SearchView } from './components/search/SearchView';
import { SalonDetailView } from './components/salon/SalonDetailView';
import { CompareView } from './components/compare/CompareView';
import { MyBookingsView } from './components/booking/MyBookingsView';
import { BarberPanelView } from './components/barber/BarberPanelView';
import { BusinessDossierView } from './components/dossier/BusinessDossierView';
import { GenderScopedSalonsView } from './components/salons/GenderScopedSalonsView';
import { BookingModal } from './components/booking/BookingModal';
import { BeautySimulatorModal } from './components/simulator/BeautySimulatorModal';
import { Info, X } from 'lucide-react';

const LOCAL_STORAGE_SALONS_KEY = 'zibano_salons_v1';
const LOCAL_STORAGE_BOOKINGS_KEY = 'zibano_bookings_v1';
const LOCAL_STORAGE_COMPARE_KEY = 'zibano_compare_v1';
const LOCAL_STORAGE_ACCOUNT_KEY = 'zibano_account_v1';

const GUEST_ALLOWED_VIEWS: ActiveView[] = ['home', 'dossier', 'role-select'];
const BARBER_ALLOWED_VIEWS: ActiveView[] = ['barber-panel', 'home', 'dossier'];

export default function App() {
  // Salons state with LocalStorage persistence (safe fallback & coordinate normalization)
  const [salons, setSalons] = useState<Salon[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_SALONS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.map((item: Salon, idx: number) => {
            const coords = resolveSalonCoordinates(item, idx);
            return {
              ...item,
              latitude: coords.lat,
              longitude: coords.lng
            };
          });
        }
      }
    } catch (e) {
      console.warn('LocalStorage error reading salons:', e);
    }
    return INITIAL_SALONS;
  });

  // Bookings state with LocalStorage persistence
  const [bookings, setBookings] = useState<BookingRequest[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_BOOKINGS_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('LocalStorage error reading bookings:', e);
    }
    return INITIAL_BOOKINGS;
  });

  // Compared salons IDs with LocalStorage persistence
  const [comparedSalonIds, setComparedSalonIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_COMPARE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('LocalStorage error reading compare list:', e);
    }
    return [];
  });

  // User account state with LocalStorage persistence
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_ACCOUNT_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('LocalStorage error reading account:', e);
    }
    return null;
  });

  // Active view navigation (start in the appropriate view for restored accounts)
  const [activeView, setActiveView] = useState<ActiveView>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_ACCOUNT_KEY);
      if (saved) {
        const parsed: UserAccount = JSON.parse(saved);
        if (parsed.role === 'barber') return 'barber-panel';
        if (parsed.role === 'customer') return 'customer-home';
      }
    } catch {
      // fallback to home
    }
    return 'home';
  });

  const [lastListingView, setLastListingView] = useState<ActiveView>('customer-home');
  const [selectedSalon, setSelectedSalon] = useState<Salon | null>(null);
  const [accessNotice, setAccessNotice] = useState<string | null>(null);
  const [toastNotice, setToastNotice] = useState<string | null>(null);

  // Search initial filters when jumping from hero or shortcuts
  const [searchFilters, setSearchFilters] = useState<{
    city?: string;
    gender?: 'all' | 'women' | 'men';
    category?: string;
    homeServiceOnly?: boolean;
  }>({});

  // Booking Modal State
  const [bookingModal, setBookingModal] = useState<{
    isOpen: boolean;
    salon: Salon | null;
    preselectedService?: ServiceItem;
  }>({
    isOpen: false,
    salon: null
  });

  // Beauty Simulator Modal State
  const [simulatorModal, setSimulatorModal] = useState<{
    isOpen: boolean;
    salon?: Salon | null;
    preselectedStyle?: PortfolioItem;
  }>({
    isOpen: false
  });

  const showToast = (msg: string) => {
    setToastNotice(msg);
  };

  useEffect(() => {
    if (!toastNotice) return;
    const timer = setTimeout(() => setToastNotice(null), 4500);
    return () => clearTimeout(timer);
  }, [toastNotice]);

  // Save to LocalStorage on changes
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_SALONS_KEY, JSON.stringify(salons));
    } catch (e) {
      console.warn('LocalStorage save salons error:', e);
    }
  }, [salons]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_BOOKINGS_KEY, JSON.stringify(bookings));
    } catch (e) {
      console.warn('LocalStorage save bookings error:', e);
    }
  }, [bookings]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_COMPARE_KEY, JSON.stringify(comparedSalonIds));
    } catch (e) {
      console.warn('LocalStorage save compare error:', e);
    }
  }, [comparedSalonIds]);

  useEffect(() => {
    try {
      if (currentUser) {
        localStorage.setItem(LOCAL_STORAGE_ACCOUNT_KEY, JSON.stringify(currentUser));
      } else {
        localStorage.removeItem(LOCAL_STORAGE_ACCOUNT_KEY);
      }
    } catch (e) {
      console.warn('LocalStorage save account error:', e);
    }
  }, [currentUser]);

  // Strict render/state-level role access normalization
  useEffect(() => {
    if (!currentUser) {
      if (!GUEST_ALLOWED_VIEWS.includes(activeView)) {
        setActiveView('role-select');
      }
      return;
    }

    if (currentUser.role === 'barber') {
      if (!BARBER_ALLOWED_VIEWS.includes(activeView)) {
        setActiveView('barber-panel');
      }
      return;
    }

    if (currentUser.role === 'customer' && activeView === 'barber-panel') {
      setActiveView('customer-home');
    }
  }, [currentUser, activeView]);

  // Strictly isolated customer bookings
  const myBookings = useMemo(() => {
    if (!currentUser || currentUser.role !== 'customer') return [];
    return bookings.filter(
      b => b.customerId === currentUser.id || b.customerPhone === currentUser.phone
    );
  }, [bookings, currentUser]);

  const requireGuestAuth = (customMsg?: string) => {
    setAccessNotice(
      customMsg ||
        'برای دسترسی به جستجو، مقایسه، شبیه‌ساز چهره و رزرو نوبت، ابتدا نقش خود (مشتری یا آرایشگر) را انتخاب و وارد دمو شوید.'
    );
    setActiveView('role-select');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Role-gated Navigation Router
  const handleNavigate = (view: ActiveView, extra?: any) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Guest guard
    if (!currentUser) {
      if (!GUEST_ALLOWED_VIEWS.includes(view)) {
        requireGuestAuth();
        return;
      }
      if (view !== 'role-select') {
        setAccessNotice(null);
      }
      setActiveView(view);
      return;
    }

    // Barber guard
    if (currentUser.role === 'barber') {
      if (!BARBER_ALLOWED_VIEWS.includes(view)) {
        showToast('شما با نقش آرایشگر وارد شده‌اید؛ برای دسترسی به بخش مشتریان، ابتدا از حساب خود خارج شوید.');
        setActiveView('barber-panel');
        return;
      }
      setActiveView(view);
      return;
    }

    // Customer guard
    if (view === 'barber-panel') {
      showToast('دسترسی به پنل مدیریت سالن فقط برای حساب کاربری آرایشگر مجاز است.');
      setActiveView('customer-home');
      return;
    }

    if (view === 'simulator') {
      const preferredSalon =
        salons.find(s => s.gender === currentUser.gender) || salons[0] || null;
      setSimulatorModal({ isOpen: true, salon: preferredSalon });
      return;
    }

    if (view === 'search') {
      setSearchFilters(extra || {});
    }

    if (['customer-home', 'women-salons', 'men-salons', 'search', 'compare'].includes(view)) {
      setLastListingView(view);
    }

    setAccessNotice(null);
    setActiveView(view);
  };

  // Toggle Salon in compare list (max 3) — customer only
  const handleToggleCompare = (salon: Salon) => {
    if (!currentUser) {
      requireGuestAuth('برای مقایسه تطبیقی آرایشگاه‌ها، ابتدا به عنوان مشتری وارد دمو شوید.');
      return;
    }
    if (currentUser.role === 'barber') {
      showToast('امکان مقایسه سالن‌ها فقط در فضای کاربری مشتریان فعال است.');
      return;
    }

    setComparedSalonIds((prev) => {
      if (prev.includes(salon.id)) {
        return prev.filter(id => id !== salon.id);
      }
      if (prev.length >= 3) {
        showToast('حداکثر ۳ آرایشگاه را می‌توانید به طور همزمان مقایسه کنید. لطفاً یکی از موارد قبلی را حذف کنید.');
        return prev;
      }
      return [...prev, salon.id];
    });
  };

  const handleRemoveComparedSalon = (salonId: string) => {
    setComparedSalonIds(prev => prev.filter(id => id !== salonId));
  };

  const handleClearCompareAll = () => {
    setComparedSalonIds([]);
  };

  // Open booking modal — customer only
  const handleOpenBooking = (salon: Salon, preselectedService?: ServiceItem) => {
    if (!currentUser) {
      requireGuestAuth('برای رزرو آنلاین نوبت، ابتدا نقش مشتری را انتخاب و وارد دمو شوید.');
      return;
    }
    if (currentUser.role === 'barber') {
      showToast('برای رزرو نوبت از سالن‌ها، لطفاً با حساب کاربری مشتری وارد شوید.');
      return;
    }

    setBookingModal({
      isOpen: true,
      salon,
      preselectedService
    });
  };

  // Save new booking from modal
  const handleSaveBooking = (newBooking: BookingRequest) => {
    setBookings(prev => [newBooking, ...prev]);
  };

  // Cancel booking by customer (strictly own booking)
  const handleCancelBooking = (bookingId: string) => {
    if (!currentUser || currentUser.role !== 'customer') return;
    setBookings(prev =>
      prev.map(b =>
        b.id === bookingId && (b.customerId === currentUser.id || b.customerPhone === currentUser.phone)
          ? { ...b, status: 'cancelled' }
          : b
      )
    );
  };

  // Barber panel updates (strictly bound to barber's own salonId)
  const handleUpdateSalon = (updated: Salon) => {
    if (currentUser?.role === 'barber' && currentUser.salonId && updated.id !== currentUser.salonId) {
      return;
    }
    setSalons(prev => prev.map(s => (s.id === updated.id ? updated : s)));
    if (selectedSalon?.id === updated.id) {
      setSelectedSalon(updated);
    }
  };

  const handleUpdateBookingStatus = (bookingId: string, status: BookingRequest['status']) => {
    setBookings(prev =>
      prev.map(b => {
        if (b.id !== bookingId) return b;
        if (currentUser?.role === 'barber' && currentUser.salonId && b.salonId !== currentUser.salonId) {
          return b;
        }
        return { ...b, status };
      })
    );
  };

  // Add new registered salon by barber
  const handleRegisterSalon = (newSalon: Salon) => {
    setSalons(prev => [newSalon, ...prev]);
    setSelectedSalon(newSalon);
  };

  // View salon details — customer only
  const handleSelectSalon = (salon: Salon) => {
    if (!currentUser) {
      requireGuestAuth('برای مشاهده جزئیات کامل سالن، لیست قیمت و نمونه‌کارها، ابتدا به عنوان مشتری وارد شوید.');
      return;
    }
    if (currentUser.role === 'barber') {
      showToast('در حال حاضر در نقش آرایشگر هستید؛ برای مشاهده صفحات مشتریان، از حساب خود خارج شوید.');
      return;
    }

    if (['customer-home', 'women-salons', 'men-salons', 'search', 'compare'].includes(activeView)) {
      setLastListingView(activeView);
    }
    setSelectedSalon(salon);
    setActiveView('salon-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Open simulator with optional style — customer only
  const handleOpenSimulator = (item?: PortfolioItem) => {
    if (!currentUser) {
      requireGuestAuth('برای استفاده از شبیه‌ساز هوشمند چهره، ابتدا به عنوان مشتری وارد دمو شوید.');
      return;
    }
    if (currentUser.role === 'barber') {
      showToast('شبیه‌ساز چهره ویژه مشتریان زیبانو است.');
      return;
    }

    setSimulatorModal({
      isOpen: true,
      salon: selectedSalon || salons.find(s => s.gender === currentUser.gender) || salons[0],
      preselectedStyle: item
    });
  };

  const handleChangeCustomerGender = (gender: 'women' | 'men') => {
    if (!currentUser || currentUser.role !== 'customer') return;
    const updated: UserAccount = { ...currentUser, gender };
    setCurrentUser(updated);
    try {
      const raw = localStorage.getItem(ACCOUNTS_STORAGE_KEY);
      if (raw) {
        const list: UserAccount[] = JSON.parse(raw);
        const nextList = list.map(a =>
          a.phone === updated.phone && a.role === 'customer' ? updated : a
        );
        localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(nextList));
      }
    } catch {
      // ignore storage errors
    }
    showToast(gender === 'women' ? 'تجربه کاربری به بخش بانوان تغییر یافت.' : 'تجربه کاربری به بخش آقایان تغییر یافت.');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setComparedSalonIds([]);
    setSelectedSalon(null);
    setAccessNotice(null);
    setBookingModal({ isOpen: false, salon: null });
    setSimulatorModal({ isOpen: false });
    setActiveView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSuccessLogin = (account: UserAccount, newSalon?: Salon) => {
    setAccessNotice(null);
    setCurrentUser(account);
    if (newSalon) {
      handleRegisterSalon(newSalon);
    }
    if (account.role === 'barber') {
      setActiveView('barber-panel');
    } else {
      setActiveView('customer-home');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const comparedSalons = salons.filter(s => comparedSalonIds.includes(s.id));
  const showBottomNav = Boolean(currentUser && activeView !== 'dossier' && activeView !== 'role-select');

  return (
    <div className={`min-h-screen flex flex-col bg-[#FAF8FB] text-[#241C33] ${showBottomNav ? 'pb-16 lg:pb-0' : ''}`}>
      {/* Universal Navbar */}
      <Navbar
        activeView={activeView}
        onNavigate={handleNavigate}
        compareCount={comparedSalonIds.length}
        bookingsCount={myBookings.length}
        currentUser={currentUser}
        onOpenAuth={() => handleNavigate('role-select')}
        onLogout={handleLogout}
        onOpenSimulator={() => handleOpenSimulator()}
      />

      {/* Non-blocking Toast Banner */}
      {toastNotice && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-md bg-white border border-[#D8CCEC] shadow-xl rounded-2xl p-3.5 flex items-center justify-between gap-3 text-xs text-[#241C33]">
          <div className="flex items-center gap-2">
            <Info className="w-4 h-4 text-[#472C70] shrink-0" />
            <span className="font-semibold leading-relaxed">{toastNotice}</span>
          </div>
          <button
            onClick={() => setToastNotice(null)}
            className="p-1 rounded-lg hover:bg-[#F3EEF9] text-[#645B75] cursor-pointer shrink-0"
            aria-label="بستن اعلان"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Main Content View Switcher */}
      <div className="flex-1">
        {activeView === 'home' && (
          <HomeView
            salons={salons}
            onSelectSalon={handleSelectSalon}
            onBookSalon={handleOpenBooking}
            onToggleCompare={handleToggleCompare}
            comparedSalonIds={comparedSalonIds}
            onNavigate={handleNavigate}
          />
        )}

        {activeView === 'role-select' && (
          <RoleSelectionView
            salons={salons}
            accessNotice={accessNotice}
            onSuccessLogin={handleSuccessLogin}
            onBackPublic={() => handleNavigate('home')}
            onOpenDossier={() => handleNavigate('dossier')}
          />
        )}

        {activeView === 'customer-home' && currentUser?.role === 'customer' && (
          <CustomerHomeView
            currentUser={currentUser}
            salons={salons}
            comparedSalonIds={comparedSalonIds}
            myBookingsCount={myBookings.length}
            onSelectSalon={handleSelectSalon}
            onBookSalon={handleOpenBooking}
            onToggleCompare={handleToggleCompare}
            onNavigate={handleNavigate}
            onOpenSimulator={() => handleOpenSimulator()}
          />
        )}

        {activeView === 'customer-profile' && currentUser?.role === 'customer' && (
          <CustomerProfileView
            currentUser={currentUser}
            myBookingsCount={myBookings.length}
            compareCount={comparedSalonIds.length}
            onChangeGenderPreference={handleChangeCustomerGender}
            onNavigate={handleNavigate}
            onLogout={handleLogout}
          />
        )}

        {activeView === 'women-salons' && currentUser?.role === 'customer' && (
          <GenderScopedSalonsView
            gender="women"
            salons={salons}
            onSelectSalon={handleSelectSalon}
            onBookSalon={handleOpenBooking}
            onToggleCompare={handleToggleCompare}
            comparedSalonIds={comparedSalonIds}
            onOpenSimulator={(salon) =>
              setSimulatorModal({ isOpen: true, salon })
            }
          />
        )}

        {activeView === 'men-salons' && currentUser?.role === 'customer' && (
          <GenderScopedSalonsView
            gender="men"
            salons={salons}
            onSelectSalon={handleSelectSalon}
            onBookSalon={handleOpenBooking}
            onToggleCompare={handleToggleCompare}
            comparedSalonIds={comparedSalonIds}
            onOpenSimulator={(salon) =>
              setSimulatorModal({ isOpen: true, salon })
            }
          />
        )}

        {activeView === 'search' && currentUser?.role === 'customer' && (
          <SearchView
            key={JSON.stringify(searchFilters)}
            salons={salons}
            initialFilters={searchFilters}
            onSelectSalon={handleSelectSalon}
            onBookSalon={handleOpenBooking}
            onToggleCompare={handleToggleCompare}
            comparedSalonIds={comparedSalonIds}
          />
        )}

        {activeView === 'salon-detail' && selectedSalon && currentUser?.role === 'customer' && (
          <SalonDetailView
            salon={selectedSalon}
            onBack={() =>
              setActiveView(
                ['women-salons', 'men-salons', 'search', 'compare', 'customer-home'].includes(
                  lastListingView
                )
                  ? lastListingView
                  : 'customer-home'
              )
            }
            onBook={handleOpenBooking}
            onToggleCompare={handleToggleCompare}
            isCompared={comparedSalonIds.includes(selectedSalon.id)}
            onOpenSimulator={handleOpenSimulator}
          />
        )}

        {activeView === 'compare' && currentUser?.role === 'customer' && (
          <CompareView
            comparedSalons={comparedSalons}
            onRemoveSalon={handleRemoveComparedSalon}
            onClearAll={handleClearCompareAll}
            onBook={handleOpenBooking}
            onGoToSearch={() =>
              handleNavigate(currentUser.gender === 'men' ? 'men-salons' : 'women-salons')
            }
            onViewSalon={handleSelectSalon}
          />
        )}

        {activeView === 'my-bookings' && currentUser?.role === 'customer' && (
          <MyBookingsView
            bookings={myBookings}
            onCancelBooking={handleCancelBooking}
            onBookNew={() =>
              handleNavigate(currentUser.gender === 'men' ? 'men-salons' : 'women-salons')
            }
            onExploreSalonsForService={(category) =>
              handleNavigate('search', {
                gender: currentUser.gender || 'all',
                category
              })
            }
          />
        )}

        {activeView === 'barber-panel' && currentUser?.role === 'barber' && (
          <BarberPanelView
            salons={salons}
            lockedSalonId={currentUser.salonId}
            bookings={bookings}
            onUpdateSalon={handleUpdateSalon}
            onUpdateBookingStatus={handleUpdateBookingStatus}
          />
        )}

        {activeView === 'dossier' && (
          <BusinessDossierView
            onGoToMVP={() =>
              handleNavigate(
                currentUser
                  ? currentUser.role === 'barber'
                    ? 'barber-panel'
                    : 'customer-home'
                  : 'home'
              )
            }
          />
        )}
      </div>

      {/* Mobile Capsule Bottom Navigation */}
      <MobileBottomNav
        activeView={activeView}
        currentUser={currentUser}
        compareCount={comparedSalonIds.length}
        bookingsCount={myBookings.length}
        onNavigate={handleNavigate}
      />

      {/* Booking Modal */}
      {bookingModal.isOpen && bookingModal.salon && (
        <BookingModal
          salon={bookingModal.salon}
          preselectedService={bookingModal.preselectedService}
          existingBookings={bookings}
          currentUser={currentUser}
          isOpen={bookingModal.isOpen}
          onClose={() => setBookingModal({ isOpen: false, salon: null })}
          onSaveBooking={handleSaveBooking}
          onViewMyBookings={() => {
            setBookingModal({ isOpen: false, salon: null });
            handleNavigate('my-bookings');
          }}
        />
      )}

      {/* Beauty Simulator Modal */}
      {simulatorModal.isOpen && (
        <BeautySimulatorModal
          isOpen={simulatorModal.isOpen}
          onClose={() => setSimulatorModal({ isOpen: false })}
          salon={simulatorModal.salon}
          salons={salons}
          initialPortfolioItem={simulatorModal.preselectedStyle}
          onBookService={(salon: Salon, service?: ServiceItem) => {
            setSimulatorModal({ isOpen: false });
            handleOpenBooking(salon, service);
          }}
        />
      )}
    </div>
  );
}
