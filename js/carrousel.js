/**
 * Carrousels : chaque rangée [data-carrousel] défile en glissant (le CSS
 * s'en charge, voir carrousel.css). Le script ajoute dessous un repère
 * « 1 / 4 » et, à la souris, des flèches. Sans lui, la rangée défile quand
 * même.
 */

export function initCarrousels() {
  document.querySelectorAll("[data-carrousel]").forEach((rangee) => {
    if (!(rangee instanceof HTMLElement)) {
      return;
    }
    const cartes = () => Array.from(rangee.children).filter((carte) => carte instanceof HTMLElement);
    if (cartes().length < 2) {
      return;
    }

    const commandes = document.createElement("div");
    commandes.className = "carrousel-commandes cap";
    commandes.innerHTML =
      '<span class="carrousel-compte" aria-hidden="true"></span>' +
      '<span class="carrousel-fleches">' +
      '<button class="carrousel-fleche" type="button" data-sens="-1" aria-label="Précédent"><span aria-hidden="true">←</span></button>' +
      '<button class="carrousel-fleche" type="button" data-sens="1" aria-label="Suivant"><span aria-hidden="true">→</span></button>' +
      "</span>";
    rangee.after(commandes);

    const compte = /** @type {HTMLElement} */ (commandes.querySelector(".carrousel-compte"));
    const prec = /** @type {HTMLButtonElement} */ (commandes.querySelector('[data-sens="-1"]'));
    const suiv = /** @type {HTMLButtonElement} */ (commandes.querySelector('[data-sens="1"]'));

    function mettreAJour() {
      commandes.hidden = rangee.scrollWidth <= rangee.clientWidth + 4;
      const liste = cartes();
      const bord = rangee.getBoundingClientRect().left + (Number.parseFloat(getComputedStyle(rangee).paddingLeft) || 0);
      let courante = 0;
      liste.forEach((carte, i) => {
        if (carte.getBoundingClientRect().left - bord < liste[courante].getBoundingClientRect().left - bord && carte.getBoundingClientRect().left - bord >= -4) {
          courante = i;
        }
      });
      const fin = rangee.scrollLeft + rangee.clientWidth >= rangee.scrollWidth - 4;
      if (fin) {
        courante = liste.length - 1;
      }
      compte.textContent = `${courante + 1} / ${liste.length}`;
      prec.disabled = rangee.scrollLeft <= 4;
      suiv.disabled = fin;
    }

    commandes.addEventListener("click", (event) => {
      const bouton = event.target instanceof Element ? event.target.closest("[data-sens]") : null;
      if (!(bouton instanceof HTMLElement)) {
        return;
      }
      const pas = (cartes()[0]?.getBoundingClientRect().width ?? rangee.clientWidth) + 16;
      rangee.scrollBy({ left: Number(bouton.dataset.sens) * pas, behavior: "smooth" });
    });

    rangee.addEventListener("scroll", () => window.requestAnimationFrame(mettreAJour), { passive: true });
    window.addEventListener("resize", mettreAJour);
    mettreAJour();
  });
}
