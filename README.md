# The Creative Shelter

An interactive graphic design portfolio built with Next.js, React, and TypeScript. The studio’s six rooms showcase original sample artwork and editable concept case studies.

## Run locally

Use Node.js 20.9 or later and npm.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Open [localhost on port 3000](http://localhost:3000). Local development works with the email settings and production URL left blank.

## Build and deploy

```sh
npm run typecheck
npm run build
npm run start
```

Deploy to a host that supports the Next.js App Router and Node.js route handlers, such as Vercel or a Node.js server. Set environment variables on the host before building. The server handles `/api/contact` and the metadata routes. For self-hosting, put the service behind HTTPS and follow the contact setup guide when configuring the forwarding header.

Set `SITE_URL` to the public HTTPS origin, for example `https://portfolio.your-domain.com`. The sitemap and canonical URLs then point to that origin. The crawler configuration disallows indexing while the production URL is unset.

## Update the portfolio

| What to change | Where to edit |
| --- | --- |
| Website name, designer name, hero copy and SEO description | [content/site.ts](content/site.ts) |
| Portrait, photo description and résumé | Place the image and PDF in `public/`. Set `designer.portrait`, `designer.portraitAlt` and `designer.resume` in [content/site.ts](content/site.ts). Use root-relative paths such as `/portrait.webp`. |
| Biography, services, software and experience | [content/editorial.ts](content/editorial.ts) |
| Social profiles | Add entries with a `label` and an HTTPS `href` to `contact.socials` in [content/site.ts](content/site.ts). |
| Case study copy, imagery and palettes | [content/projects.ts](content/projects.ts) |
| Theme colours and type styles | [app/globals.css](app/globals.css) and the font declarations in [app/layout.tsx](app/layout.tsx) |
| Animal behaviour, cursor timing and animation preferences | [components/animals/](components/animals/) |

Store portfolio artwork under `public/projects/` and update the project's `cover` and, when supplied, `heroImage` and `detailImage` entries with a root-relative `src` and a descriptive `alt`. Set the pixel `width` and `height` on `heroImage`. Use appropriately sized WebP or AVIF files for photography and raster artwork. SVG is suitable for vector artwork. Describe what matters about the design in the alternative text.

To add a room, append an entry to the `projects` array in [content/projects.ts](content/projects.ts). Use a unique, lowercase, hyphenated `slug` and approved project details, including at least three colours for the room's moodboard. The array controls room numbering, adjacent case studies, and sitemap entries. Each entry gets a route at `/rooms/<slug>`. Use `sample: true` for concept examples, and supply an outcome only when you have verified results.

Visitors can disable the cursor or reduce animation in the site's motion settings. The experience also honours the operating system's reduced-motion preference and uses the native pointer on touch devices. Edit `components/animals/animal.css` for animal motion or `components/animals/CatCursor.tsx` for cursor timing.

## Contact form

Copy [.env.example](.env.example) to `.env.local` and keep the local values outside version control. See [Contact setup](components/contact/SETUP.md) for sender verification, proxy configuration and rate limiting.

| Variable | Purpose |
| --- | --- |
| `SITE_URL` | Public portfolio origin for canonical URLs, sharing and the sitemap |
| `CONTACT_TO_EMAIL` | Delivery mailbox |
| `CONTACT_PUBLIC_EMAIL` | Optional public email address for the email draft fallback |
| `CONTACT_FROM_EMAIL` | Sender address authorised by Resend |
| `RESEND_API_KEY` | Server-side Resend API key |
| `CONTACT_TRUSTED_IP_HEADER` | Optional forwarding header set by your host for per-visitor rate limiting. Defaults to `x-real-ip`. |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Optional distributed rate limiter connection for multi-instance deployments |

Visitors can open a draft in their email app whenever server sending is unavailable. The draft prefills the recipient when a public mailbox is configured. The form confirms submission once the email provider accepts the message.

## Before publishing

- Replace the designer and experience placeholders. Supply a portrait, résumé and verified social links.
- Review the sample projects and replace artwork and metadata with approved portfolio work as available.
- Set `SITE_URL`. Check the homepage and each case study's link preview, canonical URL and sitemap entry.
- Configure the email provider and verify a submission reaches the intended inbox. Test an invalid submission and the email fallback.
- Check navigation, case study URLs, the lost-cat 404, the contact form, keyboard focus and reduced motion at mobile and desktop widths.
- Run Lighthouse against a production build under mobile throttling. Measure Core Web Vitals in the deployed environment.

## GitHub Pages

In the repository settings under **Pages**, choose **GitHub Actions** as the publishing source. Pushing changes to `main` rebuilds and publishes the site. The **Deploy to GitHub Pages** workflow also runs manually from the **Actions** tab.

GitHub Pages serves the static site, including all project pages, images, and animations. Contact submissions open an email draft. Set the `CONTACT_PUBLIC_EMAIL` repository Actions variable to your public contact address before using the site for inquiries. The Next.js server deployment documented above supports direct message delivery.
