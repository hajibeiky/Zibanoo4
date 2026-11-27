import React from 'react';

interface LogoProps {
  className?: string;
  showSlogan?: boolean;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'dark' | 'light';
  theme?: 'shared' | 'women' | 'men';
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  showSlogan = false,
  size = 'md',
  variant = 'dark',
  theme = 'shared'
}) => {
  const iconSizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12'
  };

  const titleSizes = {
    sm: 'text-lg',
    md: 'text-xl sm:text-2xl',
    lg: 'text-3xl'
  };

  const isLight = variant === 'light';

  const badgeGradient =
    theme === 'women'
      ? 'from-[#5B357A] via-[#7A437A] to-[#B76E79]'
      : theme === 'men'
      ? 'from-[#2E3573] via-[#3F3A8F] to-[#5572A8]'
      : 'from-[#472C70] via-[#5A3E8C] to-[#7456A8]';

  const accentStroke =
    theme === 'women'
      ? '#F2DCE0'
      : theme === 'men'
      ? '#DDE6F7'
      : '#E7D8B9';

  const brandInk = isLight
    ? 'text-white'
    : theme === 'men'
    ? 'text-[#2E3573]'
    : theme === 'women'
    ? 'text-[#4D295E]'
    : 'text-[#39225C]';

  const subInk = isLight
    ? 'text-[#E7D8B9]'
    : theme === 'women'
    ? 'text-[#B76E79]'
    : theme === 'men'
    ? 'text-[#4A5699]'
    : 'text-[#8C6A36]';

  return (
    <div className={`flex items-center gap-2.5 select-none ${className}`}>
      {/* Bespoke Luxury Scissors-Inspired ZIBANO Emblem */}
      <div
        className={`relative flex items-center justify-center rounded-2xl bg-gradient-to-br ${badgeGradient} p-1.5 shadow-sm border border-white/25 shrink-0 ${iconSizes[size]}`}
      >
        <svg viewBox="0 0 40 40" fill="none" className="w-full h-full" aria-hidden="true">
          {/* Architectural rounded frame */}
          <rect
            x="2.5"
            y="2.5"
            width="35"
            height="35"
            rx="10"
            stroke={accentStroke}
            strokeOpacity="0.4"
            strokeWidth="1.15"
          />

          {/* Top Z-blade diagonal shimmer subtly connecting blade tips */}
          <path
            d="M12.5 10.5H27.5"
            stroke={accentStroke}
            strokeOpacity="0.45"
            strokeWidth="1.2"
            strokeLinecap="round"
          />

          {/* Left precision shear blade descending into right handle ring */}
          <path
            d="M13 10.5L25.4 25.4"
            stroke="#FFFFFF"
            strokeWidth="2.15"
            strokeLinecap="round"
          />

          {/* Right precision shear blade descending into left handle ring */}
          <path
            d="M27 10.5L14.6 25.4"
            stroke="#FFFFFF"
            strokeWidth="2.15"
            strokeLinecap="round"
          />

          {/* Symmetrical minimalist finger rings */}
          <circle
            cx="13.2"
            cy="28.3"
            r="3.2"
            stroke="#FFFFFF"
            strokeWidth="1.95"
          />
          <circle
            cx="26.8"
            cy="28.3"
            r="3.2"
            stroke="#FFFFFF"
            strokeWidth="1.95"
          />

          {/* Champagne gold precision pivot jewel at blade intersection */}
          <circle
            cx="20"
            cy="18.9"
            r="2.15"
            fill={accentStroke}
          />

          {/* Subtle luxury apex spark */}
          <path
            d="M20 5.8L20.8 7.5L22.5 8.3L20.8 9.1L20 10.8L19.2 9.1L17.5 8.3L19.2 7.5L20 5.8Z"
            fill={accentStroke}
            fillOpacity="0.92"
          />
        </svg>
      </div>

      <div className="flex flex-col leading-tight">
        <div className="flex items-baseline gap-1.5">
          <span className={`font-black tracking-tight ${titleSizes[size]} ${brandInk}`}>
            زیبانو
          </span>
          <span className={`text-[10px] font-bold tracking-[0.14em] uppercase ${subInk}`}>
            ZIBANO
          </span>
        </div>
        {showSlogan && (
          <span className={`text-[10px] sm:text-[11px] font-medium ${isLight ? 'text-purple-100/80' : 'text-[#645B75]'}`}>
            انتخاب آگاهانه، رزرو آسان
          </span>
        )}
      </div>
    </div>
  );
};
