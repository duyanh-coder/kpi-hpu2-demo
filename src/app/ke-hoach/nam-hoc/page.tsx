"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { HPU2_ANNUAL_WORK_PLAN_2026_2027 } from "@/data/organizations/hpu2/annual-work-plan";

export default function AnnualWorkPlanPage() {
  const [keyword, setKeyword] = useState("");
  const [field, setField] = useState("ALL");
  const [deadline, setDeadline] = useState("ALL");

  const fields = Array.from(new Set(HPU2_ANNUAL_WORK_PLAN_2026_2027.map((item) => item.field)));
  const deadlines = Array.from(new Set(HPU2_ANNUAL_WORK_PLAN_2026_2027.map((item) => item.deadline)));

  const filtered = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    return HPU2_ANNUAL_WORK_PLAN_2026_2027.filter((item) => {
      const searchable = [
        item.no, item.field, item.title, item.leadUnit,
        item.coordinatingUnits, item.kpiCodes.join(" "), item.result, item.deadline,
      ].join(" ").toLowerCase();
      return (!q || searchable.includes(q))
        && (field === "ALL" || item.field === field)
        && (deadline === "ALL" || item.deadline === deadline);
    });
  }, [keyword, field, deadline]);

  const withKpi = HPU2_ANNUAL_WORK_PLAN_2026_2027.filter((item) => item.kpiCodes.length > 0).length;

  return (
    <AppLayout>
      <section className="page-intro annual-plan-intro">
        <div>
          <span className="eyebrow">NĂM HỌC 2026 – 2027</span>
          <h2>Kế hoạch công tác năm</h2>
          <p>Danh mục nhiệm vụ được kế thừa từ PHẦN B. KẾ HOẠCH CÔNG TÁC NĂM HỌC 2026 – 2027, dùng làm nguồn để phân giao, theo dõi và liên kết đánh giá KPI.</p>
        </div>
        <Link href="/giao-viec/moi" className="btn btn-primary">+ Phân giao nhiệm vụ</Link>
      </section>

      <section className="annual-plan-flow" aria-label="Quy trình thực hiện">
        <div className="flow-step active"><b>01</b><span>Kế hoạch công tác năm</span></div>
        <div className="flow-arrow">→</div>
        <div className="flow-step"><b>02</b><span>Giao việc / Phân giao</span></div>
        <div className="flow-arrow">→</div>
        <div className="flow-step"><b>03</b><span>Điều hành công việc</span></div>
        <div className="flow-arrow">→</div>
        <div className="flow-step"><b>04</b><span>Trả kết quả thực hiện</span></div>
        <div className="flow-arrow">→</div>
        <div className="flow-step"><b>05</b><span>Đánh giá KPI</span></div>
      </section>

      <section className="annual-plan-summary">
        <article><span>Nhiệm vụ đang hiển thị</span><strong>{HPU2_ANNUAL_WORK_PLAN_2026_2027.length}</strong><small>Mock dữ liệu theo văn bản ban hành</small></article>
        <article><span>Nhiệm vụ có liên kết KPI</span><strong>{withKpi}</strong><small>Liên kết một hoặc nhiều mã KPI</small></article>
        <article><span>Lĩnh vực công tác</span><strong>{fields.length}</strong><small>Phân nhóm theo kế hoạch năm</small></article>
        <article><span>Tháng triển khai</span><strong>8/2026</strong><small>Dữ liệu mẫu khởi đầu từ tháng 8</small></article>
      </section>

      <section className="panel annual-plan-panel">
        <div className="annual-plan-toolbar">
          <input
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
            placeholder="Tìm nhiệm vụ, đơn vị, mã KPI hoặc sản phẩm/kết quả..."
          />
          <select value={field} onChange={(event) => setField(event.target.value)}>
            <option value="ALL">Tất cả lĩnh vực</option>
            {fields.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
          <select value={deadline} onChange={(event) => setDeadline(event.target.value)}>
            <option value="ALL">Tất cả thời gian</option>
            {deadlines.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </div>

        <div className="annual-plan-result">
          <span>Hiển thị <b>{filtered.length}</b> / {HPU2_ANNUAL_WORK_PLAN_2026_2027.length} nhiệm vụ</span>
          <span>Luồng: <b>Kế hoạch → Phân giao → Thực hiện → Kết quả → Đánh giá</b></span>
        </div>

        <div className="annual-plan-table-wrap">
          <table className="annual-plan-table">
            <thead>
              <tr>
                <th>STT</th>
                <th>Lĩnh vực công tác</th>
                <th>Tên nhiệm vụ</th>
                <th>Đơn vị chủ trì</th>
                <th>Đơn vị phối hợp</th>
                <th>Mã KPI liên quan</th>
                <th>Sản phẩm / Kết quả</th>
                <th>Thời gian hoàn thành</th>
                <th>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.id}>
                  <td className="center">{item.no}</td>
                  <td>{item.field}</td>
                  <td className="plan-title">{item.title}</td>
                  <td>{item.leadUnit}</td>
                  <td>{item.coordinatingUnits}</td>
                  <td>
                    {item.kpiCodes.length
                      ? <div className="kpi-code-list">{item.kpiCodes.map((code) => <span key={code}>{code}</span>)}</div>
                      : <span className="muted">—</span>}
                  </td>
                  <td>{item.result}</td>
                  <td className="deadline-cell">{item.deadline}</td>
                  <td>
                    <Link
                      className="btn btn-sm btn-outline"
                      href={`/giao-viec/moi?planId=${item.id}`}
                    >
                      Giao việc
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </AppLayout>
  );
}
