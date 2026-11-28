# Vivid Views

A new application-first website with a quiet, Apple-inspired layout, translucent
panels, charcoal and mint colors, generous typography, and light/dark appearances.
The homepage, Fieldwork page, and Studio page share the same design system.

This branch is a reviewable preview. It has not replaced the live website.

## Preview

Run `python3 -m http.server 8781 --bind 127.0.0.1` in this directory and open
http://localhost:8781. All three pages use local CSS, JavaScript, and assets;
there is no build step or third-party JavaScript dependency.

- `/`: application collection and interactive Fieldwork concept tabs.
- `/fieldwork/`: features, early-access request links, and FAQs.
- `/services.html`: custom software, automation, visualization gallery, and contact.

The existing Vivid Views portfolio images and Formspree endpoint are retained.
The homepage demo uses fictional sample data and is labeled as a product concept.
Fieldwork is early access. Hosted AI, shared sign-in, and public subscriptions
are explicitly described as unavailable or still being prepared.

## Interaction and accessibility

- Theme preference is saved locally; storage failures do not break the site.
- Preview tabs support arrow keys, Home, and End with ARIA selection state.
- Mobile navigation and FAQs use native disclosure controls.
- Gallery images open in a native modal with Escape and close-button support.
- Trial links preselect Fieldwork in the contact form.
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

## Before publishing

1. Review the design and copy, remove `noindex,nofollow` from all three pages,
   and add canonical URLs and a sitemap for the launch.
2. Keep `CNAME` as `vividviews.co`. Fieldwork has its own subdomain and deployment.
3. Test contact delivery to the intended inbox.
4. Replace the explicitly labeled staging sign-in link with a verified
   production destination before opening the website to customers.
5. Connect production signup and tested billing before enabling subscriptions.
   Shared identity and per-application entitlements require backend work;
   the static marketing website does not implement them.
