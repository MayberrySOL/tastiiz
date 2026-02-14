// ================================
// STRAIN DATA
// ================================
const strains = [
  {
    name: "Choco Lavender",
    type: "Hybrid",
    notes: "Chocolate + floral finish. Smooth, dessert-forward profile with rich cocoa undertones and subtle lavender aromatics.",
    color1: "rgba(167, 77, 255, 0.4)",
    color2: "rgba(255, 61, 168, 0.3)"
  },
  {
    name: "Dirty Cream Soda",
    type: "Hybrid",
    notes: "Creamy citrus soda vibes. Loud nose with bright citrus notes, clean finish, and effervescent terpene profile.",
    color1: "rgba(77, 231, 255, 0.4)",
    color2: "rgba(154, 255, 77, 0.3)"
  },
  {
    name: "Birthday Cake Pops",
    type: "Indica",
    notes: "Sweet frosting + sprinkles. Heavy dessert energy with vanilla cake sweetness and colorful confection notes.",
    color1: "rgba(255, 143, 77, 0.4)",
    color2: "rgba(77, 231, 255, 0.3)"
  },
  {
    name: "Unicorn Froot Loops",
    type: "Sativa",
    notes: "Fruity cereal + milk notes. Bright, playful profile bursting with tropical fruit loops and creamy dairy finish.",
    color1: "rgba(255, 61, 168, 0.4)",
    color2: "rgba(77, 231, 255, 0.3)"
  },
  {
    name: "Strawberry Jam Belgian Waffles",
    type: "Hybrid",
    notes: "Strawberry syrup + pastry warmth. Full dessert nose with buttery waffle base and sweet strawberry preserves.",
    color1: "rgba(255, 77, 77, 0.4)",
    color2: "rgba(255, 193, 77, 0.3)"
  },
  {
    name: "Banana S'more Creme Pie",
    type: "Indica",
    notes: "Banana cream + chocolate graham. Rich and smooth with toasted marshmallow sweetness and deep cocoa notes.",
    color1: "rgba(255, 193, 77, 0.4)",
    color2: "rgba(255, 61, 168, 0.3)"
  }
];

// ================================
// AGE GATE
// ================================
const ageGate = document.getElementById('ageGate');
const enterBtn = document.getElementById('enterBtn');
const ageLogo = document.getElementById('ageLogo');
const ageLogoFallback = document.getElementById('ageLogoFallback');
const AGE_GATE_KEY = 'tastiiz_age_verified';

// Handle age gate logo loading
if (ageLogo && ageLogoFallback) {
  // Function to handle logo display
  function handleAgeLogo() {
    if (ageLogo.complete && ageLogo.naturalWidth > 0) {
      // Logo loaded successfully
      ageLogoFallback.style.display = 'none';
    } else {
      // Logo not loaded or failed
      ageLogo.style.display = 'none';
      ageLogoFallback.classList.add('show');
    }
  }
  
  // Check immediately in case already loaded
  handleAgeLogo();
  
  // Also listen for load/error events
  ageLogo.addEventListener('load', () => {
    ageLogoFallback.style.display = 'none';
  });
  
  ageLogo.addEventListener('error', () => {
    ageLogo.style.display = 'none';
    ageLogoFallback.classList.add('show');
  });
}

// Handle nav logo loading
const navLogo = document.getElementById('navLogo');
const navLogoText = document.getElementById('navLogoText');
const navLogoDot = document.querySelector('.nav__logo-dot');

if (navLogo && navLogoText && navLogoDot) {
  // Function to handle logo display
  function handleNavLogo() {
    if (navLogo.complete && navLogo.naturalWidth > 0) {
      // Logo loaded successfully
      navLogoText.style.display = 'none';
      navLogoDot.style.display = 'none';
    } else {
      // Logo not loaded or failed
      navLogo.style.display = 'none';
    }
  }
  
  // Check immediately in case already loaded
  handleNavLogo();
  
  // Also listen for load/error events
  navLogo.addEventListener('load', () => {
    navLogoText.style.display = 'none';
    navLogoDot.style.display = 'none';
  });
  
  navLogo.addEventListener('error', () => {
    navLogo.style.display = 'none';
  });
}

function initAgeGate() {
  console.log('initAgeGate called');
  console.log('enterBtn:', enterBtn);
  
  const isVerified = localStorage.getItem(AGE_GATE_KEY) === 'true';
  console.log('isVerified:', isVerified);
  
  if (isVerified) {
    closeAgeGate();
  } else {
    openAgeGate();
  }
  
  if (enterBtn) {
    console.log('Attaching click handler to enterBtn');
    enterBtn.addEventListener('click', handleAgeVerification);
  } else {
    console.log('ERROR: enterBtn not found!');
  }
}

function openAgeGate() {
  if (ageGate) {
    ageGate.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }
}

function closeAgeGate() {
  if (ageGate) {
    ageGate.style.display = 'none';
    document.body.style.overflow = '';
  }
}

function handleAgeVerification() {
  console.log('Age gate button clicked!');
  localStorage.setItem(AGE_GATE_KEY, 'true');
  
  // Fade out animation
  if (ageGate) {
    ageGate.style.opacity = '0';
    ageGate.style.transition = 'opacity 0.4s ease';
    
    setTimeout(() => {
      closeAgeGate();
      ageGate.style.opacity = '1';
    }, 400);
  }
}

// ================================
// NAVIGATION
// ================================
const nav = document.getElementById('mainNav');
const navToggle = document.getElementById('navToggle');
const mobileMenu = document.getElementById('mobileMenu');
const mobileLinks = document.querySelectorAll('.mobile-menu__link');

function initNavigation() {
  // Scroll behavior
  let lastScroll = 0;
  
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
  });
  
  // Mobile menu toggle
  if (navToggle) {
    navToggle.addEventListener('click', toggleMobileMenu);
  }
  
  // Close mobile menu on link click
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeMobileMenu();
    });
  });
  
  // Smooth scroll for nav links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      
      if (target) {
        const offset = 80;
        const targetPosition = target.offsetTop - offset;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

function toggleMobileMenu() {
  if (mobileMenu && navToggle) {
    const isActive = mobileMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
    
    if (isActive) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }
}

function closeMobileMenu() {
  if (mobileMenu && navToggle) {
    mobileMenu.classList.remove('active');
    navToggle.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// ================================
// STRAIN CARDS
// ================================
function renderStrainCards() {
  const grid = document.getElementById('strainGrid');
  
  if (!grid) return;
  
  const html = strains.map((strain, index) => {
    return `
      <article 
        class="strain-card" 
        style="--accent-color-1: ${strain.color1}; --accent-color-2: ${strain.color2};"
        data-aos="fade-up"
        data-aos-delay="${index * 100}"
      >
        <div class="strain-card__header">
          <h3 class="strain-card__name">${strain.name}</h3>
          <span class="strain-badge">${strain.type}</span>
        </div>
        <p class="strain-card__notes">${strain.notes}</p>
        <div class="strain-card__accent"></div>
      </article>
    `;
  }).join('');
  
  grid.innerHTML = html;
}

// ================================
// FORMS
// ================================
function initForms() {
  const dropForm = document.getElementById('dropForm');
  const wholesaleForm = document.getElementById('wholesaleForm');
  
  if (dropForm) {
    dropForm.addEventListener('submit', handleDropFormSubmit);
  }
  
  if (wholesaleForm) {
    wholesaleForm.addEventListener('submit', handleWholesaleFormSubmit);
  }
}

function handleDropFormSubmit(e) {
  e.preventDefault();
  
  const email = e.target.email.value;
  
  showToast('🎉 You\'re on the list! We\'ll notify you when Drop 01 launches.');
  
  e.target.reset();
  
  // TODO: Connect to actual backend (Formspree, ConvertKit, etc.)
  console.log('Drop list signup:', email);
}

function handleWholesaleFormSubmit(e) {
  e.preventDefault();
  
  const formData = {
    name: e.target.name.value,
    email: e.target.email.value,
    message: e.target.message.value
  };
  
  showToast('✅ Message sent! We\'ll get back to you within 24-48 hours.');
  
  e.target.reset();
  
  // TODO: Connect to actual backend
  console.log('Wholesale inquiry:', formData);
}

// ================================
// TOAST NOTIFICATIONS
// ================================
function showToast(message, duration = 3000) {
  const toast = document.createElement('div');
  
  toast.style.cssText = `
    position: fixed;
    bottom: 2rem;
    left: 50%;
    transform: translateX(-50%) translateY(100px);
    max-width: 90%;
    padding: 1rem 1.5rem;
    background: linear-gradient(135deg, rgba(17, 17, 17, 0.98), rgba(10, 10, 10, 0.98));
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 12px;
    box-shadow: 0 16px 48px rgba(0, 0, 0, 0.6), 0 0 40px rgba(77, 231, 255, 0.3);
    color: #ffffff;
    font-weight: 500;
    font-size: 0.95rem;
    z-index: 10000;
    backdrop-filter: blur(20px);
    opacity: 0;
    transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    pointer-events: none;
  `;
  
  toast.textContent = message;
  document.body.appendChild(toast);
  
  // Trigger animation
  requestAnimationFrame(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateX(-50%) translateY(0)';
  });
  
  // Remove after duration
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(100px)';
    
    setTimeout(() => {
      document.body.removeChild(toast);
    }, 400);
  }, duration);
}

// ================================
// ANIMATIONS ON SCROLL
// ================================
function initAOS() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('aos-animate');
      }
    });
  }, observerOptions);
  
  document.querySelectorAll('[data-aos]').forEach(el => {
    observer.observe(el);
  });
}

// ================================
// HERO PARTICLES
// ================================
function createParticles() {
  const particlesContainer = document.querySelector('.hero__particles');
  
  if (!particlesContainer) return;
  
  const particleCount = 30;
  
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    
    const size = Math.random() * 4 + 2;
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const duration = Math.random() * 20 + 10;
    const delay = Math.random() * 5;
    
    const colors = [
      'rgba(255, 61, 168, 0.6)',
      'rgba(77, 231, 255, 0.6)',
      'rgba(57, 255, 20, 0.6)'
    ];
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    particle.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      background: ${color};
      border-radius: 50%;
      top: ${y}%;
      left: ${x}%;
      opacity: 0;
      filter: blur(1px);
      box-shadow: 0 0 10px ${color};
      animation: float ${duration}s ${delay}s infinite ease-in-out;
    `;
    
    particlesContainer.appendChild(particle);
  }
  
  // Add keyframes
  if (!document.getElementById('particleAnimations')) {
    const style = document.createElement('style');
    style.id = 'particleAnimations';
    style.textContent = `
      @keyframes float {
        0%, 100% {
          transform: translateY(0) translateX(0);
          opacity: 0;
        }
        10% {
          opacity: 1;
        }
        90% {
          opacity: 1;
        }
        50% {
          transform: translateY(-100px) translateX(50px);
        }
      }
    `;
    document.head.appendChild(style);
  }
}

// ================================
// FOOTER YEAR
// ================================
function updateFooterYear() {
  const yearElement = document.getElementById('year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
}

// ================================
// INITIALIZATION
// ================================
function init() {
  initAgeGate();
  initNavigation();
  renderStrainCards();
  initForms();
  updateFooterYear();
  
  // Wait for DOM to be fully loaded
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      initAOS();
      createParticles();
    });
  } else {
    initAOS();
    createParticles();
  }
}

// Start everything
init();