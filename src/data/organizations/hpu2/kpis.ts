import type {KpiCategory,KpiItem} from "@/types/kpi";
export const KPI_CATEGORIES:KpiCategory[]=[
["1","QT","Quản trị"],["2","CCHC","Cải cách hành chính"],["3","TS","Tuyển sinh"],["4","DT","Đào tạo"],["5","KT","Khảo thí và đảm bảo chất lượng giáo dục"],["6","QTHT","Quốc tế hóa giáo dục đại học"],["7","KHCN","Nghiên cứu khoa học, đổi mới sáng tạo và chuyển giao công nghệ"],["8","DMST","Đổi mới sáng tạo, khởi nghiệp và hệ sinh thái EdTech"],["9","CDS","Chuyển đổi số và dữ liệu"],["10","BD","Bình dân học vụ số và học liệu số"],["11","GV","Chất lượng giảng viên và nguồn nhân lực"],["12","HT","Hợp tác với các doanh nghiệp, Sở GD&ĐT, cơ sở giáo dục, đào tạo"],["13","TD","Thi đua, khen thưởng và nhân rộng mô hình"]
].map(([id,code,name])=>({id,code,name}));
const k=(categoryCode:string,code:string,name:string,unit:string,cycle:"Năm học"|"Học kỳ",target:string,currentValue:string,progress:number,status:"ON_TRACK"|"AT_RISK"|"COMPLETED"="ON_TRACK"):KpiItem=>({id:`kpi-${code}`,organizationId:"hpu2",categoryCode,code,name,unit,cycle,target,currentValue,progress,status});
export const HPU2_KPIS:KpiItem[]=[
k("QT","QT01","Tỷ lệ đơn vị trực thuộc ban hành kế hoạch hành động triển khai nhiệm vụ năm học đúng hạn, có đầy đủ mục tiêu, nhiệm vụ, sản phẩm đầu ra, tiến độ, đơn vị/cá nhân chịu trách nhiệm và chỉ số theo dõi","%","Năm học","100%","86%",86,"AT_RISK"),
k("QT","QT02","Tỷ lệ đơn vị trực thuộc nộp báo cáo KPI đúng thời hạn, đầy đủ số liệu, minh chứng và được đơn vị đầu mối xác nhận hợp lệ","%","Học kỳ","≥90%","92%",100,"COMPLETED"),
k("QT","QT04","Tỷ lệ nhiệm vụ trọng tâm được phân công theo nguyên tắc “6 rõ”","%","Học kỳ","≥80%","74%",74,"AT_RISK"),
k("QT","QT05","Tỷ lệ nhiệm vụ trọng tâm được cập nhật tiến độ trên hệ thống theo dõi/dashboard","%","Học kỳ","≥80%","81%",100,"COMPLETED"),
k("QT","QT06","Tỷ lệ nhiệm vụ đột xuất, phát sinh được đơn vị tiếp nhận, xử lý hoặc báo cáo đạt yêu cầu trở lên theo Nhật ký công việc phát sinh","%","Học kỳ","≥70%","68%",68,"AT_RISK"),
k("CCHC","CCHC01","Tỷ lệ thủ tục hành chính nội bộ được rà soát, đơn giản hóa, công bố công khai quy trình","%","Năm học","≥60%","42%",70),
k("CCHC","CCHC02","Tỷ lệ văn bản đi/đến được xử lý trên hệ thống quản lý văn bản điện tử, có chữ ký số","%","Học kỳ","≥85%","87%",100,"COMPLETED"),
k("CCHC","CCHC04","Tỷ lệ hồ sơ, thủ tục hành chính được xử lý đúng hạn so với quy định","% đúng hạn","Học kỳ","≥85%","82%",82,"AT_RISK"),
k("CCHC","CCHC05","Tỷ lệ hồ sơ, tài liệu mới thuộc Danh mục hồ sơ bắt buộc số hóa được số hóa, lập metadata, phân quyền và quản lý trên hệ thống lưu trữ điện tử","%","Năm học","≥85%","72%",85),
k("TS","TS01","Tỷ lệ hoàn thành chỉ tiêu tuyển sinh được giao","%","Năm học","≥90%","91%",100,"COMPLETED"),
k("TS","TS02","Tỷ lệ thí sinh nhập học thực tế trên tổng số trúng tuyển (giảm tỷ lệ “ảo”)","%","Năm học","≥80%","78%",78,"AT_RISK"),
k("DT","DT01","Tỷ lệ chương trình đào tạo được rà soát, cập nhật theo chuẩn đầu ra và yêu cầu đổi mới giáo dục","%","Năm học","≥80%","55%",69),
k("KT","KT01","Tỷ lệ chương trình đào tạo được kiểm định hoặc đánh giá theo kế hoạch bảo đảm chất lượng","%","Năm học","100%","60%",60),
k("KHCN","KHCN01","Số công bố khoa học trên các tạp chí, hội thảo có uy tín theo kế hoạch năm học","Công bố","Năm học","≥120","88",73),
k("DMST","ĐMST05","Số sản phẩm, giải pháp EdTech, AI hoặc công nghệ giáo dục được thử nghiệm, ứng dụng trong đào tạo hoặc trường phổ thông","Sản phẩm/giải pháp","Năm học","≥03","2",67),
k("DMST","ĐMST06","Số mô hình Lab-to-School được triển khai nhằm chuyển giao giải pháp sư phạm thông minh vào trường phổ thông","Mô hình","Năm học","≥02","1",50),
k("CDS","CĐS01","Tỷ lệ quy trình nghiệp vụ cốt lõi được số hóa toàn trình","%","Học kỳ","≥70%","58%",83),
k("CDS","CĐS03","Tỷ lệ đơn vị trực thuộc khai thác, sử dụng hệ thống theo dõi và quản trị hiệu suất KPI trên nền tảng số để giao, cập nhật dữ liệu/minh chứng và đánh giá tiến độ","%","Học kỳ","≥80%","76%",95),
k("CDS","CĐS04","Tỷ lệ dữ liệu chỉ tiêu, kết quả thực hiện KPI và nhiệm vụ trọng tâm được cập nhật đúng hạn, đầy đủ minh chứng trên Dashboard","%","Học kỳ","≥80%","72%",90),
k("CDS","CĐS05","Số Dashboard điều hành chuyên ngành được xây dựng, kết nối cơ sở dữ liệu dùng chung và đưa vào vận hành thực tế","Dashboard","Học kỳ","≥05","3",60),
k("CDS","CĐS07","Tỷ lệ tài khoản định danh số duy nhất/SSO được cấp và sử dụng trong toàn Trường","%","Năm học","100%","88%",88),
k("CDS","CĐS08","Tỷ lệ hệ thống thông tin lõi/trọng yếu được đánh giá an ninh mạng và phê duyệt Hồ sơ đề xuất cấp độ an toàn thông tin","%","Năm học","100%","75%",75),
k("BD","BD01","Tỷ lệ cán bộ, giảng viên, viên chức và người lao động được bồi dưỡng, cập nhật kỹ năng số cơ bản và an toàn thông tin","%","Năm học","≥70%","54%",77),
k("BD","BD02","Tỷ lệ cán bộ, giảng viên, người lao động và sinh viên toàn Trường hoàn thành chương trình/khóa phổ cập kỹ năng số cơ bản và an toàn trên không gian mạng","%","Năm học","≥50%","39%",78),
k("HT","HT05","Số mô hình hệ sinh thái hợp tác đa bên (Trường – Địa phương – Trường phổ thông – Doanh nghiệp) được phê duyệt, triển khai thực tế và nghiệm thu đánh giá hiệu quả","Mô hình","Năm học","≥02","1",50),
k("TD","TĐ01","Số mô hình, sáng kiến, cách làm hay được Trường đánh giá, công nhận và ban hành kế hoạch nhân rộng","Mô hình/sáng kiến","Năm học","≥03","2",67),
k("TD","TĐ02","Số tập thể, cá nhân được biểu dương, khen thưởng chuyên đề hoặc đột xuất dựa trên sản phẩm, kết quả, công trình, sáng kiến, mô hình hoặc thành tích nổi bật","Tập thể/cá nhân","Năm học","≥20","14",70),
k("TD","TĐ03","Số sáng kiến, giải pháp cải tiến quy trình, ứng dụng công nghệ, dữ liệu, AI hoặc đổi mới phương pháp được công nhận và có minh chứng áp dụng","Sáng kiến/giải pháp","Năm học","≥10","6",60),
k("TD","TĐ04","Tỷ lệ đơn vị thuộc Trường sử dụng dữ liệu KPI đã được xác nhận trên dashboard điều hành làm căn cứ bắt buộc trong đánh giá thi đua, xếp loại chất lượng đơn vị và xét khen thưởng năm học","%","Năm học","100%","82%",82)
];
