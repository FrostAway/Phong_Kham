import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { CLINIC_ASSETS, FAQ_ITEMS } from '../data/clinicData';
import { ClinicImage } from './ClinicImage';
import { Reveal } from './Reveal';

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <section id="hoi-dap" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Smooth CSS Grid collapse/expand accordion */}
          <Reveal className="lg:col-span-6">
            <div className="mb-6">
              <div className="flex items-center gap-2.5">
                <span className="h-[1.5px] w-6 bg-[#273A8C]" aria-hidden="true" />
                <p className="text-xs font-semibold tracking-[0.14em] text-[#273A8C]">
                  GIẢI ĐÁP THƯỜNG GẶP
                </p>
              </div>
              <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-[#121B3A] lg:text-3xl">
                Câu hỏi người bệnh quan tâm trước khi thăm khám
              </h2>
            </div>

            <div className="space-y-3">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div
                    key={item.id}
                    className="overflow-hidden rounded-[2px] border border-slate-200/80 bg-white shadow-[0_6px_20px_rgba(18,27,58,0.03)] transition-shadow duration-200 hover:shadow-[0_10px_24px_rgba(18,27,58,0.06)]"
                  >
                    <button
                      type="button"
                      onClick={() => handleToggle(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      className={`flex min-h-12 w-full cursor-pointer items-center justify-between gap-4 px-5 py-3.5 text-left text-sm font-semibold transition-colors duration-200 ${
                        isOpen
                          ? 'bg-[#273A8C] text-white'
                          : 'bg-white text-[#121B3A] hover:bg-[#F3F6FA]'
                      }`}
                    >
                      <span>{item.question}</span>
                      <span className="relative flex h-4 w-4 shrink-0 items-center justify-center">
                        <Plus
                          className={`absolute h-4 w-4 text-[#273A8C] transition-all duration-200 ${
                            isOpen ? 'rotate-90 scale-75 opacity-0' : 'rotate-0 scale-100 opacity-100'
                          }`}
                          aria-hidden="true"
                        />
                        <Minus
                          className={`absolute h-4 w-4 text-white transition-all duration-200 ${
                            isOpen ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-75 opacity-0'
                          }`}
                          aria-hidden="true"
                        />
                      </span>
                    </button>

                    <div
                      id={`faq-panel-${item.id}`}
                      data-open={isOpen ? 'true' : 'false'}
                      className="collapse-grid"
                    >
                      <div className="collapse-inner">
                        <div className="border-t border-slate-100 bg-white px-5 py-4 text-sm leading-relaxed text-[#55637A]">
                          {item.answer}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>

          {/* Right column: Real sterile ultrasound-guided joint injection photo */}
          <Reveal className="lg:col-span-6" delayMs={120}>
            <div className="group aspect-[4/4.3] overflow-hidden rounded-[2px] bg-[#EEF3F8] shadow-[0_14px_36px_rgba(18,27,58,0.08)] sm:aspect-[4/3.6]">
              <ClinicImage
                src={CLINIC_ASSETS.injectionUltrasound2}
                alt="BS. CKII. Phan Thanh Tuấn thực hiện tiêm khớp dưới hướng dẫn siêu âm vô khuẩn"
                fallbackTitle="Tiêm khớp dưới hướng dẫn siêu âm vô khuẩn"
                className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
