import AppLayout from "@/components/layout/AppLayout";
import SetupTable from "@/components/setup/SetupTable";
import { MOCK_USERS } from "@/data/common/setup";
import BackNavigation from "@/components/navigation/BackNavigation";

export default function NguoiDungPage() {
  return (
    <AppLayout>
      <section className="page-intro theme-thiet-lap"><div className="page-back-row"><BackNavigation fallbackHref="/dashboard" label="Quay lại" /></div>
        <div><h2>Thiết lập người dùng</h2><p>Mock Data người dùng phục vụ trình diễn phân quyền và luồng nghiệp vụ.</p></div>
        <button className="btn btn-primary">+ Thêm người dùng</button>
      </section>
      <section className="panel">
        <SetupTable columns={[
          { key: "code", label: "Tài khoản" }, { key: "name", label: "Họ và tên" },
          { key: "unit", label: "Đơn vị" }, { key: "role", label: "Vai trò" },
          { key: "status", label: "Trạng thái" },
        ]} rows={MOCK_USERS} />
      </section>
    </AppLayout>
  );
}
