# Austine Ndauwa — Portfolio

Personal portfolio for **Austine Ndauwa**, full-stack developer based in Nairobi, Kenya. Built from scratch with a dark-navy bento aesthetic, springy Framer Motion animations, and a floating pill nav with scroll-spy.

Live at → **[austine-portfolio.vercel.app](https://austine-portfolio.vercel.app)**

---

## Design

The redesign follows the spec in [`design_handoff_portfolio_redesign/README.md`](design_handoff_portfolio_redesign/README.md):

- **Layered backdrop** — fixed SVG with wavy topo bands anchored to the bottom-left, front bands drift subtly with CSS animation
- **Floating pill nav** — backdrop-blur capsule, scroll-spy highlights the active section via IntersectionObserver
- **Hero** — oversized Clash Display type, no decorative blobs
- **About bento** — bio card (photo, stat tiles) + terminal `whoami.ts` card side by side
- **Work bento** — 6-column grid, feature cards span 3 / smaller span 2; click any card to open a springy project modal
- **Skills bento** — auto-fit group cards with hoverable skill chips
- **Experience timeline** — vertical line with colored dots, cert cards
- **Contact** — gradient panel with morphing blobs, direct email / phone / résumé links

---

## Stack

| Layer | Tech |
|---|---|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS 3 |
| Animation | Framer Motion 11 |
| Language | TypeScript 5 |
| Fonts | Clash Display + General Sans (Fontshare) · Space Mono (Google) |
| Images | `next/image` |

---

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run lint    # ESLint
npm run format  # Prettier
```

---

## Project structure

```
app/(user)/          # App Router layout + pages (home, about, projects, blog)
components/
  content/           # Section content (Hero, AboutMe, FavProjects, ContactMe, …)
  sections/          # Page-level compositions (HomeSection, SkillsBento, …)
  ui/                # Shared UI (Header, LayeredBackdrop, ProjectModal, …)
  utils/             # AnimationContainer, ShowSkills, SectionContainer, …
data/
  featuredProjects.ts  # Featured project data + skill groups
hooks/
  useActiveSection.ts  # IntersectionObserver scroll-spy
  useGitHubProjects.ts # GitHub API project fetch (projects page)
utils/
  calculateDuration.ts # Pure date utility (shared server + client)
public/
  austine.jpg        # Profile photo
  resume.pdf         # Résumé (add your PDF here)
  fonts/             # Local Graphik fallback
```

---

## Assets to add

Two files need to be placed in `public/` before deploying:

| File | Purpose |
|---|---|
| `public/resume.pdf` | Résumé download linked from nav + contact section |
| `public/austine.jpg` | Profile photo (already present) |

---

## Contact

**Austine Ndauwa**
[austinndauwa@gmail.com](mailto:austinndauwa@gmail.com) · [LinkedIn](https://www.linkedin.com/in/austine-ndauwa-waweru/) · [GitHub](https://github.com/arbitroy)
