# Vivid Views application catalog preview

Application-first redesign for vividviews.co. The current consulting and 3D
visualization page is preserved as `services.html`, including its existing
Formspree contact form and relative media links. The new catalog uses email
links, not a simulated signup or checkout. Fieldwork is labeled early access;
AI, shared sign-in, and public billing are explicitly described as pending.

This branch is a reviewable preview. It has not replaced the live website.

## Preview

From this directory, run `python3 -m http.server 8781 --bind 127.0.0.1` and open
http://localhost:8781. No build or third-party JavaScript dependencies are needed
for the new catalog and product pages. The preserved services page retains its
existing third-party assets and behavior.

## Before publishing

- Review copy and approve the catalog design.
- Remove the `noindex,nofollow` tags from both new HTML pages when launching.
- Set canonical URLs and a sitemap after connecting Fieldwork's subdomain, fieldwork.vividviews.co.
- Keep `CNAME` as vividviews.co for the main catalog. Do not reuse it on the app site.
- Connect production signup and tested billing before replacing the invitation
  request links with subscription buttons. Never link public customers to staging.
- Shared identity and per-company/per-application entitlements require backend
  work in the platform; static marketing pages do not provide these capabilities.
- Review existing services claims and contact form separately before relaunch.

## Validation

- Verified new local page links, fragment targets, and one primary heading per page.
- Confirmed `services.html` is byte-for-byte identical to the original homepage.
- Browser checked the catalog, Fieldwork navigation, FAQ expansion, and console.
- The browser viewport override did not take effect, so mobile rendering is not
  yet verified; responsive CSS is included.
