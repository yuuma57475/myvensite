document.addEventListener("DOMContentLoaded",function(){
  var links=document.querySelectorAll("a.link");
  links.forEach(function(a){
    a.addEventListener("mouseenter",function(){a.style.textDecoration="underline"});
    a.addEventListener("mouseleave",function(){a.style.textDecoration="none"});
  });
  document.body.classList.add("theme-xmas");
  var c=document.createElement("canvas");
  c.id="snow-canvas";
  document.body.appendChild(c);
  var ctx=c.getContext("2d");
  var flakes=[];
  var W,H;
  function resize(){W=window.innerWidth;H=window.innerHeight;c.width=W;c.height=H}
  resize();
  window.addEventListener("resize",resize);
  var count=Math.max(120,Math.floor(W*H/18000));
  for(var i=0;i<count;i++){
    flakes.push({x:Math.random()*W,y:Math.random()*H,r:1+Math.random()*2,s:0.4+Math.random()*1.2,d:Math.random()*1.5,a:0.6+Math.random()*0.4});
  }
  function tick(){
    ctx.clearRect(0,0,W,H);
    for(var i=0;i<flakes.length;i++){
      var f=flakes[i];
      f.y+=f.s;
      f.x+=Math.sin((f.y+f.d)*0.012)*0.6;
      if(f.y>H){f.y=-10;f.x=Math.random()*W}
      ctx.beginPath();
      ctx.arc(f.x,f.y,f.r,0,Math.PI*2);
      ctx.fillStyle="rgba(255,255,255,"+f.a+")";
      ctx.fill();
    }
    requestAnimationFrame(tick);
  }
  tick();
  var sel=[".hero-title",".hero-sub",".hero-actions",".contrast-card",".summary-item",".teaser-card",".page-hero h1",".section .container",".download-card",".footer-inner"];
  var nodes=[];
  sel.forEach(function(s){document.querySelectorAll(s).forEach(function(n){nodes.push(n)})});
  nodes.forEach(function(n){n.classList.add("reveal")});
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){e.target.classList.add("is-visible");io.unobserve(e.target)}
    });
  },{threshold:0.12,rootMargin:"0px 0px -10%"});
  nodes.forEach(function(n){io.observe(n)});
  var trigger=document.createElement("div");
  trigger.id="edge-hover-trigger";
  document.body.appendChild(trigger);
  var header=document.querySelector(".site-header");
  var closeTimer=null;
  var tip=document.createElement("div");
  tip.id="edge-tip";
  tip.textContent="右端にカーソルでメニュー";
  document.body.appendChild(tip);
  var open=function(){document.body.classList.add("sidebar-open");tip.style.opacity="0";tip.style.visibility="hidden"};
  var scheduleClose=function(){
    if(closeTimer) clearTimeout(closeTimer);
    closeTimer=setTimeout(function(){document.body.classList.remove("sidebar-open");tip.style.opacity="1";tip.style.visibility="visible"},260);
  };
  trigger.addEventListener("mouseenter",open);
  trigger.addEventListener("mouseleave",scheduleClose);
  if(header){
    header.addEventListener("mouseenter",function(){if(closeTimer) clearTimeout(closeTimer);open()});
    header.addEventListener("mouseleave",scheduleClose);
  }
  setTimeout(function(){tip.style.opacity="1";tip.style.visibility="visible"},600);
  var newsText="お知らせ: 現在は公式サイトのみ公開中です。クライアントのダウンロードは近日公開予定。準備が整い次第、ダウンロードページにて開始します。";
  var makeNews=function(cls){
    var wrap=document.createElement("div");
    wrap.className="site-news "+cls;
    var icon=document.createElement("div");
    icon.className="icon";
    icon.textContent="📰";
    var msg=document.createElement("div");
    msg.className="msg";
    msg.textContent=newsText;
    wrap.appendChild(icon);
    wrap.appendChild(msg);
    return wrap;
  };
  var isHome=location.pathname.endsWith("/")||location.pathname.endsWith("index.html");
  if(isHome){
    var actions=document.querySelector(".hero-actions");
    var target=document.querySelector(".hero-inner");
    var n=makeNews("site-news-home site-news-urgent");
    if(actions){actions.insertAdjacentElement("afterend",n)}else if(target){target.appendChild(n)}
  }else{
    var ph=document.querySelector(".page-hero .container");
    var sec=document.querySelector(".section .container");
    var n=makeNews("site-news-urgent");
    if(ph){ph.insertAdjacentElement("beforeend",n)}else if(sec){sec.insertAdjacentElement("afterbegin",n)}
  }
  if(location.pathname.endsWith("/download.html")||location.pathname.endsWith("download.html")){
    var params=new URLSearchParams(location.search);
    if(params.get("from")!=="cta"){location.href="index.html";return;}
    var isLocal=(location.hostname==="localhost"||location.hostname==="127.0.0.1"||location.host.indexOf(":8000")!==-1||location.hostname==="");
    var btns=document.querySelectorAll('a[data-check="download"]');
    var toast=document.getElementById("dl-toast");
    var show=function(msg){
      if(!toast)return;
      toast.textContent=msg;
      toast.style.display="block";
      setTimeout(function(){toast.style.display="none"},2200);
    };
    btns.forEach(function(b){
      b.addEventListener("click",function(e){
        e.preventDefault();
        var url=b.getAttribute("href");
        if(isLocal){show("まだ準備中です");return;}
        fetch(url,{method:"HEAD"}).then(function(r){
          if(r.ok){window.location.href=url;}else{show("まだ準備中です");}
        }).catch(function(){show("まだ準備中です");});
      });
    });
  }
});
