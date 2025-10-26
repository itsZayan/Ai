document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelectorAll(".nav-links a");

  if (navToggle && header) {
    navToggle.addEventListener("click", () => {
      const isOpen = header.classList.toggle("nav-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (header && header.classList.contains("nav-open")) {
        header.classList.remove("nav-open");
        if (navToggle) {
          navToggle.setAttribute("aria-expanded", "false");
        }
      }
    });
  });

  const activePage = document.body.dataset.page;
  if (activePage) {
    const activeNavLink = document.querySelector(
      `[data-nav-link="${activePage}"]`
    );
    if (activeNavLink) {
      activeNavLink.setAttribute("aria-current", "page");
    }
    const activeFooterLink = document.querySelector(
      `[data-footer-link="${activePage}"]`
    );
    if (activeFooterLink) {
      activeFooterLink.setAttribute("aria-current", "page");
    }
  }

  const yearElement = document.getElementById("year");
  if (yearElement) {
    yearElement.textContent = String(new Date().getFullYear());
  }

  const revealElements = document.querySelectorAll(".reveal");
  if (revealElements.length) {
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        {
          rootMargin: "0px 0px -10% 0px",
          threshold: 0.2,
        }
      );

      revealElements.forEach((element) => observer.observe(element));
    } else {
      revealElements.forEach((element) =>
        element.classList.add("is-visible")
      );
    }
  }

  const filterButtons = document.querySelectorAll("[data-filter]");
  const caseStudies = document.querySelectorAll("[data-category]");

  if (filterButtons.length && caseStudies.length) {
    const setActiveFilter = (value) => {
      filterButtons.forEach((button) => {
        const isActive = button.dataset.filter === value;
        button.setAttribute("aria-pressed", String(isActive));
      });
    };

    const filterItems = (value) => {
      caseStudies.forEach((card) => {
        const categories = (card.dataset.category || "")
          .split(",")
          .map((item) => item.trim().toLowerCase())
          .filter(Boolean);
        const match =
          value === "all" || categories.includes(value.toLowerCase());
        card.style.display = match ? "flex" : "none";
      });
    };

    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const filterValue = button.dataset.filter || "all";
        setActiveFilter(filterValue);
        filterItems(filterValue);
      });
    });

    setActiveFilter("all");
    filterItems("all");
  }
});
