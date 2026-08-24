type Status =
  | "DRAFT"
  | "PENDING"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "OVERDUE"
  | "APPROVED"
  | "REJECTED";

const STATUS_MAP: Record<Status, { label: string; className: string }> = {
  DRAFT: { label: "Nháp", className: "status-neutral" },
  PENDING: { label: "Chờ xử lý", className: "status-warning" },
  IN_PROGRESS: { label: "Đang thực hiện", className: "status-info" },
  COMPLETED: { label: "Hoàn thành", className: "status-success" },
  OVERDUE: { label: "Quá hạn", className: "status-danger" },
  APPROVED: { label: "Đã phê duyệt", className: "status-success" },
  REJECTED: { label: "Từ chối", className: "status-danger" },
};

export default function StatusBadge({ status }: { status: Status }) {
  const item = STATUS_MAP[status];
  return <span className={`status-badge ${item.className}`}>{item.label}</span>;
}
