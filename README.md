# Diego Remicio — Portfolio

Personal portfolio built with Next.js 15 and React 19. The Atardecer design uses a pixel-art illustration of Curitiba, an animated skyline and screenshots of three projects.

## Tech Stack

- **Framework:** Next.js 15.5 (App Router)
- **UI:** React 19, CSS and SVG
- **Language:** TypeScript
- **i18n:** next-intl (English, Spanish, Portuguese)
- **Theming:** next-themes (dark/light)
- **Fonts:** Self-hosted DM Sans, Space Grotesk and DM Mono. Licenses are in `src/app/fonts`.
- **Package Manager:** pnpm
- **Deployment:** Vercel

## Features

- Internationalized content (EN/ES/PT) with locale-based routing
- Dark theme by default with a persistent light theme option
- SVG and CSS animation with a pause button, offscreen suspension and a static `prefers-reduced-motion` variant
- Hash-based navigation with URL sync (`/#about`, `/#experience`, etc.)
- Responsive navigation. The header language selects the CV in the hero.
- Each project opens a native dialog with its screenshot and implementation details. Clave de tu Ser links to the live site. The two AI projects offer full-size images without linking to private repositories.
- Accessible: semantic HTML, focus rings, keyboard navigable

## Sections

| Section    | Component         |
|------------|-------------------|
| Hero       | `Hero.tsx`        |
| Projects   | `Projects.tsx`    |
| Experience | `Experience.tsx`  |
| About      | `About.tsx`       |
| Skills     | `Skills.tsx`      |
| Services   | `Services.tsx`    |
| Contact    | `Contact.tsx`     |

## Project Structure

```
src/
├── app/[locale]/       # Locale-based pages & layout
├── components/         # UI components
├── data/               # Project data
├── i18n/               # i18n configuration
messages/               # Translation files (en, es, pt)
public/                 # Static assets, images, CVs, favicon
```

## Getting Started

```bash
# Install dependencies
pnpm install

# Run dev server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Deployment

Deployed on [Vercel](https://vercel.com). Push to `master` triggers automatic deployment via Git integration.

## License

Private project. All rights reserved.


## Updating screenshots

Keep the WebP assets in `public/work` and their dimensions in `src/data/projects.ts` in sync. Clave de tu Ser uses the existing public homepage capture without the browser toolbar. LUDIA Chat shows a WhatsApp support conversation after a human agent has taken over. Local Portuguese Tutor shows a practice session with a correction expanded. Capture both frontends locally with synthetic fixtures only. Never include real users, conversations, credentials or links to private source code.

## Preview checks

- Build the site and check `/en`, `/es` and `/pt` at desktop and phone sizes.
- Verify the localized CV, theme persistence, keyboard navigation, dialogs and anchor links.
- Check the pause control, reduced motion setting and offscreen animation suspension.
