/**
 * Tatouages, ordinateur : la frise d'un chapitre défile vers la gauche
 * pendant qu'on descend la page. Le chapitre s'allonge d'autant que la frise
 * déborde (--course) ; tant qu'on parcourt cette longueur, la frise et la
 * colonne du titre restent collées à l’écran (tatouages.css) et la frise
 * avance au même rythme que la page. Ailleurs (téléphone, tablette, écran
 * bas, mouvement réduit), la frise se fait glisser au doigt, sans script.
 */

const ECRAN = "(min-width: 1024px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)";

export function initFrises() {
  const frises = Array.from(document.querySelectorAll(".chapitre"))
    .map((chapitre) => ({
      chapitre,
      corps: chapitre.querySelector(".chapitre-corps"),
      piste: chapitre.querySelector(".chapitre-piste"),
      debut: 0,
      course: 0,
    }))
    .filter(({ chapitre, corps, piste }) => chapitre instanceof HTMLElement && corps instanceof HTMLElement && piste instanceof HTMLElement);
  if (frises.length === 0 || !("ResizeObserver" in window)) {
    return;
  }

  const ecran = window.matchMedia(ECRAN);
  let image = 0;

  function mesurer() {
    frises.forEach((frise) => {
      const { chapitre, corps, piste } = frise;
      // Un chapitre caché (un autre thème est ouvert) n'a pas de boîte.
      const active = ecran.matches && corps.offsetParent !== null;
      chapitre.classList.toggle("est-frise", active);
      if (!active) {
        frise.course = 0;
        chapitre.style.removeProperty("--course");
        piste.style.removeProperty("transform");
        return;
      }
      frise.course = Math.max(0, Math.round(piste.offsetWidth - corps.clientWidth));
      chapitre.style.setProperty("--course", `${frise.course}px`);
      const haut = Number.parseFloat(getComputedStyle(corps).top) || 0;
      const marge = Number.parseFloat(getComputedStyle(chapitre).paddingTop) || 0;
      frise.debut = chapitre.getBoundingClientRect().top + window.scrollY + marge - haut;
    });
    deplacer();
  }

  function deplacer() {
    image = 0;
    frises.forEach(({ chapitre, piste, debut, course }) => {
      if (!chapitre.classList.contains("est-frise")) {
        return;
      }
      const avance = Math.min(Math.max(window.scrollY - debut, 0), course);
      piste.style.transform = `translate3d(${-avance}px, 0, 0)`;
    });
  }

  let attente = 0;
  function remesurer() {
    cancelAnimationFrame(attente);
    attente = requestAnimationFrame(mesurer);
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!image) {
        image = requestAnimationFrame(deplacer);
      }
    },
    { passive: true }
  );

  // Changement de thème, de taille d'écran, polices chargées : on remesure.
  const observateur = new ResizeObserver(remesurer);
  frises.forEach(({ corps, piste }) => {
    observateur.observe(corps);
    observateur.observe(piste);
  });
  ecran.addEventListener("change", remesurer);
  window.addEventListener("load", remesurer);
  document.fonts?.ready.then(remesurer);

  // Au clavier : une planche qui prend le focus hors de la vue est amenée sous les yeux.
  frises.forEach((frise) => {
    frise.piste.addEventListener("focusin", (event) => {
      const planche = event.target instanceof Element ? event.target.closest(".chapitre-piste > figure") : null;
      if (!(planche instanceof HTMLElement) || !frise.chapitre.classList.contains("est-frise")) {
        return;
      }
      const bord = Number.parseFloat(getComputedStyle(frise.piste).paddingLeft) || 0;
      const avance = Math.min(Math.max(window.scrollY - frise.debut, 0), frise.course);
      const gauche = planche.offsetLeft - avance;
      if (gauche >= 0 && gauche + planche.offsetWidth <= frise.corps.clientWidth) {
        return;
      }
      const voulue = Math.min(Math.max(planche.offsetLeft - bord, 0), frise.course);
      window.scrollTo({ top: frise.debut + voulue, behavior: "instant" });
    });
  });
}
