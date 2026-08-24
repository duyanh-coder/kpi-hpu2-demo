import type { Role } from "@/types/role";

export const roles: Role[] = [
  { id: "role-guest", code: "GUEST", name: "Khách", description: "Xem giới thiệu và dữ liệu công khai" },
  { id: "role-admin", code: "ADMIN", name: "Quản trị hệ thống", description: "Quản lý toàn bộ dữ liệu và danh mục" },
  { id: "role-leader", code: "LEADER", name: "Lãnh đạo", description: "Theo dõi tổng quan, giao việc và đánh giá" },
  { id: "role-unit-manager", code: "UNIT_MANAGER", name: "Trưởng đơn vị", description: "Quản lý công việc và đánh giá trong đơn vị" },
  { id: "role-staff", code: "STAFF", name: "Cán bộ", description: "Thực hiện công việc, đăng ký và tự đánh giá" },
];
