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
- The first two thumbnails play silent demos. Their titles open the case studies with playback paused. The first two dialogs link to the full screenshots. The Clave de tu Ser card opens its screenshot with a link to the public site.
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

## Updating project media

Keep WebP dimensions and MP4 durations in sync with `src/data/projects.ts`. Record the original frontends locally with fictional data and simulated API responses, without connecting user accounts, microphones, external messaging or model providers. The tutor shows post-call corrections and history. LUDIA shows a WhatsApp handoff from automatic replies to an agent. The separate web demo uses DeepSeek. Clave de tu Ser uses a capture of the public homepage.

Encode silent H.264 video with fast start, keep a matching WebP poster and describe each sequence in all three locales. The player uses native controls and resets on close. No source from private apps or test accounts belongs in this repository.

## Preview checks

- Build the site and check `/en`, `/es` and `/pt` at desktop and phone sizes.
- Verify the localized CV, theme persistence, keyboard navigation, dialogs and anchor links.
- Check the pause control, reduced motion setting and offscreen animation suspension.
