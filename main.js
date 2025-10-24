// Theme Management
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const body = document.body;

// Initialize theme
function initTheme() {
  const savedTheme = localStorage.getItem("theme") || "light";
  setTheme(savedTheme);
}

function setTheme(theme) {
  body.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);

  if (theme === "dark") {
    themeIcon.className = "fas fa-sun";
  } else {
    themeIcon.className = "fas fa-moon";
  }
}

function toggleTheme() {
  const currentTheme = body.getAttribute("data-theme") || "light";
  const newTheme = currentTheme === "light" ? "dark" : "light";
  setTheme(newTheme);
}

themeToggle.addEventListener("click", toggleTheme);

// Navigation Scroll Effect
const navbar = document.getElementById("navbar");
let lastScrollY = window.scrollY;

function handleNavbarScroll() {
  const currentScrollY = window.scrollY;

  if (currentScrollY > 100) {
    navbar.style.background = "rgba(255, 255, 255, 0.98)";
    navbar.style.backdropFilter = "blur(20px)";
    navbar.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.1)";
  } else {
    navbar.style.background = "rgba(255, 255, 255, 0.95)";
    navbar.style.backdropFilter = "blur(10px)";
    navbar.style.boxShadow = "none";
  }

  lastScrollY = currentScrollY;
}

window.addEventListener("scroll", handleNavbarScroll);

// Mobile Navigation Toggle
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");

function toggleMobileNav() {
  navMenu.classList.toggle("active");
  navToggle.classList.toggle("active");
}

navToggle.addEventListener("click", toggleMobileNav);

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      const offsetTop = target.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });

      // Close mobile menu if open
      navMenu.classList.remove("active");
      navToggle.classList.remove("active");
    }
  });
});

// Active Navigation Link
function updateActiveNavLink() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 100;
    const sectionHeight = section.clientHeight;

    if (
      window.scrollY >= sectionTop &&
      window.scrollY < sectionTop + sectionHeight
    ) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
}

window.addEventListener("scroll", updateActiveNavLink);

// Course Filter Functionality
const filterBtns = document.querySelectorAll(".filter-btn");
const courseCards = document.querySelectorAll(".course-card");

function filterCourses(category) {
  courseCards.forEach((card) => {
    const cardCategory = card.getAttribute("data-category");

    if (category === "all" || cardCategory === category) {
      card.classList.remove("hidden");
      // Trigger reflow for animation
      card.offsetHeight;
      card.style.animation = "fadeInUp 0.6s ease forwards";
    } else {
      card.classList.add("hidden");
    }
  });
}

filterBtns.forEach((btn) => {
  btn.addEventListener("click", function () {
    // Remove active class from all buttons
    filterBtns.forEach((b) => b.classList.remove("active"));

    // Add active class to clicked button
    this.classList.add("active");

    // Filter courses
    const category = this.getAttribute("data-filter");
    filterCourses(category);
  });
});

// Notice Ticker Animation Control
const noticeTicker = document.getElementById("noticeTicker");

function pauseTickerOnHover() {
  const tickerContent = noticeTicker.querySelector(".ticker-content");

  noticeTicker.addEventListener("mouseenter", () => {
    tickerContent.style.animationPlayState = "paused";
  });

  noticeTicker.addEventListener("mouseleave", () => {
    tickerContent.style.animationPlayState = "running";
  });
}

// Gallery Item Click Handler
const galleryItems = document.querySelectorAll(".gallery-item");

galleryItems.forEach((item) => {
  item.addEventListener("click", function () {
    const img = this.querySelector("img");
    const title = this.querySelector("h4").textContent;

    // Create modal overlay
    const modal = document.createElement("div");
    modal.className = "gallery-modal";
    modal.innerHTML = `
            <div class="modal-overlay">
                <div class="modal-content">
                    <img src="${img.src}" alt="${title}">
                    <h3>${title}</h3>
                    <button class="modal-close">&times;</button>
                </div>
            </div>
        `;

    // Add modal styles
    modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.9);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 2000;
            opacity: 0;
            animation: fadeIn 0.3s ease forwards;
        `;

    const modalContent = modal.querySelector(".modal-content");
    modalContent.style.cssText = `
            position: relative;
            max-width: 90vw;
            max-height: 90vh;
            text-align: center;
        `;

    const modalImg = modal.querySelector("img");
    modalImg.style.cssText = `
            max-width: 100%;
            max-height: 80vh;
            object-fit: contain;
            border-radius: 12px;
        `;

    const modalTitle = modal.querySelector("h3");
    modalTitle.style.cssText = `
            color: white;
            margin-top: 1rem;
            font-size: 1.5rem;
        `;

    const closeBtn = modal.querySelector(".modal-close");
    closeBtn.style.cssText = `
            position: absolute;
            top: -10px;
            right: -10px;
            background: white;
            border: none;
            width: 40px;
            height: 40px;
            border-radius: 50%;
            font-size: 1.5rem;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
        `;

    // Close modal function
    function closeModal() {
      modal.style.animation = "fadeOut 0.3s ease forwards";
      setTimeout(() => modal.remove(), 300);
    }

    closeBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal || e.target.className === "modal-overlay") {
        closeModal();
      }
    });

    document.addEventListener("keydown", function handleEscape(e) {
      if (e.key === "Escape") {
        closeModal();
        document.removeEventListener("keydown", handleEscape);
      }
    });

    document.body.appendChild(modal);
  });
});

// Play Button Video Modal
const playButton = document.getElementById("playButton");

playButton.addEventListener("click", function () {
  const modal = document.createElement("div");
  modal.className = "video-modal";
  modal.innerHTML = `
        <div class="modal-overlay">
            <div class="modal-content">
                <div class="video-container">
                    <iframe 
                        width="800" 
                        height="450" 
                        src="https://www.youtube.com/embed/dQw4w9WgXcQ" 
                        frameborder="0" 
                        allowfullscreen>
                    </iframe>
                </div>
                <button class="modal-close">&times;</button>
            </div>
        </div>
    `;

  modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 2000;
        opacity: 0;
        animation: fadeIn 0.3s ease forwards;
    `;

  const modalContent = modal.querySelector(".modal-content");
  modalContent.style.cssText = `
        position: relative;
        max-width: 90vw;
        max-height: 90vh;
    `;

  const videoContainer = modal.querySelector(".video-container");
  videoContainer.style.cssText = `
        aspect-ratio: 16/9;
        border-radius: 12px;
        overflow: hidden;
    `;

  const iframe = modal.querySelector("iframe");
  iframe.style.cssText = `
        width: 100%;
        height: 100%;
    `;

  const closeBtn = modal.querySelector(".modal-close");
  closeBtn.style.cssText = `
        position: absolute;
        top: -20px;
        right: -20px;
        background: white;
        border: none;
        width: 40px;
        height: 40px;
        border-radius: 50%;
        font-size: 1.5rem;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
    `;

  function closeModal() {
    modal.style.animation = "fadeOut 0.3s ease forwards";
    setTimeout(() => modal.remove(), 300);
  }

  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal || e.target.className === "modal-overlay") {
      closeModal();
    }
  });

  document.body.appendChild(modal);
});

// Intersection Observer for Animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.animation = "fadeInUp 0.8s ease forwards";
    }
  });
}, observerOptions);

// Observe elements for animation
document
  .querySelectorAll(".notice-card, .course-card, .gallery-item, .feature-item")
  .forEach((el) => {
    observer.observe(el);
  });

// Counter Animation for Stats
function animateCounter(element, target, duration = 2000) {
  let start = 0;
  const increment = target / (duration / 16);

  function updateCounter() {
    start += increment;
    if (start < target) {
      element.textContent =
        Math.floor(start) + (element.textContent.includes("%") ? "%" : "+");
      requestAnimationFrame(updateCounter);
    } else {
      element.textContent =
        target + (element.textContent.includes("%") ? "%" : "+");
    }
  }

  updateCounter();
}

// Animate stats when they come into view
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const statNumber = entry.target.querySelector(".stat-number");
      const text = statNumber.textContent;
      const number = parseInt(text.replace(/\D/g, ""));

      statNumber.textContent = "0";
      animateCounter(statNumber, number);

      statsObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll(".stat-item").forEach((stat) => {
  statsObserver.observe(stat);
});

// Add CSS animations
const style = document.createElement("style");
style.textContent = `
    @keyframes fadeIn {
        to { opacity: 1; }
    }
    
    @keyframes fadeOut {
        to { opacity: 0; }
    }
    
    .nav-toggle.active span:nth-child(1) {
        transform: rotate(45deg) translate(5px, 5px);
    }
    
    .nav-toggle.active span:nth-child(2) {
        opacity: 0;
    }
    
    .nav-toggle.active span:nth-child(3) {
        transform: rotate(-45deg) translate(7px, -6px);
    }
    
    @media (max-width: 768px) {
        .nav-menu {
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: var(--surface);
            border: 1px solid var(--border-color);
            border-radius: var(--radius-lg);
            margin: var(--spacing-4);
            padding: var(--spacing-4);
            flex-direction: column;
            gap: var(--spacing-4);
            opacity: 0;
            visibility: hidden;
            transform: translateY(-10px);
            transition: all var(--transition-base);
        }
        
        .nav-menu.active {
            display: flex;
            opacity: 1;
            visibility: visible;
            transform: translateY(0);
        }
        
        .nav-dropdown .dropdown-content {
            position: static;
            opacity: 1;
            visibility: visible;
            transform: none;
            box-shadow: none;
            border: none;
            background: var(--surface-2);
            margin-top: var(--spacing-2);
        }
    }
`;

document.head.appendChild(style);

// Initialize everything when DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
  initTheme();
  pauseTickerOnHover();
  updateActiveNavLink();

  // Add loading animation
  document.body.style.opacity = "0";
  setTimeout(() => {
    document.body.style.transition = "opacity 0.5s ease";
    document.body.style.opacity = "1";
  }, 100);
});

// Form Submission Handlers (for future forms)
function handleFormSubmission(formElement, successMessage) {
  formElement.addEventListener("submit", function (e) {
    e.preventDefault();

    // Show loading state
    const submitBtn = formElement.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = "Processing...";
    submitBtn.disabled = true;

    // Simulate form submission
    setTimeout(() => {
      // Reset button
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;

      // Show success message
      showNotification(successMessage, "success");

      // Reset form
      formElement.reset();
    }, 2000);
  });
}

// Notification System
function showNotification(message, type = "info") {
  const notification = document.createElement("div");
  notification.className = `notification notification-${type}`;
  notification.textContent = message;

  notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${
          type === "success"
            ? "#10b981"
            : type === "error"
            ? "#ef4444"
            : "#3b82f6"
        };
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        z-index: 3000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    `;

  document.body.appendChild(notification);

  // Trigger animation
  setTimeout(() => {
    notification.style.transform = "translateX(0)";
  }, 100);

  // Remove notification
  setTimeout(() => {
    notification.style.transform = "translateX(100%)";
    setTimeout(() => notification.remove(), 300);
  }, 4000);
}

// Lazy Loading for Images
function lazyLoadImages() {
  const images = document.querySelectorAll("img[data-src]");

  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute("data-src");
        imageObserver.unobserve(img);
      }
    });
  });

  images.forEach((img) => imageObserver.observe(img));
}

// Call lazy loading
lazyLoadImages();
