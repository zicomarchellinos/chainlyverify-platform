// ChainlyVerify: 1 verifikasi untuk semua aplikasi Chainly (demo logic)
const crypto=require("crypto");
const RANK={none:0,basic:1,verified:2,pro:3};
const APPS={chainlygo:"verified",chainlybank:"verified",chainlycard:"verified",chainlyglobal:"basic",chainlymarketplace:"basic",chainlygames:"basic"};
function nikValid(nik){nik=String(nik||"").replace(/\D/g,"");
 if(!/^\d{16}$/.test(nik))return{ok:false,msg:"NIK harus 16 digit angka"};
 let d=+nik.slice(6,8);const m=+nik.slice(8,10);if(d>40)d-=40;
 if(d<1||d>31||m<1||m>12)return{ok:false,msg:"Tanggal lahir di NIK tidak valid"};
 if(nik.slice(12)==="0000")return{ok:false,msg:"Nomor urut NIK tidak valid"};
 return{ok:true,nik}}
function maskNik(nik){return nik.slice(0,4)+"********"+nik.slice(12)}
function hashNik(nik){return crypto.createHash("sha256").update("nik:"+nik).digest("hex")}
function levelOf(checks={}){if(checks.nik&&checks.idcard&&checks.proof&&checks.face&&checks.biometric)return"pro";
 if(checks.nik&&checks.idcard&&checks.face)return"verified";
 if(checks.nik)return"basic";return"none"}
function canAccess(status,app){const need=APPS[app];if(!need)return{ok:false,msg:"Aplikasi tidak dikenal"};
 if(status.consents&&status.consents[app]===false)return{ok:false,msg:"Consent dicabut",need};
 if(status.expiresAt&&Date.now()>Date.parse(status.expiresAt))return{ok:false,msg:"Verifikasi kedaluwarsa",need};
 return{ok:RANK[status.level||levelOf(status.checks)]>=RANK[need],need,level:status.level||levelOf(status.checks)}}
function completeCheck(status,kind,detail={}){status.checks=status.checks||{};status.consents=status.consents||{};status.history=status.history||[];
 status.checks[kind]={...detail,at:new Date().toISOString()};
 status.level=levelOf(status.checks);status.verifiedAt=new Date().toISOString();
 status.expiresAt=new Date(Date.now()+365*864e5).toISOString();
 status.token="cv_"+crypto.createHash("sha256").update(JSON.stringify(status.checks)+status.verifiedAt).digest("hex").slice(0,16);
 status.history.unshift({what:"Verifikasi "+kind,at:status.verifiedAt});return status}
module.exports={RANK,APPS,nikValid,maskNik,hashNik,levelOf,canAccess,completeCheck};
