/* Pallato | Agrishow 2027
   Ajustes rápidos de campanha ficam neste bloco. */

const CONFIG = {
  // WhatsApp comercial no formato internacional, só dígitos. Ex.: "5516999999999"
  // Enquanto estiver vazio, os botões caem no e-mail comercial.
  whatsapp: "",
  email: "comercial@buffetpallato.com.br",
  telefone: "+551636028500",
  feira: "26 a 30 de abril de 2027",
};

(function () {
  "use strict";

  /* ---------- navegação ---------- */
  const nav = document.querySelector(".nav");
  const toggle = document.querySelector(".nav__toggle");

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    nav.querySelectorAll(".nav__links a").forEach((a) =>
      a.addEventListener("click", () => {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      })
    );
  }

  const onScroll = () => {
    if (!nav) return;
    nav.classList.toggle("is-solid", window.scrollY > 40);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- revelação no scroll ---------- */
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && items.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add("is-in"));
  }

  /* ---------- captura de UTM ---------- */
  const params = new URLSearchParams(window.location.search);
  const utm = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"]
    .filter((k) => params.get(k))
    .map((k) => k + "=" + params.get(k))
    .join(" | ");

  /* ---------- botões de WhatsApp ---------- */
  const waLinks = document.querySelectorAll("[data-wa]");

  const buildMessage = (el) => {
    const origem = el.getAttribute("data-wa") || "Landing Agrishow 2027";
    return (
      "Olá, vim pelo site da Agrishow 2027 (" +
      origem +
      "). Quero saber sobre reservas para a feira."
    );
  };

  if (CONFIG.whatsapp) {
    waLinks.forEach((el) => {
      el.href =
        "https://wa.me/" +
        CONFIG.whatsapp +
        "?text=" +
        encodeURIComponent(buildMessage(el));
      el.target = "_blank";
      el.rel = "noopener";
    });
  }

  /* ---------- formulário ---------- */
  const form = document.querySelector("#form-proposta");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      const data = new FormData(form);
      const get = (k) => (data.get(k) || "").toString().trim();

      const assunto =
        "Agrishow 2027 | Proposta para " + (get("empresa") || "nova empresa");

      const corpo = [
        "Nome: " + get("nome"),
        "Empresa: " + get("empresa"),
        "Cargo: " + get("cargo"),
        "Contato: " + get("contato"),
        "Formato de interesse: " + get("formato"),
        "",
        "Mensagem:",
        get("mensagem") || "(sem mensagem)",
        "",
        "---",
        "Origem: página " + window.location.pathname + (utm ? " | " + utm : ""),
      ].join("\n");

      if (CONFIG.whatsapp) {
        window.open(
          "https://wa.me/" +
            CONFIG.whatsapp +
            "?text=" +
            encodeURIComponent(assunto + "\n\n" + corpo),
          "_blank",
          "noopener"
        );
      } else {
        window.location.href =
          "mailto:" +
          CONFIG.email +
          "?subject=" +
          encodeURIComponent(assunto) +
          "&body=" +
          encodeURIComponent(corpo);
      }
    });
  }

  /* ---------- ano no rodapé ---------- */
  document.querySelectorAll("[data-ano]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
})();
