import { useEffect, useState } from 'react';
import {
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Plus,
  X,
} from 'lucide-react';
import {
  CLINIC_ASSETS,
  CLINIC_GALLERY,
  CLINIC_INFO,
  LEAD_DOCTOR,
} from '../data/clinicData';
import { ClinicImage } from './ClinicImage';
import { Reveal } from './Reveal';

interface DoctorsSectionProps {
  onBookClick: () => void;
}

export function DoctorsSection({ onBookClick }: DoctorsSectionProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [slideDir, setSlideDir] = useState<'next' | 'prev'>('next');

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightboxIndex(null);
      if (event.key === 'ArrowRight') {
        setSlideDir('next');
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % CLINIC_GALLERY.length
        );
      }
      if (event.key === 'ArrowLeft') {
        setSlideDir('prev');
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : prev === 0
              ? CLINIC_GALLERY.length - 1
              : prev - 1
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  return (
    <section id="bac-si" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        {/* Centered Header */}
        <Reveal className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2.5">
            <span className="h-[1.5px] w-6 bg-[#273A8C]" aria-hidden="true" />
            <p className="text-xs font-semibold tracking-[0.14em] text-[#273A8C]">
              BÁC SĨ PHỤ TRÁCH CHUYÊN MÔN
            </p>
          </div>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#121B3A] lg:text-[38px]">
            {LEAD_DOCTOR.academicTitle} {LEAD_DOCTOR.name}
          </h2>
          <p className="mt-2.5 text-sm font-medium text-[#55637A]">
            {LEAD_DOCTOR.role}
          </p>
        </Reveal>

        {/* Featured Lead Doctor Profile Card */}
        <Reveal delayMs={80} className="mt-12">
          <div className="grid grid-cols-1 items-stretch gap-8 overflow-hidden rounded-[2px] border border-slate-200/80 bg-[#F3F6FA] lg:grid-cols-12">
            <div className="group lg:col-span-5">
              <div className="aspect-[4/3] h-full w-full overflow-hidden bg-[#EEF3F8] lg:aspect-auto lg:min-h-[420px]">
                <ClinicImage
                  src={CLINIC_ASSETS.sterileEpiduralSplit}
                  alt="BS. CKII. Phan Thanh Tuấn thực hiện thủ thuật tiêm khớp và tiêm ngoài màng cứng chuẩn vô khuẩn"
                  fallbackTitle={LEAD_DOCTOR.fullTitleName}
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-10">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/80 pb-5">
                  <div>
                    <p className="text-xs font-semibold tracking-[0.12em] text-[#F06449]">
                      {LEAD_DOCTOR.academicTitle} · NỘI KHỚP & Y HỌC TÁI TẠO
                    </p>
                    <h3 className="mt-1 text-2xl font-bold text-[#121B3A]">
                      {LEAD_DOCTOR.name}
                    </h3>
                  </div>
                  <img
                    src={CLINIC_ASSETS.logo}
                    alt="Biểu trưng Phòng khám Cơ Xương Khớp và PHCN Bác Sỹ Tuấn"
                    referrerPolicy="no-referrer"
                    className="h-14 w-14 rounded-full bg-white object-contain p-1 shadow-sm"
                  />
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[#55637A] sm:text-[15px]">
                  {LEAD_DOCTOR.specialtySummary}
                </p>

                <div className="mt-6">
                  <h4 className="flex items-center gap-2 text-sm font-bold text-[#121B3A]">
                    <GraduationCap className="h-4 w-4 text-[#273A8C]" aria-hidden="true" />
                    <span>Trình độ chuyên môn & Chứng chỉ đào tạo</span>
                  </h4>

                  <ul className="mt-3.5 grid grid-cols-1 gap-3 text-sm text-[#121B3A]/90 sm:grid-cols-2">
                    {LEAD_DOCTOR.credentials.map((credential) => (
                      <li key={credential} className="flex items-start gap-2.5 leading-snug">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#F06449]"
                          aria-hidden="true"
                        />
                        <span>{credential}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 rounded-[2px] bg-white p-4 text-sm italic leading-relaxed text-[#55637A]">
                  “{LEAD_DOCTOR.philosophy}”
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200/80 pt-5">
                <div className="flex items-center gap-2 text-xs font-medium text-[#55637A]">
                  <Award className="h-4 w-4 text-[#273A8C]" aria-hidden="true" />
                  <span>Hotline đặt lịch trực tiếp: {CLINIC_INFO.hotline}</span>
                </div>

                <button
                  type="button"
                  onClick={onBookClick}
                  className="group inline-flex min-h-11 cursor-pointer items-stretch overflow-hidden rounded-[2px] bg-[#449A73] text-xs font-semibold tracking-wider text-white transition-colors duration-150 hover:bg-[#367F5E] whitespace-nowrap"
                >
                  <span className="flex items-center px-5 py-2.5">ĐẶT LỊCH VỚI BS TUẤN</span>
                  <span className="flex items-center justify-center border-l border-white/25 px-3">
                    <Plus
                      className="h-4 w-4 transition-transform duration-200 group-hover:rotate-90"
                      aria-hidden="true"
                    />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Curated Real Clinical Activity & Team Gallery */}
        <div className="mt-16">
          <Reveal className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.12em] text-[#273A8C]">
                HÌNH ẢNH HOẠT ĐỘNG THỰC TẾ
              </p>
              <h3 className="mt-1.5 text-2xl font-bold text-[#121B3A]">
                Không Gian Phòng Khám & Quá Trình Điều Trị
              </h3>
            </div>
            <p className="text-xs text-[#748299]">Nhấn vào từng ảnh để xem rõ chi tiết</p>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CLINIC_GALLERY.map((photo, index) => (
              <Reveal key={photo.id} delayMs={(index % 3) * 80}>
                <figure className="group h-full overflow-hidden rounded-[2px] border border-slate-200/80 bg-white shadow-[0_8px_24px_rgba(18,27,58,0.04)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(18,27,58,0.08)]">
                  <button
                    type="button"
                    onClick={() => {
                      setSlideDir('next');
                      setLightboxIndex(index);
                    }}
                    className="block h-full w-full cursor-pointer text-left"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#EEF3F8]">
                      <ClinicImage
                        src={photo.src}
                        alt={photo.alt}
                        fallbackTitle={photo.caption}
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </div>
                    <figcaption className="p-4">
                      <p className="text-[11px] font-semibold tracking-wider text-[#273A8C]">
                        {photo.category.toUpperCase()}
                      </p>
                      <p className="mt-1 text-sm font-semibold leading-snug text-[#121B3A]">
                        {photo.caption}
                      </p>
                    </figcaption>
                  </button>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* Animated Lightbox Modal for Gallery Photos */}
      {lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Xem ảnh phóng to hoạt động phòng khám"
          className="animate-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-[#121B3A]/80 p-4 backdrop-blur-[2px]"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="animate-modal-panel relative w-full max-w-3xl overflow-hidden rounded-[2px] bg-white p-4 shadow-2xl sm:p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-3">
              <p className="text-xs font-semibold tracking-wider text-[#273A8C]">
                {CLINIC_GALLERY[lightboxIndex].category.toUpperCase()} · {lightboxIndex + 1}/
                {CLINIC_GALLERY.length}
              </p>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Đóng ảnh phóng to"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[2px] border border-slate-200 text-[#55637A] transition-colors duration-150 hover:bg-[#F3F6FA] hover:text-[#121B3A]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex max-h-[68vh] items-center justify-center overflow-hidden rounded-[2px] bg-[#EEF3F8]">
              <img
                key={lightboxIndex}
                src={CLINIC_GALLERY[lightboxIndex].src}
                alt={CLINIC_GALLERY[lightboxIndex].alt}
                referrerPolicy="no-referrer"
                className={`max-h-[68vh] w-auto object-contain ${
                  slideDir === 'next' ? 'animate-slide-right' : 'animate-slide-left'
                }`}
              />
            </div>

            <div className="mt-4 flex items-center justify-between gap-4">
              <p
                key={`cap-${lightboxIndex}`}
                className="animate-fade-up text-sm font-medium text-[#121B3A]"
              >
                {CLINIC_GALLERY[lightboxIndex].caption}
              </p>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setSlideDir('prev');
                    setLightboxIndex((prev) =>
                      prev === null
                        ? null
                        : prev === 0
                          ? CLINIC_GALLERY.length - 1
                          : prev - 1
                    );
                  }}
                  aria-label="Ảnh trước"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[2px] bg-[#273A8C] text-white transition-colors duration-150 hover:bg-[#449A73]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSlideDir('next');
                    setLightboxIndex((prev) =>
                      prev === null ? null : (prev + 1) % CLINIC_GALLERY.length
                    );
                  }}
                  aria-label="Ảnh tiếp theo"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[2px] bg-[#273A8C] text-white transition-colors duration-150 hover:bg-[#449A73]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
