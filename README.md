# arkmila-website

The coming-soon website for Arkmila, an iPhone and iPad app by Nutshoo LLC that brings your activities from Apple Health, Strava and Garmin into one lifetime record in your own iCloud. It is plain HTML and CSS with no framework and no build step, built to be hosted on GitHub Pages, following the pattern of `nutshoo/recorda-website`.

| Path | What it is |
|---|---|
| `index.html` | Home page: pitch, concept screens, features, privacy, FAQ and waitlist |
| `privacy/index.html` | Privacy policy, from the "Arkmila Privacy Policy" draft. Items in [brackets] await decisions and stay visible until they are made |
| `404.html` | Page GitHub Pages shows for any missing URL |
| `assets/site.css` | All styles. Colours are the Arkmila design system tokens, in one `:root` block |
| `assets/site.js` | Draws the concept screens (map, route, year-over-year chart) and handles the waitlist form |
| `assets/fonts/` | Self-hosted Archivo and Inter (variable `.woff2`, OFL licences alongside) |
| `assets/brand/` | Logo lockups, favicon, app icon and Apple touch icon, copied from the brand files |

## Preview locally

```bash
python3 -m http.server
```

Then open http://localhost:8000. All links are relative, so the site works at the domain root and under a sub-path.

## Before it goes live

- **Domain:** not registered yet. When it is, add the `CNAME`, set it in Settings → Pages, and add Open Graph and Twitter tags with absolute URLs.
- **Analytics:** add the Cloudflare Web Analytics snippet (a new site token) to the `<head>` of every page, as on recorda.io.
- **Waitlist:** create the Buttondown account, turn on double opt-in, leave tracking off, and replace `PLACEHOLDER` in both form `action` URLs with the Buttondown username.
- **Privacy page:** fill the [bracketed] items and remove the draft banner once Chad approves.
- **Pages on a private repo** needs a paid GitHub plan; otherwise make the repo public before turning on Pages (Settings → Pages → Deploy from a branch → `main` / root).

## Rules

- No third-party requests other than Cloudflare Web Analytics and the waitlist form's POST to Buttondown. Don't add fonts, embeds or scripts from other hosts.
- Use relative links (`privacy/`, `../assets/...`), never root-relative (`/privacy/`).
- Colours, type and logos come from the Arkmila design system; don't add new colours. Brand fills (Daybreak, Deep Lake) take ink text, never white.
- Don't use Strava or Garmin logos or "Compatible with" marks until API approval and their brand guidelines allow it. Name them in plain text only.
- Don't promise features the Strava or Garmin terms might rule out (sharing, public maps, full-history imports).
