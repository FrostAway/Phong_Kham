import { useEffect, useState } from 'react';
import { Check, Plus, X } from 'lucide-react';
import { HEALTH_ARTICLES, type HealthArticle } from '../data/clinicData';
import { ClinicImage } from './ClinicImage';
import { Reveal } from './Reveal';

interface ArticlesSectionProps {
  onBookClick: () => void;
}

export function ArticlesSection({ onBookClick }: ArticlesSectionProps) {
  const [activeArticle, setActiveArticle] = useState<HealthArticle | null>(null);

  useEffect(() => {
    if (!activeArticle) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveArticle(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeArticle]);

  return (
    <section id="kien-thuc" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2.5">
            <span className="h-[1.5px] w-6 bg-[#273A8C]" aria-hidden="true" />
            <p className="text-xs font-semibold tracking-[0.14em] text-[#273A8C]">
              KIẾN THỨC Y KHOA
            </p>
          </div>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#121B3A] lg:text-[38px]">
            Cẩm Nang Chăm Sóc Cơ Xương Khớp
          </h2>
        </Reveal>

        {/* 3-column overlapping white card grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {HEALTH_ARTICLES.map((article, idx) => (
            <Reveal key={article.id} delayMs={idx * 90} className="flex">
              <article className="group flex flex-1 flex-col">
                <div className="aspect-[16/10] w-full overflow-hidden rounded-[2px] bg-[#EEF3F8]">
                  <ClinicImage
                    src={article.image}
                    alt={article.imageAlt}
                    fallbackTitle={article.title}
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>

                <div className="relative z-10 -mt-9 ml-4 flex flex-1 flex-col justify-between rounded-[2px] bg-white p-6 shadow-[0_12px_32px_rgba(18,27,58,0.07)] transition-[transform,box-shadow] duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_18px_40px_rgba(18,27,58,0.11)]">
                  <div>
                    <p className="text-xs font-medium text-[#748299]">
                      <span className="font-semibold text-[#273A8C]">{article.category}</span>
                      <span className="mx-2" aria-hidden="true">
                        ·
                      </span>
                      <span>{article.date}</span>
                    </p>

                    <h3 className="mt-2.5 text-lg font-bold leading-snug text-[#121B3A]">
                      {article.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#55637A]">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-5 pt-2">
                    <button
                      type="button"
                      onClick={() => setActiveArticle(article)}
                      className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 text-xs font-semibold tracking-wider text-[#449A73] transition-colors duration-150 hover:text-[#273A8C] whitespace-nowrap"
                    >
                      <span>ĐỌC TIẾP</span>
                      <Plus
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-90"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Animated Medical Article Reader Modal */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          className="animate-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-[#121B3A]/60 p-4 backdrop-blur-[2px]"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="animate-modal-panel max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[2px] bg-white p-6 shadow-xl sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#273A8C]">
                  {activeArticle.category} · {activeArticle.date} · {activeArticle.readTime}
                </p>
                <h3
                  id="article-modal-title"
                  className="mt-2 text-2xl font-bold leading-snug text-[#121B3A]"
                >
                  {activeArticle.title}
                </h3>
                <p className="mt-1.5 text-xs text-[#748299]">
                  Cố vấn chuyên môn: {activeArticle.author}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Đóng bài viết"
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-[2px] border border-slate-200 text-[#55637A] transition-colors duration-150 hover:bg-[#F3F6FA] hover:text-[#121B3A]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 aspect-[16/10] w-full overflow-hidden rounded-[2px] bg-[#EEF3F8]">
              <ClinicImage
                src={activeArticle.image}
                alt={activeArticle.imageAlt}
                fallbackTitle={activeArticle.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#55637A] sm:text-[15px]">
              {activeArticle.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {activeArticle.secondaryImage && (
              <figure className="mt-6 overflow-hidden rounded-[2px] border border-slate-200/80 bg-[#F3F6FA]">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <ClinicImage
                    src={activeArticle.secondaryImage}
                    alt={activeArticle.secondaryCaption ?? activeArticle.title}
                    fallbackTitle={activeArticle.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                {activeArticle.secondaryCaption && (
                  <figcaption className="px-4 py-2.5 text-xs text-[#55637A]">
                    {activeArticle.secondaryCaption}
                  </figcaption>
                )}
              </figure>
            )}

            <div className="mt-6 rounded-[2px] bg-[#F3F6FA] p-5">
              <h4 className="text-sm font-bold text-[#121B3A]">Lưu ý quan trọng từ bác sĩ</h4>
              <ul className="mt-3 space-y-2 text-sm text-[#55637A]">
                {activeArticle.keyTakeaways.map((tip) => (
                  <li key={tip} className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#F06449]"
                      aria-hidden="true"
                    />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-slate-200/80 pt-5">
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="min-h-11 cursor-pointer rounded-[2px] border border-slate-200 px-5 py-2.5 text-sm font-semibold text-[#55637A] transition-colors duration-150 hover:bg-[#F3F6FA]"
              >
                Đóng
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveArticle(null);
                  onBookClick();
                }}
                className="group inline-flex min-h-11 cursor-pointer items-stretch overflow-hidden rounded-[2px] bg-[#449A73] text-xs font-semibold tracking-wider text-white transition-colors duration-150 hover:bg-[#367F5E] whitespace-nowrap"
              >
                <span className="flex items-center px-5 py-2.5">ĐẶT LỊCH TƯ VẤN BS TUẤN</span>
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
