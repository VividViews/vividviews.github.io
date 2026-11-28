# Vivid Views

A new application-first website with a quiet, Apple-inspired layout, translucent
panels, charcoal and mint colors, generous typography, and light/dark appearances.
The homepage, Fieldwork page, and Studio page share the same design system.

The public website is published from `main` by GitHub Pages at https://vividviews.co.
Fieldwork signup and live subscription billing are available at https://fieldwork.vividviews.co.

## Preview

Run `python3 -m http.server 8781 --bind 127.0.0.1` in this directory and open
http://localhost:8781. All three pages use local CSS, JavaScript, and assets;
there is no build step or third-party JavaScript dependency.

- `/`: application collection and interactive Fieldwork concept tabs.
- `/fieldwork/`: features, monthly plans, trial signup links, sign-in, and FAQs.
- `/services.html`: custom software, automation, visualization gallery, and contact.

The existing Vivid Views portfolio images and Formspree endpoint are retained.
The homepage demo uses fictional sample data and is labeled as a product concept.
Fieldwork offers a verified-email 30-day trial with no card or automatic charge.
Hosted AI and shared sign-in across future apps remain explicitly in development.

## Interaction and accessibility

- Theme preference is saved locally; storage failures do not break the site.
- Preview tabs support arrow keys, Home, and End with ARIA selection state.
- Mobile navigation and FAQs use native disclosure controls.
- Gallery images open in a native modal with Escape and close-button support.
- Trial links select the appropriate plan on the production signup page.
- Forms use required-field validation and display submission success/failure.
- Skip links, visible focus, reduced-motion rules, forced-color rules, and
  backdrop-filter fallbacks are included.

## Validation

- JavaScript syntax checks passed for both scripts.
- Local link, asset, fragment, and primary-heading checks passed for all pages.
- Chrome desktop and 390px mobile layouts were visually reviewed in light/dark
  appearances; the homepage also fits 320px without horizontal overflow.
- Verified mobile navigation closes after selection, preview tab switching and
  keyboard navigation, FAQ expansion, trial topic selection, required fields,
  gallery image loading, Escape dismissal, and focus restoration.
- Browser review reported no console warnings or errors.
- Actual Formspree delivery was not tested: no real contact message was sent.

## Publishing and remaining application launch work

- GitHub Pages publishes the repository root on `main`; keep `CNAME` as `vividviews.co`.
- All three public pages have canonical URLs and indexable metadata, with robots.txt
  and sitemap.xml at the root.
- Public Fieldwork links use the production domain; staging remains on its own Railway hostname.
- Test contact delivery to the intended inbox; the direct email link remains available.
- Shared identity and per-application entitlements for future apps require backend work;
  the static marketing website does not implement them.

## Fieldwork signup launch

The plan cards offer Starter $49, Team $99, and Growth $199 USD per month, matching
the server-owned Stripe catalog. Trial links use
`https://fieldwork.vividviews.co/signup?plan=starter|team|growth`. The final domain
serves Railway production with live Stripe billing; staging retains Stripe test mode.

Production signup, password reset and invitation emails were delivered to a
controlled recipient and receipt was confirmed. Their links were exercised,
including one-time use and invalidation of prior sessions after password reset.
The live Team checkout displayed $99/month and the correct return domain; the
unpaid session was expired without making a charge.

## Legal pages and policy copies

`/terms.html` and `/privacy.html` contain the initial November 28, 2026 policies
for VIVID VIEWS LLC. Every public-page footer links to both; the contact form also
links to the Privacy notice, and the plan section states US-business eligibility.
The canonical agreement and acceptance records are served by Fieldwork at
`https://fieldwork.vividviews.co/terms` and `/privacy`.

The marketing policy copies match `fieldwork/static/terms.html` and
`fieldwork/static/privacy.html`, except for the local stylesheet URL. Keep both
repositories synchronized when publishing a new policy version. Fieldwork stores
the exact accepted version; do not silently rewrite a published version. The
pages describe actual trial/billing/AI/provider behavior and provide a request
contact. Publication does not replace review by a Texas technology/privacy
attorney, a written retention/deletion procedure, or any additional data-processing
agreement required for a customer's use case.
