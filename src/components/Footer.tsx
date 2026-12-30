import { Phone } from 'lucide-react';
import { CLINIC_ASSETS, CLINIC_INFO } from '../data/clinicData';

export function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-white pt-14 pb-8">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-2 lg:gap-16">
          {/* Column 1: Official Logo + Clinic Summary */}
          <div className="max-w-lg">
            <a
              href="#gioi-thieu"
              className="inline-flex items-center gap-3 font-[family-name:var(--font-display)] text-base font-bold tracking-tight text-[#121B3A]"
            >
              <img
                src={CLINIC_ASSETS.logo}
                alt="Logo Phòng khám Cơ Xương Khớp và Phục hồi Chức năng Bác Sỹ Tuấn"
                referrerPolicy="no-referrer"
                className="h-12 w-12 shrink-0 rounded-full object-contain"
              />
              <span>{CLINIC_INFO.brandFullShort}</span>
            </a>

            <p className="mt-4 text-sm leading-relaxed text-[#55637A]">
              {CLINIC_INFO.fullTitle}. {CLINIC_INFO.hospitalAffiliation}.
            </p>
            <p className="mt-3 text-xs leading-relaxed text-[#748299]">
              Chuyên nội khớp chuyên sâu, siêu âm khớp, tiêm khớp, tiêm ngoài màng cứng và y học tái tạo.
            </p>
          </div>

          {/* Column 2: Direct Contact */}
          <div className="md:justify-self-end md:max-w-md md:w-full">
            <h2 className="text-sm font-bold text-[#121B3A]">Liên hệ trực tiếp</h2>
            <p className="mt-3 text-xs leading-relaxed text-[#748299]">
              Gọi trực tiếp để đặt lịch khám cùng BS. CKII. Phan Thanh Tuấn
            </p>
            <div className="mt-3 flex flex-col items-start gap-2">
              <a
                href={`tel:${CLINIC_INFO.hotlineRaw}`}
                className="inline-flex items-center gap-2.5 font-[family-name:var(--font-mono)] text-lg font-bold text-[#273A8C] transition-colors duration-150 hover:text-[#449A73] tabular-nums"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#449A73]" aria-hidden="true" />
                <span>{CLINIC_INFO.hotline}</span>
              </a>
              <a
                href={`tel:${CLINIC_INFO.hotlineSecondaryRaw}`}
                className="inline-flex items-center gap-2.5 font-[family-name:var(--font-mono)] text-lg font-bold text-[#273A8C] transition-colors duration-150 hover:text-[#449A73] tabular-nums"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#449A73]" aria-hidden="true" />
                <span>{CLINIC_INFO.hotlineSecondary}</span>
              </a>
            </div>
            <p className="mt-3.5 text-xs leading-relaxed text-[#55637A]">
              {CLINIC_INFO.address}
            </p>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-100 pt-6 text-center text-xs text-[#748299]">
          <p>
            © {new Date().getFullYear()} {CLINIC_INFO.fullTitle}. Bảo lưu mọi quyền.
          </p>
        </div>
      </div>
    </footer>
  );
}
