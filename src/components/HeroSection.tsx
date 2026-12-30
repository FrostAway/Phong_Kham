import { useEffect, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Images, Plus, X } from 'lucide-react';
import { CLINIC_ASSETS, CLINIC_INFO, LEAD_DOCTOR } from '../data/clinicData';
import { ClinicImage } from './ClinicImage';

interface HeroSectionProps {
  onBookClick: () => void;
}

const TOUR_PHOTOS = [
  {
    src: CLINIC_ASSETS.exterior,
    alt: 'Mặt tiền Phòng khám Cơ Xương Khớp - Phục Hồi Chức Năng Bác Sỹ Tuấn tại đường Trương Văn Lĩnh',
    label: 'Mặt tiền phòng khám (Đường Trương Văn Lĩnh)',
  },
  {
    src: CLINIC_ASSETS.rehabRoomDoctor,
    alt: 'BS. CKII. Phan Thanh Tuấn thăm khám và điều trị tại khu Phục hồi chức năng',
    label: 'Khu thăm khám & Phục hồi chức năng',
  },
  {
    src: CLINIC_ASSETS.ultrasoundExplain,
    alt: 'Siêu âm khớp và giải thích trực tiếp trên màn hình',
    label: 'Phòng siêu âm khớp & tư vấn trực quan',
  },
  {
    src: CLINIC_ASSETS.sterileEpiduralSplit,
    alt: 'Thủ thuật vô khuẩn tiêm ngoài màng cứng và tiêm khớp',
    label: 'Khu vực thủ thuật vô khuẩn chuyên sâu',
  },
];

const TOUR_HIGHLIGHTS = [
  'Trực tiếp BS. CKII. Phan Thanh Tuấn (Bệnh viện Chấn thương Chỉnh hình) khám và điều trị',
  'Hệ thống máy siêu âm SonoScape tần số cao chẩn đoán chính xác bệnh lý khớp và phần mềm',
  'Quy trình vô khuẩn nghiêm ngặt cho thủ thuật tiêm khớp, y học tái tạo PRP và tiêm ngoài màng cứng',
  'Khu tập Phục hồi chức năng sáng thoáng cùng đội ngũ kỹ thuật viên theo sát 1:1',
];

export function HeroSection({ onBookClick }: HeroSectionProps) {
  const [tourOpen, setTourOpen] = useState(false);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState<'next' | 'prev'>('next');

  useEffect(() => {
    if (!tourOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setTourOpen(false);
      if (event.key === 'ArrowRight') {
        setSlideDirection('next');
        setActivePhotoIndex((prev) => (prev + 1) % TOUR_PHOTOS.length);
      }
      if (event.key === 'ArrowLeft') {
        setSlideDirection('prev');
        setActivePhotoIndex((prev) => (prev === 0 ? TOUR_PHOTOS.length - 1 : prev - 1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [tourOpen]);

  const handleSelectPhoto = (idx: number) => {
    setSlideDirection(idx >= activePhotoIndex ? 'next' : 'prev');
    setActivePhotoIndex(idx);
  };

  return (
    <section
      id="gioi-thieu"
      className="relative overflow-hidden bg-gradient-to-br from-[#F4F7FB] via-[#ECF1F8] to-[#E6EDF6] py-12 lg:py-16"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-8">
          {/* Left column: Headline + CTA */}
          <div className="animate-fade-up lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.1em] text-[#273A8C]">
              PHÒNG KHÁM CHUYÊN KHOA CƠ XƯƠNG KHỚP & PHCN
            </p>

            <h1
              className="mt-4 font-bold tracking-[-0.025em] text-[#121B3A]"
              style={{
                fontSize: 'clamp(2.15rem, 3.6vw, 3.25rem)',
                lineHeight: 1.14,
              }}
            >
              Chăm sóc xương khớp{' '}
              <span className="block text-[#273A8C]">chuyên sâu & tận tâm</span>
            </h1>

            <p className="mt-5 max-w-[46ch] text-[15px] leading-relaxed text-[#55637A]">
              Chuyên khám điều trị bệnh cơ xương khớp, siêu âm khớp & phần mềm quanh khớp, tiêm
              khớp, tiêm ngoài màng cứng và phục hồi chức năng — trực tiếp do{' '}
              <strong className="font-semibold text-[#121B3A]">
                {LEAD_DOCTOR.fullTitleName}
              </strong>{' '}
              (Bệnh viện Chấn thương Chỉnh hình) thực hiện tại Nghệ An.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-5">
              <a
                href="#ve-chung-toi"
                className="group inline-flex min-h-12 items-stretch overflow-hidden rounded-[2px] bg-[#449A73] text-xs font-semibold tracking-wider text-white transition-colors duration-150 hover:bg-[#367F5E] whitespace-nowrap shrink-0"
              >
                <span className="flex items-center px-5 py-3">TÌM HIỂU THÊM</span>
                <span className="flex items-center justify-center border-l border-white/25 px-3.5">
                  <Plus
                    className="h-4 w-4 transition-transform duration-200 group-hover:rotate-90"
                    aria-hidden="true"
                  />
                </span>
              </a>

              <a
                href={`tel:${CLINIC_INFO.hotlineRaw}`}
                className="inline-flex min-h-11 items-center font-[family-name:var(--font-mono)] text-sm font-semibold text-[#273A8C] underline decoration-[#273A8C]/35 underline-offset-4 transition-colors duration-150 hover:text-[#F06449] hover:decoration-[#F06449] whitespace-nowrap shrink-0 tabular-nums"
              >
                Gọi {CLINIC_INFO.hotline}
              </a>
            </div>
          </div>

          {/* Center column: Real photo of BS Tuấn examining patient in clinic */}
          <div className="animate-fade-up lg:col-span-3" style={{ animationDelay: '70ms' }}>
            <div className="group mx-auto max-w-[320px] overflow-hidden rounded-[2px] border border-white/80 bg-white shadow-[0_18px_45px_rgba(18,27,58,0.08)] transition-transform duration-300 hover:-translate-y-1 lg:max-w-none">
              <div className="aspect-[3/4] w-full overflow-hidden">
                <ClinicImage
                  src={CLINIC_ASSETS.rehabRoomDoctor}
                  alt="BS. CKII. Phan Thanh Tuấn trực tiếp thăm khám cho bệnh nhân tại phòng khám"
                  fallbackTitle={LEAD_DOCTOR.fullTitleName}
                  loading="eager"
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="bg-white px-4 py-3 text-center">
                <p className="text-sm font-bold text-[#121B3A]">{LEAD_DOCTOR.fullTitleName}</p>
                <p className="mt-0.5 text-[11px] font-medium text-[#55637A]">
                  CKII Nội Khớp ĐH Y Hà Nội · BV Bạch Mai
                </p>
              </div>
            </div>
          </div>

          {/* Right column: Floating white Opening Time card with real clinic storefront */}
          <div className="animate-fade-up lg:col-span-4" style={{ animationDelay: '130ms' }}>
            <div className="rounded-[2px] bg-white p-5 shadow-[0_18px_50px_rgba(18,27,58,0.09)] sm:p-6">
              <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-[2px] bg-[#EEF3F8]">
                <ClinicImage
                  src={CLINIC_ASSETS.exterior}
                  alt="Mặt tiền Phòng khám Cơ Xương Khớp - Phục Hồi Chức Năng - ThS. BS. CKII Phan Thanh Tuấn"
                  fallbackTitle={CLINIC_INFO.brandFullShort}
                  loading="eager"
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 flex items-end justify-end bg-gradient-to-t from-[#121B3A]/45 via-transparent to-transparent p-3">
                  <button
                    type="button"
                    onClick={() => {
                      setActivePhotoIndex(0);
                      setSlideDirection('next');
                      setTourOpen(true);
                    }}
                    className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-[2px] bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#273A8C] shadow-sm transition-all duration-150 hover:bg-[#449A73] hover:text-white whitespace-nowrap"
                  >
                    <Images className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Xem ảnh phòng khám</span>
                  </button>
                </div>
              </div>

              <h2 className="mt-5 text-lg font-bold text-[#121B3A]">Lịch tiếp nhận & Liên hệ</h2>

              <dl className="mt-3 divide-y divide-slate-100 text-sm">
                {CLINIC_INFO.hours.map((item) => (
                  <div
                    key={item.day}
                    className="flex items-center justify-between gap-3 py-2.5"
                  >
                    <dt className="text-[#55637A]">{item.day}</dt>
                    <dd className="font-[family-name:var(--font-mono)] text-xs font-medium text-[#F06449] tabular-nums">
                      {item.time}
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="mt-2.5 text-xs leading-relaxed text-[#748299]">
                Địa chỉ: {CLINIC_INFO.shortAddress}
              </p>

              <button
                type="button"
                onClick={onBookClick}
                className="group mt-4 flex min-h-11 w-full cursor-pointer items-stretch overflow-hidden rounded-[2px] bg-[#449A73] text-xs font-semibold tracking-wider text-white transition-colors duration-150 hover:bg-[#367F5E] whitespace-nowrap"
              >
                <span className="flex flex-1 items-center justify-center px-4 py-3">
                  ĐẶT LỊCH KHÁM NGAY
                </span>
                <span className="flex items-center justify-center border-l border-white/25 px-3.5">
                  <Plus
                    className="h-4 w-4 transition-transform duration-200 group-hover:rotate-90"
                    aria-hidden="true"
                  />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Animated Clinic Space & Facilities Photo Tour Modal */}
      {tourOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="clinic-tour-title"
          className="animate-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-[#121B3A]/65 p-4 backdrop-blur-[2px]"
          onClick={() => setTourOpen(false)}
        >
          <div
            className="animate-modal-panel max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[2px] bg-white p-6 shadow-xl sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#273A8C]">
                  HÌNH ẢNH THỰC TẾ PHÒNG KHÁM · {activePhotoIndex + 1}/{TOUR_PHOTOS.length}
                </p>
                <h3
                  id="clinic-tour-title"
                  className="mt-1.5 text-2xl font-bold text-[#121B3A]"
                >
                  {CLINIC_INFO.fullTitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setTourOpen(false)}
                aria-label="Đóng bộ ảnh phòng khám"
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-[2px] border border-slate-200 text-[#55637A] transition-colors duration-150 hover:bg-[#F3F6FA] hover:text-[#121B3A]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative mt-5 aspect-[16/10] w-full overflow-hidden rounded-[2px] bg-[#EEF3F8]">
              <div
                key={activePhotoIndex}
                className={`h-full w-full ${
                  slideDirection === 'next' ? 'animate-slide-right' : 'animate-slide-left'
                }`}
              >
                <ClinicImage
                  src={TOUR_PHOTOS[activePhotoIndex].src}
                  alt={TOUR_PHOTOS[activePhotoIndex].alt}
                  fallbackTitle={TOUR_PHOTOS[activePhotoIndex].label}
                  className="h-full w-full bg-[#121B3A]/5 object-contain"
                />
              </div>

              <button
                type="button"
                onClick={() => {
                  setSlideDirection('prev');
                  setActivePhotoIndex((prev) =>
                    prev === 0 ? TOUR_PHOTOS.length - 1 : prev - 1
                  );
                }}
                aria-label="Ảnh trước"
                className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-[2px] bg-[#121B3A]/70 text-white transition-colors duration-150 hover:bg-[#449A73]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setSlideDirection('next');
                  setActivePhotoIndex((prev) => (prev + 1) % TOUR_PHOTOS.length);
                }}
                aria-label="Ảnh tiếp theo"
                className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-[2px] bg-[#121B3A]/70 text-white transition-colors duration-150 hover:bg-[#449A73]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <p
              key={`caption-${activePhotoIndex}`}
              className="animate-fade-up mt-2.5 text-center text-xs font-medium text-[#55637A]"
            >
              {TOUR_PHOTOS[activePhotoIndex].label}
            </p>

            {/* Thumbnail switcher */}
            <div className="mt-4 grid grid-cols-4 gap-2.5">
              {TOUR_PHOTOS.map((photo, idx) => (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() => handleSelectPhoto(idx)}
                  className={`aspect-[4/3] cursor-pointer overflow-hidden rounded-[2px] border-2 transition-all duration-200 ${
                    idx === activePhotoIndex
                      ? 'scale-[1.02] border-[#273A8C] opacity-100'
                      : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <ClinicImage
                    src={photo.src}
                    alt={photo.alt}
                    fallbackTitle={photo.label}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>

            <ul className="mt-5 space-y-2 text-sm text-[#55637A]">
              {TOUR_HIGHLIGHTS.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#F06449]"
                    aria-hidden="true"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-5">
              <button
                type="button"
                onClick={() => setTourOpen(false)}
                className="min-h-10 cursor-pointer rounded-[2px] border border-slate-200 px-4 py-2 text-sm font-semibold text-[#55637A] transition-colors duration-150 hover:bg-[#F3F6FA]"
              >
                Đóng
              </button>
              <button
                type="button"
                onClick={() => {
                  setTourOpen(false);
                  onBookClick();
                }}
                className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-[2px] bg-[#449A73] px-5 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#367F5E]"
              >
                <span>Đặt lịch khám ngay</span>
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
