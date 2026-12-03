(() => {
  const header = document.querySelector(".site-header");
  const nav = document.querySelector("#site-nav");
  const toggle = document.querySelector(".nav-toggle");
  const main = document.querySelector("main");
  const footer = document.querySelector(".site-footer");
  const year = document.querySelector("#year");
  const form = document.querySelector("#contact-form");
  const note = document.querySelector("#form-note");
  const dialog = document.querySelector("#lightbox");
  const dialogImage = dialog.querySelector("img");
  const dialogClose = dialog.querySelector(".lightbox-close");
  const phone = (document.body.dataset.whatsapp || "").replace(/\D/g, "");

  if (year) year.textContent = String(new Date().getFullYear());

  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const setMenu = (open) => {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("nav-open", open);
    main.inert = open;
    footer.inert = open;
  };

  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    setMenu(open);
    if (open) nav.querySelector("a").focus();
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (toggle.getAttribute("aria-expanded") === "true") setMenu(false);
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      toggle.focus();
    }
  });

  const spies = [...document.querySelectorAll("[data-spy]")];
  const sections = spies
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          spies.forEach((link) => {
            const current = link.getAttribute("href") === `#${entry.target.id}`;
            if (current) link.setAttribute("aria-current", "true");
            else link.removeAttribute("aria-current");
          });
        });
      },
      { rootMargin: "-45% 0px -48% 0px", threshold: 0.01 }
    );
    sections.forEach((section) => spy.observe(section));
  }

  document.querySelectorAll(".wa-link").forEach((link) => {
    if (phone) link.href = `https://wa.me/${phone}`;
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    if (!phone) {
      note.textContent = "El WhatsApp del estudio todavía no está cargado.";
      return;
    }

    const data = new FormData(form);
    const text = [
      "Hola Suona, quiero reservar una sesión.",
      `Soy ${data.get("nombre")}.`,
      `Necesito: ${data.get("proyecto")}.`,
      String(data.get("mensaje") || "").trim()
    ].filter(Boolean).join(" ");

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
    const opened = window.open(url, "_blank", "noopener,noreferrer");
    if (!opened) window.location.assign(url);
    note.textContent = "Se abrió WhatsApp con tu mensaje.";
  });

  document.querySelectorAll(".shot button").forEach((button) => {
    button.addEventListener("click", () => {
      dialogImage.src = button.dataset.full;
      dialogImage.alt = button.dataset.alt || "";
      dialog.showModal();
    });
  });

  dialogClose.addEventListener("click", () => dialog.close());

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener("close", () => {
    dialogImage.removeAttribute("src");
  });
})();
