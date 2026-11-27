import React from 'react';
import { ActiveView, UserAccount } from '../../types';
import {
  Home,
  Scissors,
  ArrowLeftRight,
  CalendarCheck,
  User,
  Briefcase
} from 'lucide-react';

interface MobileBottomNavProps {
  activeView: ActiveView;
  currentUser: UserAccount | null;
  compareCount: number;
  bookingsCount: number;
  onNavigate: (view: ActiveView) => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeView,
  currentUser,
  compareCount,
  bookingsCount,
  onNavigate
}) => {
  if (!currentUser || activeView === 'dossier' || activeView === 'role-select') {
    return null;
  }

  const isMen = currentUser.role === 'customer' && currentUser.gender === 'men';
  const activeColor =
    currentUser.role === 'barber' || isMen ? 'bg-[#2E3573] text-white' : 'bg-[#B76E79] text-white';
  const mutedColor = 'text-[#645B75] hover:text-[#241C33]';

  if (currentUser.role === 'barber') {
    return (
      <nav
        aria-label="ناوبری سریع موبایل آرایشگر"
        className="lg:hidden fixed bottom-3 right-3 left-3 z-40 max-w-md mx-auto bg-white/95 backdrop-blur-md border border-[#DCE5F2] rounded-full shadow-lg px-3 py-1.5 flex items-center justify-around"
      >
        <button
          onClick={() => onNavigate('barber-panel')}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
            activeView === 'barber-panel' ? activeColor : mutedColor
          }`}
        >
          <Briefcase className="w-4 h-4" />
          <span>داشبورد سالن</span>
        </button>

        <button
          onClick={() => onNavigate('home')}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
            activeView === 'home' ? activeColor : mutedColor
          }`}
        >
          <Home className="w-4 h-4" />
          <span>معرفی زیبانو</span>
        </button>
      </nav>
    );
  }

  const salonsTarget: ActiveView = isMen ? 'men-salons' : 'women-salons';

  const tabs: {
    id: ActiveView;
    label: string;
    icon: React.ReactNode;
    badge?: number;
  }[] = [
    { id: 'customer-home', label: 'خانه', icon: <Home className="w-4 h-4" /> },
    { id: salonsTarget, label: 'سالن‌ها', icon: <Scissors className="w-4 h-4" /> },
    { id: 'compare', label: 'مقایسه', icon: <ArrowLeftRight className="w-4 h-4" />, badge: compareCount },
    { id: 'my-bookings', label: 'نوبت‌ها', icon: <CalendarCheck className="w-4 h-4" />, badge: bookingsCount },
    { id: 'customer-profile', label: 'پروفایل', icon: <User className="w-4 h-4" /> }
  ];

  return (
    <nav
      aria-label="ناوبری پایین موبایل"
      className="lg:hidden fixed bottom-3 right-3 left-3 z-40 max-w-md mx-auto bg-white/95 backdrop-blur-md border border-[#EAE4F2] rounded-full shadow-lg px-2 py-1.5 flex items-center justify-between"
    >
      {tabs.map((tab) => {
        const isActive =
          activeView === tab.id ||
          (tab.id === salonsTarget && (activeView === 'women-salons' || activeView === 'men-salons' || activeView === 'search'));
        return (
          <button
            key={tab.id}
            onClick={() => onNavigate(tab.id)}
            className={`relative flex items-center justify-center gap-1 px-2.5 py-2 rounded-full text-[11px] font-bold transition-all cursor-pointer whitespace-nowrap ${
              isActive ? activeColor : mutedColor
            }`}
          >
            {tab.icon}
            <span className={isActive ? 'inline' : 'hidden sm:inline'}>{tab.label}</span>
            {typeof tab.badge === 'number' && tab.badge > 0 && !isActive && (
              <span className="absolute -top-0.5 -left-0.5 min-w-[16px] h-4 px-1 rounded-full bg-[#472C70] text-white text-[9px] font-bold flex items-center justify-center tabular-nums">
                {tab.badge}
              </span>
            )}
          </button>
        );
      })}
    </nav>
  );
};
