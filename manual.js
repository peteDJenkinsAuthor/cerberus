/* Interactive manual: device switch, search, contents, tap-through tour, saved checklist. Works without it too. */
(function () {
  var $ = function (i) { return document.getElementById(i); }, doc = document.querySelector(".doc"); if (!doc) return;
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function put(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  var secs = [].slice.call(doc.querySelectorAll("section")), ol = document.querySelector(".toc ol"), q = $("q"), hits = $("hits"), on = "all";
  var links = secs.map(function (s) { var li = document.createElement("li"), a = document.createElement("a"); a.href = "#" + s.id; a.textContent = s.dataset.t; li.appendChild(a); ol.appendChild(li); return a; });
  if (window.matchMedia("(max-width:860px)").matches) document.querySelector(".toc details").open = false;

  function fits(el) { var f = el.dataset.for; return on === "all" || !f || f.split(" ").indexOf(on) >= 0; }
  function unmark() { doc.querySelectorAll("mark").forEach(function (m) { var p = m.parentNode; p.replaceChild(document.createTextNode(m.textContent), m); p.normalize(); }); }
  function mark(sec, w) {
    var tw = document.createTreeWalker(sec, NodeFilter.SHOW_TEXT), n, todo = [];
    while ((n = tw.nextNode())) if (n.data.toLowerCase().indexOf(w) >= 0 && !(n.parentNode.closest && n.parentNode.closest(".pdf-only,[hidden]"))) todo.push(n);
    todo.forEach(function (t) {
      var i, f = document.createDocumentFragment(), s = t.data, low = s.toLowerCase(), at = 0;
      while ((i = low.indexOf(w, at)) >= 0) { f.appendChild(document.createTextNode(s.slice(at, i))); var m = document.createElement("mark"); m.textContent = s.slice(i, i + w.length); f.appendChild(m); at = i + w.length; }
      f.appendChild(document.createTextNode(s.slice(at))); t.parentNode.replaceChild(f, t);
    });
    return todo.length;
  }
  function draw() {
    unmark();
    doc.querySelectorAll("[data-for]").forEach(function (e) { e.hidden = !fits(e); });
    var w = q.value.trim().toLowerCase(), n = 0;
    secs.forEach(function (s, i) {
      var show = fits(s);
      if (show && w.length > 1) { show = mark(s, w) > 0; if (show) { n++; s.querySelectorAll("details").forEach(function (d) { if (d.querySelector("mark")) d.open = true; }); } }
      s.hidden = !show; links[i].parentNode.hidden = !show;
    });
    hits.textContent = w.length > 1 ? (n ? "Found in " + n + (n === 1 ? " chapter" : " chapters") : "Nothing found. Try another word, or switch to All.") : "";
    document.querySelectorAll(".seg button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.on === on)); });
    count();
  }
  document.querySelectorAll(".seg button").forEach(function (b) { b.addEventListener("click", function () { on = b.dataset.on; put("cerb-man-on", on); draw(); }); });
  q.addEventListener("input", draw);

  // checklist
  var boxes = [].slice.call(doc.querySelectorAll(".ck input")), saved = (get("cerb-man-ck") || "").split(",");
  function count() { var v = boxes.filter(function (b) { return !b.closest("[hidden]"); }), d = v.filter(function (b) { return b.checked; }).length; $("ckN").textContent = d === v.length ? "All " + v.length + " done." : d + " of " + v.length + " done."; }
  boxes.forEach(function (b, i) { b.checked = saved.indexOf(String(i)) >= 0; b.addEventListener("change", function () { put("cerb-man-ck", boxes.map(function (x, j) { return x.checked ? j : ""; }).filter(function (x) { return x !== ""; }).join(",")); count(); }); });

  // tour: x, y, width, height in the picture's own pixels (510 x 870)
  var NAV = [["vault", 0], ["auth", 102], ["home", 204], ["gen", 306], ["settings", 408]].map(function (n) { return [n[0], n[1] + 6, 798, 90, 66, "Open " + { vault: "Vault", auth: "Authenticator", home: "Home", gen: "Generator", settings: "Settings" }[n[0]]]; });
  var BACK = function (to) { return [to, 6, 8, 56, 56, "Back"]; };
  var T = {
    home: ["Home", "Cerberus always opens here. Each tile is a tool. The red button locks your vault at once. Tap a tile.", [["vault", 24, 278, 224, 128, "Vault"], ["auth", 262, 278, 224, 128, "Authenticator"], ["gen", 24, 420, 224, 128, "Generator"], ["backup", 262, 420, 224, 128, "Backup / Sync"], ["settings", 24, 562, 462, 128, "Settings"]].concat(NAV)],
    vault: ["Vault", "Favorites are at the top, then every type of item, then your folders. The + button adds something new. Tap Example Mail to open it.", [["item", 12, 112, 470, 72, "Example Mail"]].concat(NAV)],
    item: ["An item", "Copy a value with the two-page icon, or show a hidden one with the eye. The pencil edits, and the star makes it a favorite. Tap the arrow to go back.", [BACK("vault")]],
    auth: ["Authenticator", "Six-digit codes for two-step sign-in. The red ring counts down to the next code. Tap a code to copy it, or + to add a site.", NAV],
    gen: ["Generator", "Makes strong passwords, passphrases and usernames. The round arrows make a new one, and Create login saves it straight into a new login.", NAV],
    settings: ["Settings", "Tap Account security, Backup and sync, or Appearance to look inside.", [["security", 12, 134, 474, 56, "Account security"], ["backup", 12, 362, 474, 56, "Backup and sync"], ["look", 12, 419, 474, 56, "Appearance"]].concat(NAV)],
    security: ["Account security", "Choose how soon Cerberus locks, and look after your recovery phrase and image. Yellow-orange buttons can cost you access, so read them first.", [BACK("settings")]],
    backup: ["Backup and sync", "Create an encrypted backup here, and restore one. A backup is the one thing that saves you if this device dies.", [BACK("settings")]],
    look: ["Appearance", "Light or dark, your own accent color, and ten ready-made looks.", [BACK("settings")]]
  };
  var img = $("tImg"), hot = $("tHot"), cur = "";
  function show(k, focus) {
    cur = k; img.src = "img/app-" + k + ".webp"; img.alt = "Cerberus: " + T[k][0]; $("tName").textContent = T[k][0]; $("tText").textContent = T[k][1]; $("tBack").parentNode.style.visibility = k === "home" ? "hidden" : "";
    hot.textContent = "";
    T[k][2].forEach(function (h) { if (h[0] === k) return; var b = document.createElement("button"); b.type = "button"; b.setAttribute("aria-label", h[5]); b.style.cssText = "left:" + h[1] / 5.1 + "%;top:" + h[2] / 8.7 + "%;width:" + h[3] / 5.1 + "%;height:" + h[4] / 8.7 + "%"; b.addEventListener("click", function () { show(h[0], true); }); hot.appendChild(b); });
    if (focus && document.activeElement === document.body && hot.firstChild) hot.firstChild.focus({ preventScroll: true });
  }
  $("tBack").addEventListener("click", function () { show("home", true); });
  $("tText").parentNode.setAttribute("aria-live", "polite");
  Object.keys(T).forEach(function (k) { new Image().src = "img/app-" + k + ".webp"; });

  // highlight the chapter being read
  if ("IntersectionObserver" in window) { var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) links.forEach(function (a) { a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id); }); }); }, { rootMargin: "-20% 0px -70% 0px" }); secs.forEach(function (s) { io.observe(s); }); }

  // printing (and the PDF) always has every chapter
  function full() { q.value = ""; on = "all"; draw(); doc.querySelectorAll("details").forEach(function (d) { d.open = true; }); }
  window.addEventListener("beforeprint", full);
  var p = new URLSearchParams(location.search), want = p.get("on") || get("cerb-man-on"), ua = navigator.userAgent;
  on = ["phone", "windows", "linux", "all"].indexOf(want) >= 0 ? want : /Android|iPhone|iPad/.test(ua) ? "phone" : /Windows/.test(ua) ? "windows" : /Linux/.test(ua) ? "linux" : "all";
  show("home"); draw();
  if (location.hash) { var t = document.querySelector(location.hash); if (t && t.hidden) { on = "all"; draw(); } if (t) setTimeout(function () { t.scrollIntoView(); }, 60); }
})();
