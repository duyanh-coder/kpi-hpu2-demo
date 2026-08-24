import AppLayout from "@/components/layout/AppLayout";

export default function Page() {
  return (
    <AppLayout>
      <section className="page-intro">
        <div>
          <h2>Giao việc</h2>
          <p>Tạo và phân công công việc theo đơn vị hoặc cá nhân.</p>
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
