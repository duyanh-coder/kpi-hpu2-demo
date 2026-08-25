"use client";
import { useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { EVIDENCE_ITEMS } from "@/data/organizations/hpu2/kpi-workflow";

export default function EvidencePage(){
 const [rows,setRows]=useState(EVIDENCE_ITEMS); const [message,setMessage]=useState("");
 const verify=(id:string,status:"VERIFIED"|"REJECTED")=>{setRows(p=>p.map(x=>x.id===id?{...x,status}:x));setMessage("Đã cập nhật kết quả đối soát minh chứng.");};
 return <AppLayout><section className="page-intro"><div><span className="eyebrow">DATA WAREHOUSE</span><h2>Trả kết quả & Minh chứng</h2><p>Thu thập, đối soát và lưu trữ minh chứng số gắn với từng nhiệm vụ và KPI.</p></div><button className="btn btn-primary" onClick={()=>setMessage("Mock Upload: đã tạo bản ghi minh chứng mới.")}>+ Tải minh chứng</button></section>
 <section className="panel evidence-panel">{message&&<div className="task-form-message">{message}</div>}<table className="evidence-table"><thead><tr><th>Tệp minh chứng</th><th>Công việc</th><th>Đơn vị</th><th>Ngày nộp</th><th>Trạng thái</th><th>Đối soát</th></tr></thead><tbody>{rows.map(x=><tr key={x.id}><td><b>▧ {x.name}</b><span>{x.type}</span></td><td>{x.taskId}</td><td>{x.owner}</td><td>{x.submittedAt}</td><td><span className={`workflow-status evidence-${x.status.toLowerCase()}`}>{x.status}</span></td><td><button className="btn btn-sm btn-primary" onClick={()=>verify(x.id,"VERIFIED")}>Xác nhận</button> <button className="btn btn-sm btn-outline" onClick={()=>verify(x.id,"REJECTED")}>Từ chối</button></td></tr>)}</tbody></table></section></AppLayout>
}
