/*!
 * 산곡역 자이힐스테이트 & 하늘채 — 경쟁 랜딩 카피 시안 (2026-12-08)
 * 화면 동작: 노선도 메뉴 · 평면 탭 · 등장 애니메이션 · 라이트박스 · 구글폼 접수
 */
(function () {
  "use strict";

  /* ── 0. 구글폼 (기존 홈페이지 /ad/ 와 동일한 폼·문항 ID) ───────────── */
  var GF = {
    action: "https://docs.google.com/forms/d/e/1FAIpQLSdqUy4WBMFuWrciAhOCYx-BhXFupqbf_LggzlmqCD-ial2TWQ/formResponse",
    entry: {
      name: "entry.1323426107",
      phone: "entry.1738718895",
      when: "entry.1263458129",
      agree: "entry.78958199",
      marketing: "entry.541821447",
      slot: "entry.555855829",
      utm: "entry.116777553"
    }
  };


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
    /* 안전 원칙: 본문을 숨기는 일은 이 스크립트가 살아 있을 때만 일어난다.
       CSS에는 .rv 를 숨기는 규칙이 없으므로 site.js 가 늦게/아예 로드되지 않아도
       모든 섹션이 처음부터 그대로 보인다. 여기서는 화면 아래(아직 안 보이는) 항목에만
       .rv--wait 를 붙여 스크롤 시 부드럽게 나타나게 하고, 4초 뒤에는 무조건 전부 표시한다. */
    var wait = [];
    if (rv.length) {
      if ("IntersectionObserver" in window) {
        var vh = window.innerHeight || document.documentElement.clientHeight || 700;
        wait = rv.filter(function (el) {
          /* 화면에 1px도 걸치지 않은 항목만 감춘다(스크롤 중 로드돼도 깜박임 없게) */
          return el.getBoundingClientRect().top >= vh;
        });
        wait.forEach(function (el) { el.classList.add("rv--wait"); });
        var io = new IntersectionObserver(function (es) {
          es.forEach(function (e) {
            if (e.isIntersecting) { e.target.classList.remove("rv--wait"); e.target.classList.add("in"); io.unobserve(e.target); }
          });
        }, { rootMargin: "0px 0px -12% 0px", threshold: 0.06 });
        wait.forEach(function (el) { io.observe(el); });
        /* 이중 안전장치: 관찰이 어떤 이유로든 동작하지 않아도 본문이 숨은 채 남지 않게 */
        setTimeout(function () {
          wait.forEach(function (el) { el.classList.remove("rv--wait"); el.classList.add("in"); });
        }, 4000);
      } else {
        rv.forEach(function (el) { el.classList.add("in"); });
      }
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

  /* ── 5. 유입경로(UTM·Referrer) 자동 판별 — /ad/ 와 동일 로직 ───────── */
  var SRC = (function () {
    var UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "c"];
    var STORE = "sgxi_src_v1";
    function clean(v) {
      return String(v || "").trim().slice(0, 48).replace(/[^0-9A-Za-z\uAC00-\uD7A3._\-]/g, "");
    }
    var utm = {};
    try {
      var q = new URLSearchParams(location.search);
      UTM_KEYS.forEach(function (k) {
        var v = clean(q.get(k));
        if (v) utm[k] = v;
      });
    } catch (e) { utm = {}; }

    var stored = null;
    try { stored = JSON.parse(localStorage.getItem(STORE) || "null"); } catch (e2) { stored = null; }
    if (stored && (!stored.t || (Date.now() - stored.t) > 30 * 864e5)) stored = null;

    var LABEL = {
      naver: "네이버", google: "구글", instagram: "인스타그램", ig: "인스타그램",
      fb: "인스타그램", facebook: "인스타그램", meta: "인스타그램",
      daangn: "당근", karrot: "당근", kakao: "카카오톡", kakaotalk: "카카오톡",
      qr: "QR", offline: "QR", youtube: "유튜브", yt: "유튜브",
      blog: "블로그", press: "언론사", news: "언론사", sms: "문자", mms: "문자"
    };
    function fromSource(s) {
      var k = String(s || "").toLowerCase();
      return LABEL[k] || clean(s);
    }
    function fromRef(r) {
      if (!r) return "";
      var h = "";
      try { h = new URL(r).hostname.replace(/^www\./, ""); } catch (e) { return ""; }
      if (/(^|\.)naver\.com$|naver\.me$/.test(h)) return h.indexOf("blog.") === 0 ? "네이버블로그" : "네이버";
      if (/(^|\.)google\./.test(h)) return "구글";
      if (/(^|\.)instagram\.com$|(^|\.)facebook\.com$|fb\.me$/.test(h)) return "인스타그램";
      if (/(^|\.)daangn\.com$|karrotmarket\.com$/.test(h)) return "당근";
      if (/(^|\.)kakao\.com$/.test(h)) return "카카오톡";
      if (/(^|\.)youtube\.com$|youtu\.be$/.test(h)) return "유튜브";
      if (/(^|\.)tistory\.com$/.test(h)) return "블로그";
      if (/(^|\.)daum\.net$|(^|\.)nate\.com$/.test(h)) return "다음";
      return h.slice(0, 24);
    }

    var label = "", detail = "";
    if (utm.utm_source) {
      label = fromSource(utm.utm_source);
      var bits = [];
      ["utm_medium", "utm_campaign", "utm_content", "utm_term"].forEach(function (k) { if (utm[k]) bits.push(utm[k]); });
      detail = bits.join("·");
    } else if (stored && stored.label) {
      label = stored.label;
      detail = stored.detail || "";
    } else {
      label = fromRef(document.referrer) || "직접(링크)";
    }
    var value = (label + (detail ? "·" + detail : "")).slice(0, 40);
    try {
      if (utm.utm_source || !stored) {
        localStorage.setItem(STORE, JSON.stringify({ label: label, detail: detail, utm: utm, t: Date.now() }));
      }
    } catch (e3) {}
    return { value: value, label: label };
  })();

  /* ── 6. 방문예약 폼 ───────────────────────────────────────────────── */
  (function () {
    var form = $("#adForm");
    if (!form) return;
    var done = $("#aDone");
    var btn = $("#aSubmit");
    var fName = $("#aName"), fPhone = $("#aPhone"), fDate = $("#aDate"),
        fSlot = $("#aSlot"), fAgree = $("#aAgree"), fMkt = $("#aMarketing");
    var sending = false;

    /* 오늘부터 30일 */
    (function () {
      var DAY = ["일", "월", "화", "수", "목", "금", "토"];
      var now = new Date();
      for (var i = 0; i < 30; i++) {
        var d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
        var y = d.getFullYear();
        var m = String(d.getMonth() + 1).padStart(2, "0");
        var dd = String(d.getDate()).padStart(2, "0");
        var opt = document.createElement("option");
        opt.value = y + "-" + m + "-" + dd;
        opt.textContent = (i === 0 ? "오늘 " : i === 1 ? "내일 " : "") +
          (d.getMonth() + 1) + "월 " + d.getDate() + "일 (" + DAY[d.getDay()] + ")";
        fDate.appendChild(opt);
      }
    })();

    function err(input, id, msg) {
      if (input) input.setAttribute("aria-invalid", msg ? "true" : "false");
      var el = document.getElementById(id);
      if (el) el.textContent = msg || "";
      return !msg;
    }

    fPhone.addEventListener("input", function () {
      var n = fPhone.value.replace(/\D/g, "").slice(0, 11);
      if (n.length > 7) fPhone.value = n.slice(0, 3) + "-" + n.slice(3, n.length - 4) + "-" + n.slice(-4);
      else if (n.length > 3) fPhone.value = n.slice(0, 3) + "-" + n.slice(3);
      else fPhone.value = n;
    });

    function checkName() {
      var v = fName.value.trim();
      if (!v) return err(fName, "eName", "이름을 입력해 주세요.");
      if (v.length < 2) return err(fName, "eName", "이름을 2자 이상 입력해 주세요.");
      return err(fName, "eName", "");
    }
    function checkPhone() {
      var v = fPhone.value.trim();
      if (!v) return err(fPhone, "ePhone", "연락처를 입력해 주세요.");
      if (!/^0\d{1,2}-\d{3,4}-\d{4}$/.test(v)) return err(fPhone, "ePhone", "연락처 형식을 확인해 주세요. (예: 010-1234-5678)");
      return err(fPhone, "ePhone", "");
    }
    function checkWhen() {
      if (!fDate.value) return err(null, "eWhen", "방문 희망일을 선택해 주세요.");
      if (!fSlot.value) return err(null, "eWhen", "방문 시간대를 선택해 주세요.");
      return err(null, "eWhen", "");
    }
    function checkAgree() {
      if (!fAgree.checked) return err(null, "eAgree", "개인정보 수집·이용에 동의해 주세요.");
      return err(null, "eAgree", "");
    }

    fName.addEventListener("blur", checkName);
    fPhone.addEventListener("blur", checkPhone);
    fDate.addEventListener("change", checkWhen);
    fSlot.addEventListener("change", checkWhen);
    fAgree.addEventListener("change", checkAgree);

    function body() {
      var parts = [];
      function add(k, v) { parts.push(encodeURIComponent(k) + "=" + encodeURIComponent(v)); }
      var d = fDate.value.split("-");
      var t = fSlot.value.split(":");
      add(GF.entry.name, fName.value.trim());
      add(GF.entry.phone, fPhone.value.trim());
      add(GF.entry.when + "_year", d[0]);
      add(GF.entry.when + "_month", String(parseInt(d[1], 10)));
      add(GF.entry.when + "_day", String(parseInt(d[2], 10)));
      add(GF.entry.when + "_hour", String(parseInt(t[0], 10)));
      add(GF.entry.when + "_minute", "0");
      add(GF.entry.agree, "동의합니다");
      add(GF.entry.slot, fSlot.value);
      if (GF.entry.utm && SRC.value) add(GF.entry.utm, SRC.value);
      if (fMkt.checked) add(GF.entry.marketing, "동의합니다");
      add("fvv", "1");
      add("pageHistory", "0");
      return parts.join("&");
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (sending) return;
      var ok = checkName() & checkPhone() & checkWhen();
      ok = checkAgree() & ok;
      if (!ok) {
        var bad = form.querySelector('[aria-invalid="true"]');
        if (bad) bad.focus();
        return;
      }
      var g = (window.SGXIGuard && SGXIGuard.gate) ? SGXIGuard.gate(fPhone.value) : { ok: true };
      if (!g.ok) {
        var gm = $("#eGuard");
        if (gm) { gm.textContent = g.msg || ""; gm.scrollIntoView({ block: "center", behavior: "smooth" }); }
        return;
      }

      sending = true;
      btn.setAttribute("aria-busy", "true");
      btn.textContent = "접수 중…";

      fetch(GF.action, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
        body: body()
      }).then(function () {
        if (window.SGXIGuard && SGXIGuard.lead) SGXIGuard.lead(fPhone.value);
        form.hidden = true;
        done.hidden = false;
        done.scrollIntoView({ block: "center", behavior: "smooth" });
      }).catch(function () {
        sending = false;
        btn.removeAttribute("aria-busy");
        btn.innerHTML = '방문 예약 접수';
        err(null, "eGuard", "접수하지 못했습니다. 잠시 후 다시 시도하시거나 1800-8919로 연락 주세요.");
      });
    });
  })();

})();
