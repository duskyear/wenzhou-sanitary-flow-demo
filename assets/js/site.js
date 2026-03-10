const siteConfig = {
  company: "Wenzhou Sanitary Flow",
  tagline: "Sanitary Stainless Steel Valves & Fittings",
  email: "info@example.com",
  whatsapp: "+86-000-0000-0000",
  location: "Wenzhou, China",
};

function getBasePath() {
  return document.body.dataset.base || "./";
}

function joinBase(path) {
  const base = getBasePath();
  return `${base}${path}`;
}

function mountHeader() {
  const target = document.querySelector("[data-site-header]");
  if (!target) return;

  const currentPage = document.body.dataset.page || "";
  const links = [
    { id: "home", href: joinBase("index.html"), label: "Home" },
    { id: "products", href: joinBase("products/index.html"), label: "Products" },
    { id: "applications", href: joinBase("applications.html"), label: "Applications" },
    { id: "about", href: joinBase("about.html"), label: "About Us" },
    { id: "contact", href: joinBase("contact.html"), label: "Contact" },
  ];

  const navMarkup = links
    .map(
      (link) => `
        <a class="nav-link ${currentPage === link.id ? "is-active" : ""}" href="${link.href}">
          ${link.label}
        </a>
      `
    )
    .join("");

  target.innerHTML = `
    <header class="site-header">
      <div class="container header-shell">
        <a class="brand" href="${joinBase("index.html")}" aria-label="${siteConfig.company}">
          <span class="brand-mark">WS</span>
          <span class="brand-copy">
            <span class="brand-name">${siteConfig.company}</span>
            <span class="brand-tagline">${siteConfig.tagline}</span>
          </span>
        </a>
        <nav class="site-nav" aria-label="Primary">
          <div class="nav-links">${navMarkup}</div>
        </nav>
        <a class="button button-primary header-cta" href="${joinBase("contact.html")}">Request a Quote</a>
        <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="mobile-nav">
          <span class="sr-only">Toggle navigation</span>
          <span class="nav-toggle-bar"></span>
          <span class="nav-toggle-bar"></span>
          <span class="nav-toggle-bar"></span>
        </button>
      </div>
      <div class="container mobile-panel" id="mobile-nav">
        <nav aria-label="Mobile">
          <div class="nav-links">${navMarkup}</div>
        </nav>
        <div class="button-group">
          <a class="button button-primary" href="${joinBase("contact.html")}">Request a Quote</a>
        </div>
      </div>
    </header>
  `;
}

function mountFooter() {
  const target = document.querySelector("[data-site-footer]");
  if (!target) return;

  target.innerHTML = `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div class="stack-md">
            <h3>${siteConfig.company}</h3>
            <p>Sanitary stainless steel valves and fittings for hygienic process systems.</p>
          </div>
          <div class="stack-md">
            <h4>Quick Links</h4>
            <div class="footer-list">
              <a href="${joinBase("index.html")}">Home</a>
              <a href="${joinBase("products/index.html")}">Products</a>
              <a href="${joinBase("applications.html")}">Applications</a>
              <a href="${joinBase("about.html")}">About Us</a>
              <a href="${joinBase("contact.html")}">Contact</a>
            </div>
          </div>
          <div class="stack-md">
            <h4>Product Links</h4>
            <div class="footer-list">
              <a href="${joinBase("products/sanitary-butterfly-valve.html")}">Butterfly Valve</a>
              <a href="${joinBase("products/sanitary-ball-valve.html")}">Ball Valve</a>
              <a href="${joinBase("products/tri-clamp-fittings.html")}">Tri-Clamp Fittings</a>
              <a href="${joinBase("products/index.html#check-valve")}">Check Valve</a>
              <a href="${joinBase("products/index.html#sight-glass")}">Sight Glass</a>
            </div>
          </div>
          <div class="stack-md">
            <h4>Contact</h4>
            <div class="footer-list">
              <a href="mailto:${siteConfig.email}">${siteConfig.email}</a>
              <a href="https://wa.me/860000000000" target="_blank" rel="noreferrer">${siteConfig.whatsapp}</a>
              <span>${siteConfig.location}</span>
            </div>
          </div>
        </div>
        <div class="footer-meta">
          <p>
            <span id="footer-year"></span> ${siteConfig.company}. Demo website for portfolio use.
            <!-- TODO: Replace placeholder contact info and add real legal/business details. -->
          </p>
        </div>
      </div>
    </footer>
  `;
}

function setupMobileNav() {
  const toggle = document.querySelector(".nav-toggle");
  const panel = document.querySelector(".mobile-panel");

  if (!toggle || !panel) return;

  toggle.addEventListener("click", () => {
    const isOpen = panel.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
}

function showInlineSuccess(form, message) {
  let status = form.querySelector(".inline-success");
  if (!status) {
    status = document.createElement("div");
    status.className = "inline-success";
    form.appendChild(status);
  }
  status.textContent = message;
}

function bindForms() {
  document.querySelectorAll("[data-rfq-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      if (!form.reportValidity()) return;

      const successTarget = form.dataset.successTarget;
      form.reset();

      if (successTarget) {
        const shell = form.closest("[data-form-shell]");
        const successNode = document.getElementById(successTarget);

        if (shell) shell.hidden = true;
        if (successNode) {
          successNode.hidden = false;
          successNode.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        return;
      }

      showInlineSuccess(
        form,
        "Inquiry details received. This static demo shows a success state only. Connect your real form service later."
      );
    });
  });
}

function setCurrentYear() {
  const yearNode = document.getElementById("footer-year");
  if (yearNode) {
    yearNode.textContent = new Date().getFullYear();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  mountHeader();
  mountFooter();
  setupMobileNav();
  bindForms();
  setCurrentYear();
});
