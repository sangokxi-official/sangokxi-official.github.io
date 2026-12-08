/*!
 * 산곡역 자이힐스테이트 & 하늘채 — 경쟁 랜딩 카피 시안 (2026-12-08)
 * 화면 동작: 노선도 메뉴 · 평면 탭 · 등장 애니메이션 · 라이트박스 · 구글폼 접수
 */
(function () {
  "use strict";

  /* ── 0. 방문예약 → 네이버폼 안내 ──────────────────────────────────────
     접수는 네이버폼(https://naver.me/Gfrely0Z)에서 진행합니다.
     관심고객 등록 섹션의 CTA 버튼이 네이버폼을 새 창으로 엽니다. */
  /* ── 0-1. 헤더 실제 높이를 --hh 로 반영 (히어로 높이·앵커 오프셋 정확히) ── */
  (function () {
    var hd = document.querySelector(".hd");
    if (!hd) return;
    function setH() {
      document.documentElement.style.setProperty("--hh", hd.offsetHeight + "px");
    }
    setH();
    window.addEventListener("load", setH);
    window.addEventListener("resize", setH);
    setTimeout(setH, 300);
  })();

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ── 1. 모바일 노선도 메뉴 ─────────────────────────────────────────── */
  (function () {
    var btn = $(".hd__btn"), nav = $("#mnav");
    if (!btn || !nav) return;
    function set(open) {
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      nav.hidden = !open;
      nav.classList.toggle("open", open);
      document.body.style.overflow = open ? "hidden" : "";
    }
    btn.addEventListener("click", function () {
      set(btn.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) set(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") set(false);
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth >= 900) set(false);
    });
  })();

  /* ── 2. 평면 타입 탭 ──────────────────────────────────────────────── */
  (function () {
    var tabs = $$(".utab");
    if (!tabs.length) return;
    function select(id, focus) {
      tabs.forEach(function (t) {
        var on = t.id === "ut-" + id;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
        if (on && focus) t.focus();
      });
      $$(".upanel").forEach(function (p) {
        p.hidden = p.id !== "up-" + id;
      });
      var cur = $("#ut-" + id);
      if (cur && cur.scrollIntoView && window.innerWidth < 900) {
        cur.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" });
      }
    }
    tabs.forEach(function (t) {
      t.addEventListener("click", function () { select(t.id.slice(3)); });
      t.addEventListener("keydown", function (e) {
        var i = tabs.indexOf(t), n = null;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") n = (i + 1) % tabs.length;
        if (e.key === "ArrowLeft" || e.key === "ArrowUp") n = (i - 1 + tabs.length) % tabs.length;
        if (e.key === "Home") n = 0;
        if (e.key === "End") n = tabs.length - 1;
        if (n !== null) { e.preventDefault(); select(tabs[n].id.slice(3), true); }
      });
    });
  })();

  /* ── 3. 스크롤 등장 · 메뉴 현재 위치 ──────────────────────────────── */
  (function () {
    var rv = $$(".rv");
    if ("IntersectionObserver" in window && rv.length) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
        });
      }, { rootMargin: "0px 0px -12% 0px", threshold: 0.06 });
      rv.forEach(function (el) { io.observe(el); });
    } else {
      rv.forEach(function (el) { el.classList.add("in"); });
    }

    var links = $$(".hd__nav a, .mnav__list a");
    var targets = links.map(function (a) {
      var id = a.getAttribute("href");
      return id && id.length > 1 ? document.getElementById(id.slice(1)) : null;
    });
    if (!("IntersectionObserver" in window)) return;
    var spy = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var id = "#" + e.target.id;
        links.forEach(function (a) {
          if (a.getAttribute("href") === id) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    targets.forEach(function (t) { if (t) spy.observe(t); });
    /* 맨 위로 돌아오면 강조 해제 */
    window.addEventListener("scroll", function () {
      if (window.scrollY < 120) links.forEach(function (a) { a.removeAttribute("aria-current"); });
    }, { passive: true });
  })();

  /* ── 4. 라이트박스 (영상 · 평면도 확대) ───────────────────────────── */
  (function () {
    var lb = $("#lb"), body = $("#lbBody");
    if (!lb || !body) return;
    var lastFocus = null;

    function open(html, label) {
      lastFocus = document.activeElement;
      body.innerHTML = html;
      lb.classList.add("open");
      lb.setAttribute("aria-label", label || "크게 보기");
      document.body.style.overflow = "hidden";
      var x = $(".lb__x", lb);
      if (x) x.focus();
    }
    function close() {
      lb.classList.remove("open");
      body.innerHTML = "";
      document.body.style.overflow = "";
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    document.addEventListener("click", function (e) {
      var film = e.target.closest(".film");
      if (film) {
        var id = film.getAttribute("data-yt");
        var title = film.querySelector("p") ? film.querySelector("p").textContent : "";
        open('<iframe src="https://www.youtube-nocookie.com/embed/' + id +
          '?autoplay=1&rel=0" title="' + title + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>' +
          '<p class="lb__cap">' + title + '</p>', title);
        return;
      }
      var zoom = e.target.closest(".zoom");
      if (zoom) {
        var img = zoom.querySelector("img");
        if (img) open('<img src="' + img.src + '" alt="' + (img.alt || "평면도") + '">', img.alt);
        return;
      }
      if (e.target === lb || e.target.closest(".lb__x")) close();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && lb.classList.contains("open")) close();
    });
  })();


  /* ── 4-1. 관심고객 폼이 보이면 우측 상담 패널 숨김 (제출 버튼 가림 방지) ── */
  (function () {
    var side = document.querySelector(".side"), rsv = document.getElementById("reserve");
    if (!side || !rsv || !("IntersectionObserver" in window)) return;
    new IntersectionObserver(function (es) {
      es.forEach(function (e) { side.classList.toggle("side--off", e.isIntersecting); });
    }, { threshold: 0.12 }).observe(rsv);
  })();

  /* ── 5. 방문예약 폼 없음 (네이버폼에서 접수) ─────────────────────────── */

})();
