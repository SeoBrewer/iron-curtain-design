# Cold War Archives

A minimal, text-focused web application with a vintage espionage aesthetic. Built with Astro and designed to evoke the atmosphere of Cold War-era intelligence documents.

## Screenshots

### Light Theme
![Home - Light Theme](docs/screenshots/home-light.png)

![Dossier - Light Theme](docs/screenshots/dossier-light.png)

### Dark Theme
![Home - Dark Theme](docs/screenshots/home-dark.png)

![Dossier - Dark Theme](docs/screenshots/dossier-dark.png)

## Features

- **Minimal Design** - Text-focused, inspired by [antirez.com](https://antirez.com)
- **Vintage Typewriter Aesthetic** - Special Elite and Courier Prime fonts
- **Light/Dark Theme** - Toggle between aged paper and terminal themes
- **Typewriter Animation** - Text reveals character by character
- **Redacted Text** - Interactive censored content
- **Classification Stamps** - CSS-only status indicators

## Tech Stack

- [Astro](https://astro.build) - Static site generator
- [Tailwind CSS](https://tailwindcss.com) - Utility-first CSS
- TypeScript
- Google Fonts (Special Elite, Courier Prime)

## Project Structure

```
src/
├── components/
│   ├── Decoration.astro    # Redacted text, notes, separators
│   ├── Document.astro      # Container with subtle styling
│   ├── DossierCard.astro   # List item for dossiers
│   ├── InputLine.astro     # Form input fields
│   ├── Navbar.astro        # Simple text navigation
│   ├── Stamp.astro         # Classification stamps
│   └── TypewriterText.astro # Animated text reveal
├── data/
│   └── dossiers.ts         # Dossier content
├── layouts/
│   └── DeskLayout.astro    # Main layout with theme toggle
├── pages/
│   ├── index.astro         # Home page
│   ├── about.astro         # Personnel roster
│   ├── report.astro        # Submit intel form
│   └── archives/
│       ├── index.astro     # Archives list
│       └── [slug].astro    # Dossier detail
└── styles/
    └── global.css          # Design tokens & theme system
```

## Commands

| Command | Action |
| :------ | :----- |
| `pnpm install` | Install dependencies |
| `pnpm dev` | Start dev server at `localhost:4322` |
| `pnpm build` | Build for production |
| `pnpm preview` | Preview production build |

## Design Philosophy

The design is intentionally minimal and text-focused, avoiding visual clutter while maintaining an authentic Cold War document aesthetic through:

- Monospace typography with subtle imperfections
- Muted color palette (aged paper / dark terminal)
- Sparse use of accent colors (dark red for classifications)
- No images or heavy graphics - pure typography

---

*CLASSIFIED SYSTEM // TERMINAL 42*
