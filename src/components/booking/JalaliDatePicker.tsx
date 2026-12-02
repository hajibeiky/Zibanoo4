import React, { useState, useEffect, useMemo } from 'react';
import { ChevronRight, ChevronLeft, Calendar as CalendarIcon } from 'lucide-react';
import {
  PERSIAN_MONTH_NAMES,
  PERSIAN_WEEKDAYS_SHORT,
  toPersianDigits,
  gregorianIsoToJalali,
  getJalaliToday,
  prevJalaliMonth,
  nextJalaliMonth,
  getJalaliMonthCells,
  formatJalaliDateFull,
  isSalonWorkingDay
} from '../../utils/jalaliCalendar';

interface JalaliDatePickerProps {
  value: string; // YYYY-MM-DD (Gregorian canonical key)
  onChange: (isoDate: string) => void;
  gender?: 'women' | 'men' | 'both';
  workingDays?: string[];
  getAvailableSlotCount?: (isoDate: string) => number;
  disablePast?: boolean;
  compact?: boolean;
}

export const JalaliDatePicker: React.FC<JalaliDatePickerProps> = ({
  value,
  onChange,
  gender = 'women',
  workingDays,
  getAvailableSlotCount,
  disablePast = true,
  compact = false
}) => {
  const today = useMemo(() => getJalaliToday(), []);
  const selectedJ = useMemo(() => gregorianIsoToJalali(value) || today, [value, today]);

  const [viewYear, setViewYear] = useState<number>(selectedJ.jy);
  const [viewMonth, setViewMonth] = useState<number>(selectedJ.jm);

  useEffect(() => {
    const target = gregorianIsoToJalali(value);
    if (target) {
      setViewYear(target.jy);
      setViewMonth(target.jm);
    }
  }, [value]);

  const isMen = gender === 'men';
  const activeBg = isMen
    ? 'bg-[#2E3573] text-white border-[#2E3573] shadow-xs'
    : 'bg-[#5B357A] text-white border-[#5B357A] shadow-xs';
  const accentText = isMen ? 'text-[#2E3573]' : 'text-[#5B357A]';
  const hoverBorder = isMen
    ? 'hover:border-[#2E3573]/40 hover:bg-[#EAF0F9]/50'
    : 'hover:border-[#5B357A]/40 hover:bg-[#F3EEF9]/50';

  const cells = useMemo(() => getJalaliMonthCells(viewYear, viewMonth), [viewYear, viewMonth]);

  const isAtCurrentOrEarlierMonth =
    disablePast &&
    (viewYear < today.jy || (viewYear === today.jy && viewMonth <= today.jm));

  const handlePrevMonth = () => {
    if (isAtCurrentOrEarlierMonth) return;
    const prev = prevJalaliMonth(viewYear, viewMonth);
    setViewYear(prev.jy);
    setViewMonth(prev.jm);
  };

  const handleNextMonth = () => {
    const next = nextJalaliMonth(viewYear, viewMonth);
    setViewYear(next.jy);
    setViewMonth(next.jm);
  };

  const handleJumpToday = () => {
    setViewYear(today.jy);
    setViewMonth(today.jm);
  };

  return (
    <div
      dir="rtl"
      data-testid="jalali-date-picker"
      className={`bg-[#FAF8FB] border border-[#E5DFF0] rounded-2xl ${
        compact ? 'p-3 space-y-2.5' : 'p-3.5 sm:p-4 space-y-3'
      }`}
    >
      {/* Month & Year Navigation Header */}
      <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#EAE4F2]">
        <button
          type="button"
          onClick={handlePrevMonth}
          disabled={isAtCurrentOrEarlierMonth}
          aria-label="ماه قبل"
          title="ماه قبل"
          className={`p-1.5 rounded-xl border transition-colors ${
            isAtCurrentOrEarlierMonth
              ? 'opacity-35 border-transparent text-[#8E84A1] cursor-not-allowed'
              : 'border-[#EAE4F2] bg-white hover:bg-[#F3EEF9] text-[#4E4660] cursor-pointer'
          }`}
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2">
          <span
            data-testid="jalali-month-label"
            className="font-extrabold text-xs sm:text-sm text-[#241C33] tabular-nums"
          >
            {PERSIAN_MONTH_NAMES[viewMonth - 1]} {toPersianDigits(viewYear)}
          </span>
          {(viewYear !== today.jy || viewMonth !== today.jm) && (
            <button
              type="button"
              onClick={handleJumpToday}
              className={`text-[10px] font-bold px-2 py-0.5 rounded-lg bg-white border border-[#EAE4F2] ${accentText} hover:bg-[#F3EEF9] cursor-pointer`}
            >
              امروز
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={handleNextMonth}
          aria-label="ماه بعد"
          title="ماه بعد"
          className="p-1.5 rounded-xl border border-[#EAE4F2] bg-white hover:bg-[#F3EEF9] text-[#4E4660] transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
      </div>

      {/* Persian Weekday Header (Saturday -> Friday) */}
      <div className="grid grid-cols-7 gap-1 text-center">
        {PERSIAN_WEEKDAYS_SHORT.map((wd, idx) => (
          <div
            key={wd}
            className={`text-[11px] font-bold py-1 ${
              idx === 6 ? 'text-rose-500/80' : 'text-[#8E84A1]'
            }`}
          >
            {wd}
          </div>
        ))}
      </div>

      {/* Days Grid */}
      <div className="grid grid-cols-7 gap-1">
        {cells.map((cell, index) => {
          if (!cell) {
            return <div key={`empty-${index}`} className="h-9 sm:h-10" aria-hidden="true" />;
          }

          const isPast = disablePast && cell.iso < today.iso;
          const isWorking = isSalonWorkingDay(cell.iso, workingDays);
          const availableCount =
            !isPast && isWorking && getAvailableSlotCount
              ? getAvailableSlotCount(cell.iso)
              : undefined;
          const isFull = availableCount !== undefined && availableCount === 0;
          const isDisabled = isPast || !isWorking || isFull;
          const isSelected = value === cell.iso;
          const isToday = cell.iso === today.iso;

          let disabledReason = '';
          if (isPast) disabledReason = 'تاریخ گذشته غیرقابل انتخاب است';
          else if (!isWorking) disabledReason = 'روز تعطیل / غیرکاری سالن';
          else if (isFull) disabledReason = 'تمام سانس‌های این روز تکمیل یا مسدود است';

          return (
            <button
              key={cell.iso}
              type="button"
              disabled={isDisabled}
              aria-disabled={isDisabled}
              aria-label={`${cell.weekdayName} ${toPersianDigits(cell.jd)} ${
                PERSIAN_MONTH_NAMES[cell.jm - 1]
              } ${toPersianDigits(cell.jy)}${disabledReason ? ` (${disabledReason})` : ''}`}
              title={disabledReason || `${cell.weekdayName} ${toPersianDigits(cell.jd)} ${PERSIAN_MONTH_NAMES[cell.jm - 1]}`}
              data-date={cell.iso}
              data-jalali={`${cell.jy}/${String(cell.jm).padStart(2, '0')}/${String(cell.jd).padStart(2, '0')}`}
              onClick={() => {
                if (!isDisabled) onChange(cell.iso);
              }}
              className={`relative ${
                compact ? 'h-8' : 'h-10 sm:h-11'
              } rounded-xl border text-center flex flex-col items-center justify-center transition-all ${
                isDisabled
                  ? 'bg-[#F4F0F8]/60 border-transparent text-[#B9B0C9] cursor-not-allowed opacity-55'
                  : isSelected
                  ? `${activeBg} font-black cursor-pointer`
                  : isToday
                  ? `bg-[#F7F1E5] border-[#C8A262] text-[#6D4E1D] font-extrabold ${hoverBorder} cursor-pointer`
                  : `bg-white border-[#EAE4F2] text-[#241C33] font-bold ${hoverBorder} cursor-pointer`
              }`}
            >
              <span className="text-xs leading-none tabular-nums">
                {toPersianDigits(cell.jd)}
              </span>

              {!compact && isToday && !isSelected && (
                <span className="text-[8px] leading-none text-[#8C6A36] font-bold mt-0.5">
                  امروز
                </span>
              )}
              {!compact && !isPast && !isWorking && (
                <span className="text-[8px] leading-none text-rose-400 font-semibold mt-0.5">
                  تعطیل
                </span>
              )}
              {!compact && !isPast && isWorking && isFull && (
                <span className="text-[8px] leading-none text-rose-400 font-semibold mt-0.5">
                  تکمیل
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Selected Date & Legend Footer */}
      {!compact && (
        <div className="pt-2 border-t border-[#EAE4F2] flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <div className="flex items-center gap-1.5 text-[#241C33] font-bold">
            <CalendarIcon className={`w-3.5 h-3.5 ${accentText}`} />
            <span data-testid="selected-jalali-display">
              {value ? formatJalaliDateFull(value) : 'انتخاب نشده'}
            </span>
          </div>

          <div className="flex items-center gap-3 text-[10px] text-[#645B75]">
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#F7F1E5] border border-[#C8A262]" />
              امروز
            </span>
            <span className="inline-flex items-center gap-1">
              <span
                className={`w-2.5 h-2.5 rounded-sm ${
                  isMen ? 'bg-[#2E3573]' : 'bg-[#5B357A]'
                }`}
              />
              انتخاب‌شده
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#F4F0F8] border border-[#D8CCEC]" />
              تعطیل / گذشته
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
