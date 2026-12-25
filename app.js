{
const CFG = window.APP_CONFIG || {};
const SB = (CFG.SUPABASE_URL || "").replace(/\/$/, ""), KEY = CFG.SUPABASE_KEY || "";
const API = SB && KEY;
const DEPT = (new URLSearchParams(location.search).get("d") || "1").replace(/[^\w-]/g, "").slice(0, 20) || "1";
const PWKEY = "adminPw_" + DEPT;
const T={
ko:{title:"열방 1부",subtitle:"출석 · 통계 · 주보",tAtt:"출석",tStu:"명단",tSta:"통계",tBul:"주보·공지",loading:"불러오는 중…",date:"모임 날짜",today:"오늘",add:"추가",newcomer:"새신자 이름 바로 추가",delMeet:"이 날짜 모임 삭제",name:"이름",note:"메모",search:"검색",stuHint:"‘쉼’으로 바꾸면 출석 화면에서 숨겨지고 기록은 그대로 남습니다.",r1:"최근 1개월",r3:"최근 3개월",r12:"1년",rAll:"전체",kAvg:"평균 출석",kMeet:"모임 횟수",kMax:"최다 출석",byMeet:"모임별 출석 인원",byPerson:"사람별 출석률",upload:"올리기",bulDateL:"날짜 (제목은 자동으로 붙습니다)",
bulName:(d)=>{const[y,m,dd]=d.split("-");return `${y}년 ${+m}월 ${+dd}일 주보`},pdfLoading:"주보 불러오는 중…",pdfErr:"미리보기를 표시할 수 없습니다. ‘열기’를 누르세요.",
of:(n)=>`/ ${n}명 출석`,noStu:"아직 명단이 없습니다. 아래에서 이름을 추가하세요.",active:"활동",rest:"쉼",del:"삭제",sure:"한 번 더 눌러 삭제",noMeet:"선택한 기간에 모임 기록이 없습니다.",miss:"최근 3번 연속 결석 — 연락해 보세요",times:(a,b)=>`${a}/${b}회`,open:"열기",noBul:"아직 올린 주보가 없습니다.",uploading:"올리는 중…",done:"올렸습니다",tooBig:"파일이 너무 큽니다 (20MB 이하)",saveErr:"저장하지 못했습니다: ",loadErr:"불러오지 못했습니다: ",noApi:"서버가 아직 설정되지 않았습니다 (config.js).",empty:"–",
adminBtn:"관리자",instT:"앱으로 설치",instS:"홈 화면에서 바로 열 수 있어요",instIos:"아래 공유 버튼 → ‘홈 화면에 추가’를 누르세요",instBtn:"설치",dutyTitle:"이번 주일 섬김",dutyNext:"다음 주",dutyEdit:"주일 섬김 정하기",dutyDate:"주일 날짜",dPrayer:"기도",dReading:"성경봉독",pwcTitle:"관리자 비밀번호 바꾸기",npw:"새 비밀번호 (숫자 4자리)",npw2:"새 비밀번호 확인",pwShort:"숫자 4자리를 입력하세요",pwLocked:"너무 많이 틀렸습니다. 15분 뒤에 다시 해 보세요.",pwMismatch:"두 비밀번호가 다릅니다",pwChanged:"비밀번호를 바꿨습니다. 다른 관리자에게도 알려 주세요.",birth:"생년월일",school:"학교",hometown:"고향",contact:"연락처",noInfo:"정보 없음 — 눌러서 입력",editStu:"학생 정보",activeL:"활동 중 (끄면 ‘쉼’)",group:"반",groupPh:"반 (예: 01반 · 장해동)",noGroup:"반 없음",dReadingS:"봉독",dOffering:"헌금",save:"저장",saved:"저장했습니다",noDuty:"아직 정해지지 않았습니다",logout:"로그아웃",pwTitle:"관리자 비밀번호",pwPh:"비밀번호",pwOk:"들어가기",pwCancel:"취소",pwWrong:"비밀번호가 맞지 않습니다",refresh:"새로고침"},
en:{title:"열방",subtitle:"Attendance · Stats · Bulletin",tAtt:"Attendance",tStu:"Members",tSta:"Stats",tBul:"Bulletin",loading:"Loading…",date:"Meeting date",today:"Today",add:"Add",newcomer:"Add a newcomer's name",delMeet:"Delete this meeting",name:"Name",note:"Note",search:"Search",stuHint:"",r1:"1 month",r3:"3 months",r12:"1 year",rAll:"All",kAvg:"Avg. attendance",kMeet:"Meetings",kMax:"Highest",byMeet:"Attendance per meeting",byPerson:"Attendance rate per person",upload:"Upload",bulDateL:"Date (the title is added automatically)",
bulName:(d)=>{const[y,m,dd]=d.split("-");return `Bulletin · ${new Date(+y,+m-1,+dd).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"})}`},pdfLoading:"Loading bulletin…",pdfErr:"Preview unavailable. Tap “Open”.",
of:(n)=>`/ ${n} present`,noStu:"No members yet. Add names below.",active:"Active",rest:"Paused",del:"Delete",sure:"Tap again to delete",noMeet:"No meetings in this period.",miss:"Missed the last 3 meetings — reach out",times:(a,b)=>`${a}/${b}`,open:"Open",noBul:"No bulletins yet.",uploading:"Uploading…",done:"Uploaded",tooBig:"File too large (max 20 MB)",saveErr:"Could not save: ",loadErr:"Could not load: ",noApi:"Server is not set up yet (config.js).",empty:"–",
adminBtn:"Admin",instT:"Install the app",instS:"Open it right from your home screen",instIos:"Tap Share below → “Add to Home Screen”",instBtn:"Install",dutyTitle:"This Sunday",dutyNext:"Next week",dutyEdit:"Set Sunday roles",dutyDate:"Sunday date",dPrayer:"Prayer",dReading:"Scripture",pwcTitle:"Change admin PIN",npw:"New PIN (4 digits)",npw2:"Confirm new password",pwShort:"Enter 4 digits",pwLocked:"Too many wrong tries. Try again in 15 minutes.",pwMismatch:"Passwords do not match",pwChanged:"Password changed. Let the other admins know.",birth:"Birthday",school:"School / work",hometown:"Hometown",contact:"Contact",noInfo:"No details — tap to add",editStu:"Member details",activeL:"Active (off = paused)",group:"Group",groupPh:"Group (e.g. 01 · Leader)",noGroup:"No group",dReadingS:"Scripture",dOffering:"Offering",save:"Save",saved:"Saved",noDuty:"Not assigned yet",logout:"Log out",pwTitle:"Admin PIN",pwPh:"Password",pwOk:"Enter",pwCancel:"Cancel",pwWrong:"Wrong password",refresh:"Refresh"},
zh:{title:"열방 1부",subtitle:"点名 · 统计 · 周报",tAtt:"点名",tStu:"名单",tSta:"统计",tBul:"周报·公告",loading:"加载中…",date:"聚会日期",today:"今天",add:"添加",newcomer:"直接添加新朋友姓名",delMeet:"删除这天的聚会",name:"姓名",note:"备注",search:"搜索",stuHint:"改为“暂停”后，点名页面不再显示，记录仍会保留。",r1:"最近1个月",r3:"最近3个月",r12:"1年",rAll:"全部",kAvg:"平均出席",kMeet:"聚会次数",kMax:"最多出席",byMeet:"每次聚会出席人数",byPerson:"个人出席率",upload:"上传",bulDateL:"日期（标题自动生成）",
bulName:(d)=>{const[y,m,dd]=d.split("-");return `${y}年${+m}月${+dd}日 周报`},pdfLoading:"周报加载中…",pdfErr:"无法显示预览，请点“打开”。",
of:(n)=>`/ ${n}人 出席`,noStu:"还没有名单，请在下面添加姓名。",active:"活跃",rest:"暂停",del:"删除",sure:"再点一次删除",noMeet:"所选时间内没有聚会记录。",miss:"最近连续3次缺席 — 请联系关心",times:(a,b)=>`${a}/${b}次`,open:"打开",noBul:"还没有上传周报。",uploading:"上传中…",done:"已上传",tooBig:"文件太大（20MB以内）",saveErr:"保存失败：",loadErr:"加载失败：",noApi:"尚未设置服务器地址（config.js）。",empty:"–",
adminBtn:"管理员",instT:"安装到手机",instS:"可以从主屏幕直接打开",instIos:"点下方“分享” → “添加到主屏幕”",instBtn:"安装",dutyTitle:"本主日服事",dutyNext:"下周",dutyEdit:"安排主日服事",dutyDate:"主日日期",dPrayer:"祷告",dReading:"读经",pwcTitle:"修改管理员密码",npw:"新密码（4位数字）",npw2:"确认新密码",pwShort:"请输入4位数字",pwLocked:"错误次数过多，请15分钟后再试。",pwMismatch:"两次密码不一致",pwChanged:"密码已修改，请告知其他管理员。",birth:"出生日期",school:"学校",hometown:"家乡",contact:"联系方式（电话·微信）",noInfo:"暂无信息 — 点击填写",editStu:"学生信息",activeL:"活跃（关闭为“暂停”）",group:"小组",groupPh:"小组（例：01반 · 장해동）",noGroup:"未分组",dReadingS:"读经",dOffering:"奉献",save:"保存",saved:"已保存",noDuty:"尚未安排",logout:"退出",pwTitle:"管理员密码",pwPh:"密码",pwOk:"进入",pwCancel:"取消",pwWrong:"密码不正确",refresh:"刷新"}};

let L="ko";try{L=localStorage.getItem("lang")||"ko"}catch(e){}
let L2="en";try{L2=localStorage.getItem("lang2_"+((new URLSearchParams(location.search).get("d"))||"1"))||((new URLSearchParams(location.search).get("d")||"1")==="1"?"zh":"en")}catch(e){}
if(L!=="ko"&&L!==L2)L="ko";
function setLangs(langs){
  const l2=(Array.isArray(langs)?langs:[]).find(x=>x!=="ko"&&T[x]);if(!l2||l2===L2)return;
  L2=l2;try{localStorage.setItem("lang2_"+DEPT,L2)}catch(e){}
  if(L!=="ko"&&L!==L2)L="ko";
  $("lz").textContent=L2==="zh"?"中":L2.toUpperCase();$("lz").setAttribute("aria-label",L2==="zh"?"中文":"English");$("lz").title=$("lz").getAttribute("aria-label");
  applyLang();
}
let PW="";try{PW=localStorage.getItem(PWKEY)||""}catch(e){}
const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const t=k=>T[L][k];
const pad=n=>String(n).padStart(2,"0");
const localDate=(d=new Date())=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const fmtDate=s=>{const[y,m,d]=s.split("-");return L==="ko"?`${+m}월 ${+d}일`:L==="zh"?`${+m}月${+d}日`:new Date(+y,+m-1,+d).toLocaleDateString("en-US",{month:"short",day:"numeric"})};
const uid=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,6);

const S={students:new Map(),meetings:new Set(),att:new Set(),bul:new Map(),duty:new Map()};
let tab="bul",range=3,admin=false;
$("date").value=localDate();$("bulDate").value=localDate();

function status(msg,err){const s=$("status");s.textContent=msg||"";s.className=err?"err":"";s.hidden=!msg}

/* ---------- API ---------- */
async function rpc(fn,args){
  const res=await fetch(SB+"/rest/v1/rpc/"+fn,{method:"POST",headers:{apikey:KEY,"Content-Type":"application/json"},body:JSON.stringify(args)});
  const txt=await res.text();let j=null;try{j=txt?JSON.parse(txt):null}catch(e){}
  if(!res.ok)throw new Error((j&&j.message)||("HTTP "+res.status));
  return j;
}
async function edge(fd){
  fd.append("dept",DEPT);fd.append("pw",PW);
  const res=await fetch(SB+"/functions/v1/church-bulletin",{method:"POST",headers:{apikey:KEY},body:fd});
  const j=await res.json().catch(()=>({}));
  if(!res.ok||j.error)throw new Error(j.error||("HTTP "+res.status));
  return j;
}
const A=(o={})=>Object.assign({p_dept:DEPT,p_pw:PW},o);
async function api(action,d={}){
  if(!API)throw new Error(t("noApi"));
  switch(action){
    case"bulletins":return await rpc("ch_public",{p_dept:DEPT});
    case"login":return{admin:!!(await rpc("ch_login",A()))};
    case"all":return await rpc("ch_all",A());
    case"mark":return rpc("ch_mark",A({p_date:d.date,p_sid:d.sid,p_present:!!d.present}));
    case"saveStudent":return rpc("ch_save_student",A({p_s:d.student}));
    case"deleteStudent":return rpc("ch_delete_student",A({p_id:d.id}));
    case"deleteMeeting":return rpc("ch_delete_meeting",A({p_date:d.date}));
    case"setDuty":return rpc("ch_set_duty",A({p_date:d.duty.date,p_prayer:d.duty.prayer,p_reading:d.duty.reading,p_offering:d.duty.offering}));
    case"changePw":return rpc("ch_change_pw",{p_dept:DEPT,p_old:PW,p_new:d.pw});
    case"deleteBulletin":{const fd=new FormData();fd.append("action","delete");fd.append("id",d.id);return edge(fd)}
  }
  throw new Error("unknown action");
}
const pubUrl=p=>SB+"/storage/v1/object/public/church-bulletins/"+String(p).split("/").map(encodeURIComponent).join("/");
let loading=true;
function setName(n){if(!n)return;T.ko.title=n;T.zh.title=n;T.en.title=n;$("h1t").textContent=n;document.title=n}
async function save(action,data){try{await api(action,data);status("")}catch(e){status(t("saveErr")+e.message,true);load()}}

async function load(){
  $("topbar").classList.add("on");
  try{
    if(admin){
      const j=await api("all");setName(j.name);setLangs(j.langs);
      S.students=new Map(j.students.map(s=>[s.id,s]));
      S.meetings=new Set(j.meetings);
      S.att=new Set(j.attendance.map(a=>a.date+"__"+a.sid));
      S.bul=new Map(j.bulletins.map(b=>[b.id,b]));
      S.duty=new Map((j.duties||[]).map(d=>[d.date,d]));
    }else{
      const j=await api("bulletins");setName(j.name);setLangs(j.langs);
      S.bul=new Map(j.bulletins.map(b=>[b.id,b]));
      S.duty=new Map((j.duties||[]).map(d=>[d.date,d]));
    }
    status("");
  }catch(e){status(t("loadErr")+e.message,true)}
  loading=false;$("topbar").classList.remove("on");
  render();
}

/* ---------- Language / role ---------- */
function applyLang(){
  document.documentElement.lang={ko:"ko",zh:"zh-CN",en:"en"}[L];document.body.classList.toggle("zh",L==="zh");
  document.querySelectorAll("[data-i]").forEach(e=>{const v=t(e.dataset.i);if(typeof v==="string")e.textContent=v});
  document.querySelectorAll("[data-ph]").forEach(e=>e.placeholder=t(e.dataset.ph));
  $("lk").setAttribute("aria-pressed",L==="ko");$("lz").setAttribute("aria-pressed",L===L2);
  setAdminBtn();
  document.title=t("title");render();
}
$("lk").onclick=()=>{L="ko";try{localStorage.setItem("lang",L)}catch(e){}applyLang()};
$("lz").onclick=()=>{L=L2;try{localStorage.setItem("lang",L)}catch(e){}applyLang()};

const LOCK='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',UNLOCK='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.5-2"/></svg>';
function setAdminBtn(){const b=$("adminBtn");b.innerHTML=admin?UNLOCK:LOCK;b.classList.toggle("on",admin);const l=admin?t("logout"):t("adminBtn");b.setAttribute("aria-label",l);b.title=l}
function applyRole(){
  document.querySelector("nav").hidden=!admin;
  $("bulForm").hidden=!admin;$("dutyForm").hidden=!admin;
  setAdminBtn();
  if(!admin&&tab!=="bul")go("bul");
}
function go(name){tab=name;document.querySelectorAll("nav button").forEach(x=>x.setAttribute("aria-selected",x.dataset.tab===name));document.querySelectorAll("section").forEach(s=>s.hidden=s.id!==name);render()}
document.querySelectorAll("nav button").forEach(b=>b.onclick=()=>go(b.dataset.tab));

$("adminBtn").onclick=()=>{
  if(admin){admin=false;PW="";try{localStorage.removeItem(PWKEY)}catch(e){}S.students.clear();S.meetings.clear();S.att.clear();applyRole();render();return}
  $("pwMsg").textContent="";$("pwInput").value="";drawPin();$("pwDlg").hidden=false;$("pwInput").focus();
};
function drawPin(){const v=$("pwInput").value;[...$("pinBox").querySelectorAll("span")].forEach((b,i)=>{b.classList.toggle("f",i<v.length);b.classList.toggle("cur",i===Math.min(v.length,3)&&document.activeElement===$("pwInput"))})}
$("pwInput").addEventListener("input",()=>{const el=$("pwInput");el.value=el.value.replace(/\D/g,"").slice(0,4);$("pwMsg").textContent="";drawPin();if(el.value.length===4)$("pwForm").requestSubmit()});
$("pwInput").addEventListener("focus",drawPin);$("pwInput").addEventListener("blur",drawPin);
let pinBusy=false;
$("pwCancel").onclick=()=>{$("pwDlg").hidden=true};
$("pwForm").onsubmit=async e=>{
  e.preventDefault();if(pinBusy)return;PW=$("pwInput").value;
  if(!/^\d{4}$/.test(PW)){PW="";$("pwInput").focus();return}
  pinBusy=true;$("topbar").classList.add("on");
  try{const j=await api("login");if(!j.admin)throw new Error(t("pwWrong"));
    admin=true;try{localStorage.setItem(PWKEY,PW)}catch(_){}
    $("pwDlg").hidden=true;loading=true;applyRole();go("att");load().then(fillDutyForm);
  }catch(err){PW="";const m=/too many/.test(err.message||"")?t("pwLocked"):t("pwWrong");$("pwMsg").textContent=m;
    const bx=$("pinBox");bx.classList.remove("bad");void bx.offsetWidth;bx.classList.add("bad");$("pwInput").value="";drawPin();$("pwInput").focus()}
  pinBusy=false;$("topbar").classList.remove("on");
};

/* ---------- Attendance ---------- */
const sortedStudents=()=>[...S.students.values()].sort((a,b)=>grpKey(a).localeCompare(grpKey(b),"ko")||a.name.localeCompare(b.name,"ko"));
const NOGRP="\uffff";
const grpKey=s=>(s.group||"").trim()||NOGRP;
function grouped(list){const m=new Map();for(const s of list){const k=grpKey(s);if(!m.has(k))m.set(k,[]);m.get(k).push(s)}return [...m.entries()].sort((a,b)=>a[0].localeCompare(b[0],"ko"))}
function grpHead(k,extra){let num="",lead=k===NOGRP?t("noGroup"):k;const mm=lead.match(/^(\d+)\s*반\s*[·.\-]?\s*(.*)$/);if(mm){num=mm[1];lead=mm[2]||""}
  return `<div class="gh">${num?`<span class="gn">${esc(num)}</span>`:""}<span class="gl">${esc(lead)}</span>${extra?`<span class="gc">${extra}</span>`:""}</div>`}
const allGroups=()=>[...new Set([...S.students.values()].map(s=>(s.group||"").trim()).filter(Boolean))].sort((a,b)=>a.localeCompare(b,"ko"));

const isPresent=(date,sid)=>S.att.has(date+"__"+sid);
function renderAtt(){
  if(loading){$("cnt").textContent="–";$("cntOf").textContent="";$("roll").innerHTML=[1,2].map(()=>`<li class="grp skc">${SK(4)}</li>`).join("");return}
  const date=$("date").value||localDate();
  const list=sortedStudents().filter(s=>s.active!==false||isPresent(date,s.id));
  const n=list.filter(s=>isPresent(date,s.id)).length;
  $("cnt").textContent=n;$("cntOf").textContent=t("of")(list.length);
  $("roll").innerHTML=list.length?grouped(list).map(([k,ss])=>`<li class="grp">${grpHead(k,`${ss.filter(s=>isPresent(date,s.id)).length}/${ss.length}`)}<ul>${ss.map(s=>`<li><button data-sid="${esc(s.id)}" aria-pressed="${isPresent(date,s.id)}"><span class="dot">✓</span><span><span class="nm">${esc(s.name)}</span>${s.note?`<span class="nt">${esc(s.note)}</span>`:""}</span></button></li>`).join("")}</ul></li>`).join(""):`<li class="empty">${esc(t("noStu"))}</li>`;
  $("delMeet").hidden=!(S.meetings.has(date)&&n===0);
}
$("roll").onclick=e=>{
  if(!admin)return;
  const b=e.target.closest("button[data-sid]");if(!b)return;
  const sid=b.dataset.sid,date=$("date").value||localDate(),key=date+"__"+sid,on=!isPresent(date,sid);
  if(on){S.att.add(key);S.meetings.add(date)}else S.att.delete(key);
  renderAtt();save("mark",{date,sid,present:on});
};
$("date").onchange=renderAtt;
$("today").onclick=()=>{$("date").value=localDate();renderAtt()};
$("delMeet").onclick=()=>{const d=$("date").value;S.meetings.delete(d);renderAtt();save("deleteMeeting",{date:d})};
async function addStudent(name,note,markDate,group){
  name=name.trim();if(!name)return;
  const s={id:uid("s_"),name,note:(note||"").trim(),active:true,since:localDate(),group:(group||"").trim(),birth:"",school:"",hometown:"",contact:""};
  S.students.set(s.id,s);
  if(markDate){S.att.add(markDate+"__"+s.id);S.meetings.add(markDate)}
  render();
  await save("saveStudent",{student:s});
  if(markDate)await save("mark",{date:markDate,sid:s.id,present:true});
}
$("quickForm").onsubmit=e=>{e.preventDefault();addStudent($("quickName").value,"",$("date").value||localDate());$("quickName").value=""};

/* ---------- Students ---------- */
const PF=["birth","school","hometown","contact"];
const age=b=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(b||""))return"";const[y,m,d]=b.split("-").map(Number),n=new Date();let a=n.getFullYear()-y;if(n.getMonth()+1<m||(n.getMonth()+1===m&&n.getDate()<d))a--;return a};
const fmtBirth=b=>{if(!b)return"";const a=age(b);const[y,m,d]=b.split("-");return (L==="zh"?`${+m}月${+d}日`:`${+m}/${+d}`)+(a!==""?` (${a})`:"")};
function renderStu(){
  if(loading){$("stuList").innerHTML=`<li class="skc">${SK(6)}</li>`;return}
  const q=$("stuSearch").value.trim().toLowerCase();
  const list=sortedStudents().filter(s=>!q||[s.name,s.note,s.school,s.hometown,s.contact,s.group].join(" ").toLowerCase().includes(q));
  $("stuList").innerHTML=list.length?grouped(list).map(([k,ss])=>`<li class="lh">${grpHead(k,ss.length+"")}</li>`+ss.map(s=>{const sub=[s.school,s.hometown,fmtBirth(s.birth)].filter(Boolean).join(" · ");return `<li class="${s.active===false?"off":""}"><button type="button" class="srow" data-sid="${esc(s.id)}"><span class="grow"><span class="nm">${esc(s.name)}</span>${sub?`<span class="nt">${esc(sub)}</span>`:`<span class="nt dim">${esc(t("noInfo"))}</span>`}</span>${s.active===false?`<span class="tag">${esc(t("rest"))}</span>`:""}<span class="chev" aria-hidden="true">›</span></button></li>`}).join("")).join(""):`<li class="empty" style="display:block">${esc(t("noStu"))}</li>`;
  $("grpNames").innerHTML=allGroups().map(g=>`<option value="${esc(g)}">`).join("");
}
let editId=null,pendingDel=false;
function openStu(id){
  const s=S.students.get(id);if(!s)return;editId=id;pendingDel=false;
  $("pName").value=s.name||"";$("pGroup").value=s.group||"";$("pNote").value=s.note||"";
  PF.forEach(f=>$("p_"+f).value=s[f]||"");
  $("pActive").checked=s.active!==false;$("pDel").textContent=t("del");$("pDel").classList.remove("danger");
  $("stuDlg").hidden=false;$("pName").focus();
}
$("stuList").onclick=e=>{const b=e.target.closest("button.srow");if(b)openStu(b.dataset.sid)};
$("pCancel").onclick=()=>{$("stuDlg").hidden=true;editId=null};
$("stuDlg").onclick=e=>{if(e.target.id==="stuDlg"){$("stuDlg").hidden=true;editId=null}};
$("pDel").onclick=()=>{
  if(!editId)return;
  if(!pendingDel){pendingDel=true;$("pDel").textContent=t("sure");$("pDel").classList.add("danger");return}
  const id=editId;S.students.delete(id);$("stuDlg").hidden=true;editId=null;render();save("deleteStudent",{id});
};
$("stuEdit").onsubmit=e=>{
  e.preventDefault();const s=S.students.get(editId);if(!s)return;
  const name=$("pName").value.trim();if(!name)return;
  Object.assign(s,{name,group:$("pGroup").value.trim(),note:$("pNote").value.trim(),active:$("pActive").checked});
  PF.forEach(f=>s[f]=$("p_"+f).value.trim());
  $("stuDlg").hidden=true;editId=null;render();save("saveStudent",{student:s});
};
$("stuForm").onsubmit=e=>{e.preventDefault();addStudent($("stuName").value,"",null,$("stuGroup").value);$("stuName").value=""};
$("stuSearch").oninput=renderStu;
$("pwChange").onsubmit=async e=>{
  e.preventDefault();const a=$("npw1").value,b=$("npw2").value;
  if(!/^\d{4}$/.test(a)){$("pwcMsg").textContent=t("pwShort");return}
  if(a!==b){$("pwcMsg").textContent=t("pwMismatch");return}
  try{await api("changePw",{pw:a});PW=a;try{localStorage.setItem(PWKEY,PW)}catch(_){}$("npw1").value=$("npw2").value="";$("pwcMsg").textContent=t("pwChanged")}
  catch(err){$("pwcMsg").textContent=t("saveErr")+err.message}
};

/* ---------- Stats ---------- */
$("range").onclick=e=>{const b=e.target.closest("button[data-r]");if(!b)return;range=+b.dataset.r;$("range").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));renderSta()};
function renderSta(){
  if(loading){$("meetBars").innerHTML=SK(5);$("personBars").innerHTML="";return}
  let from="0000";if(range){const d=new Date();d.setMonth(d.getMonth()-range);from=localDate(d)}
  const today=localDate();
  const meets=[...S.meetings].filter(d=>d>=from&&d<=today).sort();
  const cnt=d=>{let n=0;for(const s of S.students.keys())if(isPresent(d,s))n++;return n};
  const counts=meets.map(d=>[d,cnt(d)]);
  const max=Math.max(1,...counts.map(c=>c[1]));
  $("kMeet").textContent=meets.length||t("empty");
  $("kAvg").textContent=meets.length?(counts.reduce((a,c)=>a+c[1],0)/meets.length).toFixed(1):t("empty");
  $("kMax").textContent=meets.length?max:t("empty");
  if(!meets.length){$("meetBars").innerHTML=`<div class="empty">${esc(t("noMeet"))}</div>`;$("personBars").innerHTML="";$("missBox").innerHTML="";return}
  $("meetBars").innerHTML=counts.slice().reverse().slice(0,20).map(([d,n])=>`<div class="br"><span class="lb">${esc(fmtDate(d))}</span><span class="tr"><span class="fl" style="display:block;width:${n/max*100}%"></span></span><span class="v">${n}</span></div>`).join("");
  const rows=sortedStudents().map(s=>{const m=meets.filter(d=>!s.since||d>=s.since||isPresent(d,s.id));const p=m.filter(d=>isPresent(d,s.id)).length;return{s,p,m:m.length,r:m.length?p/m.length:0}}).filter(x=>x.m>0&&(x.s.active!==false||x.p>0)).sort((a,b)=>b.r-a.r||b.p-a.p);
  $("personBars").innerHTML=rows.map(x=>`<div class="br person ${x.r<.5?"low":""}"><span class="lb">${esc(x.s.name)}</span><span class="tr"><span class="fl" style="display:block;width:${x.r*100}%"></span></span><span class="v">${Math.round(x.r*100)}% · ${esc(t("times")(x.p,x.m))}</span></div>`).join("");
  const last3=[...S.meetings].filter(d=>d<=today).sort().slice(-3);
  const missing=last3.length===3?sortedStudents().filter(s=>s.active!==false&&(!s.since||s.since<=last3[0])&&last3.every(d=>!isPresent(d,s.id))):[];
  $("missBox").innerHTML=missing.length?`<div class="warn"><b>${esc(t("miss"))}</b><div class="chips">${missing.map(s=>`<span>${esc(s.name)}</span>`).join("")}</div></div>`:"";
}

/* ---------- Bulletins ---------- */
let pendingBul=null;

const sunday=(add=0)=>{const d=new Date();d.setDate(d.getDate()+((7-d.getDay())%7)+add*7);return localDate(d)};
function fillDutyForm(){const d=S.duty.get($("dutyDate").value)||{};$("dPrayer").value=d.prayer||"";$("dReading").value=d.reading||"";$("dOffering").value=d.offering||""}
function renderDuty(){
  const cur=sunday(0),nx=sunday(1),d=S.duty.get(cur)||{},n=S.duty.get(nx);
  const cell=(k,v)=>`<div><dt>${esc(t(k))}</dt><dd>${esc(v||"–")}</dd></div>`;
  $("dutyBox").innerHTML=`<div class="hd"><h2>${esc(t("dutyTitle"))}</h2><div class="when">${esc(fmtDate(cur))}${S.duty.has(cur)?"":" · "+esc(t("noDuty"))}</div></div><dl>${cell("dPrayer",d.prayer)}${cell("dReading",d.reading)}${cell("dOffering",d.offering)}</dl>${n?`<div class="next"><b>${esc(t("dutyNext"))} · ${esc(fmtDate(nx))}</b><ul>${[["dPrayer",n.prayer],["dReading",n.reading],["dOffering",n.offering]].map(([k,v])=>`<li><span>${esc(t(k))}</span><strong>${esc(v||"–")}</strong></li>`).join("")}</ul></div>`:""}`;
  if(admin){
    $("stuNames").innerHTML=sortedStudents().map(s=>`<option value="${esc(s.name)}">`).join("");
    const up=[...S.duty.values()].filter(x=>x.date>=cur).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,8);
    $("sched").innerHTML=up.map(x=>`<li><button type="button" data-d="${esc(x.date)}"><b>${esc(fmtDate(x.date))}</b><span>${esc([x.prayer,x.reading,x.offering].map(v=>v||"–").join(" · "))}</span></button></li>`).join("");
  }
}
$("dutyDate").value=sunday(0);
$("dutyDate").onchange=fillDutyForm;
$("sched").onclick=e=>{const b=e.target.closest("button[data-d]");if(!b)return;$("dutyDate").value=b.dataset.d;fillDutyForm();$("dutyForm").scrollIntoView({behavior:"smooth",block:"start"})};
$("dutyForm").onsubmit=async e=>{
  e.preventDefault();if(!admin)return;
  const d={date:$("dutyDate").value||sunday(0),prayer:$("dPrayer").value.trim(),reading:$("dReading").value.trim(),offering:$("dOffering").value.trim()};
  if(d.prayer||d.reading||d.offering)S.duty.set(d.date,d);else S.duty.delete(d.date);
  renderDuty();await save("setDuty",{duty:d});status(t("saved"));setTimeout(()=>status(""),1500);
};
const SK=n=>Array.from({length:n},()=>'<span class="sk"></span>').join("");
function renderBul(){
  if(loading){$("dutyBox").innerHTML=`<div class="skw">${SK(1)}<div class="sk3">${SK(3)}</div></div>`;$("bulList").innerHTML=`<li class="skc">${SK(3)}</li>`;return}
  renderDuty();
  const list=[...S.bul.values()].sort((a,b)=>(b.date||"").localeCompare(a.date||"")||(+b.at||0)-(+a.at||0));
  $("bulList").innerHTML=list.length?list.map(b=>`<li><div class="pages" data-bid="${esc(b.id)}"><div class="ld">${esc(t("pdfLoading"))}</div></div><div class="row"><div class="grow"><div class="t">${esc(b.date?t("bulName")(b.date):b.file)}</div>${b.file?`<div class="d">${esc(b.file)}</div>`:""}</div><div class="acts"><a class="btn" href="${pubUrl(b.path)}" target="_blank" rel="noopener">${esc(t("open"))}</a>${admin?`<button class="iconbtn${pendingBul===b.id?" danger":""}" data-del="${esc(b.id)}">${esc(pendingBul===b.id?t("sure"):t("del"))}</button>`:""}</div></div></li>`).join(""):`<li class="empty">${esc(t("noBul"))}</li>`;
  document.querySelectorAll(".pages[data-bid]").forEach(showFile);
}
$("bulForm").onsubmit=async e=>{
  e.preventDefault();const f=$("bulFile").files[0];if(!f||!admin)return;
  if(f.size>20*1024*1024){$("bulMsg").textContent=t("tooBig");return}
  $("bulBtn").disabled=true;$("bulMsg").textContent=t("uploading");
  try{
    const fd=new FormData();fd.append("action","upload");fd.append("date",$("bulDate").value||localDate());fd.append("file",f,f.name);
    const j=await edge(fd);
    S.bul.set(j.bulletin.id,j.bulletin);
    $("bulFile").value="";$("bulDate").value=localDate();$("bulMsg").textContent=t("done");renderBul();
  }catch(err){$("bulMsg").textContent=t("saveErr")+err.message}
  $("bulBtn").disabled=false;
};
$("bulList").onclick=e=>{
  if(!admin)return;
  const b=e.target.closest("button[data-del]");if(!b)return;const it=S.bul.get(b.dataset.del);if(!it)return;
  if(pendingBul!==it.id){pendingBul=it.id;renderBul();return}
  pendingBul=null;S.bul.delete(it.id);renderBul();save("deleteBulletin",{id:it.id});
};

/* file preview: images and every PDF page, full width */
const fileCache=new Map();let pdfLib=null;
function loadScript(src){return new Promise((ok,no)=>{const sc=document.createElement("script");sc.src=src;sc.onload=ok;sc.onerror=no;document.head.appendChild(sc)})}
function getPdfLib(){
  if(!pdfLib){const B="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/";
    pdfLib=loadScript(B+"pdf.min.js").then(()=>{const P=window.pdfjsLib;P.GlobalWorkerOptions.workerSrc=B+"pdf.worker.min.js";return P})}
  return pdfLib;
}
async function buildPreview(id,width){
  const b=S.bul.get(id);if(!b)throw new Error("gone");
  if(/^image\//.test(b.type)){const img=new Image();img.alt="";img.decoding="async";img.src=pubUrl(b.path);await img.decode().catch(()=>{});return[img]}
  const bytes=new Uint8Array(await (await fetch(pubUrl(b.path))).arrayBuffer());
  const P=await getPdfLib();
  const doc=await P.getDocument({data:bytes}).promise;
  const out=[],dpr=Math.min(window.devicePixelRatio||1,2);
  for(let i=1;i<=Math.min(doc.numPages,30);i++){
    const pg=await doc.getPage(i),v0=pg.getViewport({scale:1});
    const vp=pg.getViewport({scale:Math.max(width,320)*dpr/v0.width});
    const c=document.createElement("canvas");c.width=Math.round(vp.width);c.height=Math.round(vp.height);
    await pg.render({canvasContext:c.getContext("2d"),viewport:vp}).promise;out.push(c);
  }
  return out;
}
function showFile(box){
  const id=box.dataset.bid;
  if(!fileCache.has(id))fileCache.set(id,buildPreview(id,box.clientWidth||600));
  fileCache.get(id).then(els=>{if(box.isConnected)box.replaceChildren(...els)}).catch(()=>{fileCache.delete(id);const l=box.querySelector(".ld");if(l)l.textContent=t("pdfErr")});
}

function render(){if(tab==="att")renderAtt();else if(tab==="stu")renderStu();else if(tab==="sta")renderSta();else renderBul()}

/* ---------- install as app ---------- */
{
  const standalone=matchMedia("(display-mode: standalone)").matches||navigator.standalone;
  const ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
  let dismissed=false;try{dismissed=localStorage.getItem("instX")==="1"}catch(e){}
  let deferred=null;
  const show=mode=>{if(standalone||dismissed)return;
    $("instT").textContent=t("instT");$("instS").textContent=mode==="ios"?t("instIos"):t("instS");
    $("instBtn").hidden=mode==="ios";$("instBtn").textContent=t("instBtn");$("inst").hidden=false};
  addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferred=e;show("prompt")});
  $("instBtn").onclick=async()=>{if(!deferred)return;deferred.prompt();await deferred.userChoice.catch(()=>{});deferred=null;$("inst").hidden=true};
  $("instX").onclick=()=>{$("inst").hidden=true;try{localStorage.setItem("instX","1")}catch(e){}};
  addEventListener("appinstalled",()=>{$("inst").hidden=true});
  if(ios&&!standalone)setTimeout(()=>show("ios"),1500);
  if("serviceWorker" in navigator&&location.protocol==="https:")navigator.serviceWorker.register("sw.js").catch(()=>{});
}
/* ---------- start ---------- */
if(/^\d+$/.test(DEPT))setName(`열방 ${DEPT}부`);
$("lz").textContent=L2==="zh"?"中":L2.toUpperCase();
applyLang();applyRole();
if(!API){status(t("noApi"),true)}
else{
  render();
  (async()=>{
    if(PW){try{const j=await api("login");admin=!!j.admin}catch(e){admin=false}
      if(!admin){PW="";try{localStorage.removeItem(PWKEY)}catch(e){}}}
    applyRole();if(admin)go("att");
    await load();fillDutyForm();
  })();
  addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")load()});
}
}
