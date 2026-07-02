const brandImage = document.querySelector(".brand img");

if (brandImage) {
  brandImage.addEventListener("error", () => {
    brandImage.closest(".brand")?.classList.add("logo-missing");
  });
}

const heroGallery = document.querySelector(".hero-gallery");

if (heroGallery) {
  heroGallery.addEventListener("mouseover", (event) => {
    const piece = event.target.closest(".hero-piece");

    if (!piece || piece.classList.contains("is-revealed")) return;

    piece.classList.add("is-revealed");
  });

  heroGallery.addEventListener(
    "touchstart",
    (event) => {
      const piece = event.target.closest(".hero-piece");

      if (!piece || piece.classList.contains("is-revealed")) return;

      piece.classList.add("is-revealed");
    },
    { passive: true }
  );
}

/* PROYECTOS — flip 3D real */
const projectCards = document.querySelectorAll(".project-card");

const setProjectFlipped = (selectedCard) => {
  projectCards.forEach((card) => {
    const isSelected = card === selectedCard;
    const openButton = card.querySelector(".project-card__button");
    const backFace = card.querySelector(".project-card__face--back");

    card.classList.toggle("is-flipped", isSelected);
    openButton?.setAttribute("aria-expanded", isSelected ? "true" : "false");
    backFace?.setAttribute("aria-hidden", isSelected ? "false" : "true");
  });
};

projectCards.forEach((card) => {
  const openButton = card.querySelector(".project-card__button");
  const closeButton = card.querySelector(".project-card__back-button");

  openButton?.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();

    const isAlreadyOpen = card.classList.contains("is-flipped");

    if (isAlreadyOpen) {
      setProjectFlipped(null);
      return;
    }

    setProjectFlipped(card);
  });

  closeButton?.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    setProjectFlipped(null);
  });
});

document.addEventListener("click", (event) => {
  const openCard = document.querySelector(".project-card.is-flipped");

  if (!openCard) return;

  const clickedInsideProjectCard = event.target.closest(".project-card");

  if (clickedInsideProjectCard) return;

  setProjectFlipped(null);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setProjectFlipped(null);
  }
});

/* HISTORIA — stack anterior, si existe */
const historyCards = [...document.querySelectorAll(".history-card")];

const updateHistoryStack = (activeIndex) => {
  historyCards.forEach((card, index) => {
    card.classList.toggle("is-open", index === activeIndex);
    card.classList.toggle("is-before", index < activeIndex);
    card.classList.toggle("is-after", index > activeIndex);

    if (index > activeIndex) {
      card.style.setProperty("--after-index", index - activeIndex);
    } else {
      card.style.removeProperty("--after-index");
    }
  });
};

historyCards.forEach((card, index) => {
  card.addEventListener("click", (event) => {
    if (event.target.closest(".history-card__button")) return;
    updateHistoryStack(index);
  });
});

if (historyCards.length) {
  const initialIndex = historyCards.findIndex((card) => card.classList.contains("is-open"));
  updateHistoryStack(initialIndex >= 0 ? initialIndex : 0);
}

/* HISTORIA — acordeón timeline */
const timelinePanels = document.querySelectorAll(".timeline-panel");

const updateTimelinePanels = (activeIndex) => {
  timelinePanels.forEach((panel, index) => {
    const button = panel.querySelector(".timeline-panel__button");

    panel.classList.toggle("is-active", index === activeIndex);
    panel.classList.toggle("is-before", index < activeIndex);
    panel.classList.toggle("is-after", index > activeIndex);

    button?.setAttribute("aria-expanded", index === activeIndex ? "true" : "false");
  });
};

timelinePanels.forEach((panel, index) => {
  const button = panel.querySelector(".timeline-panel__button");

  button?.addEventListener("click", () => {
    updateTimelinePanels(index);
  });
});

if (timelinePanels.length) {
  const initialIndex = [...timelinePanels].findIndex((panel) =>
    panel.classList.contains("is-active")
  );

  updateTimelinePanels(initialIndex >= 0 ? initialIndex : 0);
}

/* CONTACTO */
const contactMethods = document.querySelectorAll(".contact-method");
const contactOptions = document.querySelectorAll(".contact-option");
const contactForm = document.querySelector(".contact-form");
const contactMessage = document.querySelector(".contact-form__message");

contactMethods.forEach((method) => {
  method.addEventListener("click", () => {
    contactMethods.forEach((item) => item.classList.remove("is-selected"));
    method.classList.add("is-selected");
  });
});

contactOptions.forEach((option) => {
  option.addEventListener("click", () => {
    contactOptions.forEach((item) => item.classList.remove("is-selected"));
    option.classList.add("is-selected");
  });
});

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  if (contactMessage) {
    contactMessage.textContent = "Gracias, recibimos tu consulta.";
  }
});


const navbar = document.querySelector(".navbar");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelectorAll(".nav-links a");

const closeMobileNav = () => {
  navbar?.classList.remove("is-open");
  navToggle?.setAttribute("aria-expanded", "false");
};

if (navbar && navToggle) {
  navToggle.addEventListener("click", () => {
    const isOpen = navbar.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", closeMobileNav);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMobileNav();
    }
  });
}






const heroPieces = document.querySelectorAll(".hero-piece[data-original][data-aged]");
const projectStack = document.querySelector(".project-stack");

if (brandImage) {
  brandImage.addEventListener("error", () => {
    brandImage.closest(".brand")?.classList.add("logo-missing");
  });
}

heroPieces.forEach((piece) => {
  const originalSrc = piece.dataset.original;
  const agedSrc = piece.dataset.aged;
  let swapTimer;

  [originalSrc, agedSrc].forEach((src) => {
    const image = new Image();
    image.src = src;
  });

  const swapImage = (src) => {
    window.clearTimeout(swapTimer);
    piece.classList.add("is-fading");

    swapTimer = window.setTimeout(() => {
      piece.src = src;
      piece.classList.remove("is-fading");
    }, 120);
  };

  piece.addEventListener("mouseenter", () => swapImage(agedSrc));
  piece.addEventListener("mouseleave", () => swapImage(originalSrc));
});

if (projectStack) {
  const projectCards = Array.from(projectStack.querySelectorAll(".project-card"));

  const setCardExpanded = (card, isExpanded) => {
    card.classList.toggle("is-flipped", isExpanded);
    card.querySelector(".project-card__button")?.setAttribute("aria-expanded", String(isExpanded));
  };

  projectStack.addEventListener("click", (event) => {
    const openButton = event.target.closest(".project-card__button");
    const closeButton = event.target.closest(".project-card__back-button");

    if (!openButton && !closeButton) {
      return;
    }

    event.preventDefault();

    const currentCard = event.target.closest(".project-card");

    if (openButton && currentCard) {
      projectCards.forEach((card) => setCardExpanded(card, card === currentCard));
    }

    if (closeButton && currentCard) {
      setCardExpanded(currentCard, false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      projectCards.forEach((card) => setCardExpanded(card, false));
    }
  });
}

let activeBeforeAfter = null;

const setBeforeAfterPosition = (block, value) => {
  const handle = block.querySelector(".before-after__handle");
  const position = Math.min(100, Math.max(0, value));

  block.style.setProperty("--position", `${position}%`);
  handle?.setAttribute("aria-valuenow", String(Math.round(position)));
};

const updateBeforeAfterFromPointer = (block, event) => {
  const rect = block.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const position = (x / rect.width) * 100;

  setBeforeAfterPosition(block, position);
};

const initBeforeAfterBlocks = () => {
  document.querySelectorAll(".before-after").forEach((block) => {
    const handle = block.querySelector(".before-after__handle");

    if (!handle || block.dataset.beforeAfterReady === "true") {
      return;
    }

    block.dataset.beforeAfterReady = "true";

    handle.addEventListener("keydown", (event) => {
      const currentValue = Number(handle.getAttribute("aria-valuenow")) || 50;
      const step = event.shiftKey ? 10 : 4;

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setBeforeAfterPosition(block, currentValue - step);
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        setBeforeAfterPosition(block, currentValue + step);
      }

      if (event.key === "Home") {
        event.preventDefault();
        setBeforeAfterPosition(block, 0);
      }

      if (event.key === "End") {
        event.preventDefault();
        setBeforeAfterPosition(block, 100);
      }
    });

    setBeforeAfterPosition(block, Number(handle.getAttribute("aria-valuenow")) || 50);
  });
};

document.addEventListener("pointerdown", (event) => {
  const block = event.target.closest(".before-after");

  if (!block) {
    return;
  }

  event.preventDefault();
  activeBeforeAfter = block;
  block.classList.add("is-dragging");
  block.querySelector(".before-after__handle")?.focus();
  updateBeforeAfterFromPointer(block, event);
});

document.addEventListener("pointermove", (event) => {
  if (!activeBeforeAfter) {
    return;
  }

  event.preventDefault();
  updateBeforeAfterFromPointer(activeBeforeAfter, event);
});

const stopBeforeAfterDrag = () => {
  activeBeforeAfter?.classList.remove("is-dragging");
  activeBeforeAfter = null;
};

document.addEventListener("pointerup", stopBeforeAfterDrag);
document.addEventListener("pointercancel", stopBeforeAfterDrag);

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initBeforeAfterBlocks);
} else {
  initBeforeAfterBlocks();
}



const courseGrid = document.querySelector(".courses__grid");
const courseDots = document.querySelectorAll(".courses-scroll-dots span");

if (courseGrid && courseDots.length) {
  const updateCourseDots = () => {
    const cards = Array.from(courseGrid.querySelectorAll(".course-card"));
    const gridCenter = courseGrid.scrollLeft + courseGrid.clientWidth / 2;

    let activeIndex = 0;
    let closestDistance = Infinity;

    cards.forEach((card, index) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const distance = Math.abs(gridCenter - cardCenter);

      if (distance < closestDistance) {
        closestDistance = distance;
        activeIndex = index;
      }
    });

    courseDots.forEach((dot, index) => {
      dot.classList.toggle("is-active", index === activeIndex);
    });
  };

  courseGrid.addEventListener("scroll", updateCourseDots, { passive: true });
  window.addEventListener("resize", updateCourseDots);
  updateCourseDots();
}