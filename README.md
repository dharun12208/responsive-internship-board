# Launchpad — Responsive Internship Board

An accessible, **framework-free** internship listing interface built with semantic HTML5, mobile-first CSS Grid/Flexbox, and vanilla ES6+ JavaScript. Designed to work seamlessly across mobile (`390px`), tablet (`768px`), and desktop (`1440px`) viewports.

- **Repository:** https://github.com/dharun12208/responsive-internship-board
- **Live Preview (GitHub Pages):** https://dharun12208.github.io/responsive-internship-board/

> **Task:** 02 — Responsive Internship Board  
> **Tech Stack:** HTML5 · CSS3 (Custom Properties, Grid, Flexbox) · Vanilla JavaScript · JSON Seed Data (Zero frameworks, zero build step)

---

## Screenshots

### Desktop (`1440 × 900`)
![Desktop light mode view](./screenshots/desktop.png)

### Desktop Dark Mode (`1440 × 900`)
![Desktop dark mode view](./screenshots/dark-mode.png)

### Tablet (`768 × 1024`) & Mobile (`390 × 844`)
| Tablet | Mobile |
| :---: | :---: |
| ![Tablet view](./screenshots/tablet.png) | ![Mobile view](./screenshots/mobile.png) |

### Interactive States
| Role Detail Modal | Empty State | Error State (with Retry) |
| :---: | :---: | :---: |
| ![Detail dialog](./screenshots/detail-modal.png) | ![Empty state](./screenshots/empty-state.png) | ![Error state](./screenshots/error-state.png) |

---

## Key Features

- **Reusable Data-Driven Rendering:** Loads 12 structured fictional internship records across 8 domains from [`data/internships.json`](./data/internships.json) and renders accessible cards safely with `document.createElement` and `textContent`.
- **Multi-Criteria Search & Filtering:**
  - Instant keyword search across role title, company, domain, work mode, location, summary, and skills
  - Domain dropdown synced with quick-filter domain chips
  - Work mode (`Remote`, `Hybrid`, `On-site`) and stipend filters (`Paid`, `₹25k+`, `₹35k+`, `Unpaid / Fellowship`)
  - Sort by soonest deadline, highest stipend, shortest duration, or role A–Z
  - Dismissible active filter pills and one-click reset
- **Saved Roles (Bookmarks):** Toggle bookmarks on cards or inside the detail modal, filter by **Saved**, and persist selections in `localStorage`.
- **Complete UI States:**
  - Loading skeleton cards (`aria-busy="true"`)
  - Tailored empty states for zero search matches and zero saved roles
  - Explicit error state (`role="alert"`) with technical details, **Retry loading**, and **Use offline snapshot**
  - Direct reviewer controls in the footer (**Preview error state** / **Reload JSON**) plus `?error=1` URL support
- **Accessible Role Detail Dialog:** Native HTML `<dialog>` displaying overview, responsibilities, requirements, skills, perks, bookmark toggle, and demo apply feedback, with focus return to the triggering button.
- **Light & Dark Theme:** Respects `prefers-color-scheme` and persists user preference in `localStorage`.

---

## Accessibility & Keyboard Navigation

| Action | Shortcut / Behavior |
| :--- | :--- |
| Skip navigation | Tab to reveal **Skip to internship listings** link |
| Focus search bar | Press `/` anywhere outside form inputs |
| Clear focused search | Press `Esc` while typing in the search field |
| Navigate domain chips | Use `←`, `→`, `Home`, and `End` arrow keys |
| Close detail modal | Press `Esc`, click the `×` button, or click the backdrop |
| Screen reader support | Explicit `<label for="...">` bindings, `aria-live="polite"` result status, `aria-pressed` states, semantic landmarks, and high-contrast `:focus-visible` outlines |

---

## Project Structure

```text
.
├── index.html                  # Semantic HTML5 markup, landmarks, filter form, native dialog
├── css/
│   └── styles.css              # Mobile-first CSS design system (light/dark tokens, responsive grid)
├── js/
│   └── app.js                  # Vanilla JS state management, filtering, DOM rendering, keyboard UX
├── data/
│   └── internships.json        # Reusable seed dataset (12 internship records, 8 domains)
├── screenshots/                # Verified desktop, tablet, mobile, dark, modal, empty & error captures
├── .github/workflows/
│   └── pages.yml               # GitHub Pages deployment workflow
├── CHECKLIST.md                # Completed task passing checklist
└── README.md                   # Documentation and preview guide
```

---

## Run Locally

Because the app fetches `data/internships.json`, serve it over HTTP for live loading:

```bash
# Using Python 3
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.  
To preview the error state directly, visit `http://localhost:8000/?error=1` or click **Preview error state** in the footer.

*(If opened directly via `file://`, the app displays a clear notice and automatically loads a built-in backup snapshot so it remains usable offline.)*

---

## Deploy to GitHub Pages

1. Push this repository to a **public** GitHub repository on the `main` branch.
2. Open **Settings → Pages** in your GitHub repository.
3. Under **Build and deployment → Source**, choose **GitHub Actions** (the workflow in `.github/workflows/pages.yml` deploys automatically on every push to `main`).
4. Update the repository and live preview links at the top of this README once deployed.

---

## Verification Summary

Tested in headless Chromium across desktop (`1440×900`), tablet (`768×1024`), and mobile (`390×844`):
- 12/12 initial cards rendered from `data/internships.json`
- Zero horizontal overflow at all 3 breakpoints
- All form inputs and selects paired with explicit `<label>` elements
- Domain filtering, keyword search, empty state, error state + retry, bookmark counter, dark mode toggle, detail modal open/close, and keyboard shortcuts (`/`, `ArrowRight`) all passed
- Zero console errors and zero uncaught exceptions
