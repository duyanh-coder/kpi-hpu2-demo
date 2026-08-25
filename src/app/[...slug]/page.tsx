"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import AppLayout from "@/components/layout/AppLayout";
import BackNavigation from "@/components/navigation/BackNavigation";
import { HPU2_FUNCTION_GROUPS } from "@/data/organizations/hpu2/function-catalog";

function cleanField(text: string) {
  return text.replace(/^[-•]\s*/, "").trim();
}

function extractFieldNames(description: string) {
  const lines = description.split("\n").map(x => x.trim()).filter(Boolean);
  const fields: string[] = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.startsWith("-") && !/^(?:=|>|<|≤|≥)/.test(line.slice(1).trim())) {
      fields.push(cleanField(line));
    }
  }
  return Array.from(new Set(fields)).slice(0, 12);
}

function extractDataItems(data: string) {
  return data.split("\n")
    .map(x => x.trim())
    .filter(Boolean)
    .filter(x => !/^\d+\./.test(x))
    .map(cleanField)
    .filter(Boolean)
    .slice(0, 30);
}

function titleForAction(action: string) {
  const normalized = action.toLowerCase();
  if (normalized.startsWith("thêm") || normalized.startsWith("lập")) return "Tạo mới";
  if (normalized.startsWith("cập nhật")) return "Cập nhật";
  if (normalized.startsWith("xóa")) return "Xóa";
  if (normalized.includes("phê duyệt") || normalized.startsWith("duyệt")) return "Phê duyệt";
  if (normalized.includes("đồng bộ")) return "Đồng bộ";
  if (normalized.includes("đánh giá") || normalized.includes("tính toán")) return "Thực hiện đánh giá";
  return action;
}

export default function AnalysisFunctionPage() {
  const pathname = usePathname();
  const [, , groupStt, slug] = pathname.split("/");
  const group = HPU2_FUNCTION_GROUPS.find(g => g.stt === groupStt);
  const fn = group?.items.find(i => i.slug === slug);

  const [activeAction, setActiveAction] = useState("");
  const [saved, setSaved] = useState(false);
  const [search, setSearch] = useState("");

  const fields = useMemo(() => extractFieldNames(fn?.description || ""), [fn]);
  const dataItems = useMemo(() => extractDataItems(fn?.data || ""), [fn]);
  const rows = useMemo(() => {
    const source = dataItems.length ? dataItems : ["Chưa có dữ liệu mẫu cụ thể trong phân tích"];
    return source
      .filter(x => !search || x.toLowerCase().includes(search.toLowerCase()))
      .slice(0, 15)
      .map((value, index) => ({ id: index + 1, value }));
  }, [dataItems, search]);

  if (!group || !fn) {
    return <AppLayout><div className="panel"><h2>Không tìm thấy chức năng</h2><Link href="/dashboard">Về Tổng quan</Link></div></AppLayout>;
  }

  const executeAction = (action: string) => {
    setActiveAction(action);
    setSaved(false);
  };

  const saveAction = () => {
    setSaved(true);
  };

  return (
    <AppLayout>
      <section className="page-intro function-page-intro">
        <div className="page-back-row"><BackNavigation fallbackHref={group.items.length > 1 ? `/chuc-nang/${group.stt}` : "/dashboard"} /></div>
        <div>
          <span className="eyebrow">{group.stt}. {group.name}</span>
          <h2>{fn.name}</h2>
          <p>{fn.description.split("\n")[0] || "Thực hiện chức năng theo phân tích nghiệp vụ HPU2."}</p>
        </div>
      </section>

      <section className="function-toolbar panel">
        <div className="function-toolbar-main">
          <div className="function-toolbar-title">
            <strong>Thao tác</strong>
            <span>Thực hiện trực tiếp trên dữ liệu của chức năng</span>
          </div>
          <div className="function-toolbar-actions">
            {fn.actionLines.map((action) => (
              <button
                key={action}
                type="button"
                className={activeAction === action ? "btn btn-primary" : "btn btn-outline"}
                onClick={() => executeAction(action)}
              >
                {titleForAction(action)}
              </button>
            ))}
          </div>
        </div>
      </section>

      {activeAction && (
        <section className="function-editor panel">
          <div className="function-editor-header">
            <div>
              <span className="eyebrow">THAO TÁC ĐANG CHỌN</span>
              <h3>{activeAction}</h3>
            </div>
            <button type="button" className="btn btn-outline" onClick={() => setActiveAction("")}>Đóng</button>
          </div>

          <div className="function-editor-body">
            {fields.length > 0 ? (
              <div className="function-form-grid">
                {fields.map(field => (
                  <label key={field} className="function-form-field">
                    <span>{field}</span>
                    {field.toLowerCase().includes("mã") ? (
                      <input placeholder={`Nhập ${field.toLowerCase()}`} />
                    ) : field.toLowerCase().includes("nội dung") || field.toLowerCase().includes("tên") ? (
                      <input placeholder={`Nhập ${field.toLowerCase()}`} />
                    ) : (
                      <input placeholder={`Nhập ${field.toLowerCase()}`} />
                    )}
                  </label>
                ))}
              </div>
            ) : (
              <div className="function-action-message">
                <strong>Sẵn sàng thực hiện</strong>
                <p>{activeAction} theo quy trình được mô tả trong hồ sơ phân tích.</p>
              </div>
            )}
          </div>

          <div className="function-editor-footer">
            {saved && <span className="function-save-success">✓ Đã ghi nhận thao tác ở chế độ Mock Data.</span>}
            <button type="button" className="btn btn-primary" onClick={saveAction}>
              {activeAction.toLowerCase().includes("xóa") ? "Xác nhận xóa" : "Lưu / Thực hiện"}
            </button>
          </div>
        </section>
      )}

      <section className="panel function-data-panel">
        <div className="function-data-header">
          <div>
            <span className="eyebrow">DỮ LIỆU THỰC HIỆN</span>
            <h3>{fn.name}</h3>
          </div>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tìm trong dữ liệu..."
            aria-label="Tìm trong dữ liệu"
          />
        </div>

        {dataItems.length > 0 ? (
          <div className="function-data-table-wrap">
            <table className="function-data-table">
              <thead><tr><th>#</th><th>Giá trị dữ liệu</th><th>Thao tác</th></tr></thead>
              <tbody>
                {rows.map(row => (
                  <tr key={row.id}>
                    <td>{row.id}</td>
                    <td>{row.value}</td>
                    <td><button type="button" className="btn btn-sm btn-outline" onClick={() => setActiveAction(fn.actionLines.find(a => a.toLowerCase().includes("cập nhật")) || fn.actionLines[0])}>Chọn để xử lý</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="function-data-empty">
            <strong>Chức năng này chưa có dữ liệu mẫu chi tiết trong cột Dữ liệu.</strong>
            <p>Dữ liệu cụ thể sẽ được lấy từ mock data HPU2 tương ứng khi triển khai chức năng.</p>
          </div>
        )}
      </section>
    </AppLayout>
  );
}
