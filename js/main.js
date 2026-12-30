// ===== EDIT THESE THREE SETTINGS =====
const CONFIG = {
  instagramUrl: "https://www.instagram.com/",
  email: "nuvyra.hq@gmail.com",
  formEndpoint: "https://formspree.io/f/YOUR_FORM_ID"
};
// ====================================

// Email and Instagram links
document.querySelectorAll("[data-email]").forEach(a => {
  a.href = "mailto:" + CONFIG.email;
  a.textContent = CONFIG.email;
});
document.querySelectorAll("[data-instagram]").forEach(a => a.href = CONFIG.instagramUrl);

// Enquiry form: uses Formspree, or opens an email if not set up yet
const form = document.getElementById("enquiry");
if (form) {
  form.action = CONFIG.formEndpoint;
  form.addEventListener("submit", e => {
    if (!CONFIG.formEndpoint.includes("YOUR_FORM_ID")) return;
    e.preventDefault();
    const body = [...new FormData(form)].map(([k, v]) => k + ": " + v).join("\n");
    location.href = "mailto:" + CONFIG.email + "?subject=Website%20enquiry&body=" + encodeURIComponent(body);
    document.getElementById("status").textContent =
      "Your email app should open. Press send there to complete your enquiry, or email " + CONFIG.email + ".";
  });
}

// FAQ, loaded from data/faq.json (needs a web server, such as GitHub Pages)
const faq = document.getElementById("faq");
if (faq) {
  fetch("data/faq.json")
    .then(r => r.ok ? r.json() : Promise.reject())
    .then(items => faq.replaceChildren(...items.map(item => {
      const d = document.createElement("details");
      const s = document.createElement("summary");
      const p = document.createElement("p");
      s.textContent = item.q;
      p.textContent = item.a;
      d.append(s, p);
      return d;
    })))
    .catch(() => {});  // keeps the fallback text
}
