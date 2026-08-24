export type NavChild = {
  id: string;
  label: string;
  href: string;
  roles?: string[];
};

export type NavItem = {
  id: string;
  label: string;
  href: string;
  icon: string;
  roles?: string[];
  children?: NavChild[];
};

export const NAVIGATION: NavItem[] = [
  { id: "dashboard", label: "Tổng quan", href: "/dashboard", icon: "▦" },

  {
    id: "setup", label: "① Thiết lập", href: "/setup", icon: "⚙",
    children: [
      { id: "school-year", label: "Năm học", href: "/thiet-lap/nam-hoc" },
      { id: "kpi-cycle", label: "Chu kỳ KPI", href: "/thiet-lap/chu-ky-kpi" },
      { id: "organization", label: "Cơ cấu tổ chức", href: "/thiet-lap/don-vi" },
      { id: "position", label: "Chức vụ / Chức danh", href: "/thiet-lap/chuc-vu" },
      { id: "job-position", label: "Vị trí việc làm", href: "/thiet-lap/vi-tri-viec-lam" },
      { id: "common-category", label: "Danh mục dùng chung", href: "/danh-muc" },
      { id: "kpi-category", label: "Danh mục chỉ tiêu KPI", href: "/thiet-lap/danh-muc-kpi" },
    ],
  },

  {
    id: "goal-kpi", label: "② Mục tiêu & KPI", href: "/define", icon: "◎",
    children: [
      { id: "perspective", label: "Quản lý phối cảnh", href: "/muc-tieu/phoi-canh" },
      { id: "strategic-goal", label: "Mục tiêu chiến lược", href: "/muc-tieu" },
      { id: "kpi-indicator", label: "Chỉ tiêu KPI", href: "/chi-tieu-kpi" },
      { id: "kpi-set", label: "Bộ chỉ tiêu KPI", href: "/muc-tieu/bo-chi-tieu-kpi" },
      { id: "kpi-template", label: "Bộ KPI mẫu", href: "/muc-tieu/kpi-mau" },
      { id: "target-group", label: "Nhóm đối tượng", href: "/muc-tieu/nhom-doi-tuong" },
      { id: "kpi-import", label: "Import dữ liệu", href: "/muc-tieu/import" },
    ],
  },

  {
    id: "deployment", label: "③ Phân giao & Kế hoạch", href: "/deploy", icon: "↗",
    children: [
      { id: "assign-work", label: "Giao việc / Phân giao", href: "/giao-viec" },
      { id: "unit-plan", label: "Kế hoạch KPI đơn vị", href: "/ke-hoach/don-vi" },
      { id: "department-plan", label: "Kế hoạch KPI bộ phận", href: "/ke-hoach/bo-phan" },
      { id: "kpi-registration", label: "Đăng ký KPI / nhiệm vụ", href: "/dang-ky" },
      { id: "plan-version", label: "Phiên bản kế hoạch", href: "/ke-hoach/phien-ban" },
    ],
  },

  {
    id: "execution", label: "④ Thực thi & Theo dõi", href: "/execute", icon: "↗",
    children: [
      { id: "my-work", label: "Công việc của tôi", href: "/cong-viec-cua-toi" },
      { id: "progress", label: "Cập nhật tiến độ", href: "/tien-do" },
      { id: "evidence", label: "Minh chứng", href: "/minh-chung" },
      { id: "personal-dashboard", label: "Dashboard cá nhân", href: "/dashboard/ca-nhan" },
      { id: "unit-dashboard", label: "Dashboard đơn vị", href: "/dashboard/don-vi" },
      { id: "leader-dashboard", label: "Dashboard lãnh đạo", href: "/dashboard/lanh-dao" },
      { id: "deadline-alert", label: "Cảnh báo & Deadline", href: "/canh-bao" },
    ],
  },

  {
    id: "evaluation", label: "⑤ Đánh giá & Phê duyệt", href: "/evaluation", icon: "★",
    children: [
      { id: "evaluation-main", label: "Đánh giá", href: "/danh-gia" },
      { id: "unit-evaluation", label: "Đánh giá đơn vị", href: "/danh-gia/don-vi" },
      { id: "personal-evaluation", label: "Đánh giá cá nhân", href: "/danh-gia/ca-nhan" },
      { id: "review-council", label: "Hội đồng rà soát", href: "/danh-gia/hoi-dong" },
      { id: "ranking", label: "Tính điểm & Xếp loại", href: "/danh-gia/xep-loai" },
      { id: "approval", label: "Phê duyệt", href: "/danh-gia/phe-duyet" },
      { id: "explanation", label: "Khiếu nại / Giải trình", href: "/danh-gia/giai-trinh" },
    ],
  },

  {
    id: "reporting", label: "⑥ Báo cáo & Kết thúc", href: "/reporting", icon: "▤",
    children: [
      { id: "report-main", label: "Báo cáo & Thống kê", href: "/bao-cao" },
      { id: "trend", label: "Xu hướng & Dự báo", href: "/bao-cao/xu-huong" },
      { id: "archive", label: "Lưu trữ hồ sơ KPI", href: "/bao-cao/luu-tru" },
      { id: "periodic-report", label: "Báo cáo định kỳ", href: "/bao-cao/dinh-ky" },
    ],
  },

  {
    id: "administration", label: "Quản trị", href: "/admin", icon: "♙",
    children: [
      { id: "users", label: "Người dùng", href: "/thiet-lap/nguoi-dung", roles: ["ADMIN"] },
      { id: "roles", label: "Vai trò & phân quyền", href: "/thiet-lap/vai-tro", roles: ["ADMIN"] },
      { id: "notifications", label: "Thông báo", href: "/quan-tri/thong-bao", roles: ["ADMIN"] },
      { id: "audit-log", label: "Nhật ký hệ thống", href: "/quan-tri/nhat-ky", roles: ["ADMIN"] },
      { id: "security", label: "Bảo mật", href: "/quan-tri/bao-mat", roles: ["ADMIN"] },
      { id: "system-config", label: "Cấu hình hệ thống", href: "/thiet-lap/he-thong", roles: ["ADMIN"] },
    ],
  },

  {
    id: "support", label: "Hỗ trợ", href: "/support", icon: "?",
    children: [
      { id: "support-request", label: "Yêu cầu hỗ trợ", href: "/ho-tro/yeu-cau" },
      { id: "architecture", label: "Kiến trúc hệ thống", href: "/ho-tro/kien-truc" },
      { id: "role-guide", label: "Hướng dẫn vai trò", href: "/ho-tro/huong-dan" },
    ],
  },
];
