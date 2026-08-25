export type AnnualWorkPlanItem = {
  id: string;
  no: number;
  field: string;
  title: string;
  leadUnit: string;
  coordinatingUnits: string;
  kpiCodes: string[];
  result: string;
  deadline: string;
};

export const HPU2_ANNUAL_WORK_PLAN_2026_2027: AnnualWorkPlanItem[] = [
  {
    id: "kh-001", no: 1, field: "Đào tạo, bồi dưỡng",
    title: "Rà soát chuẩn đầu ra các CTĐT theo hướng bổ sung năng lực số, năng lực AI, ĐMST, khởi nghiệp, hội nhập và phục vụ cộng đồng",
    leadUnit: "P. Đào tạo", coordinatingUnits: "TT. Khảo thí và ĐBCLGD",
    kpiCodes: ["ĐMST01"],
    result: "Báo cáo rà soát chuẩn đầu ra; danh mục CTĐT cần cập nhật",
    deadline: "8/2026",
  },
  {
    id: "kh-002", no: 2, field: "Đào tạo, bồi dưỡng",
    title: "Rà soát, cập nhật đề cương chi tiết học phần học kỳ I năm học 2026-2027 theo hướng tích hợp năng lực số, AI có trách nhiệm, ĐMST, khởi nghiệp, năng lực tự học và khả năng sử dụng học liệu tiếng Anh/song ngữ đối với các học phần phù hợp",
    leadUnit: "P. Đào tạo", coordinatingUnits: "Các đơn vị liên quan",
    kpiCodes: ["ĐMST01", "ĐT01"],
    result: "Danh mục đề cương học phần được rà soát, cập nhật; báo cáo tổng hợp cấp Trường",
    deadline: "8/2026",
  },
  {
    id: "kh-003", no: 3, field: "Đào tạo, bồi dưỡng",
    title: "Xác định danh mục học phần triển khai trên LMS, học phần dạy học kết hợp, học phần có học liệu số, bài giảng số hoặc ngân hàng câu hỏi số",
    leadUnit: "P. Đào tạo", coordinatingUnits: "Các đơn vị đào tạo",
    kpiCodes: ["ĐBCL07", "ĐT02"],
    result: "Danh mục học phần có triển khai LMS/học liệu số; tối thiểu 60% học phần HK1 có không gian LMS",
    deadline: "8/2026",
  },
  {
    id: "kh-004", no: 4, field: "Đào tạo, bồi dưỡng",
    title: "Tổ chức tập huấn giảng viên về sử dụng LMS, xây dựng học liệu số, thiết kế bài giảng số, tích hợp kiểm tra đánh giá trên nền tảng số, sử dụng AI có trách nhiệm và khai thác công cụ số/AI hỗ trợ dạy học, học tập bằng tiếng Anh",
    leadUnit: "TT. HL&TT", coordinatingUnits: "Các đơn vị liên quan",
    kpiCodes: ["NN04", "ĐBCL08", "ĐBCL09", "ĐT02"],
    result: "Ít nhất 01 lớp tập huấn cấp Trường; tối thiểu 70% giảng viên tham gia hoặc được tiếp cận tài liệu",
    deadline: "8/2026",
  },
  {
    id: "kh-005", no: 5, field: "Đào tạo, bồi dưỡng",
    title: "Các khoa xây dựng kế hoạch tích hợp CĐS, ĐMST, khởi nghiệp và năng lực hội nhập vào hoạt động học tập, seminar, thực hành nghề nghiệp và TTSP",
    leadUnit: "P. Đào tạo", coordinatingUnits: "P. Đào tạo; P. KHCN và HTQT",
    kpiCodes: ["HT02", "ĐMST01"],
    result: "100% khoa có kế hoạch tích hợp nội dung CĐS, ĐMST trong hoạt động chuyên môn",
    deadline: "9/2026",
  },
  {
    id: "kh-006", no: 6, field: "Đào tạo, bồi dưỡng",
    title: "Tổ chức tập huấn phương pháp giảng dạy tích cực, cá thể hóa ứng dụng công nghệ số/AI cho giảng viên; dự giờ đánh giá tỷ lệ áp dụng",
    leadUnit: "P. Đào tạo", coordinatingUnits: "Các khoa",
    kpiCodes: ["ĐT05"],
    result: "Lớp tập huấn; báo cáo tỷ lệ giảng viên áp dụng phương pháp mới",
    deadline: "Tập huấn 9/2026; đánh giá cuối mỗi học kỳ",
  },
  {
    id: "kh-007", no: 7, field: "Đào tạo, bồi dưỡng",
    title: "Sinh viên K52 nhập học",
    leadUnit: "P. Đào tạo", coordinatingUnits: "Các đơn vị liên quan",
    kpiCodes: ["TS02"], result: "Hoàn thành tiếp nhận sinh viên K52 nhập học", deadline: "8/2026",
  },
  {
    id: "kh-008", no: 8, field: "Đào tạo, bồi dưỡng",
    title: "Xét tuyển nghiên cứu sinh K16 đợt 2",
    leadUnit: "P. Đào tạo", coordinatingUnits: "Các đơn vị liên quan",
    kpiCodes: ["TS07"], result: "Danh sách NCS K16 đợt 2 trúng tuyển", deadline: "8/2026",
  },
  {
    id: "kh-009", no: 9, field: "Đào tạo, bồi dưỡng",
    title: "Nghiên cứu sinh K16 đợt 2 nhập học",
    leadUnit: "P. Đào tạo", coordinatingUnits: "Các đơn vị liên quan",
    kpiCodes: ["TS02", "TS07"], result: "Hoàn thành tiếp nhận NCS K16 đợt 2 nhập học", deadline: "8/2026",
  },
  {
    id: "kh-010", no: 10, field: "Đào tạo, bồi dưỡng",
    title: "Thông báo tuyển sinh đào tạo trình độ tiến sĩ K16 đợt 3",
    leadUnit: "P. Đào tạo", coordinatingUnits: "Các đơn vị liên quan",
    kpiCodes: ["TS01", "TS07"], result: "Thông báo tuyển sinh được ban hành và công bố", deadline: "8/2026",
  },
  {
    id: "kh-011", no: 11, field: "Đào tạo, bồi dưỡng",
    title: "Học viên cao học K29, K30 (đợt 1) học văn hóa từ 17/8/2026",
    leadUnit: "P. Đào tạo", coordinatingUnits: "Các đơn vị liên quan",
    kpiCodes: [], result: "Khai giảng và tổ chức học tập đúng kế hoạch", deadline: "8/2026",
  },
  {
    id: "kh-012", no: 12, field: "Đào tạo, bồi dưỡng",
    title: "Học viên cao học K28 bảo vệ Luận văn, Đề án tốt nghiệp đợt 1",
    leadUnit: "P. Đào tạo", coordinatingUnits: "Các đơn vị liên quan",
    kpiCodes: [], result: "Số học viên bảo vệ thành công đợt 1", deadline: "8/2026",
  },
  {
    id: "kh-013", no: 13, field: "Đào tạo, bồi dưỡng",
    title: "Xét tốt nghiệp cho SV ĐH hệ chính quy đợt tháng 8",
    leadUnit: "P. Đào tạo", coordinatingUnits: "Các đơn vị liên quan",
    kpiCodes: ["ĐT03"], result: "Quyết định công nhận tốt nghiệp đợt tháng 8", deadline: "8/2026",
  },
  {
    id: "kh-014", no: 14, field: "Đào tạo, bồi dưỡng",
    title: "Xét tốt nghiệp cho học viên cao học đợt tháng 8",
    leadUnit: "P. Đào tạo", coordinatingUnits: "Các đơn vị liên quan",
    kpiCodes: ["ĐT03"], result: "Quyết định công nhận tốt nghiệp cao học đợt tháng 8", deadline: "8/2026",
  },
  {
    id: "kh-015", no: 15, field: "Đào tạo, bồi dưỡng",
    title: "Triển khai kế hoạch công tác Kiến tập, TTSP, TTCN",
    leadUnit: "P. Đào tạo", coordinatingUnits: "Các đơn vị liên quan",
    kpiCodes: ["HT02"], result: "Kế hoạch kiến tập, TTSP, TTCN được ban hành", deadline: "8/2026",
  },
  {
    id: "kh-016", no: 16, field: "Đào tạo, bồi dưỡng",
    title: "Xét kết quả học tập học kỳ 2 năm học 2025-2026",
    leadUnit: "P. Đào tạo", coordinatingUnits: "Các đơn vị liên quan",
    kpiCodes: ["ĐT02"], result: "Bảng tổng hợp kết quả học tập HK2 năm học 2025-2026", deadline: "8/2026",
  },
  {
    id: "kh-017", no: 17, field: "Đào tạo, bồi dưỡng",
    title: "Giảng viên K. Sinh học tham quan, khảo sát cơ sở thực tập cho SV ngành Công nghệ sinh học",
    leadUnit: "K. Sinh học", coordinatingUnits: "—",
    kpiCodes: [], result: "Báo cáo khảo sát cơ sở thực tập", deadline: "8/2026",
  },
  {
    id: "kh-018", no: 18, field: "Đào tạo, bồi dưỡng",
    title: "Sinh viên K51 SP Lịch sử - Địa lý đi học tập thực tế tại miền Trung",
    leadUnit: "K. Lịch sử", coordinatingUnits: "—",
    kpiCodes: [], result: "Hoàn thành chuyến học tập thực tế; báo cáo thu hoạch", deadline: "8/2026",
  },
  {
    id: "kh-019", no: 19, field: "Đào tạo, bồi dưỡng",
    title: "Triển khai kế hoạch đào tạo, bồi dưỡng và NCKH năm học 2026-2027 (K. Ngữ văn)",
    leadUnit: "K. Ngữ văn", coordinatingUnits: "—",
    kpiCodes: [], result: "Kế hoạch đào tạo, bồi dưỡng và NCKH của Khoa được ban hành", deadline: "8/2026",
  },
  {
    id: "kh-020", no: 20, field: "Đào tạo, bồi dưỡng",
    title: "Triển khai đăng ký đề tài khóa luận tốt nghiệp cho sinh viên K49 NNTQ",
    leadUnit: "K. TTQ", coordinatingUnits: "—",
    kpiCodes: [], result: "Danh sách đề tài KLTN K49 NNTQ được đăng ký", deadline: "8/2026",
  },
  {
    id: "kh-021", no: 21, field: "Đào tạo, bồi dưỡng",
    title: "Giảng dạy GDQP&AN sinh viên ĐH Kinh tế Quốc dân",
    leadUnit: "TT. GDQP&AN", coordinatingUnits: "—",
    kpiCodes: [], result: "Hoàn thành kế hoạch giảng dạy theo hợp đồng", deadline: "8/2026",
  },
  {
    id: "kh-022", no: 22, field: "Đào tạo, bồi dưỡng",
    title: "Truyền thông và tuyển sinh chương trình Thạc sĩ Lý luận và Phương pháp dạy học bộ môn Tiếng Anh",
    leadUnit: "K. Tiếng Anh", coordinatingUnits: "P. Đào tạo",
    kpiCodes: ["TS01", "TS05", "TS07"], result: "Kế hoạch truyền thông; số hồ sơ đăng ký tuyển sinh", deadline: "8/2026",
  },
  {
    id: "kh-023", no: 23, field: "Đào tạo, bồi dưỡng",
    title: "Sinh viên K50 K. GDMN đi học tập trải nghiệm thực tế tại Mộc Châu (Sơn La)",
    leadUnit: "K. GDMN", coordinatingUnits: "—",
    kpiCodes: [], result: "Hoàn thành chuyến học tập trải nghiệm; báo cáo thu hoạch", deadline: "8/2026",
  },
  {
    id: "kh-024", no: 24, field: "Đào tạo, bồi dưỡng",
    title: "Tập huấn Những điểm mới trong chương trình GDMN thử nghiệm và việc thực hiện chương trình thử nghiệm trong thực tiễn",
    leadUnit: "K. GDMN", coordinatingUnits: "—",
    kpiCodes: [], result: "Hoàn thành tập huấn; tài liệu và danh sách tham dự", deadline: "8/2026",
  },
  {
    id: "kh-025", no: 25, field: "KHCN & HTQT",
    title: "Ban hành định hướng nhiệm vụ KHCN năm học 2026-2027, ưu tiên khoa học giáo dục, EdTech, AI trong giáo dục, khoa học dữ liệu",
    leadUnit: "P. KHCN và HTQT", coordinatingUnits: "P. Đào tạo",
    kpiCodes: ["HT02", "KH01", "ĐMST05"],
    result: "Văn bản định hướng nhiệm vụ KHCN năm học 2026-2027; danh mục hướng nghiên cứu ưu tiên",
    deadline: "9/2026",
  },
];
