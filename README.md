# arkmila-website

The coming-soon website for Arkmila, an iPhone and iPad app by Nutshoo LLC that brings your activities from Apple Health, Strava and Garmin into one lifetime record in your own iCloud. It is plain HTML and CSS with no framework and no build step, built to be hosted on GitHub Pages, following the pattern of `nutshoo/recorda-website`.

| Path | What it is |
|---|---|
| `index.html` | Home page: pitch, app screenshots, features, privacy, FAQ and waitlist |
| `privacy/index.html` | Privacy policy, from the "Arkmila Privacy Policy" doc |
| `support/index.html` | Support: contact, connecting each source, imports, Archive, deleting data. The Support URL for Strava and the App Store |
| `404.html` | Page GitHub Pages shows for any missing URL |
| `assets/site.css` | All styles. Colors are the Arkmila design system tokens, in one `:root` block |
| `assets/site.js` | Handles the waitlist form |
| `assets/img/screens/` | App screenshots as WebP (`<screen>-iphone.webp`, `<screen>-ipad.webp`), made from the demo athlete in arkmila-ios (see below) |
| `assets/fonts/` | Self-hosted Archivo and Inter (variable `.woff2`, OFL licenses alongside) |
| `assets/brand/` | Logo lockups, favicon, app icon and Apple touch icon, copied from the brand files |

## Preview locally

```bash
python3 -m http.server
```

Then open http://localhost:8000. All links are relative, so the site works at the domain root and under a sub-path.

## Screenshots

The images in `assets/img/screens/` come from the app, not a design tool. In `nutshoo/arkmila-ios`
(see `docs/screenshots.md` there), on the Mac:

```bash
bundle exec fastlane website_screenshots      # captures the app in screenshot mode, with the fictional demo athlete
scripts/website-images.sh ../arkmila-website  # writes the web-sized WebP files here
```

Every name the page uses: `map-iphone`, `map-route-ipad`, `activity-copies-iphone`, `year-over-year-iphone`,
`street-card-iphone`, `activities-iphone`, `reports-iphone`, `devices-iphone`, `bests-iphone`.
They show the app's fictional demo athlete (arkmila-ios/docs/screenshots.md); run both commands again to refresh them.

## Before it goes live

- **Domain:** not registered yet. When it is, add the `CNAME`, set it in Settings → Pages, and add Open Graph and Twitter tags with absolute URLs.
- **Analytics:** add the Cloudflare Web Analytics snippet (a new site token) to the `<head>` of every page, as on recorda.io.
- **Waitlist:** create the Buttondown account, turn on double opt-in, leave tracking off, and replace `PLACEHOLDER` in both form `action` URLs with the Buttondown username.
- **Screenshots:** replace the placeholders in `assets/img/screens/` with the captured ones (above).
- **App Store:** when the app has its App Store URL, swap the waitlist forms for Apple's official "Download on the App Store" badge (the artwork in recorda-website's `assets/img/badges/`), as on recorda.io.
- **GitHub Pages:** after this merges, turn it on under Settings → Pages → Deploy from a branch → `main` / root.

## Rules

- No third-party requests other than Cloudflare Web Analytics and the waitlist form's POST to Buttondown. Don't add fonts, embeds or scripts from other hosts.
- Use relative links (`privacy/`, `../assets/...`), never root-relative (`/privacy/`).
- When you change `assets/site.css` or `assets/site.js`, change the `?v=` date on every page that links them (`index.html`, `privacy/index.html`, `404.html`). GitHub Pages lets browsers cache them for 10 minutes, so without a new `?v=` a visitor can get the new page with the old styles.
- Colors, type and logos come from the Arkmila design system; don't add new colors. Brand fills (Daybreak, Deep Lake) take ink text, never white.
- Don't use Strava or Garmin logos or "Compatible with" marks until API approval and their brand guidelines allow it. Name them in plain text only.
- Don't promise features the Strava or Garmin terms might rule out (sharing, public maps, full-history imports).
