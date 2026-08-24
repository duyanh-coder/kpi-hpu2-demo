import AppLayout from "@/components/layout/AppLayout";

export default function Page() {
  return (
    <AppLayout>
      <section className="page-intro">
        <div>
          <h2>Đăng ký</h2>
          <p>Quản lý các nội dung đăng ký và quy trình phê duyệt.</p>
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
