
// ==========================================
// BEYOND THE WALLS - MAIN JAVASCRIPT
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

  // 1. LOADING SCREEN

  const loader = document.getElementById("loader");

  window.addEventListener("load", () => {
    setTimeout(() => {
      loader.classList.add("hide");
    }, 1800);
  });

  // Fallback if the load event already happened
  setTimeout(() => {
    loader.classList.add("hide");
  }, 3500);


  // 2. MOBILE NAVIGATION

  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");

  menuToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
  });

  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });


  // 3. SCROLL REVEAL ANIMATIONS

  const revealElements = document.querySelectorAll(".reveal");

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });


  // 4. ACTIVE NAVIGATION

  const sections = document.querySelectorAll("main section[id]");

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const currentId = entry.target.id;

        navLinks.forEach(link => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${currentId}`
          );
        });
      }
    });
  }, {
    rootMargin: "-35% 0px -55% 0px"
  });

  sections.forEach(section => {
    sectionObserver.observe(section);
  });


  // 5. MOUSE FOLLOW GLOW

  const glow = document.querySelector(".cursor-glow");

  document.addEventListener("mousemove", (event) => {
    glow.style.left = `${event.clientX}px`;
    glow.style.top = `${event.clientY}px`;
  });


  // 6. SCROLL PROGRESS BAR

  const progress = document.getElementById("pageProgress");

  function updateProgress() {
    const scrollable =
      document.documentElement.scrollHeight - window.innerHeight;

    const percentage = scrollable > 0
      ? (window.scrollY / scrollable) * 100
      : 0;

    progress.style.width = `${percentage}%`;
  }

  window.addEventListener("scroll", updateProgress);
  updateProgress();


  // 7. CHARACTER DATABASE / POPUP

  const characterData = {
    eren: {
      name: "EREN YEAGER",
      description:
        "A central figure in Attack on Titan whose pursuit of freedom drives the story. His journey explores determination, difficult choices, and the consequences of seeking freedom."
    },

    levi: {
      name: "LEVI ACKERMAN",
      description:
        "Captain of the Survey Corps and widely regarded as humanity's strongest soldier. Known for his exceptional combat abilities, discipline, and loyalty to his comrades."
    },

    mikasa: {
      name: "MIKASA ACKERMAN",
      description:
        "A highly skilled soldier of the Survey Corps. Her exceptional strength, determination, and devotion make her one of the most memorable characters in the series."
    }
  };

  const modal = document.getElementById("characterModal");
  const modalName = document.getElementById("modalName");
  const modalDescription =
    document.getElementById("modalDescription");

  const modalClose = document.getElementById("modalClose");

  document.querySelectorAll(".details-button").forEach(button => {

    button.addEventListener("click", () => {

      const character = characterData[button.dataset.character];

      if (!character) return;

      modalName.textContent = character.name;
      modalDescription.textContent = character.description;

      modal.classList.add("show");
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
      modalClose.focus();

    });

  });

  function closeModal() {
    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }

  modalClose.addEventListener("click", closeModal);

  modal.addEventListener("click", event => {
    if (event.target === modal) {
      closeModal();
    }
  });


  // 8. PROJECT FILTER SYSTEM

  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach(button => {

    button.addEventListener("click", () => {

      const selectedFilter = button.dataset.filter;

      filterButtons.forEach(btn => {
        btn.classList.remove("active");
      });

      button.classList.add("active");

      projectCards.forEach(card => {

        const category = card.dataset.category;

        const shouldShow =
          selectedFilter === "all" ||
          category === selectedFilter;

        card.classList.toggle("hidden", !shouldShow);

      });

    });

  });


  // 9. SECRET EASTER EGG
  // Type SHINZOU to activate the secret transmission.

  const secretOverlay =
    document.getElementById("secretOverlay");

  const secretClose =
    document.getElementById("secretClose");

  let secretInput = "";

  const secretCode = "SHINZOU";

  document.addEventListener("keydown", event => {

    if (
      event.target.matches("input, textarea") ||
      event.target.isContentEditable
    ) return;

    if (event.key === "Escape") {
      closeModal();
      secretOverlay.classList.remove("show");
      return;
    }

    if (event.key.length !== 1) return;

    secretInput += event.key.toUpperCase();

    secretInput = secretInput.slice(-secretCode.length);

    if (secretInput === secretCode) {

      secretOverlay.classList.add("show");
      secretClose.focus();

      secretInput = "";

    }

  });

  secretClose.addEventListener("click", () => {
    secretOverlay.classList.remove("show");
  });


  // 10. PARALLAX HERO BACKGROUND

  const heroBackground =
    document.querySelector(".hero-background");

  let ticking = false;

  window.addEventListener("scroll", () => {

    if (ticking) return;

    ticking = true;

    requestAnimationFrame(() => {

      if (window.scrollY < window.innerHeight) {
        heroBackground.style.backgroundPositionY =
          `${42 + window.scrollY * 0.025}%`;
      }

      ticking = false;

    });

  }, { passive: true });


  // 11. KEYBOARD MODAL SUPPORT

  document.addEventListener("keydown", event => {
    if (
      event.key === "Escape" &&
      modal.classList.contains("show")
    ) {
      closeModal();
    }
  });

});
