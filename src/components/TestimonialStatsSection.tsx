import { useState } from 'react';
import { ArrowLeft, ArrowRight, Award, GraduationCap, ScanSearch } from 'lucide-react';
import { CLINIC_STATS, PATIENT_OUTCOMES } from '../data/clinicData';
import { Reveal } from './Reveal';

function StatIcon({ index }: { index: number }) {
  const iconClass = 'h-9 w-9 shrink-0 stroke-[1.4] text-white/95';
  if (index === 0) return <GraduationCap className={iconClass} aria-hidden="true" />;
  if (index === 1) return <Award className={iconClass} aria-hidden="true" />;
  return <ScanSearch className={iconClass} aria-hidden="true" />;
}

export function TestimonialStatsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const current = PATIENT_OUTCOMES[activeIndex];

  const handlePrev = () => {
    setDirection('prev');
    setActiveIndex((prev) => (prev === 0 ? PATIENT_OUTCOMES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection('next');
    setActiveIndex((prev) => (prev === PATIENT_OUTCOMES.length - 1 ? 0 : prev + 1));
  };

  const handleJump = (index: number) => {
    if (index === activeIndex) return;
    setDirection(index > activeIndex ? 'next' : 'prev');
    setActiveIndex(index);
  };

  const progressRatio = (activeIndex + 1) / PATIENT_OUTCOMES.length;

  return (
    <section id="cam-nhan" className="bg-[#F3F6FA] py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left column: Directional animated patient testimonial slider */}
          <Reveal className="lg:col-span-7">
            <div className="flex items-center gap-2.5">
              <span className="h-[1.5px] w-6 bg-[#273A8C]" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-[0.14em] text-[#273A8C]">
                CẢM NHẬN BỆNH NHÂN
              </p>
            </div>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#121B3A] lg:text-[38px]">
              Người Bệnh Nói Gì Về Phòng Khám Bác Sỹ Tuấn
            </h2>

            <div className="mt-7 min-h-[210px] overflow-hidden">
              <figure
                key={current.id}
                className={
                  direction === 'next' ? 'animate-slide-right' : 'animate-slide-left'
                }
              >
                <p className="text-xs font-semibold text-[#F06449]">
                  {current.condition} · {current.duration} · {current.resultMetric}
                </p>

                <blockquote className="mt-4 max-w-[58ch] text-base italic leading-relaxed text-[#55637A] lg:text-[17px]">
                  “{current.quote}”
                </blockquote>

                <figcaption className="mt-6 flex items-center gap-4">
                  <div
                    aria-hidden="true"
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#273A8C] font-[family-name:var(--font-display)] text-sm font-bold text-white"
                  >
                    {current.initials}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#121B3A]">{current.patientName}</p>
                    <p className="mt-0.5 text-xs text-[#748299]">{current.profile}</p>
                  </div>
                </figcaption>
              </figure>
            </div>

            {/* Animated progress bar + slide buttons + Royal Indigo square arrows */}
            <div className="mt-8 flex items-center justify-between gap-6 border-t border-slate-200/80 pt-6">
              <div className="flex items-center gap-3 font-[family-name:var(--font-mono)] text-xs font-medium text-[#121B3A] tabular-nums">
                <span>{activeIndex + 1}</span>
                <div className="relative h-[2px] w-20 overflow-hidden bg-slate-200">
                  <span
                    className="block h-full w-full origin-left bg-[#273A8C] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{ transform: `scaleX(${progressRatio})` }}
                  />
                </div>
                <span className="text-[#748299]">{PATIENT_OUTCOMES.length}</span>

                <div className="ml-2 hidden items-center gap-1.5 sm:flex">
                  {PATIENT_OUTCOMES.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleJump(idx)}
                      aria-label={`Chuyển đến cảm nhận ${idx + 1}`}
                      className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                        idx === activeIndex
                          ? 'w-6 bg-[#449A73]'
                          : 'w-2 bg-slate-300 hover:bg-[#273A8C]/50'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Xem cảm nhận trước"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-[2px] bg-[#273A8C] text-white transition-all duration-150 hover:bg-[#449A73] active:scale-95"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Xem cảm nhận tiếp theo"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-[2px] bg-[#273A8C] text-white transition-all duration-150 hover:bg-[#449A73] active:scale-95"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </Reveal>

          {/* Right column: Royal Indigo Vertical Credential & Precision Stats Card */}
          <Reveal className="lg:col-span-5 lg:pl-8" delayMs={120}>
            <div className="rounded-[2px] bg-[#273A8C] p-8 text-white shadow-[0_18px_40px_rgba(39,58,140,0.25)] transition-transform duration-300 hover:-translate-y-0.5 sm:p-10">
              <div className="divide-y divide-white/15">
                {CLINIC_STATS.map((stat, index) => (
                  <div
                    key={stat.id}
                    className="flex items-center gap-5 py-6 first:pt-1 last:pb-1"
                  >
                    <StatIcon index={index} />
                    <div>
                      <p className="font-[family-name:var(--font-mono)] text-3xl font-bold leading-none tracking-tight tabular-nums">
                        {stat.value}
                      </p>
                      <p className="mt-2 text-xs font-semibold tracking-[0.1em] text-white/85">
                        {stat.label}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
