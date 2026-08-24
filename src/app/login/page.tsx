import AppLayout from "@/components/layout/AppLayout";
import DemoLogin from "@/components/auth/DemoLogin";

export default function LoginPage() {
  return (
    <AppLayout>
      <section className="page-intro">
        <div><h2>Đăng nhập Demo</h2><p>Chọn một vai trò để trình bày nghiệp vụ theo quyền.</p></div>
      </section>
      <section className="panel">
        <DemoLogin />
      </section>
    </AppLayout>
  );
}
