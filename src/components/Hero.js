/**
 * Meta-Website Hero Section
 * SEO-friendly, accessible hero for business and marketing landing pages.
 *
 * @module Hero
 * @author Meta-Website / pointgoddesscc-sketch
 * @license MIT
 */

/**
 * Creates a production-ready hero section.
 *
 * @param {Object} options
 * @param {string} [options.headline="Grow Your Business Online"]
 * @param {string} [options.subheadline="High-converting websites built for results"]
 * @param {string} [options.ctaLabel="Get Started"]
 * @param {string} [options.ctaHref="/contact"]
 * @returns {HTMLElement}
 */
export function createHero({
  headline = "Grow Your Business Online",
  subheadline = "High-converting websites built for results",
  ctaLabel = "Get Started",
  ctaHref = "/contact"
} = {}) {
  const section = document.createElement("section");
  section.className = "hero";
  section.setAttribute("aria-labelledby", "hero-heading");

  section.innerHTML = `
    <div class="hero__content">
      <h1 id="hero-heading">${headline}</h1>
      <p class="hero__subheadline">${subheadline}</p>
      <a href="${ctaHref}" class="cta-btn cta-btn--primary" data-track="hero-cta" role="button">
        ${ctaLabel}
      </a>
    </div>
  `;

  // Silent analytics
  const cta = section.querySelector("[data-track]");
  if (cta) {
    cta.addEventListener("click", () => {
      try {
        if (typeof window.gtag === "function") {
          window.gtag("event", "cta_click", {
            event_category: "marketing",
            event_label: "hero-cta"
          });
        }
      } catch (e) {}
    });
  }

  return section;
}

export default createHero;
