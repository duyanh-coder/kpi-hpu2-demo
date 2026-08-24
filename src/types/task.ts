export type TaskStatus =
  | "DRAFT"
  | "PENDING"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "OVERDUE";

export type TaskPriority = "HIGH" | "MEDIUM" | "LOW";

export interface Task {
  id: string;
  code: string;
  title: string;
  description: string;
  schoolYear: string;
  kpiId: string;
  kpiCode: string;
  unitId: string;
  unitName: string;
  assigneeId?: string;
  assigneeName?: string;
  assignerName: string;
  deadline: string;
  progress: number;
  status: TaskStatus;
  priority: TaskPriority;
}
