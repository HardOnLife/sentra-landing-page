(() => {
  "use strict";

  const VIEW_ORDER = ["projects", "runtimes", "databases", "db-studio", "mail", "logs"];

  const VIEWS = {
    projects: {
      key: "projects",
      shortcut: "Ctrl+1",
      title: "Projects",
      subtitle: "~/WebProjects -> *.test:8443",
      summary: "Scans ~/WebProjects automatically, provisions https://<project>.test:8443 with locally trusted SAN certificates, and syncs /etc/hosts cleanly via PolicyKit.",
      rows: [
        { title: "sentra-landing", sub: "https://sentra-landing.test:8443 -> Static / Go", badge: "TLS Trusted", tone: "emerald" },
        { title: "billing-app", sub: "https://billing-app.test:8443 -> php-8.4 + MariaDB", badge: "Active", tone: "emerald" },
        { title: "storefront-ui", sub: "https://storefront-ui.test:8443 -> Node 22 (:5173)", badge: "Proxied", tone: "cobalt" },
        { title: "cms-portal", sub: "https://cms-portal.test:8443 -> php-8.3 + SQLite", badge: "Idle", tone: "neutral" }
      ],
      renderSchematic() {
        return `
          <div class="adw-group-label">Discovered Sites in ~/WebProjects</div>
          <div class="adw-boxed-list">
            ${this.rows.map((r) => `
              <div class="adw-row">
                <div>
                  <div class="adw-row-title">${r.title}</div>
                  <div class="adw-row-sub">${r.sub}</div>
                </div>
                <div class="adw-row-meta">
                  <span class="pill pill-${r.tone}">${r.badge}</span>
                </div>
              </div>
            `).join("")}
          </div>
          <div class="adw-log-pane">Proxy listener: 127.0.0.1:8443 (TLS 1.3 SAN) &amp; 127.0.0.1:8080 &middot; Root CA: /etc/pki/ca-trust/source/anchors/sentra-root-ca.pem</div>
        `;
      }
    },
    runtimes: {
      key: "runtimes",
      shortcut: "Ctrl+2",
      title: "Runtimes",
      subtitle: "~/.local/share/sentra/runtimes/",
      summary: "Installs isolated PHP-FPM channels, Composer, and Node.js runtimes inside XDG user storage without touching Fedora RPM packages. Idle PHP-FPM workers sleep automatically.",
      rows: [
        { title: "php-8.4 (8.4.14)", sub: "~/.local/share/sentra/sockets/php-8.4.sock", badge: "1 worker", tone: "emerald" },
        { title: "php-8.3 (8.3.28)", sub: "Auto-sleep enabled after idle timeout", badge: "Sleeping (0 MB)", tone: "neutral" },
        { title: "composer (2.8.12)", sub: "~/.local/share/sentra/bin/composer", badge: "Shim Ready", tone: "cobalt" },
        { title: "node-22 (22.14.0 LTS)", sub: "Exposes node, npm, npx in fish & bash", badge: "Shim Ready", tone: "cobalt" }
      ],
      renderSchematic() {
        return `
          <div class="adw-group-label">Isolated Runtime Channels</div>
          <div class="adw-boxed-list">
            ${this.rows.map((r) => `
              <div class="adw-row">
                <div>
                  <div class="adw-row-title">${r.title}</div>
                  <div class="adw-row-sub">${r.sub}</div>
                </div>
                <div class="adw-row-meta">
                  <span class="pill pill-${r.tone}">${r.badge}</span>
                </div>
              </div>
            `).join("")}
          </div>
          <div class="adw-log-pane">PATH="$HOME/.local/share/sentra/bin:$PATH" &middot; Active shims: php, composer, node, npm, npx</div>
        `;
      }
    },
    databases: {
      key: "databases",
      shortcut: "Ctrl+3",
      title: "Databases",
      subtitle: "MariaDB :3306 · Valkey :6379 · SQLite",
      summary: "Runs user-space MariaDB and Valkey/Redis on demand with automatic idle sleep, embedded SQLite per project, and compressed .sql.zst Time-Machine snapshots.",
      rows: [
        { title: "MariaDB Server", sub: "127.0.0.1:3306 -> ~/.local/share/sentra/db-data", badge: "Running", tone: "emerald" },
        { title: "Valkey / Redis", sub: "127.0.0.1:6379 -> One-click FLUSHALL", badge: "Running", tone: "emerald" },
        { title: "Embedded SQLite", sub: "~/WebProjects/cms-portal/database/database.sqlite", badge: "Zero-daemon", tone: "cobalt" },
        { title: "Time-Machine Snapshot", sub: "billing_app_pre_migrate.sql.zst (1.8 MB)", badge: "Atomic Restore", tone: "amber" }
      ],
      renderSchematic() {
        return `
          <div class="adw-group-label">Engines &amp; .sql.zst Time-Machine</div>
          <div class="adw-boxed-list">
            ${this.rows.map((r) => `
              <div class="adw-row">
                <div>
                  <div class="adw-row-title">${r.title}</div>
                  <div class="adw-row-sub">${r.sub}</div>
                </div>
                <div class="adw-row-meta">
                  <span class="pill pill-${r.tone}">${r.badge}</span>
                </div>
              </div>
            `).join("")}
          </div>
          <div class="adw-log-pane">Snapshot store: ~/.local/share/sentra/snapshots/ &middot; Zstandard compressed SQL dumps</div>
        `;
      }
    },
    "db-studio": {
      key: "db-studio",
      shortcut: "Ctrl+4",
      title: "DB Studio",
      subtitle: "https://db.test:8443 (Offline Web SQL)",
      summary: "Single-file offline Web Database Studio served locally at https://db.test:8443 to inspect schemas, browse rows, and execute SQL queries across MariaDB and SQLite.",
      rows: [
        { title: "users", sub: "InnoDB · 1,420 rows · id, email, password, created_at", badge: "MariaDB", tone: "emerald" },
        { title: "migrations", sub: "InnoDB · 28 rows · id, migration, batch", badge: "MariaDB", tone: "neutral" },
        { title: "sessions", sub: "InnoDB · 14 rows · id, user_id, ip_address, payload", badge: "MariaDB", tone: "neutral" }
      ],
      renderSchematic() {
        return `
          <div class="adw-group-label">https://db.test:8443 &middot; Schema &amp; Query Inspector</div>
          <div class="adw-boxed-list">
            ${this.rows.map((r) => `
              <div class="adw-row">
                <div>
                  <div class="adw-row-title">${r.title}</div>
                  <div class="adw-row-sub">${r.sub}</div>
                </div>
                <div class="adw-row-meta">
                  <span class="pill pill-${r.tone}">${r.badge}</span>
                </div>
              </div>
            `).join("")}
          </div>
          <div class="adw-log-pane">SQL&gt; SELECT id, email, created_at FROM users ORDER BY id DESC LIMIT 2;<br>1 | dev@sentra.test | 2026-11-28 11:42:09<br>2 | qa@sentra.test  | 2026-11-28 11:18:44</div>
        `;
      }
    },
    mail: {
      key: "mail",
      shortcut: "Ctrl+5",
      title: "Mail",
      subtitle: "SMTP Sink 127.0.0.1:1025",
      summary: "Captures outbound application mail locally on 127.0.0.1:1025 into ~/.local/share/sentra/sentra.db with instant HTML and plain-text inspection.",
      rows: [
        { title: "Verify Email Address", sub: "To: dev@sentra.test · From: noreply@billing-app.test", badge: "HTML + Text", tone: "emerald" },
        { title: "Password Reset Notification", sub: "To: qa@sentra.test · From: security@billing-app.test", badge: "Captured", tone: "cobalt" },
        { title: "Invoice #1042 Receipt", sub: "To: accounts@example.test · 14.2 KB MIME", badge: "Captured", tone: "neutral" }
      ],
      renderSchematic() {
        return `
          <div class="adw-group-label">Captured Messages on 127.0.0.1:1025</div>
          <div class="adw-boxed-list">
            ${this.rows.map((r) => `
              <div class="adw-row">
                <div>
                  <div class="adw-row-title">${r.title}</div>
                  <div class="adw-row-sub">${r.sub}</div>
                </div>
                <div class="adw-row-meta">
                  <span class="pill pill-${r.tone}">${r.badge}</span>
                </div>
              </div>
            `).join("")}
          </div>
          <div class="adw-log-pane">MAIL_MAILER=smtp &middot; MAIL_HOST=127.0.0.1 &middot; MAIL_PORT=1025 &middot; Storage: sentra.db</div>
        `;
      }
    },
    logs: {
      key: "logs",
      shortcut: "Ctrl+6",
      title: "Logs",
      subtitle: "~/.local/share/sentra/logs/",
      summary: "Live log tailer and one-click cleaner for PHP-FPM, MariaDB, and Valkey daemons directly inside the native desktop interface.",
      rows: [
        { title: "php-fpm-8.4.log", sub: "Worker pool ready · idle timeout 300s", badge: "Tailing", tone: "emerald" },
        { title: "mariadb.log", sub: "mariadbd: ready for connections on 127.0.0.1:3306", badge: "Tailing", tone: "emerald" },
        { title: "valkey.log", sub: "Ready to accept connections tcp 127.0.0.1:6379", badge: "Tailing", tone: "cobalt" }
      ],
      renderSchematic() {
        return `
          <div class="adw-group-label">Daemon Log Streams</div>
          <div class="adw-boxed-list">
            ${this.rows.map((r) => `
              <div class="adw-row">
                <div>
                  <div class="adw-row-title">${r.title}</div>
                  <div class="adw-row-sub">${r.sub}</div>
                </div>
                <div class="adw-row-meta">
                  <span class="pill pill-${r.tone}">${r.badge}</span>
                </div>
              </div>
            `).join("")}
          </div>
          <div class="adw-log-pane">[12:04:11] proxy: TLS handshake billing-app.test:8443 (SAN valid)<br>[12:04:11] php-fpm-8.4: spawned worker pid=14822<br>[12:09:12] php-fpm-8.4: idle threshold reached, worker sleeping</div>
        `;
      }
    }
  };

  const SIM_PRESETS = {
    laravel: {
      cli: "sentra --wire-env billing-app mariadb",
      filename: "~/WebProjects/billing-app/.env",
      status: "SAN Trusted · MariaDB + Valkey",
      routes: [
        { label: "Primary HTTPS URL", value: "https://billing-app.test:8443 (HTTP :8080)" },
        { label: "Document Root", value: "~/WebProjects/billing-app/public" },
        { label: "Upstream Handler", value: "unix:~/.local/share/sentra/sockets/php-8.4.sock" },
        { label: "SAN Certificate", value: "~/.local/share/sentra/certs/billing-app.test.pem" },
        { label: "/etc/hosts Sync", value: "127.0.0.1  billing-app.test (via pkexec)" }
      ],
      diff: [
        { type: "keep", text: " APP_NAME=BillingApp" },
        { type: "keep", text: " APP_ENV=local" },
        { type: "keep", text: " APP_KEY=base64:9xK2vR8mP4qL7nW1zT6yB3cF5hJ0dG9sA2eU4iO8wQ=" },
        { type: "del", text: "-APP_URL=http://localhost" },
        { type: "add", text: "+APP_URL=https://billing-app.test:8443" },
        { type: "del", text: "-DB_CONNECTION=sqlite" },
        { type: "add", text: "+DB_CONNECTION=mysql" },
        { type: "add", text: "+DB_HOST=127.0.0.1" },
        { type: "add", text: "+DB_PORT=3306" },
        { type: "add", text: "+DB_DATABASE=billing_app" },
        { type: "add", text: "+REDIS_HOST=127.0.0.1" },
        { type: "add", text: "+REDIS_PORT=6379" },
        { type: "del", text: "-MAIL_MAILER=log" },
        { type: "add", text: "+MAIL_MAILER=smtp" },
        { type: "add", text: "+MAIL_HOST=127.0.0.1" },
        { type: "add", text: "+MAIL_PORT=1025" }
      ]
    },
    sqlite: {
      cli: "sentra --wire-env cms-portal sqlite",
      filename: "~/WebProjects/cms-portal/.env",
      status: "SAN Trusted · Zero-Daemon SQLite",
      routes: [
        { label: "Primary HTTPS URL", value: "https://cms-portal.test:8443 (HTTP :8080)" },
        { label: "Document Root", value: "~/WebProjects/cms-portal/public" },
        { label: "Upstream Handler", value: "unix:~/.local/share/sentra/sockets/php-8.3.sock" },
        { label: "Embedded Database", value: "~/WebProjects/cms-portal/database/database.sqlite" },
        { label: "/etc/hosts Sync", value: "127.0.0.1  cms-portal.test (via pkexec)" }
      ],
      diff: [
        { type: "keep", text: " APP_NAME=CmsPortal" },
        { type: "keep", text: " APP_KEY=base64:4mN7pQ1wE9rT2yU6iO3pA8sD5fG0hJ4kL7zX9cV2bN=" },
        { type: "del", text: "-APP_URL=http://localhost" },
        { type: "add", text: "+APP_URL=https://cms-portal.test:8443" },
        { type: "del", text: "-DB_CONNECTION=mysql" },
        { type: "add", text: "+DB_CONNECTION=sqlite" },
        { type: "add", text: "+DB_DATABASE=/home/user/WebProjects/cms-portal/database/database.sqlite" },
        { type: "del", text: "-MAIL_MAILER=log" },
        { type: "add", text: "+MAIL_MAILER=smtp" },
        { type: "add", text: "+MAIL_HOST=127.0.0.1" },
        { type: "add", text: "+MAIL_PORT=1025" }
      ]
    },
    node: {
      cli: "sentra --wire-env storefront-ui node",
      filename: "~/WebProjects/storefront-ui/.env.local",
      status: "SAN Trusted · Reverse Proxy",
      routes: [
        { label: "Primary HTTPS URL", value: "https://storefront-ui.test:8443 (HTTP :8080)" },
        { label: "Project Directory", value: "~/WebProjects/storefront-ui" },
        { label: "Upstream Proxy", value: "http://127.0.0.1:5173 (Node 22 LTS shim)" },
        { label: "SAN Certificate", value: "~/.local/share/sentra/certs/storefront-ui.test.pem" },
        { label: "/etc/hosts Sync", value: "127.0.0.1  storefront-ui.test (via pkexec)" }
      ],
      diff: [
        { type: "keep", text: " VITE_APP_NAME=StorefrontUI" },
        { type: "del", text: "-VITE_APP_URL=http://localhost:5173" },
        { type: "add", text: "+VITE_APP_URL=https://storefront-ui.test:8443" },
        { type: "add", text: "+VITE_API_URL=https://billing-app.test:8443/api" },
        { type: "add", text: "+SMTP_HOST=127.0.0.1" },
        { type: "add", text: "+SMTP_PORT=1025" }
      ]
    }
  };

  const XDG_NODES = {
    data: {
      title: "~/.local/share/sentra/ — Isolated XDG Data Root",
      badges: [
        { text: "Owner: $USER:$USER", tone: "emerald" },
        { text: "Privileges: Unprivileged User-Space", tone: "cobalt" }
      ],
      description: "All runtime binaries, pure-Go SQLite state, database files, Zstandard snapshots, TLS certificates, Unix sockets, and logs live strictly inside your XDG data directory alongside ~/.config/sentra/config.toml.",
      entries: [
        { path: "sentra.db", detail: "Pure-Go SQLite state, project registry & captured SMTP messages" },
        { path: "runtimes/", detail: "Side-by-side PHP-FPM channels, Composer, and Node.js builds" },
        { path: "db-data/", detail: "Isolated user-space MariaDB data directory (127.0.0.1:3306)" },
        { path: "snapshots/", detail: "Atomic .sql.zst Time-Machine database backups" },
        { path: "certs/", detail: "Local Root CA keypair and per-project *.test SAN certificates" },
        { path: "logs/ & sockets/", detail: "Daemon logs and PHP-FPM Unix domain sockets" }
      ]
    },
    bin: {
      title: "~/.local/share/sentra/bin/ — Fish & Bash CLI Shims",
      badges: [
        { text: "Command: sentra --install-shims", tone: "cobalt" },
        { text: "System RPMs: Untouched", tone: "emerald" }
      ],
      description: "Generates lightweight executable shims in ~/.local/share/sentra/bin and wires PATH cleanly for both fish and bash shells without altering /usr/bin.",
      entries: [
        { path: "~/.local/share/sentra/bin/php", detail: "Dispatches to the active PHP channel configured in config.toml" },
        { path: "~/.local/share/sentra/bin/composer", detail: "Runs isolated Composer using Sentra's active PHP binary" },
        { path: "~/.local/share/sentra/bin/node", detail: "Executes the selected Node.js channel binary" },
        { path: "~/.local/share/sentra/bin/npm & npx", detail: "Routes package scripts to the active Node.js runtime" }
      ]
    },
    pkexec: {
      title: "/etc/hosts & ca-trust — Explicit PolicyKit (pkexec) Boundary",
      badges: [
        { text: "Elevation: PolicyKit (pkexec)", tone: "amber" },
        { text: "Scope: 2 System Touchpoints Only", tone: "cobalt" }
      ],
      description: "Sentra never runs background daemons as root. Privilege elevation via Fedora's native PolicyKit dialog occurs strictly on explicit user actions for OS trust store and local DNS resolution.",
      entries: [
        { path: "/etc/pki/ca-trust/source/anchors/sentra-root-ca.pem", detail: "Installed on Trust Root CA click, followed by update-ca-trust extract" },
        { path: "/etc/hosts (fenced block)", detail: "Updates only # BEGIN SENTRA HOSTS ... # END SENTRA HOSTS for *.test" },
        { path: "Proxy, PHP-FPM, MariaDB, Valkey, SMTP", detail: "All network listeners bind to 127.0.0.1 as unprivileged $USER" }
      ]
    },
    uninstall: {
      title: "sentra --uninstall — Deterministic Teardown",
      badges: [
        { text: "~/WebProjects/: Preserved", tone: "emerald" },
        { text: "System Artifacts: Removed", tone: "cobalt" }
      ],
      description: "Running sentra --uninstall performs a complete, auditable cleanup of background workers, system trust entries, and XDG directories while leaving your source code untouched.",
      entries: [
        { path: "1. Stop Child Daemons", detail: "Terminates PHP-FPM, MariaDB, Valkey, and reverse proxy workers (0 MB RAM)" },
        { path: "2. Clean System Trust & Hosts", detail: "Removes Root CA via pkexec + update-ca-trust and strips Sentra /etc/hosts entries" },
        { path: "3. Remove XDG State", detail: "Deletes ~/.config/sentra/, ~/.local/share/sentra/, and ~/.local/bin/sentra" },
        { path: "4. Preserve ~/WebProjects/", detail: "Your repositories, .env files, and project SQLite databases are never deleted" }
      ]
    }
  };

  const detectedScreenshots = new Map();
  let activeView = "projects";
  let lightboxIndex = 0;
  let lastFocusedElement = null;

  function announce(message) {
    const el = document.getElementById("live-announcer");
    if (el) {
      el.textContent = "";
      window.setTimeout(() => {
        el.textContent = message;
      }, 20);
    }
  }

  function probeScreenshot(viewKey) {
    if (detectedScreenshots.has(viewKey)) {
      return Promise.resolve(detectedScreenshots.get(viewKey));
    }
    const extensions = ["png", "webp", "jpg"];
    return new Promise((resolve) => {
      let idx = 0;
      const tryNext = () => {
        if (idx >= extensions.length) {
          detectedScreenshots.set(viewKey, null);
          resolve(null);
          return;
        }
        const candidate = `assets/screenshots/${viewKey}.${extensions[idx]}`;
        idx += 1;
        const img = new Image();
        img.onload = () => {
          detectedScreenshots.set(viewKey, candidate);
          resolve(candidate);
        };
        img.onerror = tryNext;
        img.src = candidate;
      };
      tryNext();
    });
  }

  /* Theme Switcher */
  function initTheme() {
    const root = document.documentElement;
    const toggleBtn = document.getElementById("theme-toggle");
    const themeLabel = document.getElementById("theme-label");
    const metaTheme = document.getElementById("meta-theme-color");

    const applyTheme = (theme) => {
      const isDark = theme === "dark";
      root.setAttribute("data-theme", isDark ? "dark" : "light");
      if (toggleBtn) {
        toggleBtn.setAttribute("aria-pressed", String(isDark));
        toggleBtn.setAttribute("aria-label", isDark ? "Switch to Adwaita Light theme" : "Switch to Fedora Dark theme");
      }
      if (themeLabel) {
        themeLabel.textContent = isDark ? "Light" : "Dark";
      }
      if (metaTheme) {
        metaTheme.setAttribute("content", isDark ? "#1c1c21" : "#f6f5f4");
      }
    };

    let saved = null;
    try {
      saved = localStorage.getItem("sentra-theme");
    } catch (_) {
      saved = null;
    }

    if (saved === "dark" || saved === "light") {
      applyTheme(saved);
    } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      applyTheme("dark");
    } else {
      applyTheme("light");
    }

    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(next);
        try {
          localStorage.setItem("sentra-theme", next);
        } catch (_) {
          // Ignore storage restrictions
        }
        announce(`Switched to ${next === "dark" ? "Fedora Dark" : "Adwaita Light"} theme.`);
      });
    }
  }

  /* Mobile Nav */
  function initMobileNav() {
    const navToggle = document.getElementById("nav-toggle");
    const nav = document.getElementById("primary-nav");
    if (!navToggle || !nav) return;

    navToggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* Copy Buttons */
  function initCopyButtons() {
    document.querySelectorAll("[data-copy-target]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const targetId = btn.getAttribute("data-copy-target");
        const target = targetId ? document.getElementById(targetId) : null;
        if (!target) return;

        const text = target.textContent.trim();
        const label = btn.querySelector("span");
        const original = label ? label.textContent : "Copy";

        try {
          await navigator.clipboard.writeText(text);
        } catch (_) {
          const area = document.createElement("textarea");
          area.value = text;
          area.style.position = "fixed";
          area.style.opacity = "0";
          document.body.appendChild(area);
          area.select();
          document.execCommand("copy");
          document.body.removeChild(area);
        }

        btn.classList.add("is-copied");
        if (label) label.textContent = "Copied";
        announce("Command copied to clipboard.");

        window.setTimeout(() => {
          btn.classList.remove("is-copied");
          if (label) label.textContent = original;
        }, 1800);
      });
    });
  }

  /* Hero Interactive Libadwaita Window */
  async function renderWindowView(viewKey, shouldFocusTab = false) {
    const view = VIEWS[viewKey];
    if (!view) return;
    activeView = viewKey;

    const tabs = document.querySelectorAll(".adw-nav-item");
    tabs.forEach((tab) => {
      const isMatch = tab.getAttribute("data-view") === viewKey;
      tab.classList.toggle("is-active", isMatch);
      tab.setAttribute("aria-selected", String(isMatch));
      tab.setAttribute("tabindex", isMatch ? "0" : "-1");
      if (isMatch && shouldFocusTab) {
        tab.focus();
      }
    });

    const titleEl = document.getElementById("adw-view-title");
    const subEl = document.getElementById("adw-view-subtitle");
    const badgeEl = document.getElementById("adw-source-badge");
    const viewport = document.getElementById("panel-window-view");

    if (titleEl) titleEl.textContent = view.title;
    if (subEl) subEl.textContent = view.subtitle;
    if (viewport) viewport.setAttribute("aria-labelledby", `tab-${viewKey}`);

    const assetSrc = await probeScreenshot(viewKey);
    if (!viewport || activeView !== viewKey) return;

    if (assetSrc) {
      if (badgeEl) badgeEl.textContent = "Actual Screenshot";
      viewport.innerHTML = `<img class="adw-screenshot-img" src="${assetSrc}" alt="Sentra ${view.title} desktop view" width="1280" height="800">`;
    } else {
      if (badgeEl) badgeEl.textContent = "Interactive Schematic";
      viewport.innerHTML = view.renderSchematic();
    }
  }

  function initWindowPreview() {
    const tabs = document.querySelectorAll(".adw-nav-item");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const viewKey = tab.getAttribute("data-view");
        if (viewKey) renderWindowView(viewKey, false);
      });

      tab.addEventListener("keydown", (event) => {
        const currentIdx = VIEW_ORDER.indexOf(activeView);
        if (event.key === "ArrowDown" || event.key === "ArrowRight") {
          event.preventDefault();
          const next = VIEW_ORDER[(currentIdx + 1) % VIEW_ORDER.length];
          renderWindowView(next, true);
        } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
          event.preventDefault();
          const prev = VIEW_ORDER[(currentIdx - 1 + VIEW_ORDER.length) % VIEW_ORDER.length];
          renderWindowView(prev, true);
        }
      });
    });

    const refreshBtn = document.getElementById("adw-refresh-btn");
    const viewport = document.getElementById("panel-window-view");
    if (refreshBtn && viewport) {
      refreshBtn.addEventListener("click", () => {
        viewport.classList.add("is-refreshing");
        window.setTimeout(() => {
          viewport.classList.remove("is-refreshing");
          announce(`Refreshed ${VIEWS[activeView].title} view.`);
        }, 160);
      });
    }

    document.addEventListener("keydown", (event) => {
      const lightbox = document.getElementById("lightbox");
      if (lightbox && !lightbox.hidden) return;

      const tag = event.target && event.target.tagName ? event.target.tagName.toLowerCase() : "";
      if (tag === "input" || tag === "textarea" || tag === "select" || (event.target && event.target.isContentEditable)) {
        return;
      }

      if (!event.altKey && !event.metaKey && ["1", "2", "3", "4", "5", "6"].includes(event.key)) {
        const index = Number(event.key) - 1;
        const targetView = VIEW_ORDER[index];
        if (targetView) {
          if (event.ctrlKey) event.preventDefault();
          renderWindowView(targetView, false);
          announce(`Switched window preview to ${VIEWS[targetView].title}.`);
        }
      }
    });

    renderWindowView("projects", false);
  }

  /* Section 3: sentra --wire-env & Routing Simulator */
  function renderSimPreset(presetKey, shouldFocus = false) {
    const preset = SIM_PRESETS[presetKey];
    if (!preset) return;

    document.querySelectorAll(".sim-tab").forEach((tab) => {
      const active = tab.getAttribute("data-preset") === presetKey;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
      tab.setAttribute("tabindex", active ? "0" : "-1");
      if (active && shouldFocus) tab.focus();
    });

    const panel = document.getElementById("sim-panel");
    const cliEl = document.getElementById("sim-cli-cmd");
    const fileEl = document.getElementById("sim-diff-filename");
    const statusEl = document.getElementById("sim-tls-status");
    const kvEl = document.getElementById("sim-route-kv");
    const diffEl = document.getElementById("sim-diff-output");

    if (panel) panel.setAttribute("aria-labelledby", `sim-tab-${presetKey}`);
    if (cliEl) cliEl.textContent = preset.cli;
    if (fileEl) fileEl.textContent = preset.filename;
    if (statusEl) statusEl.textContent = preset.status;

    if (kvEl) {
      kvEl.innerHTML = preset.routes.map((item) => `
        <div class="kv-row">
          <dt>${item.label}</dt>
          <dd>${item.value}</dd>
        </div>
      `).join("");
    }

    if (diffEl) {
      diffEl.innerHTML = preset.diff.map((line) => {
        const cls = line.type === "add" ? "diff-add" : line.type === "del" ? "diff-del" : "diff-keep";
        return `<span class="diff-line ${cls}">${line.text}</span>`;
      }).join("");
    }
  }

  function initSimulator() {
    const keys = Object.keys(SIM_PRESETS);
    document.querySelectorAll(".sim-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        const key = tab.getAttribute("data-preset");
        if (key) renderSimPreset(key, false);
      });

      tab.addEventListener("keydown", (event) => {
        const current = tab.getAttribute("data-preset");
        const idx = keys.indexOf(current);
        if (event.key === "ArrowRight") {
          event.preventDefault();
          renderSimPreset(keys[(idx + 1) % keys.length], true);
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          renderSimPreset(keys[(idx - 1 + keys.length) % keys.length], true);
        }
      });
    });

    renderSimPreset("laravel", false);
  }

  /* Section 4: XDG & PolicyKit Inspector */
  function renderXdgNode(nodeKey, shouldFocus = false) {
    const node = XDG_NODES[nodeKey];
    if (!node) return;

    document.querySelectorAll(".xdg-node").forEach((btn) => {
      const active = btn.getAttribute("data-xdg") === nodeKey;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
      btn.setAttribute("tabindex", active ? "0" : "-1");
      if (active && shouldFocus) btn.focus();
    });

    const panel = document.getElementById("xdg-detail-panel");
    if (!panel) return;
    panel.setAttribute("aria-labelledby", `xdg-tab-${nodeKey}`);

    panel.innerHTML = `
      <div class="card-header">
        <span class="card-title">${node.title}</span>
      </div>
      <div class="xdg-meta-bar">
        ${node.badges.map((b) => `<span class="pill pill-${b.tone}">${b.text}</span>`).join("")}
      </div>
      <p class="gallery-desc">${node.description}</p>
      <div class="xdg-entries">
        ${node.entries.map((e) => `
          <div class="xdg-entry">
            <code>${e.path}</code>
            <span>${e.detail}</span>
          </div>
        `).join("")}
      </div>
    `;
  }

  function initXdgInspector() {
    const keys = Object.keys(XDG_NODES);
    document.querySelectorAll(".xdg-node").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-xdg");
        if (key) renderXdgNode(key, false);
      });

      btn.addEventListener("keydown", (event) => {
        const current = btn.getAttribute("data-xdg");
        const idx = keys.indexOf(current);
        if (event.key === "ArrowDown" || event.key === "ArrowRight") {
          event.preventDefault();
          renderXdgNode(keys[(idx + 1) % keys.length], true);
        } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
          event.preventDefault();
          renderXdgNode(keys[(idx - 1 + keys.length) % keys.length], true);
        }
      });
    });

    renderXdgNode("data", false);
  }

  /* Section 6: Screenshot Gallery & Lightbox */
  async function initGalleryAndLightbox() {
    const gallery = document.getElementById("screenshot-gallery");
    if (!gallery) return;

    const results = await Promise.all(
      VIEW_ORDER.map(async (key) => ({
        key,
        view: VIEWS[key],
        assetSrc: await probeScreenshot(key)
      }))
    );

    gallery.innerHTML = results.map(({ key, view, assetSrc }, idx) => {
      const mediaHtml = assetSrc
        ? `<div class="gallery-media has-image"><img src="${assetSrc}" alt="Sentra ${view.title} view screenshot" width="1280" height="800" loading="lazy"></div>`
        : `<div class="gallery-media">
            <div class="gallery-fallback-top">
              <span class="gallery-fallback-path">assets/screenshots/${key}.png</span>
              <kbd>${view.shortcut}</kbd>
            </div>
            <div class="gallery-fallback-rows">
              ${view.rows.slice(0, 3).map((r) => `
                <div class="gallery-fallback-row">
                  <span>${r.title}</span>
                  <span>${r.badge}</span>
                </div>
              `).join("")}
            </div>
          </div>`;

      return `
        <button type="button" class="gallery-card" data-gallery-idx="${idx}" aria-label="Inspect ${view.title} view">
          ${mediaHtml}
          <div class="gallery-body">
            <div class="gallery-title-row">
              <span class="gallery-title">${view.title}</span>
              <span class="badge-mono">${view.shortcut}</span>
            </div>
            <p class="gallery-desc">${view.summary}</p>
          </div>
        </button>
      `;
    }).join("");

    const lightbox = document.getElementById("lightbox");
    const backdrop = document.getElementById("lightbox-backdrop");
    const closeBtn = document.getElementById("lightbox-close");
    const prevBtn = document.getElementById("lightbox-prev");
    const nextBtn = document.getElementById("lightbox-next");
    const titleEl = document.getElementById("lightbox-title");
    const subEl = document.getElementById("lightbox-sub");
    const counterEl = document.getElementById("lightbox-counter");
    const bodyEl = document.getElementById("lightbox-body");
    const captionEl = document.getElementById("lightbox-caption");

    const renderLightbox = (index) => {
      lightboxIndex = (index + results.length) % results.length;
      const item = results[lightboxIndex];
      if (!item) return;

      if (titleEl) titleEl.textContent = `${item.view.title} (${item.view.shortcut})`;
      if (subEl) subEl.textContent = item.assetSrc || `Expected asset: assets/screenshots/${item.key}.{png,webp}`;
      if (counterEl) counterEl.textContent = `${lightboxIndex + 1} / ${results.length}`;
      if (captionEl) captionEl.textContent = item.view.summary;

      if (bodyEl) {
        bodyEl.innerHTML = item.assetSrc
          ? `<img src="${item.assetSrc}" alt="Sentra ${item.view.title} screenshot" width="1280" height="800">`
          : `<div class="adw-viewport">${item.view.renderSchematic()}</div>`;
      }
    };

    const openLightbox = (index) => {
      if (!lightbox) return;
      lastFocusedElement = document.activeElement;
      renderLightbox(index);
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
      if (closeBtn) closeBtn.focus();
    };

    const closeLightbox = () => {
      if (!lightbox || lightbox.hidden) return;
      lightbox.hidden = true;
      document.body.style.overflow = "";
      if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
        lastFocusedElement.focus();
      }
    };

    gallery.querySelectorAll("[data-gallery-idx]").forEach((card) => {
      card.addEventListener("click", () => {
        const idx = Number(card.getAttribute("data-gallery-idx"));
        openLightbox(idx);
      });
    });

    if (backdrop) backdrop.addEventListener("click", closeLightbox);
    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    if (prevBtn) prevBtn.addEventListener("click", () => renderLightbox(lightboxIndex - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => renderLightbox(lightboxIndex + 1));

    document.addEventListener("keydown", (event) => {
      if (!lightbox || lightbox.hidden) return;
      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        renderLightbox(lightboxIndex - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        renderLightbox(lightboxIndex + 1);
      }
    });
  }

  /* Section 7: Install Tabs */
  function initInstallTabs() {
    const tabs = Array.from(document.querySelectorAll(".install-tab"));
    const panels = {
      copr: document.getElementById("inst-panel-copr"),
      source: document.getElementById("inst-panel-source"),
      cli: document.getElementById("inst-panel-cli")
    };
    const keys = Object.keys(panels);

    const activate = (key, shouldFocus = false) => {
      tabs.forEach((tab) => {
        const active = tab.getAttribute("data-install") === key;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", String(active));
        tab.setAttribute("tabindex", active ? "0" : "-1");
        if (active && shouldFocus) tab.focus();
      });
      keys.forEach((k) => {
        if (panels[k]) panels[k].hidden = k !== key;
      });
    };

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const key = tab.getAttribute("data-install");
        if (key) activate(key, false);
      });

      tab.addEventListener("keydown", (event) => {
        const current = tab.getAttribute("data-install");
        const idx = keys.indexOf(current);
        if (event.key === "ArrowRight") {
          event.preventDefault();
          activate(keys[(idx + 1) % keys.length], true);
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          activate(keys[(idx - 1 + keys.length) % keys.length], true);
        }
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initMobileNav();
    initCopyButtons();
    initWindowPreview();
    initSimulator();
    initXdgInspector();
    initGalleryAndLightbox();
    initInstallTabs();
  });
})();
