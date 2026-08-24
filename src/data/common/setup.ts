export const MOCK_UNITS = [
  { id: "hpu2", code: "HPU2", name: "Trường Đại học Sư phạm Hà Nội 2", type: "Trường", parent: "-", status: "Đang hoạt động" },
  { id: "dt", code: "DT", name: "Phòng Đào tạo", type: "Phòng", parent: "HPU2", status: "Đang hoạt động" },
  { id: "tc", code: "TCCB", name: "Phòng Tổ chức cán bộ", type: "Phòng", parent: "HPU2", status: "Đang hoạt động" },
  { id: "khcn", code: "KHCN", name: "Phòng Khoa học và Công nghệ", type: "Phòng", parent: "HPU2", status: "Đang hoạt động" },
  { id: "cntt", code: "CNTT", name: "Trung tâm Công nghệ Thông tin", type: "Trung tâm", parent: "HPU2", status: "Đang hoạt động" },
  { id: "toan", code: "TOAN", name: "Khoa Toán", type: "Khoa", parent: "HPU2", status: "Đang hoạt động" },
  { id: "nn", code: "NN", name: "Khoa Ngoại ngữ", type: "Khoa", parent: "HPU2", status: "Đang hoạt động" },
];

export const MOCK_USERS = [
  { id: "u01", code: "admin", name: "Quản trị hệ thống", unit: "Trung tâm Công nghệ Thông tin", role: "ADMIN", status: "Đang hoạt động" },
  { id: "u02", code: "hieutruong", name: "Lãnh đạo Nhà trường", unit: "Trường Đại học Sư phạm Hà Nội 2", role: "LEADER", status: "Đang hoạt động" },
  { id: "u03", code: "truongphongdt", name: "Trưởng đơn vị", unit: "Phòng Đào tạo", role: "UNIT_MANAGER", status: "Đang hoạt động" },
  { id: "u04", code: "chuyenvien", name: "Chuyên viên", unit: "Phòng Đào tạo", role: "STAFF", status: "Đang hoạt động" },
];

export const MOCK_ROLES = [
  { code: "ADMIN", name: "Quản trị hệ thống", description: "Quản lý cấu hình, dữ liệu dùng chung và phân quyền", users: 1 },
  { code: "LEADER", name: "Lãnh đạo", description: "Theo dõi KPI, giao việc và phê duyệt theo thẩm quyền", users: 1 },
  { code: "UNIT_MANAGER", name: "Quản lý đơn vị", description: "Quản lý công việc và kết quả thuộc đơn vị", users: 1 },
  { code: "STAFF", name: "Cán bộ / Chuyên viên", description: "Đăng ký, thực hiện và cập nhật minh chứng", users: 1 },
];

export const SYSTEM_SETTINGS = [
  ["Năm học mặc định", "2026 – 2027"],
  ["Chu kỳ đánh giá", "Theo học kỳ"],
  ["Đơn vị triển khai", "Trường Đại học Sư phạm Hà Nội 2"],
  ["Chế độ dữ liệu", "Mock Data / Demo"],
  ["Cho phép đăng ký nhiệm vụ", "Có"],
  ["Yêu cầu minh chứng", "Có"],
];
