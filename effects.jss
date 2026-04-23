function initEffects(){

  /* 🌸 PETALS */
  const layer=document.getElementById("petals");

  for(let i=0;i<40;i++){
    let p=document.createElement("div");
    p.className="petal";
    p.innerHTML="🌸";

    p.style.left=Math.random()*100+"vw";
    p.style.fontSize=(12+Math.random()*18)+"px";
    p.style.animationDuration=(4+Math.random()*6)+"s";
    p.style.animationDelay=Math.random()*5+"s";

    layer.appendChild(p);
  }

  /* 💫 CURSOR PARTICLES */
  document.addEventListener("mousemove",(e)=>{
    let p=document.createElement("div");
    p.className="particle";
    p.style.left=e.clientX+"px";
    p.style.top=e.clientY+"px";
    document.body.appendChild(p);
    setTimeout(()=>p.remove(),1500);
  });

}

/* 🌌 GALAXY TRANSITION */
function go(page){

  let overlay=document.createElement("div");

  overlay.style.position="fixed";
  overlay.style.top="0";
  overlay.style.left="0";
  overlay.style.width="100%";
  overlay.style.height="100%";
  overlay.style.background="radial-gradient(circle,#2a0f3d,#000)";
  overlay.style.zIndex="9999";
  overlay.style.opacity="0";
  overlay.style.transition="1s";

  document.body.appendChild(overlay);

  setTimeout(()=>overlay.style.opacity="1",10);

  setTimeout(()=>window.location=page,900);
}