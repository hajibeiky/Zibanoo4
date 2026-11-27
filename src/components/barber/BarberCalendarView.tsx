import React, { useState } from 'react';
import { BookingRequest, Salon } from '../../types';
import {
  Calendar,
  Clock,
  CheckCircle,
  ChevronRight,
  ChevronLeft,
  Home,
  Check,
  X
} from 'lucide-react';
import { TIME_SLOTS } from '../../data/mockData';

interface BarberCalendarViewProps {
  salon: Salon;
  bookings: BookingRequest[];
  onUpdateBookingStatus: (bookingId: string, status: BookingRequest['status']) => void;
  onToggleBlockSlot: (date: string, timeSlot: string) => void;
}

export const BarberCalendarView: React.FC<BarberCalendarViewProps> = ({
  salon,
  bookings,
  onUpdateBookingStatus,
  onToggleBlockSlot
}) => {
  const today = new Date();
  const [currentYear, setCurrentYear] = useState<number>(today.getFullYear());
  const [currentMonth, setCurrentMonth] = useState<number>(today.getMonth());
  const [selectedDate, setSelectedDate] = useState<string>(today.toISOString().split('T')[0]);

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  const monthNames = [
    'ژانویه / دی',
    'فوریه / بهمن',
    'مارس / اسفند',
    'آوریل / فروردین',
    'مه / اردیبهشت',
    'ژوئن / خرداد',
    'ژوئیه / تیر',
    'اوت / مرداد',
    'سپتامبر / شهریور',
    'اکتبر / مهر',
    'نوامبر / آبان',
    'دسامبر / آذر'
  ];

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const formatDateString = (day: number) => {
    const m = String(currentMonth + 1).padStart(2, '0');
    const d = String(day).padStart(2, '0');
    return `${currentYear}-${m}-${d}`;
  };

  const selectedDayBookings = bookings
    .filter(b => b.salonId === salon.id && b.date === selectedDate)
    .sort((a, b) => a.timeSlot.localeCompare(b.timeSlot));

  const getBookingsCountForDate = (dateStr: string) => {
    return bookings.filter(
      b =>
        b.salonId === salon.id &&
        b.date === dateStr &&
        b.status !== 'cancelled' &&
        b.status !== 'rejected'
    ).length;
  };

  return (
    <div className="space-y-6 text-xs">
      {/* Calendar Header Notice */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#EAF0F9] p-4 rounded-2xl border border-[#D3E0F2]">
        <div className="flex items-center gap-2.5">
          <Calendar className="w-5 h-5 text-[#2E3573] shrink-0" />
          <div>
            <h3 className="font-extrabold text-sm text-[#241C33]">تقویم جامع مدیریت نوبت‌های سالن</h3>
            <p className="text-[11px] text-[#4E4660] mt-0.5">
              مشاهده نوبت‌های روزانه، سانس‌های آزاد، هماهنگی اعزام به محل و تعیین سانس‌های غیرقابل رزرو
            </p>
          </div>
        </div>

        <div className="text-[11px] font-bold text-[#2E3573] bg-white px-3 py-1.5 rounded-xl border border-[#D3E0F2] shadow-xs self-start sm:self-auto tabular-nums">
          نوبت‌های ثبت‌شده سالن: {bookings.filter(b => b.salonId === salon.id).length} مورد
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Month Calendar Component */}
        <div className="lg:col-span-6 bg-white p-5 rounded-3xl border border-[#DCE5F2] shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-[#EEF2FA] pb-3">
            <button
              onClick={handlePrevMonth}
              className="p-1.5 rounded-xl hover:bg-[#F7F9FC] text-[#4E4660] transition-colors cursor-pointer"
              title="ماه قبل"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <span className="font-extrabold text-sm text-[#241C33] tabular-nums">
              {monthNames[currentMonth]} {currentYear}
            </span>

            <button
              onClick={handleNextMonth}
              className="p-1.5 rounded-xl hover:bg-[#F7F9FC] text-[#4E4660] transition-colors cursor-pointer"
              title="ماه بعد"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center font-bold text-[#8E84A1] text-[11px]">
            <span>ش</span>
            <span>ی</span>
            <span>د</span>
            <span>س</span>
            <span>چ</span>
            <span>پ</span>
            <span>ج</span>
          </div>

          <div className="grid grid-cols-7 gap-1.5">
            {Array.from({ length: daysInMonth }).map((_, idx) => {
              const day = idx + 1;
              const dateStr = formatDateString(day);
              const count = getBookingsCountForDate(dateStr);
              const isSelected = selectedDate === dateStr;
              const isToday = today.toISOString().split('T')[0] === dateStr;

              return (
                <button
                  key={day}
                  onClick={() => setSelectedDate(dateStr)}
                  className={`p-2 rounded-2xl flex flex-col items-center justify-between min-h-[58px] transition-all border relative cursor-pointer ${
                    isSelected
                      ? 'bg-[#2E3573] text-white border-[#2E3573] shadow-md z-10'
                      : isToday
                      ? 'border-[#C8A262] bg-[#F7F1E5]/70 text-[#6D4E1D] font-bold'
                      : 'border-[#EEF2FA] hover:border-[#C7B7DE] hover:bg-[#F7F9FC] text-[#4E4660]'
                  }`}
                >
                  <span className="font-bold tabular-nums text-xs">{day}</span>
                  {count > 0 ? (
                    <span
                      className={`text-[10px] font-black px-1.5 py-0.5 rounded-full tabular-nums ${
                        isSelected ? 'bg-[#E7D8B9] text-[#241C33]' : 'bg-[#EAF0F9] text-[#2E3573]'
                      }`}
                    >
                      {count} نوبت
                    </span>
                  ) : (
                    <span className={`text-[9px] ${isSelected ? 'text-white/60' : 'text-[#B9B0C9]'}`}>
                      آزاد
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="pt-2 border-t border-[#EEF2FA] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#645B75]">
            <span>
              تاریخ انتخاب‌شده: <strong className="text-[#241C33] tabular-nums">{selectedDate}</strong>
            </span>
            <span className="text-[#8C6A36] font-medium">
              برای دیدن یا مسدودسازی نوبت‌ها روی روز کلیک کنید
            </span>
          </div>
        </div>

        {/* Selected Day's Appointments List & Slots */}
        <div className="lg:col-span-6 space-y-4">
          <div className="bg-white p-5 rounded-3xl border border-[#DCE5F2] shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-[#EEF2FA] pb-3">
              <div>
                <h4 className="font-extrabold text-sm text-[#241C33]">
                  نوبت‌های ثبت‌شده در تاریخ {selectedDate}
                </h4>
                <p className="text-[11px] text-[#645B75]">
                  مرتب‌شده بر اساس ساعت مراجعه از صبح تا شب
                </p>
              </div>

              <span className="font-bold text-xs bg-[#EAF0F9] text-[#2E3573] px-2.5 py-1 rounded-lg tabular-nums">
                {selectedDayBookings.length} رزرو
              </span>
            </div>

            {selectedDayBookings.length > 0 ? (
              <div className="space-y-3">
                {selectedDayBookings.map((booking) => (
                  <div
                    key={booking.id}
                    className="p-4 rounded-2xl border border-[#DCE5F2] bg-[#F7F9FC]/60 space-y-3 hover:border-[#4A5699] transition-colors"
                  >
                    <div className="flex items-center justify-between border-b border-[#DCE5F2]/70 pb-2">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-[#2E3573]" />
                        <span className="font-black text-[#241C33] text-xs tabular-nums">
                          ساعت {booking.timeSlot}
                        </span>
                        <span className="text-[11px] text-[#645B75] tabular-nums">
                          ({booking.durationMinutes || 45} دقیقه)
                        </span>
                      </div>

                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                          booking.status === 'approved'
                            ? 'bg-[#EAF0F9] text-[#2E3573] border border-[#D3E0F2]'
                            : booking.status === 'rejected'
                            ? 'bg-rose-50 text-rose-800 border border-rose-200'
                            : booking.status === 'completed'
                            ? 'bg-[#F3EEF9] text-[#472C70] border border-[#D8CCEC]'
                            : booking.status === 'cancelled'
                            ? 'bg-[#F4F0F8] text-[#645B75]'
                            : 'bg-[#F7F1E5] text-[#8C6A36] border border-[#E7D8B9]'
                        }`}
                      >
                        {booking.status === 'approved' && 'تأییدشده'}
                        {booking.status === 'rejected' && 'ردشده'}
                        {booking.status === 'completed' && 'انجام‌شده'}
                        {booking.status === 'cancelled' && 'لغوشده'}
                        {booking.status === 'pending' && 'در انتظار بررسی'}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-[#4E4660]">
                      <div>
                        <span className="text-[#8E84A1] block text-[10px]">مشتری:</span>
                        <span className="font-bold text-[#241C33]">{booking.customerName}</span>
                      </div>
                      <div>
                        <span className="text-[#8E84A1] block text-[10px]">شماره تماس:</span>
                        <span className="font-bold tabular-nums dir-ltr text-right block text-[#241C33]">
                          {booking.customerPhone}
                        </span>
                      </div>
                      <div>
                        <span className="text-[#8E84A1] block text-[10px]">خدمت:</span>
                        <span className="font-bold text-[#241C33]">{booking.serviceName}</span>
                      </div>
                      <div>
                        <span className="text-[#8E84A1] block text-[10px]">مبلغ:</span>
                        <span className="font-bold text-[#2E3573] tabular-nums">
                          {booking.price.toLocaleString('fa-IR')} تومان
                        </span>
                      </div>
                    </div>

                    <div className="pt-1">
                      {booking.serviceType === 'at_home' ? (
                        <div className="p-2.5 rounded-xl bg-[#F7F1E5]/70 border border-[#E7D8B9] text-[#6D4E1D] space-y-1">
                          <div className="font-bold flex items-center gap-1.5 text-xs">
                            <Home className="w-3.5 h-3.5 text-[#9C7840]" />
                            <span>خدمات در محل مشتری (اعزام آرایشگر)</span>
                          </div>
                          <p className="text-[11px] leading-relaxed">
                            نشانی: {booking.customerAddress || 'آدرس ثبت شده در سفارش'}
                          </p>
                        </div>
                      ) : (
                        <div className="text-[11px] text-[#645B75] flex items-center gap-1">
                          <span>محل دریافت:</span>
                          <strong className="text-[#241C33]">مراجعه حضوری مشتری به سالن</strong>
                        </div>
                      )}
                    </div>

                    {/* Action buttons */}
                    <div className="flex items-center gap-2 pt-2 border-t border-[#DCE5F2]/70">
                      {booking.status === 'pending' && (
                        <>
                          <button
                            onClick={() => onUpdateBookingStatus(booking.id, 'approved')}
                            className="py-1.5 px-3 bg-[#2E3573] hover:bg-[#3F3A8F] text-white font-bold rounded-lg text-[11px] transition-colors flex items-center gap-1 cursor-pointer"
                          >
                            <Check className="w-3 h-3" />
                            تأیید نوبت
                          </button>
                          <button
                            onClick={() => onUpdateBookingStatus(booking.id, 'rejected')}
                            className="py-1.5 px-3 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-lg text-[11px] transition-colors flex items-center gap-1 cursor-pointer"
                          >
                            <X className="w-3 h-3" />
                            رد درخواست
                          </button>
                        </>
                      )}

                      {booking.status === 'approved' && (
                        <button
                          onClick={() => onUpdateBookingStatus(booking.id, 'completed')}
                          className="py-1.5 px-3 bg-[#472C70] hover:bg-[#5A3E8C] text-white font-bold rounded-lg text-[11px] transition-colors flex items-center gap-1 cursor-pointer"
                        >
                          <CheckCircle className="w-3 h-3" />
                          ثبت به عنوان انجام‌شده
                        </button>
                      )}

                      {booking.status !== 'cancelled' && booking.status !== 'rejected' && (
                        <button
                          onClick={() => onUpdateBookingStatus(booking.id, 'cancelled')}
                          className="text-rose-600 hover:text-rose-700 text-[11px] hover:underline mr-auto cursor-pointer"
                        >
                          لغو نوبت
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 bg-[#F7F9FC] rounded-2xl border border-[#DCE5F2] text-[#645B75]">
                هیچ نوبتی برای این روز رزرو نشده است. تمام سانس‌های سالن آزاد هستند.
              </div>
            )}
          </div>

          {/* Manage Time Slots Block / Free */}
          <div className="bg-white p-5 rounded-3xl border border-[#DCE5F2] shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-extrabold text-xs text-[#241C33]">
                مدیریت سانس‌های آزاد / غیرقابل رزرو در {selectedDate}:
              </span>
            </div>
            <p className="text-[11px] text-[#645B75]">
              با کلیک روی هر سانس، می‌توانید آن را به عنوان «زمان استراحت یا غیرقابل رزرو» علامت‌گذاری کنید تا مشتریان نتوانند آن را انتخاب کنند.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1">
              {TIME_SLOTS.map((slot) => {
                const isBlocked = salon.blockedSlots?.some(
                  b => b.date === selectedDate && b.timeSlot === slot
                );
                const hasBooking = selectedDayBookings.some(
                  b => b.timeSlot === slot && b.status !== 'cancelled' && b.status !== 'rejected'
                );

                return (
                  <button
                    key={slot}
                    disabled={hasBooking}
                    onClick={() => onToggleBlockSlot(selectedDate, slot)}
                    className={`p-2 rounded-xl border text-center transition-all ${
                      hasBooking
                        ? 'bg-[#EAF0F9] text-[#2E3573] border-[#D3E0F2] font-bold cursor-not-allowed'
                        : isBlocked
                        ? 'bg-rose-50 text-rose-700 border-rose-300 font-bold cursor-pointer'
                        : 'bg-[#F7F9FC] hover:bg-[#EAF0F9]/50 text-[#4E4660] border-[#DCE5F2] cursor-pointer'
                    }`}
                  >
                    <span className="tabular-nums font-semibold block">{slot}</span>
                    <span className="text-[9px] block">
                      {hasBooking ? 'رزرو مشتری' : isBlocked ? 'غیرقابل رزرو' : 'آزاد برای رزرو'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
