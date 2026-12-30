# Architecture

## Routes

The public route group serves /en and /ar, with localized about, products, product details, offers, services, contact, privacy and terms pages. The root redirects to the remembered language. The admin route group has a separate Arabic-first layout. API routes handle authenticated content changes, image uploads, health checks and media delivery.

## Data

PostgreSQL contains admins, sessions, login limits, media, entries, settings, audit events and migration history. Entries have a kind, URL slug, bilingual content, visibility, featured status and sort order. Product categories reference category slugs. The API prevents changing or deleting a category while products use it.

## Request flow

Public pages read published content on the server. Admin requests validate input, check the session and enforce the configured origin for mutations. Passwords are hashed with scrypt. Session tokens are stored as SHA-256 hashes and expire after 12 hours. Media is processed with Sharp and stored in PostgreSQL or a private S3-compatible bucket.

## Operations

Run SQL migrations through `npm run migrate`. The migration runner uses a transaction and PostgreSQL advisory lock. Create the first admin through the operator-only CLI. Deploy with environment variables from the host’s secret manager. The app does not collect customer account or prescription data. WhatsApp opens an external service for inquiries.

