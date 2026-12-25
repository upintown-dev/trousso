#!/usr/bin/env bash
# Starts a mockup from an empty home page: each client gets its own compositions, not the starter's sections.
set -euo pipefail
cd "$(dirname "$0")/.."
[ -z "$(git status --porcelain)" ] || { echo "Des changements ne sont pas commités : commite-les avant de vider l'accueil." >&2; exit 1; }
[ "$(git branch --show-current)" != main ] || { echo "Crée d'abord une branche pour la maquette." >&2; exit 1; }
git rm -q src/components/Hero.astro src/components/Process.astro src/components/Reviews.astro
mkdir -p src/sections/accueil
cat > src/views/HomeView.astro <<'ASTRO'
---
import BaseLayout from "../layouts/BaseLayout.astro";
import { site, t, type Locale } from "../data/site";
import type { Route } from "../i18n/routes";

const { route } = Astro.props as { route: Route };
const locale: Locale = route.locale;
---

<BaseLayout
  locale={locale}
  title={t(site.tagline, locale)}
  description={t(site.description, locale)}
  alternates={route.alternates}
/>
ASTRO
cat > src/sections/accueil/LISEZMOI.md <<'MD'
Les sections de la page d'accueil de la maquette vont ici, une par fichier, chacune avec sa propre composition
(voir le DESIGN.md). Il n'y a pas de sections toutes faites : `Services`, `Zone`, `Faq` et `Cta` de
`src/components/` servent aux pages intérieures et ne s'utilisent pas sur l'accueil d'une maquette.

Les données de l'entreprise (téléphone, mail, horaires, communes, prix « à partir de »…) se lisent dans
`src/data/site.ts`, jamais recopiées : `npm run check` refuse un numéro ou un horaire écrit en dur. Une valeur pas encore
connue se met dans `src/data/site.json` et son chemin dans la liste `fake`. Pour la zone desservie, `ZoneMap` (carte et
champ « votre commune ») se restyle avec les variables `--zone-*`.
MD
git add -A src && git commit -qm "Start the mockup home page from a blank canvas"
