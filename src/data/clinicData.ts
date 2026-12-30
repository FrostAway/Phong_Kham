export type ServiceCategory = 'all' | 'khop' | 'cot-song' | 'phcn';

export interface ClinicService {
  id: string;
  number: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  iconKey: 'exam' | 'ultrasound' | 'injection' | 'epidural' | 'rehab' | 'sport';
  title: string;
  shortDesc: string;
  fullDesc: string;
  durationMeta: string;
  approachMeta: string;
  image: string;
  imageAlt: string;
  symptoms: string[];
  protocolSteps: string[];
  expectedOutcome: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: string;
}

export interface PatientOutcome {
  id: string;
  patientName: string;
  profile: string;
  condition: string;
  duration: string;
  quote: string;
  resultMetric: string;
  initials: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface WhyChooseItem {
  id: string;
  iconKey: 'doctor' | 'cert' | 'ultrasound';
  title: string;
  description: string;
  actionLabel: string;
  targetHref: string;
}

export interface HealthArticle {
  id: string;
  category: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  secondaryImage?: string;
  secondaryCaption?: string;
  author: string;
  paragraphs: string[];
  keyTakeaways: string[];
}

const ASSET_BASE = import.meta.env.BASE_URL;

export const CLINIC_ASSETS = {
  logo: `${ASSET_BASE}assets/aistudio/fad76974a22f2171783e_552d3f37.jpg`,
  exterior: `${ASSET_BASE}assets/aistudio/e3dcfd7f3624b57aec35_a5c0af8e.jpg`,
  rehabRoomDoctor: `${ASSET_BASE}assets/aistudio/f2acef0f2454a70afe45_68ced74e.jpg`,
  rehabTechnicians: `${ASSET_BASE}assets/aistudio/20c8916a5a31d96f8020_774f9b28.jpg`,
  ultrasoundExplain: `${ASSET_BASE}assets/aistudio/d3b66314a84f2b11725e_18916564.jpg`,
  ultrasoundScreen: `${ASSET_BASE}assets/aistudio/c4f3d850130b9055c91a_f44625fc.jpg`,
  injectionUltrasound1: `${ASSET_BASE}assets/aistudio/0f5be7f92ca2affcf6b3_329a00ba.jpg`,
  injectionUltrasound2: `${ASSET_BASE}assets/aistudio/668b6528ae732d2d7462_6788510a.jpg`,
  injectionKneePrp: `${ASSET_BASE}assets/aistudio/ffb21a10d14b52150b5a_1424668b.jpg`,
  aspirationCloseup: `${ASSET_BASE}assets/aistudio/3d1e3fbdf4e677b82ef7_5c82b60f.jpg`,
  sterileEpiduralSplit: `${ASSET_BASE}assets/aistudio/8f8cdd2f1674952acc65_081028a8.jpg`,
  elbowInflammation: `${ASSET_BASE}assets/aistudio/8e2ddd8e16d5958bccc4_c3ad89f9.jpg`,
  sportsPickleballWide: `${ASSET_BASE}assets/aistudio/4511d7b21ce99fb7c6f8_a05f6f2d.jpg`,
  sportsPickleballClose: `${ASSET_BASE}assets/aistudio/4eba54199f421c1c4553_a8db2c41.jpg`,
};

export const CLINIC_INFO = {
  brandName: 'Bác Sỹ Tuấn',
  brandFullShort: 'PK Cơ Xương Khớp Bác Sỹ Tuấn',
  fullTitle: 'Phòng khám Chuyên khoa Cơ Xương Khớp - Phục Hồi Chức Năng - Bác Sỹ Tuấn',
  hospitalAffiliation: 'Trực tiếp Bác sĩ tại Bệnh viện Chấn thương Chỉnh hình khám và điều trị',
  locationShort: 'Phường Vinh Phú, Nghệ An',
  address: 'KLK17 Trường Thịnh Phát – đường Trương Văn Lĩnh, phường Vinh Phú, Nghệ An',
  shortAddress: 'KLK17 Trường Thịnh Phát, Đ. Trương Văn Lĩnh, Vinh Phú, Nghệ An',
  hotline: '0982.976.667',
  hotlineRaw: '0982976667',
  hotlineSecondary: '0979.953.898',
  hotlineSecondaryRaw: '0979953898',
  hours: [
    { day: 'Thứ 2 – Thứ 6', time: '16:30 – 19:00' },
    { day: 'Thứ 7', time: '08:00 – 18:00' },
    { day: 'Chủ nhật', time: '08:00 – 18:00' },
  ],
  hoursNote:
    'Vui lòng gọi hoặc đặt lịch trước qua hotline 0982.976.667 để được sắp xếp khung giờ khám thuận tiện, không phải chờ đợi.',
  parkingNote:
    'Mặt tiền khu liền kề Trường Thịnh Phát – đường Trương Văn Lĩnh rộng rãi, đỗ ô tô và xe máy thuận tiện ngay trước cửa phòng khám.',
};

export const LEAD_DOCTOR = {
  academicTitle: 'BÁC SĨ CKII',
  fullTitleName: 'BS. CKII. Phan Thanh Tuấn',
  name: 'Phan Thanh Tuấn',
  role: 'Thạc sĩ · Bác sĩ Chuyên khoa II · Bệnh viện Chấn thương Chỉnh hình',
  specialtySummary:
    'Chuyên điều trị nội khớp chuyên sâu, siêu âm khớp chẩn đoán, tiêm khớp - tiêm ngoài màng cứng, y học tái tạo và phục hồi chức năng cơ xương khớp.',
  credentials: [
    'Tốt nghiệp Chuyên khoa II (CKII) Nội Khớp tại Đại học Y Hà Nội',
    'Chứng chỉ Siêu âm khớp chuyên sâu — Bệnh viện Bạch Mai',
    'Chứng chỉ Tiêm khớp chuyên sâu — Bệnh viện Bạch Mai',
    'Chứng chỉ Phục hồi chức năng chuyên sâu — Bệnh viện Bạch Mai',
    'Chuyên điều trị nội khớp chuyên sâu và ứng dụng Y học tái tạo (PRP, dịch khớp HA)',
    'Bác sĩ công tác tại Bệnh viện Chấn thương Chỉnh hình trực tiếp khám và điều trị',
  ],
  philosophy:
    'Chẩn đoán chính xác bằng thăm khám lâm sàng kỹ lưỡng kết hợp siêu âm khớp trực tiếp, từ đó lựa chọn phác đồ nội khớp, y học tái tạo và phục hồi chức năng tối ưu cho từng người bệnh.',
};

export const DOCTORS = [
  {
    id: 'bs-phan-thanh-tuan',
    academicTitle: LEAD_DOCTOR.academicTitle,
    name: LEAD_DOCTOR.name,
    role: LEAD_DOCTOR.role,
    image: CLINIC_ASSETS.rehabRoomDoctor,
    imageAlt: LEAD_DOCTOR.fullTitleName,
  },
];

export const ABOUT_HIGHLIGHTS = [
  'Khám và điều trị bệnh cơ xương khớp toàn diện',
  'Siêu âm khớp và phần mềm quanh khớp độ phân giải cao',
  'Tiêm khớp chuyên sâu dưới hướng dẫn siêu âm vô khuẩn',
  'Tiêm ngoài màng cứng giảm đau rễ thần kinh, thoát vị đĩa đệm',
  'Phục hồi chức năng và tập vận động 1:1 sau chấn thương',
  'Trực tiếp BS. CKII Phan Thanh Tuấn (BV Chấn thương Chỉnh hình) điều trị',
];

export const SERVICE_CATEGORIES: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'Tất cả dịch vụ' },
  { id: 'khop', label: 'Khớp & Siêu âm' },
  { id: 'cot-song', label: 'Cột sống & Thủ thuật' },
  { id: 'phcn', label: 'Phục hồi chức năng' },
];

export const CLINIC_SERVICES: ClinicService[] = [
  {
    id: 'kham-dieu-tri-cxk',
    number: '01.',
    category: 'khop',
    categoryLabel: 'Khám & Điều trị',
    iconKey: 'exam',
    title: 'Khám & Điều trị Bệnh Cơ Xương Khớp',
    shortDesc:
      'Thăm khám chuyên sâu và điều trị nội khớp cho thoái hóa khớp, viêm khớp, bệnh gút, loãng xương, đau cột sống và đau vai gáy.',
    fullDesc:
      'Trực tiếp BS. CKII. Phan Thanh Tuấn thăm khám lâm sàng, đọc phim X-quang/MRI và xây dựng phác đồ nội khớp cá nhân hóa, kết hợp điều trị bảo tồn và y học tái tạo nhằm kiểm soát đau bền vững, bảo vệ cấu trúc khớp lâu dài.',
    durationMeta: 'Khám trực tiếp BS. CKII',
    approachMeta: 'Nội khớp chuyên sâu',
    image: CLINIC_ASSETS.rehabRoomDoctor,
    imageAlt: 'BS. CKII. Phan Thanh Tuấn trực tiếp thăm khám vùng cột sống cho bệnh nhân tại phòng khám',
    symptoms: [
      'Đau nhức khớp gối, khớp vai, khớp háng, cổ tay hoặc các khớp bàn ngón',
      'Đau thắt lưng, đau cổ vai gáy kéo dài, tê bì lan xuống tay hoặc chân',
      'Sưng nóng đỏ khớp nghi ngờ gút, viêm khớp dạng thấp hoặc loãng xương',
    ],
    protocolSteps: [
      'Khai thác bệnh sử chi tiết và kiểm tra tầm vận động, phản xạ thần kinh - cơ',
      'Phân tích phim chụp X-quang, MRI hoặc kết hợp siêu âm đánh giá tại chỗ',
      'Lập phác đồ nội khoa tối ưu, an toàn cho dạ dày và gan thận',
      'Kết hợp hướng dẫn tập luyện và lịch tái khám theo dõi đáp ứng điều trị',
    ],
    expectedOutcome:
      'Xác định đúng căn nguyên gây đau, giảm nhanh triệu chứng viêm đau và hạn chế tái phát.',
  },
  {
    id: 'sieu-am-khop',
    number: '02.',
    category: 'khop',
    categoryLabel: 'Chẩn đoán hình ảnh',
    iconKey: 'ultrasound',
    title: 'Siêu âm Khớp & Phần mềm Quanh khớp',
    shortDesc:
      'Đánh giá trực tiếp tràn dịch khớp, rách gân cơ, viêm bao hoạt dịch, vôi hóa gân và tổn thương dây chằng bằng đầu dò tần số cao.',
    fullDesc:
      'Bác sĩ có Chứng chỉ Siêu âm khớp chuyên sâu tại Bệnh viện Bạch Mai trực tiếp thực hiện siêu âm khớp động bằng hệ thống SonoScape độ phân giải cao, giải thích rõ từng hình ảnh tổn thương ngay trên màn hình cho người bệnh.',
    durationMeta: 'Có kết quả ngay sau 15 phút',
    approachMeta: 'Không tia X · An toàn tuyệt đối',
    image: CLINIC_ASSETS.ultrasoundScreen,
    imageAlt: 'Màn hình máy siêu âm SonoScape hiển thị rõ dịch khớp và cấu trúc phần mềm quanh khớp',
    symptoms: [
      'Khớp gối, khớp khuỷu hoặc cổ chân sưng phồng nghi ngờ tràn dịch, viêm bao hoạt dịch',
      'Đau nhói khi giơ tay hoặc xoay vai nghi ngờ viêm/rách gân chóp xoay',
      'Đau gót chân, ngón tay cò súng, viêm điểm bám gân khuỷu tay hoặc chấn thương dây chằng',
    ],
    protocolSteps: [
      'Khảo sát động gân, dây chằng, sụn khớp và khoang dịch bằng đầu dò tần số cao',
      'So sánh trực tiếp với bên khớp lành để phát hiện sớm vi tổn thương',
      'Bác sĩ chỉ rõ vị trí dịch khớp hoặc điểm viêm trên màn hình siêu âm',
      'Làm cơ sở chính xác cho điều trị nội khoa hoặc dẫn đường tiêm khớp',
    ],
    expectedOutcome:
      'Chẩn đoán nhanh, chuẩn xác tại chỗ mà không cần chờ đợi hay phơi nhiễm tia phóng xạ.',
  },
  {
    id: 'tiem-khop',
    number: '03.',
    category: 'khop',
    categoryLabel: 'Thủ thuật & Tái tạo',
    iconKey: 'injection',
    title: 'Tiêm Khớp & Y học Tái tạo (HA, PRP)',
    shortDesc:
      'Hút dịch khớp, tiêm chất nhờn Hyaluronic Acid (HA) và huyết tương giàu tiểu cầu (PRP) chuẩn vô khuẩn dưới hướng dẫn siêu âm.',
    fullDesc:
      'Thực hiện trực tiếp bởi BS. CKII. Phan Thanh Tuấn (Chứng chỉ Tiêm khớp chuyên sâu Bệnh viện Bạch Mai). Siêu âm dẫn đường thời gian thực giúp đưa kim vào chính xác khoang khớp hoặc bao gân tổn thương, giảm đau tối đa và tối ưu hiệu quả tái tạo sụn.',
    durationMeta: 'Thực hiện 20–30 phút',
    approachMeta: 'Dẫn đường siêu âm · Vô khuẩn',
    image: CLINIC_ASSETS.injectionUltrasound1,
    imageAlt: 'Bác sĩ thực hiện tiêm khớp dưới hướng dẫn siêu âm trực tiếp tại Phòng khám Bác Sỹ Tuấn',
    symptoms: [
      'Thoái hóa khớp gối độ I–III gây đau khi leo cầu thang, đi bộ hoặc nghe tiếng lục cục',
      'Tràn dịch khớp gối, viêm bao hoạt dịch khuỷu tay cần chọc hút dịch giải áp',
      'Viêm gân chóp xoay vai, viêm cân gan chân, hội chứng ống cổ tay đáp ứng kém thuốc uống',
    ],
    protocolSteps: [
      'Siêu âm xác định chính xác khoang khớp, lượng dịch và vị trí tổn thương',
      'Sát khuẩn rộng và chuẩn bị dụng cụ, chế phẩm HA hoặc PRP trong điều kiện vô khuẩn',
      'Tiêm nội khớp / hút dịch chính xác dưới sự quan sát trực tiếp của đầu dò siêu âm',
      'Nghỉ theo dõi 15–20 phút tại phòng khám và hướng dẫn chăm sóc khớp sau tiêm',
    ],
    expectedOutcome:
      'Bôi trơn ổ khớp, giảm viêm đau tại chỗ nhanh chóng và phục hồi vận động bền vững.',
  },
  {
    id: 'tiem-ngoai-mang-cung',
    number: '04.',
    category: 'cot-song',
    categoryLabel: 'Can thiệp Cột sống',
    iconKey: 'epidural',
    title: 'Tiêm Ngoài Màng Cứng',
    shortDesc:
      'Kỹ thuật can thiệp chuyên sâu giảm viêm chèn ép rễ thần kinh cho bệnh nhân thoát vị đĩa đệm, đau thần kinh tọa và hẹp ống sống.',
    fullDesc:
      'Tiêm ngoài màng cứng là giải pháp điều trị bảo tồn hiệu quả cao cho các cơn đau lưng lan xuống mông và chân do thoát vị đĩa đệm hoặc hẹp ống sống. Thủ thuật do bác sĩ chuyên khoa thực hiện trong quy trình vô khuẩn nghiêm ngặt giúp thuốc tác động trực tiếp vùng rễ thần kinh bị viêm.',
    durationMeta: 'Thủ thuật chuẩn vô khuẩn',
    approachMeta: 'Giảm đau rễ thần kinh hiệu quả',
    image: CLINIC_ASSETS.sterileEpiduralSplit,
    imageAlt: 'Bác sĩ mặc áo choàng vô khuẩn thực hiện kỹ thuật tiêm ngoài màng cứng chuyên sâu',
    symptoms: [
      'Đau thắt lưng dữ dội lan dọc mông, mặt sau đùi xuống cẳng chân và bàn chân',
      'Tê bì, châm chích rễ thần kinh do thoát vị đĩa đệm thắt lưng hoặc hẹp ống sống',
      'Đau cột sống kéo dài không đáp ứng với thuốc uống thông thường nhưng chưa cần phẫu thuật',
    ],
    protocolSteps: [
      'Đánh giá kỹ phim cộng hưởng từ (MRI) cột sống và loại trừ chống chỉ định',
      'Chuẩn bị phòng thủ thuật vô khuẩn, sát khuẩn vùng cột sống và gây tê tại chỗ',
      'Thực hiện tiêm ngoài màng cứng chuẩn xác theo đúng mốc giải phẫu',
      'Theo dõi dấu hiệu sinh tồn tại chỗ 30 phút và hẹn tái khám đánh giá kết hợp PHCN',
    ],
    expectedOutcome:
      'Cắt cơn đau rễ thần kinh rõ rệt, giúp người bệnh đi lại dễ dàng và sẵn sàng tập phục hồi cột sống.',
  },
  {
    id: 'phuc-hoi-chuc-nang',
    number: '05.',
    category: 'phcn',
    categoryLabel: 'Phục hồi chức năng',
    iconKey: 'rehab',
    title: 'Phục hồi Chức năng Chuyên sâu',
    shortDesc:
      'Vật lý trị liệu và tập vận động 1:1 cho bệnh nhân đau cột sống, cứng khớp sau bó bột, sau phẫu thuật dây chằng và tai biến.',
    fullDesc:
      'Dựa trên nền tảng Chứng chỉ Phục hồi chức năng chuyên sâu tại Bệnh viện Bạch Mai, phòng khám xây dựng phác đồ tập luyện 1:1 giúp tăng biên độ khớp, giải phóng co cứng cơ và lấy lại khả năng vận động tự nhiên.',
    durationMeta: 'Tập 1:1 · 45–60 phút/buổi',
    approachMeta: 'Phác đồ cá nhân hóa',
    image: CLINIC_ASSETS.rehabTechnicians,
    imageAlt: 'Đội ngũ kỹ thuật viên thực hiện tập phục hồi chức năng 1:1 cho bệnh nhân tại phòng khám',
    symptoms: [
      'Hạn chế gấp duỗi khớp gối, khớp vai, khớp khuỷu sau chấn thương hoặc phẫu thuật',
      'Co cứng cơ lưng cổ mạn tính, cong vẹo cột sống chức năng',
      'Yếu cơ chi dưới sau thời gian dài bất động hoặc sau phẫu thuật chỉnh hình',
    ],
    protocolSteps: [
      'Đo biên độ vận động khớp và đánh giá sức cơ trước khi bắt đầu liệu trình',
      'Giải phóng mô mềm, kéo giãn khớp thụ động - chủ động cùng kỹ thuật viên',
      'Tập tăng sức mạnh cơ lõi và cơ quanh khớp để bảo vệ khớp lâu dài',
      'Hướng dẫn bài tập duy trì đơn giản tại nhà ngăn ngừa cứng khớp trở lại',
    ],
    expectedOutcome:
      'Khôi phục biên độ vận động khớp, tăng độ dẻo dai cơ bắp và tự tin trở lại sinh hoạt.',
  },
  {
    id: 'chan-thuong-the-thao',
    number: '06.',
    category: 'phcn',
    categoryLabel: 'Y học thể thao',
    iconKey: 'sport',
    title: 'Chẩn đoán & Phục hồi Chấn thương Thể thao',
    shortDesc:
      'Sàng lọc tổn thương gân cơ, dây chằng khi chơi Pickleball, bóng đá, cầu lông, chạy bộ và phục hồi quay lại sân đấu an toàn.',
    fullDesc:
      'Kết hợp siêu âm cơ xương khớp động phát hiện nhanh rách cơ, bong gân, tổn thương sụn chêm cùng phác đồ y học tái tạo PRP và phục hồi chức năng chuyên biệt cho người chơi thể thao phong trào và chuyên nghiệp.',
    durationMeta: 'Đánh giá nhanh & theo dõi sát',
    approachMeta: 'Y học thể thao & Tái tạo',
    image: CLINIC_ASSETS.sportsPickleballWide,
    imageAlt: 'BS. CKII. Phan Thanh Tuấn hỗ trợ xử trí chấn thương thể thao trực tiếp tại giải Pickleball Sở Y tế Nghệ An',
    symptoms: [
      'Căng cơ, rách cơ đùi/bắp chân, chuột rút nặng hoặc bong gân cổ chân khi thi đấu',
      'Đau mặt ngoài khuỷu tay (Tennis/Pickleball elbow) hoặc đau gân Achilles',
      'Lỏng khớp gối, đau nhói khớp vai sau những pha vung vợt hoặc va chạm mạnh',
    ],
    protocolSteps: [
      'Kiểm tra lâm sàng các nghiệm pháp dây chằng và siêu âm gân cơ tại chỗ',
      'Kiểm soát sưng viêm cấp và chỉ định liệu pháp tái tạo khi cần thiết',
      'Tập phục hồi thăng bằng, sức mạnh cơ và biên độ vận động đặc thù môn chơi',
      'Đánh giá tiêu chuẩn an toàn trước khi quay lại tập luyện cường độ cao',
    ],
    expectedOutcome:
      'Rút ngắn thời gian hồi phục chấn thương và hạn chế tối đa nguy cơ tái chấn thương.',
  },
];

export const CLINIC_GALLERY: GalleryPhoto[] = [
  {
    id: 'gal-1',
    src: CLINIC_ASSETS.exterior,
    alt: 'Mặt tiền Phòng khám Cơ Xương Khớp - Phục Hồi Chức Năng - ThS. BS. CKII Phan Thanh Tuấn đường Trương Văn Lĩnh',
    caption: 'Mặt tiền Phòng khám tại KLK17 Trường Thịnh Phát, đường Trương Văn Lĩnh',
    category: 'Cơ sở vật chất',
  },
  {
    id: 'gal-2',
    src: CLINIC_ASSETS.rehabRoomDoctor,
    alt: 'BS. CKII. Phan Thanh Tuấn trực tiếp khám và điều trị tại khu Phục hồi chức năng',
    caption: 'BS. CKII. Phan Thanh Tuấn trực tiếp thăm khám cho người bệnh',
    category: 'Khám & Điều trị',
  },
  {
    id: 'gal-3',
    src: CLINIC_ASSETS.ultrasoundExplain,
    alt: 'Bác sĩ siêu âm khớp và giải thích trực tiếp hình ảnh tổn thương trên màn hình',
    caption: 'Siêu âm khớp độ phân giải cao và tư vấn hình ảnh trực quan',
    category: 'Siêu âm khớp',
  },
  {
    id: 'gal-4',
    src: CLINIC_ASSETS.injectionUltrasound2,
    alt: 'Tiêm nội khớp dưới hướng dẫn siêu âm trong điều kiện vô khuẩn nghiêm ngặt',
    caption: 'Tiêm khớp chuẩn xác dưới hướng dẫn siêu âm thời gian thực',
    category: 'Tiêm khớp',
  },
  {
    id: 'gal-5',
    src: CLINIC_ASSETS.rehabTechnicians,
    alt: 'Đội ngũ kỹ thuật viên tập phục hồi chức năng 1:1 cho bệnh nhân',
    caption: 'Khu vực tập Phục hồi chức năng 1:1 cùng kỹ thuật viên',
    category: 'Phục hồi chức năng',
  },
  {
    id: 'gal-6',
    src: CLINIC_ASSETS.sportsPickleballWide,
    alt: 'BS. Tuấn hỗ trợ y tế và xử trí chấn thương tại Giải Pickleball Sở Y tế Nghệ An 2026',
    caption: 'Hỗ trợ y tế chấn thương thể thao tại Giải Pickleball Sở Y tế Nghệ An',
    category: 'Hoạt động chuyên môn',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Tiêm khớp dưới hướng dẫn siêu âm tại Phòng khám Bác Sỹ Tuấn có ưu điểm gì?',
    answer:
      'Dưới hình ảnh siêu âm trực tiếp độ phân giải cao, BS. CKII. Phan Thanh Tuấn quan sát rõ đầu kim đi vào chính xác khoang khớp hoặc điểm viêm mà không làm tổn thương mạch máu, dây thần kinh hay mô lành xung quanh. Nhờ đó thủ thuật nhẹ nhàng hơn, an toàn và đạt hiệu quả giảm đau, tái tạo tối ưu.',
  },
  {
    id: 'faq-2',
    question: 'Khi nào người bệnh thoát vị đĩa đệm nên thực hiện tiêm ngoài màng cứng?',
    answer:
      'Tiêm ngoài màng cứng thường được chỉ định khi người bệnh thoát vị đĩa đệm, đau thần kinh tọa hoặc hẹp ống sống có cơn đau lan xuống chân kéo dài, ít đáp ứng với thuốc uống thông thường nhưng chưa đến mức bắt buộc phẫu thuật. Bác sĩ sẽ đánh giá kỹ phim MRI trước khi quyết định chỉ định.',
  },
  {
    id: 'faq-3',
    question: 'Siêu âm khớp và phần mềm quanh khớp phát hiện được những bệnh lý nào?',
    answer:
      'Siêu âm khớp giúp phát hiện nhanh và chính xác tình trạng tràn dịch khớp gối, viêm bao hoạt dịch khuỷu tay/vai, rách hoặc vôi hóa gân chóp xoay, viêm điểm bám gân, hội chứng ngón tay cò súng, tổn thương dây chằng và gai xương sớm mà hoàn toàn không có tia X.',
  },
  {
    id: 'faq-4',
    question: 'Khi đến khám tôi cần mang theo giấy tờ, phim chụp gì và có cần đặt hẹn trước không?',
    answer:
      'Người bệnh nên mang theo các phim X-quang, MRI, kết quả xét nghiệm gần nhất và đơn thuốc đang dùng (nếu có). Vì phòng khám do Bác sĩ tại Bệnh viện Chấn thương Chỉnh hình trực tiếp thăm khám, bạn nên gọi trước hotline 0982.976.667 hoặc điền biểu mẫu trên trang để được sắp xếp lịch khám không phải chờ lâu.',
  },
  {
    id: 'faq-5',
    question: 'Địa chỉ cụ thể của Phòng khám Bác Sỹ Tuấn ở đâu và có chỗ đỗ xe ô tô không?',
    answer:
      'Phòng khám tọa lạc tại KLK17 Trường Thịnh Phát – đường Trương Văn Lĩnh, phường Vinh Phú, Nghệ An. Tuyến đường rộng rãi, có chỗ đỗ xe ô tô và xe máy ngay phía trước phòng khám, rất thuận tiện cho người cao tuổi hoặc người bệnh đau khớp đi lại.',
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: 'why-1',
    iconKey: 'doctor',
    title: 'Trực tiếp Bác sĩ BV Chấn thương Chỉnh hình',
    description:
      'Mọi ca thăm khám, siêu âm khớp, tiêm khớp và tiêm ngoài màng cứng đều do BS. CKII. Phan Thanh Tuấn trực tiếp thực hiện và theo dõi sát.',
    actionLabel: 'Xem hồ sơ Bác sĩ',
    targetHref: '#bac-si',
  },
  {
    id: 'why-2',
    iconKey: 'cert',
    title: 'Đào tạo Chuyên sâu ĐH Y Hà Nội & BV Bạch Mai',
    description:
      'Tốt nghiệp CKII Nội Khớp tại Đại học Y Hà Nội cùng bộ 3 chứng chỉ chuyên sâu Siêu âm khớp, Tiêm khớp và Phục hồi chức năng tại Bệnh viện Bạch Mai.',
    actionLabel: 'Tìm hiểu chuyên môn',
    targetHref: '#ve-chung-toi',
  },
  {
    id: 'why-3',
    iconKey: 'ultrasound',
    title: 'Siêu âm Dẫn đường & Y học Tái tạo Chuẩn xác',
    description:
      'Kết hợp máy siêu âm khớp độ phân giải cao, quy trình thủ thuật vô khuẩn nghiêm ngặt, liệu pháp HA/PRP và tập Phục hồi chức năng 1:1.',
    actionLabel: 'Xem các dịch vụ',
    targetHref: '#dich-vu',
  },
];

export const PATIENT_OUTCOMES: PatientOutcome[] = [
  {
    id: 'case-1',
    patientName: 'Bác Nguyễn Văn Hòa',
    profile: '58 tuổi · Phường Vinh Phú, Nghệ An',
    condition: 'Thoát vị đĩa đệm L4–L5 đau thần kinh tọa',
    duration: 'Sau tiêm ngoài màng cứng & PHCN',
    resultMetric: 'Hết đau tê dọc chân · Đi lại sinh hoạt bình thường',
    initials: 'VH',
    quote:
      'Tôi bị đau thắt lưng lan xuống chân trái suốt mấy tháng, đêm nằm rất khó ngủ. Đến phòng khám được bác sĩ Tuấn đọc kỹ phim MRI rồi trực tiếp tiêm ngoài màng cứng kết hợp tập phục hồi chức năng. Chỉ sau ít ngày chân đã nhẹ hẳn, nay tôi đi bộ tập thể dục bình thường.',
  },
  {
    id: 'case-2',
    patientName: 'Cô Trần Thị Lan',
    profile: '63 tuổi · TP. Vinh, Nghệ An',
    condition: 'Tràn dịch & thoái hóa khớp gối hai bên',
    duration: 'Sau hút dịch & tiêm khớp dưới siêu âm',
    resultMetric: 'Khớp gối hết sưng · Lên xuống cầu thang nhẹ nhàng',
    initials: 'TL',
    quote:
      'Đầu gối tôi sưng to và đau buốt mỗi lần đứng lên ngồi xuống. Bác sĩ Tuấn siêu âm chỉ rõ chỗ dịch khớp trên màn hình rồi hút dịch và tiêm chất nhờn rất êm tay, hầu như không đau. Phòng khám sạch sẽ, bác sĩ giải thích cặn kẽ nên gia đình tôi rất yên tâm.',
  },
  {
    id: 'case-3',
    patientName: 'Anh Lê Minh Đức',
    profile: '37 tuổi · Người chơi Pickleball tại Nghệ An',
    condition: 'Viêm điểm bám gân khuỷu & căng cơ đùi sau',
    duration: 'Siêu âm chẩn đoán & tập PHCN 2 tuần',
    resultMetric: 'Phục hồi biên độ vận động · Quay lại thi đấu an toàn',
    initials: 'MĐ',
    quote:
      'Chơi thể thao cường độ cao khiến tôi bị đau khuỷu tay và căng cơ đùi mãi không khỏi. Nhờ bác sĩ Tuấn siêu âm phần mềm xác định đúng điểm viêm gân và lên bài tập phục hồi 1:1 cùng kỹ thuật viên, sau 2 tuần tôi đã cầm vợt trở lại thoải mái.',
  },
];

export const CLINIC_STATS = [
  {
    id: 'stat-1',
    value: 'CKII',
    label: 'NỘI KHỚP · ĐH Y HÀ NỘI',
  },
  {
    id: 'stat-2',
    value: '3+',
    label: 'CHỨNG CHỈ CHUYÊN SÂU BV BẠCH MAI',
  },
  {
    id: 'stat-3',
    value: '100%',
    label: 'SIÊU ÂM DẪN ĐƯỜNG KHI TIÊM KHỚP',
  },
];

export const HEALTH_ARTICLES: HealthArticle[] = [
  {
    id: 'article-1',
    category: 'Siêu âm khớp',
    date: 'Cẩm nang chuyên môn',
    readTime: '4 phút đọc',
    title: 'Siêu âm khớp & phần mềm quanh khớp: Phát hiện sớm tràn dịch, viêm bao hoạt dịch',
    excerpt:
      'Khi khớp gối hoặc khuỷu tay sưng đau đột ngột, siêu âm khớp giúp xác định chính xác dịch khớp, tình trạng bao hoạt dịch và tổn thương gân cơ ngay tại chỗ.',
    image: CLINIC_ASSETS.ultrasoundScreen,
    imageAlt: 'Hình ảnh siêu âm khớp độ phân giải cao trên hệ thống SonoScape tại Phòng khám Bác Sỹ Tuấn',
    secondaryImage: CLINIC_ASSETS.elbowInflammation,
    secondaryCaption: 'Hình ảnh lâm sàng tình trạng sưng nề đỏ vùng bao hoạt dịch mỏm khuỷu cần thăm khám và siêu âm sớm',
    author: 'BS. CKII. Phan Thanh Tuấn',
    paragraphs: [
      'Rất nhiều bệnh lý phần mềm quanh khớp như tràn dịch khớp gối, viêm bao hoạt dịch mỏm khuỷu, viêm gân chóp xoay vai hay tụ dịch bao gân không thể nhìn thấy rõ trên phim X-quang thông thường.',
      'Siêu âm cơ xương khớp tần số cao (10–12 MHz) cho phép bác sĩ quan sát trực tiếp lớp dịch bất thường, bề dày màng hoạt dịch, độ liên tục của sợi gân và mức độ tăng sinh mạch máu viêm ngay khi người bệnh cử động khớp.',
      'Tại Phòng khám Bác Sỹ Tuấn, hình ảnh siêu âm được giải thích trực quan ngay trên màn hình giúp người bệnh hiểu rõ tình trạng khớp của mình trước khi tiến hành chọc hút dịch hay điều trị nội khớp.',
    ],
    keyTakeaways: [
      'Không tự ý chích rạch hay đắp thuốc nam lên khớp đang sưng nóng đỏ vì dễ gây nhiễm trùng khớp.',
      'Siêu âm khớp hoàn toàn không có tia X, an toàn để theo dõi lặp lại trong quá trình điều trị.',
      'Phát hiện sớm rách gân hoặc tràn dịch giúp điều trị bảo tồn nhanh gọn và tiết kiệm chi phí.',
    ],
  },
  {
    id: 'article-2',
    category: 'Tiêm khớp & PRP',
    date: 'Y học tái tạo',
    readTime: '5 phút đọc',
    title: 'Tiêm khớp & Y học tái tạo dưới hướng dẫn siêu âm — An toàn và chuẩn xác',
    excerpt:
      'Tại sao quy trình vô khuẩn kết hợp siêu âm dẫn đường thời gian thực là yếu tố quyết định hiệu quả khi hút dịch, tiêm HA hoặc huyết tương giàu tiểu cầu (PRP)?',
    image: CLINIC_ASSETS.injectionKneePrp,
    imageAlt: 'BS. CKII. Phan Thanh Tuấn thực hiện tiêm khớp gối với chế phẩm y học tái tạo dưới hướng dẫn siêu âm',
    secondaryImage: CLINIC_ASSETS.aspirationCloseup,
    secondaryCaption: 'Thủ thuật chọc hút dịch khớp gối vô khuẩn trước khi bơm bổ sung chất nhờn hoặc PRP',
    author: 'BS. CKII. Phan Thanh Tuấn',
    paragraphs: [
      'Trong điều trị thoái hóa khớp gối, khớp vai và tổn thương sụn - gân mạn tính, tiêm nội khớp Hyaluronic Acid (HA) hoặc huyết tương giàu tiểu cầu tự thân (PRP) mang lại hiệu quả giảm đau và nuôi dưỡng mô khớp vượt trội so với dùng thuốc giảm đau đường uống kéo dài.',
      'Tuy nhiên, nếu tiêm "mù" theo cảm giác tay, đầu kim có thể đi lệch ra ngoài khoang khớp làm giảm tác dụng thuốc và gây đau buốt cho người bệnh. Sử dụng đầu dò siêu âm bọc vỏ vô khuẩn giúp bác sĩ nhìn thấy rõ đường đi của mũi kim theo thời gian thực.',
      'Kết hợp giữa kỹ thuật tiêm khớp chuyên sâu được đào tạo bài bản tại Bệnh viện Bạch Mai và bài tập phục hồi chức năng sau tiêm giúp kéo dài thời gian ổn định khớp lên nhiều tháng đến hàng năm.',
    ],
    keyTakeaways: [
      'Chỉ thực hiện tiêm khớp khi có chỉ định rõ ràng của bác sĩ chuyên khoa Cơ Xương Khớp.',
      'Luôn đảm bảo quy trình vô khuẩn tuyệt đối và giữ khô vùng tiêm trong 24 giờ đầu.',
      'Tránh vận động mạnh hoặc leo cầu thang quá sức trong 48 giờ đầu sau tiêm nội khớp.',
    ],
  },
  {
    id: 'article-3',
    category: 'Y học thể thao',
    date: 'Phục hồi vận động',
    readTime: '4 phút đọc',
    title: 'Phòng ngừa và xử trí chấn thương xương khớp khi chơi Pickleball & thể thao',
    excerpt:
      'Các chấn thương căng cơ đùi, bong gân cổ chân và đau khuỷu tay ngày càng phổ biến ở người chơi thể thao phong trào — xử trí đúng ngay từ đầu để mau hồi phục.',
    image: CLINIC_ASSETS.sportsPickleballWide,
    imageAlt: 'BS. CKII. Phan Thanh Tuấn trực tiếp xử trí căng cơ và hỗ trợ y tế tại Giải Pickleball Sở Y tế Nghệ An 2026',
    secondaryImage: CLINIC_ASSETS.rehabTechnicians,
    secondaryCaption: 'Tập phục hồi chức năng và kéo giãn cơ sinh học 1:1 tại Phòng khám Bác Sỹ Tuấn',
    author: 'BS. CKII. Phan Thanh Tuấn',
    paragraphs: [
      'Các môn thể thao tốc độ cao có nhiều pha đổi hướng đột ngột như Pickleball, cầu lông hay bóng đá rất dễ gây căng rách cơ đùi sau, chuột rút cấp, lật cổ chân hoặc viêm lồi cầu ngoài khuỷu tay nếu người chơi khởi động chưa kỹ.',
      'Ngay khi xuất hiện cơn đau nhói hoặc co rút cơ trên sân, người chơi cần dừng thi đấu, kéo giãn đúng kỹ thuật hoặc chườm lạnh kiểm soát sưng nề thay vì cố gắng đánh tiếp khiến vết rách sợi cơ lan rộng.',
      'Nếu sau 48–72 giờ vùng khớp vẫn còn sưng đau hoặc hạn chế tầm vận động, bạn nên siêu âm kiểm tra gân cơ sớm và thực hiện vài buổi phục hồi chức năng 1:1 để tránh biến chứng đau mạn tính.',
    ],
    keyTakeaways: [
      'Dành tối thiểu 10 phút khởi động làm ấm khớp cổ chân, khớp gối, khớp vai trước khi vào sân.',
      'Chọn giày thể thao có độ bám và nâng đỡ cổ chân phù hợp mặt sân cứng.',
      'Đau gân khuỷu tay hoặc đau gối kéo dài quá 1 tuần nên đi siêu âm phần mềm kiểm tra sớm.',
    ],
  },
];
