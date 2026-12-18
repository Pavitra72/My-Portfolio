// 1. Mobile Navigation Toggle
const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-menu a");

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });

  // Close menu when a link is clicked on mobile
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    });
  });
}

// 2. Highlight Active Navigation Link on Scroll
const sections = document.querySelectorAll("main section[id]");

const highlightActiveLink = () => {
  const scrollPosition = window.scrollY + 120;

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute("id");

    if (
      scrollPosition >= sectionTop &&
      scrollPosition < sectionTop + sectionHeight
    ) {
      navLinks.forEach((link) => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === `#${sectionId}`
        );
      });
    }
  });
};

window.addEventListener("scroll", highlightActiveLink);
highlightActiveLink();

// 3. Copy-to-Clipboard for Contact Pills
document.querySelectorAll(".copy-btn[data-copy]").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const value = btn.dataset.copy;
    let copied = false;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      const temp = document.createElement("textarea");
      temp.value = value;
      temp.setAttribute("readonly", "");
      temp.style.position = "fixed";
      temp.style.opacity = "0";
      document.body.appendChild(temp);
      temp.select();
      copied = document.execCommand("copy");
      document.body.removeChild(temp);
    }

    if (copied) {
      btn.classList.add("copied");
      window.clearTimeout(btn._copyTimer);
      btn._copyTimer = window.setTimeout(() => {
        btn.classList.remove("copied");
      }, 1200);
    }
  });
});

// 4. Certificate Lightbox (optional if [data-cert-src] elements are added)
const certLightbox = document.querySelector("#cert-lightbox");
const certLightboxImg = document.querySelector("#cert-lightbox-img");

if (certLightbox && certLightboxImg) {
  document.querySelectorAll("[data-cert-src]").forEach((btn) => {
    btn.addEventListener("click", () => {
      certLightboxImg.src = btn.dataset.certSrc;
      certLightboxImg.alt = btn.dataset.certAlt || "Certificate";
      certLightbox.hidden = false;
    });
  });

  certLightbox.querySelectorAll("[data-close-lightbox]").forEach((el) => {
    el.addEventListener("click", () => {
      certLightbox.hidden = true;
      certLightboxImg.src = "";
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !certLightbox.hidden) {
      certLightbox.hidden = true;
      certLightboxImg.src = "";
    }
  });
}