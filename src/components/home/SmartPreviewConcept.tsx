import React, { useState } from 'react';
import { Sparkles, Info, Check, SlidersHorizontal, ArrowLeft } from 'lucide-react';
import { SALON_IMAGES } from '../../assets/imageRegistry';

export const SmartPreviewConcept: React.FC<{ onExploreSalons: () => void }> = ({ onExploreSalons }) => {
  const [activeModelGender, setActiveModelGender] = useState<'women' | 'men'>('women');
  const [selectedStyle, setSelectedStyle] = useState('style-1');

  const womenStyles = [
    { id: 'style-1', title: 'بالیاژ گرم نسکافه‌ای', tag: 'رنگ و لایت', duration: '۳ ساعت', suitability: 'مناسب فرم صورت بیضی و گندمی' },
    { id: 'style-2', title: 'کوپ باب زاویه‌دار', tag: 'کوتاهی و استایل', duration: '۴۵ دقیقه', suitability: 'ایده‌آل صورت‌های گرد و پر' },
    { id: 'style-3', title: 'شینیون بافت باز اروپایی', tag: 'میکاپ و شینیون', duration: '۷۵ دقیقه', suitability: 'مناسب مراسم و مهمانی‌های رسمی' }
  ];

  const menStyles = [
    { id: 'style-4', title: 'مید اسکین فید مدرن', tag: 'پیرایش سر', duration: '۳۵ دقیقه', suitability: 'مناسب چهره‌های مربعی و کشیده' },
    { id: 'style-5', title: 'آنکادر ریش ایتالیایی + هیرکات تکسچر', tag: 'اصلاح ریش و سر', duration: '۴۵ دقیقه', suitability: 'ایجاد تقارن و زاویه فک جذاب' },
    { id: 'style-6', title: 'استایل کلاسیک اداری سزار', tag: 'کلاسیک', duration: '۳۰ دقیقه', suitability: 'مناسب استایل‌های روزمره کاری' }
  ];

  const currentStyles = activeModelGender === 'women' ? womenStyles : menStyles;

  return (
    <section className="bg-gradient-to-br from-[#F4EFFA] via-white to-[#EEF3FB] text-[#241C33] rounded-3xl p-6 sm:p-10 shadow-sm border border-[#DFD5EC] relative overflow-hidden">
      <div className="relative z-10 max-w-5xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#EAE4F2] pb-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6E5120] bg-[#F7F1E5] px-3 py-1 rounded-full border border-[#E5D7BC]">
              <Sparkles className="w-3.5 h-3.5 text-[#C8A262]" />
              قابلیت توسعه آینده (Roadmap Phase 2)
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#241C33]">
              پیش‌نمایش هوشمند مدل مو و آرایش (Smart Beauty Preview)
            </h2>
            <p className="text-[#564D68] text-sm max-w-2xl leading-relaxed">
              راهکار زیبانو برای رفع مهم‌ترین نگرانی مشتریان در مصاحبه‌های میدانی: «نداشتن اطمینان از نتیجه مدل روی چهره خود». این قابلیت در آینده به مدل‌های بینایی ماشین متصل خواهد شد.
            </p>
          </div>

          <div className="flex items-center gap-1.5 self-start md:self-auto bg-[#F3EEF9] p-1 rounded-xl border border-[#DFD5EC]">
            <button
              onClick={() => {
                setActiveModelGender('women');
                setSelectedStyle('style-1');
              }}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                activeModelGender === 'women'
                  ? 'bg-[#B76E79] text-white shadow-xs'
                  : 'text-[#645B75] hover:text-[#241C33]'
              }`}
            >
              مدل‌های بانوان
            </button>
            <button
              onClick={() => {
                setActiveModelGender('men');
                setSelectedStyle('style-4');
              }}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                activeModelGender === 'men'
                  ? 'bg-[#2E3573] text-white shadow-xs'
                  : 'text-[#645B75] hover:text-[#241C33]'
              }`}
            >
              مدل‌های آقایان
            </button>
          </div>
        </div>

        {/* Interactive Concept Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Active preview card */}
          <div className="lg:col-span-5 bg-white rounded-2xl p-5 border border-[#EAE4F2] shadow-xs space-y-4">
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-[#F3EEF9] flex items-center justify-center border border-[#EAE4F2]">
              <img
                src={
                  activeModelGender === 'women'
                    ? SALON_IMAGES.womenHairColorEditorial
                    : SALON_IMAGES.menBarberFadeCut
                }
                alt="شبیه‌ساز مدل"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#241C33]/75 via-transparent to-transparent" />
              <div className="absolute bottom-3 right-3 left-3 flex items-center justify-between text-xs text-white">
                <span className="font-bold text-[#F7E8CC]">
                  {currentStyles.find(s => s.id === selectedStyle)?.title}
                </span>
                <span className="text-[11px] bg-white/20 backdrop-blur-xs px-2 py-0.5 rounded-md">
                  پیش‌نمایش شبیه‌سازی‌شده
                </span>
              </div>
            </div>

            <div className="space-y-2 text-xs text-[#645B75]">
              <div className="flex items-center justify-between py-1 border-b border-[#F2EEF8]">
                <span>دسته‌بندی خدمت:</span>
                <span className="text-[#241C33] font-bold">
                  {currentStyles.find(s => s.id === selectedStyle)?.tag}
                </span>
              </div>
              <div className="flex items-center justify-between py-1 border-b border-[#F2EEF8]">
                <span>مدت تقریبی اجرای کار:</span>
                <span className="text-[#241C33] font-bold">
                  {currentStyles.find(s => s.id === selectedStyle)?.duration}
                </span>
              </div>
              <div className="pt-1 text-[#472C70] font-medium leading-relaxed">
                تحلیل تناسب چهره: {currentStyles.find(s => s.id === selectedStyle)?.suitability}
              </div>
            </div>
          </div>

          {/* Style selector & Academic note */}
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-[#472C70] flex items-center gap-1.5">
                <SlidersHorizontal className="w-4 h-4 text-[#C8A262]" />
                انتخاب استایل جهت مشاهده تحلیل تناسب
              </h3>
              <div className="space-y-2">
                {currentStyles.map((style) => {
                  const isSelected = selectedStyle === style.id;
                  return (
                    <button
                      key={style.id}
                      onClick={() => setSelectedStyle(style.id)}
                      className={`w-full text-right p-3.5 rounded-xl border transition-all flex items-center justify-between cursor-pointer ${
                        isSelected
                          ? activeModelGender === 'women'
                            ? 'bg-[#F9EBEE] border-[#B76E79] text-[#241C33] shadow-xs'
                            : 'bg-[#EAF0F9] border-[#2E3573] text-[#241C33] shadow-xs'
                          : 'bg-white border-[#EAE4F2] hover:bg-[#FAF8FB] text-[#4E4660]'
                      }`}
                    >
                      <div>
                        <div className="font-bold text-sm flex items-center gap-2">
                          <span>{style.title}</span>
                          <span className="text-[10px] px-2 py-0.5 rounded bg-white/80 text-[#5A3E8C] border border-[#E5DFF0] font-semibold">
                            {style.tag}
                          </span>
                        </div>
                        <p className="text-xs text-[#645B75] mt-1">
                          {style.suitability}
                        </p>
                      </div>
                      <div
                        className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                          isSelected
                            ? activeModelGender === 'women'
                              ? 'border-[#B76E79] bg-[#B76E79] text-white'
                              : 'border-[#2E3573] bg-[#2E3573] text-white'
                            : 'border-[#C7BDD5]'
                        }`}
                      >
                        {isSelected && <Check className="w-3.5 h-3.5" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white border border-[#EAE4F2] text-xs text-[#564D68] space-y-1.5">
              <div className="flex items-center gap-1.5 text-[#472C70] font-bold">
                <Info className="w-4 h-4 shrink-0 text-[#C8A262]" />
                <span>یادداشت علمی و انطباق با گزارش فاز اول:</span>
              </div>
              <p className="leading-relaxed">
                مطابق بخش هفتم و پرسش هفتم پرونده تحلیلی، قابلیت اتصال آنلاین به APIهای پردازش تصویر در نسخه فعلی (MVP فاز ۱ دانشگاهی) فعال نشده است تا از وابستگی به اینترنت بین‌الملل جلوگیری شود. در عوض ساختار ماژولار آن آماده و در فاز ۲ متصل خواهد شد.
              </p>
            </div>

            <div>
              <button
                onClick={onExploreSalons}
                className="px-5 py-2.5 rounded-xl bg-[#472C70] hover:bg-[#5A3E8C] text-white text-xs font-bold transition-all shadow-xs flex items-center gap-2 cursor-pointer"
              >
                <span>مشاهده آرایشگاه‌های ارائه‌دهنده این مدل‌ها</span>
                <ArrowLeft className="w-4 h-4 text-[#E7D8B9]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
