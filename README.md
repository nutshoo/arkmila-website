# arkmila-website

The coming-soon website for Arkmila, an iPhone and iPad app by Nutshoo LLC that brings your activities from Apple Health, Strava and Garmin into one lifetime record in your own iCloud. It is plain HTML and CSS with no framework and no build step, hosted on GitHub Pages at https://arkmila.com (the `CNAME` file), following the pattern of `nutshoo/recorda-website`.

| Path | What it is |
|---|---|
| `index.html` | Home page: pitch, app screenshots, features, privacy, FAQ and waitlist |
| `privacy/index.html` | Privacy policy, from the "Arkmila Privacy Policy" doc |
| `getting-started/index.html` | Setup guide for beta testers: sources, imports, checking the result. Linked from Support and the home page's import section, not the main menu, until launch |
| `support/index.html` | Support: contact, connecting each source, imports, Archive, deleting data. The Support URL for Strava and the App Store |
| `waitlist/check-email/index.html` | Where Buttondown sends people after they submit the waitlist form |
| `waitlist/confirmed/index.html` | Where Buttondown sends people after they confirm their email |
| `404.html` | Page GitHub Pages shows for any missing URL |
| `assets/site.css` | All styles. Colors are the Arkmila design system tokens, in one `:root` block |
| `assets/img/screens/` | App screenshots as WebP (`<screen>-iphone.webp`, `<screen>-ipad.webp`), made from the demo athlete in arkmila-ios (see below) |
| `assets/img/share-image.png` | 1200×630 preview shown when someone shares a link (the `og:image` on every page) |
| `assets/fonts/` | Self-hosted Archivo and Inter (variable `.woff2`, OFL licenses alongside) |
| `assets/brand/` | Logo lockups, favicon, app icon and Apple touch icon, copied from the brand files |

## Preview locally

```bash
python3 -m http.server
```

Then open http://localhost:8000. Links are relative, so the site also works under a sub-path. The one exception is `404.html`, which uses root-relative links because GitHub Pages serves it at any depth.

## Screenshots

The images in `assets/img/screens/` come from the app, not a design tool. In `nutshoo/arkmila-ios`
(see `docs/screenshots.md` there), on the Mac:

```bash
bundle exec fastlane website_screenshots      # captures the app in screenshot mode, with the fictional demo athlete
scripts/website-images.sh ../arkmila-website  # writes the web-sized WebP files here
```

Every name the page uses: `map-iphone`, `map-route-ipad`, `activity-copies-iphone`, `year-over-year-iphone`,
`street-card-iphone`, `activities-iphone`, `import-iphone`, `reports-iphone`, `strongest-iphone`, `fastest-iphone`, `how-hard-iphone`, `bests-iphone` (the Biggest report), `devices-iphone`, `eddington-chart-iphone`, and in the guide
`setup-sources-iphone`, `setup-health-iphone`, `setup-garmin-iphone`. The script writes a few more that no page uses yet.
They show the app's fictional demo athlete (arkmila-ios/docs/screenshots.md); run both commands again to refresh them.
The commands don't capture `strongest`, `fastest` or `how-hard` yet: take those from the simulator in screenshot mode, at the same size.
`street-card` needs the Texas street packs.

## Before it goes live

- **Domain:** arkmila.com (registered at Hover). The `CNAME` file and the Open Graph tags use it. DNS at Hover: four `A` records and four `AAAA` records on `@` for GitHub Pages, and `www` as a `CNAME` to `nutshoo.github.io`. Then set the custom domain in Settings → Pages and tick Enforce HTTPS once the certificate is issued.
- **Analytics:** every page has the Cloudflare Web Analytics snippet for arkmila.com in its `<head>`. Add it to any new page. The token is public; the numbers are in the Cloudflare dashboard under Web Analytics.
- **Waitlist:** both forms post to the Buttondown newsletter `arkmila`. Keep double opt-in on and open and click tracking off, as the page and the privacy policy promise. Keep it a plain form POST: Buttondown may show a CAPTCHA on its own page. In Buttondown, Settings → Subscribing → Redirects points at `https://arkmila.com/waitlist/check-email/` and `https://arkmila.com/waitlist/confirmed/`, so don't move those pages without changing it there.
- **Screenshots:** replace the placeholders in `assets/img/screens/` with the captured ones (above).
- **App Store:** when the app has its App Store URL, swap the waitlist forms for Apple's official "Download on the App Store" badge (the artwork in recorda-website's `assets/img/badges/`), as on recorda.io.

## Rules

- No third-party requests other than Cloudflare Web Analytics and the waitlist form's POST to Buttondown. Don't add fonts, embeds or scripts from other hosts.
- Use relative links (`privacy/`, `../assets/...`), never root-relative (`/privacy/`), except in `404.html`.
- Every page has a `canonical` and `og:url` with its full `https://arkmila.com/...` address. Add them to any new page.
- When you change `assets/site.css`, change the `?v=` date on every page that links it (`index.html`, `getting-started/index.html`, `privacy/index.html`, `support/index.html`, both `waitlist/` pages, `404.html`). GitHub Pages lets browsers cache it for 10 minutes, so without a new `?v=` a visitor can get the new page with the old styles.
- Colors, type and logos come from the Arkmila design system; don't add new colors. Brand fills (Daybreak, Deep Lake) take ink text, never white.
- Don't use Strava or Garmin logos or "Compatible with" marks until API approval and their brand guidelines allow it. Name them in plain text only.
- Don't promise features the Strava or Garmin terms might rule out (sharing, public maps, pulling full history through their connections). Importing the person's own Garmin or Strava download is fine to describe.
- Words: an **activity** is one run, ride or workout; the **record** is the lifetime whole; the **Arkmila folder** holds the original files. Use "workout" only for Apple Health's own items. Don't use "outing".
- Don't say anything will be free, or name a price or paid tier, until pricing is decided.
