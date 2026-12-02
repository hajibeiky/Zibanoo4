import { toJalaali, toGregorian, jalaaliMonthLength, isValidJalaaliDate } from 'jalaali-js';
import { BookingRequest, Salon } from '../types';

export const PERSIAN_MONTH_NAMES = [
  'فروردین',
  'اردیبهشت',
  'خرداد',
  'تیر',
  'مرداد',
  'شهریور',
  'مهر',
  'آبان',
  'آذر',
  'دی',
  'بهمن',
  'اسفند'
] as const;

export const PERSIAN_WEEKDAYS_SHORT = ['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج'] as const;

export const PERSIAN_WEEKDAYS_FULL = [
  'شنبه',
  'یکشنبه',
  'دوشنبه',
  'سه‌شنبه',
  'چهارشنبه',
  'پنجشنبه',
  'جمعه'
] as const;

const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

export function toPersianDigits(input: string | number): string {
  return String(input).replace(/[0-9]/g, (d) => PERSIAN_DIGITS[Number(d)]);
}

export function toLocalISODate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getTodayLocalIso(): string {
  return toLocalISODate(new Date());
}

export function parseLocalISODate(iso?: string): { gy: number; gm: number; gd: number } | null {
  if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
  const [gy, gm, gd] = iso.split('-').map(Number);
  if (!Number.isFinite(gy) || !Number.isFinite(gm) || !Number.isFinite(gd)) return null;
  if (gm < 1 || gm > 12 || gd < 1 || gd > 31) return null;
  return { gy, gm, gd };
}

export function gregorianIsoToJalali(iso: string): { jy: number; jm: number; jd: number } | null {
  const parsed = parseLocalISODate(iso);
  if (!parsed) return null;
  return toJalaali(parsed.gy, parsed.gm, parsed.gd);
}

export function jalaliToGregorianIso(jy: number, jm: number, jd: number): string {
  const { gy, gm, gd } = toGregorian(jy, jm, jd);
  return `${String(gy).padStart(4, '0')}-${String(gm).padStart(2, '0')}-${String(gd).padStart(2, '0')}`;
}

/**
 * Returns Saturday = 0 ... Friday = 6 matching Iran's Persian week order.
 */
export function getPersianWeekdayIndex(iso: string): number {
  const parsed = parseLocalISODate(iso);
  if (!parsed) return 0;
  const localDate = new Date(parsed.gy, parsed.gm - 1, parsed.gd);
  return (localDate.getDay() + 1) % 7;
}

export function getPersianWeekdayName(iso: string): string {
  return PERSIAN_WEEKDAYS_FULL[getPersianWeekdayIndex(iso)] || 'شنبه';
}

export function formatJalaliDateFull(iso?: string): string {
  if (!iso) return '';
  const j = gregorianIsoToJalali(iso);
  if (!j) return toPersianDigits(iso);
  const weekday = getPersianWeekdayName(iso);
  const monthName = PERSIAN_MONTH_NAMES[j.jm - 1] || '';
  return `${weekday} ${toPersianDigits(j.jd)} ${monthName} ${toPersianDigits(j.jy)}`;
}

export function formatJalaliDayMonth(iso?: string): string {
  if (!iso) return '';
  const j = gregorianIsoToJalali(iso);
  if (!j) return toPersianDigits(iso);
  const monthName = PERSIAN_MONTH_NAMES[j.jm - 1] || '';
  return `${toPersianDigits(j.jd)} ${monthName} ${toPersianDigits(j.jy)}`;
}

export function formatJalaliDateShort(iso?: string): string {
  if (!iso) return '';
  const j = gregorianIsoToJalali(iso);
  if (!j) return toPersianDigits(iso);
  const m = String(j.jm).padStart(2, '0');
  const d = String(j.jd).padStart(2, '0');
  return toPersianDigits(`${j.jy}/${m}/${d}`);
}

export function getJalaliToday(): { jy: number; jm: number; jd: number; iso: string } {
  const iso = getTodayLocalIso();
  const j = gregorianIsoToJalali(iso)!;
  return { ...j, iso };
}

export function prevJalaliMonth(jy: number, jm: number): { jy: number; jm: number } {
  if (jm <= 1) return { jy: jy - 1, jm: 12 };
  return { jy, jm: jm - 1 };
}

export function nextJalaliMonth(jy: number, jm: number): { jy: number; jm: number } {
  if (jm >= 12) return { jy: jy + 1, jm: 1 };
  return { jy, jm: jm + 1 };
}

export interface JalaliCalendarCell {
  jy: number;
  jm: number;
  jd: number;
  iso: string;
  weekdayIndex: number;
  weekdayName: string;
}

/**
 * Generates an RTL Saturday-first calendar grid for a given Jalali year and month.
 * Leading empty slots are `null` so day 1 aligns accurately with its Persian weekday column.
 */
export function getJalaliMonthCells(jy: number, jm: number): (JalaliCalendarCell | null)[] {
  if (!isValidJalaaliDate(jy, jm, 1)) return [];
  const length = jalaaliMonthLength(jy, jm);
  const firstDayIso = jalaliToGregorianIso(jy, jm, 1);
  const leadingEmpty = getPersianWeekdayIndex(firstDayIso);

  const cells: (JalaliCalendarCell | null)[] = [];
  for (let i = 0; i < leadingEmpty; i++) {
    cells.push(null);
  }

  for (let jd = 1; jd <= length; jd++) {
    const iso = jalaliToGregorianIso(jy, jm, jd);
    const weekdayIndex = getPersianWeekdayIndex(iso);
    cells.push({
      jy,
      jm,
      jd,
      iso,
      weekdayIndex,
      weekdayName: PERSIAN_WEEKDAYS_FULL[weekdayIndex]
    });
  }

  return cells;
}

function normalizeDayName(name: string): string {
  return name.replace(/\u200c/g, '').replace(/\s+/g, '').trim();
}

export function isSalonWorkingDay(iso: string, workingDays?: string[]): boolean {
  if (!workingDays || workingDays.length === 0) return true;
  const target = normalizeDayName(getPersianWeekdayName(iso));
  return workingDays.some((day) => normalizeDayName(day) === target);
}

export function getFreeSlotsForDate(
  iso: string,
  salon: Salon,
  existingBookings: BookingRequest[],
  timeSlots: string[]
): string[] {
  if (!isSalonWorkingDay(iso, salon.workingDays)) return [];
  return timeSlots.filter((slot) => {
    const isTaken = existingBookings.some(
      (b) =>
        b.salonId === salon.id &&
        b.date === iso &&
        b.timeSlot === slot &&
        b.status !== 'cancelled' &&
        b.status !== 'rejected'
    );
    const isBlocked = salon.blockedSlots?.some(
      (b) => b.date === iso && b.timeSlot === slot
    );
    return !isTaken && !isBlocked;
  });
}

export function findFirstBookableDate(
  salon: Salon,
  existingBookings: BookingRequest[],
  timeSlots: string[],
  preferTomorrow = true
): string {
  const base = new Date();
  const startOffset = preferTomorrow ? 1 : 0;
  for (let offset = startOffset; offset < 30; offset++) {
    const d = new Date(base);
    d.setDate(base.getDate() + offset);
    const iso = toLocalISODate(d);
    if (getFreeSlotsForDate(iso, salon, existingBookings, timeSlots).length > 0) {
      return iso;
    }
  }
  const fallback = new Date(base);
  fallback.setDate(base.getDate() + startOffset);
  return toLocalISODate(fallback);
}
