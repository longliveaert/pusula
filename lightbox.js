// Ekran görüntüsü büyütücü: resme tıklayınca sayfanın üstünde açılır; Esc, ✕ ya da dışına tıklayınca kapanır.
(function () {
  var en = (document.documentElement.lang || "").indexOf("en") === 0;
  var box = document.createElement("div");
  box.className = "lightbox";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.setAttribute("aria-label", en ? "Screenshot" : "Ekran görüntüsü");
  box.hidden = true;
  box.innerHTML = '<button type="button" class="lb-close" aria-label="' + (en ? "Close" : "Kapat") + '">✕</button>' +
    '<figure><img alt=""><figcaption></figcaption></figure>';
  document.body.appendChild(box);
  var img = box.querySelector("img"), cap = box.querySelector("figcaption"), closeBtn = box.querySelector(".lb-close");
  var last = null;

  function open(a) {
    var small = a.querySelector("img"), fc = a.parentNode.querySelector("figcaption");
    img.src = a.getAttribute("href");
    img.alt = small ? small.alt : "";
    cap.textContent = fc ? fc.textContent : "";
    last = a;
    box.hidden = false;
    document.body.classList.add("lb-open");
    closeBtn.focus();
  }

  function close() {
    if (box.hidden) return;
    box.hidden = true;
    img.removeAttribute("src");
    document.body.classList.remove("lb-open");
    if (last) last.focus();
  }

  document.querySelectorAll(".gallery a").forEach(function (a) {
    a.addEventListener("click", function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.button === 1) return;   // yeni sekmede açmak isteyen açsın
      e.preventDefault();
      open(a);
    });
  });
  box.addEventListener("click", function (e) {
    if (e.target !== img) close();          // resmin dışı (arka plan, yazı, ✕) kapatır
  });
  document.addEventListener("keydown", function (e) {
    if (box.hidden) return;
    if (e.key === "Escape") close();
    else if (e.key === "Tab") { e.preventDefault(); closeBtn.focus(); }   // odak pencerede kalır (tek odaklanabilir öğe ✕)
  });
})();
