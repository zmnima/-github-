/* =============================================================
   main.js — 共享交互与图表渲染 (自包含, 无外部依赖)
   - 条形图: 读取 <div class="chart" data-chart='[...]'> 中的 JSON 并渲染
   - 导航高亮: 根据当前文件名自动高亮 nav 链接
   - 数字滚动动画: .stat .num[data-to]
   ============================================================= */
(function () {
  "use strict";

  /* ---- 导航高亮 ---- */
  function highlightNav() {
    var here = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    document.querySelectorAll(".nav-links a").forEach(function (a) {
      var href = (a.getAttribute("href") || "").toLowerCase();
      if (href === here) a.classList.add("active");
    });
  }

  /* ---- 条形图渲染 ----
     data-chart='[{"label":"AI","value":61,"unit":"%","amber":false}, ...]'
     可选属性: data-max (坐标最大值), data-note (轴注释) */
  function renderCharts() {
    document.querySelectorAll(".chart[data-chart]").forEach(function (el) {
      var data;
      try { data = JSON.parse(el.getAttribute("data-chart")); }
      catch (e) { console.warn("chart json parse failed", e); return; }
      var max = parseFloat(el.getAttribute("data-max")) ||
        Math.max.apply(null, data.map(function (d) { return +d.value; })) || 1;
      var note = el.getAttribute("data-note");
      var html = data.map(function (d) {
        var pct = Math.max(0, Math.min(100, (+d.value / max) * 100));
        var unit = d.unit || "";
        return '<div class="bar-row">' +
          '<div class="bar-label">' + esc(d.label) + "</div>" +
          '<div class="bar-track"><div class="bar-fill ' + (d.amber ? "amber" : "") +
          '" data-w="' + pct + '"></div></div>' +
          '<div class="bar-val">' + esc(String(d.value)) + unit + "</div>" +
          "</div>";
      }).join("");
      if (note) html += '<div class="axis-note">' + esc(note) + "</div>";
      el.innerHTML = html;
    });
    // 进入视口后填充动画
    var fills = document.querySelectorAll(".bar-fill[data-w]");
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.style.width = en.target.getAttribute("data-w") + "%";
            io.unobserve(en.target);
          }
        });
      }, { threshold: 0.25 });
      fills.forEach(function (f) { io.observe(f); });
    } else {
      fills.forEach(function (f) { f.style.width = f.getAttribute("data-w") + "%"; });
    }
  }

  /* ---- 数字滚动 ---- */
  function animateNumbers() {
    var nums = document.querySelectorAll(".stat .num[data-to]");
    function run(elm) {
      var to = parseFloat(elm.getAttribute("data-to"));
      var dec = (elm.getAttribute("data-dec") || "0") | 0;
      var t0 = null, dur = 900;
      function step(ts) {
        if (!t0) t0 = ts;
        var p = Math.min(1, (ts - t0) / dur);
        var v = (to * (0.2 + 0.8 * p)).toFixed(dec);
        elm.firstChild ? (elm.childNodes[0].nodeValue = formatNum(v))
                       : (elm.textContent = formatNum(v));
        if (p < 1) requestAnimationFrame(step);
        else elm.childNodes[0].nodeValue = formatNum(to.toFixed(dec));
      }
      requestAnimationFrame(step);
    }
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } });
      }, { threshold: 0.5 });
      nums.forEach(function (n) { io.observe(n); });
    } else { nums.forEach(run); }
  }

  function formatNum(v) {
    var parts = String(v).split(".");
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return parts.join(".");
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    highlightNav();
    renderCharts();
    animateNumbers();
    document.querySelectorAll("[data-year]").forEach(function (e) {
      e.textContent = new Date().getFullYear();
    });
  });
})();
