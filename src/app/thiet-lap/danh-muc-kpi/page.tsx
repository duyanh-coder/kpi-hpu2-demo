import AppLayout from "@/components/layout/AppLayout";
import SetupTable from "@/components/setup/SetupTable";
import { KPI_CATEGORIES } from "@/data/organizations/hpu2/kpis";
import BackNavigation from "@/components/navigation/BackNavigation";

export default function DanhMucKpiPage() {
  const rows = KPI_CATEGORIES.map((item) => ({
    id: item.id, code: item.code, name: item.name, description: item.description || "Danh mục KPI",
  }));

  return (
    <AppLayout>
      <section className="page-intro theme-thiet-lap"><div className="page-back-row"><BackNavigation fallbackHref="/dashboard" label="Quay lại" /></div>
        <div><h2>Danh mục KPI</h2><p>Quản lý nhóm lĩnh vực và danh mục phục vụ bộ chỉ tiêu KPI.</p></div>
        <button className="btn btn-primary">+ Thêm danh mục</button>
      </section>
      <section className="panel">
        <SetupTable columns={[
          { key: "code", label: "Mã" }, { key: "name", label: "Tên danh mục" },
          { key: "description", label: "Mô tả" },
        ]} rows={rows} />
      </section>
    </AppLayout>
  );
}
