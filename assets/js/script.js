'use strict';

// element toggle function
const elementToggleFunc = function (elem) { elem.classList.toggle("active"); };

// sidebar variables
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

if (sidebarBtn && sidebar) {
  sidebarBtn.addEventListener("click", function () { elementToggleFunc(sidebar); });
}

// testimonials variables
const testimonialsItem = document.querySelectorAll("[data-testimonials-item]");
const modalContainer = document.querySelector("[data-modal-container]");
const modalCloseBtn = document.querySelector("[data-modal-close-btn]");
const overlay = document.querySelector("[data-overlay]");

const modalImg = document.querySelector("[data-modal-img]");
const modalTitle = document.querySelector("[data-modal-title]");
const modalDate = document.querySelector("[data-modal-date]");
const modalText = document.querySelector("[data-modal-text]");

const testimonialsModalFunc = function () {
  if (modalContainer && overlay) {
    modalContainer.classList.toggle("active");
    overlay.classList.toggle("active");
  }
};

for (let i = 0; i < testimonialsItem.length; i++) {
  testimonialsItem[i].addEventListener("click", function () {
    const avatar = this.querySelector("[data-testimonials-avatar]");
    const title = this.querySelector("[data-testimonials-title]");
    const text = this.querySelector("[data-testimonials-text]");
    const dateVal = this.dataset.testimonialsDate || "";

    if (modalImg && avatar) {
      modalImg.src = avatar.src;
      modalImg.alt = avatar.alt;
    }
    if (modalTitle && title) modalTitle.innerHTML = title.innerHTML;
    if (modalDate) modalDate.textContent = dateVal;
    if (modalText && text) modalText.innerHTML = text.innerHTML;

    testimonialsModalFunc();
  });
}

if (modalCloseBtn) modalCloseBtn.addEventListener("click", testimonialsModalFunc);
if (overlay) overlay.addEventListener("click", testimonialsModalFunc);

// custom select & portfolio filter variables
const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-selecct-value]");
const filterBtn = document.querySelectorAll("[data-filter-btn]");
const filterItems = document.querySelectorAll("[data-filter-item]");
const projectSearchInput = document.querySelector("[data-project-search]");
const projectCountPill = document.querySelector("[data-project-count]");

let activeCategory = "all";

const filterFunc = function (selectedValue) {
  if (typeof selectedValue === "string" && selectedValue.length > 0) {
    activeCategory = selectedValue;
  }
  const query = projectSearchInput ? projectSearchInput.value.trim().toLowerCase() : "";
  let visibleCount = 0;

  for (let i = 0; i < filterItems.length; i++) {
    const item = filterItems[i];
    const matchesCategory = activeCategory === "all" || activeCategory === item.dataset.category;
    const itemText = item.textContent.toLowerCase();
    const matchesQuery = !query || itemText.includes(query);

    if (matchesCategory && matchesQuery) {
      item.classList.add("active");
      visibleCount++;
    } else {
      item.classList.remove("active");
    }
  }

  if (projectCountPill) {
    projectCountPill.textContent = `Showing ${visibleCount} of ${filterItems.length}`;
  }
};

if (projectSearchInput) {
  projectSearchInput.addEventListener("input", function () {
    filterFunc();
  });
}

if (select) {
  select.addEventListener("click", function () { elementToggleFunc(this); });
}

for (let i = 0; i < selectItems.length; i++) {
  selectItems[i].addEventListener("click", function () {
    const selectedValue = this.textContent.trim().toLowerCase();
    if (selectValue) selectValue.textContent = this.textContent.trim();
    elementToggleFunc(select);
    filterFunc(selectedValue);
  });
}

let lastClickedBtn = filterBtn[0];
for (let i = 0; i < filterBtn.length; i++) {
  filterBtn[i].addEventListener("click", function () {
    const selectedValue = this.textContent.trim().toLowerCase();
    if (selectValue) selectValue.textContent = this.textContent.trim();
    filterFunc(selectedValue);

    if (lastClickedBtn) lastClickedBtn.classList.remove("active");
    this.classList.add("active");
    lastClickedBtn = this;
  });
}

// contact form variables (declared before copy handler)
const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");
const formStatus = document.querySelector("[data-form-status]");

// 1-click copy email & phone buttons
const copyButtons = document.querySelectorAll("[data-copy-text]");

const copyTextWithFallback = async function (text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch {
      // fall back to execCommand when clipboard API permission is restricted
    }
  }
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "absolute";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  document.body.removeChild(textarea);
};

for (let i = 0; i < copyButtons.length; i++) {
  copyButtons[i].addEventListener("click", async function () {
    const text = this.dataset.copyText || "";
    if (!text) return;
    try {
      await copyTextWithFallback(text);
      this.classList.add("copied");
      const icon = this.querySelector("ion-icon");
      const span = this.querySelector("span");
      const originalLabel = this.dataset.copyLabel || (span ? span.textContent : "");
      if (icon) icon.setAttribute("name", "checkmark-outline");
      if (span) span.textContent = "Copied!";
      if (formStatus && this.classList.contains("contact-copy-btn")) {
        formStatus.textContent = `Copied ${text} to clipboard.`;
        formStatus.hidden = false;
      }
      setTimeout(() => {
        this.classList.remove("copied");
        if (icon) icon.setAttribute("name", "copy-outline");
        if (span && originalLabel) span.textContent = originalLabel;
      }, 2000);
    } catch {
      // ignore clipboard errors
    }
  });
}

// contact form validation & mailto fallback
for (let i = 0; i < formInputs.length; i++) {
  formInputs[i].addEventListener("input", function () {
    if (form && formBtn) {
      if (form.checkValidity()) {
        formBtn.removeAttribute("disabled");
      } else {
        formBtn.setAttribute("disabled", "");
      }
    }
  });
}

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = form.querySelector('input[name="fullname"]').value.trim();
    const email = form.querySelector('input[name="email"]').value.trim();
    const message = form.querySelector('textarea[name="message"]').value.trim();

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
    window.location.href = `mailto:tufelq6.998@gmail.com?subject=${subject}&body=${body}`;

    if (formStatus) {
      formStatus.textContent = "Opening your email client to send to tufelq6.998@gmail.com (or use Copy Email above).";
      formStatus.hidden = false;
    }
  });
}

// page navigation with URL hash routing (#about, #resume, #portfolio, #certifications, #contact)
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

const activatePage = function (targetPage, updateHash) {
  let matched = false;
  for (let j = 0; j < pages.length; j++) {
    if (targetPage === pages[j].dataset.page) {
      pages[j].classList.add("active");
      navigationLinks[j].classList.add("active");
      matched = true;
    } else {
      pages[j].classList.remove("active");
      navigationLinks[j].classList.remove("active");
    }
  }
  if (matched) {
    if (updateHash && window.location.hash !== `#${targetPage}`) {
      history.pushState(null, "", `#${targetPage}`);
    }
    window.scrollTo(0, 0);
  }
};

for (let i = 0; i < navigationLinks.length; i++) {
  navigationLinks[i].addEventListener("click", function () {
    const targetPage = this.textContent.trim().toLowerCase();
    activatePage(targetPage, true);
  });
}

const syncFromHash = function () {
  const hashPage = window.location.hash.replace(/^#/, "").trim().toLowerCase();
  if (hashPage) {
    activatePage(hashPage, false);
  } else {
    activatePage("about", false);
  }
};

window.addEventListener("hashchange", syncFromHash);
syncFromHash();

// =========================================================
// 1. ANIMATED ENGINEERING IMPACT KPI STRIP
// =========================================================
(function initKpiCounters() {
  const counters = document.querySelectorAll("[data-count-target]");
  if (!counters.length) return;
  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) return;

  counters.forEach((el) => {
    const target = Number(el.dataset.countTarget || 0);
    const suffix = el.dataset.countSuffix || "";
    const duration = 700;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = `${Math.round(target * eased)}${suffix}`;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
})();

// =========================================================
// 2. INTERACTIVE SDET & AI GUARDRAIL LAB
// =========================================================
(function initSdetLab() {
  const tabBtns = document.querySelectorAll("[data-lab-tab]");
  const panels = document.querySelectorAll("[data-lab-panel]");

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.labTab;
      tabBtns.forEach((b) => {
        const isActive = b.dataset.labTab === target;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", String(isActive));
      });
      panels.forEach((panel) => {
        panel.hidden = panel.dataset.labPanel !== target;
      });
    });
  });

  // Tab 1: Thread.sleep vs Playwright Auto-Wait Simulator
  const latencyInput = document.querySelector("[data-sim-latency]");
  const latencyVal = document.querySelector("[data-sim-latency-val]");
  const runSimBtn = document.querySelector("[data-sim-run]");
  const legacyRateEl = document.querySelector("[data-sim-legacy-rate]");
  const legacyTimeEl = document.querySelector("[data-sim-legacy-time]");
  const legacyBarsEl = document.querySelector("[data-sim-legacy-bars]");
  const pwRateEl = document.querySelector("[data-sim-pw-rate]");
  const pwTimeEl = document.querySelector("[data-sim-pw-time]");
  const pwBarsEl = document.querySelector("[data-sim-pw-bars]");
  const simSummaryEl = document.querySelector("[data-sim-summary]");

  const runSimulation = () => {
    if (!latencyInput || !legacyBarsEl || !pwBarsEl) return;
    const baseJitter = Number(latencyInput.value || 650);
    const staticSleepMs = 500;
    const offsets = [-110, -40, 25, 75, 130];
    const trials = offsets.map((delta) => Math.max(80, baseJitter + delta));

    let legacyPasses = 0;
    let legacyTotalMs = 0;
    let pwTotalMs = 0;

    legacyBarsEl.replaceChildren();
    pwBarsEl.replaceChildren();

    trials.forEach((actualMs, idx) => {
      const legacyOk = actualMs <= staticSleepMs;
      if (legacyOk) legacyPasses++;
      legacyTotalMs += staticSleepMs;
      pwTotalMs += actualMs;

      const lPill = document.createElement("span");
      lPill.className = `sim-trial-pill ${legacyOk ? "pass" : "fail"}`;
      lPill.textContent = `#${idx + 1} ${actualMs}ms ${legacyOk ? "PASS" : "FLAKY"}`;
      legacyBarsEl.appendChild(lPill);

      const pPill = document.createElement("span");
      pPill.className = "sim-trial-pill pass";
      pPill.textContent = `#${idx + 1} ${actualMs}ms PASS`;
      pwBarsEl.appendChild(pPill);
    });

    if (legacyRateEl) legacyRateEl.textContent = `${legacyPasses}/5 Passed (${legacyPasses * 20}%)`;
    if (legacyTimeEl) legacyTimeEl.textContent = `${legacyTotalMs} ms`;
    if (pwRateEl) pwRateEl.textContent = "5/5 Passed (100%)";
    if (pwTimeEl) pwTimeEl.textContent = `${pwTotalMs} ms`;

    if (simSummaryEl) {
      if (legacyPasses < 5) {
        simSummaryEl.textContent = `At ~${baseJitter}ms API jitter, fixed Thread.sleep(500) failed ${5 - legacyPasses}/5 runs. Playwright web-first assertions waited dynamically until ready and passed 5/5.`;
      } else {
        const savedPct = Math.round(((legacyTotalMs - pwTotalMs) / legacyTotalMs) * 100);
        simSummaryEl.textContent = `At ~${baseJitter}ms fast responses, static sleep wasted ${legacyTotalMs - pwTotalMs}ms idle wait (${Math.max(savedPct, 0)}% overhead) that Playwright skipped via immediate DOM readiness.`;
      }
    }
  };

  if (latencyInput && latencyVal) {
    latencyInput.addEventListener("input", () => {
      latencyVal.textContent = `${latencyInput.value} ms`;
    });
  }
  if (runSimBtn) runSimBtn.addEventListener("click", runSimulation);
  runSimulation();

  // Tab 2: Live AI Code Guardrail Linter (5 rules from ai-qa-skills-toolkit)
  const NAIVE_SAMPLE = `import { test, expect } from '@playwright/test';

test('login flow', async ({ page }) => {
  await page.goto('/login');
  const token = "sk-live-secret-token-9981";
  await page.locator('//div[@id="root"]/form/input[1]').fill('qa.user@bank.com');
  await page.waitForTimeout(3000);
  await page.locator('button').click();
  expect(true).toBeTruthy();
});`;

  const GUIDED_SAMPLE = `import { test, expect } from '@playwright/test';

test('@smoke @regression Login shows treasury dashboard', async ({ page }) => {
  await page.goto('/login');
  await page.getByTestId('email-input').fill(process.env.QA_USER_EMAIL || '');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page.getByRole('heading', { name: 'Cash Management' })).toBeVisible();
});`;

  const RULES = [
    {
      id: "NO_STATIC_SLEEP",
      desc: "Ban fixed sleeps (waitForTimeout / Thread.sleep); use Playwright web-first assertions.",
      test: (code) => /waitForTimeout\s*\(|Thread\.sleep\s*\(|time\.sleep\s*\(/i.test(code)
    },
    {
      id: "NO_RAW_XPATH_IN_TEST",
      desc: "Ban brittle XPath selectors inside test specs; prefer getByRole / getByTestId.",
      test: (code) => /locator\(\s*['"`]\s*\/\//i.test(code) || /By\.xpath\s*\(/i.test(code)
    },
    {
      id: "NO_WEAK_ASSERTION",
      desc: "Ban tautological assertions (expect(true).toBeTruthy()); verify meaningful UI/API state.",
      test: (code) => /expect\s*\(\s*true\s*\)/i.test(code) || /assertTrue\s*\(\s*true\s*\)/i.test(code)
    },
    {
      id: "NO_HARDCODED_SECRET",
      desc: "Ban hardcoded API keys, tokens, or passwords; inject secrets via env vars.",
      test: (code) => /(sk-[a-zA-Z0-9_-]{8,}|password\s*[:=]\s*['"][^'"]+['"])/i.test(code)
    },
    {
      id: "REQUIRE_SCENARIO_TAG",
      desc: "Require suite execution tags (@smoke or @regression) for CI sharding.",
      test: (code) => !/@(smoke|regression|e2e|sanity)/i.test(code)
    }
  ];

  const lintInput = document.querySelector("[data-lint-input]");
  const lintResults = document.querySelector("[data-lint-results]");
  const lintRunBtn = document.querySelector("[data-lint-run]");
  const presetBtns = document.querySelectorAll("[data-lint-preset]");

  const runLinter = () => {
    if (!lintInput || !lintResults) return;
    const code = lintInput.value || "";
    const findings = RULES.map((rule) => ({
      ...rule,
      violated: rule.test(code)
    }));
    const violationCount = findings.filter((f) => f.violated).length;

    lintResults.replaceChildren();

    const banner = document.createElement("div");
    banner.className = `lint-status-banner ${violationCount === 0 ? "pass" : "fail"}`;
    banner.textContent = violationCount === 0
      ? "PASS · 0 Guardrail Violations (Ready for Code Review)"
      : `BLOCKED · ${violationCount} Guardrail Violation${violationCount > 1 ? "s" : ""} Found`;
    lintResults.appendChild(banner);

    findings.forEach((f) => {
      const row = document.createElement("div");
      row.className = `lint-rule-item ${f.violated ? "violation" : ""}`;
      const statusTag = f.violated ? "[FAIL]" : "[PASS]";
      const strong = document.createElement("strong");
      strong.textContent = `${statusTag} ${f.id}`;
      row.appendChild(strong);
      row.appendChild(document.createTextNode(` — ${f.desc}`));
      lintResults.appendChild(row);
    });
  };

  if (lintInput) lintInput.value = NAIVE_SAMPLE;
  presetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      presetBtns.forEach((b) => b.classList.toggle("active", b === btn));
      if (lintInput) {
        lintInput.value = btn.dataset.lintPreset === "guided" ? GUIDED_SAMPLE : NAIVE_SAMPLE;
      }
      runLinter();
    });
  });
  if (lintRunBtn) lintRunBtn.addEventListener("click", runLinter);
  runLinter();
})();

// =========================================================
// 3. LIVE GITHUB ACTIVITY PULSE (@TufelAli)
// =========================================================
(function initGithubPulse() {
  const feedEl = document.querySelector("[data-gh-feed]");
  const countEl = document.querySelector("[data-gh-repo-count]");
  const statusEl = document.querySelector("[data-gh-status]");
  const refreshBtn = document.querySelector("[data-gh-refresh]");
  if (!feedEl) return;

  const CACHE_KEY = "tufelali_gh_pulse_v1";
  const CACHE_TTL_MS = 5 * 60 * 1000;

  const formatRelTime = (iso) => {
    const diffSec = Math.max(1, Math.floor((Date.now() - new Date(iso).getTime()) / 1000));
    if (diffSec < 60) return `${diffSec}s ago`;
    if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
    if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
    return `${Math.floor(diffSec / 86400)}d ago`;
  };

  const describeEvent = (ev) => {
    const repo = (ev.repo && ev.repo.name) ? ev.repo.name : "TufelAli";
    if (ev.type === "PushEvent") {
      const commits = ev.payload && Array.isArray(ev.payload.commits) ? ev.payload.commits : [];
      const msg = commits.length ? commits[commits.length - 1].message.split("\n")[0] : "Pushed updates";
      return { badge: "Push", repo, summary: msg };
    }
    if (ev.type === "CreateEvent") {
      const refType = (ev.payload && ev.payload.ref_type) || "repo";
      return { badge: "Create", repo, summary: `Created ${refType}` };
    }
    if (ev.type === "PullRequestEvent") {
      const action = (ev.payload && ev.payload.action) || "updated";
      return { badge: "PR", repo, summary: `Pull request ${action}` };
    }
    if (ev.type === "ReleaseEvent") {
      return { badge: "Release", repo, summary: "Published release" };
    }
    return { badge: ev.type.replace(/Event$/, ""), repo, summary: "Repository activity" };
  };

  const renderPulse = (data, sourceLabel) => {
    if (countEl && typeof data.publicRepos === "number") {
      countEl.textContent = `${data.publicRepos} Public Repos`;
    }
    if (Array.isArray(data.events) && data.events.length > 0) {
      feedEl.replaceChildren();
      data.events.slice(0, 4).forEach((ev) => {
        const info = describeEvent(ev);
        const li = document.createElement("li");
        li.className = "gh-feed-item";

        const link = document.createElement("a");
        link.href = `https://github.com/${info.repo}`;
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        const badge = document.createElement("span");
        badge.className = "gh-event-type";
        badge.textContent = info.badge;

        const text = document.createElement("span");
        text.className = "gh-event-text";
        const strong = document.createElement("strong");
        strong.textContent = info.repo;
        text.appendChild(strong);
        text.appendChild(document.createTextNode(` — ${info.summary}`));

        const time = document.createElement("span");
        time.className = "gh-event-time";
        time.textContent = formatRelTime(ev.created_at);

        link.append(badge, text, time);
        li.appendChild(link);
        feedEl.appendChild(li);
      });
    }
    if (statusEl) statusEl.textContent = sourceLabel;
  };

  const loadPulse = async (forceRefresh) => {
    if (!forceRefresh) {
      try {
        const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || "null");
        if (cached && (Date.now() - cached.savedAt) < CACHE_TTL_MS) {
          renderPulse(cached, "Synced via GitHub API (session cache)");
          return;
        }
      } catch {
        // ignore storage restrictions
      }
    }

    if (statusEl) statusEl.textContent = "Fetching live activity from api.github.com/users/TufelAli...";
    try {
      const [userRes, eventsRes] = await Promise.all([
        fetch("https://api.github.com/users/TufelAli"),
        fetch("https://api.github.com/users/TufelAli/events/public?per_page=8")
      ]);
      if (!userRes.ok || !eventsRes.ok) throw new Error("GitHub API limit");
      const userJson = await userRes.json();
      const eventsJson = await eventsRes.json();
      const payload = {
        publicRepos: userJson.public_repos,
        events: Array.isArray(eventsJson) ? eventsJson : [],
        savedAt: Date.now()
      };
      try { sessionStorage.setItem(CACHE_KEY, JSON.stringify(payload)); } catch { /* ignore */ }
      renderPulse(payload, `Live from GitHub API · Updated ${new Date().toLocaleTimeString()}`);
    } catch {
      if (statusEl) {
        statusEl.textContent = "Showing pinned highlights (GitHub API unavailable or rate-limited offline).";
      }
    }
  };

  if (refreshBtn) refreshBtn.addEventListener("click", () => loadPulse(true));
  loadPulse(false);
})();

// =========================================================
// 4. PROJECT QUICK-VIEW MODAL & 5. COMMAND PALETTE (CTRL+K)
// =========================================================
const PROJECT_DETAILS = {
  "selenium-to-playwright-migration-kit": {
    summary: "Parity-verified legacy Selenium Java suite migrated to Playwright TypeScript with reusable migration prompts, shadow checks, and structured parity gate reporting.",
    metrics: ["5/5 Parity Pass", "79.8% Runtime Cut (14.8s → 2.98s)", "Maven BUILD SUCCESS"],
    tags: ["Playwright", "TypeScript", "Java 17", "Selenium", "Parity Gate"]
  },
  "ai-qa-skills-toolkit": {
    summary: "Cross-IDE AI QA Agent Skills (SKILL.md + Cursor rules + Copilot instructions) enforcing static review guardrails against flaky sleeps, weak assertions, and secrets.",
    metrics: ["4 Domain SKILL.md Packs", "5 Automated Guardrail Rules", "4/4 Unit Tests"],
    tags: ["SKILL.md", "Cursor", "GitHub Copilot", "Static Guardrails"]
  },
  "qa-mcp-server": {
    summary: "Zero-dependency JSON-RPC 2.0 Model Context Protocol (MCP) server exposing deterministic QA tools to AI coding assistants over stdio.",
    metrics: ["3 MCP Tools Exposed", "JSON-RPC 2.0 Stdio", "4/4 Unit Tests"],
    tags: ["MCP", "Python", "Pairwise", "Flakiness Audit"]
  },
  "ai-regression-triage-agent": {
    summary: "Automated regression failure triage correlating JUnit XML, Playwright JSON reports, and Kibana JSONL logs into weekly trend digests and Teams Adaptive Cards.",
    metrics: ["JUnit + Playwright + Kibana", "Teams Adaptive Card", "4/4 Unit Tests"],
    tags: ["Python", "Regression Triage", "Kibana", "MS Teams"]
  },
  "ai-story-to-bdd-generator": {
    summary: "Converts structured product user stories and acceptance criteria into tagged Gherkin .feature specifications and an auditable Requirement Traceability Matrix.",
    metrics: ["100% RTM Coverage (4/4)", "Deterministic Gherkin", "2/2 Unit Tests"],
    tags: ["BDD", "Gherkin", "Traceability Matrix", "Python"]
  },
  "payments-trade-api-perf-suite": {
    summary: "Financial payments and trade lifecycle contract & performance suite combining REST Assured, WireMock fault injection, Gatling SLA load simulations, and Jenkinsfile stages.",
    metrics: ["188/188 Gatling OK (100%)", "p95 Latency 6.0ms < 500ms", "5/5 API Tests"],
    tags: ["Java 17", "REST Assured", "WireMock", "Gatling", "Jenkins"]
  },
  "playwright-ui-api-starter": {
    summary: "Modular Playwright TypeScript starter combining Page Object Model fixtures, authenticated API setup helpers, trace artifacts, and GitHub Actions CI.",
    metrics: ["UI + API Hybrid Fixtures", "POM Architecture", "Trace-on-Retry"],
    tags: ["TypeScript", "Playwright", "POM", "GitHub Actions"]
  },
  "java-bdd-selenium-starter": {
    summary: "Enterprise Java 17 + Maven + Cucumber BDD + JUnit 5 + Selenium starter configured with headless browser profiles and clean step-definition layering.",
    metrics: ["Java 17 + JUnit 5", "Cucumber BDD", "Page Object Layer"],
    tags: ["Java 17", "Maven", "Cucumber", "Selenium"]
  },
  "api-contract-testing": {
    summary: "Consumer-driven and schema-validated microservice contract testing framework using Python, Pytest, WireMock stubs, and JSON Schema assertions.",
    metrics: ["JSON Schema Contracts", "WireMock Stubs", "Pytest Runner"],
    tags: ["Python", "Pytest", "WireMock", "JSON Schema"]
  },
  "fintech-owasp-api-security-suite": {
    summary: "Automated OWASP API Security Top 10 verification suite testing a SQLite banking REST API for BOLA/IDOR cross-account blocks, JWT alg=none/expiry hardening, mass assignment, 429 rate limiting, SQLi checks, and idempotency replay.",
    metrics: ["7/7 Security Checks Passed", "API1/API2/API3/API4/API8", "Mutation Self-Test"],
    tags: ["Python", "OWASP Top 10", "BOLA/IDOR", "HMAC JWT", "Idempotency"]
  },
  "karate-payments-bdd-suite": {
    summary: "Self-contained Karate DSL 1.5 and Maven BDD API test framework verifying multi-currency payment authorizations, idempotent replay safety, FX quote schemas, and webhook signature contracts against an embedded Karate Mock Server.",
    metrics: ["8/8 Scenarios Passed", "Embedded Karate Mock", "Maven BUILD SUCCESS"],
    tags: ["Karate DSL", "Java 17", "JUnit 5", "Maven", "BDD API"]
  },
  "aws-event-driven-qa-harness": {
    summary: "Event-driven S3 -> Lambda -> SQS (+ DLQ) -> DynamoDB idempotency settlement verification harness backed by an AWS CloudFormation stack and LocalStack Docker Compose setup.",
    metrics: ["5/5 Pipeline Tests Passed", "S3/Lambda/SQS-DLQ/DynamoDB", "CloudFormation + LocalStack"],
    tags: ["Python", "AWS CloudFormation", "S3", "Lambda", "SQS DLQ"]
  },
  "wedding-invitation-demo": {
    summary: "Privacy-sanitized Next.js 16 + React 19 interactive digital invitation experience with perspective toggle, canvas scratch reveal, and static export support.",
    metrics: ["Next.js 16 + React 19", "Interactive Canvas Reveal", "Static Build"],
    tags: ["Next.js", "React 19", "TypeScript", "Tailwind CSS"]
  },
  "ephemeral-test-env-runner": {
    summary: "Self-service ephemeral QA environment provisioner combining local Docker Compose (PostgreSQL + WireMock + API), AWS CloudFormation templates, and Lambda TTL cleanup.",
    metrics: ["CloudFormation + Lambda Reaper", "Docker Compose Stack", "4/4 Unit Tests"],
    tags: ["Docker", "AWS CloudFormation", "Lambda", "PostgreSQL"]
  },
  "gitlab-jenkins-parallel-qa-pipeline": {
    summary: "CI/CD optimization starter featuring Jenkins Shared Library sharding, GitLab CI parallel: 4 matrix, LPT duration balancing, and unified JUnit quality gates.",
    metrics: ["75% Sharded Speedup (104s → 27s)", "Jenkins + GitLab CI", "4/4 Unit Tests"],
    tags: ["Jenkins Groovy", "GitLab CI", "LPT Sharding", "Python"]
  },
  "aml-data-quality-tests": {
    summary: "Automated Anti-Money Laundering (AML) ETL and data-quality validation suite using Python, Pytest, and Pandas assertions for regulated banking pipelines.",
    metrics: ["Null/Duplicate/Schema Checks", "Pandas + Pytest", "Financial Compliance"],
    tags: ["Python", "Pytest", "Pandas", "AML ETL"]
  },
  "pairwise-test-data-generator": {
    summary: "Combinatorial pairwise test-case generator maximizing parameter-pair coverage while minimizing redundant financial permutation rows.",
    metrics: ["Combinatorial 2-Way Coverage", "CSV/JSON Export", "Pytest Verified"],
    tags: ["Python", "Pytest", "Pairwise Design", "Test Data"]
  },
  "regression-insights-reporter": {
    summary: "Regression execution analytics tool classifying failures into product defect vs. environment vs. test flakiness to focus triage effort.",
    metrics: ["Failure Auto-Categorization", "Markdown Summary Output", "Pytest Suite"],
    tags: ["Python", "Test Analytics", "Reporting"]
  }
};

(function initProjectModalAndCmdk() {
  const modalContainer = document.querySelector("[data-project-modal-container]");
  const modalOverlay = document.querySelector("[data-project-overlay]");
  const modalCloseBtn = document.querySelector("[data-project-modal-close]");
  const modalCategoryEl = document.querySelector("[data-project-modal-category]");
  const modalTitleEl = document.querySelector("[data-project-modal-title]");
  const modalSummaryEl = document.querySelector("[data-project-modal-summary]");
  const modalMetricsEl = document.querySelector("[data-project-modal-metrics]");
  const modalTagsEl = document.querySelector("[data-project-modal-tags]");
  const modalLinkEl = document.querySelector("[data-project-modal-link]");

  const projectItems = Array.from(document.querySelectorAll(".project-item"));

  const openProjectModal = (item) => {
    if (!modalContainer || !item) return;
    const anchor = item.querySelector("a");
    const href = anchor ? anchor.getAttribute("href") : "https://github.com/TufelAli";
    const slug = href.split("/").filter(Boolean).pop() || "";
    const title = (item.querySelector(".project-title") || {}).textContent || slug;
    const category = (item.querySelector(".project-category") || {}).textContent || "Project";
    const details = PROJECT_DETAILS[slug] || {
      summary: "Open-source QA automation repository by Tufel Ali Qureshi.",
      metrics: ["Public GitHub Repository"],
      tags: ["QA Automation"]
    };

    if (modalCategoryEl) modalCategoryEl.textContent = category;
    if (modalTitleEl) modalTitleEl.textContent = title;
    if (modalSummaryEl) modalSummaryEl.textContent = details.summary;
    if (modalLinkEl) modalLinkEl.setAttribute("href", href);

    if (modalMetricsEl) {
      modalMetricsEl.replaceChildren();
      details.metrics.forEach((m) => {
        const span = document.createElement("span");
        span.className = "project-metric-pill";
        span.textContent = m;
        modalMetricsEl.appendChild(span);
      });
    }

    if (modalTagsEl) {
      modalTagsEl.replaceChildren();
      details.tags.forEach((t) => {
        const span = document.createElement("span");
        span.className = "project-tag-pill";
        span.textContent = t;
        modalTagsEl.appendChild(span);
      });
    }

    modalContainer.classList.add("active");
    if (modalOverlay) modalOverlay.classList.add("active");
  };

  const closeProjectModal = () => {
    if (!modalContainer) return;
    modalContainer.classList.remove("active");
    if (modalOverlay) modalOverlay.classList.remove("active");
  };

  projectItems.forEach((item) => {
    const anchor = item.querySelector("a");
    if (!anchor) return;
    anchor.addEventListener("click", (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      openProjectModal(item);
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeProjectModal);
  if (modalOverlay) modalOverlay.addEventListener("click", closeProjectModal);

  // Command Palette (Ctrl+K / Cmd+K)
  const cmdkBackdrop = document.querySelector("[data-cmdk-modal]");
  const cmdkInput = document.querySelector("[data-cmdk-input]");
  const cmdkResults = document.querySelector("[data-cmdk-results]");
  const cmdkOpenBtns = document.querySelectorAll("[data-cmdk-open]");
  const cmdkCloseBtn = document.querySelector("[data-cmdk-close]");
  if (!cmdkBackdrop || !cmdkInput || !cmdkResults) return;

  const commands = [
    { kind: "Tab", title: "Go to About", sub: "Profile, impact metrics & SDET Lab", run: () => activatePage("about", true) },
    { kind: "Tab", title: "Go to Resume", sub: "Work experience, education & core skills", run: () => activatePage("resume", true) },
    { kind: "Tab", title: "Go to Portfolio", sub: "Browse & search all 18 public repos", run: () => activatePage("portfolio", true) },
    { kind: "Tab", title: "Go to Certifications", sub: "AWS SAA, AWS Cloud Practitioner, ISTQB, Scrum", run: () => activatePage("certifications", true) },
    { kind: "Tab", title: "Go to Contact", sub: "Panvel map, form & instant copy buttons", run: () => activatePage("contact", true) },
    {
      kind: "Lab",
      title: "Open Interactive SDET & AI Guardrail Lab",
      sub: "Run Playwright vs Thread.sleep simulation & code linter",
      run: () => {
        activatePage("about", true);
        const lab = document.getElementById("sdet-lab");
        if (lab) lab.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    },
    {
      kind: "Action",
      title: "Download Resume (PDF)",
      sub: "Save Tufel_Ali_Qureshi_Resume.pdf",
      run: () => {
        const resumeBtn = document.querySelector(".sidebar-resume-btn");
        if (resumeBtn) resumeBtn.click();
      }
    },
    {
      kind: "Action",
      title: "Copy Email (tufelq6.998@gmail.com)",
      sub: "Copy email address to clipboard",
      run: () => { copyTextWithFallback("tufelq6.998@gmail.com"); }
    },
    ...projectItems.map((item) => {
      const title = (item.querySelector(".project-title") || {}).textContent || "Project";
      const sub = (item.querySelector(".project-category") || {}).textContent || "";
      return {
        kind: "Repo",
        title,
        sub,
        run: () => {
          activatePage("portfolio", true);
          openProjectModal(item);
        }
      };
    })
  ];

  let filteredCommands = commands;
  let selectedIdx = 0;

  const closeCmdk = () => {
    cmdkBackdrop.hidden = true;
  };

  const renderCmdk = () => {
    const q = cmdkInput.value.trim().toLowerCase();
    filteredCommands = q
      ? commands.filter((c) => `${c.kind} ${c.title} ${c.sub}`.toLowerCase().includes(q))
      : commands;
    selectedIdx = Math.min(selectedIdx, Math.max(0, filteredCommands.length - 1));

    cmdkResults.replaceChildren();
    if (filteredCommands.length === 0) {
      const empty = document.createElement("li");
      empty.className = "cmdk-item";
      empty.textContent = `No matches for "${cmdkInput.value.trim()}"`;
      cmdkResults.appendChild(empty);
      return;
    }

    filteredCommands.forEach((cmd, idx) => {
      const li = document.createElement("li");
      li.role = "option";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `cmdk-item ${idx === selectedIdx ? "selected" : ""}`;

      const main = document.createElement("div");
      main.className = "cmdk-item-main";
      const t = document.createElement("span");
      t.className = "cmdk-item-title";
      t.textContent = cmd.title;
      const s = document.createElement("span");
      s.className = "cmdk-item-sub";
      s.textContent = cmd.sub;
      main.append(t, s);

      const kind = document.createElement("span");
      kind.className = "cmdk-item-kind";
      kind.textContent = cmd.kind;

      btn.append(main, kind);
      btn.addEventListener("click", () => {
        closeCmdk();
        cmd.run();
      });
      li.appendChild(btn);
      cmdkResults.appendChild(li);
    });
  };

  const openCmdk = () => {
    cmdkBackdrop.hidden = false;
    cmdkInput.value = "";
    selectedIdx = 0;
    renderCmdk();
    cmdkInput.focus();
  };

  cmdkOpenBtns.forEach((btn) => btn.addEventListener("click", openCmdk));
  if (cmdkCloseBtn) cmdkCloseBtn.addEventListener("click", closeCmdk);
  cmdkBackdrop.addEventListener("click", (e) => {
    if (e.target === cmdkBackdrop) closeCmdk();
  });

  cmdkInput.addEventListener("input", () => {
    selectedIdx = 0;
    renderCmdk();
  });

  cmdkInput.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (filteredCommands.length) selectedIdx = (selectedIdx + 1) % filteredCommands.length;
      renderCmdk();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (filteredCommands.length) selectedIdx = (selectedIdx - 1 + filteredCommands.length) % filteredCommands.length;
      renderCmdk();
    } else if (e.key === "Enter" && filteredCommands[selectedIdx]) {
      e.preventDefault();
      const chosen = filteredCommands[selectedIdx];
      closeCmdk();
      chosen.run();
    }
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdkBackdrop.hidden) openCmdk();
      else closeCmdk();
    } else if (e.key === "Escape") {
      if (!cmdkBackdrop.hidden) closeCmdk();
      if (modalContainer && modalContainer.classList.contains("active")) closeProjectModal();
    }
  });
})();
