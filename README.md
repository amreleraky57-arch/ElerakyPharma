# ELERAKY PHARMACY

A bilingual website and content dashboard for Dr. Mohamed El-Eleraky Pharmacy, Tanta, Egypt.

Start with [the Arabic guide](START-AR.md). The hero shows an illustrative brand still life. The design assets and usage notes are in [BRAND.md](BRAND.md). This repository is the portable Next.js edition. Its PostgreSQL data and credentials are independent of the temporary hosted edition.

## Supabase and username login

The public project URL and publishable key are defaults for the Auth client. They cannot create database tables. Never put a database URL, server key or password in a NEXT_PUBLIC variable or commit it.

1. On the server, set DATABASE_URL to the pharmacy project's PostgreSQL **Session pooler** URL on port 5432. Use the encoded database password and set SITE_URL to the app origin. The pharmacy Supabase connection selects the private eleraky schema automatically. If connecting to a local equivalent, set PHARMACY_SCHEMA=eleraky explicitly. Keep the schema out of the Data API. The migration and runtime role must own its tables.
2. Use AUTH_PROVIDER=local and leave SUPABASE_ADMIN_EMAIL unset for a username without email. Run npm run migrate and npm run supabase:check. The Auth endpoint check and the database check are independent.
3. Set ADMIN_USERNAME and a fresh ADMIN_PASSWORD of 14–128 characters in a private terminal, run npm run admin:create once and clear the variables. Usernames accept Latin letters, numbers, underscores, periods and dashes. They are case insensitive. There is no default password. A local user is not copied to cloud databases.
4. Optional email mode replaces username login. Set AUTH_PROVIDER=supabase and SUPABASE_ADMIN_EMAIL to a controlled mailbox. Run npm run supabase:owner only in a private interactive terminal for a new account and confirm the email. The first verified login binds the configured address and Supabase UUID in the app database. Do not reuse an existing local account name.

## What is included

- English and Arabic public pages with language persistence and RTL layouts.
- Product catalog, search, category filters and product-specific WhatsApp inquiries.
- Offers, services, about, contact, privacy and terms pages.
- Arabic-first dashboard for content, images, banners, testimonials, SEO and account settings.
- PostgreSQL migrations, password authentication, session management and audit events.
- Optional private S3-compatible image storage. PostgreSQL is the default image store.
- Local SEO metadata, structured data, sitemap, robots and optional analytics integrations.

There is no checkout, payment, inventory or billing module. The catalog starts with 12 editable categories and no products. The homepage shows six tiles with an option to expand. The search dialog finds categories and products. The illustrated guide shows inquiry topics for starter categories without published products. These do not create product records. Hide a category to remove its illustration. Publishing a product in that category replaces its example. The homepage prioritizes featured products, then other published products. Clicking a guide image or title opens an illustrative detail dialog. Published products have dedicated pages. An optional unit price in EGP enables a quantity estimate calculated in integer piastres. The selection stays in page memory and resets when filters change. The pharmacy must provide and approve products, prices, services, offers and testimonials before publication.

## Local installation

1. Install Node.js 22 or newer and PostgreSQL. Node 24 was used for verification.
2. In this directory, run `npm ci`.
3. Copy `.env.example` to `.env.local`. Set `DATABASE_URL` to a UTF-8 PostgreSQL database and `SITE_URL` to `http://localhost:3000`.
4. Run `npm run migrate`.
5. Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in your local environment, then run `npm run admin:create`. The password must be 14–128 characters. Remove the password from the environment afterward. No default account is created.
6. Run `npm run dev`. Open `http://localhost:3000` for the site and `http://localhost:3000/admin` for the dashboard.

Without `DATABASE_URL`, the public site shows its built-in content and empty catalog. The dashboard requires a configured and migrated database.

## Managing content

Sign in at /admin. Review the starter categories or create your own before assigning products. Migration 003 inserts missing starter slugs once. Uploaded category images override the default artwork. Each entry requires Arabic and English names. Use the visibility checkbox to publish and the featured checkbox to feature products or categories. Publishing requires confirmation of review and permissions. Saved drafts can be previewed using the eye button. The editor also offers a live text preview. Images may be uploaded as JPEG, PNG or WebP, up to 5 MB. The server re-encodes them as WebP.

Each product supports one primary photo and two optional views. Choose distinct photos from the media library. The first visible banner by sort order replaces the homepage hero. If it has no image, the original brand artwork remains. Upload authorized photographs in the media library with Arabic and English descriptions. Photos remain private until attached to a published entry. Use Gallery to publish photographs on the About page, replace an image by editing its entry, and unpublish it to remove public access. Delete unused images from the library. Offers, services and testimonials appear only after publication. Obtain permission before publishing customer feedback.

The public phone and map link can be edited in Contact Information. The supplied number is 01226394885. WhatsApp links open a prefilled inquiry and do not submit an order. The pharmacist must confirm pricing, availability, prescription requirements and delivery arrangements.

## Production build

Run `npm run typecheck`, `npm test` and `npm run build`. Start the built app with `npm start`. Set `SITE_URL` to the exact HTTPS public origin before building and running. The admin checks request origins against this value. Set `TRUST_PROXY=true` only when a trusted hosting proxy overwrites the forwarded IP header.

Use a separate database per environment. Run migrations once per release before serving code that needs them. Keep credentials in your host’s secret settings. Back up the database and any private object bucket, and test restoration. Use a strong unique admin password and restrict database access to the application and operators.

## Deployment

A Render blueprint is provided in `render.yaml`. It creates a free web service for initial evaluation. Render’s free web services can spin down and are not recommended by Render for production. Upgrade the compute plan for a dependable public launch. Render provides a temporary onrender.com address that can later be replaced by a custom domain.

1. Put this project in a repository you control. Connect it to Render and create a Blueprint from the project root, or create a Node web service using the commands in `render.yaml`.
2. Create a managed PostgreSQL database. Neon offers a free plan for evaluation, subject to its current limits. Set its pooled TLS connection string as `DATABASE_URL`.
3. Set `SITE_URL` to the assigned HTTPS service address, without a trailing slash. Set `TRUST_PROXY=true` only after verifying the host overwrites the forwarded IP header.
4. From a trusted machine with the production database URL in the environment, run `npm run migrate` and `npm run admin:create` with a new password. Do not commit credentials. The health check returns 503 until migrations exist.
5. Deploy. Check /api/health, both languages, admin login, a draft preview and the WhatsApp and map links.
6. For a custom domain, configure it in the host, update `SITE_URL` to its HTTPS origin and redeploy. Update the sitemap in Search Console.

Hosting limits and prices can change. See [Render free services](https://render.com/docs/free), [Render deployment guide](https://render.com/docs/your-first-deploy) and [Neon free plan information](https://neon.com/docs/get-started/built-to-scale). This Render blueprint was prepared only. The private temporary site uses a separate platform deployment and data store.

## Optional image storage

Set `S3_BUCKET`, `S3_REGION`, `S3_ENDPOINT` if required by the provider, and the S3 access credentials. Use a private bucket and a credential limited to the image prefix. The app serves processed images through /media. Existing database-backed images continue to work after enabling S3. Back up both stores.

## Search and analytics

Page titles and descriptions are editable in the SEO dashboard. Canonicals and the sitemap use `SITE_URL`. Add `GOOGLE_SITE_VERIFICATION` for Search Console verification. Optional `NEXT_PUBLIC_GA_ID` and `NEXT_PUBLIC_META_PIXEL_ID` enable the consent prompt and load the respective integrations only after acceptance. Set public identifiers before building. Visitors can reset analytics preferences from the privacy page. Set GOOGLE_BUSINESS_PROFILE_URL to the verified HTTPS profile URL to include it in the Pharmacy schema. No integration is active by default.

## Security and launch review

Passwords are salted and hashed with scrypt. Session tokens are random, stored as hashes in PostgreSQL, and sent in HttpOnly, SameSite cookies. HTTPS deployments use Secure cookies. Mutations require a matching Origin. Login attempts are rate-limited in PostgreSQL. Uploaded images are size- and format-limited and re-encoded. Draft media requires an admin session. Content is rendered as text.

Before public launch, have the pharmacy review all content, the privacy policy, terms, consent configuration and applicable Egyptian pharmaceutical and advertising requirements. Confirm the business details and obtain permission for testimonials. Set up monitoring, backups, retention and an incident response process. A free evaluation host cannot guarantee production availability.

Publication requires an administrator to confirm review and required permissions. The Egyptian Drug Authority states that advertisements for pharmaceuticals, medical devices and cosmetics require necessary approval before publication. Check the current [EDA announcement](https://edaegypt.gov.eg/en/media-center/announcements/the-egyptian-drug-authority-website-and-official-pages-are-the-sole-official-source-for-advertising-violations-lists/) and [regulatory guidance](https://www.edaegypt.gov.eg/en/the-regulatory-reference-of-the-egyptian-drug-authority-eda/regulatory-guidelines/ca-of-pharmaceutical-care/) with a qualified local reviewer. The confirmation records an operator action and does not establish regulatory approval.

## Tests

See `TESTING.md` for the verified checks and instructions for rerunning them.

