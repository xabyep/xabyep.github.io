# javi.dev — Personal Portfolio

A modern, bilingual portfolio website built with **React 19**, **TypeScript**, **Vite 8**, and **Tailwind CSS v4**. It showcases professional experience, skills, personal journey, and provides an easy way to get in touch.

## ✨ Features

- **🌍 Bilingual (EN / ES)** — Full internationalisation with i18next; language toggle in the footer with browser auto-detection and localStorage persistence.
- **📱 Responsive** — Mobile-first design with breakpoints for mobile, tablet, and desktop.
- **🎨 Glassmorphism UI** — Consistent frosted-glass card design system across all sections.
- **🔄 Scroll-Reveal Animations** — Elements fade and slide up as they enter the viewport via IntersectionObserver.
- **📄 Downloadable CV** — One-click download from the contact section.
- **⚡ React Compiler** — Auto-memoization enabled via `babel-plugin-react-compiler` for optimised re-renders.

## 📋 Sections

| Section | ID | Content |
|---------|----|---------|
| **Hero** | `#hero` | Full-screen intro with name, title, tagline, social links, and animated background |
| **My Story** | `#story` | Alternating timeline with personal milestones, photo gallery, and achievements |
| **Skills** | `#skills` | Responsive grid of skill categories with technology tags |
| **Experience** | `#experience` | Vertical timeline of professional roles with bullet-point highlights |
| **Contact** | `#contact` | Contact info, social links, and CV download |
| **Footer** | — | Language switcher and back-to-top button |

## 🛠 Tech Stack

| Category | Technology |
|----------|-----------|
| **Framework** | [React 19](https://react.dev/) |
| **Language** | [TypeScript 6](https://www.typescriptlang.org/) |
| **Build Tool** | [Vite 8](https://vite.dev/) with [Rolldown](https://rolldown.rs/) |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) |
| **UI Components** | [Radix UI](https://www.radix-ui.com/) primitives + [class-variance-authority](https://cva.style/) |
| **Icons** | [Lucide React](https://lucide.dev/icons/) |
| **i18n** | [i18next](https://www.i18next.com/) + [react-i18next](https://react.i18next.com/) |
| **Quality** | [ESLint](https://eslint.org/) with TypeScript, React Hooks & React Refresh rules |
| **Optimisation** | React Compiler (auto-memoization via `babel-plugin-react-compiler`) |

## 📁 Project Structure

```
src/
├── assets/              # Images and SVG icons
├── components/
│   ├── commons/         # Reusable UI (Button, Badge, Icon wrappers)
│   ├── layout/          # NavBar
│   └── sections/        # Page sections (hero, story, skills, experience, contact, footer)
├── hooks/               # useScrollReveal (IntersectionObserver)
├── i18n/                # Internationalisation config + EN/ES translation files
├── lib/                 # Utility functions (cn())
├── App.tsx              # Root component
├── index.css            # Global styles, theme, animations
└── main.tsx             # Entry point
```

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server (with HMR)
npm run dev

# Type-check and build for production
npm run build

# Preview the production build
npm run preview

# Run linter
npm run lint
```

### Prerequisites

- **Node.js** >= 18
- **npm** >= 9

## 🌐 Internationalisation

The portfolio supports **English** (default) and **Spanish**.

- Translations are in `src/i18n/en.json` and `src/i18n/es.json`.
- Language is auto-detected from `localStorage` → browser language.
- Toggle manually via the footer switcher.

## 🎨 Design System

Built with a custom Tailwind CSS v4 theme defined in `index.css`:

| Token | Value |
|-------|-------|
| `brand-*` | Purple scale (`#8b5cf6` base) |
| Accent | Amber (`#f59e0b`) |
| Font | Inter (sans), JetBrains Mono (mono) |
| Card style | Glassmorphism (`bg-gray-900/60 backdrop-blur-md`) |
| Animations | `fade-in`, `slide-up`, `drift`, `float`, `glow-pulse` |

## 📄 License

This project is **personal** — the code is public for demonstration purposes.

Built with ❤️ by Javier Díaz.
