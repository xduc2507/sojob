(async()=>{await new Promise(r=>setTimeout(r,1200));
window.queueSave=()=>{};try{queueSave=()=>{}}catch(e){}
const hd=[...document.querySelectorAll("h1,h2,h3")].find(h=>/Đăng nhập · Theo dõi/.test(h.textContent));let e=hd;while(e&&e.parentElement!==document.body)e=e.parentElement;if(e)e.remove();
const D=n=>ymd(new Date(Date.now()+n*864e5));
const base={fwd:"FDI",contact:"",source:"Email",mode:"",pol:"",pod:"",incoterm:"",refs:"",deadline:"",summary:"",questions:"",vehicle:"",yard:"",cbm:"",truck:"",deposit:"",blocker:"",returnNote:"",tasks:[],quote:[],vat:8,quoteNote:"",quoteSentAt:"",debitAmount:0,debitCurrency:"VND",debitDate:"",paidDate:"",raw:"",images:[],updatedAt:Date.now(),history:[]};
const C=["MEGARIG","PHT 79","RHI MAGNESITA","SKYPAC","HÒA PHÁT","VINAPLAST","TÂN CẢNG","AN PHÚ","MINH LONG","ĐẠI DƯƠNG"];
const ST=["Mới nhận","Báo giá","Nhận & kiểm tra chứng từ","Đang khai báo","Kiểm hóa","Chờ điều xe","Bảng kê / debit"];
S.all=ST.flatMap((s,i)=>[0,1].slice(0,i%3===0?2:1).map(k=>Object.assign({},base,{id:"j"+i+k,code:"FDI-04"+(10+i*2+k),title:`0${1+i%9}/12 - ${C[(i+k)%10]} ${["máy ép","linh kiện","thép cuộn","vải"][(i+k)%4]}`,company:"CÔNG TY TNHH "+C[(i+k)%10],mst:"0105107021",type:"Khai HQ nhập",service:i%2?"HQ+VC":"HQ",status:s,tkNo:i>3?"10887227294"+k:"",lane:i>3?["Xanh","Vàng","Đỏ"][(i+k)%3]:"",bl:"HPH24"+i+k,cont:"1x40HC · TGHU1234567",lfd:i<6?D(i-1):"",createdAt:Date.now()-(i+2)*864e5,stageAt:Date.now()-(i%4)*864e5,priority:k?"Gấp":"Thường"})));
S.jobs=S.all;S.loaded=true;S.view=window.__v||"board";renderAll(true);window.__seeded=1})();
