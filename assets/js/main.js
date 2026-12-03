// Small progressive enhancements; the page is complete without JavaScript.
(function () {
  "use strict";

  // ---- Publications: "Selected" / "All Papers" ----------------------------------------------
  // Without this script (no "js" class on <html>) every paper is listed and the switch is hidden.
  var pubs = document.getElementById("publications");
  var btnSelected = document.getElementById("pub-selected");
  var btnAll = document.getElementById("pub-all");

  function showAll(all) {
    if (!pubs) return;
    pubs.classList.toggle("show-all", all);
    if (btnSelected && btnAll) {
      btnSelected.classList.toggle("selected-button", !all);
      btnAll.classList.toggle("selected-button", all);
      btnSelected.setAttribute("aria-pressed", String(!all));
      btnAll.setAttribute("aria-pressed", String(all));
    }
  }

  if (pubs && btnSelected && btnAll) {
    var total = pubs.querySelectorAll(".pub, .pub-note").length;
    var selected = pubs.querySelectorAll(".pub[data-selected]").length;
    btnSelected.textContent = "Selected (" + selected + ")";
    btnAll.textContent = "All Papers (" + total + ")";
    btnSelected.addEventListener("click", function () { showAll(false); });
    btnAll.addEventListener("click", function () { showAll(true); });
  }

  // A link to a paper that "Selected" hides (from the news, a project, or another site) shows all
  // papers first, so the browser can scroll to it.
  function isHidden(el) {
    return pubs && pubs.contains(el) && !pubs.classList.contains("show-all") &&
      el.matches(".pub:not([data-selected]), .pub-note");
  }
  function targetOf(hash) {
    if (!hash || hash.length < 2) return null;
    try { return document.getElementById(decodeURIComponent(hash.slice(1))); } catch (e) { return null; }
  }
  document.addEventListener("click", function (event) {
    var link = event.target.closest ? event.target.closest('a[href^="#"]') : null;
    var target = link && targetOf(link.getAttribute("href"));
    if (target && isHidden(target)) showAll(true);
  });
  window.addEventListener("hashchange", function () {
    var target = targetOf(location.hash);
    if (target && isHidden(target)) { showAll(true); target.scrollIntoView(); }
  });
  var initial = targetOf(location.hash);
  if (initial && isHidden(initial)) { showAll(true); initial.scrollIntoView(); }

  // ---- A click on a card image shows the whole figure at full size --------------------------
  // Without this script the link opens the image file itself.
  var thumbs = Array.prototype.slice.call(document.querySelectorAll("a.pub-img[data-zoom]"));
  if (thumbs.length && typeof HTMLDialogElement === "function") {
    var dialog = document.createElement("dialog");
    dialog.className = "lightbox";
    dialog.setAttribute("aria-label", "Figure");
    dialog.innerHTML =
      '<div class="lightbox-stage"><img class="lightbox-img" alt=""></div>' +
      '<p class="lightbox-caption"></p>' +
      '<button class="lightbox-close" type="button" aria-label="Close">&times;</button>';
    document.body.appendChild(dialog);
    var stage = dialog.querySelector(".lightbox-stage");
    var figure = dialog.querySelector(".lightbox-img");
    var caption = dialog.querySelector(".lightbox-caption");
    var opener = null;

    // On a narrow screen the fitted figure is small: a click on it switches to a larger,
    // scrollable view and back.
    var updateZoom = function () {
      var zoomed = dialog.classList.contains("zoomed");
      var small = figure.clientWidth > 0 && figure.clientWidth < 1000 &&
        figure.naturalWidth > figure.clientWidth * 1.3;
      dialog.classList.toggle("can-zoom", zoomed || small);
      var hint = caption.querySelector("span");
      var verb = window.matchMedia && window.matchMedia("(hover: none)").matches ? "Tap" : "Click";
      if (hint) hint.textContent = zoomed ? verb + " the figure to fit it to the screen"
        : (small ? verb + " the figure to enlarge it" : "");
    };

    thumbs.forEach(function (thumb) {
      thumb.addEventListener("click", function (event) {
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        var image = thumb.querySelector("img");
        var title = thumb.parentNode.querySelector(".pub-title");
        opener = thumb;
        dialog.classList.remove("zoomed", "can-zoom");
        figure.alt = image ? image.alt : "";
        figure.src = thumb.href;
        caption.textContent = title ? title.textContent : "";
        caption.appendChild(document.createElement("span"));
        dialog.showModal();
        updateZoom();
      });
    });
    figure.addEventListener("load", updateZoom);
    window.addEventListener("resize", function () { if (dialog.open) updateZoom(); });
    figure.addEventListener("click", function () {
      if (!dialog.classList.contains("can-zoom")) { dialog.close(); return; }
      dialog.classList.toggle("zoomed");
      stage.scrollTop = 0;
      stage.scrollLeft = 0;
      updateZoom();
    });
    dialog.querySelector(".lightbox-close").addEventListener("click", function () { dialog.close(); });
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog || event.target === stage || event.target === caption) dialog.close();
    });
    dialog.addEventListener("close", function () {
      figure.removeAttribute("src");
      if (opener) opener.focus({ preventScroll: true });
      opener = null;
    });
  }

  // ---- Bio photo: with more than one photo in the stack, hovering shows the next one ---------
  // (as on the reference page); leaving the photo goes back to the first.
  var stack = document.querySelector("#bio-photo .bio-photo-stack");
  var photos = stack ? stack.querySelectorAll("img") : [];
  if (photos.length > 1) {
    var photoCaption = document.querySelector("#bio-photo .bio-caption");
    var nextPhoto = 1;
    stack.classList.add("multi");
    stack.addEventListener("mouseenter", function () {
      Array.prototype.forEach.call(photos, function (img) { img.classList.remove("active"); });
      photos[nextPhoto].classList.add("active");
      if (photoCaption) photoCaption.textContent = photos[nextPhoto].getAttribute("data-caption") || "";
      nextPhoto = nextPhoto === photos.length - 1 ? 1 : nextPhoto + 1;
    });
    stack.addEventListener("mouseleave", function () {
      Array.prototype.forEach.call(photos, function (img) { img.classList.remove("active"); });
      if (photoCaption) photoCaption.textContent = photos[0].getAttribute("data-caption") || "";
    });
  }

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
