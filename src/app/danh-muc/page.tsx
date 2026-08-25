import AppLayout from "@/components/layout/AppLayout";

export default function Page() {
  return (
    <AppLayout>
      <section className="page-intro theme-thiet-lap">
        <div>
          <h2>Danh mục dùng chung</h2>
          <p>Các danh mục nền tảng có thể tái sử dụng cho nhiều đơn vị.</p>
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
