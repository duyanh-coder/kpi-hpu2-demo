export type RegistrationStatus = "DRAFT" | "SUBMITTED" | "APPROVED" | "REJECTED";

export interface Registration {
 id:string; code:string; title:string; type:"KPI"|"NHIEM_VU";
 kpiCode:string; unitName:string; ownerName:string;
 target:string; deadline:string; status:RegistrationStatus;
}

export const registrations: Registration[] = [
 {id:"reg-001",code:"DK-2026-001",title:"Nâng cao tỷ lệ số hóa hồ sơ nghiệp vụ",type:"KPI",kpiCode:"CĐS05",unitName:"Trung tâm Công nghệ Thông tin",ownerName:"Quản trị hệ thống",target:"≥ 90%",deadline:"2027-05-31",status:"SUBMITTED"},
 {id:"reg-002",code:"DK-2026-002",title:"Tổ chức chương trình bồi dưỡng kỹ năng số",type:"NHIEM_VU",kpiCode:"BD01",unitName:"Trung tâm Công nghệ Thông tin",ownerName:"Trưởng đơn vị",target:"Hoàn thành 01 chương trình",deadline:"2027-04-15",status:"APPROVED"},
 {id:"reg-003",code:"DK-2026-003",title:"Cập nhật chương trình đào tạo theo chuẩn đầu ra",type:"KPI",kpiCode:"DT01",unitName:"Phòng Đào tạo",ownerName:"Chuyên viên",target:"100% chương trình thuộc phạm vi",deadline:"2027-03-31",status:"DRAFT"},
 {id:"reg-004",code:"DK-2026-004",title:"Chuẩn hóa nhiệm vụ theo nguyên tắc 6 rõ",type:"NHIEM_VU",kpiCode:"QT04",unitName:"Phòng Tổ chức cán bộ",ownerName:"Trưởng đơn vị",target:"Hoàn thành đúng kế hoạch",deadline:"2026-10-30",status:"REJECTED"},
];
