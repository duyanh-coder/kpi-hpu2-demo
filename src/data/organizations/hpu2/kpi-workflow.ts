export type ApprovalType = "KPI" | "PLAN" | "REGISTRATION";
export type ApprovalStatus = "PENDING" | "APPROVED" | "REJECTED" | "REVISION";
export type OfficeStatus = "NEW" | "ACCEPTED" | "IN_PROGRESS" | "COMPLETED" | "RETURNED";
export type EvidenceStatus = "PENDING" | "VERIFIED" | "REJECTED";

export const KPI_LIFECYCLE = [
  { no: 1, code: "GOAL", title: "Thiết lập chiến lược & mục tiêu", route: "/muc-tieu" },
  { no: 2, code: "KPI", title: "Xây dựng bộ KPI", route: "/muc-tieu/bo-chi-tieu-kpi" },
  { no: 3, code: "APPROVE_KPI", title: "Phê duyệt KPI", route: "/phe-duyet/kpi" },
  { no: 4, code: "PLAN", title: "Lập kế hoạch năm", route: "/ke-hoach/nam-hoc" },
  { no: 5, code: "ASSIGN", title: "Giao nhiệm vụ & thực hiện", route: "/giao-viec" },
  { no: 6, code: "EVIDENCE", title: "Thu thập minh chứng & kết quả", route: "/minh-chung" },
  { no: 7, code: "EVALUATE", title: "Đánh giá KPI", route: "/danh-gia" },
  { no: 8, code: "RANK", title: "Xếp loại & báo cáo", route: "/xep-loai" },
] as const;

export const EOFFICE_FLOW = [
  { no: 1, title: "Giao việc theo nhiệm vụ", route: "/giao-viec" },
  { no: 2, title: "Tiếp nhận & thực hiện", route: "/thuc-thi" },
  { no: 3, title: "Theo dõi tiến độ", route: "/thuc-thi" },
  { no: 4, title: "Hoàn thành công việc", route: "/thuc-thi" },
  { no: 5, title: "Trả kết quả & minh chứng", route: "/minh-chung" },
] as const;

export const APPROVAL_QUEUE: Array<{
  id: string; type: ApprovalType; code: string; title: string;
  owner: string; submittedAt: string; status: ApprovalStatus; note?: string;
}> = [
  { id: "apr-001", type: "KPI", code: "KPI-2026-001", title: "Bộ KPI chính năm học 2026–2027", owner: "Phòng TCCB", submittedAt: "2026-08-18", status: "PENDING" },
  { id: "apr-002", type: "PLAN", code: "KH-2026-001", title: "Kế hoạch công tác năm học 2026–2027", owner: "Phòng Hành chính", submittedAt: "2026-08-20", status: "PENDING" },
  { id: "apr-003", type: "REGISTRATION", code: "DK-2026-001", title: "Nâng cao tỷ lệ số hóa hồ sơ nghiệp vụ", owner: "Trung tâm Công nghệ Thông tin", submittedAt: "2026-08-22", status: "PENDING" },
  { id: "apr-004", type: "REGISTRATION", code: "DK-2026-004", title: "Chuẩn hóa nhiệm vụ theo nguyên tắc 6 rõ", owner: "Phòng Tổ chức cán bộ", submittedAt: "2026-08-19", status: "REVISION", note: "Bổ sung sản phẩm đầu ra và người chịu trách nhiệm." },
];

export const EOFFICE_TASKS = [
  { id: "off-001", code: "OFF-2026-001", title: "Rà soát chuẩn đầu ra các CTĐT", planId: "kh-001", kpiCode: "ĐMST01", unit: "Phòng Đào tạo", assignee: "Nguyễn Văn A", status: "IN_PROGRESS" as OfficeStatus, progress: 72, deadline: "2026-08-31", priority: "Cao" },
  { id: "off-002", code: "OFF-2026-002", title: "Xác định danh mục học phần triển khai LMS", planId: "kh-003", kpiCode: "ĐT02", unit: "Phòng Đào tạo", assignee: "Trần Thị B", status: "ACCEPTED" as OfficeStatus, progress: 35, deadline: "2026-08-31", priority: "Cao" },
  { id: "off-003", code: "OFF-2026-003", title: "Tập huấn giảng viên về LMS và AI", planId: "kh-004", kpiCode: "ĐT02", unit: "TT. HL&TT", assignee: "Lê Văn C", status: "COMPLETED" as OfficeStatus, progress: 100, deadline: "2026-08-31", priority: "Trung bình" },
  { id: "off-004", code: "OFF-2026-004", title: "Ban hành kế hoạch tích hợp CĐS, ĐMST", planId: "kh-005", kpiCode: "HT02; ĐMST01", unit: "Phòng Đào tạo", assignee: "Phạm Thị D", status: "NEW" as OfficeStatus, progress: 0, deadline: "2026-09-30", priority: "Cao" },
  { id: "off-005", code: "OFF-2026-005", title: "Truyền thông tuyển sinh chương trình Thạc sĩ", planId: "kh-022", kpiCode: "TS01; TS05; TS07", unit: "Khoa Tiếng Anh", assignee: "Hoàng Văn E", status: "RETURNED" as OfficeStatus, progress: 45, deadline: "2026-08-31", priority: "Cao" },
];

export const EVIDENCE_ITEMS = [
  { id: "ev-101", taskId: "off-001", name: "Bao-cao-ra-soat-chuan-dau-ra.pdf", type: "PDF", owner: "Phòng Đào tạo", submittedAt: "2026-08-26", status: "VERIFIED" as EvidenceStatus },
  { id: "ev-102", taskId: "off-002", name: "Danh-muc-hoc-phan-LMS.xlsx", type: "XLSX", owner: "Phòng Đào tạo", submittedAt: "2026-08-27", status: "PENDING" as EvidenceStatus },
  { id: "ev-103", taskId: "off-003", name: "Danh-sach-tham-gia-tap-huan.pdf", type: "PDF", owner: "TT. HL&TT", submittedAt: "2026-08-29", status: "VERIFIED" as EvidenceStatus },
  { id: "ev-104", taskId: "off-005", name: "Ke-hoach-truyen-thong.docx", type: "DOCX", owner: "Khoa Tiếng Anh", submittedAt: "2026-08-29", status: "REJECTED" as EvidenceStatus },
];

export const EVALUATION_ROWS = [
  { id: "evl-001", subject: "Phòng Đào tạo", scope: "Đơn vị", kpi: "QT01", target: 100, actual: 94, rate: 94, score: 94, status: "Đạt" },
  { id: "evl-002", subject: "TT. HL&TT", scope: "Đơn vị", kpi: "ĐT02", target: 70, actual: 72, rate: 100, score: 100, status: "Vượt" },
  { id: "evl-003", subject: "Khoa Tiếng Anh", scope: "Đơn vị", kpi: "TS01", target: 90, actual: 84, rate: 93, score: 93, status: "Cần cải thiện" },
  { id: "evl-004", subject: "Nguyễn Văn A", scope: "Cá nhân", kpi: "QT04", target: 80, actual: 76, rate: 95, score: 95, status: "Đạt" },
];

export const RANKING_ROWS = [
  { rank: 1, subject: "Phòng Đào tạo", score: 94.8, ownerScore: 96, coordScore: 92, classification: "Hoàn thành xuất sắc" },
  { rank: 2, subject: "TT. HL&TT", score: 91.6, ownerScore: 93, coordScore: 89, classification: "Hoàn thành tốt" },
  { rank: 3, subject: "Phòng TCCB", score: 88.4, ownerScore: 90, coordScore: 84, classification: "Hoàn thành tốt" },
  { rank: 4, subject: "Khoa Tiếng Anh", score: 82.7, ownerScore: 85, coordScore: 78, classification: "Hoàn thành" },
  { rank: 5, subject: "Khoa GDMN", score: 69.4, ownerScore: 72, coordScore: 63, classification: "Hoàn thành" },
];

export const INTEGRATION_SOURCES = [
  { code: "eOffice", name: "eOffice", status: "Đang kết nối", synced: "10:30" },
  { code: "DAO_TAO", name: "Đào tạo", status: "Đang kết nối", synced: "10:25" },
  { code: "NCKH", name: "NCKH", status: "Đang kết nối", synced: "10:20" },
  { code: "NHAN_SU", name: "Nhân sự", status: "Đang kết nối", synced: "10:15" },
  { code: "TAI_CHINH", name: "Tài chính", status: "Demo", synced: "09:45" },
  { code: "KHAO_THI", name: "Khảo thí & ĐBCL", status: "Đang kết nối", synced: "10:05" },
];

export const PDCA_ITEMS = [
  { id: "pdca-01", kpi: "CĐS05", issue: "Chưa đạt số Dashboard chuyên ngành", rootCause: "Nguồn dữ liệu chưa đồng bộ đầy đủ", action: "Ưu tiên tích hợp dữ liệu và chốt bộ chỉ số", nextCycle: "Tăng mục tiêu lên 05 Dashboard vận hành", status: "Đang cải tiến" },
  { id: "pdca-02", kpi: "QT04", issue: "Tỷ lệ nhiệm vụ theo 6 rõ còn thấp", rootCause: "Một số Phiếu giao việc chưa đủ sản phẩm đầu ra", action: "Bổ sung validation 6 rõ trước khi phát hành", nextCycle: "100% phiếu mới kiểm tra đủ 6 rõ", status: "Đang cải tiến" },
];

export const ANALYSIS_FUNCTION_GROUPS = [
  {
    id: "setup",
    title: "Quản trị danh mục",
    items: [
      "Danh mục đơn vị tính", "Danh mục chu kỳ", "Danh mục Điều kiện đánh giá",
      "Danh mục Lĩnh vực KPI", "Danh mục Lĩnh vực Công tác", "Danh mục KPI", "Danh mục Đơn vị",
    ],
    actions: ["Thêm", "Cập nhật", "Xóa khi chưa được sử dụng"],
  },
  {
    id: "goal",
    title: "Quản lý mục tiêu (Cascade KPI)",
    items: ["Cây mục tiêu đa cấp", "Bản đồ chiến lược & liên kết mục tiêu", "Phân rã mục tiêu", "KPI cá nhân", "Phản hồi mục tiêu"],
    actions: ["Xem", "Phân rã", "Phân bổ Target", "Gửi phản hồi", "Phê duyệt"],
  },
  {
    id: "warehouse",
    title: "Kho dữ liệu KPI",
    items: ["KPI Metadata", "Lịch sử biến động KPI", "Quản lý minh chứng số"],
    actions: ["Cấu hình", "Theo dõi lịch sử", "Tải minh chứng", "Đối soát"],
  },
  {
    id: "integration",
    title: "Trục tích hợp dữ liệu",
    items: ["Đào tạo", "eOffice", "NCKH", "Nhân sự", "Tài chính", "Khảo thí & ĐBCL"],
    actions: ["Đồng bộ", "Xem trạng thái", "Xem nhật ký"],
  },
  {
    id: "evaluation",
    title: "Đánh giá & Cải tiến liên tục",
    items: ["Tự đánh giá KPI", "Tính điểm KPI", "Xếp loại tự động", "PDCA", "Cải tiến chỉ tiêu chu kỳ sau"],
    actions: ["Nhập thực đo", "Nộp minh chứng", "Thẩm định", "Phê duyệt", "Khóa dữ liệu", "Cải tiến"],
  },
  {
    id: "eoffice",
    title: "eOffice phối hợp hằng ngày",
    items: ["Giao việc 6 Rõ", "Tiếp nhận & phản hồi", "Nhật ký tiến độ", "Đôn đốc 3 cấp độ", "Lịch công tác", "Nhắc việc & thông báo"],
    actions: ["Giao việc", "Tiếp nhận", "Cập nhật", "Đôn đốc", "Nhắc việc", "Lưu trữ"],
  },
  {
    id: "reports",
    title: "Báo cáo & Dashboard",
    items: ["13 Dashboard chuyên ngành", "Dashboard điểm KPI", "Xuất biểu mẫu quy chuẩn"],
    actions: ["Xem Dashboard", "Lọc", "Xuất báo cáo", "Theo dõi cảnh báo"],
  },
];
