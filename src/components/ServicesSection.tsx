import { useEffect, useRef, useState } from 'react';
import {
  Activity,
  Check,
  HeartPulse,
  Plus,
  ScanSearch,
  ShieldPlus,
  Stethoscope,
  Syringe,
  X,
} from 'lucide-react';
import {
  CLINIC_SERVICES,
  SERVICE_CATEGORIES,
  type ClinicService,
  type ServiceCategory,
} from '../data/clinicData';
import { ClinicImage } from './ClinicImage';
import { Reveal } from './Reveal';

interface ServicesSectionProps {
  onSelectServiceForBooking: (serviceTitle: string) => void;
}

function ServiceIcon({ iconKey }: { iconKey: ClinicService['iconKey'] }) {
  const iconClass =
    'h-10 w-10 stroke-[1.4] text-[#F06449] transition-transform duration-300 group-hover:-translate-y-1';
  switch (iconKey) {
    case 'exam':
      return <Stethoscope className={iconClass} aria-hidden="true" />;
    case 'ultrasound':
      return <ScanSearch className={iconClass} aria-hidden="true" />;
    case 'injection':
      return <Syringe className={iconClass} aria-hidden="true" />;
    case 'epidural':
      return <ShieldPlus className={iconClass} aria-hidden="true" />;
    case 'rehab':
      return <Activity className={iconClass} aria-hidden="true" />;
    case 'sport':
      return <HeartPulse className={iconClass} aria-hidden="true" />;
  }
}

export function ServicesSection({ onSelectServiceForBooking }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const [showAllInDefault, setShowAllInDefault] = useState(false);
  const [selectedService, setSelectedService] = useState<ClinicService | null>(null);

  const tabContainerRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [indicatorStyle, setIndicatorStyle] = useState<{
    left: number;
    top: number;
    width: number;
    height: number;
    ready: boolean;
  }>({ left: 0, top: 0, width: 0, height: 0, ready: false });

  useEffect(() => {
    const updateIndicator = () => {
      const activeButton = tabRefs.current[activeCategory];
      if (!activeButton) return;
      setIndicatorStyle({
        left: activeButton.offsetLeft,
        top: activeButton.offsetTop,
        width: activeButton.offsetWidth,
        height: activeButton.offsetHeight,
        ready: true,
      });
    };

    updateIndicator();
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [activeCategory]);

  const filteredServices =
    activeCategory === 'all'
      ? showAllInDefault
        ? CLINIC_SERVICES
        : CLINIC_SERVICES.slice(0, 4)
      : CLINIC_SERVICES.filter((service) => service.category === activeCategory);

  useEffect(() => {
    if (!selectedService) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedService(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedService]);

  return (
    <section id="dich-vu" className="bg-[#F3F6FA] py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        {/* Centered heading */}
        <Reveal className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2.5">
            <span className="h-[1.5px] w-6 bg-[#273A8C]" aria-hidden="true" />
            <p className="text-xs font-semibold tracking-[0.14em] text-[#273A8C]">
              DỊCH VỤ CHUYÊN KHOA
            </p>
          </div>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#121B3A] lg:text-[38px]">
            Chẩn Đoán & Điều Trị Cơ Xương Khớp Chuyên Sâu
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#55637A]">
            Thực hiện trực tiếp bởi BS. CKII. Phan Thanh Tuấn theo tiêu chuẩn Bệnh viện Chấn thương
            Chỉnh hình và Bệnh viện Bạch Mai.
          </p>
        </Reveal>

        {/* Smooth Sliding Active Indicator Tab Bar */}
        <Reveal className="mt-8 flex justify-center" delayMs={80}>
          <div
            ref={tabContainerRef}
            role="tablist"
            aria-label="Lọc dịch vụ theo chuyên khoa"
            className="relative inline-flex flex-wrap items-center justify-center gap-1 rounded-[2px] border border-slate-200 bg-white p-1 shadow-[0_4px_16px_rgba(18,27,58,0.04)]"
          >
            {indicatorStyle.ready && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute rounded-[2px] bg-[#273A8C] transition-[transform,width,height] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{
                  width: `${indicatorStyle.width}px`,
                  height: `${indicatorStyle.height}px`,
                  transform: `translate3d(${indicatorStyle.left}px, ${indicatorStyle.top}px, 0)`,
                  left: 0,
                  top: 0,
                }}
              />
            )}

            {SERVICE_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  ref={(el) => {
                    tabRefs.current[category.id] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category.id)}
                  className={`relative z-10 min-h-10 cursor-pointer rounded-[2px] px-4 py-2 text-xs font-semibold transition-colors duration-200 whitespace-nowrap shrink-0 sm:text-sm ${
                    isActive
                      ? 'text-white'
                      : 'text-[#55637A] hover:text-[#121B3A]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Animated Service Cards Grid */}
        <div
          className={`mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 ${
            filteredServices.length === 1
              ? 'lg:mx-auto lg:max-w-md lg:grid-cols-1'
              : filteredServices.length === 2
                ? 'lg:mx-auto lg:max-w-3xl lg:grid-cols-2'
                : filteredServices.length === 3
                  ? 'lg:grid-cols-3'
                  : 'lg:grid-cols-4'
          }`}
        >
          {filteredServices.map((service, index) => (
            <article
              key={`${activeCategory}-${service.id}`}
              style={{ animationDelay: `${index * 55}ms` }}
              className="animate-tab-card group flex flex-col justify-between rounded-[2px] bg-white p-7 shadow-[0_10px_30px_rgba(18,27,58,0.05)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_16px_38px_rgba(18,27,58,0.09)]"
            >
              <div>
                <div className="mb-5">
                  <ServiceIcon iconKey={service.iconKey} />
                </div>

                <h3 className="text-lg font-bold leading-snug text-[#121B3A]">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#55637A]">
                  {service.shortDesc}
                </p>
              </div>

              <div className="mt-6 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedService(service)}
                  className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 text-xs font-semibold tracking-wider text-[#449A73] transition-colors duration-150 hover:text-[#273A8C] whitespace-nowrap"
                >
                  <span>XEM CHI TIẾT</span>
                  <Plus
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-90"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Toggle for remaining 2 services (PHCN & Sports injury) */}
        {activeCategory === 'all' && (
          <div className="mt-9 text-center">
            <button
              type="button"
              onClick={() => setShowAllInDefault((prev) => !prev)}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-[2px] border border-[#273A8C]/25 bg-white px-5 py-2.5 text-xs font-semibold tracking-wider text-[#273A8C] transition-all duration-200 hover:bg-[#273A8C] hover:text-white whitespace-nowrap"
            >
              <span>
                {showAllInDefault
                  ? 'THU GỌN DANH SÁCH DỊCH VỤ'
                  : 'XEM THÊM PHỤC HỒI CHỨC NĂNG & CHẤN THƯƠNG THỂ THAO'}
              </span>
              <Plus
                className={`h-3.5 w-3.5 transition-transform duration-300 ${
                  showAllInDefault ? 'rotate-45' : 'rotate-0'
                }`}
                aria-hidden="true"
              />
            </button>
          </div>
        )}
      </div>

      {/* Animated Service Detail Modal */}
      {selectedService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          className="animate-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-[#121B3A]/60 p-4 backdrop-blur-[2px]"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="animate-modal-panel max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[2px] bg-white p-6 shadow-xl sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#273A8C]">
                  {selectedService.categoryLabel.toUpperCase()} · {selectedService.durationMeta}
                </p>
                <h3
                  id="service-modal-title"
                  className="mt-2 text-2xl font-bold leading-snug text-[#121B3A]"
                >
                  {selectedService.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label="Đóng chi tiết dịch vụ"
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-[2px] border border-slate-200 text-[#55637A] transition-colors duration-150 hover:bg-[#F3F6FA] hover:text-[#121B3A]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 aspect-[16/10] w-full overflow-hidden rounded-[2px] bg-[#EEF3F8]">
              <ClinicImage
                src={selectedService.image}
                alt={selectedService.imageAlt}
                fallbackTitle={selectedService.title}
                className="h-full w-full object-cover"
              />
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#55637A] sm:text-[15px]">
              {selectedService.fullDesc}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-6 border-t border-slate-200/80 pt-6 sm:grid-cols-2">
              <div>
                <h4 className="text-sm font-bold text-[#121B3A]">
                  Dấu hiệu nên thăm khám sớm
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#55637A]">
                  {selectedService.symptoms.map((symptom) => (
                    <li key={symptom} className="flex items-start gap-2.5">
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-[#F06449]"
                        aria-hidden="true"
                      />
                      <span>{symptom}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-bold text-[#121B3A]">
                  Quy trình thực hiện tại phòng khám
                </h4>
                <ol className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#55637A]">
                  {selectedService.protocolSteps.map((step, idx) => (
                    <li key={step} className="flex items-start gap-2.5">
                      <span className="pt-0.5 font-[family-name:var(--font-mono)] text-xs font-medium text-[#273A8C]">
                        0{idx + 1}.
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="mt-6 rounded-[2px] bg-[#F3F6FA] p-4">
              <p className="text-xs font-semibold text-[#273A8C]">Hiệu quả điều trị mong đợi</p>
              <p className="mt-1 text-sm leading-relaxed text-[#55637A]">
                {selectedService.expectedOutcome}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-slate-200/80 pt-5">
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="min-h-11 cursor-pointer rounded-[2px] border border-slate-200 px-5 py-2.5 text-sm font-semibold text-[#55637A] transition-colors duration-150 hover:bg-[#F3F6FA] hover:text-[#121B3A] whitespace-nowrap"
              >
                Đóng
              </button>
              <button
                type="button"
                onClick={() => {
                  const title = selectedService.title;
                  setSelectedService(null);
                  onSelectServiceForBooking(title);
                }}
                className="group inline-flex min-h-11 cursor-pointer items-stretch overflow-hidden rounded-[2px] bg-[#449A73] text-xs font-semibold tracking-wider text-white transition-colors duration-150 hover:bg-[#367F5E] whitespace-nowrap"
              >
                <span className="flex items-center px-5 py-2.5">ĐẶT LỊCH DỊCH VỤ NÀY</span>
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
      )}
    </section>
  );
}
