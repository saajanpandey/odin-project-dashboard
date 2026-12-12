/* ==========================================================================
   Odinboard — small enhancements
   Theme switching · live project search · stars · notifications · sidebar
   ========================================================================== */

(() => {
  "use strict";

  const root = document.documentElement;
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)");
  const mobileQuery = window.matchMedia("(max-width: 900px)");

  const getSavedTheme = () => {
    try {
      return localStorage.getItem("odinboard-theme");
    } catch (error) {
      return null;
    }
  };

  const saveTheme = (theme) => {
    try {
      localStorage.setItem("odinboard-theme", theme);
    } catch (error) {
      /* Storage is unavailable — the theme still works for this visit. */
    }
  };

  /* ---------------------------------------------------------------- Theme -- */
  const themeToggle = document.getElementById("theme-toggle");
  let themeColor = document.querySelector('meta[name="theme-color"]');

  if (!themeColor) {
    themeColor = document.createElement("meta");
    themeColor.name = "theme-color";
    document.head.appendChild(themeColor);
  }

  const syncThemeUI = () => {
    const isDark = root.dataset.theme === "dark";
    themeToggle.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
    themeToggle.title = isDark ? "Switch to light theme" : "Switch to dark theme";
    themeColor.content = isDark ? "#07111d" : "#ffffff";
  };

  themeToggle.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    saveTheme(root.dataset.theme);
    syncThemeUI();
  });

  // Follow the OS only when the visitor has not chosen a theme manually.
  prefersDark.addEventListener("change", (event) => {
    if (getSavedTheme()) return;
    root.dataset.theme = event.matches ? "dark" : "light";
    syncThemeUI();
  });

  syncThemeUI();

  /* ----------------------------------------------------------- Greeting -- */
  const todayLabel = document.getElementById("today");
  const greetingText = document.getElementById("greeting-text");
  const now = new Date();
  const hour = now.getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  if (todayLabel) {
    todayLabel.textContent = now.toLocaleDateString(undefined, {
      weekday: "long",
      month: "long",
      day: "numeric",
    });
  }

  if (greetingText) greetingText.textContent = greeting;

  /* ------------------------------------------------------------- Search -- */
  const searchInput = document.getElementById("project-search");
  const searchForm = document.getElementById("search-form");
  const searchHint = document.getElementById("search-hint");
  const projectCards = [...document.querySelectorAll(".project-card")];
  const projectCount = document.getElementById("project-count");
  const emptyState = document.getElementById("project-empty");
  const clearSearch = document.getElementById("clear-search");
  const searchStatus = document.getElementById("search-status");
  const isApple = /Mac|iPhone|iPad|iPod/i.test(navigator.userAgent);

  if (searchHint && !isApple) searchHint.textContent = "Ctrl K";

  const filterProjects = () => {
    const query = searchInput.value.trim().toLowerCase();
    let matches = 0;

    projectCards.forEach((card) => {
      const haystack = `${card.dataset.search || ""} ${card.textContent}`.toLowerCase();
      const visible = !query || haystack.includes(query);
      card.hidden = !visible;
      if (visible) matches += 1;
    });

    projectCount.textContent = String(matches);
    emptyState.hidden = matches !== 0;
    searchStatus.textContent = query
      ? `${matches} ${matches === 1 ? "project" : "projects"} match “${searchInput.value.trim()}”.`
      : `${projectCards.length} projects.`;
  };

  searchInput.addEventListener("input", filterProjects);

  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    filterProjects();
  });

  clearSearch.addEventListener("click", () => {
    searchInput.value = "";
    filterProjects();
    searchInput.focus();
  });

  document.addEventListener("keydown", (event) => {
    const isShortcut = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";

    if (isShortcut) {
      event.preventDefault();
      searchInput.focus();
      searchInput.select();
    }
  });

  /* -------------------------------------------------------------- Stars -- */
  document.querySelectorAll(".star-button").forEach((button) => {
    button.addEventListener("click", () => {
      const isStarred = button.getAttribute("aria-pressed") === "true";
      const projectName = button.dataset.project;

      button.setAttribute("aria-pressed", String(!isStarred));
      button.setAttribute("aria-label", `${isStarred ? "Star" : "Unstar"} ${projectName}`);
    });
  });

  /* ------------------------------------------------------ Notifications -- */
  const notificationsToggle = document.getElementById("notifications-toggle");
  const notificationsPanel = document.getElementById("notifications-panel");
  const notificationDot = document.getElementById("notification-dot");
  const unreadPill = document.getElementById("unread-pill");
  const markRead = document.getElementById("mark-read");

  const closeNotifications = (returnFocus = false) => {
    if (notificationsPanel.hidden) return;
    notificationsPanel.hidden = true;
    notificationsToggle.setAttribute("aria-expanded", "false");
    if (returnFocus) notificationsToggle.focus();
  };

  notificationsToggle.addEventListener("click", () => {
    const willOpen = notificationsPanel.hidden;
    notificationsPanel.hidden = !willOpen;
    notificationsToggle.setAttribute("aria-expanded", String(willOpen));
  });

  document.addEventListener("click", (event) => {
    if (notificationsPanel.hidden) return;
    if (!event.target.closest(".notifications")) closeNotifications();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !notificationsPanel.hidden) closeNotifications(true);
  });

  markRead.addEventListener("click", () => {
    document.querySelectorAll(".notification.is-unread").forEach((item) => {
      item.classList.remove("is-unread");
    });

    notificationDot.hidden = true;
    notificationsToggle.setAttribute("aria-label", "Notifications");
    unreadPill.textContent = "All read";
    unreadPill.classList.remove("pill--accent");
    markRead.textContent = "You’re all caught up";
    markRead.disabled = true;
  });

  /* ------------------------------------------------------------ Sidebar -- */
  const menuButton = document.getElementById("menu-button");
  const sidebar = document.getElementById("sidebar");
  const sidebarClose = document.getElementById("sidebar-close");
  const sidebarScrim = document.getElementById("sidebar-scrim");

  const openSidebar = () => {
    sidebar.classList.add("is-open");
    sidebarScrim.classList.add("is-visible");
    document.body.classList.add("sidebar-open");
    menuButton.setAttribute("aria-expanded", "true");
    sidebarClose.focus();
  };

  const closeSidebar = (returnFocus = true) => {
    if (!sidebar.classList.contains("is-open")) return;
    sidebar.classList.remove("is-open");
    sidebarScrim.classList.remove("is-visible");
    document.body.classList.remove("sidebar-open");
    menuButton.setAttribute("aria-expanded", "false");
    if (returnFocus) menuButton.focus();
  };

  menuButton.addEventListener("click", () => {
    if (sidebar.classList.contains("is-open")) {
      closeSidebar();
    } else {
      openSidebar();
    }
  });

  sidebarClose.addEventListener("click", () => closeSidebar());
  sidebarScrim.addEventListener("click", () => closeSidebar());

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && sidebar.classList.contains("is-open")) {
      closeSidebar();
    }
  });

  // Clean up the off-canvas state when returning to a wide viewport.
  mobileQuery.addEventListener("change", (event) => {
    if (event.matches) return;
    sidebar.classList.remove("is-open");
    sidebarScrim.classList.remove("is-visible");
    document.body.classList.remove("sidebar-open");
    menuButton.setAttribute("aria-expanded", "false");
  });

  /* --------------------------------------------------------- Navigation -- */
  const navLinks = [...document.querySelectorAll(".nav-link")];

  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      if (link.getAttribute("href") === "#") event.preventDefault();

      navLinks.forEach((item) => {
        item.classList.remove("is-active");
        item.removeAttribute("aria-current");
      });

      link.classList.add("is-active");
      link.setAttribute("aria-current", "page");

      if (mobileQuery.matches) closeSidebar(false);
    });
  });
})();
