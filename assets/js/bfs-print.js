/* BFS 결과 인쇄·PDF 전용 리포트 (A4 2쪽). 화면에는 보이지 않고 인쇄할 때만 나타납니다. */
(function(){
  var AREA={left:{c:'#0A5BD8',bg:'#E8F1FF'},right:{c:'#7A22C9',bg:'#F4E9FF'},whole:{c:'#00875A',bg:'#E4F7EE'},control:{c:'#E25C00',bg:'#FFF0E2'}};
  var CSS=[
  '#bfsPrint{display:none}',
  '@media print{',
  '@page{size:A4 portrait;margin:8mm}',
  '*{-webkit-print-color-adjust:exact !important;print-color-adjust:exact !important}',
  'html,body{background:#fff !important;margin:0 !important;padding:0 !important;overflow:visible !important}',
  'body>*:not(#bfsPrint){display:none !important}',
  '#bfsPrint{display:block;width:194mm;margin:0 auto;color:#111;font-weight:700;word-break:keep-all;line-height:1.6}',
  '#bfsPrint *{box-sizing:border-box;margin:0;padding:0}',
  '#bfsPrint .pg{width:194mm;height:272mm;overflow:hidden;display:flex;flex-direction:column;justify-content:space-between;break-after:page;page-break-after:always}',
  '#bfsPrint .pg:last-child{break-after:auto;page-break-after:auto}',
  '#bfsPrint .hd{display:flex;align-items:center;gap:5mm;background:#00747E !important;color:#fff;border-radius:5mm;padding:4mm 6mm;border-bottom:2mm solid #F2B600}',
  '#bfsPrint .logo{width:17mm;height:17mm;background:#fff;border:1mm solid #D4A017;border-radius:4mm;padding:1mm;flex:none}',
  '#bfsPrint .hd b{display:block;font-size:17pt;font-weight:900;line-height:1.35}',
  '#bfsPrint .hd span{display:block;font-size:9.5pt;letter-spacing:1.5px;color:#FFE58A}',
  '#bfsPrint .head{margin-left:auto;width:19mm;height:19mm;object-fit:contain;background:#fff;border-radius:50%;padding:1.5mm;flex:none}',
  '#bfsPrint .nm{text-align:center}',
  '#bfsPrint .nm h1{font-size:22pt;font-weight:900;line-height:1.35}',
  '#bfsPrint .nm h1 em{font-style:normal;color:#C8102E}',
  '#bfsPrint .nm p{font-size:10.5pt;color:#333}',
  '#bfsPrint .hero{display:flex;align-items:center;gap:6mm;background:#FFF1C2 !important;border:1mm solid #E8A200;border-radius:5mm;padding:4mm 6mm}',
  '#bfsPrint .ani{width:30mm;height:30mm;border-radius:50%;background:#fff;border:1.2mm solid #E8A200;display:flex;align-items:center;justify-content:center;font-size:44pt;line-height:1;flex:none}',
  '#bfsPrint .hero h2{font-size:23pt;font-weight:900;color:#9A3B00;line-height:1.3}',
  '#bfsPrint .hero h2 small{font-size:11.5pt;color:#6B4300;margin-left:3mm;white-space:nowrap}',
  '#bfsPrint .hero p{font-size:11.5pt;line-height:1.75;margin-top:1.5mm}',
  '#bfsPrint h3{display:flex;align-items:center;gap:2.5mm;font-size:14pt;font-weight:900;margin-bottom:2.5mm}',
  '#bfsPrint .pg:last-child h3{margin-bottom:1.5mm}',
  '#bfsPrint h3 i{width:2.2mm;height:6mm;border-radius:1mm;background:#C8102E}',
  '#bfsPrint .g4{display:grid;grid-template-columns:repeat(4,1fr);gap:3mm}',
  '#bfsPrint .ac{border:.8mm solid;border-radius:4mm;padding:3mm;text-align:center}',
  '#bfsPrint .ac .t{font-size:12.5pt;font-weight:900}',
  '#bfsPrint .ac .v{font-size:26pt;font-weight:900;line-height:1.25}',
  '#bfsPrint .ac .v small{font-size:11pt;margin-left:.5mm}',
  '#bfsPrint .tr{height:3.2mm;border-radius:2mm;background:#fff;border:.3mm solid #bbb;overflow:hidden}',
  '#bfsPrint .tr u{display:block;height:100%;text-decoration:none}',
  '#bfsPrint .tag{display:inline-block;margin-top:2mm;border-radius:5mm;padding:.3mm 4mm;color:#fff;font-size:10pt;font-weight:900}',
  '#bfsPrint .radar{border:.8mm solid #00747E;border-radius:5mm;padding:2mm 0;text-align:center;background:#F3FCFC}',
  '#bfsPrint .radar svg{width:150mm;height:105mm;display:block;margin:0 auto}',
  '#bfsPrint .key{display:flex;justify-content:center;gap:6mm;font-size:10pt}',
  '#bfsPrint .key b i{display:inline-block;width:3.4mm;height:3.4mm;border-radius:50%;margin-right:1.5mm}',
  '#bfsPrint .ft{display:flex;justify-content:space-between;font-size:8.5pt;color:#222;border-top:.6mm solid #00747E;padding-top:1.5mm}',
  '#bfsPrint .g2{display:grid;grid-template-columns:1fr 1fr;gap:3.5mm}',
  '#bfsPrint .box{border:.7mm solid;border-radius:4mm;padding:2.2mm 4mm}',
  '#bfsPrint .box h4{display:flex;justify-content:space-between;font-size:12.5pt;font-weight:900;margin-bottom:.5mm}',
  '#bfsPrint .row{display:grid;grid-template-columns:24mm 1fr 11mm;align-items:center;gap:2.5mm;font-size:10.5pt;height:6.3mm}',
  '#bfsPrint .row s{text-decoration:none;text-align:right;font-weight:900}',
  '#bfsPrint .pick{border-radius:4mm;padding:2.2mm 4mm;color:#fff}',
  '#bfsPrint .pick h4{font-size:12.5pt;font-weight:900;color:#FFF2A8;margin-bottom:1mm}',
  '#bfsPrint .pick p{font-size:11pt;line-height:1.8}',
  '#bfsPrint .pick span{white-space:nowrap}',
  '#bfsPrint .how{background:#FFF6D6;border:.7mm solid #E8A200;border-radius:4mm;padding:2.2mm 5mm;font-size:10.5pt;line-height:1.7}',
  '#bfsPrint .how b{color:#9A3B00}',
  '#bfsPrint .q{display:flex;align-items:flex-end;gap:3mm;font-size:11pt;height:8mm;border-bottom:.35mm dashed #777}',
  '#bfsPrint .q b{color:#C8102E;font-weight:900}',
  '#bfsPrint .cta{display:flex;align-items:center;gap:5mm;background:#C8102E;color:#fff;border-radius:5mm;padding:2.5mm 5mm}',
  '#bfsPrint .cta img{width:23mm;height:23mm;border-radius:2mm;background:#fff;flex:none}',
  '#bfsPrint .cta b{display:block;font-size:13.5pt;font-weight:900;color:#FFF2A8}',
  '#bfsPrint .cta span{display:block;font-size:10.5pt;line-height:1.7}',
  '}'].join('\n');
  var st=document.createElement('style'); st.textContent=CSS; document.head.appendChild(st);

  var AGE={'10s':'10대','20s':'20대','30s':'30대','40s':'40대','50s':'50대','60+':'60대 이상'};
  function bar(v,c){return '<div class="tr"><u style="width:'+v+'%;background:'+c+'"></u></div>';}
  function radar(funcs,scores){
    var W=520,H=364,cx=260,cy=182,R=132,n=funcs.length,s='';
    function pt(i,r){var a=-Math.PI/2+i*2*Math.PI/n;return [(cx+r*Math.cos(a)).toFixed(1),(cy+r*Math.sin(a)).toFixed(1),Math.cos(a)];}
    [100,75,50,25].forEach(function(l){
      s+='<polygon points="'+funcs.map(function(f,i){return pt(i,R*l/100).slice(0,2).join(',');}).join(' ')+'" fill="'+(l===100?'#fff':'none')+'" stroke="#9BB8BC" stroke-width="1"/>';
    });
    funcs.forEach(function(f,i){var p=pt(i,R);s+='<line x1="'+cx+'" y1="'+cy+'" x2="'+p[0]+'" y2="'+p[1]+'" stroke="#C5D8DA"/>';});
    s+='<polygon points="'+funcs.map(function(f,i){return pt(i,R*scores[f.id]/100).slice(0,2).join(',');}).join(' ')+'" fill="#00A3AD" fill-opacity=".25" stroke="#00747E" stroke-width="3" stroke-linejoin="round"/>';
    funcs.forEach(function(f,i){
      var c=AREA[f.group].c,p=pt(i,R*scores[f.id]/100),l=pt(i,R+13);
      var an=Math.abs(l[2])<0.2?'middle':(l[2]>0?'start':'end');
      s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="4.5" fill="'+c+'" stroke="#fff" stroke-width="1.5"/>';
      s+='<text x="'+l[0]+'" y="'+(+l[1]+4)+'" text-anchor="'+an+'" font-size="12.5" font-weight="900" fill="'+c+'">'+f.name+'</text>';
    });
    return '<svg viewBox="0 0 '+W+' '+H+'">'+s+'</svg>';
  }
  window.buildBfsPrint=function(o){
    var el=document.getElementById('bfsPrint');
    if(!el){el=document.createElement('div');el.id='bfsPrint';document.body.appendChild(el);}
    var F=o.funcs,G=o.groups,fs=o.funcScores,gs=o.groupScores,t=o.type,nm=o.esc(o.name);
    var hd='<div class="hd"><img class="logo" src="/icon-192.png" alt=""><div><b>한국뇌심리연구소</b><span>BRAIN FUNCTION SYSTEM 결과 리포트</span></div><img class="head" src="/assets/img/icon-bfs-head.png" alt=""></div>';
    function ft(n){return '<div class="ft"><div>ⓒ 한국뇌심리연구소 · 무단 복제·배포를 금합니다</div><div>'+n+' / 2</div></div>';}
    var cards=G.map(function(g){var a=AREA[g.id],v=gs[g.id];
      return '<div class="ac" style="border-color:'+a.c+';background:'+a.bg+'"><div class="t" style="color:'+a.c+'">'+g.name+'</div><div class="v" style="color:'+a.c+'">'+v+'<small>점</small></div>'+bar(v,a.c)+'<div class="tag" style="background:'+a.c+'">'+o.tierLabel(v)+'</div></div>';}).join('');
    var key='<div class="key">'+G.map(function(g){return '<b style="color:'+AREA[g.id].c+'"><i style="background:'+AREA[g.id].c+'"></i>'+g.name+'</b>';}).join('')+'</div>';
    var p1='<div class="pg">'+hd+
      '<div class="nm"><h1><em>'+nm+'</em> 님의 뇌기능 지도</h1><p>'+(AGE[o.bracket]||o.bracket)+' · 21문항 자기응답 · '+o.date+'</p></div>'+
      '<div class="hero"><div class="ani">'+t.icon+'</div><div><h2>'+t.name+'<small>'+t.academic+'</small></h2><p>'+t.desc+'</p></div></div>'+
      '<div><h3><i></i>4대 영역 점수</h3><div class="g4">'+cards+'</div></div>'+
      '<div><h3><i></i>21개 세부기능 지도</h3><div class="radar">'+radar(F,fs)+key+'</div></div>'+ft(1)+'</div>';
    var order=['left','right','whole','control'];
    var boxes=order.map(function(id){var g=G.filter(function(x){return x.id===id;})[0],a=AREA[id];
      return '<div class="box" style="border-color:'+a.c+';background:'+a.bg+'"><h4 style="color:'+a.c+'"><span>'+g.name+'</span><span>'+gs[id]+'점</span></h4>'+
        F.filter(function(f){return f.group===id;}).map(function(f){return '<div class="row"><span>'+f.name+'</span>'+bar(fs[f.id],a.c)+'<s style="color:'+a.c+'">'+fs[f.id]+'</s></div>';}).join('')+'</div>';}).join('');
    var vals=F.map(function(f){return fs[f.id];}),max=Math.max.apply(null,vals),min=Math.min.apply(null,vals);
    function names(list){return list.map(function(f){return '<span>'+f.name+'</span>';}).join(' · ');}
    var top=F.filter(function(f){return fs[f.id]===max;});
    var strong=top.length>6?'<span>'+max+'점 항목이 '+top.length+'개로</span> <span>고르게 나타났습니다.</span>':names(top)+'<br><span>'+(top.length>1?'모두 ':'')+max+'점</span>';
    var low=F.filter(function(f){return fs[f.id]===min;});
    var grow=min>=75?'<span>모든 항목을 75점 이상으로</span> <span>답하셨습니다.</span> <span>지금의 습관을 이어 가세요.</span>'
      :(low.length>6?'<span>'+min+'점 항목이 '+low.length+'개입니다.</span> <span>마음이 가는 하나부터</span> <span>시작해 보세요.</span>':names(low)+'<br><span>'+(low.length>1?'모두 ':'')+min+'점</span>');
    var p2='<div class="pg">'+hd+
      '<div><h3><i></i>세부 항목 점수</h3><div class="g2">'+boxes+'</div></div>'+
      '<div class="g2"><div class="pick" style="background:#00747E"><h4>지금 잘 쓰는 힘</h4><p>'+strong+'</p></div><div class="pick" style="background:#8A1F7A"><h4>더 키워 볼 힘</h4><p>'+grow+'</p></div></div>'+
      '<div class="how"><b>결과를 보는 방법</b><br>이 결과는 ‘위험도’가 아니라 <b>나를 이해하는 지도</b>입니다. '+t.name+'의 특징을 참고해 강점을 살리고, 약한 영역은 연습으로 보완해 보세요. 『독뇌술』 PART 3에서 '+t.name+'을 더 자세히 볼 수 있습니다.</div>'+
      '<div><h3><i></i>나에게 적어 보기</h3><div class="q"><b>1</b>요즘 내 강점이 가장 잘 드러난 순간은</div><div class="q"><b>2</b>이번 주에 하나만 연습해 본다면</div><div class="q"><b>3</b>한 달 뒤의 나에게 해 주고 싶은 말은</div></div>'+
      '<div class="cta"><img src="/assets/img/qr-bfs-report.png" alt="QR"><div><b>결과를 함께 읽고 싶다면</b><span>기업·단체·학교·모임·개인 누구나<br>강의와 교육을 문의해 주세요.<br>010-4119-0031 · k-brain.co.kr</span></div></div>'+
      '<div><p style="font-size:8.5pt;text-align:center;margin-bottom:1.5mm">본 검사는 의료적 진단이 아닌 자기이해·교육 목적의 참고 자료입니다.</p>'+ft(2)+'</div></div>';
    el.innerHTML=p1+p2;
  };
})();
