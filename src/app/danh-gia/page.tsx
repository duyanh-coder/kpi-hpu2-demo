"use client";
import { useMemo,useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { EVALUATION_ROWS } from "@/data/organizations/hpu2/kpi-workflow";

export default function EvaluationPage(){
 const [rows,setRows]=useState(EVALUATION_ROWS); const [message,setMessage]=useState("");
 const adjust=(id:string)=>{setRows(p=>p.map(x=>x.id===id?{...x,score:Math.min(100,x.score+2),rate:Math.min(100,x.rate+2)}:x));setMessage("Đã cập nhật điểm sau khi thẩm định Mock Data.");};
 const avg=useMemo(()=>Math.round(rows.reduce((s,x)=>s+x.score,0)/rows.length*10)/10,[rows]);
 return <AppLayout><section className="page-intro"><div><span className="eyebrow">EVALUATION</span><h2>Đánh giá KPI</h2><p>6 bước: tự đánh giá → nộp minh chứng → đối chiếu dữ liệu → thẩm định → Hiệu trưởng phê duyệt → khóa & công bố.</p></div><button className="btn btn-primary" onClick={()=>setMessage("Đã khóa dữ liệu đánh giá ở chế độ Demo.")}>Khóa dữ liệu</button></section>
 <section className="evaluation-summary"><article><span>Đối tượng</span><strong>{rows.length}</strong></article><article><span>Điểm trung bình</span><strong>{avg}</strong></article><article><span>Minh chứng</span><strong>{rows.length}</strong></article><article><span>Trạng thái</span><strong>Đang thẩm định</strong></article></section>
 <section className="panel evaluation-panel">{message&&<div className="task-form-message">{message}</div>}<table className="evaluation-table"><thead><tr><th>Đối tượng</th><th>KPI</th><th>Target</th><th>Thực đo</th><th>Tỷ lệ đạt</th><th>Điểm</th><th>Đánh giá</th><th></th></tr></thead><tbody>{rows.map(x=><tr key={x.id}><td><b>{x.subject}</b><span>{x.scope}</span></td><td>{x.kpi}</td><td>{x.target}</td><td>{x.actual}</td><td>{x.rate}%</td><td><strong className="score-badge">{x.score}</strong></td><td>{x.status}</td><td><button className="btn btn-sm btn-outline" onClick={()=>adjust(x.id)}>Thẩm định</button></td></tr>)}</tbody></table></section></AppLayout>
}
