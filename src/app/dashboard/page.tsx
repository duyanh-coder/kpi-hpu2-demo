import AppLayout from "@/components/layout/AppLayout";
import StatusBadge from "@/components/ui/StatusBadge";
import { tasks } from "@/data/organizations/hpu2/tasks";
import { registrations } from "@/data/organizations/hpu2/registrations";
import { evaluations } from "@/data/organizations/hpu2/evaluations";

const stats = [
  { icon: "◎", label: "MỤC TIÊU", value: "18", note: "8 mục tiêu năm 2025", tone: "red" },
  { icon: "▣", label: "CÔNG VIỆC", value: "36", note: "12 đang thực hiện", tone: "gold" },
  { icon: "✓", label: "ĐĂNG KÝ", value: "15", note: "5 chờ phê duyệt", tone: "green" },
  { icon: "☆", label: "ĐÁNH GIÁ", value: "28", note: "18 đã hoàn thành", tone: "blue" },
];

export default function DashboardPage() {
  return (
    <AppLayout>
      <section className="welcome-row">
        <div>
          <h1>Xin chào, Nguyễn Văn A 👋</h1>
          <p>Chúc bạn một ngày làm việc hiệu quả!</p>
        </div>
        <div className="date-card">▣ &nbsp; Thứ Sáu, 22/08/2025</div>
      </section>

      <section className="stats-grid">
        {stats.map((item) => (
          <article className="stat-card" key={item.label}>
            <div className={`stat-icon ${item.tone}`}>{item.icon}</div>
            <div><span>{item.label}</span><strong>{item.value}</strong><small>{item.note}</small></div>
          </article>
        ))}
      </section>

      <section className="dashboard-grid top-grid">
        <article className="panel progress-panel">
          <h3>Tiến độ công việc</h3>
          <div className="progress-content">
            <div className="donut"><div><strong>36</strong><span>Tổng công việc</span></div></div>
            <div className="legend-list">
              <div><span className="dot completed" />Hoàn thành <b>12</b><em>33.3%</em></div>
              <div><span className="dot working" />Đang thực hiện <b>12</b><em>33.3%</em></div>
              <div><span className="dot delayed" />Chậm tiến độ <b>6</b><em>16.7%</em></div>
              <div><span className="dot waiting" />Chưa bắt đầu <b>6</b><em>16.7%</em></div>
            </div>
          </div>
          <div className="panel-update">Cập nhật: 10:30 22/08/2025 &nbsp; ↻</div>
        </article>

        <article className="panel">
          <div className="panel-title-row"><h3>Công việc sắp đến hạn</h3><span>Xem tất cả</span></div>
          <div className="list">
            {tasks.slice(0, 3).map((task) => (
              <div className="task-item" key={task.id}>
                <div><strong>{task.title}</strong><small>{task.unit}</small></div>
                <div className="list-right">
                  <StatusBadge status={task.status === "DELAYED" ? "OVERDUE" : "IN_PROGRESS"} />
                  <small>▣ {task.dueDate}</small>
                </div>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="dashboard-grid">
        <article className="panel">
          <div className="panel-title-row"><h3>Đăng ký chờ phê duyệt</h3><span>Xem tất cả</span></div>
          <div className="list compact">
            {registrations.map((item) => (
              <div className="registration-item" key={item.id}>
                <div className="doc-icon">▧</div>
                <div><strong>{item.title}</strong><small>Người đăng ký: {item.registrant}　◉ {item.unit}</small></div>
                <div className="list-right"><StatusBadge status="PENDING" /><small>{item.waitingDays} ngày trước</small></div>
              </div>
            ))}
          </div>
        </article>

        <article className="panel">
          <div className="panel-title-row"><h3>Kết quả đánh giá gần nhất</h3><span>Xem tất cả</span></div>
          <div className="list compact">
            {evaluations.map((item) => (
              <div className="registration-item" key={item.id}>
                <div className="doc-icon success">✓</div>
                <div><strong>{item.title}</strong><small>{item.subject}</small></div>
                <div className="list-right"><StatusBadge status="COMPLETED" /><b>{item.score}/100</b></div>
              </div>
            ))}
          </div>
        </article>
      </section>

      <footer className="footer">© 2025 Trường Đại học Sư phạm Hà Nội 2. All rights reserved.<span>Phiên bản 1.0.0</span></footer>
    </AppLayout>
  );
}
