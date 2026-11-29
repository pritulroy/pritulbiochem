"use strict";
/* ========= EDIT HERE ========= */
const CFG={wa:"8801981993881",messenger:"https://m.me/prituls.biochem",bkash:"01981993881",nagad:"01981993881",
 format:"Teaching format details are confirmed on WhatsApp before you enroll.",
 materials:"Course materials and support details are confirmed on WhatsApp before you enroll.",
 examInfo:["Number of examinations: confirmed before registration","Exam schedule: shared with registered students","Question format: shared with registered students","Evaluation and feedback: explained during registration","Registration: pay via the checkout, then confirm on WhatsApp or Messenger"],
 chapters:{c1:[],c2:[]} /* add chapter names, e.g. ["Qualitative Chemistry","Periodic Table"] */};
const FAQ=[
["Can I enroll in only one Chemistry paper?","Yes. 1st Paper and 2nd Paper are separate courses at ৳999 each (launch offer)."],
["Is there a combo offer?","Yes — both papers together are ৳1,499 instead of ৳1,998, saving ৳499. The exam batch combo is ৳299 instead of ৳398."],
["How can I pay?","Send Money via bKash or Nagad to 01981993881, or scan the official QR in the checkout. There is no automatic payment gateway."],
["How do I confirm my payment?","Fill in the details in the checkout, then send them to me on WhatsApp or Messenger for manual verification."],
["How will I receive course access?","After I verify your payment, I’ll send you course access instructions personally."],
["Do you provide online private tuition?","Yes, students from anywhere in Bangladesh can inquire. Contact for tuition details."],
["Do you provide offline tuition near Bashundhara?","Yes, in Bashundhara R/A and nearby residential areas, subject to availability."],
["Can O-Level and A-Level students contact you?","Yes. Submit the tuition inquiry form and I’ll reply with details."],
["Can I contact you before enrolling?","Of course. Message me on WhatsApp or Messenger with any question."]];
/* ============================= */
const P=[
{id:"c1",kind:"Complete Course",title:"HSC Chemistry 1st Paper",reg:3000,price:999,desc:"Concept-first preparation for HSC Chemistry 1st Paper, focused on understanding and exam-oriented practice.",who:"HSC students who want strong fundamentals in 1st Paper."},
{id:"c2",kind:"Complete Course",title:"HSC Chemistry 2nd Paper",reg:3000,price:999,desc:"Conceptual understanding, numerical problem-solving and reactions for HSC Chemistry 2nd Paper, with exam-oriented preparation.",who:"HSC students who want confidence in numericals and reactions."},
{id:"cc",kind:"Complete Course · Combo",title:"HSC Chemistry 1st + 2nd Paper Combo",reg:1998,price:1499,best:1,desc:"Both complete courses together — the smartest way to prepare for all of HSC Chemistry.",who:"HSC students preparing for both papers."},
{id:"e1",kind:"Exam Practice",exam:1,title:"Chemistry 1st Paper Exam Batch",reg:500,price:199,desc:"Exam practice for 1st Paper. Not the complete course."},
{id:"e2",kind:"Exam Practice",exam:1,title:"Chemistry 2nd Paper Exam Batch",reg:500,price:199,desc:"Exam practice for 2nd Paper. Not the complete course."},
{id:"e3",kind:"Exam Practice · Combo",exam:1,best:1,title:"Both Papers Exam Batch",reg:1000,price:299,desc:"Exam practice for both papers. Not the complete course."}];
const $=s=>document.querySelector(s),tk=n=>"৳"+n.toLocaleString("en-US"),el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const ul=a=>{const u=el("ul");a.forEach(i=>u.append(el("li",0,i)));return u};
const det=(t,n)=>{const d=el("details");d.append(el("summary",0,t),n);return d};
const syl=id=>{const a=id==="cc"?[...CFG.chapters.c1,...CFG.chapters.c2]:CFG.chapters[id]||[];return a.length?ul(a):el("p","mut","Ask on WhatsApp for the current chapter-wise outline.")};
function card(p){const c=el("article","card prod"+(p.best?" best":"")+(p.exam?" exam":""));
 c.append(el("span","tag",p.best?"★ Best Value · "+p.kind:p.kind),el("h3",0,p.title),el("p","mut",p.desc));
 const pr=el("div","pr"),b=el("b",0,tk(p.price)),s=el("s",0,tk(p.reg));pr.append(b,s);
 const sv=el("div","save","Launch offer · You save "+tk(p.reg-p.price));c.append(pr,sv);
 if(p.id==="cc"){c.append(el("p","mut","Individual prices: ৳999 + ৳999 = ৳1,998"))}
 if(p.exam){c.append(det("What’s included",ul(CFG.examInfo)))}else{
  c.append(det("Who should enroll",el("p","mut",p.who)),det("What you can expect to learn",ul(["Clear concepts instead of rote memorisation","Numerical problem-solving practice","Reactions explained step by step","Exam-oriented preparation (no guaranteed results)"])),
  det("Chapter-wise syllabus",syl(p.id)),det("Teaching format",el("p","mut",CFG.format)),det("Materials and support",el("p","mut",CFG.materials)))}
 const bt=el("button","btn","Enroll Now");bt.type="button";bt.addEventListener("click",()=>openCheckout(p));c.append(bt);return c}
P.forEach(p=>$(p.exam?"#examGrid":"#courseGrid").append(card(p)));
FAQ.forEach(([q,a])=>{const d=el("details");d.append(el("summary",0,q),el("p",0,a));$("#faqList").append(d)});$("#faqList").className="faq";
$("#yr").textContent=new Date().getFullYear();
/* nav */
const burger=$("#burger"),menu=$("#menu");
burger.addEventListener("click",()=>{const o=menu.classList.toggle("open");burger.setAttribute("aria-expanded",o)});
menu.addEventListener("click",e=>{if(e.target.tagName==="A"){menu.classList.remove("open");burger.setAttribute("aria-expanded","false")}});
/* helpers */
const wa=t=>"https://wa.me/"+CFG.wa+"?text="+encodeURIComponent(t);
async function copy(t,note,ok){try{await navigator.clipboard.writeText(t);note.textContent=ok}catch(e){note.textContent="Couldn’t copy automatically — please copy the message manually."}}
const val=f=>{if(!f.checkValidity()){f.reportValidity();return false}return true};
const fd=f=>Object.fromEntries([...new FormData(f)].map(([k,v])=>[k,String(v).trim()||"—"]));
/* checkout */
const dlg=$("#dlg"),eF=$("#eForm");let cur=null;
function openCheckout(p){cur=p;$("#dTitle").textContent="Enroll: "+p.title;
 const s=$("#sum");s.textContent="";const r=(a,b,c)=>{const d=el("div",c);d.append(el("span",0,a),el("span",0,b));s.append(d)};
 r("Course",p.title);r("Type",p.kind);r("Original price",tk(p.reg));r("Discounted price",tk(p.price));r("Total payable",tk(p.price),"tot");
 $("#bk").textContent=CFG.bkash;$("#ng").textContent=CFG.nagad;eF.course.value=p.title;$("#eNote").textContent="";dlg.showModal()}
dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});$("#dX").addEventListener("click",()=>dlg.close());
dlg.querySelectorAll("[data-copy]").forEach(b=>b.addEventListener("click",()=>{const n=b.dataset.copy==="bkash"?CFG.bkash:CFG.nagad;copy(n,$("#eNote"),"Number copied: "+n)}));
$("#qr").addEventListener("error",e=>{e.target.alt="QR image not found. Please add assets/payment-qr.png"});
const enrollMsg=()=>{const d=fd(eF);return `Hello Pritul,\n\nI have completed my enrollment payment.\n\nStudent Name: ${d.name}\nWhatsApp Number: ${d.phone}\nHSC Batch: ${d.batch}\nCollege: ${d.college}\nSelected Course: ${cur.title}\nCourse Price: ${tk(cur.price)}\nPayment Method: ${d.method}\nTransaction ID: ${d.trx}\nLast 3 Digits of Sender Number: ${d.last3}\n\nPlease verify my payment and guide me regarding course access.\n\nThank you.`};
$("#eWa").addEventListener("click",()=>{if(!val(eF))return;window.open(wa(enrollMsg()),"_blank","noopener");$("#eNote").textContent="WhatsApp opened with your details. Send the message to submit them for verification."});
$("#eMs").addEventListener("click",async()=>{if(!val(eF))return;await copy(enrollMsg(),$("#eNote"),"Message copied. Messenger is opening — paste it into the chat and press send.");window.open(CFG.messenger,"_blank","noopener")});
/* tuition */
const tF=$("#tForm"),SUB={SSC:["Biology","Chemistry","Biology and Chemistry"],HSC:["Chemistry"],"O-Level":["Chemistry"],"A-Level":["Chemistry"]};
tF.level.addEventListener("change",()=>{const l=tF.level.value,s=tF.subject;s.textContent="";(SUB[l]||[]).forEach(x=>s.append(new Option(x,x)));if(!l)s.append(new Option("Select level first",""));$("#paperL").hidden=l!=="HSC"});
tF.mode.addEventListener("change",()=>{$("#locL").hidden=tF.mode.value!=="Offline"});
let tMsg="";
tF.addEventListener("submit",e=>{e.preventDefault();if(!val(tF))return;const d=fd(tF),hsc=d.level==="HSC";
 tMsg=`Hello Pritul Roy,\n\nI am interested in private tuition.\n\nStudent Name: ${d.name}\nParent/Guardian: ${d.parent}\nClass/Level: ${d.level}\nSubject: ${d.subject}${hsc?"\nPaper: "+d.paper:""}\nCurriculum/Medium: ${d.medium}\nTuition Mode: ${d.mode}\nLocation: ${tF.mode.value==="Offline"?d.loc:"—"}\nPreferred Schedule: ${d.sched}\nPhone: ${d.phone}\nMessage: ${d.msg}\n\nPlease let me know your availability and further details.\n\nThank you.`;
 $("#tPre").textContent=tMsg;$("#tWa").href=wa(tMsg);$("#tSend").hidden=false;$("#tSend").scrollIntoView({behavior:"smooth",block:"nearest"})});
$("#tMs").addEventListener("click",async()=>{await copy(tMsg,$("#tNote"),"Message copied. Messenger is opening — paste it into the chat and press send.");window.open(CFG.messenger,"_blank","noopener")});

/* scroll reveal */
document.documentElement.classList.add("js");
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.08});
document.querySelectorAll("section .wrap > *, .prod").forEach(n=>{n.classList.add("rv");io.observe(n)});
