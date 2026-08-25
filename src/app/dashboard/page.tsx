"use client";

import Link from "next/link";
import AppLayout from "@/components/layout/AppLayout";
import StatusBadge from "@/components/ui/StatusBadge";
import { tasks } from "@/data/organizations/hpu2/tasks";
import { registrations } from "@/data/organizations/hpu2/registrations";
import { evaluations } from "@/data/organizations/hpu2/evaluations";
import { KPI_CATEGORIES, HPU2_KPIS } from "@/data/organizations/hpu2/kpis";
import { HPU2_FUNCTION_GROUPS } from "@/data/organizations/hpu2/function-catalog";
import { KPI_LIFECYCLE, EOFFICE_FLOW, INTEGRATION_SOURCES } from "@/data/organizations/hpu2/kpi-workflow";
import { HPU2_ANNUAL_WORK_PLAN_2026_2027 } from "@/data/organizations/hpu2/annual-work-plan";

const stats = [
  { icon: "◎", label: "MỤC TIÊU", value: "18", note: "8 mục tiêu năm 2026–2027", tone: "red", href: "/muc-tieu" },
  { icon: "▣", label: "CÔNG VIỆC", value: String(tasks.length), note: `${tasks.filter(t=>t.status === "IN_PROGRESS").length} đang thực hiện`, tone: "gold", href: "/giao-viec" },
  { icon: "✓", label: "ĐĂNG KÝ", value: String(registrations.length), note: `${registrations.filter(r=>r.status === "PENDING").length} chờ phê duyệt`, tone: "green", href: "/dang-ky" },
  { icon: "☆", label: "ĐÁNH GIÁ", value: String(evaluations.length), note: `${evaluations.filter(e=>e.status === "COMPLETED").length} đã hoàn thành`, tone: "blue", href: "/danh-gia" },
];

const statusCount = {
  completed: tasks.filter(t => t.status === "COMPLETED").length,
  working: tasks.filter(t => t.status === "IN_PROGRESS").length,
  delayed: tasks.filter(t => t.status === "DELAYED").length,
  waiting: tasks.filter(t => t.status === "NOT_STARTED" || t.status === "PENDING").length,
};
const totalTasks = Math.max(tasks.length, 1);
const pct = (n:number) => Math.round(n / totalTasks * 1000) / 10;
const averageKpi = Math.round(HPU2_KPIS.reduce((s,k)=>s+k.progress,0)/Math.max(HPU2_KPIS.length,1));
const onTrack = HPU2_KPIS.filter(k=>k.status === "ON_TRACK" || k.status === "COMPLETED").length;
const atRisk = HPU2_KPIS.filter(k=>k.status === "AT_RISK").length;

export default function DashboardPage() {
  return (
    <AppLayout>
      <section className="welcome-row">
        <div>
          <h1>Xin chào, Nguyễn Văn A 👋</h1>
          <p>Trung tâm điều hành Hệ thống KPI HPU2 · Năm học 2026–2027</p>
        </div>
        <div className="date-card">▣ &nbsp; 25/08/2026</div>
      </section>

      <section className="stats-grid">
        {stats.map((item) => (
          <Link href={item.href} className="stat-card" key={item.label}>
            <div className={`stat-icon ${item.tone}`}>{item.icon}</div>
            <div><span>{item.label}</span><strong>{item.value}</strong><small>{item.note}</small></div>
          </Link>
        ))}
      </section>

      <section className="analysis-info-strip">
        <div><b>{HPU2_FUNCTION_GROUPS.length}</b><span>Nhóm chức năng theo Phân tích</span></div>
        <div><b>{HPU2_FUNCTION_GROUPS.reduce((s,g)=>s+g.items.length,0)}</b><span>Chức năng / thao tác nghiệp vụ</span></div>
        <div><b>{KPI_CATEGORIES.length}</b><span>Lĩnh vực KPI trong Bộ KPI chính</span></div>
        <div><b>{HPU2_ANNUAL_WORK_PLAN_2026_2027.length}</b><span>Nhiệm vụ Kế hoạch năm Demo</span></div>
        <div><b>{INTEGRATION_SOURCES.length}</b><span>Nguồn dữ liệu tích hợp</span></div>
      </section>

      <section className="dashboard-grid top-grid">
        <article className="panel progress-panel">
          <h3>Tiến độ công việc</h3>
          <div className="progress-content">
            <div className="donut"><div><strong>{tasks.length}</strong><span>Tổng công việc</span></div></div>
            <div className="legend-list">
              <div><span className="dot completed" />Hoàn thành <b>{statusCount.completed}</b><em>{pct(statusCount.completed)}%</em></div>
              <div><span className="dot working" />Đang thực hiện <b>{statusCount.working}</b><em>{pct(statusCount.working)}%</em></div>
              <div><span className="dot delayed" />Chậm tiến độ <b>{statusCount.delayed}</b><em>{pct(statusCount.delayed)}%</em></div>
              <div><span className="dot waiting" />Chưa bắt đầu <b>{statusCount.waiting}</b><em>{pct(statusCount.waiting)}%</em></div>
            </div>
          </div>
          <div className="panel-update">Cập nhật Mock Data · 10:30 25/08/2026 &nbsp; ↻</div>
        </article>

        <article className="panel">
          <div className="panel-title-row"><h3>Công việc sắp đến hạn</h3><Link href="/giao-viec">Xem tất cả</Link></div>
          <div className="list">
            {tasks.slice(0, 3).map((task) => (
              <div className="task-item" key={task.id}>
                <div><strong>{task.title}</strong><small>{task.unit}</small></div>
                <div className="list-right"><StatusBadge status={task.status === "DELAYED" ? "OVERDUE" : "IN_PROGRESS"} /><small>▣ {task.dueDate}</small></div>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="dashboard-grid">
        <article className="panel">
          <div className="panel-title-row"><h3>Đăng ký chờ phê duyệt</h3><Link href="/dang-ky">Xem tất cả</Link></div>
          <div className="list compact">
            {registrations.map((item) => (
              <div className="registration-item" key={item.id}>
                <div className="doc-icon">▧</div>
                <div><strong>{item.title}</strong><small>{item.registrant}　◉ {item.unit}</small></div>
                <div className="list-right"><StatusBadge status="PENDING" /><small>{item.waitingDays} ngày trước</small></div>
              </div>
            ))}
          </div>
        </article>

        <article className="panel">
          <div className="panel-title-row"><h3>Kết quả đánh giá gần nhất</h3><Link href="/danh-gia">Xem tất cả</Link></div>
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

      <section className="dashboard-grid">
        <article className="panel kpi-overview-panel">
          <div className="panel-title-row"><h3>Tình hình KPI</h3><Link href="/chi-tieu-kpi">Xem Bộ KPI</Link></div>
          <div className="kpi-overview">
            <div className="kpi-overview-metric"><span>Tiến độ bình quân</span><strong>{averageKpi}%</strong><small>{onTrack} KPI đúng tiến độ / hoàn thành</small></div>
            <div className="kpi-overview-metric warning"><span>Có nguy cơ</span><strong>{atRisk}</strong><small>KPI cần theo dõi / điều chỉnh</small></div>
          </div>
          <div className="kpi-bars">
            {KPI_CATEGORIES.slice(0,7).map(cat=>{
              const rows=HPU2_KPIS.filter(k=>k.categoryCode===cat.code);
              const v=rows.length?Math.round(rows.reduce((s,k)=>s+k.progress,0)/rows.length):0;
              return <div className="kpi-bar-row" key={cat.code}><span>{cat.code}</span><div><i style={{width:`${v}%`}}/></div><b>{v}%</b></div>
            })}
          </div>
        </article>

        <article className="panel">
          <div className="panel-title-row"><h3>Chu trình KPI</h3><span>{KPI_LIFECYCLE.length} bước</span></div>
          <div className="lifecycle-mini-list">
            {KPI_LIFECYCLE.map(stage=><Link href={stage.route} key={stage.code}><b>{stage.no}</b><span>{stage.title}</span><i>→</i></Link>)}
          </div>
        </article>
      </section>

      <section className="analysis-summary-grid">
        {HPU2_FUNCTION_GROUPS.map(g=>{
          const href=g.stt==="2"?"/muc-tieu":`/chuc-nang/${g.stt}/${g.items[0].slug}`;
          return <Link href={href} className="analysis-summary-card" key={g.stt}><b>{g.stt}</b><div><strong>{g.name}</strong><span>{g.items.length} chức năng</span></div></Link>
        })}
      </section>

      <footer className="footer">© 2026 Trường Đại học Sư phạm Hà Nội 2. All rights reserved.<span>Prototype Demo HPU2 KPI</span></footer>
    </AppLayout>
  );
}
