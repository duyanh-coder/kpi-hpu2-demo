export interface Registration {
  id: string;
  title: string;
  registrant: string;
  unit: string;
  waitingDays: number;
  status: "PENDING" | "APPROVED";
}

export const registrations: Registration[] = [
  { id: "REG-001", title: "Đề tài NCKH cấp trường: Ứng dụng AI trong giáo dục", registrant: "Nguyễn Thị B", unit: "Khoa Công nghệ thông tin", waitingDays: 2, status: "PENDING" },
  { id: "REG-002", title: "Tổ chức hội thảo khoa học quốc gia năm 2025", registrant: "Trần Văn C", unit: "Khoa Lý luận chính trị", waitingDays: 3, status: "PENDING" },
  { id: "REG-003", title: "Mua sắm thiết bị phục vụ giảng dạy học kỳ I/2025", registrant: "Lê Thị D", unit: "Phòng Tài chính - Kế toán", waitingDays: 5, status: "PENDING" },
];
