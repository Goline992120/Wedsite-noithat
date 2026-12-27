/**
 * =========================================================================
 * CẤU HÌNH THÔNG TIN THƯƠNG HIỆU, BẢNG GIÁ & HÌNH ẢNH - NỘI THẤT HÙNG SỮA
 * =========================================================================
 * Bạn chỉ cần chỉnh sửa các giá trị trong file này để cập nhật:
 * 1. Link Fanpage Facebook: sửa trường `facebookUrl` ở `BRAND_INFO`.
 * 2. Đơn giá dự toán tham khảo: sửa `minPrice` / `maxPrice` ở `PRICING_ITEMS`.
 * 3. Ảnh công trình thật: thay đường dẫn `image` trong `HERO_IMAGE`,
 *    `SERVICES` và `PROJECTS` (bỏ ảnh vào thư mục /public/images/ rồi ghi "/images/ten-anh.jpg").
 */

export const BRAND_INFO = {
  brandName: 'Nội Thất Hùng Sữa',
  shortLogo: 'HÙNG SỮA DECOR',
  phoneDisplay: '0839 190 963',
  phoneRaw: '0839190963',
  telHref: 'tel:0839190963',
  zaloUrl: 'https://zalo.me/0839190963',
  // Link Fanpage Facebook chính thức
  facebookUrl: 'https://www.facebook.com/share/1Mh96n3Ykr/?mibextid=wwXIfr',
  serviceArea: 'Rạch Giá & các khu vực lân cận',
  address: 'TP. Rạch Giá, Tỉnh An Giang (Kiên Giang cũ)',
  workingHours: '07:30 – 20:00 (Thứ 2 – Chủ nhật)',
  copyrightYear: 2026,
};

// >>> ẢNH NỀN HERO (THAY ĐƯỜNG DẪN ẢNH CÔNG TRÌNH THỰC TẾ NẾU MUỐN) <<<
export const HERO_IMAGE = '/src/assets/images/hero_living_room_1798347867454.jpg';

export type ProjectCategory = 'all' | 'wall' | 'ceiling' | 'floor';

export interface TrustHighlight {
  id: string;
  metric: string;
  title: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  summary: string;
  specs: string;
  priceRef: string;
  calculatorItemId: string;
  image: string;
  imageAlt: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  location: string;
  area: string;
  duration: string;
  materials: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface PricingOption {
  id: string;
  name: string;
  shortName: string;
  unit: string;
  minPrice: number; // VNĐ / m² (đã bao gồm vật tư & thi công tham khảo)
  maxPrice: number; // VNĐ / m²
  note: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const TRUST_HIGHLIGHTS: TrustHighlight[] = [
  {
    id: 'waterproof',
    metric: '100%',
    title: 'Chống ẩm & mối mọt',
    description: 'Cốt nhựa nguyên sinh bền bỉ, thích hợp khí hậu nắng ẩm miền Tây.',
  },
  {
    id: 'fast',
    metric: '1 – 2 ngày',
    title: 'Thi công nhanh gọn',
    description: 'Lắp đặt sạch sẽ, ít bụi ồn, không ảnh hưởng sinh hoạt gia đình.',
  },
  {
    id: 'warranty',
    metric: 'Dài hạn',
    title: 'Bảo hành rõ ràng',
    description: 'Cam kết độ bền màu, không cong vênh bong tróc kèm phiếu bảo hành.',
  },
  {
    id: 'survey',
    metric: '0 đ',
    title: 'Khảo sát tận nơi',
    description: 'Đo đạc thực tế, mang catalogue mẫu trực tiếp tại Rạch Giá miễn phí.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'op-tuong',
    index: '01',
    title: 'Ốp tường nhựa Nano & Lam sóng',
    summary:
      'Giải pháp che khuyết điểm tường ẩm mốc, bong tróc sơn, nâng tầm vách tivi và phòng khách ấm cúng.',
    specs: 'Vân gỗ óc chó · Vân đá cẩm thạch · Phối nẹp đồng',
    priceRef: 'Từ 320.000 đ/m²',
    calculatorItemId: 'nano',
    // >>> THAY ẢNH DỊCH VỤ ỐP TƯỜNG TẠI ĐÂY <<<
    image: '/src/assets/images/project_wall_nano_1798347866903.jpg',
    imageAlt: 'Thi công vách tivi ốp tấm nhựa Nano vân đá kết hợp lam sóng gỗ ấm áp',
  },
  {
    id: 'tran-nhua',
    index: '02',
    title: 'Trần nhựa thả & trần giật cấp giả gỗ',
    summary:
      'Thi công trần cách nhiệt, chống thấm dột và phối đèn LED âm trần tạo chiều sâu sang trọng cho ngôi nhà.',
    specs: 'Trần phẳng · Trần giật cấp · Khung xương chắc chắn',
    priceRef: 'Từ 380.000 đ/m²',
    calculatorItemId: 'ceiling',
    // >>> THAY ẢNH DỊCH VỤ TRẦN NHỰA TẠI ĐÂY <<<
    image: '/src/assets/images/project_ceiling_wood_1798347868529.jpg',
    imageAlt: 'Trần nhựa giật cấp giả gỗ kết hợp dải đèn LED âm trần ấm cúng',
  },
  {
    id: 'san-spc',
    index: '03',
    title: 'Lót sàn nhựa hèm khóa SPC chống nước',
    summary:
      'Bề mặt vân gỗ sồi tự nhiên, chống trầy xước, êm chân và không bị phồng rộp khi lau nhà hoặc gặp nước.',
    specs: 'Dày 4mm – 6mm · Đế lót cao su non · Lắp không cần keo',
    priceRef: 'Từ 290.000 đ/m²',
    calculatorItemId: 'spc',
    // >>> THAY ẢNH DỊCH VỤ SÀN NHỰA SPC TẠI ĐÂY <<<
    image: '/src/assets/images/project_floor_spc_1798347867435.jpg',
    imageAlt: 'Sàn nhựa hèm khóa SPC vân gỗ sồi tự nhiên cho phòng ngủ sáng thoáng',
  },
  {
    id: 'cai-tao',
    index: '04',
    title: 'Thiết kế & cải tạo nội thất trọn gói',
    summary:
      'Đồng bộ tường, trần, sàn cho nhà phố, phòng ngủ, cửa hàng hoặc homestay theo đúng ngân sách dự kiến.',
    specs: 'Nhà ở · Shop thời trang · Quán cà phê · Homestay',
    priceRef: 'Báo giá theo khối lượng',
    calculatorItemId: 'pvc',
    // >>> THAY ẢNH DỊCH VỤ CẢI TẠO TRỌN GÓI TẠI ĐÂY <<<
    image: '/src/assets/images/project_living_renovation_1798347866628.jpg',
    imageAlt: 'Không gian phòng khách nhà phố cải tạo đồng bộ tường trần sàn nhựa',
  },
];

export const PROJECT_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'Tất cả' },
  { id: 'wall', label: 'Ốp tường' },
  { id: 'ceiling', label: 'Trần nhựa' },
  { id: 'floor', label: 'Sàn nhựa' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'proj-01',
    title: 'Vách Tivi Phòng Khách Nhà Phố',
    category: 'wall',
    categoryLabel: 'Ốp tường',
    location: 'Phường An Hòa, Rạch Giá',
    area: '22 m²',
    duration: '1 ngày',
    materials: 'PVC vân đá kem · Lam sóng óc chó · LED hắt',
    description:
      'Cải tạo mảng tường phòng khách bị ẩm chân tường bằng tấm ốp PVC vân đá kết hợp hai bên lam sóng gỗ óc chó và dải LED âm tạo điểm nhấn ấm cúng.',
    // >>> THAY ẢNH DỰ ÁN 1 TẠI ĐÂY <<<
    image: '/src/assets/images/project_wall_nano_1798347866903.jpg',
    imageAlt: 'Công trình vách tivi ốp PVC vân đá và lam sóng tại Rạch Giá',
  },
  {
    id: 'proj-02',
    title: 'Trần Nhựa Giật Cấp Giả Gỗ Phòng Khách',
    category: 'ceiling',
    categoryLabel: 'Trần nhựa',
    location: 'Khu đô thị Phú Cường, Rạch Giá',
    area: '48 m²',
    duration: '2 ngày',
    materials: 'Trần nhựa Nano vân gỗ · Viền kem mờ · LED ấm',
    description:
      'Hệ trần giật cấp ô vuông giả gỗ đồng màu nội thất, che kín đường dây điện cũ và giữ không gian mát mẻ, hạn chế hấp nhiệt mái tôn.',
    // >>> THAY ẢNH DỰ ÁN 2 TẠI ĐÂY <<<
    image: '/src/assets/images/project_ceiling_wood_1798347868529.jpg',
    imageAlt: 'Công trình trần nhựa giật cấp giả gỗ phòng khách',
  },
  {
    id: 'proj-03',
    title: 'Sàn Nhựa Hèm Khóa SPC Phòng Ngủ',
    category: 'floor',
    categoryLabel: 'Sàn nhựa',
    location: 'Phường Vĩnh Bảo, Rạch Giá',
    area: '36 m²',
    duration: '1 ngày',
    materials: 'Sàn SPC vân sồi mật ong · Phào chân tường đồng bộ',
    description:
      'Lót trực tiếp trên nền gạch men cũ không cần đục phá. Bề mặt vân gỗ mịn lì, an toàn chống trơn trượt và dễ dàng vệ sinh hàng ngày.',
    // >>> THAY ẢNH DỰ ÁN 3 TẠI ĐÂY <<<
    image: '/src/assets/images/project_floor_spc_1798347867435.jpg',
    imageAlt: 'Công trình lót sàn nhựa hèm khóa SPC vân gỗ sồi tại phòng ngủ',
  },
  {
    id: 'proj-04',
    title: 'Cải Tạo Trọn Gói Không Gian Sinh Hoạt',
    category: 'wall',
    categoryLabel: 'Ốp tường',
    location: 'Phường Rạch Sỏi, Rạch Giá',
    area: '74 m²',
    duration: '3 ngày',
    materials: 'Tấm Nano · Lam sóng · Trần phẳng · Sàn SPC',
    description:
      'Đồng bộ toàn bộ tầng trệt gồm khu tiếp khách, bếp và cầu thang với tông gỗ óc chó – đá kem sáng giúp nhà phố thông thoáng và hiện đại hơn.',
    // >>> THAY ẢNH DỰ ÁN 4 TẠI ĐÂY <<<
    image: '/src/assets/images/project_living_renovation_1798347866628.jpg',
    imageAlt: 'Công trình cải tạo trọn gói tầng trệt nhà phố tại Rạch Sỏi',
  },
  {
    id: 'proj-05',
    title: 'Sảnh Đón Homestay & Quán Cà Phê',
    category: 'wall',
    categoryLabel: 'Ốp tường',
    location: 'Đường 3 Tháng 2, Rạch Giá',
    area: '58 m²',
    duration: '2.5 ngày',
    materials: 'Lam sóng cao cấp · PVC giả đá Travertine · Sàn SPC',
    description:
      'Thi công vách thông tầng lam sóng cao ráo tạo hiệu ứng ánh sáng xiên sang trọng kết hợp quầy lễ tân ốp PVC vân đá chống va quẹt.',
    // >>> THAY ẢNH DỰ ÁN 5 TẠI ĐÂY <<<
    image: '/src/assets/images/project_showroom_cafe_1798347868726.jpg',
    imageAlt: 'Công trình ốp lam sóng và PVC vân đá cho sảnh homestay cà phê',
  },
  {
    id: 'proj-06',
    title: 'Phòng Khách Liên Thông Sân Vườn',
    category: 'ceiling',
    categoryLabel: 'Trần nhựa',
    location: 'Khu lấn biển, Rạch Giá',
    area: '42 m²',
    duration: '2 ngày',
    materials: 'Trần Nano vân gỗ · Vách lam sóng · PVC vân đá',
    description:
      'Kết hợp trần phẳng vân gỗ tích hợp đèn ray âm cùng mảng tường lớn chống nồm ẩm, mang lại vẻ đẹp tối giản, tinh tế cho gia chủ trẻ.',
    // >>> THAY ẢNH DỰ ÁN 6 TẠI ĐÂY <<<
    image: '/src/assets/images/hero_living_room_1798347867454.jpg',
    imageAlt: 'Phòng khách hiện đại sử dụng trần nhựa vân gỗ và vách ốp lam sóng',
  },
];

// >>> CHỈNH SỬA ĐƠN GIÁ THAM KHẢO (VNĐ/m²) DỄ DÀNG TẠI ĐÂY <<<
export const PRICING_ITEMS: PricingOption[] = [
  {
    id: 'nano',
    name: 'Tấm ốp nhựa Nano phẳng',
    shortName: 'Tấm ốp Nano',
    unit: 'm²',
    minPrice: 320000,
    maxPrice: 420000,
    note: 'Chống ẩm mốc, bề mặt vân gỗ/vân đá phẳng mịn, dễ lau chùi.',
  },
  {
    id: 'lamsong',
    name: 'Lam sóng nhựa giả gỗ',
    shortName: 'Lam sóng',
    unit: 'm²',
    minPrice: 450000,
    maxPrice: 650000,
    note: 'Tạo chiều sâu nổi bật cho vách tivi, đầu giường, quầy lễ tân.',
  },
  {
    id: 'pvc',
    name: 'Tấm PVC giả đá (vân đá hoa cương)',
    shortName: 'PVC giả đá',
    unit: 'm²',
    minPrice: 380000,
    maxPrice: 520000,
    note: 'Độ bóng đẹp tự nhiên, trọng lượng nhẹ, phối nẹp chỉ vàng đồng.',
  },
  {
    id: 'ceiling',
    name: 'Trần nhựa thả / giật cấp giả gỗ',
    shortName: 'Trần nhựa',
    unit: 'm²',
    minPrice: 380000,
    maxPrice: 550000,
    note: 'Cách nhiệt, không lo thấm dột hay nứt trần, độ bền cao.',
  },
  {
    id: 'spc',
    name: 'Sàn nhựa hèm khóa SPC chống nước',
    shortName: 'Sàn nhựa SPC',
    unit: 'm²',
    minPrice: 290000,
    maxPrice: 440000,
    note: 'Lắp đặt nhanh trên nền cũ, chống nước tuyệt đối, êm ái.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Tiếp nhận & tư vấn',
    description:
      'Trao đổi nhu cầu, phong cách mong muốn và khoảng ngân sách qua Hotline hoặc Zalo 0839 190 963.',
  },
  {
    step: '02',
    title: 'Khảo sát & mang mẫu tận nơi',
    description:
      'Kỹ thuật viên đến đo đạc thực tế tại Rạch Giá và mang đầy đủ mẫu Nano, lam sóng, PVC, SPC để bạn chọn màu.',
  },
  {
    step: '03',
    title: 'Báo giá minh bạch',
    description:
      'Gửi bảng khối lượng chi tiết từng hạng mục vật tư, phụ kiện nẹp phào và nhân công, không phát sinh ẩn.',
  },
  {
    step: '04',
    title: 'Thi công & bàn giao bảo hành',
    description:
      'Lắp đặt đúng tiến độ, vệ sinh sạch sẽ sau khi hoàn thiện và bàn giao kèm cam kết bảo hành rõ ràng.',
  },
];

export interface FaqItem {
  id: string;
  topic: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-warranty',
    topic: 'Bảo hành',
    question: 'Chế độ bảo hành cho tấm ốp tường nhựa và sàn nhựa SPC như thế nào?',
    answer:
      'Hùng Sữa Decor bảo hành rõ ràng theo từng hạng mục: kết cấu vật tư chống cong vênh, mối mọt, bong tróc bề mặt và kỹ thuật thi công tại Rạch Giá. Khi bàn giao công trình đều có phiếu xác nhận bảo hành ghi rõ thời hạn và hotline hỗ trợ 0839 190 963.',
  },
  {
    id: 'faq-duration',
    topic: 'Thời gian thi công',
    question: 'Thi công ốp tường nhựa hoặc lót sàn SPC mất bao lâu? Có bụi bẩn không?',
    answer:
      'Đa số hạng mục như vách tivi, phòng ngủ hoặc lót sàn nhựa hèm khóa SPC (20–40 m²) hoàn thiện gọn trong 1 – 2 ngày. Công trình nhà phố cải tạo đồng bộ tường, trần, sàn thường kéo dài 2 – 3 ngày. Thi công chủ yếu cắt ghép sạch, không phải đục phá tường hay nền gạch cũ nên rất ít bụi ồn.',
  },
  {
    id: 'faq-safety',
    topic: 'An toàn vật liệu',
    question: 'Vật liệu nhựa Nano, PVC vân đá và sàn SPC có an toàn cho trẻ nhỏ và người lớn tuổi?',
    answer:
      'Tấm ốp Nano, lam sóng và sàn nhựa SPC chất lượng cao được làm từ cốt nhựa nguyên sinh kết hợp bột đá tự nhiên, không chứa formaldehyde độc hại, không gây mùi hắc khó chịu sau khi lắp. Vật liệu còn chống ẩm mốc, hạn chế cháy lan và sàn SPC có độ nhám mịn giúp giảm trơn trượt.',
  },
  {
    id: 'faq-maintenance',
    topic: 'Vệ sinh & bảo dưỡng',
    question: 'Cách vệ sinh và giữ bề mặt tấm ốp nhựa, sàn nhựa luôn bền đẹp?',
    answer:
      'Bạn chỉ cần lau bằng khăn mềm ẩm hoặc nước lau sàn trung tính pha loãng hàng ngày. Tránh dùng hóa chất tẩy rửa mạnh, búi sắt chà bề mặt và nên lót đệm cao su dưới chân bàn ghế nặng khi kéo di chuyển để hạn chế trầy xước sàn SPC.',
  },
  {
    id: 'faq-damp-wall',
    topic: 'Xử lý tường cũ',
    question: 'Tường nhà bị ẩm mốc hoặc nền gạch men cũ có lắp đặt trực tiếp được không?',
    answer:
      'Hoàn toàn được. Với tường bị ẩm hoặc bong tróc sơn, đội thợ sẽ đi thêm khung xương đỡ để tạo khe thoáng rồi mới ốp tấm Nano/PVC giúp bề mặt khô ráo lâu dài. Với sàn nhựa hèm khóa SPC, chỉ cần nền cũ tương đối phẳng là có thể lót đè trực tiếp kèm lớp xốp/cao su non êm ái.',
  },
  {
    id: 'faq-quote',
    topic: 'Báo giá',
    question: 'Đơn giá hiển thị trên web đã trọn gói chưa? Có phát sinh chi phí khi đo đạc không?',
    answer:
      'Mức giá trong công cụ dự toán là khoảng tham khảo để bạn ước lượng ngân sách ban đầu. Kỹ thuật viên Hùng Sữa Decor sẽ đến khảo sát và mang mẫu tận nơi miễn phí tại Rạch Giá, sau đó gửi bảng báo giá chi tiết từng loại tấm, phụ kiện nẹp phào và nhân công trước khi thi công — cam kết không phát sinh ẩn.',
  },
];

