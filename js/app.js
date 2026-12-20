(() => {
  "use strict";

  const DATA_URL = "./data/internships.json";
  const STORAGE_SAVED_KEY = "launchpad_saved_internships_v1";
  const STORAGE_THEME_KEY = "launchpad_theme_v1";

  // Compact offline snapshot used ONLY when opened via file:// (CORS blocks fetch)
  // or when the user explicitly clicks "Use offline snapshot" after an error.
  const OFFLINE_FALLBACK = [
    {
      id: "int-001",
      title: "Frontend Engineering Intern",
      company: "Northstar Cloud",
      initials: "NC",
      brandColor: "#254edb",
      domain: "Frontend",
      mode: "Remote",
      location: "Remote (India)",
      stipend: 35000,
      stipendDisplay: "₹35,000/mo",
      paid: true,
      duration: "3 months",
      durationMonths: 3,
      postedDate: "2026-12-10",
      deadline: "2027-01-12",
      skills: ["HTML5", "CSS Grid", "JavaScript", "Accessibility"],
      summary:
        "Help build fast, WCAG-compliant customer dashboards using semantic HTML, modern CSS, and vanilla JavaScript modules.",
      responsibilities: [
        "Implement responsive card and table layouts across mobile, tablet, and desktop breakpoints.",
        "Audit interactive flows for keyboard accessibility, focus order, and screen-reader announcements.",
        "Collaborate with product designers to refine component spacing, states, and typography tokens."
      ],
      requirements: [
        "Strong grasp of semantic HTML, Flexbox, CSS Grid, and ES6+ JavaScript.",
        "Portfolio or GitHub link showing at least one responsive web project."
      ],
      perks: ["Paid monthly stipend", "Flexible remote hours", "1:1 mentorship"]
    },
    {
      id: "int-002",
      title: "Product Design (UI/UX) Intern",
      company: "Papertrail Studio",
      initials: "PS",
      brandColor: "#b42362",
      domain: "Design",
      mode: "Hybrid",
      location: "Bengaluru, KA",
      stipend: 30000,
      stipendDisplay: "₹30,000/mo",
      paid: true,
      duration: "4 months",
      durationMonths: 4,
      postedDate: "2026-12-08",
      deadline: "2027-01-05",
      skills: ["Figma", "Prototyping", "Design Systems", "User Research"],
      summary:
        "Craft intuitive onboarding flows, accessible color systems, and interactive prototypes for our learning platform.",
      responsibilities: [
        "Create wireframes, low-fidelity flows, and polished Figma prototypes for student features.",
        "Maintain color contrast compliance and token documentation inside the shared design system."
      ],
      requirements: [
        "Working knowledge of Figma auto-layout, components, and variants.",
        "2–3 case studies explaining design decisions and trade-offs."
      ],
      perks: ["Paid stipend", "MacBook provided", "Team design critiques"]
    },
    {
      id: "int-003",
      title: "Data Analytics Intern",
      company: "Kaveri Health Labs",
      initials: "KH",
      brandColor: "#0f766e",
      domain: "Data Science",
      mode: "Hybrid",
      location: "Chennai, TN",
      stipend: 28000,
      stipendDisplay: "₹28,000/mo",
      paid: true,
      duration: "6 months",
      durationMonths: 6,
      postedDate: "2026-12-12",
      deadline: "2027-01-20",
      skills: ["SQL", "Python", "Data Visualization", "Statistics"],
      summary:
        "Analyze anonymized diagnostic turnaround metrics and turn raw operational tables into clear weekly executive insights.",
      responsibilities: [
        "Write clean SQL queries to aggregate daily lab throughput and bottleneck trends.",
        "Build reproducible Python notebooks to validate reporting metrics."
      ],
      requirements: [
        "Comfort with SQL joins, CTEs, and window functions.",
        "Basic Python skills using pandas and matplotlib."
      ],
      perks: ["Paid stipend", "Lunch allowance", "Dedicated mentor"]
    },
    {
      id: "int-004",
      title: "Backend API Intern",
      company: "Finbridge Systems",
      initials: "FB",
      brandColor: "#1e40af",
      domain: "Backend",
      mode: "On-site",
      location: "Hyderabad, TS",
      stipend: 42000,
      stipendDisplay: "₹42,000/mo",
      paid: true,
      duration: "6 months",
      durationMonths: 6,
      postedDate: "2026-12-14",
      deadline: "2027-01-18",
      skills: ["Node.js", "PostgreSQL", "REST APIs", "Testing"],
      summary:
        "Build reliable internal REST endpoints, write integration tests, and optimize query performance for ledger reporting tools.",
      responsibilities: [
        "Design and implement validated JSON API endpoints with thorough error handling.",
        "Write parameterized PostgreSQL queries and inspect slow query plans."
      ],
      requirements: [
        "Solid understanding of HTTP methods, status codes, and relational databases.",
        "Experience building an API in Node.js, Python, or Java."
      ],
      perks: ["Competitive stipend", "Commute reimbursement", "Full-time conversion path"]
    }
  ];

  // Application state
  const state = {
    internships: [],
    savedIds: loadSavedIds(),
    query: "",
    domain: "all",
    mode: "all",
    stipend: "all",
    sort: "deadline",
    savedOnly: false,
    activeRoleId: null,
    lastFocusedElement: null,
    toastTimer: null
  };

  // DOM references
  const dom = {
    statTotal: document.getElementById("stat-total"),
    statDomains: document.getElementById("stat-domains"),
    statPaid: document.getElementById("stat-paid"),
    filterForm: document.getElementById("filter-form"),
    searchInput: document.getElementById("search-input"),
    clearSearchBtn: document.getElementById("clear-search"),
    domainSelect: document.getElementById("domain-filter"),
    modeSelect: document.getElementById("mode-filter"),
    stipendSelect: document.getElementById("stipend-filter"),
    sortSelect: document.getElementById("sort-select"),
    domainChips: document.getElementById("domain-chips"),
    resetFiltersBtn: document.getElementById("reset-filters-btn"),
    savedToggle: document.getElementById("saved-toggle"),
    savedCount: document.getElementById("saved-count"),
    themeToggle: document.getElementById("theme-toggle"),
    offlineBanner: document.getElementById("offline-banner"),
    resultsStatus: document.getElementById("results-status"),
    activeFilters: document.getElementById("active-filters"),
    loadingState: document.getElementById("loading-state"),
    errorState: document.getElementById("error-state"),
    errorTitle: document.getElementById("error-title"),
    errorMessage: document.getElementById("error-message"),
    errorDetail: document.getElementById("error-detail"),
    retryBtn: document.getElementById("retry-btn"),
    loadBackupBtn: document.getElementById("load-backup-btn"),
    emptyState: document.getElementById("empty-state"),
    emptyTitle: document.getElementById("empty-title"),
    emptyMessage: document.getElementById("empty-message"),
    emptyResetBtn: document.getElementById("empty-reset-btn"),
    emptyShowAllBtn: document.getElementById("empty-show-all-btn"),
    list: document.getElementById("internship-list"),
    simulateErrorBtn: document.getElementById("simulate-error-btn"),
    reloadLiveBtn: document.getElementById("reload-live-btn"),
    dialog: document.getElementById("detail-dialog"),
    dialogCloseBtn: document.getElementById("dialog-close-btn"),
    dialogInitials: document.getElementById("dialog-initials"),
    dialogDomainBadge: document.getElementById("dialog-domain-badge"),
    dialogTitle: document.getElementById("dialog-title"),
    dialogCompany: document.getElementById("dialog-company"),
    dialogMeta: document.getElementById("dialog-meta"),
    dialogSummary: document.getElementById("dialog-summary"),
    dialogResponsibilities: document.getElementById("dialog-responsibilities"),
    dialogRequirements: document.getElementById("dialog-requirements"),
    dialogSkills: document.getElementById("dialog-skills"),
    dialogPerks: document.getElementById("dialog-perks"),
    applyFeedback: document.getElementById("apply-feedback"),
    dialogSaveBtn: document.getElementById("dialog-save-btn"),
    dialogApplyBtn: document.getElementById("dialog-apply-btn"),
    toast: document.getElementById("toast")
  };

  // --- Utilities ---

  function loadSavedIds() {
    try {
      const raw = localStorage.getItem(STORAGE_SAVED_KEY);
      if (!raw) return new Set();
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? new Set(parsed) : new Set();
    } catch {
      return new Set();
    }
  }

  function persistSavedIds() {
    try {
      localStorage.setItem(STORAGE_SAVED_KEY, JSON.stringify([...state.savedIds]));
    } catch {
      // Ignore storage quota or privacy mode errors
    }
  }

  function initTheme() {
    let preferred = "light";
    try {
      const stored = localStorage.getItem(STORAGE_THEME_KEY);
      if (stored === "dark" || stored === "light") {
        preferred = stored;
      } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
        preferred = "dark";
      }
    } catch {
      // Ignore
    }
    applyTheme(preferred, false);
  }

  function applyTheme(theme, save = true) {
    const isDark = theme === "dark";
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
    dom.themeToggle.setAttribute("aria-pressed", String(isDark));
    dom.themeToggle.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
    if (save) {
      try {
        localStorage.setItem(STORAGE_THEME_KEY, isDark ? "dark" : "light");
      } catch {
        // Ignore
      }
    }
  }

  function formatDate(isoDate) {
    const date = new Date(`${isoDate}T00:00:00`);
    if (Number.isNaN(date.getTime())) return isoDate;
    return date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  }

  function daysUntil(isoDate) {
    const target = new Date(`${isoDate}T23:59:59`);
    if (Number.isNaN(target.getTime())) return Infinity;
    const now = new Date();
    return Math.ceil((target - now) / (1000 * 60 * 60 * 24));
  }

  function showToast(message) {
    if (state.toastTimer) clearTimeout(state.toastTimer);
    dom.toast.textContent = message;
    dom.toast.hidden = false;
    state.toastTimer = setTimeout(() => {
      dom.toast.hidden = true;
    }, 2800);
  }

  function createEl(tag, options = {}) {
    const el = document.createElement(tag);
    if (options.className) el.className = options.className;
    if (options.text !== undefined) el.textContent = options.text;
    if (options.attrs) {
      for (const [k, v] of Object.entries(options.attrs)) {
        if (v !== null && v !== undefined) el.setAttribute(k, String(v));
      }
    }
    return el;
  }

  function createBookmarkSvg(filled) {
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("width", "18");
    svg.setAttribute("height", "18");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("aria-hidden", "true");

    const path = document.createElementNS(svgNS, "path");
    path.setAttribute(
      "d",
      "M6.5 4.5h11a1 1 0 0 1 1 1v14.2a.5.5 0 0 1-.8.4L12 15.8l-5.7 4.3a.5.5 0 0 1-.8-.4V5.5a1 1 0 0 1 1-1Z"
    );
    path.setAttribute("stroke", "currentColor");
    path.setAttribute("stroke-width", "2");
    path.setAttribute("stroke-linejoin", "round");
    if (filled) path.setAttribute("fill", "currentColor");
    svg.appendChild(path);
    return svg;
  }

  function validateRecords(data) {
    if (!Array.isArray(data)) {
      throw new Error("Expected a JSON array of internship records.");
    }
    return data.filter(
      (item) =>
        item &&
        typeof item === "object" &&
        typeof item.id === "string" &&
        typeof item.title === "string" &&
        typeof item.company === "string" &&
        typeof item.domain === "string"
    );
  }

  // --- View State Switching ---

  function setViewState(viewName) {
    dom.loadingState.hidden = viewName !== "loading";
    dom.loadingState.setAttribute("aria-busy", String(viewName === "loading"));
    dom.errorState.hidden = viewName !== "error";
    dom.emptyState.hidden = viewName !== "empty";
    dom.list.hidden = viewName !== "list";
  }

  function showErrorState(title, message, detail = "") {
    setViewState("error");
    dom.errorTitle.textContent = title;
    dom.errorMessage.textContent = message;
    if (detail) {
      dom.errorDetail.textContent = detail;
      dom.errorDetail.hidden = false;
    } else {
      dom.errorDetail.textContent = "";
      dom.errorDetail.hidden = true;
    }
    dom.resultsStatus.textContent = "Unable to load internship listings.";
  }

  // --- Data Loading ---

  async function loadInternships({ simulateError = false } = {}) {
    dom.offlineBanner.hidden = true;
    dom.resultsStatus.textContent = "Loading internships…";
    setViewState("loading");

    try {
      if (simulateError) {
        throw new Error("Simulated network timeout (HTTP 503) while requesting data/internships.json");
      }

      const response = await fetch(DATA_URL, { cache: "no-store" });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status} ${response.statusText} while fetching ${DATA_URL}`);
      }

      const raw = await response.json();
      const validated = validateRecords(raw);
      if (validated.length === 0) {
        throw new Error("The dataset loaded successfully but contained 0 valid internship records.");
      }

      state.internships = validated;
      populateDomainControls();
      updateHeroStats();
      updateSavedCount();
      render();
    } catch (error) {
      const isFileProtocol = window.location.protocol === "file:";
      if (isFileProtocol && !simulateError) {
        state.internships = OFFLINE_FALLBACK;
        dom.offlineBanner.hidden = false;
        populateDomainControls();
        updateHeroStats();
        updateSavedCount();
        render();
        return;
      }

      showErrorState(
        "Couldn’t load internship listings",
        "We ran into a problem fetching the internship dataset. Retry the request or load the offline snapshot to keep browsing.",
        error instanceof Error ? error.message : String(error)
      );
    }
  }

  function populateDomainControls() {
    const domains = [...new Set(state.internships.map((item) => item.domain))].sort((a, b) =>
      a.localeCompare(b)
    );

    // Populate <select>
    dom.domainSelect.innerHTML = "";
    dom.domainSelect.appendChild(createEl("option", { text: "All domains", attrs: { value: "all" } }));
    for (const domain of domains) {
      dom.domainSelect.appendChild(createEl("option", { text: domain, attrs: { value: domain } }));
    }
    dom.domainSelect.value = domains.includes(state.domain) ? state.domain : "all";

    // Populate quick-filter chips
    dom.domainChips.innerHTML = "";
    const chipItems = [{ value: "all", label: "All domains" }, ...domains.map((d) => ({ value: d, label: d }))];

    chipItems.forEach(({ value, label }) => {
      const btn = createEl("button", {
        className: "chip",
        text: label,
        attrs: {
          type: "button",
          "data-domain-chip": value,
          "aria-pressed": String(state.domain === value)
        }
      });
      btn.addEventListener("click", () => {
        state.domain = value;
        dom.domainSelect.value = value;
        syncChipStates();
        render();
      });
      dom.domainChips.appendChild(btn);
    });
  }

  function syncChipStates() {
    const chips = dom.domainChips.querySelectorAll("[data-domain-chip]");
    chips.forEach((chip) => {
      const isSelected = chip.getAttribute("data-domain-chip") === state.domain;
      chip.setAttribute("aria-pressed", String(isSelected));
    });
  }

  function updateHeroStats() {
    const total = state.internships.length;
    const domains = new Set(state.internships.map((item) => item.domain)).size;
    const paid = state.internships.filter((item) => item.paid).length;
    dom.statTotal.textContent = String(total);
    dom.statDomains.textContent = String(domains);
    dom.statPaid.textContent = String(paid);
  }

  function updateSavedCount() {
    const count = state.savedIds.size;
    dom.savedCount.textContent = String(count);
    dom.savedCount.setAttribute("aria-label", `${count} saved ${count === 1 ? "internship" : "internships"}`);
    dom.savedToggle.setAttribute("aria-pressed", String(state.savedOnly));
  }

  // --- Filtering & Sorting ---

  function getFilteredInternships() {
    const query = state.query.trim().toLowerCase();

    const filtered = state.internships.filter((item) => {
      if (state.savedOnly && !state.savedIds.has(item.id)) return false;
      if (state.domain !== "all" && item.domain !== state.domain) return false;
      if (state.mode !== "all" && item.mode !== state.mode) return false;

      if (state.stipend === "paid" && !item.paid) return false;
      if (state.stipend === "unpaid" && item.paid) return false;
      if (state.stipend === "25000" && item.stipend < 25000) return false;
      if (state.stipend === "35000" && item.stipend < 35000) return false;

      if (query) {
        const haystack = [
          item.title,
          item.company,
          item.domain,
          item.mode,
          item.location,
          item.summary,
          ...(Array.isArray(item.skills) ? item.skills : [])
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(query);
      }

      return true;
    });

    filtered.sort((a, b) => {
      switch (state.sort) {
        case "stipend-desc":
          return (b.stipend || 0) - (a.stipend || 0) || a.title.localeCompare(b.title);
        case "duration-asc":
          return (a.durationMonths || 99) - (b.durationMonths || 99) || a.title.localeCompare(b.title);
        case "title-asc":
          return a.title.localeCompare(b.title);
        case "deadline":
        default:
          return String(a.deadline).localeCompare(String(b.deadline));
      }
    });

    return filtered;
  }

  function hasActiveFilters() {
    return (
      state.query.trim() !== "" ||
      state.domain !== "all" ||
      state.mode !== "all" ||
      state.stipend !== "all" ||
      state.savedOnly
    );
  }

  function renderActiveFilterPills() {
    dom.activeFilters.innerHTML = "";
    const pills = [];

    if (state.savedOnly) {
      pills.push({ label: "Saved only", clear: () => (state.savedOnly = false) });
    }
    if (state.query.trim()) {
      pills.push({
        label: `Search: “${state.query.trim()}”`,
        clear: () => {
          state.query = "";
          dom.searchInput.value = "";
        }
      });
    }
    if (state.domain !== "all") {
      pills.push({
        label: state.domain,
        clear: () => {
          state.domain = "all";
          dom.domainSelect.value = "all";
        }
      });
    }
    if (state.mode !== "all") {
      pills.push({
        label: state.mode,
        clear: () => {
          state.mode = "all";
          dom.modeSelect.value = "all";
        }
      });
    }
    if (state.stipend !== "all") {
      const stipendLabel =
        dom.stipendSelect.options[dom.stipendSelect.selectedIndex]?.textContent || state.stipend;
      pills.push({
        label: stipendLabel,
        clear: () => {
          state.stipend = "all";
          dom.stipendSelect.value = "all";
        }
      });
    }

    for (const pill of pills) {
      const btn = createEl("button", {
        className: "active-pill",
        text: `${pill.label} ×`,
        attrs: { type: "button", "aria-label": `Remove filter ${pill.label}` }
      });
      btn.addEventListener("click", () => {
        pill.clear();
        syncChipStates();
        updateSavedCount();
        render();
      });
      dom.activeFilters.appendChild(btn);
    }

    dom.resetFiltersBtn.hidden = !hasActiveFilters();
  }

  // --- Card Rendering ---

  function buildMetaPair(term, value) {
    const wrapper = createEl("div");
    wrapper.appendChild(createEl("dt", { text: term }));
    wrapper.appendChild(createEl("dd", { text: value }));
    return wrapper;
  }

  function buildCardElement(item) {
    const isSaved = state.savedIds.has(item.id);
    const remainingDays = daysUntil(item.deadline);
    const li = createEl("li");
    const article = createEl("article", {
      className: "internship-card",
      attrs: { "aria-labelledby": `title-${item.id}` }
    });

    // Top row: company identity + bookmark button
    const top = createEl("div", { className: "card-top" });
    const identity = createEl("div", { className: "card-identity" });
    const badge = createEl("span", {
      className: "company-badge",
      text: item.initials || item.company.slice(0, 2).toUpperCase(),
      attrs: { "aria-hidden": "true" }
    });
    badge.style.backgroundColor = item.brandColor || "#254edb";

    const companyMeta = createEl("div", { className: "card-company-meta" });
    companyMeta.appendChild(createEl("p", { className: "card-company", text: item.company }));
    companyMeta.appendChild(createEl("p", { className: "card-location", text: item.location }));
    identity.append(badge, companyMeta);

    const bookmarkBtn = createEl("button", {
      className: "bookmark-btn",
      attrs: {
        type: "button",
        "aria-pressed": String(isSaved),
        "aria-label": isSaved ? `Remove ${item.title} from saved` : `Save ${item.title}`
      }
    });
    bookmarkBtn.appendChild(createBookmarkSvg(isSaved));
    bookmarkBtn.addEventListener("click", () => toggleSaved(item));
    top.append(identity, bookmarkBtn);

    // Badges row
    const badges = createEl("div", { className: "card-badges" });
    badges.appendChild(
      createEl("span", {
        className: "domain-tag",
        text: item.domain,
        attrs: { "data-domain": item.domain }
      })
    );
    if (remainingDays >= 0 && remainingDays <= 18) {
      badges.appendChild(createEl("span", { className: "urgent-tag", text: "Closing soon" }));
    }

    // Title
    const heading = createEl("h3", { className: "card-title", attrs: { id: `title-${item.id}` } });
    const titleBtn = createEl("button", {
      className: "card-title-btn",
      text: item.title,
      attrs: { type: "button" }
    });
    titleBtn.addEventListener("click", (event) => openDetailDialog(item, event.currentTarget));
    heading.appendChild(titleBtn);

    // Summary
    const summary = createEl("p", { className: "card-summary", text: item.summary });

    // Structured metadata grid
    const meta = createEl("dl", { className: "card-meta" });
    meta.append(
      buildMetaPair("Mode", item.mode),
      buildMetaPair("Stipend", item.stipendDisplay || (item.paid ? `₹${item.stipend}/mo` : "Unpaid")),
      buildMetaPair("Duration", item.duration),
      buildMetaPair("Deadline", formatDate(item.deadline))
    );

    // Skills
    const skillsUl = createEl("ul", { className: "skills-list", attrs: { role: "list" } });
    const skills = Array.isArray(item.skills) ? item.skills.slice(0, 4) : [];
    for (const skill of skills) {
      skillsUl.appendChild(createEl("li", { className: "skill-pill", text: skill }));
    }

    // Footer actions
    const actions = createEl("div", { className: "card-actions" });
    const detailsBtn = createEl("button", {
      className: "btn btn-primary",
      text: "View details",
      attrs: { type: "button", "aria-label": `View details for ${item.title} at ${item.company}` }
    });
    detailsBtn.addEventListener("click", (event) => openDetailDialog(item, event.currentTarget));
    actions.appendChild(detailsBtn);

    article.append(top, badges, heading, summary, meta, skillsUl, actions);
    li.appendChild(article);
    return li;
  }

  function render() {
    dom.clearSearchBtn.hidden = dom.searchInput.value.length === 0;
    renderActiveFilterPills();

    const filtered = getFilteredInternships();
    const total = state.internships.length;

    if (filtered.length === 0) {
      setViewState("empty");
      if (state.savedOnly && state.savedIds.size === 0) {
        dom.emptyTitle.textContent = "No saved internships yet";
        dom.emptyMessage.textContent =
          "Bookmark any role to keep it here for quick comparison before you apply.";
        dom.emptyResetBtn.hidden = true;
        dom.emptyShowAllBtn.hidden = false;
      } else {
        dom.emptyTitle.textContent = "No matching internships found";
        dom.emptyMessage.textContent =
          "Try broadening your search keywords or removing one of the active filters.";
        dom.emptyResetBtn.hidden = false;
        dom.emptyShowAllBtn.hidden = true;
      }
      dom.resultsStatus.textContent = `Showing 0 of ${total} internships`;
      return;
    }

    setViewState("list");
    dom.list.innerHTML = "";
    const fragment = document.createDocumentFragment();
    for (const item of filtered) {
      fragment.appendChild(buildCardElement(item));
    }
    dom.list.appendChild(fragment);

    const roleWord = filtered.length === 1 ? "internship" : "internships";
    dom.resultsStatus.textContent = state.savedOnly
      ? `Showing ${filtered.length} saved ${roleWord}`
      : `Showing ${filtered.length} of ${total} ${roleWord}`;
  }

  // --- Actions ---

  function toggleSaved(item) {
    const currentlySaved = state.savedIds.has(item.id);
    if (currentlySaved) {
      state.savedIds.delete(item.id);
      showToast(`Removed “${item.title}” from saved roles`);
    } else {
      state.savedIds.add(item.id);
      showToast(`Saved “${item.title}”`);
    }
    persistSavedIds();
    updateSavedCount();
    syncDialogSaveButton();
    render();
  }

  function resetAllFilters() {
    state.query = "";
    state.domain = "all";
    state.mode = "all";
    state.stipend = "all";
    state.sort = "deadline";
    state.savedOnly = false;

    dom.searchInput.value = "";
    dom.domainSelect.value = "all";
    dom.modeSelect.value = "all";
    dom.stipendSelect.value = "all";
    dom.sortSelect.value = "deadline";

    syncChipStates();
    updateSavedCount();
    render();
    showToast("All filters reset");
  }

  // --- Accessible Detail Dialog ---

  function syncDialogSaveButton() {
    if (!state.activeRoleId) return;
    const isSaved = state.savedIds.has(state.activeRoleId);
    dom.dialogSaveBtn.setAttribute("aria-pressed", String(isSaved));
    dom.dialogSaveBtn.textContent = isSaved ? "Saved role" : "Save role";
  }

  function fillList(ul, items, className) {
    ul.innerHTML = "";
    for (const text of items) {
      ul.appendChild(createEl("li", { className, text }));
    }
  }

  function openDetailDialog(item, triggerEl) {
    state.activeRoleId = item.id;
    state.lastFocusedElement = triggerEl || document.activeElement;

    dom.dialogInitials.textContent = item.initials || item.company.slice(0, 2).toUpperCase();
    dom.dialogInitials.style.backgroundColor = item.brandColor || "#254edb";
    dom.dialogDomainBadge.textContent = item.domain;
    dom.dialogDomainBadge.setAttribute("data-domain", item.domain);
    dom.dialogTitle.textContent = item.title;
    dom.dialogCompany.textContent = `${item.company} · ${item.location}`;

    dom.dialogMeta.innerHTML = "";
    dom.dialogMeta.append(
      buildMetaPair("Mode", item.mode),
      buildMetaPair("Stipend", item.stipendDisplay || "Unpaid"),
      buildMetaPair("Duration", item.duration),
      buildMetaPair("Deadline", formatDate(item.deadline))
    );

    dom.dialogSummary.textContent = item.summary;
    fillList(dom.dialogResponsibilities, item.responsibilities || []);
    fillList(dom.dialogRequirements, item.requirements || []);
    fillList(dom.dialogSkills, item.skills || [], "skill-pill");
    fillList(dom.dialogPerks, item.perks || [], "perk-pill");

    dom.applyFeedback.hidden = true;
    dom.applyFeedback.textContent = "";
    dom.dialogApplyBtn.disabled = false;
    dom.dialogApplyBtn.textContent = "Apply now (Demo)";
    syncDialogSaveButton();

    if (typeof dom.dialog.showModal === "function") {
      dom.dialog.showModal();
    } else {
      dom.dialog.setAttribute("open", "");
    }
    dom.dialogCloseBtn.focus();
  }

  function closeDetailDialog() {
    if (typeof dom.dialog.close === "function" && dom.dialog.open) {
      dom.dialog.close();
    } else {
      dom.dialog.removeAttribute("open");
    }
  }

  // --- Event Listeners ---

  function bindEvents() {
    dom.filterForm.addEventListener("submit", (event) => {
      event.preventDefault();
      state.query = dom.searchInput.value;
      render();
    });

    dom.searchInput.addEventListener("input", () => {
      state.query = dom.searchInput.value;
      render();
    });

    dom.clearSearchBtn.addEventListener("click", () => {
      state.query = "";
      dom.searchInput.value = "";
      render();
      dom.searchInput.focus();
    });

    dom.domainSelect.addEventListener("change", () => {
      state.domain = dom.domainSelect.value;
      syncChipStates();
      render();
    });

    dom.modeSelect.addEventListener("change", () => {
      state.mode = dom.modeSelect.value;
      render();
    });

    dom.stipendSelect.addEventListener("change", () => {
      state.stipend = dom.stipendSelect.value;
      render();
    });

    dom.sortSelect.addEventListener("change", () => {
      state.sort = dom.sortSelect.value;
      render();
    });

    dom.resetFiltersBtn.addEventListener("click", resetAllFilters);
    dom.emptyResetBtn.addEventListener("click", resetAllFilters);

    dom.emptyShowAllBtn.addEventListener("click", () => {
      state.savedOnly = false;
      updateSavedCount();
      render();
    });

    dom.savedToggle.addEventListener("click", () => {
      state.savedOnly = !state.savedOnly;
      updateSavedCount();
      render();
    });

    dom.themeToggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
      applyTheme(current === "dark" ? "light" : "dark", true);
    });

    dom.retryBtn.addEventListener("click", () => loadInternships({ simulateError: false }));
    dom.reloadLiveBtn.addEventListener("click", () => loadInternships({ simulateError: false }));
    dom.simulateErrorBtn.addEventListener("click", () => {
      loadInternships({ simulateError: true });
      document.getElementById("listings-section").scrollIntoView({ behavior: "smooth" });
    });

    dom.loadBackupBtn.addEventListener("click", () => {
      state.internships = OFFLINE_FALLBACK;
      dom.offlineBanner.hidden = false;
      populateDomainControls();
      updateHeroStats();
      updateSavedCount();
      render();
      showToast("Loaded offline snapshot dataset");
    });

    // Dialog controls
    dom.dialogCloseBtn.addEventListener("click", closeDetailDialog);
    dom.dialog.addEventListener("close", () => {
      if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === "function") {
        state.lastFocusedElement.focus();
      }
      state.activeRoleId = null;
    });

    dom.dialog.addEventListener("click", (event) => {
      if (event.target === dom.dialog) {
        closeDetailDialog();
      }
    });

    dom.dialogSaveBtn.addEventListener("click", () => {
      const role = state.internships.find((r) => r.id === state.activeRoleId);
      if (role) toggleSaved(role);
    });

    dom.dialogApplyBtn.addEventListener("click", () => {
      const role = state.internships.find((r) => r.id === state.activeRoleId);
      if (!role) return;
      dom.applyFeedback.textContent = `Demo application recorded for ${role.title} at ${role.company}. Connect a backend endpoint or application form URL to submit live applications.`;
      dom.applyFeedback.hidden = false;
      dom.dialogApplyBtn.disabled = true;
      dom.dialogApplyBtn.textContent = "Application previewed";
    });

    // Keyboard navigation: arrow keys between domain filter chips
    dom.domainChips.addEventListener("keydown", (event) => {
      const chips = [...dom.domainChips.querySelectorAll("[data-domain-chip]")];
      const idx = chips.indexOf(document.activeElement);
      if (idx === -1) return;

      let nextIdx = -1;
      if (event.key === "ArrowRight") nextIdx = (idx + 1) % chips.length;
      if (event.key === "ArrowLeft") nextIdx = (idx - 1 + chips.length) % chips.length;
      if (event.key === "Home") nextIdx = 0;
      if (event.key === "End") nextIdx = chips.length - 1;

      if (nextIdx !== -1) {
        event.preventDefault();
        chips[nextIdx].focus();
      }
    });

    // Global keyboard shortcuts: '/' focuses search, 'Escape' clears focused search
    document.addEventListener("keydown", (event) => {
      const activeTag = document.activeElement?.tagName;
      const isTyping = activeTag === "INPUT" || activeTag === "TEXTAREA" || activeTag === "SELECT";

      if (event.key === "/" && !isTyping && !dom.dialog.open) {
        event.preventDefault();
        dom.searchInput.focus();
      } else if (
        event.key === "Escape" &&
        document.activeElement === dom.searchInput &&
        dom.searchInput.value.length > 0
      ) {
        event.preventDefault();
        state.query = "";
        dom.searchInput.value = "";
        render();
      }
    });
  }

  // --- Bootstrap ---
  initTheme();
  bindEvents();

  const params = new URLSearchParams(window.location.search);
  const startWithError = params.get("error") === "1";
  loadInternships({ simulateError: startWithError });
})();
