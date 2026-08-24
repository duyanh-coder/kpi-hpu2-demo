export type TaskStatus = "COMPLETED" | "IN_PROGRESS" | "DELAYED" | "NOT_STARTED";

export interface DemoTask {
  id: string;
  title: string;
  unit: string;
  status: TaskStatus;
  dueDate: string;
  progress: number;
}

export const tasks: DemoTask[] = [
  { id: "TASK-001", title: "Hoàn thành báo cáo tổng kết năm học 2024-2025", unit: "Phòng Đào tạo", status: "IN_PROGRESS", dueDate: "25/08/2025", progress: 65 },
  { id: "TASK-002", title: "Xây dựng kế hoạch tuyển sinh năm 2026", unit: "Phòng Quản lý đào tạo", status: "IN_PROGRESS", dueDate: "28/08/2025", progress: 40 },
  { id: "TASK-003", title: "Báo cáo kiểm định chất lượng chương trình đào tạo", unit: "Phòng Khảo thí & ĐBCL", status: "DELAYED", dueDate: "20/08/2025", progress: 55 },
  { id: "TASK-004", title: "Hoàn thiện kế hoạch công tác năm học", unit: "Phòng Tổ chức cán bộ", status: "COMPLETED", dueDate: "15/08/2025", progress: 100 },
  { id: "TASK-005", title: "Chuẩn bị hồ sơ đánh giá", unit: "Khoa Ngữ văn", status: "NOT_STARTED", dueDate: "05/09/2025", progress: 0 },
];
