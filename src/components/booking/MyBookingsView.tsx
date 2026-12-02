import React, { useMemo } from 'react';
import { BookingRequest } from '../../types';
import { formatJalaliDateFull, toPersianDigits } from '../../utils/jalaliCalendar';
import {
  CalendarCheck,
  Clock,
  MapPin,
  Home,
  XCircle,
  CheckCircle,
  AlertCircle,
  Plus,
  Scissors,
  Bell,
  Sparkles,
  Calendar
} from 'lucide-react';

interface MyBookingsViewProps {
  bookings: BookingRequest[];
  onCancelBooking: (bookingId: string) => void;
  onBookNew: () => void;
  onExploreSalonsForService?: (serviceCategory: string) => void;
}

export const MyBookingsView: React.FC<MyBookingsViewProps> = ({
  bookings,
  onCancelBooking,
  onBookNew,
  onExploreSalonsForService
}) => {
  const upcomingApproved = useMemo(() => {
    return bookings.filter(b => b.status === 'approved' && b.reminderEnabled !== false);
  }, [bookings]);

  const revisitSuggestion = useMemo(() => {
    const hairBookings = bookings.filter(
      b =>
        b.serviceName.includes('کوتاهی') ||
        b.serviceName.includes('اصلاح') ||
        b.serviceName.includes('هیرکات')
    );

    if (hairBookings.length >= 2) {
      return {
        hasPattern: true,
        daysInterval: 15,
        serviceName: hairBookings[0].serviceName,
        salonName: hairBookings[0].salonName,
        message:
          'به نظر می‌رسد معمولاً هر ۱۵ روز برای اصلاح و کوتاهی مو مراجعه می‌کنید. مایل هستید نوبت‌های خالی روزهای آینده را بررسی کنید؟'
      };
    } else if (hairBookings.length === 1) {
      return {
        hasPattern: true,
        daysInterval: 15,
        serviceName: hairBookings[0].serviceName,
        salonName: hairBookings[0].salonName,
        message:
          'از آخرین نوبت اصلاح موی شما مدتی گذشته است. مایل هستید نوبت‌های خالی روزهای آینده را بررسی کنید؟'
      };
    }
    return null;
  }, [bookings]);

  const getStatusBadge = (status: BookingRequest['status']) => {
    switch (status) {
      case 'approved':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#2E3573] bg-[#EAF0F9] border border-[#D3E0F2] px-2.5 py-1 rounded-lg">
            <CheckCircle className="w-3.5 h-3.5 text-[#2E3573]" />
            تأییدشده توسط آرایشگر
          </span>
        );
      case 'rejected':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-800 bg-rose-50 border border-rose-200 px-2.5 py-1 rounded-lg">
            <XCircle className="w-3.5 h-3.5 text-rose-600" />
            ردشده
          </span>
        );
      case 'completed':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#472C70] bg-[#F3EEF9] border border-[#D8CCEC] px-2.5 py-1 rounded-lg">
            انجام‌شده
          </span>
        );
      case 'cancelled':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#645B75] bg-[#F4F0F8] border border-[#EAE4F2] px-2.5 py-1 rounded-lg">
            لغوشده توسط مشتری
          </span>
        );
      case 'pending':
      default:
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#8C6A36] bg-[#F7F1E5] border border-[#E7D8B9] px-2.5 py-1 rounded-lg">
            <AlertCircle className="w-3.5 h-3.5 text-[#9C7840]" />
            در انتظار بررسی آرایشگر
          </span>
        );
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#EAE4F2] pb-5">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#241C33] tracking-tight">
            نوبت‌های رزروشده من
          </h1>
          <p className="text-xs sm:text-sm text-[#645B75] mt-1">
            پیگیری وضعیت رزروها، یادآوری نوبت و پیشنهاد هوشمند زمان مراجعه بعدی
          </p>
        </div>

        <button
          onClick={onBookNew}
          className="px-4 py-2.5 bg-[#472C70] hover:bg-[#5A3E8C] text-white text-xs font-bold rounded-xl transition-colors flex items-center gap-1.5 self-start sm:self-auto shadow-xs cursor-pointer whitespace-nowrap"
        >
          <Plus className="w-4 h-4 text-[#E7D8B9]" />
          <span>رزرو نوبت جدید</span>
        </button>
      </div>

      {/* In-App Reminder Banner for upcoming approved appointments */}
      {upcomingApproved.length > 0 && (
        <div className="p-4 rounded-2xl bg-gradient-to-l from-[#EAF0F9] via-[#F3EEF9] to-white border border-[#D3E0F2] shadow-xs space-y-2">
          <div className="flex items-center gap-2 font-bold text-[#2E3573] text-xs">
            <Bell className="w-4 h-4 text-[#472C70]" />
            <span>یادآوری نوبت پیش‌رو:</span>
          </div>
          <div className="space-y-1.5 text-xs text-[#4E4660]">
            {upcomingApproved.map((b) => (
              <div
                key={b.id}
                className="flex flex-wrap items-center justify-between gap-2 bg-white/90 p-2.5 rounded-xl border border-[#DCE5F2]"
              >
                <div className="flex items-center gap-2">
                  <span className="font-bold text-[#241C33]">{b.salonName}</span>
                  <span className="text-[#8E84A1]">·</span>
                  <span className="text-[#472C70] font-semibold">{b.serviceName}</span>
                </div>
                <div className="flex items-center gap-2 text-[#4E4660] tabular-nums font-semibold">
                  <span>تاریخ: {formatJalaliDateFull(b.date)}</span>
                  <span>|</span>
                  <span>سانس {toPersianDigits(b.timeSlot)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Smart Revisit Suggestion Card based on past customer history */}
      {revisitSuggestion && (
        <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-l from-[#F3EEF9] via-[#F7F1E5]/60 to-white border border-[#D8CCEC] shadow-xs space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-black text-[#472C70] text-xs sm:text-sm">
              <Sparkles className="w-4 h-4 text-[#C8A262]" />
              <span>پیشنهاد هوشمند زمان مراجعه بر اساس سابقه شما</span>
            </div>
            <span className="text-[10px] bg-white text-[#5B357A] border border-[#D8CCEC] font-bold px-2.5 py-0.5 rounded-md">
              الگوی زمانی {revisitSuggestion.daysInterval} روزه
            </span>
          </div>

          <p className="text-xs text-[#4E4660] leading-relaxed font-medium">
            {revisitSuggestion.message}
          </p>

          <div>
            <button
              onClick={() => {
                if (onExploreSalonsForService) {
                  onExploreSalonsForService('کوتاهی');
                } else {
                  onBookNew();
                }
              }}
              className="py-2 px-4 bg-[#472C70] hover:bg-[#5A3E8C] text-white text-xs font-bold rounded-xl transition-colors shadow-xs inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5 text-[#E7D8B9]" />
              <span>بررسی نوبت‌های خالی روزهای آینده و رزرو</span>
            </button>
          </div>
        </div>
      )}

      {/* Bookings List */}
      {bookings.length > 0 ? (
        <div className="space-y-4">
          {bookings.map((booking) => (
            <div
              key={booking.id}
              className="bg-white rounded-3xl border border-[#EAE4F2] p-5 shadow-xs space-y-4 hover:border-[#C7B7DE] transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#F2EDF7] pb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F3EEF9] text-[#472C70] flex items-center justify-center font-black">
                    <CalendarCheck className="w-5 h-5 text-[#5A3E8C]" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-base text-[#241C33]">
                      {booking.salonName}
                    </h3>
                    <div className="flex items-center gap-2 text-xs text-[#645B75] mt-0.5">
                      <span>کد رهگیری: </span>
                      <strong className="text-[#472C70] tabular-nums font-bold">
                        {booking.trackingCode}
                      </strong>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">ثبت: {booking.createdAt}</span>
                    </div>
                  </div>
                </div>

                <div>{getStatusBadge(booking.status)}</div>
              </div>

              {/* Booking Specs */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-[#4E4660]">
                <div className="space-y-1">
                  <span className="text-[#8E84A1] block text-[10px]">خدمت انتخاب‌شده:</span>
                  <div className="font-bold text-[#241C33] flex items-center gap-1.5">
                    <Scissors className="w-3.5 h-3.5 text-[#5A3E8C]" />
                    <span>{booking.serviceName}</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[#8E84A1] block text-[10px]">زمان مراجعه یا اعزام:</span>
                  <div className="font-bold text-[#241C33] flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#9C7840]" />
                    <span className="tabular-nums">
                      {formatJalaliDateFull(booking.date)} (سانس {toPersianDigits(booking.timeSlot)})
                    </span>
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[#8E84A1] block text-[10px]">نوع خدمت و مبلغ تسویه:</span>
                  <div className="font-bold text-[#241C33] flex items-center gap-1.5">
                    {booking.serviceType === 'at_home' ? (
                      <span className="text-[#8C6A36] flex items-center gap-1">
                        <Home className="w-3.5 h-3.5 text-[#9C7840]" />
                        در محل مشتری
                      </span>
                    ) : (
                      <span>مراجعه حضوری به سالن</span>
                    )}
                    <span>·</span>
                    <span className="tabular-nums text-[#472C70]">
                      {booking.price.toLocaleString('fa-IR')} تومان
                    </span>
                  </div>
                </div>
              </div>

              {booking.customerAddress && (
                <div className="p-2.5 rounded-xl bg-[#F7F1E5]/70 border border-[#E7D8B9] text-xs text-[#6D4E1D] flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#9C7840] shrink-0" />
                  <span>آدرس اعزام: {booking.customerAddress}</span>
                </div>
              )}

              {/* Actions */}
              <div className="flex items-center justify-between pt-2 border-t border-[#F2EDF7] text-xs">
                <span className="text-[#8E84A1] text-[11px]">
                  متقاضی: {booking.customerName} ({booking.customerPhone})
                </span>

                {booking.status === 'pending' && (
                  <button
                    onClick={() => onCancelBooking(booking.id)}
                    className="text-rose-600 hover:text-rose-700 font-semibold hover:underline cursor-pointer"
                  >
                    لغو این درخواست
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 px-4 bg-white rounded-3xl border border-[#EAE4F2] space-y-4">
          <div className="w-16 h-16 mx-auto rounded-full bg-[#F3EEF9] text-[#472C70] flex items-center justify-center">
            <CalendarCheck className="w-8 h-8 text-[#9C7840]" />
          </div>
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-[#241C33]">
              هنوز هیچ نوبتی ثبت نکرده‌اید
            </h3>
            <p className="text-xs text-[#645B75] max-w-sm mx-auto">
              می‌توانید با جستجوی آرایشگاه‌ها و انتخاب خدمت مورد نظرتان، فرآیند رزرو آنلاین را انجام دهید.
            </p>
          </div>
          <button
            onClick={onBookNew}
            className="px-5 py-2.5 bg-[#472C70] hover:bg-[#5A3E8C] text-white text-xs font-bold rounded-xl transition-colors shadow-xs cursor-pointer"
          >
            مشاهده آرایشگاه‌ها و رزرو
          </button>
        </div>
      )}
    </div>
  );
};
