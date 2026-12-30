# Verification report | 30 December 2026

## Portable Next.js build

- Next.js production compilation completed. TypeScript checks passed. All 14 unit tests passed under Node 24.
- Applied 001_initial.sql, 002_gallery.sql and 003_departments.sql to an isolated PostgreSQL 19 database. Re-ran the migration runner over a direct local PostgreSQL connection and checked the health endpoint on the production build. The endpoint returned HTTP 200 with status ok.
- The browser smoke suite passed against the production server and PostgreSQL over local TCP. It exercised login, logout, access rejection, origin rejection, review confirmation, draft preview, publishing, category and product creation, category dependency checks, product search, quantity links, additional content types, image upload, alt-text updates, draft image privacy and WebP delivery. Test content was removed.
- An additional in-process test used PostgreSQL in single-user mode with a temporary test driver. It checked unauthorized reads, invalid credentials, three-image switching, category filters, draft image restrictions, protected image deletion and logout invalidation. The administration overview fit 320, 390 and 1280 pixels.
- Chrome rendered all eight general pages per language at 320, 390, 768, 1024, 1280 and 1440 CSS pixels using a local production request harness. No horizontal overflow was detected. Sixteen distinct document titles, direction, one main heading per page and canonical URLs were checked. The additional product detail route was exercised with temporary records in both languages.
- Checked 43 distinct navigation and contact targets across the general pages. Local destinations returned 200. Telephone, WhatsApp destinations and supplied Maps URL matched. Checked the language cookie, mobile navigation, dynamic quantity and message encoding. No outgoing messages, phone calls or orders were made.
- Verified 24 category links and their WhatsApp text, multi-item inquiry selection and reset, bilingual guide search, category persistence across language changes and the homepage at six widths in both languages.

- Opened all 12 guide dialogs in both languages, checked closing and quantity reset, and verified WhatsApp names and quantities. Tested optional prices, Arabic decimal input, preview, rejection of excess decimals and two-unit totals on temporary records.

- Checked the live Supabase Auth settings endpoint and email capability. Exercised the external owner flow with simulated Auth responses and isolated PostgreSQL. All eight private tables had RLS enabled locally. No production Supabase database migration or real hosted Auth registration was performed.
- Verified username login and logout against local PostgreSQL, password visibility toggle and reduced motion in Chromium.

## Boundaries

The map destination, telephone ownership, message delivery, S3 integration, analytics collection, domain transfer, regulatory approvals, backup recovery, load limits and a formal accessibility review remain outside these checks. The pharmacy should review the site before public access. No external marketing integrations were activated.

## Repeatable local checks

Run npm test, npm run typecheck and npm run build. Start the built app against a disposable database. Install Chromium for Playwright or specify CHROME_PATH. Set TEST_URL to the same local origin as SITE_URL, then supply TEST_ADMIN_EMAIL and TEST_ADMIN_PASSWORD for a temporary admin. Run node tests/shop.mjs before adding content, then npm run test:browser. Never run these mutating checks against live data.
