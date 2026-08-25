"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import StatusBadge from "@/components/ui/StatusBadge";
import { tasks } from "@/data/organizations/hpu2/tasks";
import { HPU2_KPIS } from "@/data/organizations/hpu2/kpis";
import { MOCK_UNITS } from "@/data/common/setup";
import type { TaskStatus } from "@/types/task";

const statusOptions: Array<{ value: "ALL" | TaskStatus; label: string }> = [
  { value: "ALL", label: "Tất cả trạng thái" },
  { value: "DRAFT", label: "Nháp" },
  { value: "PENDING", label: "Chờ xử lý" },
  { value: "IN_PROGRESS", label: "Đang thực hiện" },
  { value: "COMPLETED", label: "Hoàn thành" },
  { value: "OVERDUE", label: "Quá hạn" },
];

const formatDate = (value: string) =>
  new Intl.DateTimeFormat("vi-VN").format(new Date(`${value}T00:00:00`));

export default function GiaoViecPage() {
  const [keyword, setKeyword] = useState("");
  const [unitId, setUnitId] = useState("ALL");
  const [status, setStatus] = useState<"ALL" | TaskStatus>("ALL");
  const [kpiCode, setKpiCode] = useState("ALL");

  const filteredTasks = useMemo(() => {
    const normalized = keyword.trim().toLowerCase();

    return tasks.filter((task) => {
      const matchesKeyword =
        !normalized ||
        [task.code, task.title, task.description, task.kpiCode, task.unitName]
          .join(" ")
          .toLowerCase()
          .includes(normalized);

      return (
        matchesKeyword &&
        (unitId === "ALL" || task.unitId === unitId) &&
        (status === "ALL" || task.status === status) &&
        (kpiCode === "ALL" || task.kpiCode === kpiCode)
      );
    });
  }, [keyword, unitId, status, kpiCode]);

  const summary = {
    total: tasks.length,
    inProgress: tasks.filter((task) => task.status === "IN_PROGRESS").length,
    completed: tasks.filter((task) => task.status === "COMPLETED").length,
    overdue: tasks.filter((task) => task.status === "OVERDUE").length,
  };

  return (
    <AppLayout>
      <section className="page-intro theme-giao-viec">
        <div>
          <h2>Giao việc / Phân giao</h2>
          <p>Phân rã chỉ tiêu KPI thành nhiệm vụ và giao cho đơn vị hoặc cá nhân thực hiện.</p>
        </div>
        <Link href="/giao-viec/moi" className="btn btn-primary">+ Giao việc mới</Link>
      </section>

      <section className="task-summary theme-giao-viec">
        <article><span>Tổng công việc</span><strong>{summary.total}</strong><small>Năm học 2026 – 2027</small></article>
        <article><span>Đang thực hiện</span><strong>{summary.inProgress}</strong><small>Có cập nhật tiến độ</small></article>
        <article><span>Đã hoàn thành</span><strong>{summary.completed}</strong><small>Đủ điều kiện tổng hợp</small></article>
        <article><span>Quá hạn</span><strong>{summary.overdue}</strong><small>Cần xử lý ưu tiên</small></article>
      </section>

      <section className="panel task-browser theme-giao-viec">
        <div className="task-toolbar">
          <input
            className="task-search"
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
            placeholder="Tìm mã công việc, nội dung, KPI hoặc đơn vị..."
          />

          <div className="task-filters">
            <select value={unitId} onChange={(event) => setUnitId(event.target.value)}>
              <option value="ALL">Tất cả đơn vị</option>
              {MOCK_UNITS.filter((unit) => unit.id !== "hpu2").map((unit) => (
                <option value={unit.id} key={unit.id}>{unit.name}</option>
              ))}
            </select>

            <select value={status} onChange={(event) => setStatus(event.target.value as "ALL" | TaskStatus)}>
              {statusOptions.map((item) => <option value={item.value} key={item.value}>{item.label}</option>)}
            </select>

            <select value={kpiCode} onChange={(event) => setKpiCode(event.target.value)}>
              <option value="ALL">Tất cả KPI</option>
              {HPU2_KPIS.map((kpi) => <option value={kpi.code} key={kpi.id}>{kpi.code}</option>)}
            </select>
          </div>
        </div>

        <div className="task-result-bar">
          <span>Hiển thị <b>{filteredTasks.length}</b> / {tasks.length} công việc</span>
          <span>Luồng Demo: <b>KPI → Giao việc → Tiến độ → Đánh giá</b></span>
        </div>

        <div className="task-table-wrap">
          <table className="task-table">
            <thead>
              <tr>
                <th>Mã công việc</th>
                <th>Nội dung công việc</th>
                <th>KPI liên quan</th>
                <th>Đơn vị / Người thực hiện</th>
                <th>Hạn hoàn thành</th>
                <th>Tiến độ</th>
                <th>Trạng thái</th>
              </tr>
            </thead>
            <tbody>
              {filteredTasks.map((task) => {
                const kpi = HPU2_KPIS.find((item) => item.code === task.kpiCode);

                return (
                  <tr key={task.id}>
                    <td><Link href={`/giao-viec/${task.id}`} className="task-code task-detail-link">{task.code}</Link></td>
                    <td className="task-title-cell">
                      <Link href={`/giao-viec/${task.id}`} className="task-title-link">{task.title}</Link>
                      <span>{task.description}</span>
                    </td>
                    <td>
                      <b className="task-kpi">{task.kpiCode}</b>
                      <span className="task-kpi-name">{kpi?.name}</span>
                    </td>
                    <td>
                      <strong className="task-unit">{task.unitName}</strong>
                      {task.assigneeName && <span>{task.assigneeName}</span>}
                    </td>
                    <td>{formatDate(task.deadline)}</td>
                    <td>
                      <div className="task-progress">
                        <div><i style={{ width: `${task.progress}%` }} /></div>
                        <b>{task.progress}%</b>
                      </div>
                    </td>
                    <td><StatusBadge status={task.status} /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {filteredTasks.length === 0 && (
            <div className="task-empty">Không tìm thấy công việc phù hợp với điều kiện lọc.</div>
          )}
        </div>
      </section>
    </AppLayout>
  );
}
