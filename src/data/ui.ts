import type { Bil } from "../lib/lang";
import type { Source } from "./tools";

const sourceLabels: Record<Source["state"], Bil> = {
  public: { en: "Source code", fr: "Code source" },
  private: { en: "source not public yet", fr: "source pas encore ouverte" },
  planned: { en: "opening planned", fr: "ouverture prévue" },
};

export const ui = {
  nav: {
    backToCv: { en: "Portfolio", fr: "Portfolio" } as Bil,
  },
  hero: {
    eyebrow: { en: "Tools", fr: "Outils" } as Bil,
    title: {
      en: "Things I built, and that actually run.",
      fr: "Des choses que j'ai construites, et qui tournent.",
    } as Bil,
    lede: {
      en: "Side projects running in production. Two are online today: GameUnite, my game launcher in public beta, and LinkedIn Post Generator, to try right now without an account.",
      fr: "Des projets personnels en production. Deux sont en ligne aujourd'hui : GameUnite, mon lanceur de jeux en bêta publique, et LinkedIn Post Generator, à essayer tout de suite sans compte.",
    } as Bil,
  },
  featured: {
    try: { en: "Try it now", fr: "Essayer maintenant" } as Bil,
  },
  alsoLive: {
    heading: { en: "Also online", fr: "Aussi en ligne" } as Bil,
  },
  coming: {
    heading: { en: "Coming here soon", fr: "Bientôt accessibles ici" } as Bil,
    badge: { en: "coming soon", fr: "à venir" } as Bil,
    page: { en: "See the page", fr: "Voir la page" } as Bil,
  },
  live: {
    badge: { en: "live", fr: "en ligne" } as Bil,
  },
  source: sourceLabels,
  footer: {
    backToCv: { en: "Back to the portfolio", fr: "Retour au portfolio" } as Bil,
  },
};
