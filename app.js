/* Điều hướng riêng của app Đảo Toán 4 (tách từ «Học vui cùng học sinh lớp 4») */
function viewHome(){ if(typeof mStop==="function")mStop(); stopTick(); viewToan(); const b=document.querySelector(".top .back"); if(b) b.style.visibility="hidden"; }
function route(){
  const h=location.hash.slice(1)||"home", [name,...rest]=h.split("&"), p={};
  rest.forEach(kv=>{const [k,v]=kv.split("=");p[k]=decodeURIComponent(v||"");});
  STILL=p.chup==="1"; SEED=7; if(!name.startsWith("thi-lam")&&!name.startsWith("tthi-lam")&&!name.startsWith("vthi-lam")) stopTick(); if(name!=="mchoi") mStop(); document.body.classList.toggle("still",STILL);
  if(!STILL&&"speechSynthesis" in window) try{speechSynthesis.cancel()}catch(e){}
  window.scrollTo(0,0);
  const u=+p.u||1;
  switch(name){
    case"toan":return viewToan();
    case"chude":return viewChuDe(p.c);
    case"mchoi":mStart(p.c,p.g||"mc"); if(p.chon!=null){document.querySelectorAll(".aopt,.dsb")[+p.chon]?.click();} if(p.go){for(const ch of p.go.split(""))document.querySelector(`.key[data-key="${ch}"]`)?.click(); document.getElementById("chk")?.click();} return;
    case"m-kq":return viewMResult(p);
    case"tthi":return viewTExams();
    case"tthi-lam":startTExam(p.e); if(p.q){TX.i=Math.min(+p.q,19); renderTExam();} return;
    case"tthi-kq":return viewTExamResult(p);
    default:return viewHome();
  }
}
addEventListener("hashchange",route);
route();
