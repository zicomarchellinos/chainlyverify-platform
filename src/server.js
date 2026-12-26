const http=require("http");const{nikValid,maskNik,hashNik,completeCheck,canAccess}=require("./verify");
let status={checks:{},consents:{},history:[],level:"none"};
const send=(res,code,obj)=>{res.writeHead(code,{"content-type":"application/json"});res.end(JSON.stringify(obj))};
http.createServer((req,res)=>{let b="";req.on("data",c=>b+=c);req.on("end",()=>{
 let j={};try{j=JSON.parse(b||"{}")}catch(e){}
 if(req.url==="/api/status")return send(res,200,status);
 if(req.url==="/api/check/nik"){const v=nikValid(j.nik);if(!v.ok)return send(res,400,v);
  status.nikMasked=maskNik(v.nik);status.nikHash=hashNik(v.nik);completeCheck(status,"nik",{masked:status.nikMasked});return send(res,200,status)}
 const m=req.url.match(/^\/api\/check\/(idcard|proof|face|biometric)$/);
 if(m){completeCheck(status,m[1],j);return send(res,200,status)}
 const a=req.url.match(/^\/api\/access\/(\w+)$/);if(a)return send(res,200,canAccess(status,a[1]));
 if(req.url==="/api/consent"){status.consents[j.app]=!!j.allow;return send(res,200,status)}
 send(res,404,{error:"not found"})})}).listen(process.env.PORT||3000);
