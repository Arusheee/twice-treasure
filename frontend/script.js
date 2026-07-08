const token = localStorage.getItem("token");
const role = localStorage.getItem("role");
const name = localStorage.getItem("name");

const authDiv = document.getElementById("authButtons");

if (token && authDiv) {
  authDiv.innerHTML = `
    <span>Hi, ${name}</span>
    <button class="btn btn-secondary" id="logoutBtn">Logout</button>
  `;

  document.getElementById("logoutBtn").onclick = () => {
    localStorage.clear();
    window.location.reload();
  };
}



// script.js (improved)
// Single DOMContentLoaded handler, backend fetch + UI helpers

const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Animated counters for impact section
function initializeCounters() {
  const counters = document.querySelectorAll('.impact-number');
  const speed = 200; // Animation speed

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = +counter.getAttribute('data-target') || 0;
        const increment = Math.max(1, Math.floor(target / speed));

        const updateCounter = () => {
          const current = Number(counter.innerText.replace(/,/g, '')) || 0;

          if (current < target) {
            const next = Math.min(target, current + increment);
            counter.innerText = next.toLocaleString();
            setTimeout(updateCounter, 10);
          } else {
            counter.innerText = target.toLocaleString();
          }
        };

        updateCounter();
        counterObserver.unobserve(counter);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => counterObserver.observe(counter));
}

// Mobile menu functionality
function setupMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      hamburger.classList.toggle('active');
    });

    // Close menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
      });
    });
  }
}

// Smooth scroll for navigation
function setupSmoothScroll() {
  const navLinks = document.querySelectorAll('.nav-link');

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href') || '';

      if (href.startsWith('#')) {
        e.preventDefault();
        const targetId = href.substring(1);
        const targetSection = document.getElementById(targetId);

        if (targetSection) {
          const header = document.querySelector('.header') || document.getElementById('header');
          const headerHeight = header ? header.offsetHeight : 0;
          const targetPosition = targetSection.offsetTop - headerHeight;

          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });

          // Update active link
          navLinks.forEach(l => l.classList.remove('active'));
          link.classList.add('active');
        }
      }
    });
  });
}

// Header scroll effect
function setupHeaderScroll() {
  const header = document.getElementById('header') || document.querySelector('.header');
  if (!header) return;
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    if (currentScroll > 100) {
      header.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.1)';
    } else {
      header.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.08)';
    }
  });
}

// Load images from artifacts directory (fix: don't select pseudo-element)
function loadImages() {
  // Hero background as element (not ::before)
  const heroBackground = document.querySelector('.hero-background');
  if (heroBackground) {
    // if you want to set a background image
    // heroBackground.style.backgroundImage = 'url("images/hero-bg.jpg")';
  }

  const uploadIcon = document.getElementById('uploadIcon');
  const chooseIcon = document.getElementById('chooseIcon');
  const connectIcon = document.getElementById('connectIcon');

  if (uploadIcon) uploadIcon.src = 'images/upload-icon.png';
  if (chooseIcon) chooseIcon.src = 'images/choose-icon.png';
  if (connectIcon) connectIcon.src = 'images/connect-icon.png';

  // Listing items
  const item1 = document.getElementById('item1');
  const item2 = document.getElementById('item2');
  const item3 = document.getElementById('item3');

  if (item1) item1.src = 'images/item-1.png';
  if (item2) item2.src = 'images/item-2.png';
  if (item3) item3.src = 'images/item-3.png';
}

// Ripple button effect (keeps working)
function setupButtonRipples() {
  const buttons = document.querySelectorAll('.btn');

  buttons.forEach(button => {
    button.addEventListener('click', function (e) {
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = x + 'px';
      ripple.style.top = y + 'px';

      this.appendChild(ripple);
      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });
}

// Newsletter form (with optional POST to backend)
function setupNewsletter() {
  const newsletterForm = document.querySelector('.newsletter-form');

  if (!newsletterForm) return;
  const input = newsletterForm.querySelector('.newsletter-input');
  const button = newsletterForm.querySelector('.btn');

  if (!button || !input) return;

  button.addEventListener('click', async (e) => {
    e.preventDefault();
    const email = input.value.trim();

    if (!validateEmail(email)) {
      input.style.borderColor = '#ff6b6b';
      setTimeout(() => (input.style.borderColor = ''), 2000);
      return;
    }

    try {
      // Example: POST to backend - change URL if your route differs
      const res = await fetch('https://twice-treasure-backend.onrender.com/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      button.textContent = 'Subscribed!';
      button.style.background = 'var(--accent-green)';
      input.value = '';

      setTimeout(() => {
        button.textContent = 'Subscribe';
        button.style.background = '';
      }, 3000);
    } catch (err) {
      console.error('Newsletter error:', err);
      input.style.borderColor = '#ff6b6b';
      setTimeout(() => (input.style.borderColor = ''), 2000);
    }
  });
}

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

// Parallax hero
function setupParallax() {
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroBackground = document.querySelector('.hero-background');
    if (heroBackground) {
      heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
  });
}

// Filter selects visual effect
function setupFilters() {
  document.querySelectorAll('.filter-select').forEach(select => {
    select.addEventListener('change', () => {
      const listingCards = document.querySelectorAll('.listing-card');
      listingCards.forEach(card => {
        card.style.opacity = '0.5';
        setTimeout(() => (card.style.opacity = '1'), 100);
      });
    });
  });
}

//Backend fetch example//
async function fetchItemsFromBackend() {
  console.log("Fetching items...");

  try {
    const res = await fetch('https://twice-treasure-backend.onrender.com/api/items');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const data = await res.json();

    const container = document.querySelector(".listings-grid");
    if (!container) return;

    container.innerHTML = "";

    data.forEach(item => {
      const card = document.createElement("div");
      card.classList.add("listing-card", "fade-in-up");

      const imageUrl = item.images && item.images.length
        ? `https://twice-treasure-backend.onrender.com${item.images[0]}`
        : "images/placeholder.png";
const currentUserId = localStorage.getItem("userId");

let editButton = "";

if (currentUserId && currentUserId === item.ownerId) {
  editButton = `
    <button class="btn btn-small btn-outline"
      onclick="window.location.href='edit.html?id=${item._id}'">
      Edit
    </button>
  `;
}
      card.innerHTML = `
  <div class="listing-image">
    <img src="${imageUrl}" alt="${item.name}">
    <span class="listing-badge ${item.isDonation ? "donate" : "sale"}">
      ${item.isDonation ? "FOR DONATION" : "FOR SALE"}
    </span>
  </div>

  <div class="listing-info">
    <h3 class="listing-title">${item.name || "Item"}</h3>

    <div class="listing-details">
      <span class="detail">Condition: ${item.condition || "Good"}</span>
    </div>

    <div class="listing-footer">
  <span class="listing-price">
    ${item.isDonation ? "Free" : "₹" + item.price}
  </span>

  <button class="btn btn-small btn-primary"
    onclick="window.location.href='item.html?id=${item._id}'">
    View Details
  </button>

  ${editButton}
</div>

  </div>
`;


      container.appendChild(card);
    });

  } catch (err) {
    console.error('Fetch error:', err);
  }
}
async function loadVerifiedNGOs() {
  try {
    const res = await fetch("https://twice-treasure-backend.onrender.com/api/ngos");
    const ngos = await res.json();

    const container = document.getElementById("ngoContainer");
    if (!container) return;

    container.innerHTML = "";

    ngos
      .filter(ngo => ngo.verified)
      .forEach(ngo => {

        const card = document.createElement("div");
        card.classList.add("ngo-card", "fade-in-up");

        card.innerHTML = `
          <div class="ngo-header">
            <div class="ngo-logo">
              <span class="ngo-emoji">🌿</span>
            </div>
            <span class="verified-badge">✓ Verified</span>
          </div>

          <h3 class="ngo-name">${ngo.name}</h3>
          <p class="ngo-description">${ngo.description || ""}</p>

          <button class="btn btn-primary btn-block">
            Donate Now
          </button>
        `;

        container.appendChild(card);
      });

  } catch (err) {
    console.error("Error loading NGOs:", err);
  }
}

// Initialize everything 
document.addEventListener('DOMContentLoaded', () => {
  // Intersection observer - observe fade-in-up elements
  document.querySelectorAll('.fade-in-up').forEach(el => {
    // set initial styles for animation to work
    el.style.opacity = 0;
    el.style.transform = 'translateY(16px)';
    el.style.transition = 'opacity 400ms ease, transform 400ms ease';
    observer.observe(el);
  });

  initializeCounters();
  setupMobileMenu();
  setupSmoothScroll();
  setupHeaderScroll();
  loadImages();
  setupButtonRipples();
  setupNewsletter();
  setupParallax();
  setupFilters();

// Step 1: fetch items from backend so frontend actually connects
  fetchItemsFromBackend();
  loadVerifiedNGOs();   
});

