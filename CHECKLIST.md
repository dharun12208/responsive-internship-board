# Task 02 — Responsive Internship Board Checklist

## Step 1: Plan the page structure and create reusable internship card data
- [x] Semantic HTML5 landmarks (`header`, `nav`, `main`, `section`, `article`, `footer`, `dialog`)
- [x] Structured, reusable JSON dataset in `data/internships.json` (12 fictional roles across 8 domains)
- [x] Consistent internship card schema (company, initials, domain, work mode, location, stipend, duration, deadline, skills, responsibilities, requirements, perks)
- [x] Safe DOM rendering via `document.createElement` and `textContent` (no untrusted `innerHTML`)

## Step 2: Build search and domain filters with empty and error states
- [x] Instant keyword search across title, company, domain, mode, location, summary, and skills
- [x] Domain filter `<select>` synced with quick-filter domain chips
- [x] Additional filters: Work Mode, Stipend, Sort By, and Saved Only toggle
- [x] Dismissible active-filter pills and one-click Reset Filters button
- [x] Loading skeleton state (`aria-busy="true"`) while fetching JSON
- [x] Tailored empty states for both "no search matches" and "no saved internships"
- [x] Accessible error state (`role="alert"`) with error details, Retry button, and offline snapshot option
- [x] Easy reviewer triggers: `?error=1` URL parameter and footer "Preview error state" / "Reload JSON" buttons

## Step 3: Add keyboard navigation, form labels, and responsive layouts
- [x] Every `<input>` and `<select>` paired with an explicit `<label for="...">`
- [x] Skip-to-content link visible on keyboard focus
- [x] Keyboard shortcuts: `/` focuses search, `Esc` clears search or closes dialog, `←` / `→` / `Home` / `End` navigate domain chips
- [x] Visible high-contrast `:focus-visible` focus rings across all interactive controls
- [x] `aria-live="polite"` status announcements for result counts and toast messages
- [x] `prefers-reduced-motion` respected; light & dark themes with accessible contrast
- [x] Responsive CSS Grid verified at mobile (`390×844`), tablet (`768×1024`), and desktop (`1440×900`) with zero horizontal overflow

## Deliverables
- [x] Framework-free HTML, CSS, and vanilla JS source code
- [x] Automated verification run (zero console/page errors, all interactive checks passed)
- [x] README screenshots captured across desktop, tablet, mobile, dark mode, modal, empty state, and error state
- [x] GitHub Pages deployment workflow included in `.github/workflows/pages.yml`
- [x] Publish public GitHub repository and live preview URL in `README.md`
