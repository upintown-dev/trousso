# Site starter

Technical base for the showcase sites of local businesses in the Brussels area (trades, health, beauty).
Astro 7, static pages, a small Node server for the contact form. Deployed by Coolify from the Dockerfile.
The example business, "Exemple Plomberie", is fake: every value marked FAKE must be replaced.

@AGENTS.md

## Commands

- `npm run dev`: dev server (prefer `astro dev --background`, see AGENTS.md)
- `npm run build`: production build (`dist/client` static files, `dist/server` Node server). It refuses to build while
  example content remains (`FAKE`, "Texte d'exemple", `example.com`, `<Provisoire>`, "[… à confirmer]", no `SITE_URL`) unless `PUBLIC_PREVIEW=true`
- `npm run check:placeholders`: lists that example content without building, including the `fake` paths of `site.json`
- `npm run check:a11y` and `npm run check:links`: axe at 390 and 1440, dead links (Docker); against a running server,
  `BASE_URL` to change it (default `http://localhost:4321`)
- `npm run check`: `astro check` (TypeScript strict, content schemas, missing translations)
- `npm run format` / `npm run format:check`: prettier (Astro and Tailwind plugins)
- `docker build --build-arg SITE_URL=https://… -t site .` then `docker run -p 4321:4321 --env-file .env site`

Run `npm run check`, `npm run format:check` and `npm run build` before committing. CI runs them on `main` and on pull
requests, then the accessibility and link checks on the built site. Node 26 everywhere (CI, Dockerfile, `engines`).

One branch, `main`. A base is a folder (`src/styles/bases/<base>/`), never a branch.

## Structure

- `src/data/site.json`: the business facts (name, phone, WhatsApp, email, address, BCE and VAT, communes served and
  nearby, area, availability, hours, booking link, "from" prices, Google review link and rating, socials). Foundry edits
  this file from the dashboard through a pull request. `fake` lists the values still invented for the mockup.
  `src/data/facts.ts` validates it at build (a wrong value stops the build with its path), `src/data/format.ts` writes
  phone numbers (`0470 12 34 56`) and opening hours (`Du lundi au vendredi, 8 h à 18 h`) from it.
- `src/data/site.ts`: what pages import. It exposes the facts with the site's own words (tagline, description,
  headline, intro, trades, schema type, languages, WhatsApp message, reviews). Never repeat a fact anywhere else.
- `src/data/brussels.json`: outlines of the 19 Brussels communes (UrbIS) for `ZoneMap`.
- `src/data/redirects.ts`: old URLs of the client's previous site (301). `/review` redirects to the Google review form.
- `src/content/services/<locale>/<id>.md`: one file per service and language (title, `urlSlug`, summary, description,
  included list, FAQ). The file name is the service id, the same in every language.
- `src/content/local/<locale>/<commune>--<service>.md`: text written for one commune and one service.
- `src/content/posts/<locale>/<id>.md`: one article per file (title, `urlSlug`, excerpt, description, date, cover,
  linked `service`, `communes`, FAQ). The blog page (`conseils`) and the nav link exist only once an article exists.
  Order on the blog: `featured: true` takes the large slot at the top (the newest if several), then `position: 1, 2…`,
  then the newest first. `draft: true` is built in development and on a mockup only. A wrong service or commune id stops the build.
- `src/i18n/`: `config.ts` (languages), `ui.ts` (interface strings, one dictionary per language), `routes.ts` (the map of
  every page in every language: paths, hreflang, switcher, sitemap).
- `src/pages/[...path].astro`: renders every static page from the routes map with a view from `src/views/`.
  `contact.astro`, `[locale]/contact.astro`, `review.ts` and `api/health.ts` run on the server. `404.astro` is built
  ahead; `redirects.json.ts` writes the old URLs for `server.mjs`, which answers them with a 301.
- `src/components/ui/`: primitives (Button, Card, Field, Icon). `src/components/`: sections (Header, Hero, Services,
  Reviews, Zone, Process, Faq, Cta, Footer, FloatingContact, LanguageSwitcher, PreviewBanner) and `ZoneMap` (map of
  the communes served with a "do you come to my place?" field, restyled through `--zone-*` variables; mockups use it).
- `src/styles/bases/depannage/`: the dépannage base (urgent home trades), see "Dépannage base" below.
  `src/styles/tokens.css`: the client's overrides of the base tokens only. `src/styles/global.css`: imports, in order.
- `src/data/media.ts`: logo and hero image (optional, the layout adapts when they are missing).
- `src/actions/index.ts`: contact form (zod, honeypot, Resend). `src/emails/`: the two e-mails.
- `src/lib/`: `schema.ts` (JSON-LD), `typography.ts` (French spacing), `env.ts` (preview and Umami flags).
- `src/scripts/`: `motion.ts` (reveals and the mobile call bar, no library), `analytics.ts` (Umami events).
- `server.mjs`: production server (Astro handler, cache and security headers).

## Rules

- Pages and components read business data from `site.ts`, texts from `src/content` or `ui.ts`. No copy in pages.
  `npm run check:data` (part of `check` and `build`, mockups included) refuses a phone number, an e-mail, a VAT or BCE
  number or opening hours typed outside `src/data`.
- Components use tokens only (Tailwind utilities from `tokens.css`): never a hardcoded colour, font, radius or shadow.
  A new visual pattern used twice becomes a primitive in `src/components/ui/`.
- Images through `astro:assets` (`<Image>` with width and height), `loading="lazy"` below the fold, meaningful `alt`.
- JSON-LD: real, verifiable data only. Never ratings, review counts or invented reviews. Reviews in `site.ts` are real
  Google quotes, copied as written.
- Local pages (`/<commune>/<service>`) exist only when a text was written for them. Never generate one from a template
  sentence: a thin duplicate page hurts the whole site.
- Env vars are declared in `astro.config.mjs` (`astro:env`) and listed in `.env.example`. No secret in the code.
- Exact dependency versions only (`save-exact`), each published at least two weeks before it is added.

## Writing

- Never use en dashes (–) or em dashes (—), in site copy, code comments, commit messages or docs. Use a comma, colon,
  parentheses or a new sentence.
- French typography: non-breaking space before `?`, `!`, `:` and `;`. Texts going through `frenchSpacing()` (ui.ts,
  front matter, site.ts) get it automatically; in Markdown bodies write `&nbsp;` yourself.
- Never mention the size of the team (number of people, "seul", "petite équipe").
- Area: Brussels and nearby municipalities only, never "partout en Belgique".
- Plain words a customer uses, no jargon.

## Quality bar

- Lighthouse mobile 95+ in all four categories.
- One `<h1>` per page, semantic HTML, visible focus, contrast AA, every control labelled.
- Everything readable and static with `prefers-reduced-motion: reduce` (reveals only apply with motion allowed).
- Every page: title, description, canonical, Open Graph, hreflang (via `BaseLayout`).

## Languages

French is the default language (URLs without a prefix). Dutch lives under `/nl`, English under `/en`.
`site.languages` lists the languages served: remove one to switch it off. A single-language site builds with no other
route, no hreflang and no switcher.

A page is built in a language only when its content exists in that language. The switcher keeps the same page when it
exists in the other language, otherwise it links to that language's home. No automatic redirect by browser language.

### Add a language

1. Add it to `Locale` and `site.languages` in `src/data/site.ts`, and give it a value in every `Localized` field there.
2. Add its line to `localeMeta` in `src/i18n/config.ts`.
3. Add its dictionary in `src/i18n/ui.ts` (`astro check` fails on a missing key), with its translated `slugs`.
4. Add its texts to the e-mails in `src/emails/contact.ts`.
5. Translate the services and local pages you want in that language (below).

### Translate a service

Copy `src/content/services/fr/<id>.md` to `src/content/services/<locale>/<id>.md` (same file name), translate the text
and give it its own `urlSlug` in that language. The page, its hreflang links, the sitemap entry and the switcher link
appear on the next build. A local page is translated the same way in `src/content/local/<locale>/`.

## Start a client site from this starter

1. Copy the repository, change `name` in `package.json`. While it is a mockup, set the GitHub repository variable
   `PUBLIC_PREVIEW=true` so CI builds it as one; remove it before going live (CI then needs `SITE_URL` as a variable).
2. `src/data/site.ts`: every business value (all FAKE ones), languages, communes, hours, Google review link.
3. `src/content/services/`: the client's services, then local texts only where there is something specific to say.
4. `src/styles/tokens.css`: the client's overrides of the base tokens (see "A client on this base").
   Keep the e-mail colours in `src/emails/layout.ts` in step.
5. Font: replace `src/assets/fonts/archivo.woff2` and the family name in `astro.config.mjs`.
6. Images in `src/assets/images/` (through `astro:assets`), share images in `public/og/` (`src/sections/partage/cartes.ts`, saved by `scripts/partage.mjs` from the dev server), `public/favicon.svg`.
7. `src/data/redirects.ts`: the old site's URLs.
8. Coolify: build args `SITE_URL` (and `PUBLIC_PREVIEW=true` for the mockup), env `RESEND_API_KEY`,
   `CONTACT_FROM_EMAIL` (domain verified in Resend), `CONTACT_TO_EMAIL`, optional `PUBLIC_UMAMI_SRC` and
   `PUBLIC_UMAMI_WEBSITE_ID`. Health check: `/api/health`.

## Dépannage base

`src/styles/bases/depannage/`: a base for urgent home trades (plumber, locksmith, heating) in Brussels. The visitor is
stressed, on a phone, and wants to call: the phone number is the main action everywhere.

- World: the enamel plate (a colour field with a thin rule inset from its edge, `plate` utility). It is the call button,
  the contact block and the commune signs, which carry both names like Brussels street plates (Ixelles / Elsene).
- Type: one face with a width axis; headings and phone numbers use its condensed cut (`display-face` utility,
  `--display-stretch`, `--display-weight`). Body text at normal width.
- One button (`ui/Button.astro`): a plate; variants change the colour only. `ui/CallPlate.astro` is the big call button.
- Motion: one ease (`--ease-out`), press feedback 160 ms, one reveal (520 ms, 12 px), FAQ marker, the mobile call bar
  sliding in once the hero's call button has left the screen. Nothing moves with `prefers-reduced-motion`.
- Sections: header with call button, hero (headline, call plate, WhatsApp, quote, availability, Google rating),
  services as rows, steps, rating (and real quotes if any), communes, FAQ, contact block, footer, mobile call bar.
- Data: `site.headline`, `site.intro`, `site.availability` (only what the client confirmed), `site.rating` (value
  and count read on Google, with the date; never in JSON-LD), `site.hours` (empty hides them).

### A client on this base

1. `src/styles/tokens.css`: override colours (`--color-primary` for actions, `--color-sign` for the large fields,
   `--color-ink`, `--color-focus`, …), radii, and in `:root` the display cut. Check every text colour pair for AA (4.5:1, 3:1 for large text): a brand
   colour that fails becomes a darker shade for fills, noted in the client's dossier.
2. Font: file in `src/assets/fonts/` and the `fonts` entry in `astro.config.mjs`. Without a width axis, set
   `--display-stretch: 100%` and a `--display-weight` the face has.
3. `src/data/media.ts`: logo and hero image. `src/emails/layout.ts`: the same colours.
4. Never edit `src/styles/bases/depannage/` for one client: a need shared by several clients goes into the base.

## Mockups

A mockup is the same site built with `PUBLIC_PREVIEW=true`: `noindex, nofollow` on every page, `robots.txt` disallows
all, the sitemap is empty, Umami is off, the contact form sends nothing and says so, and a small "Maquette" label stays on screen. Only a mockup may still show
example content: a production build stops on it. `scripts/blank-home.sh` empties the home page for a new design.

## Analytics

Umami (cookieless), loaded only when both `PUBLIC_UMAMI_*` values are set and never on a mockup. Events:
`clic-telephone`, `clic-whatsapp`, `clic-email`, `clic-devis` (with `emplacement` from the closest `data-zone`),
`envoi-formulaire` (`service`), `ouverture-faq` (`question`). Every event carries `langue`.

## Git

- Short imperative messages (`Add hero section`). No signature or trailer lines, no en or em dashes.
- Never commit `.env`.
