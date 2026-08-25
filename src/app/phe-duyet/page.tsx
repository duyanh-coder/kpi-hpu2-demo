"use client";
import { useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { APPROVAL_QUEUE, type ApprovalType } from "@/data/organizations/hpu2/kpi-workflow";

export default function ApprovalPage() {
  const [rows, setRows] = useState(APPROVAL_QUEUE);
  const [message, setMessage] = useState("");
  const act = (id: string, status: "APPROVED" | "REJECTED" | "REVISION") => {
    setRows(prev => prev.map(x => x.id === id ? {...x, status} : x));
    setMessage(`Đã cập nhật trạng thái hồ sơ ${id}.`);
  };
  const label = (type: ApprovalType) => type === "KPI" ? "Bộ KPI" : type === "PLAN" ? "Kế hoạch" : "Đăng ký";
  return <AppLayout>
    <section className="page-intro">
      <div><span className="eyebrow">WORKFLOW</span><h2>Phê duyệt</h2><p>Điểm kiểm soát giữa xây dựng KPI, kế hoạch năm, đăng ký nhiệm vụ và kết quả thực hiện.</p></div>
    </section>
    <section className="approval-summary">
      <article><span>Chờ xử lý</span><strong>{rows.filter(x=>x.status==="PENDING").length}</strong></article>
      <article><span>Đã duyệt</span><strong>{rows.filter(x=>x.status==="APPROVED").length}</strong></article>
      <article><span>Yêu cầu điều chỉnh</span><strong>{rows.filter(x=>x.status==="REVISION").length}</strong></article>
    </section>
    <section className="panel approval-panel">
      {message && <div className="task-form-message">{message}</div>}
      <div className="approval-list">
        {rows.map(row => <div className="approval-row" key={row.id}>
          <div className="approval-type">{label(row.type)}</div>
          <div className="approval-content"><b>{row.code}</b><strong>{row.title}</strong><span>{row.owner} · Nộp {row.submittedAt}</span>{row.note && <small>{row.note}</small>}</div>
          <div className={`workflow-status status-${row.status.toLowerCase()}`}>{row.status === "PENDING" ? "Chờ duyệt" : row.status === "APPROVED" ? "Đã duyệt" : row.status === "REVISION" ? "Yêu cầu bổ sung" : "Không duyệt"}</div>
          <div className="approval-actions">
            <button className="btn btn-sm btn-primary" onClick={()=>act(row.id,"APPROVED")}>Duyệt</button>
            <button className="btn btn-sm btn-outline" onClick={()=>act(row.id,"REVISION")}>Bổ sung</button>
            <button className="btn btn-sm btn-danger" onClick={()=>act(row.id,"REJECTED")}>Không duyệt</button>
          </div>
        </div>)}
      </div>
    </section>
  </AppLayout>
}
