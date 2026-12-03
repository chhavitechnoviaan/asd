import React from "react";
import API from "../api/axios";
import Swal from "sweetalert2";
export default function TicketAttachment({ticket,reply}) {
 const item=reply||ticket; if(!item?.attachmentName) return null;
 const download=async()=>{try {const path=`/help-support/ticket/${ticket._id}${reply?`/reply/${reply._id}`:""}/attachment`;const {data}=await API.get(path,{responseType:"blob"});const url=URL.createObjectURL(data);const a=document.createElement("a");a.href=url;a.download=item.attachmentName;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);}catch{Swal.fire({icon:"error",text:"Attachment unavailable. Please contact support."});}};
 return <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-3 mt-2"><span className="text-xs break-all flex-1">📎 {item.attachmentName}</span><button type="button" onClick={download} className="text-xs text-teal-700 font-semibold">Download</button></div>;
}
