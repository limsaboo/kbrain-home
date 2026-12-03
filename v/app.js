(function(){
var S=(new URLSearchParams(location.search)).get('s')||'v';
var lab={v:'영상',b:'종이책',e:'전자책',l:'강의자료'}[S]||'영상';
fetch('/v/data.json?v=2').then(function(r){return r.json()}).then(function(D){
 var e=D.eps[String(EP)]; if(!e){document.getElementById('app').textContent='페이지를 찾을 수 없어요';return}
 var sy=D.systems[e.s]; var tag='from=qr_'+S+'_'+('0'+EP).slice(-2);
 function u(p){return p+(p.indexOf('?')<0?'?':'&')+tag}
 var h='<div class="hd"><span class="wm">한국뇌심리연구소 소장 임찬우</span><h1>'+e.t+'</h1><div class="no">뇌 시리즈 '+('0'+EP).slice(-2)+' / 60 · '+lab+'에서 오셨어요</div></div>';
 if(e.mp4||e.yt){
  h+='<div class="box"><h2>'+(e.mp4?'90초 영상 보기':'영상 보기')+'</h2>';
  if(e.mp4){h+='<video class="mp4" controls playsinline preload="metadata" poster="'+e.poster+'" src="'+e.mp4+'"></video><div class="sm">가운데 재생 버튼을 눌러 주세요</div>'}
  else{h+='<div class="vid"><iframe src="https://www.youtube.com/embed/'+e.yt+'" allowfullscreen></iframe></div>'}
  if(D.channel){h+='<a class="btn b3" href="'+D.channel+'">채널 구독하기</a>'}
  h+='</div>';
 }
 h+='<div class="box"><h2>이번 편과 이어지는 체험</h2><div class="why">'+e.w1+'<br>'+e.w2+'</div><a class="btn b1" href="'+u(sy.u)+'">'+sy.n+' 해 보기</a></div>';
 h+='<div class="box"><h2>강의·검사 문의</h2><div class="tel">'+D.phone+'</div><div class="sm">한국뇌심리연구소 소장 임찬우</div><a class="btn b2" href="tel:'+D.phone.replace(/-/g,'')+'">전화로 문의하기</a></div>';
 h+='<div class="box"><h2>다른 체험도 해 보세요</h2><div class="lst">';
 Object.keys(D.systems).forEach(function(k){if(k!=='LEC'&&k!==e.s){h+='<a href="'+u(D.systems[k].u)+'">'+D.systems[k].n+' ›</a>'}});
 h+='</div></div><div class="ft">한국뇌심리연구소 · k-brain.co.kr</div>';
 document.getElementById('app').innerHTML=h;
}).catch(function(){document.getElementById('app').textContent='잠시 후 다시 시도해 주세요'});
})();
