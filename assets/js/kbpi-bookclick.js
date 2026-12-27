/* 책 구매 버튼 누른 횟수 세기 — 날짜·화면·책·서점별 숫자만 1 올립니다. 개인·기기 정보는 보내지 않습니다. */
(function () {
  "use strict";
  var URL_ = "https://grxqfaeznqqohnlltged.supabase.co/rest/v1/rpc/book_click";
  var KEY = "sb_publishable_Sgv6BVPo1dOnVICcX1tfzA_gf7T5Z4I";
  var ID = { E000013945815: ["fight", "kyobo"], "205107857": ["fight", "yes24"], "409632369": ["fight", "aladin"], "1231262": ["fight", "upaper"],
    E000013904147: ["habit", "kyobo"], "203047883": ["habit", "yes24"], "408508867": ["habit", "aladin"], "1229279": ["habit", "upaper"],
    S000001012529: ["insung", "kyobo"], "42483191": ["insung", "yes24"], "111053553": ["insung", "aladin"], E000003156597: ["insung", "ebook"],
    S000001012662: ["jimun", "kyobo"], "67466536": ["jimun", "yes24"], "176350021": ["jimun", "aladin"] };
  var p = location.pathname, place = /bhc/.test(p) ? "bhc" : (/brain-compatibility-test/.test(p) ? "bms" : "home"), last = {};
  document.addEventListener("click", function (e) {
    try {
      var a = e.target.closest && e.target.closest(".eb-shops a,.rb-s a"); if (!a) return;
      var m = /([ES]?\d+)$/.exec(a.href), v = m && ID[m[1]]; if (!v) return;
      var now = Date.now(); if (last[m[1]] && now - last[m[1]] < 1500) return; last[m[1]] = now; /* 빠른 두 번 누름은 한 번으로 */
      fetch(URL_, { method: "POST", keepalive: true, headers: { apikey: KEY, "Content-Type": "application/json" },
        body: JSON.stringify({ p_place: place, p_book: v[0], p_shop: v[1] }) }).catch(function () {});
    } catch (x) {}
  }, true);
})();
