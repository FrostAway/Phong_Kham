import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  MapPin,
  Phone,
  Plus,
  Stethoscope,
} from 'lucide-react';
import {
  CLINIC_ASSETS,
  CLINIC_INFO,
  CLINIC_SERVICES,
  LEAD_DOCTOR,
} from '../data/clinicData';
import { ClinicImage } from './ClinicImage';
import { Reveal } from './Reveal';

interface ContactSectionProps {
  preselectedService: string;
  focusTrigger: number;
}

interface BookingFormState {
  fullName: string;
  phone: string;
  service: string;
  preferredDate: string;
  timeSlot: string;
  notes: string;
}

interface BookingConfirmation {
  referenceCode: string;
  fullName: string;
  phone: string;
  service: string;
  preferredDate: string;
  timeSlot: string;
}

const TIME_SLOTS = [
  'Thứ 2 – Thứ 6 (16:30 – 19:00)',
  'Sáng Thứ 7 / Chủ nhật (08:00 – 12:00)',
  'Chiều Thứ 7 / Chủ nhật (13:30 – 18:00)',
];

function getTomorrowIsoDate(): string {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return date.toISOString().split('T')[0];
}

function formatVietnameseDate(isoDate: string): string {
  if (!isoDate) return 'Linh hoạt theo sắp xếp';
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

export function ContactSection({
  preselectedService,
  focusTrigger,
}: ContactSectionProps) {
  const nameInputRef = useRef<HTMLInputElement>(null);
  const [copiedAddress, setCopiedAddress] = useState(false);

  const [form, setForm] = useState<BookingFormState>({
    fullName: '',
    phone: '',
    service: preselectedService || CLINIC_SERVICES[0].title,
    preferredDate: getTomorrowIsoDate(),
    timeSlot: TIME_SLOTS[0],
    notes: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof BookingFormState, string>>>({});
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, service: preselectedService }));
      setConfirmation(null);
    }
  }, [preselectedService]);

  useEffect(() => {
    if (focusTrigger > 0) {
      setConfirmation(null);
      const timer = window.setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 450);
      return () => window.clearTimeout(timer);
    }
  }, [focusTrigger]);

  const handleCopyAddress = async () => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(CLINIC_INFO.address);
      }
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2400);
    } catch {
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2400);
    }
  };

  const validateForm = (): boolean => {
    const nextErrors: Partial<Record<keyof BookingFormState, string>> = {};
    const trimmedName = form.fullName.trim();
    const cleanedPhone = form.phone.replace(/[\s.-]/g, '');

    if (trimmedName.length < 2) {
      nextErrors.fullName = 'Vui lòng nhập họ và tên đầy đủ của người bệnh.';
    }

    if (!/^(0|\+84)(3|5|7|8|9)[0-9]{8}$/.test(cleanedPhone)) {
      nextErrors.phone =
        'Số điện thoại chưa đúng định dạng Việt Nam (gồm 10 chữ số, ví dụ 0982 976 667).';
    }

    if (!form.preferredDate) {
      nextErrors.preferredDate = 'Vui lòng chọn ngày dự kiến đến khám.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validateForm()) return;

    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const refCode = `BST-${randomNum}`;

    setConfirmation({
      referenceCode: refCode,
      fullName: form.fullName.trim(),
      phone: form.phone.trim(),
      service: form.service,
      preferredDate: form.preferredDate,
      timeSlot: form.timeSlot,
    });
    setErrors({});
  };

  const handleResetBooking = () => {
    setConfirmation(null);
    setForm((prev) => ({
      ...prev,
      fullName: '',
      phone: '',
      notes: '',
    }));
  };

  return (
    <section id="lien-he" className="bg-[#F3F6FA] py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <div className="flex items-center gap-2.5">
            <span className="h-[1.5px] w-6 bg-[#273A8C]" aria-hidden="true" />
            <p className="text-xs font-semibold tracking-[0.14em] text-[#273A8C]">
              LIÊN HỆ & ĐẶT LỊCH KHÁM
            </p>
          </div>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#121B3A] lg:text-[38px]">
            Đặt Lịch Khám Trực Tiếp Với BS. CKII. Phan Thanh Tuấn
          </h2>
          <p className="mt-3.5 text-sm leading-relaxed text-[#55637A] lg:text-[15px]">
            {CLINIC_INFO.hoursNote}
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Real address, phone, storefront image & Nghệ An road schematic */}
          <Reveal className="space-y-6 lg:col-span-5" delayMs={60}>
            <div className="space-y-6 rounded-[2px] bg-white p-6 shadow-[0_10px_30px_rgba(18,27,58,0.05)] lg:p-7">
              <div>
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#F06449]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold text-[#748299]">Địa chỉ phòng khám</p>
                    <p className="mt-1 text-sm font-semibold leading-relaxed text-[#121B3A]">
                      {CLINIC_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="mt-3 pl-8">
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#273A8C] transition-colors duration-150 hover:text-[#F06449] whitespace-nowrap"
                  >
                    {copiedAddress ? (
                      <span className="animate-fade-up inline-flex items-center gap-1.5 text-[#F06449]">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Đã sao chép địa chỉ</span>
                      </span>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Sao chép địa chỉ</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 border-t border-slate-100 pt-5 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#F06449]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold text-[#748299]">Điện thoại / Zalo</p>
                    <a
                      href={`tel:${CLINIC_INFO.hotlineRaw}`}
                      className="mt-1 block font-[family-name:var(--font-mono)] text-base font-bold text-[#273A8C] transition-colors duration-150 hover:text-[#F06449] tabular-nums"
                    >
                      {CLINIC_INFO.hotline}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Stethoscope
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#F06449]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold text-[#748299]">Bác sĩ phụ trách</p>
                    <p className="mt-1 text-sm font-semibold text-[#121B3A]">
                      {LEAD_DOCTOR.fullTitleName}
                    </p>
                    <p className="text-xs text-[#748299]">BV Chấn thương Chỉnh hình</p>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#748299]">
                  <Clock className="h-4 w-4 text-[#F06449]" aria-hidden="true" />
                  <span>Giờ mở cửa chính thức</span>
                </div>

                <dl className="mt-3 space-y-2.5 text-sm">
                  {CLINIC_INFO.hours.map((row) => (
                    <div
                      key={row.day}
                      className="flex items-center justify-between gap-4 border-b border-slate-100 pb-2 last:border-b-0 last:pb-0"
                    >
                      <dt className="text-[#55637A]">{row.day}</dt>
                      <dd className="font-[family-name:var(--font-mono)] text-xs font-medium text-[#273A8C] tabular-nums">
                        {row.time}
                      </dd>
                    </div>
                  ))}
                </dl>

                <p className="mt-4 text-xs leading-relaxed text-[#748299]">
                  {CLINIC_INFO.parkingNote}
                </p>
              </div>
            </div>

            {/* Real Clinic Facade Preview + Road Schematic */}
            <div className="overflow-hidden rounded-[2px] bg-white shadow-[0_10px_30px_rgba(18,27,58,0.05)]">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3">
                <span className="text-xs font-semibold text-[#121B3A]">
                  Mặt tiền & Sơ đồ đường Trương Văn Lĩnh
                </span>
                <span className="text-xs text-[#748299]">Vinh Phú, Nghệ An</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2">
                <div className="group aspect-[4/3] overflow-hidden bg-[#EEF3F8] sm:aspect-auto">
                  <ClinicImage
                    src={CLINIC_ASSETS.exterior}
                    alt="Mặt tiền Phòng khám Cơ Xương Khớp - Phục Hồi Chức Năng Bác Sỹ Tuấn đường Trương Văn Lĩnh"
                    fallbackTitle="Phòng khám Bác Sỹ Tuấn"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <svg
                  viewBox="0 0 260 200"
                  role="img"
                  aria-label="Sơ đồ vị trí KLK17 Trường Thịnh Phát, đường Trương Văn Lĩnh, phường Vinh Phú, Nghệ An"
                  className="block h-full w-full bg-[#F3F6FA]"
                >
                  <rect x="14" y="14" width="102" height="60" rx="2" fill="#E6ECF5" />
                  <rect x="132" y="14" width="114" height="60" rx="2" fill="#E6ECF5" />
                  <rect x="14" y="100" width="102" height="84" rx="2" fill="#E6ECF5" />
                  <rect x="132" y="100" width="114" height="84" rx="2" fill="#DCE9E4" />

                  <line x1="0" y1="87" x2="260" y2="87" stroke="#FFFFFF" strokeWidth="14" />
                  <line x1="124" y1="0" x2="124" y2="200" stroke="#FFFFFF" strokeWidth="11" />

                  <line
                    x1="0"
                    y1="87"
                    x2="260"
                    y2="87"
                    stroke="#CBD5E1"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />

                  <text
                    x="12"
                    y="90"
                    fill="#273A8C"
                    fontSize="8.5"
                    fontFamily="Manrope, sans-serif"
                    fontWeight="700"
                  >
                    Đ. TRƯƠNG VĂN LĨNH
                  </text>
                  <text
                    x="140"
                    y="142"
                    fill="#2C5E52"
                    fontSize="8.5"
                    fontFamily="Manrope, sans-serif"
                    fontWeight="600"
                  >
                    Khu liền kề
                  </text>
                  <text
                    x="140"
                    y="155"
                    fill="#2C5E52"
                    fontSize="8.5"
                    fontFamily="Manrope, sans-serif"
                    fontWeight="600"
                  >
                    Trường Thịnh Phát
                  </text>

                  <g transform="translate(182, 74)">
                    <circle cx="0" cy="0" r="12" fill="#F06449" fillOpacity="0.2" />
                    <circle cx="0" cy="0" r="5" fill="#F06449" stroke="#FFFFFF" strokeWidth="2" />
                    <rect x="-64" y="-34" width="128" height="22" rx="2" fill="#273A8C" />
                    <text
                      x="0"
                      y="-19"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="8.5"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                      fontWeight="600"
                    >
                      KLK17 · PK Bác Sỹ Tuấn
                    </text>
                  </g>
                </svg>
              </div>
            </div>
          </Reveal>

          {/* Right column: Appointment Booking Form */}
          <Reveal className="lg:col-span-7" delayMs={140}>
            <div className="rounded-[2px] bg-white p-6 shadow-[0_10px_30px_rgba(18,27,58,0.05)] sm:p-8">
              {confirmation ? (
                <div className="animate-modal-panel py-4" role="status" aria-live="polite">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-[2px] bg-[#273A8C]/10 text-[#273A8C]">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>

                  <h3 className="mt-5 text-2xl font-bold text-[#121B3A]">
                    Đã ghi nhận thông tin đặt lịch khám
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#55637A]">
                    Cảm ơn{' '}
                    <span className="font-semibold text-[#121B3A]">{confirmation.fullName}</span>.
                    Phòng khám sẽ liên hệ qua số{' '}
                    <span className="font-[family-name:var(--font-mono)] font-medium text-[#121B3A] tabular-nums">
                      {confirmation.phone}
                    </span>{' '}
                    để xác nhận giờ khám trực tiếp cùng {LEAD_DOCTOR.fullTitleName}.
                  </p>

                  <dl className="mt-6 space-y-3 rounded-[2px] border border-slate-200/80 bg-[#F3F6FA] p-5 text-sm">
                    <div className="flex flex-wrap justify-between gap-2 border-b border-slate-200/70 pb-2.5">
                      <dt className="text-[#748299]">Mã phiếu hẹn</dt>
                      <dd className="font-[family-name:var(--font-mono)] font-semibold text-[#273A8C] tabular-nums">
                        {confirmation.referenceCode}
                      </dd>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2 border-b border-slate-200/70 pb-2.5">
                      <dt className="text-[#748299]">Dịch vụ đăng ký</dt>
                      <dd className="text-right font-semibold text-[#121B3A]">
                        {confirmation.service}
                      </dd>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2 border-b border-slate-200/70 pb-2.5">
                      <dt className="text-[#748299]">Bác sĩ thăm khám</dt>
                      <dd className="text-right font-medium text-[#121B3A]">
                        {LEAD_DOCTOR.fullTitleName}
                      </dd>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2">
                      <dt className="text-[#748299]">Thời gian dự kiến</dt>
                      <dd className="text-right font-medium text-[#121B3A] tabular-nums">
                        {formatVietnameseDate(confirmation.preferredDate)} · {confirmation.timeSlot}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={handleResetBooking}
                      className="group inline-flex min-h-11 cursor-pointer items-stretch overflow-hidden rounded-[2px] bg-[#449A73] text-xs font-semibold tracking-wider text-white transition-colors duration-150 hover:bg-[#367F5E] whitespace-nowrap"
                    >
                      <span className="flex items-center px-5 py-2.5">ĐẶT THÊM LỊCH HẸN KHÁC</span>
                      <span className="flex items-center justify-center border-l border-white/25 px-3">
                        <Plus
                          className="h-4 w-4 transition-transform duration-200 group-hover:rotate-90"
                          aria-hidden="true"
                        />
                      </span>
                    </button>
                    <a
                      href={`tel:${CLINIC_INFO.hotlineRaw}`}
                      className="inline-flex min-h-11 items-center font-[family-name:var(--font-mono)] text-sm font-semibold text-[#273A8C] underline decoration-[#273A8C]/35 underline-offset-4 transition-colors duration-150 hover:text-[#F06449] whitespace-nowrap tabular-nums"
                    >
                      Gọi ngay {CLINIC_INFO.hotline}
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="text-xl font-bold text-[#121B3A]">
                      Đăng ký lịch khám & tư vấn chuyên khoa
                    </h3>
                    <p className="mt-1.5 text-sm text-[#748299]">
                      Trực tiếp {LEAD_DOCTOR.fullTitleName} thăm khám và điều trị. Không yêu cầu
                      thanh toán trước.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-fullname"
                        className="block text-sm font-semibold text-[#121B3A]"
                      >
                        Họ và tên <span className="text-[#F06449]">*</span>
                      </label>
                      <input
                        ref={nameInputRef}
                        id="booking-fullname"
                        type="text"
                        autoComplete="name"
                        placeholder="Ví dụ: Nguyễn Văn An"
                        value={form.fullName}
                        onChange={(event) => {
                          setForm((prev) => ({ ...prev, fullName: event.target.value }));
                          if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                        }}
                        aria-invalid={Boolean(errors.fullName)}
                        className={`mt-2 block min-h-11 w-full rounded-[2px] border px-3.5 py-2.5 text-sm text-[#121B3A] placeholder:text-[#94A0B4] transition-colors duration-150 ${
                          errors.fullName
                            ? 'border-[#C8321F] bg-[#FEF3F2]/50'
                            : 'border-slate-200 bg-[#F9FBFD] hover:border-slate-300 focus:border-[#273A8C] focus:bg-white'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="animate-fade-up mt-1.5 flex items-start gap-1.5 text-xs font-medium text-[#C8321F]">
                          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-sm font-semibold text-[#121B3A]"
                      >
                        Số điện thoại <span className="text-[#F06449]">*</span>
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="0982 976 667"
                        value={form.phone}
                        onChange={(event) => {
                          setForm((prev) => ({ ...prev, phone: event.target.value }));
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        aria-invalid={Boolean(errors.phone)}
                        className={`mt-2 block min-h-11 w-full rounded-[2px] border px-3.5 py-2.5 text-sm text-[#121B3A] placeholder:text-[#94A0B4] tabular-nums transition-colors duration-150 ${
                          errors.phone
                            ? 'border-[#C8321F] bg-[#FEF3F2]/50'
                            : 'border-slate-200 bg-[#F9FBFD] hover:border-slate-300 focus:border-[#273A8C] focus:bg-white'
                        }`}
                      />
                      {errors.phone && (
                        <p className="animate-fade-up mt-1.5 flex items-start gap-1.5 text-xs font-medium text-[#C8321F]">
                          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-service"
                      className="block text-sm font-semibold text-[#121B3A]"
                    >
                      Dịch vụ quan tâm
                    </label>
                    <select
                      id="booking-service"
                      value={form.service}
                      onChange={(event) =>
                        setForm((prev) => ({ ...prev, service: event.target.value }))
                      }
                      className="mt-2 block min-h-11 w-full rounded-[2px] border border-slate-200 bg-[#F9FBFD] px-3.5 py-2.5 text-sm text-[#121B3A] transition-colors duration-150 hover:border-slate-300 focus:border-[#273A8C] focus:bg-white"
                    >
                      {CLINIC_SERVICES.map((service) => (
                        <option key={service.id} value={service.title}>
                          {service.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-date"
                        className="block text-sm font-semibold text-[#121B3A]"
                      >
                        Ngày khám dự kiến <span className="text-[#F06449]">*</span>
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        min={new Date().toISOString().split('T')[0]}
                        value={form.preferredDate}
                        onChange={(event) => {
                          setForm((prev) => ({ ...prev, preferredDate: event.target.value }));
                          if (errors.preferredDate) {
                            setErrors((prev) => ({ ...prev, preferredDate: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.preferredDate)}
                        className={`mt-2 block min-h-11 w-full rounded-[2px] border px-3.5 py-2.5 text-sm text-[#121B3A] tabular-nums transition-colors duration-150 ${
                          errors.preferredDate
                            ? 'border-[#C8321F] bg-[#FEF3F2]/50'
                            : 'border-slate-200 bg-[#F9FBFD] hover:border-slate-300 focus:border-[#273A8C] focus:bg-white'
                        }`}
                      />
                      {errors.preferredDate && (
                        <p className="animate-fade-up mt-1.5 flex items-start gap-1.5 text-xs font-medium text-[#C8321F]">
                          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.preferredDate}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-slot"
                        className="block text-sm font-semibold text-[#121B3A]"
                      >
                        Khung giờ ưu tiên
                      </label>
                      <select
                        id="booking-slot"
                        value={form.timeSlot}
                        onChange={(event) =>
                          setForm((prev) => ({ ...prev, timeSlot: event.target.value }))
                        }
                        className="mt-2 block min-h-11 w-full rounded-[2px] border border-slate-200 bg-[#F9FBFD] px-3.5 py-2.5 text-sm text-[#121B3A] transition-colors duration-150 hover:border-slate-300 focus:border-[#273A8C] focus:bg-white"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-notes"
                      className="block text-sm font-semibold text-[#121B3A]"
                    >
                      Mô tả ngắn vị trí đau hoặc triệu chứng (không bắt buộc)
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={3}
                      placeholder="Ví dụ: Đau gối sưng dịch khi đi cầu thang, đau thắt lưng lan xuống chân, cần siêu âm khớp hoặc tư vấn tiêm khớp..."
                      value={form.notes}
                      onChange={(event) =>
                        setForm((prev) => ({ ...prev, notes: event.target.value }))
                      }
                      className="mt-2 block w-full rounded-[2px] border border-slate-200 bg-[#F9FBFD] px-3.5 py-2.5 text-sm leading-relaxed text-[#121B3A] placeholder:text-[#94A0B4] transition-colors duration-150 hover:border-slate-300 focus:border-[#273A8C] focus:bg-white"
                    />
                  </div>

                  <div className="flex flex-col justify-between gap-4 border-t border-slate-100 pt-5 sm:flex-row sm:items-center">
                    <p className="text-xs leading-relaxed text-[#748299]">
                      Hoặc gọi trực tiếp số{' '}
                      <a
                        href={`tel:${CLINIC_INFO.hotlineRaw}`}
                        className="font-[family-name:var(--font-mono)] font-semibold text-[#273A8C] underline decoration-[#273A8C]/35 underline-offset-2 hover:text-[#F06449] tabular-nums"
                      >
                        {CLINIC_INFO.hotline}
                      </a>{' '}
                      để được bác sĩ hỗ trợ ngay.
                    </p>

                    <button
                      type="submit"
                      className="group inline-flex min-h-12 cursor-pointer items-stretch overflow-hidden rounded-[2px] bg-[#449A73] text-xs font-semibold tracking-wider text-white transition-colors duration-150 hover:bg-[#367F5E] whitespace-nowrap shrink-0"
                    >
                      <span className="flex items-center px-6 py-3">XÁC NHẬN ĐẶT LỊCH</span>
                      <span className="flex items-center justify-center border-l border-white/25 px-3.5">
                        <Plus
                          className="h-4 w-4 transition-transform duration-200 group-hover:rotate-90"
                          aria-hidden="true"
                        />
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
