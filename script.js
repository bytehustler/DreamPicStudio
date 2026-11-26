/* ==========================================================
   EDIT HERE
   Paste an image path or URL for any slot (e.g. "images/hero.jpg").
   Leave "" to keep the beige placeholder.
   ========================================================== */
const SITE = {
  whatsappNumber: "917588627117", // country code + number, no + or spaces
  images: {
    hero: "",
    about: "",
    family: "", baby: "", maternity: "", weddings: "", events: "",
    g1: "", g2: "", g3: "", g4: "", g5: "", g6: "", g7: "", g8: "", g9: ""
  }
};

document.documentElement.classList.add("js");

/* Fill image slots */
document.querySelectorAll("[data-slot]").forEach(function (slot) {
  var url = SITE.images[slot.dataset.slot];
  if (!url) return;
  var img = new Image();
  img.alt = slot.dataset.alt || "";
  img.loading = slot.dataset.slot === "hero" ? "eager" : "lazy";
  img.onload = function () { slot.classList.add("has-img"); };
  img.src = url;
  slot.appendChild(img);
});

/* Mobile menu */
var toggle = document.querySelector(".nav-toggle");
var menu = document.getElementById("menu");
toggle.addEventListener("click", function () {
  var open = menu.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});
menu.addEventListener("click", function (e) {
  if (e.target.tagName === "A") {
    menu.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }
});

/* Gentle reveal on scroll */
var revealEls = document.querySelectorAll(".section .head, .section .text, .cat, .masonry .slot, form, .map, .phone");
revealEls.forEach(function (el) { el.classList.add("reveal"); });
if ("IntersectionObserver" in window) {
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(function (el) { io.observe(el); });
} else {
  revealEls.forEach(function (el) { el.classList.add("in"); });
}

/* Lightbox for gallery photos */
var lb = document.getElementById("lightbox");
var lbImg = lb.querySelector("img");
document.querySelector(".masonry").addEventListener("click", function (e) {
  var slot = e.target.closest(".slot.has-img");
  if (!slot) return;
  var img = slot.querySelector("img");
  lbImg.src = img.src;
  lbImg.alt = img.alt;
  lb.showModal();
});
lb.addEventListener("click", function (e) { if (e.target === lb || e.target.classList.contains("lb-close")) lb.close(); });

/* Enquiry form -> WhatsApp message */
var form = document.getElementById("enquiryForm");
var err = document.getElementById("formError");
form.addEventListener("submit", function (e) {
  e.preventDefault();
  var d = new FormData(form);
  var name = (d.get("name") || "").trim();
  var phone = (d.get("phone") || "").trim();
  if (!name || !phone) { err.hidden = false; return; }
  err.hidden = true;
  var lines = [
    "Hello Dream Pic Studio, I would like to enquire about a shoot.",
    "Name: " + name,
    "Phone: " + phone,
    "Type of shoot: " + d.get("type")
  ];
  if (d.get("date")) lines.push("Preferred date: " + d.get("date"));
  if ((d.get("message") || "").trim()) lines.push("Message: " + d.get("message").trim());
  window.open("https://wa.me/" + SITE.whatsappNumber + "?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
});
