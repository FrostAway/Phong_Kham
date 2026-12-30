import { Award, Plus, ScanSearch, Stethoscope } from 'lucide-react';
import { WHY_CHOOSE_ITEMS, type WhyChooseItem } from '../data/clinicData';
import { Reveal } from './Reveal';

function WhyIcon({ iconKey }: { iconKey: WhyChooseItem['iconKey'] }) {
  const iconClass =
    'h-11 w-11 stroke-[1.35] text-[#F06449] transition-transform duration-300 group-hover:-translate-y-1';
  switch (iconKey) {
    case 'doctor':
      return <Stethoscope className={iconClass} aria-hidden="true" />;
    case 'cert':
      return <Award className={iconClass} aria-hidden="true" />;
    case 'ultrasound':
      return <ScanSearch className={iconClass} aria-hidden="true" />;
  }
}

export function WhyChooseSection() {
  return (
    <section className="bg-[#F3F6FA] py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <div className="flex items-center gap-2.5">
            <span className="h-[1.5px] w-6 bg-[#273A8C]" aria-hidden="true" />
            <p className="text-xs font-semibold tracking-[0.14em] text-[#273A8C]">
              LỢI THẾ CHUYÊN MÔN
            </p>
          </div>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#121B3A] lg:text-[38px]">
            Lý Do Người Bệnh Tin Chọn Phòng Khám Bác Sỹ Tuấn
          </h2>

          <p className="mt-3.5 text-sm leading-relaxed text-[#55637A] lg:text-[15px]">
            Đào tạo chuyên sâu bài bản từ tuyến Trung ương kết hợp trang thiết bị siêu âm khớp và
            quy trình vô khuẩn nghiêm ngặt ngay tại Nghệ An.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {WHY_CHOOSE_ITEMS.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 90} className="flex">
              <article className="group flex flex-1 flex-col justify-between rounded-[2px] bg-white p-8 shadow-[0_10px_30px_rgba(18,27,58,0.05)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_16px_38px_rgba(18,27,58,0.09)]">
                <div>
                  <div className="mb-6">
                    <WhyIcon iconKey={item.iconKey} />
                  </div>
                  <h3 className="text-xl font-bold text-[#121B3A]">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#55637A]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-7 pt-2">
                  <a
                    href={item.targetHref}
                    className="inline-flex min-h-10 items-center gap-1.5 text-xs font-semibold tracking-wider text-[#449A73] transition-colors duration-150 hover:text-[#273A8C] whitespace-nowrap"
                  >
                    <span>{item.actionLabel.toUpperCase()}</span>
                    <Plus
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-90"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
