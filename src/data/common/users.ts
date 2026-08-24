import type { User } from "@/types/user";

export const users: User[] = [
  { id: "user-admin", organizationId: "hpu2", fullName: "Quản trị viên", position: "Quản trị hệ thống", unitName: "Trường Đại học Sư phạm Hà Nội 2", role: "ADMIN" },
  { id: "user-leader", organizationId: "hpu2", fullName: "Nguyễn Văn A", position: "Hiệu trưởng", unitName: "Ban Giám hiệu", role: "LEADER" },
  { id: "user-manager", organizationId: "hpu2", fullName: "Trần Thị B", position: "Trưởng phòng", unitName: "Phòng Đào tạo", role: "UNIT_MANAGER" },
  { id: "user-staff", organizationId: "hpu2", fullName: "Lê Văn C", position: "Chuyên viên", unitName: "Phòng Đào tạo", role: "STAFF" },
];
