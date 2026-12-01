/* Light/dark theme: dark is the default. The choice is remembered in this browser only. */
(function () {
  var KEY = "cerb-theme", root = document.documentElement;
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function put(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function apply(t) { if (t === "light") root.setAttribute("data-theme", "light"); else root.removeAttribute("data-theme"); }
  apply(get());
  function init() {
    var nav = document.querySelector("header nav");
    if (!nav) return;
    var b = document.createElement("button");
    b.type = "button"; b.className = "theme-toggle";
    b.innerHTML = '<svg class="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>' +
      '<svg class="i-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
    function label() {
      var light = root.getAttribute("data-theme") === "light";
      b.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
      b.title = light ? "Dark theme" : "Light theme";
    }
    b.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      apply(next); put(next); label();
    });
    nav.appendChild(b); label();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
