import AppLayout from "@/components/layout/AppLayout";
import SetupTable from "@/components/setup/SetupTable";
import { MOCK_ROLES } from "@/data/common/setup";
import BackNavigation from "@/components/navigation/BackNavigation";

export default function VaiTroPage() {
  return (
    <AppLayout>
      <section className="page-intro theme-thiet-lap"><div className="page-back-row"><BackNavigation fallbackHref="/dashboard" label="Quay lại" /></div>
        <div><h2>Vai trò & phân quyền</h2><p>Thiết lập nhóm quyền dùng chung cho Demo và các đơn vị triển khai sau này.</p></div>
        <button className="btn btn-primary">+ Thêm vai trò</button>
      </section>
      <section className="panel">
        <SetupTable columns={[
          { key: "code", label: "Mã vai trò" }, { key: "name", label: "Tên vai trò" },
          { key: "description", label: "Phạm vi nghiệp vụ" }, { key: "users", label: "Người dùng Demo" },
        ]} rows={MOCK_ROLES} />
      </section>
    </AppLayout>
  );
}
