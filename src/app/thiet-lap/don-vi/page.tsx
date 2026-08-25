import AppLayout from "@/components/layout/AppLayout";
import SetupTable from "@/components/setup/SetupTable";
import { MOCK_UNITS } from "@/data/common/setup";
import BackNavigation from "@/components/navigation/BackNavigation";

export default function DonViPage() {
  return (
    <AppLayout>
      <section className="page-intro theme-thiet-lap"><div className="page-back-row"><BackNavigation fallbackHref="/dashboard" label="Quay lại" /></div>
        <div><h2>Thiết lập đơn vị</h2><p>Quản lý cơ cấu tổ chức và đơn vị sử dụng chung trong toàn hệ thống.</p></div>
        <button className="btn btn-primary">+ Thêm đơn vị</button>
      </section>
      <section className="panel">
        <SetupTable columns={[
          { key: "code", label: "Mã" }, { key: "name", label: "Tên đơn vị" },
          { key: "type", label: "Loại" }, { key: "parent", label: "Đơn vị cha" },
          { key: "status", label: "Trạng thái" },
        ]} rows={MOCK_UNITS} />
      </section>
    </AppLayout>
  );
}
