import AppLayout from "@/components/layout/AppLayout";

export default function Page() {
  return (
    <AppLayout>
      <section className="page-intro theme-muc-tieu">
        <div>
          <h2>Mục tiêu</h2>
          <p>Thiết lập và theo dõi các mục tiêu, chỉ tiêu/KPI.</p>
        </div>
        <button className="btn btn-primary">+ Thêm mới</button>
      </section>

      <section className="panel empty-state">
        <div className="empty-icon">◌</div>
        <h3>Khung chức năng đã sẵn sàng</h3>
        <p>Prototype tiếp theo sẽ bổ sung Mock Data và nghiệp vụ chi tiết.</p>
      </section>
    </AppLayout>
  );
}
