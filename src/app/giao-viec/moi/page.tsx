"use client";

import { FormEvent, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import AppLayout from "@/components/layout/AppLayout";
import { HPU2_KPIS } from "@/data/organizations/hpu2/kpis";
import { MOCK_UNITS, MOCK_USERS } from "@/data/common/setup";
import { HPU2_ANNUAL_WORK_PLAN_2026_2027 } from "@/data/organizations/hpu2/annual-work-plan";
import BackNavigation from "@/components/navigation/BackNavigation";

const priorityOptions = [
  { value: "HIGH", label: "Cao" },
  { value: "MEDIUM", label: "Trung bình" },
  { value: "LOW", label: "Thấp" },
];

export default function GiaoViecMoiPage() {
  const router = useRouter();
  const params = useSearchParams();
  const planId = params.get("planId");
  const [kpiCode, setKpiCode] = useState("");
  const [unitId, setUnitId] = useState("");
  const [assigneeId, setAssigneeId] = useState("");
  const [priority, setPriority] = useState("MEDIUM");
  const [message, setMessage] = useState("");

  const selectedKpi = useMemo(
    () => HPU2_KPIS.find((item) => item.code === kpiCode),
    [kpiCode]
  );

  const selectedUnit = useMemo(
    () => MOCK_UNITS.find((item) => item.id === unitId),
    [unitId]
  );

  const availableUsers = useMemo(
    () => MOCK_USERS.filter((item) => !unitId || item.unit === selectedUnit?.name),
    [unitId, selectedUnit?.name]
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const title = String(formData.get("title") || "").trim();

    if (!kpiCode || !title || !unitId) {
      setMessage("Vui lòng chọn KPI, nhập nội dung công việc và đơn vị thực hiện.");
      return;
    }

    setMessage(
      `Đã tạo Mock Task liên kết KPI ${kpiCode}. Prototype Demo sẽ bổ sung lưu dữ liệu dùng chung ở bước tiếp theo.`
    );
  };

  return (
    <AppLayout>
      <section className="page-intro theme-giao-viec">
        <div>
          <h2>Giao việc mới</h2>
          <p>Tạo nhiệm vụ từ chỉ tiêu KPI và phân giao cho đơn vị hoặc cá nhân thực hiện.</p>
        </div>

        <BackNavigation fallbackHref="/giao-viec" label="Quay lại giao việc" />
      </section>

      {planId && (() => { const plan = HPU2_ANNUAL_WORK_PLAN_2026_2027.find(x=>x.id===planId); return plan ? <div className="workflow-context"><b>Phân giao từ Kế hoạch công tác năm</b><span>#{plan.no} · {plan.title}</span><small>{plan.kpiCodes.length ? `KPI: ${plan.kpiCodes.join(", ")}` : "Nhiệm vụ chưa có mã KPI trực tiếp"}</small></div> : null; })()}

      <form className="task-form" onSubmit={handleSubmit}>
        <section className="panel form-section">
          <div className="form-section-title">
            <span className="form-step">01</span>
            <div>
              <h3>Chỉ tiêu KPI liên quan</h3>
              <p>Công việc được liên kết với một chỉ tiêu để phục vụ theo dõi và đánh giá.</p>
            </div>
          </div>

          <div className="form-grid">
            <label className="form-field form-field-full">
              <span>Chọn chỉ tiêu KPI <b>*</b></span>
              <select value={kpiCode} onChange={(event) => setKpiCode(event.target.value)}>
                <option value="">-- Chọn chỉ tiêu KPI --</option>
                {HPU2_KPIS.map((kpi) => (
                  <option key={kpi.id} value={kpi.code}>
                    {kpi.code} – {kpi.name}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {selectedKpi && (
            <div className="selected-kpi">
              <div><b>{selectedKpi.code}</b><strong>{selectedKpi.name}</strong></div>
              <span>ĐVT: {selectedKpi.unit || "-"} · Chu kỳ: {selectedKpi.frequency || "-"}</span>
            </div>
          )}
        </section>

        <section className="panel form-section">
          <div className="form-section-title">
            <span className="form-step">02</span>
            <div>
              <h3>Thông tin công việc</h3>
              <p>Xác định rõ nội dung, kết quả đầu ra và thời hạn hoàn thành.</p>
            </div>
          </div>

          <div className="form-grid">
            <label className="form-field form-field-full">
              <span>Nội dung công việc <b>*</b></span>
              <input name="title" placeholder="Nhập nội dung công việc..." />
            </label>

            <label className="form-field form-field-full">
              <span>Mô tả / Kết quả đầu ra</span>
              <textarea name="description" rows={4} placeholder="Mô tả yêu cầu, sản phẩm đầu ra hoặc điều kiện hoàn thành..." />
            </label>

            <label className="form-field">
              <span>Hạn hoàn thành</span>
              <input name="deadline" type="date" defaultValue="2026-12-31" />
            </label>

            <label className="form-field">
              <span>Mức độ ưu tiên</span>
              <select value={priority} onChange={(event) => setPriority(event.target.value)}>
                {priorityOptions.map((item) => (
                  <option key={item.value} value={item.value}>{item.label}</option>
                ))}
              </select>
            </label>
          </div>
        </section>

        <section className="panel form-section">
          <div className="form-section-title">
            <span className="form-step">03</span>
            <div>
              <h3>Phân công thực hiện</h3>
              <p>Chọn đơn vị chủ trì và người phụ trách khi cần thiết.</p>
            </div>
          </div>

          <div className="form-grid">
            <label className="form-field">
              <span>Đơn vị thực hiện <b>*</b></span>
              <select value={unitId} onChange={(event) => {
                setUnitId(event.target.value);
                setAssigneeId("");
              }}>
                <option value="">-- Chọn đơn vị --</option>
                {MOCK_UNITS.filter((unit) => unit.id !== "hpu2").map((unit) => (
                  <option key={unit.id} value={unit.id}>{unit.name}</option>
                ))}
              </select>
            </label>

            <label className="form-field">
              <span>Người phụ trách</span>
              <select value={assigneeId} onChange={(event) => setAssigneeId(event.target.value)} disabled={!unitId}>
                <option value="">-- Chọn người phụ trách --</option>
                {availableUsers.map((user) => (
                  <option key={user.id} value={user.id}>{user.name} – {user.role}</option>
                ))}
              </select>
            </label>

            <label className="form-field">
              <span>Người giao</span>
              <select name="assigner" defaultValue="u02">
                {MOCK_USERS.filter((user) => ["ADMIN", "LEADER", "UNIT_MANAGER"].includes(user.role)).map((user) => (
                  <option key={user.id} value={user.id}>{user.name}</option>
                ))}
              </select>
            </label>

            <label className="form-field">
              <span>Trạng thái ban đầu</span>
              <input value="Chờ xử lý" readOnly />
            </label>
          </div>
        </section>

        {message && <div className="task-form-message">{message}</div>}

        <div className="task-form-actions">
          <button type="button" className="btn btn-secondary" onClick={() => router.push("/giao-viec")}>
            Hủy
          </button>
          <button type="submit" className="btn btn-primary">
            Giao việc
          </button>
        </div>
      </form>
    </AppLayout>
  );
}
