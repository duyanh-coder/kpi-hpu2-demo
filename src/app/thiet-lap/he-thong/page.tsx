import AppLayout from "@/components/layout/AppLayout";
import { SYSTEM_SETTINGS } from "@/data/common/setup";
import BackNavigation from "@/components/navigation/BackNavigation";

export default function HeThongPage() {
  return (
    <AppLayout>
      <section className="page-intro theme-thiet-lap"><div className="page-back-row"><BackNavigation fallbackHref="/dashboard" label="Quay lại" /></div>
        <div><h2>Cấu hình hệ thống</h2><p>Các tham số nền tảng cho môi trường trình diễn.</p></div>
        <button className="btn btn-primary">Lưu cấu hình</button>
      </section>
      <section className="panel settings-list">
        {SYSTEM_SETTINGS.map(([label, value]) => (
          <div className="setting-row" key={label}>
            <div><strong>{label}</strong><span>Thiết lập dùng chung</span></div>
            <div className="setting-value">{value}</div>
          </div>
        ))}
      </section>
    </AppLayout>
  );
}
