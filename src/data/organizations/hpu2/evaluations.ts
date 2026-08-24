export interface Evaluation {
  id: string;
  title: string;
  subject: string;
  unit: string;
  score: number;
  status: "COMPLETED";
}

export const evaluations: Evaluation[] = [
  { id: "EVA-001", title: "Đánh giá KPI tháng 7/2025 - Nguyễn Văn E", subject: "Phòng Giáo vụ", unit: "Phòng Giáo vụ", score: 92, status: "COMPLETED" },
  { id: "EVA-002", title: "Đánh giá công việc Quý II/2025 - Phòng Đào tạo", subject: "Đơn vị: Phòng Đào tạo", unit: "Phòng Đào tạo", score: 88, status: "COMPLETED" },
  { id: "EVA-003", title: "Đánh giá KPI tháng 7/2025 - Trần Thị F", subject: "Khoa Ngữ văn", unit: "Khoa Ngữ văn", score: 85, status: "COMPLETED" },
];
