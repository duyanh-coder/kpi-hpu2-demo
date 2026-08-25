export type AnalysisFunction = { id:string; stt:string; name:string; description:string; data:string; actionLines:string[]; route:string; slug:string; }
export type AnalysisGroup = { stt:string; name:string; items:AnalysisFunction[]; }

export const HPU2_FUNCTION_GROUPS: AnalysisGroup[] = [
  {
    "stt": "1",
    "name": "Quản trị Danh mục",
    "items": [
      {
        "stt": "1.1000000000000001",
        "name": "Danh mục đơn vị tính",
        "description": "Thêm đơn vị tính\n- Mã đơn vị \n- Tên đơn vị\nCập nhật đơn vị tính\n- Mã đơn vị \n- Tên đơn vị\nXóa đơn vị (Chỉ xóa khi chưa được sử dụng)",
        "data": "1. Nhóm đơn vị đo lường tỷ lệ (%)\n-%\n-% đúng hạn\n-% hài lòng\n-%/năm\n-% tiêu chí\n2. Nhóm đơn vị định lượng\n-Cuộc\n-Kênh\n-Chương trình\n-Công cụ/phần mềm\n-Thỏa thuận\n-Hoạt động\n-Người\n-Lượt người\n-Bài\n-Bài/GV/năm\n-Nhóm\n-Dự án\n-Doanh nghiệp\n-Dashboard\n-Đơn vị\n-Lượt SV\n-Học phần\n-Bài giảng\n-Trường\n-Đối tác\n3. Nhóm đơn vị về trạng thái, mô hình và sản phẩm phức hợp\n-Trạng thái\n-Trạng thái/Mốc sản phẩm\n-Sáng kiến/Giải pháp\n-Bằng/giải pháp/phần mềm/quy trình…\n-Sản phẩm/mô hình\n-Sản phẩm/giải pháp\n-Mô hình\n-Học liệu/sản phẩm\n-Đề án\n-CT/hợp đồng/nhiệm vụ\n-Mô hình/sáng kiến\n-Tập thể/cá nhân",
        "slug": "danh-muc-don-vi-tinh",
        "id": "f1-danh-muc-don-vi-tinh",
        "route": "/chuc-nang/1/danh-muc-don-vi-tinh",
        "actionLines": [
          "Thêm đơn vị tính",
          "Cập nhật đơn vị tính",
          "Xóa đơn vị (Chỉ xóa khi chưa được sử dụng)"
        ]
      },
      {
        "stt": "1.2000000000000002",
        "name": "Danh mục chu kỳ",
        "description": "Thêm chu kỳ\n- Mã chu kỳ\n- Tên chu kỳ\nCập nhật đơn vị tính\n- Mã chu kỳ\n- Tên chu kỳ\nXóa chu kỳ (Chỉ xóa khi chưa được sử dụng)",
        "data": "Danh mục chu kỳ\n- Năm học\n- Học kỳ\n- Tháng\n- Quý\n- Tuần",
        "slug": "danh-muc-chu-ky",
        "id": "f1-danh-muc-chu-ky",
        "route": "/chuc-nang/1/danh-muc-chu-ky",
        "actionLines": [
          "Thêm chu kỳ",
          "Cập nhật đơn vị tính",
          "Xóa chu kỳ (Chỉ xóa khi chưa được sử dụng)"
        ]
      },
      {
        "stt": "1.3000000000000003",
        "name": "Danh mục Điều kiện đánh giá",
        "description": "Thêm Điều kiện đánh giá\n- Mã Điều kiện đánh giá\n- Tên Điều kiện đánh giá\nCập nhật đơn vị tính\n- Mã Điều kiện đánh giá\n- Tên Điều kiện đánh giá\nXóa Điều kiện đánh giá (Chỉ xóa khi chưa được sử dụng)",
        "data": "Danh mục Điều kiện đánh giá\n- = ;  > ;  < ;  ≤;  ≥",
        "slug": "danh-muc-dieu-kien-danh-gia",
        "id": "f1-danh-muc-dieu-kien-danh-gia",
        "route": "/chuc-nang/1/danh-muc-dieu-kien-danh-gia",
        "actionLines": [
          "Thêm Điều kiện đánh giá",
          "Cập nhật đơn vị tính",
          "Xóa Điều kiện đánh giá (Chỉ xóa khi chưa được sử dụng)"
        ]
      },
      {
        "stt": "1.3000000000000003",
        "name": "Danh mục Lĩnh vực KPI",
        "description": "Thêm lĩnh vực\n- Mã Lĩnh vực KPI\n- Tên lĩnh vực KPI\nCập nhật lĩnh vực\n- Mã Lĩnh vực KPI\n- Tên lĩnh vực KPI\nXóa lĩnh vực (Chỉ xóa khi chưa được sử dụng)",
        "data": "Danh mục lĩnh vực KPI (13):\n- Quản trị\n- Cải cách hành chính\n- Tuyển sinh\n- Đào tạo\n- Khảo thí và đảm bảo chất lượng giáo dục\n- Quốc tế hóa giáo dục đại học\n- Nghiên cứu khoa học, đổi mới sáng tạo và chuyển giao công nghệ\n- Đổi mới sáng tạo, khởi nghiệp và hệ sinh thái EdTech\n- Chuyển đổi số và dữ liệu\n- Bình dân học vụ số và học liệu số\n- Chất lượng giảng viên và nguồn nhân lực\n- Hợp tác với doanh nghiệp, Sở GD&ĐT, cơ sở giáo dục, đào tạo\n- Thi đua, khen thưởng và nhân rộng mô hình",
        "slug": "danh-muc-linh-vuc-kpi",
        "id": "f1-danh-muc-linh-vuc-kpi",
        "route": "/chuc-nang/1/danh-muc-linh-vuc-kpi",
        "actionLines": [
          "Thêm lĩnh vực",
          "Cập nhật lĩnh vực",
          "Xóa lĩnh vực (Chỉ xóa khi chưa được sử dụng)"
        ]
      },
      {
        "stt": "1.4000000000000004",
        "name": "Danh mục Lĩnh vực Công tác",
        "description": "Thêm lĩnh vực công tác\n- Mã Lĩnh vực Công tác\n- Tên lĩnh vực Công tác\nCập nhật lĩnh vực công tác\n- Mã Lĩnh vực Công tác\n- Tên lĩnh vực Công tác\nXóa lĩnh vực (Chỉ xóa khi chưa được sử dụng)",
        "data": "Danh mục có 13 lĩnh vực:\n- Đào tạo, bồi dưỡng\n- KHCN&HTQT (Khoa học Công nghệ và Hợp tác quốc tế)\n- Quản trị, Tổ chức, thi đua\n- Cải cách hành chính\n- Tài chính\n- CSVC, đầu tư (Cơ sở vật chất)\n- HSSV (Học sinh sinh viên)\n- Chuyển đổi số\n- Sản xuất học liệu số\n- Truyền thông\n- Khảo thí và ĐBCLGD (Đảm bảo chất lượng giáo dục)\n- Công đoàn\n- Đoàn Thanh niên, Hội Sinh viên\n- Kiểm tra, giám sát\n- Công tác khác",
        "slug": "danh-muc-linh-vuc-cong-tac",
        "id": "f1-danh-muc-linh-vuc-cong-tac",
        "route": "/chuc-nang/1/danh-muc-linh-vuc-cong-tac",
        "actionLines": [
          "Thêm lĩnh vực công tác",
          "Cập nhật lĩnh vực công tác",
          "Xóa lĩnh vực (Chỉ xóa khi chưa được sử dụng)"
        ]
      },
      {
        "stt": "1.5000000000000004",
        "name": "Danh mục KPI",
        "description": "Thêm KPI\n- Lĩnh vực KPI\n- Mã KPI (Mã chỉ số)\n- Nội dung chỉ tiêu\n- Đơn vị tính \n- Chu kỳ đánh giá\n- Chỉ tiêu\nCập nhật KPI\n- Lĩnh vực KPI\n- Mã chỉ số\n- Nội dung chỉ tiêu\n- Đơn vị tính\n- Chu kỳ đánh giá\n- Chỉ tiêu\nXóaKPI (Chỉ xóa khi chưa được sử dụng)",
        "data": "",
        "slug": "danh-muc-kpi",
        "id": "f1-danh-muc-kpi",
        "route": "/chuc-nang/1/danh-muc-kpi",
        "actionLines": [
          "Thêm KPI",
          "Cập nhật KPI",
          "XóaKPI (Chỉ xóa khi chưa được sử dụng)"
        ]
      },
      {
        "stt": "1.6000000000000005",
        "name": "Danh mục Đơn vị",
        "description": "Thêm Đơn vị\n- Mã đơn vị\n- Tên đơn vị\nCập nhật Đơn vị\n- Mã đơn vị\n- Tên đơn vị\nXóa Đơn vị (Chỉ xóa khi chưa được sử dụng)",
        "data": "1. Các Phòng chức năng\n- Phòng Đào tạo\n- Phòng Khoa học Công nghệ và Hợp tác Quốc tế (P. KHCN và HTQT)\n- Phòng Tổ chức Cán bộ (P. TCCB)\n- Phòng Hành chính\n- Phòng Kế hoạch Tài chính (P. KHTC)\n- Phòng Quản lý Cơ sở vật chất (P. QLCSVC)\n- Phòng Công tác chính trị - Học sinh sinh viên (P. CTCT-HSSV)\n2. Các Khoa đào tạo\n- Khoa Toán\n- Khoa Ngữ văn\n- Khoa Lịch sử\n- Khoa Sinh học\n- Khoa Vật lý\n- Khoa Hóa học\n- Khoa Giáo dục Chính trị (K. GDCT)\n- Khoa Tiếng Anh\n- Khoa Tiếng Trung Quốc (K. TTQ)\n- Khoa Giáo dục Tiểu học (K. GDTH)\n- Khoa Giáo dục Mầm non (K. GDMN)\n- Khoa Khoa học Thể dục thể thao (K. KHTDTT)\n- Khoa Tâm lý - Giáo dục (K. TL-GD)\n3. Các Viện và Trung tâm\n- Viện Nghiên cứu Sư phạm (V. NCSP)\n- Viện Nghiên cứu Khoa học và Ứng dụng (V. NCKH&UD)\n- Viện Công nghệ thông tin (V. CNTT)\n- Trung tâm Khảo thí và Đảm bảo chất lượng giáo dục (TT. Khảo thí và ĐBCLGD)\n- Trung tâm Học liệu và Truyền thông (TT. HL&TT)\n- Trung tâm Giáo dục Quốc phòng và An ninh (TT. GDQP&AN)\n- Trung tâm Tin học (TT. Tin học)\n4. Các đơn vị và tổ chức khác\n- Trường Trung học cơ sở và Trung học phổ thông Sư phạm (T. THCS và THPTSP)\n- Đảng ủy Trường\n- Ban Giám hiệu\n- Công đoàn Trường\n- Đoàn Thanh niên (ĐTN)\n- Hội Sinh viên (HSV)",
        "slug": "danh-muc-don-vi",
        "id": "f1-danh-muc-don-vi",
        "route": "/chuc-nang/1/danh-muc-don-vi",
        "actionLines": [
          "Thêm Đơn vị",
          "Cập nhật Đơn vị",
          "Xóa Đơn vị (Chỉ xóa khi chưa được sử dụng)"
        ]
      }
    ]
  },
  {
    "stt": "2",
    "name": "Kế hoạch năm",
    "items": [
      {
        "stt": "2",
        "name": "Kế hoạch năm",
        "description": "Lập kế hoạch năm\n- Tháng\n- Lĩnh vực công tác\n- Tên nhiệm vụ\n- Đơn vị chủ trì\n- Đơn vị phối hợp\n- Mã KPI\n- Sản phẩm/Kết quả\n- Thời gian hoàn thành\nCập nhật kế hoạch năm\n- Tháng\n- Lĩnh vực công tác\n- Tên nhiệm vụ\n- Đơn vị chủ trì\n- Đơn vị phối hợp\n- Mã KPI\n- Sản phẩm/Kết quả\n- Thời gian hoàn thành\nPhê duyệt kế hoạch\nXóa Kế hoạch (Chỉ xóa khi chưa duyệt)",
        "data": "\n- Duyệt\n- Không Duyệt (lý do)\n- Yêu cầu bổ sung (Yêu cầu)",
        "slug": "ke-hoach-nam",
        "id": "f2-ke-hoach-nam",
        "route": "/chuc-nang/2/ke-hoach-nam",
        "actionLines": [
          "Lập kế hoạch năm",
          "Cập nhật kế hoạch năm",
          "Phê duyệt kế hoạch",
          "Xóa Kế hoạch (Chỉ xóa khi chưa duyệt)"
        ]
      }
    ]
  },
  {
    "stt": "3",
    "name": "Quản lý mục tiêu (Cascade KPI)",
    "items": [
      {
        "stt": "3.1",
        "name": "Cây mục tiêu đa cấp (Goal Tree)",
        "description": "Hiển thị cấu trúc cây mục tiêu trực quan toàn Trường qua 5 cấp bậc quản trị\nXem bản đồ chiến lược & Liên kết mục tiêu mục",
        "data": "Các cấp quản lý mục tiêu:\n- Cấp 1: Trường ĐHSP Hà Nội 2 (Chiến lược chung)\n- Cấp 2: Ban Giám hiệu (Chỉ đạo điều hành)\n- Cấp 3: Đơn vị (Phòng/Khoa/Viện/Trung tâm)\n- Cấp 4: Bộ môn / Tổ chuyên môn thuộc đơn vị\n- Cấp 5: Cá nhân (Viên chức, giảng viên, người lao động)\nMối liên kết 2 chiều giữa mục tiêu trường và mục tiêu đơn vị/cá nhân",
        "slug": "cay-muc-tieu-da-cap-goal-tree",
        "id": "f3-cay-muc-tieu-da-cap-goal-tree",
        "route": "/chuc-nang/3/cay-muc-tieu-da-cap-goal-tree",
        "actionLines": [
          "Hiển thị cấu trúc cây mục tiêu trực quan toàn Trường qua 5 cấp bậc quản trị",
          "Xem bản đồ chiến lược & Liên kết mục tiêu mục"
        ]
      },
      {
        "stt": "3.2",
        "name": "Phân rã mục tiêu (Goal Cascading)",
        "description": "Chức năng phân rã KPI cấp Trường thành KPI đơn vị và phân bổ chỉ tiêu (Target) cho từng học kỳ/năm học\nThiết lập KPI cá nhân gắn với vị trí việc làm",
        "data": "Thông số phân bổ:\n- KPI Cha (Cấp Trường)\n- KPI Con (Cấp Đơn vị)\n- Tỷ lệ trọng số phân bổ\n- Chỉ tiêu phân bổ chi tiết\nGiao việc và gán trách nhiệm thực hiện KPI cụ thể đến từng cá nhân",
        "slug": "phan-ra-muc-tieu-goal-cascading",
        "id": "f3-phan-ra-muc-tieu-goal-cascading",
        "route": "/chuc-nang/3/phan-ra-muc-tieu-goal-cascading",
        "actionLines": [
          "Chức năng phân rã KPI cấp Trường thành KPI đơn vị và phân bổ chỉ tiêu (Target) cho từng học kỳ/năm học",
          "Thiết lập KPI cá nhân gắn với vị trí việc làm"
        ]
      },
      {
        "stt": "3.3",
        "name": "Phản hồi mục tiêu (Bottom-up feedback)",
        "description": "Cho phép đơn vị/cá nhân phản hồi, kiến nghị điều chỉnh chỉ tiêu hoặc đề xuất chỉ số KPI đặc thù từ dưới lên",
        "data": "Biểu mẫu đề xuất điều chỉnh mục tiêu và ý kiến phê duyệt của cấp quản lý",
        "slug": "phan-hoi-muc-tieu-bottom-up-feedback",
        "id": "f3-phan-hoi-muc-tieu-bottom-up-feedback",
        "route": "/chuc-nang/3/phan-hoi-muc-tieu-bottom-up-feedback",
        "actionLines": [
          "Cho phép đơn vị/cá nhân phản hồi, kiến nghị điều chỉnh chỉ tiêu hoặc đề xuất chỉ số KPI đặc thù từ dưới lên"
        ]
      }
    ]
  },
  {
    "stt": "4",
    "name": "Kho dữ liệu KPI",
    "items": [
      {
        "stt": "4.0999999999999996",
        "name": "Thông số cấu hình KPI (KPI Metadata)",
        "description": "Quản lý và cấu hình chi tiết cho từng chỉ số KPI trong kho dữ liệu",
        "data": "Thông số cấu hình:\n- Mục tiêu, Chỉ tiêu (Target)\n- Trọng số KPI (Chủ trì, phối hợp)\n- Chu kỳ đo lường (Học kỳ/Năm học)\n- Ngưỡng cảnh báo đạt (Xanh, Vàng, Đỏ)\n- Người chịu trách nhiệm/Đơn vị sở hữu\n- Nguồn thu thập dữ liệu (Nhập tay / Tích hợp hệ thống)",
        "slug": "thong-so-cau-hinh-kpi-kpi-metadata",
        "id": "f4-thong-so-cau-hinh-kpi-kpi-metadata",
        "route": "/chuc-nang/4/thong-so-cau-hinh-kpi-kpi-metadata",
        "actionLines": [
          "Quản lý và cấu hình chi tiết cho từng chỉ số KPI trong kho dữ liệu"
        ]
      },
      {
        "stt": "4.2",
        "name": "Lịch sử biến động KPI",
        "description": "Ghi lại dữ liệu thực tế thực tế qua từng chu kỳ của từng chỉ số KPI để phân tích tốc độ tăng trưởng",
        "data": "Bảng ghi lịch sử thay đổi số liệu thực đo và biểu đồ xu hướng tăng trưởng qua các năm",
        "slug": "lich-su-bien-dong-kpi",
        "id": "f4-lich-su-bien-dong-kpi",
        "route": "/chuc-nang/4/lich-su-bien-dong-kpi",
        "actionLines": [
          "Ghi lại dữ liệu thực tế thực tế qua từng chu kỳ của từng chỉ số KPI để phân tích tốc độ tăng trưởng"
        ]
      },
      {
        "stt": "4.3",
        "name": "Quản lý Minh chứng số",
        "description": "Tổ chức lưu trữ, quản lý và đối soát các tệp minh chứng đi kèm cho từng kết quả thực hiện KPI",
        "data": "Các định dạng tệp minh chứng: PDF ký số, Quyết định, Báo cáo rà soát, Văn bản bàn giao, Kế hoạch...",
        "slug": "quan-ly-minh-chung-so",
        "id": "f4-quan-ly-minh-chung-so",
        "route": "/chuc-nang/4/quan-ly-minh-chung-so",
        "actionLines": [
          "Tổ chức lưu trữ, quản lý và đối soát các tệp minh chứng đi kèm cho từng kết quả thực hiện KPI"
        ]
      }
    ]
  },
  {
    "stt": "5",
    "name": "Trục tích hợp dữ liệu (Integration Hub)",
    "items": [
      {
        "stt": "5.0999999999999996",
        "name": "Tích hợp hệ thống Đào tạo",
        "description": "Tự động đồng bộ số liệu quy mô tuyển sinh, lớp học LMS, tỷ lệ sinh viên tốt nghiệp và việc làm",
        "data": "Dữ liệu tích hợp:\n- Quy mô tuyển sinh đại học & SĐH (Thạc sĩ, Tiến sĩ)\n- % học phần trên LMS (ĐT02)\n- % sinh viên có việc làm sau tốt nghiệp (ĐT03, ĐT04)\n- % sinh viên tốt nghiệp đúng hạn (ĐT08)",
        "slug": "tich-hop-he-thong-dao-tao",
        "id": "f5-tich-hop-he-thong-dao-tao",
        "route": "/chuc-nang/5/tich-hop-he-thong-dao-tao",
        "actionLines": [
          "Tự động đồng bộ số liệu quy mô tuyển sinh, lớp học LMS, tỷ lệ sinh viên tốt nghiệp và việc làm"
        ]
      },
      {
        "stt": "5.2",
        "name": "Tích hợp hệ thống eOffice",
        "description": "Đồng bộ tiến độ xử lý công việc và luồng văn bản đi/đến có chữ ký số",
        "data": "Dữ liệu tích hợp:\n- % văn bản xử lý trên eOffice có chữ ký số (CCHC02)\n- % nhiệm vụ giao việc theo nguyên tắc '6 rõ' (QT04)\n- % kết luận, chỉ đạo được thực hiện đúng hạn (QT07)",
        "slug": "tich-hop-he-thong-eoffice",
        "id": "f5-tich-hop-he-thong-eoffice",
        "route": "/chuc-nang/5/tich-hop-he-thong-eoffice",
        "actionLines": [
          "Đồng bộ tiến độ xử lý công việc và luồng văn bản đi/đến có chữ ký số"
        ]
      },
      {
        "stt": "5.3",
        "name": "Tích hợp hệ thống NCKH",
        "description": "Đồng bộ số lượng đề tài, sáng kiến và các công bố khoa học quốc tế của giảng viên",
        "data": "Dữ liệu tích hợp:\n- Tỷ lệ bài báo WoS/Scopus bình quân (KH02)\n- Số sáng kiến cải cách được công nhận (CCHC08, TĐ03)\n- Tỷ lệ đề tài nghiệm thu đúng hạn (KH10)",
        "slug": "tich-hop-he-thong-nckh",
        "id": "f5-tich-hop-he-thong-nckh",
        "route": "/chuc-nang/5/tich-hop-he-thong-nckh",
        "actionLines": [
          "Đồng bộ số lượng đề tài, sáng kiến và các công bố khoa học quốc tế của giảng viên"
        ]
      },
      {
        "stt": "5.4",
        "name": "Tích hợp hệ thống Nhân sự",
        "description": "Đồng bộ hồ sơ viên chức, học hàm, học vị, năng lực số và kết quả bồi dưỡng",
        "data": "Dữ liệu tích hợp:\n- Tỷ lệ giảng viên có trình độ tiến sĩ (NN01)\n- Tỷ lệ giảng viên đạt chuẩn năng lực số UNESCO (NN02)\n- Kết quả hoàn thành khóa bồi dưỡng chuyên sâu (NN04)",
        "slug": "tich-hop-he-thong-nhan-su",
        "id": "f5-tich-hop-he-thong-nhan-su",
        "route": "/chuc-nang/5/tich-hop-he-thong-nhan-su",
        "actionLines": [
          "Đồng bộ hồ sơ viên chức, học hàm, học vị, năng lực số và kết quả bồi dưỡng"
        ]
      },
      {
        "stt": "5.5",
        "name": "Tích hợp hệ thống Tài chính",
        "description": "Đồng bộ dữ liệu thu chi ngân sách đầu tư cho chuyển đổi số và tỷ lệ doanh thu từ dịch vụ KHCN",
        "data": "Dữ liệu tích hợp:\n- % nguồn thu từ dịch vụ KHCN và CGCN (KH05)\n- Ngân sách phân bổ cho CĐS, học liệu số, hạ tầng mạng (TC05)",
        "slug": "tich-hop-he-thong-tai-chinh",
        "id": "f5-tich-hop-he-thong-tai-chinh",
        "route": "/chuc-nang/5/tich-hop-he-thong-tai-chinh",
        "actionLines": [
          "Đồng bộ dữ liệu thu chi ngân sách đầu tư cho chuyển đổi số và tỷ lệ doanh thu từ dịch vụ KHCN"
        ]
      },
      {
        "stt": "5.6",
        "name": "Tích hợp hệ thống Khảo thí & ĐBCL",
        "description": "Đồng bộ kết quả kiểm định chương trình đào tạo, ngân hàng câu hỏi số và chuẩn ngoại ngữ",
        "data": "Dữ liệu tích hợp:\n- Tỷ lệ chương trình đào tạo đạt tiêu chuẩn kiểm định (ĐBCL02)\n- Tỷ lệ sinh viên tốt nghiệp đạt chuẩn ngoại ngữ/năng lực số (ĐBCL04, ĐBCL05)\n- Tỷ lệ kỳ thi trên nền tảng khảo thí số (ĐBCL09)",
        "slug": "tich-hop-he-thong-khao-thi-va-dbcl",
        "id": "f5-tich-hop-he-thong-khao-thi-va-dbcl",
        "route": "/chuc-nang/5/tich-hop-he-thong-khao-thi-va-dbcl",
        "actionLines": [
          "Đồng bộ kết quả kiểm định chương trình đào tạo, ngân hàng câu hỏi số và chuẩn ngoại ngữ"
        ]
      }
    ]
  },
  {
    "stt": "6",
    "name": "Chu trình Đánh giá & Cải tiến liên tục",
    "items": [
      {
        "stt": "6.1",
        "name": "Đánh giá & Tự đánh giá KPI",
        "description": "Quy trình thực hiện đánh giá cuối kỳ theo luồng 6 bước quy chuẩn\nTính toán điểm KPI tự động",
        "data": "Quy trình 6 bước đánh giá:\n1. Đơn vị tự đánh giá & nhập số liệu thực đo\n2. Đơn vị nộp và tải lên minh chứng số tương ứng\n3. Hệ thống đối chiếu dữ liệu tự động với các phân hệ liên kết\n4. Hội đồng thẩm định kiểm tra, đối soát và chấm điểm\n5. Hiệu trưởng phê duyệt kết quả chính thức\n6. Khóa dữ liệu và công bố công khai kết quả đánh giá\nÁp dụng 5 công thức tính tỷ lệ đạt theo từng dạng chỉ tiêu:\n- Dạng A (Càng cao càng tốt)\n- Dạng B (Càng thấp càng tốt)\n- Dạng C (Mốc lộ trình)\n- Dạng D (Nhị phân đạt/không đạt)\n- Dạng E (Rubric chấm điểm công việc phát sinh)",
        "slug": "danh-gia-va-tu-danh-gia-kpi",
        "id": "f6-danh-gia-va-tu-danh-gia-kpi",
        "route": "/chuc-nang/6/danh-gia-va-tu-danh-gia-kpi",
        "actionLines": [
          "Quy trình thực hiện đánh giá cuối kỳ theo luồng 6 bước quy chuẩn",
          "Tính toán điểm KPI tự động"
        ]
      },
      {
        "stt": "6.2",
        "name": "Xếp loại chất lượng tự động",
        "description": "Tự động phân loại đơn vị và cá nhân dựa trên điểm KPI tổng hợp cuối kỳ",
        "data": "4 mức xếp loại:\n- Hoàn thành xuất sắc\n- Hoàn thành tốt\n- Hoàn thành\n- Không hoàn thành\n(Điểm tổng hợp đơn vị = 70% Điểm chủ trì + 30% Điểm phối hợp)",
        "slug": "xep-loai-chat-luong-tu-dong",
        "id": "f6-xep-loai-chat-luong-tu-dong",
        "route": "/chuc-nang/6/xep-loai-chat-luong-tu-dong",
        "actionLines": [
          "Tự động phân loại đơn vị và cá nhân dựa trên điểm KPI tổng hợp cuối kỳ"
        ]
      },
      {
        "stt": "6.3",
        "name": "Phân tích nguyên nhân & Cải tiến (PDCA)",
        "description": "Yêu cầu các đơn vị phân tích nguyên nhân đối với các chỉ số KPI không đạt ngưỡng chỉ tiêu; đề xuất kế hoạch hành động khắc phục",
        "data": "Thông số nhập liệu:\n- Chỉ số KPI không đạt\n- Phân tích nguyên nhân cốt lõi\n- Đề xuất giải pháp khắc phục\n- Kế hoạch hành động cải tiến chu kỳ sau",
        "slug": "phan-tich-nguyen-nhan-va-cai-tien-pdca",
        "id": "f6-phan-tich-nguyen-nhan-va-cai-tien-pdca",
        "route": "/chuc-nang/6/phan-tich-nguyen-nhan-va-cai-tien-pdca",
        "actionLines": [
          "Yêu cầu các đơn vị phân tích nguyên nhân đối với các chỉ số KPI không đạt ngưỡng chỉ tiêu; đề xuất kế hoạch hành động khắc phục"
        ]
      },
      {
        "stt": "6.4",
        "name": "Cải tiến mục tiêu & Cập nhật chỉ tiêu mới",
        "description": "Tự động cập nhật chỉ tiêu (Target) mới cho chu kỳ tiếp theo dựa trên kết quả đạt được và định hướng chiến lược",
        "data": "Lịch sử so sánh chỉ tiêu đề ra vs kết quả đạt được qua các chu kỳ để điều chỉnh tự động",
        "slug": "cai-tien-muc-tieu-va-cap-nhat-chi-tieu-moi",
        "id": "f6-cai-tien-muc-tieu-va-cap-nhat-chi-tieu-moi",
        "route": "/chuc-nang/6/cai-tien-muc-tieu-va-cap-nhat-chi-tieu-moi",
        "actionLines": [
          "Tự động cập nhật chỉ tiêu (Target) mới cho chu kỳ tiếp theo dựa trên kết quả đạt được và định hướng chiến lược"
        ]
      }
    ]
  },
  {
    "stt": "7",
    "name": "Hệ thống eOffice phối hợp hằng ngày",
    "items": [
      {
        "stt": "7.1",
        "name": "Quản lý Giao việc & Phối hợp (6 Rõ)",
        "description": "Tạo lập và gửi Phiếu giao việc (Mẫu A) giữa đơn vị đầu mối và đơn vị phối hợp đảm bảo nguyên lý '6 rõ'\nTiếp nhận, phản hồi và xác nhận Phiếu giao việc",
        "data": "Cấu hình Phiếu giao việc '6 rõ':\n- Rõ việc (Tên phần việc cụ thể phân rã từ KPI)\n- Rõ người (Cá nhân/Bộ phận chủ trì & phối hợp)\n- Rõ thời gian (Thời hạn bắt đầu & hoàn thành)\n- Rõ trách nhiệm (Nội dung cam kết chất lượng)\n- Rõ sản phẩm (Yêu cầu đầu ra rõ ràng)\n- Rõ thẩm quyền (Người ký giao việc & người phê duyệt)\nCho phép đơn vị phối hợp xác nhận đồng ý hoặc kiến nghị điều chỉnh nội dung Phiếu giao việc trong vòng 03 ngày làm việc",
        "slug": "quan-ly-giao-viec-va-phoi-hop-6-ro",
        "id": "f7-quan-ly-giao-viec-va-phoi-hop-6-ro",
        "route": "/chuc-nang/7/quan-ly-giao-viec-va-phoi-hop-6-ro",
        "actionLines": [
          "Tạo lập và gửi Phiếu giao việc (Mẫu A) giữa đơn vị đầu mối và đơn vị phối hợp đảm bảo nguyên lý '6 rõ'",
          "Tiếp nhận, phản hồi và xác nhận Phiếu giao việc"
        ]
      },
      {
        "stt": "7.2",
        "name": "Nhật ký tiến độ công việc (Mẫu B)",
        "description": "Ghi chép và cập nhật trạng thái tiến độ thực hiện định kỳ hoặc đột xuất",
        "data": "4 mức trạng thái tiến độ:\n- Đúng tiến độ\n- Chậm nhẹ\n- Chậm nghiêm trọng\n- Đình trệ",
        "slug": "nhat-ky-tien-do-cong-viec-mau-b",
        "id": "f7-nhat-ky-tien-do-cong-viec-mau-b",
        "route": "/chuc-nang/7/nhat-ky-tien-do-cong-viec-mau-b",
        "actionLines": [
          "Ghi chép và cập nhật trạng thái tiến độ thực hiện định kỳ hoặc đột xuất"
        ]
      },
      {
        "stt": "7.3",
        "name": "Đôn đốc công việc leo thang 3 cấp độ",
        "description": "Tự động kích hoạt quy trình đôn đốc phối hợp khi phát hiện tiến độ Chậm nghiêm trọng hoặc Đình trệ",
        "data": "Quy trình đôn đốc 3 cấp độ:\n- Cấp độ 1: Nhắc nhở trực tiếp (qua bình luận hệ thống, thông báo, email)\n- Cấp độ 2 (Số hóa Mẫu C): Phát hành Phiếu đôn đốc chính thức, tự động nâng độ ưu tiên của hồ sơ công việc lên mức 'Cao'\n- Cấp độ 3: Báo cáo vượt cấp lên Ban Giám hiệu đính kèm toàn bộ lịch sử giao việc và đôn đốc phối hợp",
        "slug": "don-doc-cong-viec-leo-thang-3-cap-do",
        "id": "f7-don-doc-cong-viec-leo-thang-3-cap-do",
        "route": "/chuc-nang/7/don-doc-cong-viec-leo-thang-3-cap-do",
        "actionLines": [
          "Tự động kích hoạt quy trình đôn đốc phối hợp khi phát hiện tiến độ Chậm nghiêm trọng hoặc Đình trệ"
        ]
      },
      {
        "stt": "7.4",
        "name": "Lịch công tác, Nhắc việc & Thông báo",
        "description": "Đồng bộ lịch công tác tuần/tháng và gửi thông báo nhắc việc tự động",
        "data": "Gửi cảnh báo qua thông báo hệ thống hoặc email khi công việc sắp đến hạn hoặc bị trễ hạn cập nhật tiến độ",
        "slug": "lich-cong-tac-nhac-viec-va-thong-bao",
        "id": "f7-lich-cong-tac-nhac-viec-va-thong-bao",
        "route": "/chuc-nang/7/lich-cong-tac-nhac-viec-va-thong-bao",
        "actionLines": [
          "Đồng bộ lịch công tác tuần/tháng và gửi thông báo nhắc việc tự động"
        ]
      }
    ]
  },
  {
    "stt": "8",
    "name": "Báo cáo & Dashboard điều hành",
    "items": [
      {
        "stt": "8.1",
        "name": "Hệ thống 13 Dashboard chuyên ngành",
        "description": "Xây dựng 13 trang tổng quan hiển thị số liệu thực đo và tỷ lệ đạt KPI tương ứng với 13 mảng lĩnh vực quản trị",
        "data": "Giao diện hiển thị trực quan các biểu đồ so sánh chỉ tiêu vs thực đo của 13 mảng KPI",
        "slug": "he-thong-13-dashboard-chuyen-nganh",
        "id": "f8-he-thong-13-dashboard-chuyen-nganh",
        "route": "/chuc-nang/8/he-thong-13-dashboard-chuyen-nganh",
        "actionLines": [
          "Xây dựng 13 trang tổng quan hiển thị số liệu thực đo và tỷ lệ đạt KPI tương ứng với 13 mảng lĩnh vực quản trị"
        ]
      },
      {
        "stt": "8.1999999999999993",
        "name": "Dashboard Điểm KPI",
        "description": "Theo dõi trực quan tỷ lệ hoàn thành nhiệm vụ đúng hạn và cảnh báo rủi ro sớm toàn Trường",
        "data": "Hiển thị bản đồ phân bố trạng thái KPI theo thời gian thực (Xanh, Vàng, Đỏ) và cảnh báo các chỉ số có nguy cơ không đạt chỉ tiêu",
        "slug": "dashboard-diem-kpi",
        "id": "f8-dashboard-diem-kpi",
        "route": "/chuc-nang/8/dashboard-diem-kpi",
        "actionLines": [
          "Theo dõi trực quan tỷ lệ hoàn thành nhiệm vụ đúng hạn và cảnh báo rủi ro sớm toàn Trường"
        ]
      },
      {
        "stt": "8.3000000000000007",
        "name": "Xuất báo cáo biểu mẫu quy chuẩn",
        "description": "Tự động trích xuất và kết xuất dữ liệu sang các biểu mẫu báo cáo KPI và phối hợp công tác theo đúng quy định",
        "data": "Danh sách biểu mẫu xuất báo cáo:\n- Phiếu giao phối hợp thực hiện KPI (Mẫu A)\n- Nhật ký kiểm tra, đôn đốc tiến độ phối hợp (Mẫu B)\n- Phiếu đôn đốc thực hiện phối hợp KPI (Mẫu C)\n- Báo cáo kết quả đôn đốc tiến độ phối hợp (Mẫu D)\n- Báo cáo tổng hợp đánh giá kết quả phối hợp thực hiện KPI (Mẫu E)\n- Báo cáo tổng hợp kết quả KPI toàn Trường (Mẫu 05)\n- Nhật ký công việc phát sinh (Mẫu 07)",
        "slug": "xuat-bao-cao-bieu-mau-quy-chuan",
        "id": "f8-xuat-bao-cao-bieu-mau-quy-chuan",
        "route": "/chuc-nang/8/xuat-bao-cao-bieu-mau-quy-chuan",
        "actionLines": [
          "Tự động trích xuất và kết xuất dữ liệu sang các biểu mẫu báo cáo KPI và phối hợp công tác theo đúng quy định"
        ]
      }
    ]
  }
];
export const HPU2_FUNCTIONS: AnalysisFunction[] = HPU2_FUNCTION_GROUPS.flatMap(g=>g.items);
