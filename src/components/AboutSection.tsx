import { CheckSquare, Plus } from 'lucide-react';
import {
  ABOUT_HIGHLIGHTS,
  CLINIC_ASSETS,
  CLINIC_INFO,
  LEAD_DOCTOR,
} from '../data/clinicData';
import { ClinicImage } from './ClinicImage';
import { Reveal } from './Reveal';

interface AboutSectionProps {
  onBookClick: () => void;
}

export function AboutSection({ onBookClick }: AboutSectionProps) {
  return (
    <section id="ve-chung-toi" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-9">
          {/* Column 1: About kicker + Heading + Royal Indigo Working Hour & Hotline Card */}
          <Reveal className="lg:col-span-4" delayMs={0}>
            <div className="flex items-center gap-2.5">
              <span className="h-[1.5px] w-6 bg-[#273A8C]" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-[0.12em] text-[#273A8C]">
                VỀ PHÒNG KHÁM BÁC SỸ TUẤN
              </p>
            </div>

            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#121B3A]">
              Chuyên khoa Cơ Xương Khớp & Phục Hồi Chức Năng
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#55637A]">
              {CLINIC_INFO.hospitalAffiliation}. Kết hợp thăm khám chuyên sâu, siêu âm khớp trực
              tiếp và điều trị bảo tồn giúp người bệnh giảm đau an toàn, phục hồi vận động bền vững.
            </p>

            {/* Royal Indigo Working Hour Card */}
            <div className="mt-7 rounded-[2px] bg-[#273A8C] px-7 py-8 text-center text-white shadow-[0_14px_34px_rgba(39,58,140,0.22)] transition-transform duration-300 hover:-translate-y-0.5">
              <h3 className="text-xl font-bold tracking-tight">Giờ Tiếp Nhận</h3>

              <div className="mt-6 space-y-5 text-sm">
                <div>
                  <p className="font-semibold text-white">Thứ 2 – Thứ 6</p>
                  <p className="mt-1 font-[family-name:var(--font-mono)] text-xs text-white/85 tabular-nums">
                    16:30 – 19:00
                  </p>
                </div>

                <div className="border-t border-white/15 pt-4">
                  <p className="font-semibold text-white">Thứ 7 & Chủ nhật</p>
                  <p className="mt-1 font-[family-name:var(--font-mono)] text-xs text-white/85 tabular-nums">
                    08:00 – 18:00
                  </p>
                </div>

                <div className="border-t border-white/15 pt-4">
                  <p className="text-xs text-white/75">Hotline đặt hẹn trực tiếp</p>
                  <a
                    href={`tel:${CLINIC_INFO.hotlineRaw}`}
                    className="mt-1 inline-block font-[family-name:var(--font-mono)] text-lg font-bold text-white transition-colors duration-150 hover:text-[#F06449] tabular-nums"
                  >
                    {CLINIC_INFO.hotline}
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Column 2: BS. CKII. Phan Thanh Tuấn + Specialties Checklist + CTA */}
          <Reveal className="lg:col-span-4 lg:pt-8" delayMs={90}>
            <h3 className="text-xl font-bold text-[#121B3A]">{LEAD_DOCTOR.fullTitleName}</h3>
            <p className="mt-1 text-xs font-semibold tracking-[0.08em] text-[#273A8C]">
              PHỤ TRÁCH CHUYÊN MÔN · BV CHẤN THƯƠNG CHỈNH HÌNH
            </p>

            {/* Minimalist signature line */}
            <div className="my-5" aria-hidden="true">
              <svg
                viewBox="0 0 210 54"
                className="h-12 w-44 text-[#121B3A]/80"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M14 19 C32 10, 56 10, 74 13 M42 12 C38 26, 30 40, 25 46 C23 48, 35 35, 48 29 C54 26, 58 34, 66 31 C73 29, 80 21, 86 28 C91 33, 98 33, 108 25 C116 19, 124 27, 132 29 C140 31, 152 15, 158 11 C154 22, 150 33, 152 35 C158 37, 168 24, 176 28 C184 32, 192 26, 200 22" />
              </svg>
            </div>

            <ul className="space-y-3 border-t border-slate-100 pt-5 text-sm text-[#55637A]">
              {ABOUT_HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckSquare
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#F06449]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7">
              <button
                type="button"
                onClick={onBookClick}
                className="group inline-flex min-h-11 cursor-pointer items-stretch overflow-hidden rounded-[2px] bg-[#449A73] text-xs font-semibold tracking-wider text-white transition-colors duration-150 hover:bg-[#367F5E] whitespace-nowrap"
              >
                <span className="flex items-center px-5 py-3">ĐẶT LỊCH KHÁM</span>
                <span className="flex items-center justify-center border-l border-white/25 px-3.5">
                  <Plus
                    className="h-4 w-4 transition-transform duration-200 group-hover:rotate-90"
                    aria-hidden="true"
                  />
                </span>
              </button>
            </div>
          </Reveal>

          {/* Column 3: Real photo of BS Tuấn explaining ultrasound scan */}
          <Reveal className="lg:col-span-4" delayMs={180}>
            <div className="group relative mx-auto max-w-[360px] lg:max-w-none">
              <div className="aspect-[3/4] overflow-hidden rounded-[2px] bg-[#EEF3F8]">
                <ClinicImage
                  src={CLINIC_ASSETS.ultrasoundExplain}
                  alt="BS. CKII. Phan Thanh Tuấn siêu âm khớp và giải thích trực tiếp hình ảnh tổn thương trên màn hình"
                  fallbackTitle="Siêu âm khớp chuyên sâu tại Phòng khám Bác Sỹ Tuấn"
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
