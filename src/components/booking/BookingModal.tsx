import React, { useState, useMemo, useEffect } from 'react';
import { Salon, ServiceItem, BookingRequest, UserAccount } from '../../types';
import { TIME_SLOTS } from '../../data/mockData';
import { JalaliDatePicker } from './JalaliDatePicker';
import {
  PERSIAN_MONTH_NAMES,
  toPersianDigits,
  toLocalISODate,
  getTodayLocalIso,
  gregorianIsoToJalali,
  getPersianWeekdayName,
  formatJalaliDateFull,
  formatJalaliDateShort,
  isSalonWorkingDay,
  getFreeSlotsForDate,
  findFirstBookableDate
} from '../../utils/jalaliCalendar';
import {
  X,
  Clock,
  User,
  Phone,
  MapPin,
  CheckCircle,
  AlertCircle,
  ShieldCheck,
  Scissors,
  Home,
  ArrowLeft,
  Bell,
  Calendar
} from 'lucide-react';

interface BookingModalProps {
  salon: Salon;
  preselectedService?: ServiceItem;
  existingBookings: BookingRequest[];
  currentUser?: UserAccount | null;
  isOpen: boolean;
  onClose: () => void;
  onSaveBooking: (newBooking: BookingRequest) => void;
  onViewMyBookings: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  salon,
  preselectedService,
  existingBookings,
  currentUser,
  isOpen,
  onClose,
  onSaveBooking,
  onViewMyBookings
}) => {
  // Steps: 1: Service & Mode, 2: Date & Time, 3: Contact & Address, 4: Review, 5: Confirmation
  const [currentStep, setCurrentStep] = useState<number>(1);

  const isMen = salon.gender === 'men';
  const primaryBg = isMen ? 'bg-[#2E3573] hover:bg-[#3F3A8F]' : 'bg-[#5B357A] hover:bg-[#472C70]';
  const accentText = isMen ? 'text-[#2E3573]' : 'text-[#5B357A]';
  const headerGradient = isMen
    ? 'bg-gradient-to-l from-[#2E3573] via-[#3F3A8F] to-[#4A5699]'
    : 'bg-gradient-to-l from-[#472C70] via-[#5B357A] to-[#8C4D65]';

  // Form states
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    preselectedService?.id || salon.services[0]?.id || ''
  );
  const [serviceType, setServiceType] = useState<'in_salon' | 'at_home'>('in_salon');

  // Next 7 Jalali days quick chip generator
  const upcomingDays = useMemo(() => {
    const list: {
      iso: string;
      weekday: string;
      dayNum: string;
      monthName: string;
      disabled: boolean;
    }[] = [];
    const base = new Date();
    for (let i = 0; i < 7; i++) {
      const d = new Date(base);
      d.setDate(base.getDate() + i);
      const iso = toLocalISODate(d);
      const jalali = gregorianIsoToJalali(iso);
      const weekday = i === 0 ? 'امروز' : i === 1 ? 'فردا' : getPersianWeekdayName(iso);
      const dayNum = jalali ? toPersianDigits(jalali.jd) : toPersianDigits(iso.slice(-2));
      const monthName = jalali ? PERSIAN_MONTH_NAMES[jalali.jm - 1] : '';
      const freeSlots = getFreeSlotsForDate(iso, salon, existingBookings, TIME_SLOTS);
      list.push({
        iso,
        weekday,
        dayNum,
        monthName,
        disabled: freeSlots.length === 0
      });
    }
    return list;
  }, [salon, existingBookings]);

  const defaultDateStr = useMemo(
    () => findFirstBookableDate(salon, existingBookings, TIME_SLOTS, true),
    [salon, existingBookings]
  );
  const [bookingDate, setBookingDate] = useState<string>(defaultDateStr);

  const freeSlotsForSelectedDate = useMemo(
    () => getFreeSlotsForDate(bookingDate, salon, existingBookings, TIME_SLOTS),
    [bookingDate, salon, existingBookings]
  );

  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>(
    () => freeSlotsForSelectedDate[0] || TIME_SLOTS[0]
  );

  useEffect(() => {
    if (freeSlotsForSelectedDate.length > 0 && !freeSlotsForSelectedDate.includes(selectedTimeSlot)) {
      setSelectedTimeSlot(freeSlotsForSelectedDate[0]);
    }
  }, [freeSlotsForSelectedDate, selectedTimeSlot]);

  const [customerName, setCustomerName] = useState<string>(
    currentUser?.fullName || currentUser?.name || ''
  );
  const [customerPhone, setCustomerPhone] = useState<string>(currentUser?.phone || '');

  // At-Home Detailed Address
  const [province] = useState<string>(salon.city);
  const [customerCity] = useState<string>(salon.city);
  const [customerAddress, setCustomerAddress] = useState<string>('');
  const [plaque, setPlaque] = useState<string>('');
  const [unit, setUnit] = useState<string>('');
  const [addressNotes, setAddressNotes] = useState<string>('');
  const [enableReminder, setEnableReminder] = useState<boolean>(true);

  const [bookingNotes] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [confirmedBooking, setConfirmedBooking] = useState<BookingRequest | null>(null);

  if (!isOpen) return null;

  const currentService = salon.services.find(s => s.id === selectedServiceId) || salon.services[0];

  const validateStep2 = () => {
    if (!bookingDate) {
      setErrorMessage('لطفاً تاریخ مراجعه را مشخص کنید.');
      return false;
    }
    const todayStr = getTodayLocalIso();
    if (bookingDate < todayStr) {
      setErrorMessage('امکان انتخاب تاریخ گذشته وجود ندارد.');
      return false;
    }

    if (!isSalonWorkingDay(bookingDate, salon.workingDays)) {
      setErrorMessage('این روز در برنامه کاری سالن فعال نیست. لطفاً روز دیگری را از تقویم انتخاب کنید.');
      return false;
    }

    const isSlotTaken = existingBookings.some(
      b =>
        b.salonId === salon.id &&
        b.date === bookingDate &&
        b.timeSlot === selectedTimeSlot &&
        b.status !== 'cancelled' &&
        b.status !== 'rejected'
    );
    const isSlotBlocked = salon.blockedSlots?.some(
      b => b.date === bookingDate && b.timeSlot === selectedTimeSlot
    );

    if (isSlotTaken || isSlotBlocked) {
      setErrorMessage('این سانس زمانی برای این آرایشگاه رزرو یا مسدود شده است. لطفاً سانس دیگری انتخاب کنید.');
      return false;
    }

    setErrorMessage(null);
    return true;
  };

  const validateStep3 = () => {
    if (!customerName.trim() || customerName.trim().length < 3) {
      setErrorMessage('لطفاً نام و نام خانوادگی خود را کامل وارد کنید.');
      return false;
    }
    const phoneRegex = /^09[0-9]{9}$/;
    if (!phoneRegex.test(customerPhone.trim())) {
      setErrorMessage('شماره موبایل نامعتبر است. نمونه صحیح: 09123456789');
      return false;
    }

    if (serviceType === 'at_home') {
      if (customerCity !== salon.city) {
        setErrorMessage(`این آرایشگاه در شهر ${salon.city} فعالیت می‌کند و خدمات در منزل فقط در محدوده شهر ${salon.city} امکان‌پذیر است.`);
        return false;
      }
      if (!customerAddress.trim() || customerAddress.trim().length < 8) {
        setErrorMessage('برای خدمات در محل، درج نشانی کامل و دقیق پستی ضروری است.');
        return false;
      }
    }

    setErrorMessage(null);
    return true;
  };

  const handleNext = () => {
    setErrorMessage(null);
    if (currentStep === 1) {
      setCurrentStep(2);
    } else if (currentStep === 2) {
      if (validateStep2()) setCurrentStep(3);
    } else if (currentStep === 3) {
      if (validateStep3()) setCurrentStep(4);
    } else if (currentStep === 4) {
      handleFinalSubmit();
    }
  };

  const handleFinalSubmit = () => {
    if (!validateStep2()) {
      setCurrentStep(2);
      return;
    }
    if (!validateStep3()) {
      setCurrentStep(3);
      return;
    }
    const trackingCode = `ZB-${Math.floor(10000 + Math.random() * 90000)}`;
    const homeExtra = serviceType === 'at_home' ? salon.homeServiceFee : 0;
    const finalPrice = currentService.price + homeExtra;

    const fullAddress =
      serviceType === 'at_home'
        ? `${customerCity}، ${customerAddress.trim()}${plaque ? `، پلاک ${plaque}` : ''}${unit ? `، واحد ${unit}` : ''}`
        : undefined;

    const newBooking: BookingRequest = {
      id: `book-${Date.now()}`,
      trackingCode,
      customerId: currentUser?.id,
      salonId: salon.id,
      salonName: salon.name,
      serviceId: currentService.id,
      serviceName: currentService.name,
      price: finalPrice,
      homeFee: homeExtra,
      durationMinutes: currentService.durationMinutes,
      serviceType,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      customerAddress: fullAddress,
      addressDetail:
        serviceType === 'at_home'
          ? {
              province,
              city: customerCity,
              address: customerAddress.trim(),
              plaque: plaque.trim() || undefined,
              unit: unit.trim() || undefined,
              notes: addressNotes.trim() || undefined,
              lat: salon.latitude,
              lng: salon.longitude
            }
          : undefined,
      date: bookingDate,
      timeSlot: selectedTimeSlot,
      notes: bookingNotes.trim() || undefined,
      status: 'pending',
      createdAt: formatJalaliDateShort(getTodayLocalIso()),
      reminderEnabled: enableReminder
    };

    onSaveBooking(newBooking);
    setConfirmedBooking(newBooking);
    setCurrentStep(5);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#241C33]/45 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-xl rounded-3xl shadow-2xl border border-[#EAE4F2] overflow-hidden my-6 flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className={`${headerGradient} text-white p-5 sm:p-6 flex items-center justify-between`}>
          <div>
            <div className="flex items-center gap-1.5 text-xs text-[#E7D8B9] font-semibold mb-1">
              <ShieldCheck className="w-4 h-4" />
              <span>رزرو آنلاین نوبت خدمات زیبایی</span>
            </div>
            <h3 className="text-lg sm:text-xl font-extrabold">{salon.name}</h3>
            <span className="text-xs text-white/85">
              {salon.city}، {salon.district} (مدیریت: {salon.ownerName})
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
            aria-label="بستن پنجره رزرو"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Indicator */}
        {currentStep < 5 && (
          <div className="bg-[#FAF8FB] px-6 py-3 border-b border-[#EAE4F2] flex items-center justify-between text-xs font-semibold text-[#8E84A1]">
            <span className={currentStep >= 1 ? `${accentText} font-bold` : ''}>۱. خدمت و مکان</span>
            <span aria-hidden="true">←</span>
            <span className={currentStep >= 2 ? `${accentText} font-bold` : ''}>۲. روز و ساعت</span>
            <span aria-hidden="true">←</span>
            <span className={currentStep >= 3 ? `${accentText} font-bold` : ''}>۳. مشخصات و نشانی</span>
            <span aria-hidden="true">←</span>
            <span className={currentStep >= 4 ? `${accentText} font-bold` : ''}>۴. مرور و تأیید</span>
          </div>
        )}

        {/* Error Alert */}
        {errorMessage && (
          <div className="m-5 mb-0 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Step 1: Select Service & Location type */}
        {currentStep === 1 && (
          <div className="p-6 space-y-5 text-xs">
            <div className="space-y-2">
              <label className="block font-bold text-[#241C33] text-sm">نوع دریافت خدمت:</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setServiceType('in_salon')}
                  className={`p-3.5 rounded-2xl border text-right transition-all flex flex-col justify-between cursor-pointer ${
                    serviceType === 'in_salon'
                      ? isMen
                        ? 'border-[#2E3573] bg-[#EAF0F9] text-[#2E3573] font-bold shadow-xs'
                        : 'border-[#B76E79] bg-[#F9EBEE] text-[#5B357A] font-bold shadow-xs'
                      : 'border-[#EAE4F2] text-[#645B75] hover:bg-[#FAF8FB]'
                  }`}
                >
                  <span className="font-bold flex items-center gap-1.5 text-xs">
                    <Scissors className={`w-4 h-4 ${isMen ? 'text-[#2E3573]' : 'text-[#B76E79]'}`} />
                    مراجعه حضوری به سالن
                  </span>
                  <span className="text-[11px] text-[#645B75] mt-1 font-normal">
                    نشانی: {salon.address}
                  </span>
                </button>

                <button
                  type="button"
                  disabled={!salon.hasHomeService}
                  onClick={() => salon.hasHomeService && setServiceType('at_home')}
                  className={`p-3.5 rounded-2xl border text-right transition-all flex flex-col justify-between ${
                    !salon.hasHomeService
                      ? 'opacity-45 cursor-not-allowed border-[#EAE4F2] bg-[#FAF8FB] text-[#8E84A1]'
                      : serviceType === 'at_home'
                      ? 'border-[#C8A262] bg-[#F7F1E5] text-[#6D4E1D] font-bold shadow-xs cursor-pointer'
                      : 'border-[#EAE4F2] text-[#645B75] hover:bg-[#FAF8FB] cursor-pointer'
                  }`}
                >
                  <span className="font-bold flex items-center gap-1.5 text-xs">
                    <Home className="w-4 h-4 text-[#9C7840]" />
                    خدمات در محل مشتری (منزل)
                  </span>
                  <span className="text-[11px] text-[#645B75] mt-1 font-normal">
                    {salon.hasHomeService
                      ? `+${salon.homeServiceFee.toLocaleString('fa-IR')} ت ایاب‌وذهاب`
                      : 'غیرفعال در این سالن'}
                  </span>
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block font-bold text-[#241C33] text-sm">انتخاب خدمت تخصصی:</label>
              <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                {salon.services.map((srv) => {
                  const isSelected = selectedServiceId === srv.id;
                  return (
                    <div
                      key={srv.id}
                      onClick={() => setSelectedServiceId(srv.id)}
                      className={`p-3 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                        isSelected
                          ? isMen
                            ? 'border-[#2E3573] bg-[#EAF0F9] text-[#2E3573] font-bold'
                            : 'border-[#B76E79] bg-[#F9EBEE] text-[#5B357A] font-bold'
                          : 'border-[#EAE4F2] hover:bg-[#FAF8FB] text-[#4E4660]'
                      }`}
                    >
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-[#241C33]">{srv.name}</span>
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-white border border-[#EAE4F2] text-[#645B75] tabular-nums">
                            {srv.durationMinutes} دقیقه
                          </span>
                        </div>
                        {srv.description && (
                          <p className="text-[11px] text-[#645B75] line-clamp-1 font-normal">
                            {srv.description}
                          </p>
                        )}
                      </div>
                      <span className="font-black text-[#241C33] tabular-nums whitespace-nowrap mr-2">
                        {srv.priceFormatted}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Real Persian Jalali Calendar + Horizontal Quick Chips + Time Slots */}
        {currentStep === 2 && (
          <div className="p-5 sm:p-6 space-y-5 text-xs overflow-y-auto">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="font-bold text-[#241C33] text-sm flex items-center gap-1.5">
                  <Calendar className={`w-4 h-4 ${accentText}`} />
                  <span>انتخاب روز مراجعه (تقویم شمسی):</span>
                </label>
                <span className={`text-[11px] font-bold ${accentText} tabular-nums`}>
                  {formatJalaliDateFull(bookingDate)}
                </span>
              </div>

              {/* 7-Day Horizontal Quick Chip Selector */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                {upcomingDays.map((day) => {
                  const isActive = bookingDate === day.iso;
                  return (
                    <button
                      key={day.iso}
                      type="button"
                      disabled={day.disabled}
                      onClick={() => !day.disabled && setBookingDate(day.iso)}
                      title={day.disabled ? 'این روز در سالن قابل رزرو نیست' : `${day.weekday} ${day.dayNum} ${day.monthName}`}
                      className={`min-w-[68px] py-2 px-2 rounded-2xl border text-center transition-all shrink-0 ${
                        day.disabled
                          ? 'opacity-45 bg-[#FAF8FB] text-[#8E84A1] border-[#EAE4F2] cursor-not-allowed'
                          : isActive
                          ? isMen
                            ? 'bg-[#2E3573] text-white border-[#2E3573] shadow-xs cursor-pointer'
                            : 'bg-[#5B357A] text-white border-[#5B357A] shadow-xs cursor-pointer'
                          : 'bg-[#FAF8FB] text-[#4E4660] border-[#EAE4F2] hover:bg-white cursor-pointer'
                      }`}
                    >
                      <span className={`block text-[10px] font-medium ${isActive ? 'text-white/80' : 'text-[#8E84A1]'}`}>
                        {day.weekday}
                      </span>
                      <span className="block text-sm font-black tabular-nums mt-0.5">{day.dayNum}</span>
                      {day.monthName && (
                        <span className={`block text-[10px] ${isActive ? 'text-[#E7D8B9]' : 'text-[#645B75]'}`}>
                          {day.monthName}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Authentic Full Persian Jalali Month Calendar */}
              <JalaliDatePicker
                value={bookingDate}
                onChange={(iso) => {
                  setErrorMessage(null);
                  setBookingDate(iso);
                }}
                gender={salon.gender}
                workingDays={salon.workingDays}
                getAvailableSlotCount={(iso) =>
                  getFreeSlotsForDate(iso, salon, existingBookings, TIME_SLOTS).length
                }
                disablePast={true}
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="block font-bold text-[#241C33] text-sm">
                  انتخاب سانس زمانی آزاد:
                </label>
                <span className="text-[11px] text-[#645B75] tabular-nums">
                  {toPersianDigits(freeSlotsForSelectedDate.length)} سانس آزاد
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {TIME_SLOTS.map((slot) => {
                  const isWorkingDay = isSalonWorkingDay(bookingDate, salon.workingDays);
                  const isTaken = existingBookings.some(
                    b =>
                      b.salonId === salon.id &&
                      b.date === bookingDate &&
                      b.timeSlot === slot &&
                      b.status !== 'cancelled' &&
                      b.status !== 'rejected'
                  );
                  const isBlocked = salon.blockedSlots?.some(
                    b => b.date === bookingDate && b.timeSlot === slot
                  );
                  const isUnavailable = !isWorkingDay || isTaken || isBlocked;
                  const isSelected = selectedTimeSlot === slot && !isUnavailable;

                  return (
                    <button
                      key={slot}
                      type="button"
                      disabled={isUnavailable}
                      onClick={() => setSelectedTimeSlot(slot)}
                      className={`p-2.5 rounded-2xl border text-center transition-all ${
                        isUnavailable
                          ? 'opacity-45 bg-[#FAF8FB] border-[#EAE4F2] text-[#8E84A1] cursor-not-allowed line-through'
                          : isSelected
                          ? isMen
                            ? 'bg-[#2E3573] text-white border-[#2E3573] font-bold shadow-xs cursor-pointer'
                            : 'bg-[#5B357A] text-white border-[#5B357A] font-bold shadow-xs cursor-pointer'
                          : 'bg-white border-[#E5DFF0] hover:border-[#C7B7DE] text-[#241C33] cursor-pointer'
                      }`}
                    >
                      <Clock className="w-3.5 h-3.5 mx-auto mb-1 opacity-75" />
                      <span className="tabular-nums font-semibold">{toPersianDigits(slot)}</span>
                      {!isWorkingDay && <span className="block text-[9px] text-rose-600 font-bold">روز تعطیل</span>}
                      {isWorkingDay && isTaken && <span className="block text-[9px] text-rose-600 font-bold">رزرو شده</span>}
                      {isWorkingDay && isBlocked && <span className="block text-[9px] text-rose-600 font-bold">استراحت سالن</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Contact & Address Details */}
        {currentStep === 3 && (
          <div className="p-6 space-y-4 text-xs max-h-[65vh] overflow-y-auto">
            <div className="space-y-1.5">
              <label className="block font-bold text-[#241C33] text-sm">
                نام و نام خانوادگی مشتری:
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="مثال: نرگس امینی / احسان صادقی"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full bg-[#FAF8FB] border border-[#E5DFF0] rounded-xl px-3 py-2.5 pl-8 text-xs font-medium text-[#241C33] focus:outline-none focus:ring-2 focus:ring-[#5A3E8C]/20"
                />
                <User className="w-3.5 h-3.5 text-[#8E84A1] absolute left-2.5 top-3" />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block font-bold text-[#241C33] text-sm">
                شماره موبایل جهت هماهنگی نوبت:
              </label>
              <div className="relative">
                <input
                  type="tel"
                  dir="ltr"
                  placeholder="09123456789"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full bg-[#FAF8FB] border border-[#E5DFF0] rounded-xl px-3 py-2.5 pl-8 text-xs font-medium text-[#241C33] text-left focus:outline-none focus:ring-2 focus:ring-[#5A3E8C]/20"
                />
                <Phone className="w-3.5 h-3.5 text-[#8E84A1] absolute left-2.5 top-3" />
              </div>
            </div>

            {serviceType === 'at_home' && (
              <div className="p-4 rounded-2xl bg-[#F7F1E5]/70 border border-[#E7D8B9] space-y-3">
                <div className="font-bold text-[#6D4E1D] text-xs flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#9C7840]" />
                  <span>آدرس و موقعیت دقیق محل دریافت خدمت:</span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="font-bold text-[#241C33]">استان / شهر:</label>
                    <input
                      type="text"
                      value={customerCity}
                      disabled
                      className="w-full bg-white border border-[#E7D8B9] rounded-xl p-2 text-xs font-bold text-[#241C33]"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-[#241C33]">محدوده سرویس‌دهی:</label>
                    <span className="block p-2 text-[11px] text-[#8C6A36] font-semibold">
                      محدوده شهر {salon.city}
                    </span>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-[#241C33]">نشانی کامل پستی (محله، خیابان، کوچه):</label>
                  <textarea
                    rows={2}
                    placeholder="مثال: صفائیه، بلوار دانشگاه، کوچه شاهد ۴"
                    value={customerAddress}
                    onChange={(e) => setCustomerAddress(e.target.value)}
                    className="w-full bg-white border border-[#E7D8B9] rounded-xl p-2 text-xs"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="font-bold text-[#241C33]">پلاک:</label>
                    <input
                      type="text"
                      placeholder="مثال: ۲۴"
                      value={plaque}
                      onChange={(e) => setPlaque(e.target.value)}
                      className="w-full bg-white border border-[#E7D8B9] rounded-xl p-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-[#241C33]">واحد / طبقه:</label>
                    <input
                      type="text"
                      placeholder="مثال: واحد ۳، طبقه دوم"
                      value={unit}
                      onChange={(e) => setUnit(e.target.value)}
                      className="w-full bg-white border border-[#E7D8B9] rounded-xl p-2 text-xs"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-[#241C33]">توضیحات تکمیلی جهت پیدا کردن محل:</label>
                  <input
                    type="text"
                    placeholder="مثال: زنگ سمت راست، روبروی نانوایی"
                    value={addressNotes}
                    onChange={(e) => setAddressNotes(e.target.value)}
                    className="w-full bg-white border border-[#E7D8B9] rounded-xl p-2 text-xs"
                  />
                </div>
              </div>
            )}

            <div className="pt-2">
              <label className="flex items-center gap-2 cursor-pointer font-bold text-[#241C33]">
                <input
                  type="checkbox"
                  checked={enableReminder}
                  onChange={(e) => setEnableReminder(e.target.checked)}
                  className="w-4 h-4 rounded accent-[#472C70]"
                />
                <span className="flex items-center gap-1.5">
                  <Bell className="w-3.5 h-3.5 text-[#9C7840]" />
                  فعال‌سازی یادآوری هوشمند نوبت در سامانه
                </span>
              </label>
            </div>
          </div>
        )}

        {/* Step 4: Summary & Transparent Price Breakdown */}
        {currentStep === 4 && (
          <div className="p-6 space-y-4 text-xs">
            <div className="p-5 rounded-2xl bg-[#FAF8FB] border border-[#EAE4F2] space-y-3">
              <div className={`font-bold text-sm ${accentText} border-b border-[#EAE4F2] pb-2.5 flex items-center justify-between`}>
                <span>صورت‌حساب شفاف نوبت زیبانو</span>
                <span className="text-[11px] font-semibold">{salon.name}</span>
              </div>

              <div className="space-y-2 text-[#4E4660]">
                <div className="flex justify-between">
                  <span>خدمت انتخاب‌شده:</span>
                  <strong className="text-[#241C33]">{currentService.name}</strong>
                </div>
                <div className="flex justify-between">
                  <span>مدت زمان خدمت:</span>
                  <strong className="text-[#241C33] tabular-nums">{currentService.durationMinutes} دقیقه</strong>
                </div>
                <div className="flex justify-between">
                  <span>نحوه دریافت خدمت:</span>
                  <strong className="text-[#241C33]">
                    {serviceType === 'at_home' ? 'اعزام آرایشگر به محل مشتری' : 'مراجعه حضوری به سالن'}
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span>زمان تعیین‌شده:</span>
                  <strong className="text-[#241C33] tabular-nums">
                    {formatJalaliDateFull(bookingDate)} (سانس {toPersianDigits(selectedTimeSlot)})
                  </strong>
                </div>

                {serviceType === 'at_home' && (
                  <div className="border-t border-[#EAE4F2] pt-2 space-y-1">
                    <div className="flex justify-between text-[#645B75]">
                      <span>تعرفه پایه خدمت:</span>
                      <span className="tabular-nums">{currentService.price.toLocaleString('fa-IR')} تومان</span>
                    </div>
                    <div className="flex justify-between text-[#8C6A36] font-semibold">
                      <span>هزینه ایاب‌وذهاب خدمات در محل:</span>
                      <span className="tabular-nums">+{salon.homeServiceFee.toLocaleString('fa-IR')} تومان</span>
                    </div>
                  </div>
                )}

                <div className={`flex justify-between pt-2.5 border-t border-[#EAE4F2] text-sm font-black ${accentText}`}>
                  <span>مجموع هزینه قابل تسویه در محل:</span>
                  <span className="tabular-nums">
                    {(serviceType === 'at_home'
                      ? currentService.price + salon.homeServiceFee
                      : currentService.price
                    ).toLocaleString('fa-IR')}{' '}
                    تومان
                  </span>
                </div>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#F7F1E5]/75 border border-[#E7D8B9] text-[11px] text-[#6D4E1D] leading-relaxed">
              <strong>شفافیت پرداخت:</strong> در نسخه اولیه زیبانو پرداخت آنلاین درون سامانه فعال نیست و هزینه خدمات پس از انجام کار، مستقیماً در سالن یا محل تسویه می‌شود.
            </div>
          </div>
        )}

        {/* Step 5: Success & Tracking Code */}
        {currentStep === 5 && confirmedBooking && (
          <div className="p-8 text-center space-y-5 text-xs">
            <div
              className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center ${
                isMen ? 'bg-[#EAF0F9] text-[#2E3573]' : 'bg-[#F3EEF9] text-[#5B357A]'
              }`}
            >
              <CheckCircle className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <h4 className="text-xl font-extrabold text-[#241C33]">
                درخواست نوبت شما با موفقیت ثبت شد
              </h4>
              <p className="text-[#645B75] max-w-sm mx-auto leading-relaxed">
                اطلاعات رزرو ثبت گردید و برای آرایشگر محترم ارسال شد. پیام یادآوری در زمان مقرر نمایش داده خواهد شد.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#FAF8FB] border border-[#EAE4F2] max-w-xs mx-auto space-y-1.5">
              <span className="text-[11px] text-[#645B75] font-bold block">کد رهگیری نوبت:</span>
              <span className={`text-2xl font-black ${accentText} tracking-widest tabular-nums block`}>
                {confirmedBooking.trackingCode}
              </span>
              <span className="text-[11px] font-bold text-[#241C33] block pt-1 border-t border-[#EAE4F2]">
                {formatJalaliDateFull(confirmedBooking.date)} · سانس {toPersianDigits(confirmedBooking.timeSlot)}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                onClick={() => {
                  onClose();
                  onViewMyBookings();
                }}
                className={`w-full sm:w-auto px-5 py-2.5 ${primaryBg} text-white font-bold rounded-xl transition-colors cursor-pointer`}
              >
                مشاهده نوبت‌های من
              </button>
              <button
                onClick={onClose}
                className="w-full sm:w-auto px-5 py-2.5 bg-[#F4F0F8] text-[#4E4660] font-medium rounded-xl hover:bg-[#EAE1F5] transition-colors cursor-pointer"
              >
                بستن پنجره
              </button>
            </div>
          </div>
        )}

        {/* Footer controls for steps 1-4 */}
        {currentStep < 5 && (
          <div className="bg-[#FAF8FB] p-4 sm:p-5 border-t border-[#EAE4F2] flex items-center justify-between">
            {currentStep > 1 ? (
              <button
                type="button"
                onClick={() => setCurrentStep(currentStep - 1)}
                className="px-4 py-2 text-xs font-semibold text-[#645B75] hover:bg-[#EAE4F2]/60 rounded-xl transition-colors cursor-pointer"
              >
                مرحله قبل
              </button>
            ) : (
              <span />
            )}

            <button
              type="button"
              onClick={handleNext}
              className={`px-6 py-2.5 ${primaryBg} text-white text-xs font-bold rounded-xl transition-colors shadow-xs flex items-center gap-1.5 cursor-pointer whitespace-nowrap`}
            >
              <span>{currentStep === 4 ? 'تأیید و ثبت نهایی رزرو' : 'مرحله بعدی'}</span>
              <ArrowLeft className="w-4 h-4 text-[#E7D8B9]" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
