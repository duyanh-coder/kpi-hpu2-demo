"use client";
import { useMemo, useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { EOFFICE_TASKS } from "@/data/organizations/hpu2/kpi-workflow";

const labels:any = {NEW:"Mới giao",ACCEPTED:"Đã tiếp nhận",IN_PROGRESS:"Đang thực hiện",COMPLETED:"Hoàn thành",RETURNED:"Trả lại / cần bổ sung"};

export default function ExecutionPage() {
  const [rows,setRows]=useState(EOFFICE_TASKS);
  const [filter,setFilter]=useState("ALL");
  const [message,setMessage]=useState("");
  const filtered=useMemo(()=>filter==="ALL"?rows:rows.filter(x=>x.status===filter),[rows,filter]);
  const update=(id:string)=>{
    setRows(prev=>prev.map(x=>x.id===id?{...x,status:"IN_PROGRESS",progress:Math.max(x.progress,10)}:x));
    setMessage("Đã ghi nhận tiếp nhận/cập nhật công việc ở chế độ Mock Data.");
  };
  return <AppLayout>
    <section className="page-intro"><div><span className="eyebrow">eOFFICE</span><h2>Điều hành công việc</h2><p>Luồng 6 Rõ: giao việc → tiếp nhận → theo dõi → hoàn thành → trả kết quả & minh chứng.</p></div></section>
    <section className="eoffice-stepper">{["Giao việc","Tiếp nhận","Theo dõi","Hoàn thành","Trả kết quả"].map((x,i)=><div key={x} className={i===1?"active":""}><b>{i+1}</b>{x}</div>)}</section>
    <section className="panel execution-panel">
      <div className="execution-toolbar"><input placeholder="Tìm công việc, đơn vị, KPI..." /><select value={filter} onChange={e=>setFilter(e.target.value)}><option value="ALL">Tất cả</option>{Object.entries(labels).map(([k,v])=><option value={k} key={k}>{v as string}</option>)}</select></div>
      {message&&<div className="task-form-message">{message}</div>}
      <div className="execution-table-wrap"><table className="execution-table"><thead><tr><th>Mã</th><th>Công việc</th><th>KPI</th><th>Đơn vị / Người thực hiện</th><th>Tiến độ</th><th>Hạn</th><th>Trạng thái</th><th></th></tr></thead>
      <tbody>{filtered.map(x=><tr key={x.id}><td><b>{x.code}</b></td><td><strong>{x.title}</strong></td><td>{x.kpiCode}</td><td>{x.unit}<span>{x.assignee}</span></td><td><div className="mini-progress"><i style={{width:`${x.progress}%`}}/></div><b>{x.progress}%</b></td><td>{x.deadline}</td><td><span className={`workflow-status office-${x.status.toLowerCase()}`}>{labels[x.status]}</span></td><td>{x.status==="NEW"?<button className="btn btn-sm btn-primary" onClick={()=>update(x.id)}>Tiếp nhận</button>:<button className="btn btn-sm btn-outline" onClick={()=>update(x.id)}>Cập nhật</button>}</td></tr>)}</tbody></table></div>
    </section>
  </AppLayout>
}
