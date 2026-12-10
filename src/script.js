import { en } from "./locales/en.js";
import { pt } from "./locales/pt.js";

const LOCALES = { en, pt };
const STORAGE_KEY = "velocifero_essay_lang";

(function () {
  const bar = document.getElementById("reading-progress");

  function onScroll() {
    if (!bar) return;
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
  }

  document.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  function renderBlocks(blocks) {
    return blocks
      .map((block) => {
        if (typeof block === "string") return block;

        if (block.type === "currencies") {
          const cards = block.items
            .map(
              (item) => `
              <article class="currency-card">
                <span class="currency-card__label">${item.label}</span>
                <h3 class="currency-card__title">${item.title}</h3>
                <p class="currency-card__text">${item.text}</p>
              </article>
            `,
            )
            .join("");
          return `<div class="currency-grid">${cards}</div>`;
        }

        if (block.type === "practices") {
          const items = block.items
            .map((item) => `<li class="practice-list__item">${item}</li>`)
            .join("");
          return `<ul class="practice-list">${items}</ul>`;
        }

        return "";
      })
      .join("");
  }

  function applyLocale(lang) {
    const activeLang = lang === "pt" ? "pt" : "en";
    const data = LOCALES[activeLang];

    document.documentElement.lang = data.htmlLang;
    document.title = data.title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", data.description);

    const tocNav = document.getElementById("toc-nav");
    if (tocNav) tocNav.setAttribute("aria-label", data.tocAriaLabel);

    document.getElementById("hero-subtitle").textContent = data.hero.subtitle;
    document.getElementById("hero-lede").textContent = data.hero.lede;

    document.getElementById("hero-meta").innerHTML = data.hero.meta
      .map(
        (m) =>
          `<div class="hero__meta-item"><dt>${m.dt}</dt><dd>${m.dd}</dd></div>`,
      )
      .join("");

    document.getElementById("hero-actions").innerHTML = `
      <a class="btn btn--primary" href="${data.hero.primaryCta.href}">${data.hero.primaryCta.label}</a>
      <a class="btn" href="${data.hero.pdfCta.href}" download="${data.hero.pdfCta.download}">${data.hero.pdfCta.label}</a>
    `;

    const coverImg = document.getElementById("cover-image");
    if (coverImg) coverImg.alt = data.hero.coverAlt;
    document.getElementById("cover-caption").textContent =
      data.hero.coverCaption;

    document.getElementById("toc-list").innerHTML = data.toc
      .map(
        (item) =>
          `<a class="toc__link" href="#${item.id}"><span class="toc__index">${item.index}</span>${item.label}</a>`,
      )
      .join("");

    document.getElementById("essay-intro").innerHTML = data.intro.join("");

    document.getElementById("essay-sections").innerHTML = data.sections
      .map(
        (sec) => `
        <h2 class="section-heading" id="${sec.id}">
          <span class="section-heading__label">${sec.label}</span>
          <span>${sec.title}</span>
        </h2>
        <div class="section-divider" aria-hidden="true"></div>
        ${renderBlocks(sec.blocks)}
      `,
      )
      .join("");

    document.getElementById("essay-endmark").textContent = data.endmark;
    document.getElementById("essay-colophon").innerHTML = data.colophon
      .map((item) => `<span>${item}</span>`)
      .join("");

    document.getElementById("footer-refs").innerHTML = `
      <strong class="site-footer__refs-title">${data.footer.title}</strong>
      ${data.footer.body}
      <span class="site-footer__download-wrap">
        <a class="site-footer__link" href="${data.hero.pdfCta.href}" download="${data.hero.pdfCta.download}">${data.footer.downloadLabel}</a>
      </span>
    `;

    document.querySelectorAll("[data-set-lang]").forEach((btn) => {
      const isSelected = btn.getAttribute("data-set-lang") === activeLang;
      btn.classList.toggle("is-active", isSelected);
      btn.setAttribute("aria-pressed", String(isSelected));
    });

    try {
      localStorage.setItem(STORAGE_KEY, activeLang);
    } catch (_) {}

    onScroll();
  }

  function init() {
    document.querySelectorAll("[data-set-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyLocale(btn.getAttribute("data-set-lang"));
      });
    });

    let savedLang = "en";
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === "pt" || stored === "en") savedLang = stored;
    } catch (_) {
      savedLang = "en";
    }

    applyLocale(savedLang);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();