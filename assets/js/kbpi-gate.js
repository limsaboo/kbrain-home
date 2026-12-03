/* 한국뇌심리연구소 공통 쿠폰 입력창
   사용: <script src="/assets/js/kbpi-gate.js" data-sys="bfs" data-name="뇌기능시스템"></script>
   - 쿠폰 1회 차감 = 이 브라우저 탭에서 해당 체험 1회 이용 (새로고침은 추가 차감 없음)
   - 공용(all) 쿠폰과 해당 시스템 쿠폰 모두 사용 가능 */
(function(){
  var me=document.currentScript, SYS=me.getAttribute('data-sys'), NAME=me.getAttribute('data-name'), ICON=me.getAttribute('data-icon');
  var URL_BASE='https://grxqfaeznqqohnlltged.supabase.co', KEY='sb_publishable_Sgv6BVPo1dOnVICcX1tfzA_gf7T5Z4I';
  var FLAG='kbpi_gate_'+SYS, CHAT='https://open.kakao.com/o/sq64NuAi';
  try{ if(sessionStorage.getItem(FLAG)) return; }catch(e){}
  function rpc(fn,code){
    return fetch(URL_BASE+'/rest/v1/rpc/'+fn,{method:'POST',headers:{apikey:KEY,Authorization:'Bearer '+KEY,'Content-Type':'application/json'},body:JSON.stringify({p_code:code,p_sys:SYS})})
      .then(function(r){ if(!r.ok) throw new Error(r.status); return r.json(); });
  }
  var css='#kg{position:fixed;inset:0;z-index:2147483000;background:#fff7e8;overflow:auto;font-family:"Noto Sans KR",system-ui,sans-serif;word-break:keep-all;text-align:center}'
  +'#kg *{box-sizing:border-box;margin:0;padding:0;letter-spacing:0;text-transform:none}'
  +'#kg .w{max-width:440px;margin:0 auto;padding:22px 18px 30px;display:flex;flex-direction:column;gap:14px;min-height:100%}'
  +'#kg .h{background:#0b6b72;color:#fff;border-radius:18px;padding:20px 14px;line-height:1.7}'
  +'#kg .h small{display:block;font-size:14px;font-weight:800;color:#ffe45c}#kg .h b{display:block;font-size:23px;font-weight:900;color:#fff}'
  +'#kg .box{background:#fff;border:3px solid #d6006e;border-radius:18px;padding:18px 14px;display:flex;flex-direction:column;gap:12px}'
  +'#kg label.t{font-size:18px;font-weight:900;color:#d6006e}'
  +'#kg input.c{width:100%;font-size:19px;font-weight:900;text-align:center;padding:15px 8px;border:3px solid #0057b8;border-radius:12px;color:#111;background:#f2f8ff;text-transform:uppercase}'
  +'#kg .ag{display:flex;gap:10px;text-align:left;font-size:13.5px;font-weight:700;color:#111;line-height:1.7}#kg .ag input{width:22px;height:22px;flex:none;margin-top:3px;accent-color:#d6006e}'
  +'#kg button{width:100%;font-size:19px;font-weight:900;padding:17px;border:0;border-radius:14px;background:#d6006e;color:#fff;cursor:pointer}#kg button:disabled{background:#999}'
  +'#kg .m{font-size:15px;font-weight:900;color:#c00000;line-height:1.6;min-height:24px}'
  +'#kg .get{background:#ffe45c;border-radius:18px;padding:16px 12px;font-size:15px;font-weight:800;color:#111;line-height:1.9}'
  +'#kg .get a{display:block;margin-top:9px;background:#0057b8;color:#fff;text-decoration:none;border-radius:12px;padding:13px 8px;font-size:16px;font-weight:900}#kg .get a.g{background:#00753a}'
  +'#kg .f{font-size:12px;font-weight:700;color:#333;line-height:1.8;margin-top:auto}#kg .f a{color:#0057b8;font-weight:900}';
  css+='#kg .h{position:relative}#kg .ic{position:absolute;left:10px;top:12px;width:68px;height:68px;border-radius:50%;background:#fff;border:3px solid #ffe45c;padding:5px;object-fit:contain}@media (max-width:374px){#kg .ic{width:52px;height:52px;left:7px;top:8px}#kg .h.hi b{font-size:20px}}';
  var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);
  var g=document.createElement('div'); g.id='kg';
  g.innerHTML='<div class="w"><div class="h"><small>한국뇌심리연구소</small><b></b><small>쿠폰 번호를 넣으면 시작합니다</small></div>'
  +'<div class="box"><label class="t" for="kgc">🎟 쿠폰 번호</label><input class="c" id="kgc" maxlength="24" autocomplete="off" placeholder="번호 입력">'
  +'<label class="ag"><input type="checkbox" id="kga"><span>화면·그림·문항의 무단 복제와 배포는 금지되며, 위반 시 민·형사상 책임이 있음에 동의합니다.</span></label>'
  +'<button type="button" id="kgb">확인하고 시작하기</button><div class="m" id="kgm" role="alert"></div></div>'
  +'<div class="get">쿠폰이 없으신가요?<a href="'+CHAT+'" target="_blank" rel="noopener">💬 카카오톡으로 신청</a><a class="g" href="sms:01041190031">📱 문자 010-4119-0031</a></div>'
  +'<div class="f">© 한국뇌심리연구소·한국뇌궁합연구소<br>소장 임찬우<br><a href="/">홈으로 가기</a></div></div>';
  g.querySelector('.h b').textContent=NAME;
  if(ICON){ var im=document.createElement('img'); im.className='ic'; im.src=ICON; im.alt=''; var h=g.querySelector('.h'); h.className+=' hi'; h.appendChild(im); }
  function mount(){
    document.body.appendChild(g); document.documentElement.style.overflow='hidden';
    var i=g.querySelector('#kgc'), a=g.querySelector('#kga'), b=g.querySelector('#kgb'), m=g.querySelector('#kgm');
    var q=new URLSearchParams(location.search).get('c'); if(q) i.value=q.slice(0,24).toUpperCase();
    function say(t){ m.textContent=t; b.disabled=false; }
    function why(r){ return r==='used_up'?'사용 횟수가 모두 끝난 쿠폰입니다.':r==='expired'?'기한이 지난 쿠폰입니다.':'사용할 수 없는 쿠폰입니다.'; }
    b.onclick=function(){
      var code=i.value.trim().toUpperCase();
      if(!code) return say('쿠폰 번호를 입력해 주세요.');
      if(!a.checked) return say('동의 칸을 눌러 주세요.');
      b.disabled=true; m.textContent='확인 중입니다…';
      rpc('kbpi_coupon_check',code).then(function(c){
        if(!c||!c.ok) return say(why(c&&c.reason));
        return rpc('kbpi_coupon_use',code).then(function(u){
          if(!u||!u.ok) return say(why(u&&u.reason));
          try{ sessionStorage.setItem(FLAG,'1'); }catch(e){}
          g.remove(); document.documentElement.style.overflow=''; window.scrollTo(0,0);
        });
      }).catch(function(){ say('연결이 안 됩니다. 잠시 후 다시 눌러 주세요.'); });
    };
  }
  if(document.body) mount(); else document.addEventListener('DOMContentLoaded',mount);
})();
