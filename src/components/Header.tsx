import { useEffect, useState } from 'react';
import { MapPin, Menu, Phone, Plus, X } from 'lucide-react';
import { CLINIC_ASSETS, CLINIC_INFO } from '../data/clinicData';

interface HeaderProps {
  onBookClick: () => void;
}

const NAV_LINKS = [
  { href: '#ve-chung-toi', label: 'Giới thiệu' },
  { href: '#dich-vu', label: 'Dịch vụ' },
  { href: '#hoi-dap', label: 'Hỏi đáp' },
  { href: '#bac-si', label: 'Bác sĩ' },
  { href: '#lien-he', label: 'Liên hệ' },
];

export function Header({ onBookClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleMobileLinkClick = () => {
    setMobileMenuOpen(false);
  };

  const handleMobileBookClick = () => {
    setMobileMenuOpen(false);
    onBookClick();
  };

  return (
    <>
      {/* Non-sticky top utility bar (desktop only) */}
      <div className="hidden border-b border-slate-200/80 bg-[#F3F6FA] text-xs text-[#55637A] lg:block">
        <div className="mx-auto flex h-9 max-w-[1200px] items-center justify-between gap-6 px-6 lg:px-8">
          <div className="flex items-center gap-6">
            <a
              href={`tel:${CLINIC_INFO.hotlineRaw}`}
              className="inline-flex items-center gap-1.5 font-[family-name:var(--font-mono)] font-medium text-[#121B3A] transition-colors duration-150 hover:text-[#273A8C] tabular-nums"
            >
              <Phone className="h-3.5 w-3.5 text-[#F06449]" aria-hidden="true" />
              <span>{CLINIC_INFO.hotline}</span>
            </a>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#273A8C]" aria-hidden="true" />
              <span>{CLINIC_INFO.shortAddress}</span>
            </span>
          </div>

          <div className="flex items-center gap-3 text-[#273A8C]">
            <span className="font-medium">
              Trực tiếp BS. CKII Bệnh viện Chấn thương Chỉnh hình
            </span>
          </div>
        </div>
      </div>

      {/* Sticky 3-Zone Main Navigation Bar */}
      <header
        className={`sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-sm transition-shadow duration-200 ${
          isScrolled ? 'shadow-[0_6px_24px_rgba(18,27,58,0.07)]' : ''
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-6 lg:px-8">
          {/* Zone 1: Official clinic logo + clean single-line brand wordmark */}
          <a
            href="#gioi-thieu"
            className="inline-flex items-center gap-2.5 font-[family-name:var(--font-display)] text-base font-bold tracking-tight text-[#121B3A] transition-colors duration-150 hover:text-[#273A8C] whitespace-nowrap shrink-0 sm:text-lg"
          >
            <img
              src={CLINIC_ASSETS.logo}
              alt="Logo Phòng khám Cơ Xương Khớp và Phục hồi Chức năng Bác Sỹ Tuấn"
              referrerPolicy="no-referrer"
              className="h-10 w-10 shrink-0 rounded-full object-contain"
            />
            <span>{CLINIC_INFO.brandFullShort}</span>
          </a>

          {/* Zone 2: 5 clean single-line text nav links */}
          <nav
            aria-label="Điều hướng chính"
            className="hidden items-center gap-7 md:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 text-sm font-semibold text-[#121B3A]/80 transition-colors duration-150 hover:text-[#273A8C] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-[#F06449] after:transition-transform after:duration-200 hover:after:scale-x-100 whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single coral split-CTA button (+ smooth mobile menu toggle) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onBookClick}
              className="group hidden min-h-10 cursor-pointer items-stretch overflow-hidden rounded-[2px] bg-[#449A73] text-xs font-semibold tracking-wide text-white transition-colors duration-150 hover:bg-[#367F5E] whitespace-nowrap shrink-0 sm:inline-flex"
            >
              <span className="flex items-center px-4 py-2.5">Đặt lịch khám</span>
              <span className="flex items-center justify-center border-l border-white/25 px-3">
                <Plus
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-90"
                  aria-hidden="true"
                />
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Đóng danh mục điều hướng' : 'Mở danh mục điều hướng'}
              className="relative inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[2px] border border-slate-200 text-[#121B3A] transition-colors duration-150 hover:bg-[#F3F6FA] md:hidden"
            >
              <Menu
                className={`h-5 w-5 transition-all duration-200 ${
                  mobileMenuOpen ? 'rotate-90 scale-75 opacity-0' : 'rotate-0 scale-100 opacity-100'
                }`}
                aria-hidden="true"
              />
              <X
                className={`absolute h-5 w-5 transition-all duration-200 ${
                  mobileMenuOpen ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-75 opacity-0'
                }`}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {/* Smooth CSS Grid expand/collapse mobile navigation drawer */}
        <div
          data-open={mobileMenuOpen ? 'true' : 'false'}
          className="collapse-grid md:hidden"
          aria-hidden={!mobileMenuOpen}
        >
          <div className="collapse-inner border-t border-slate-200/80 bg-white">
            <nav aria-label="Điều hướng di động" className="flex flex-col gap-1 px-6 py-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  tabIndex={mobileMenuOpen ? 0 : -1}
                  onClick={handleMobileLinkClick}
                  className="flex min-h-11 items-center rounded-sm px-2 text-base font-medium text-[#121B3A] transition-colors duration-150 hover:bg-[#F3F6FA] hover:text-[#273A8C]"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3">
                <button
                  type="button"
                  tabIndex={mobileMenuOpen ? 0 : -1}
                  onClick={handleMobileBookClick}
                  className="flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-[2px] bg-[#449A73] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#367F5E] whitespace-nowrap"
                >
                  <span>Đặt lịch khám</span>
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}
