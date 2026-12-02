
"use strict";

/* =========================================
   VYRON AI - ROUTER
   VERSION 2.3.0
========================================= */

(function (window, document) {

  const routes = {

    /* =====================================
       DASHBOARD
    ===================================== */

    dashboard: {
      title: "Overview",
      render: () => window.VYRON_APP.renderDashboard()
    },

    /* =====================================
       VIDEO CREATION WORKSPACE
    ===================================== */

    create: {
      title: "Create Video",
      render: () => window.VYRON_APP.renderCreateWorkspace()
    },

    /* =====================================
       MY LIBRARY
    ===================================== */

    library: {
      title: "My Library",
      render: () => window.VYRON_APP.renderLibrary()
    },

    /* =====================================
       AI MODELS
    ===================================== */

    models: {
      title: "AI Models",
      render: () => window.VYRON_APP.renderModels()
    },

    /* =====================================
       EXPLORE
    ===================================== */

    explore: {
      title: "Explore",
      render: () => window.VYRON_APP.renderExplore()
    },

    /* =====================================
       SETTINGS
    ===================================== */

    settings: {
      title: "Settings",
      render: () => window.VYRON_APP.renderPlaceholder(
        "Settings",
        "Manage your account and application preferences.",
        "⚙"
      )
    },

    /* =====================================
       PREMIUM PLANS
    ===================================== */

    pricing: {
      title: "Premium Plans",
      render: () => window.VYRON_APP.renderPlaceholder(
        "Premium Plans",
        "Subscription plans and premium features will be introduced later.",
        "✦"
      )
    }

  };

  const Router = {

    routes,

    initialized: false,

    /* =====================================
       NAVIGATE
    ===================================== */

    navigate(route) {

      if (!routes[route]) {
        route = "dashboard";
      }

      const destination = "#" + route;

      if (window.location.hash !== destination) {
        window.location.hash = route;
        return;
      }

      this.handleRoute();

    },

    /* =====================================
       HANDLE CURRENT ROUTE
    ===================================== */

    handleRoute() {

      const app = window.VYRON_APP;
      const core = window.VYRON;

      if (!app || !core) {
        console.error("VYRON AI: Application is not initialized.");
        return;
      }

      let route = window.location.hash.slice(1);

      if (!routes[route]) {
        route = "dashboard";
      }

      const page = routes[route];

      core.currentRoute = route;

      /* UPDATE PAGE TITLE */

      if (typeof core.setTitle === "function") {
        core.setTitle(page.title);
      }

      /* UPDATE ACTIVE NAVIGATION */

      document.querySelectorAll("[data-route]").forEach(link => {

        const active = link.dataset.route === route;

        link.classList.toggle("active", active);

        if (active) {
          link.setAttribute("aria-current", "page");
        } else {
          link.removeAttribute("aria-current");
        }

      });

      /* RENDER SELECTED PAGE */

      try {

        page.render();

      } catch (error) {

        console.error(
          "VYRON AI: Failed to render the " + route + " page.",
          error
        );

        if (core.elements && core.elements.app) {

          core.elements.app.innerHTML = `
            <section class="placeholder-page">
              <div class="placeholder-icon">!</div>
              <div class="eyebrow">VYRON AI WORKSPACE</div>
              <h1>Page temporarily unavailable</h1>
              <p>
                This page could not load correctly.
                Please check the application code and try again.
              </p>
              <button
                type="button"
                class="secondary-button"
                onclick="window.VYRON_ROUTER.navigate('dashboard')"
              >
                ← Return to Dashboard
              </button>
            </section>
          `;

        }

      }

      /* CLOSE MOBILE NAVIGATION */

      if (typeof core.closeMobileMenu === "function") {
        core.closeMobileMenu();
      }

    },

    /* =====================================
       HANDLE INTERNAL NAVIGATION
    ===================================== */

    handleInternalNavigation(event) {

      const target = event.target;

      if (!(target instanceof Element)) return;

      const link = target.closest('a[href^="#"]');

      if (!link) return;

      const href = link.getAttribute("href");

      if (!href || href === "#") return;

      const route = href.slice(1);

      if (!routes[route]) return;

      event.preventDefault();

      this.navigate(route);

    },

    /* =====================================
       INITIALIZE ROUTER
    ===================================== */

    init() {

      if (this.initialized) return;

      this.initialized = true;

      /* BROWSER BACK AND FORWARD */

      window.addEventListener("hashchange", () => {
        this.handleRoute();
      });

      /* INTERNAL NAVIGATION */

      document.addEventListener("click", event => {
        this.handleInternalNavigation(event);
      });

      /* LOAD INITIAL PAGE */

      this.handleRoute();

      console.info(
        "VYRON AI Router initialized successfully.",
        "Version: 2.3.0"
      );

    }

  };

  window.VYRON_ROUTER = Router;

})(window, document);
