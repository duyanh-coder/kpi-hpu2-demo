"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import StatusBadge from "@/components/ui/StatusBadge";
import { tasks } from "@/data/organizations/hpu2/tasks";
import { HPU2_KPIS } from "@/data/organizations/hpu2/kpis";
import BackNavigation from "@/components/navigation/BackNavigation";

type Evidence = {
  id: string;
  name: string;
  type: string;
  date: string;
};

export default function TaskDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const task = useMemo(() => tasks.find((item) => item.id === params.id), [params.id]);

  const [progress, setProgress] = useState(task?.progress ?? 0);
  const [note, setNote] = useState("");
  const [message, setMessage] = useState("");
  const [evidences, setEvidences] = useState<Evidence[]>([
    { id: "ev-01", name: "Kế hoạch triển khai chi tiết.pdf", type: "PDF", date: "05/09/2026" },
    { id: "ev-02", name: "Báo cáo tiến độ đợt 1.docx", type: "DOCX", date: "18/09/2026" },
  ]);

  if (!task) {
    return (
      <AppLayout>
        <section className="panel task-not-found">
          <h2>Không tìm thấy công việc</h2>
          <BackNavigation fallbackHref="/giao-viec" label="Quay lại danh sách" />
        </section>
      </AppLayout>
    );
  }

  const kpi = HPU2_KPIS.find((item) => item.code === task.kpiCode);

  const handleProgress = () => {
    setMessage(`Đã cập nhật Mock Data: tiến độ ${progress}%${note ? ` – ${note}` : ""}`);
  };

  const addEvidence = () => {
    const next = evidences.length + 1;
    setEvidences((current) => [
      ...current,
      {
        id: `ev-${Date.now()}`,
        name: `Minh chứng cập nhật ${next}.pdf`,
        type: "PDF",
        date: new Intl.DateTimeFormat("vi-VN").format(new Date()),
      },
    ]);
    setMessage("Đã thêm một minh chứng mẫu vào công việc.");
  };

  return (
    <AppLayout>
      <section className="page-intro theme-giao-viec">
        <div>
          <div className="task-breadcrumb">Giao việc / Phân giao <span>/</span> {task.code}</div>
          <h2>{task.title}</h2>
          <p>Mã công việc: <b>{task.code}</b> · KPI liên quan: <b>{task.kpiCode}</b></p>
        </div>

        <div className="task-detail-actions">
          <BackNavigation fallbackHref="/giao-viec" label="Quay lại giao việc" />
          <button className="btn btn-primary" onClick={() => setProgress(100)}>Hoàn thành công việc</button>
        </div>
      </section>

      <section className="task-detail-grid">
        <div className="task-detail-main">
          <section className="panel detail-section">
            <div className="detail-section-heading">
              <h3>Thông tin công việc</h3>
              <StatusBadge status={task.status} />
            </div>

            <div className="detail-info-grid">
              <div><span>KPI liên quan</span><b>{task.kpiCode} – {kpi?.name || "Chỉ tiêu KPI"}</b></div>
              <div><span>Năm học</span><b>{task.schoolYear}</b></div>
              <div><span>Đơn vị thực hiện</span><b>{task.unitName}</b></div>
              <div><span>Người phụ trách</span><b>{task.assigneeName || "Chưa phân công cá nhân"}</b></div>
              <div><span>Người giao</span><b>{task.assignerName}</b></div>
              <div><span>Hạn hoàn thành</span><b>{new Intl.DateTimeFormat("vi-VN").format(new Date(`${task.deadline}T00:00:00`))}</b></div>
            </div>

            <div className="detail-description">
              <span>Mô tả / Kết quả đầu ra</span>
              <p>{task.description}</p>
            </div>
          </section>

          <section className="panel detail-section">
            <div className="detail-section-heading">
              <div>
                <h3>Cập nhật tiến độ</h3>
                <p>Người thực hiện cập nhật tỷ lệ hoàn thành và nội dung đã thực hiện.</p>
              </div>
              <b className="detail-progress-number">{progress}%</b>
            </div>

            <div className="detail-progress-track">
              <i style={{ width: `${progress}%` }} />
            </div>

            <div className="progress-input-row">
              <input
                type="range"
                min="0"
                max="100"
                step="5"
                value={progress}
                onChange={(event) => setProgress(Number(event.target.value))}
              />
              <input
                className="progress-number-input"
                type="number"
                min="0"
                max="100"
                value={progress}
                onChange={(event) => setProgress(Math.max(0, Math.min(100, Number(event.target.value))))}
              />
              <span>%</span>
            </div>

            <textarea
              className="detail-note"
              rows={4}
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder="Nhập nội dung đã thực hiện, khó khăn hoặc đề xuất..."
            />

            <div className="detail-footer-actions">
              <button className="btn btn-primary" onClick={handleProgress}>Lưu cập nhật tiến độ</button>
            </div>
          </section>

          <section className="panel detail-section">
            <div className="detail-section-heading">
              <div>
                <h3>Minh chứng</h3>
                <p>Tài liệu, báo cáo hoặc sản phẩm đầu ra phục vụ việc xác nhận kết quả.</p>
              </div>
              <button className="btn btn-secondary" onClick={addEvidence}>+ Thêm minh chứng</button>
            </div>

            <div className="evidence-list">
              {evidences.map((evidence, index) => (
                <div className="evidence-item" key={evidence.id}>
                  <div className="evidence-index">{String(index + 1).padStart(2, "0")}</div>
                  <div className="evidence-name">
                    <b>{evidence.name}</b>
                    <span>{evidence.type} · Cập nhật {evidence.date}</span>
                  </div>
                  <button type="button" className="evidence-view">Xem</button>
                </div>
              ))}
            </div>
          </section>

          {message && <div className="task-detail-message">{message}</div>}
        </div>

        <aside className="task-detail-side">
          <section className="panel detail-status-card">
            <span>TIẾN ĐỘ HIỆN TẠI</span>
            <strong>{progress}%</strong>
            <div className="detail-progress-track"><i style={{ width: `${progress}%` }} /></div>
            <small>{progress >= 100 ? "Đủ điều kiện hoàn thành" : "Đang thực hiện nhiệm vụ"}</small>
          </section>

          <section className="panel task-timeline">
            <h3>Luồng thực hiện</h3>
            <div className="timeline-item done"><i />Giao việc</div>
            <div className="timeline-item done"><i />Đơn vị tiếp nhận</div>
            <div className="timeline-item current"><i />Cập nhật tiến độ</div>
            <div className={`timeline-item ${progress >= 100 ? "current" : ""}`}><i />Xác nhận hoàn thành</div>
            <div className="timeline-item"><i />Đánh giá</div>
          </section>
        </aside>
      </section>
    </AppLayout>
  );
}
