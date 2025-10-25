// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function () {
  // Initialize all functionality
  initNavigation();
  initScrollAnimations();
  initScrollToTop();
  initFormHandling();
  initMobileMenu();
  initParallaxEffect();
  initSmoothScrolling();
});

// Navigation functionality
function initNavigation() {
  const header = document.querySelector('.header');
  const navLinks = document.querySelectorAll('.nav-link');

  // Header scroll effect
  window.addEventListener('scroll', function () {
    if (window.scrollY > 100) {
      header.style.background = 'rgba(27, 54, 93, 0.98)';
      header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
      header.style.background = 'rgba(27, 54, 93, 0.95)';
      header.style.boxShadow = 'none';
    }
  });

  // Active navigation link highlighting
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', function () {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= (sectionTop - 200)) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

// Mobile menu functionality
function initMobileMenu() {
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      navMenu.classList.toggle('active');
      navToggle.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
      link.addEventListener('click', function () {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
      });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function (e) {
      if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
      }
    });
  }
}

// Scroll animations
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);

  // Observe elements for fade-in animation
  const animatedElements = document.querySelectorAll('.feature-card, .artist-card, .timeline-item, .ticket-card, .merch-item');
  animatedElements.forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
  });

  // Stagger animation for feature cards
  const featureCards = document.querySelectorAll('.feature-card');
  featureCards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.2}s`;
  });

  // Stagger animation for artist cards
  const artistCards = document.querySelectorAll('.artist-card');
  artistCards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.15}s`;
  });
}

// Scroll to top functionality
function initScrollToTop() {
  const scrollTopBtn = document.getElementById('scroll-top');

  if (scrollTopBtn) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 300) {
        scrollTopBtn.classList.add('visible');
      } else {
        scrollTopBtn.classList.remove('visible');
      }
    });

    scrollTopBtn.addEventListener('click', function () {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
}

// Smooth scrolling for navigation links
function initSmoothScrolling() {
  const navLinks = document.querySelectorAll('a[href^="#"]');

  navLinks.forEach(link => {
    link.addEventListener('click', function (e) {
      e.preventDefault();

      const targetId = this.getAttribute('href');
      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = targetSection.offsetTop - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

// Parallax effect for hero section
function initParallaxEffect() {
  const heroBackground = document.querySelector('.hero-background');

  if (heroBackground) {
    window.addEventListener('scroll', function () {
      const scrolled = window.pageYOffset;
      const rate = scrolled * -0.5;
      heroBackground.style.transform = `translateY(${rate}px)`;
    });
  }
}

// Form handling
function initFormHandling() {
  const contactForm = document.querySelector('.contact-form');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      // Get form data
      const formData = new FormData(this);
      const name = formData.get('name');
      const email = formData.get('email');
      const subject = formData.get('subject');
      const message = formData.get('message');

      // Basic validation
      if (!name || !email || !subject || !message) {
        showNotification('すべての項目を入力してください。', 'error');
        return;
      }

      if (!isValidEmail(email)) {
        showNotification('有効なメールアドレスを入力してください。', 'error');
        return;
      }

      // Simulate form submission
      showNotification('お問い合わせありがとうございます。後日ご連絡いたします。', 'success');
      this.reset();
    });
  }
}

// Email validation
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Notification system
function showNotification(message, type = 'info') {
  // Remove existing notifications
  const existingNotifications = document.querySelectorAll('.notification');
  existingNotifications.forEach(notification => notification.remove());

  // Create notification element
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;

  // Add styles
  notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 5px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        max-width: 400px;
        animation: slideInRight 0.3s ease;
    `;

  // Add to page
  document.body.appendChild(notification);

  // Close button functionality
  const closeBtn = notification.querySelector('.notification-close');
  closeBtn.addEventListener('click', function () {
    notification.style.animation = 'slideOutRight 0.3s ease';
    setTimeout(() => notification.remove(), 300);
  });

  // Auto remove after 5 seconds
  setTimeout(() => {
    if (notification.parentNode) {
      notification.style.animation = 'slideOutRight 0.3s ease';
      setTimeout(() => notification.remove(), 300);
    }
  }, 5000);
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        justify-content: space-between;
    }
    
    .notification-close {
        background: none;
        border: none;
        color: white;
        font-size: 1.2rem;
        cursor: pointer;
        margin-left: 1rem;
        padding: 0;
    }
    
    .notification-close:hover {
        opacity: 0.8;
    }
`;
document.head.appendChild(style);

// Ticket card hover effects
document.addEventListener('DOMContentLoaded', function () {
  const ticketCards = document.querySelectorAll('.ticket-card');

  ticketCards.forEach(card => {
    card.addEventListener('mouseenter', function () {
      this.style.transform = 'translateY(-10px) scale(1.02)';
    });

    card.addEventListener('mouseleave', function () {
      if (this.classList.contains('featured')) {
        this.style.transform = 'scale(1.05)';
      } else {
        this.style.transform = 'translateY(0) scale(1)';
      }
    });
  });
});

// Artist card hover effects
document.addEventListener('DOMContentLoaded', function () {
  const artistCards = document.querySelectorAll('.artist-card');

  artistCards.forEach(card => {
    card.addEventListener('mouseenter', function () {
      this.style.transform = 'translateY(-5px) rotateY(5deg)';
    });

    card.addEventListener('mouseleave', function () {
      this.style.transform = 'translateY(0) rotateY(0deg)';
    });
  });
});

// Merchandise item hover effects
document.addEventListener('DOMContentLoaded', function () {
  const merchItems = document.querySelectorAll('.merch-item');

  merchItems.forEach(item => {
    item.addEventListener('mouseenter', function () {
      this.style.transform = 'translateY(-5px) scale(1.05)';
    });

    item.addEventListener('mouseleave', function () {
      this.style.transform = 'translateY(0) scale(1)';
    });
  });
});

// Scroll indicator click functionality
document.addEventListener('DOMContentLoaded', function () {
  const scrollIndicator = document.querySelector('.scroll-indicator');

  if (scrollIndicator) {
    scrollIndicator.addEventListener('click', function () {
      const aboutSection = document.querySelector('#about');
      if (aboutSection) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = aboutSection.offsetTop - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  }
});

// Loading animation
window.addEventListener('load', function () {
  document.body.classList.add('loaded');

  // Add loading animation styles
  const loadingStyle = document.createElement('style');
  loadingStyle.textContent = `
        body {
            opacity: 0;
            transition: opacity 0.5s ease;
        }
        
        body.loaded {
            opacity: 1;
        }
    `;
  document.head.appendChild(loadingStyle);
});

// Performance optimization: Throttle scroll events
function throttle(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Apply throttling to scroll events
const throttledScrollHandler = throttle(function () {
  // Scroll-based animations and effects
  const scrolled = window.pageYOffset;
  const parallaxElements = document.querySelectorAll('.hero-background');

  parallaxElements.forEach(element => {
    const rate = scrolled * -0.5;
    element.style.transform = `translateY(${rate}px)`;
  });
}, 16); // ~60fps

window.addEventListener('scroll', throttledScrollHandler);

// Accessibility improvements
document.addEventListener('DOMContentLoaded', function () {
  // Add keyboard navigation support
  const focusableElements = document.querySelectorAll('a, button, input, textarea, select');

  focusableElements.forEach(element => {
    element.addEventListener('focus', function () {
      this.style.outline = '2px solid var(--primary-gold)';
      this.style.outlineOffset = '2px';
    });

    element.addEventListener('blur', function () {
      this.style.outline = 'none';
    });
  });

  // Add skip to content link
  const skipLink = document.createElement('a');
  skipLink.href = '#main-content';
  skipLink.textContent = 'メインコンテンツにスキップ';
  skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 6px;
        background: var(--primary-gold);
        color: var(--deep-blue);
        padding: 8px;
        text-decoration: none;
        border-radius: 4px;
        z-index: 10000;
        transition: top 0.3s;
    `;

  skipLink.addEventListener('focus', function () {
    this.style.top = '6px';
  });

  skipLink.addEventListener('blur', function () {
    this.style.top = '-40px';
  });

  document.body.insertBefore(skipLink, document.body.firstChild);
});

// Add main content ID for skip link
document.addEventListener('DOMContentLoaded', function () {
  const heroSection = document.querySelector('.hero');
  if (heroSection) {
    heroSection.id = 'main-content';
  }
});

// Recruitment functionality
function initRecruitment() {
  const modal = document.getElementById('recruitment-modal');
  const closeBtn = document.querySelector('.close');
  const cancelBtn = document.getElementById('cancel-btn');
  const recruitmentBtns = document.querySelectorAll('.recruitment-btn');
  const form = document.getElementById('recruitment-form');
  const modalTitle = document.getElementById('modal-title');
  const recruitmentType = document.getElementById('recruitment-type');

  // Open modal when recruitment button is clicked
  recruitmentBtns.forEach(btn => {
    btn.addEventListener('click', function () {
      const type = this.getAttribute('data-type');
      showRecruitmentModal(type);
    });
  });

  // Close modal
  function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
  }

  // Close modal when clicking close button
  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  // Close modal when clicking cancel button
  if (cancelBtn) {
    cancelBtn.addEventListener('click', closeModal);
  }

  // Close modal when clicking outside
  window.addEventListener('click', function (e) {
    if (e.target === modal) {
      closeModal();
    }
  });

  // Close modal with Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.style.display === 'block') {
      closeModal();
    }
  });

  // Show recruitment modal with specific type
  function showRecruitmentModal(type) {
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';

    // Set recruitment type
    recruitmentType.value = type;

    // Update modal title and show relevant fields
    const titles = {
      'musician': '演奏者申し込み',
      'food': '飲食出店申し込み',
      'goods': 'グッズ販売申し込み',
      'volunteer': 'ボランティア申し込み'
    };

    modalTitle.textContent = titles[type] || '申し込みフォーム';

    // Hide all specific fields
    const specificFields = document.querySelectorAll('.recruitment-specific-fields');
    specificFields.forEach(field => {
      field.style.display = 'none';
    });

    // Show relevant fields based on type
    const targetFields = document.getElementById(type + '-fields');
    if (targetFields) {
      targetFields.style.display = 'block';
    }

    // Scroll to top of modal
    modal.scrollTop = 0;
  }

  // Handle form submission
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      // Get form data
      const formData = new FormData(form);
      const data = Object.fromEntries(formData.entries());

      // Validate required fields
      if (!data.name || !data.email || !data.phone) {
        showNotification('必須項目を入力してください。', 'error');
        return;
      }

      if (!data.privacy_policy) {
        showNotification('個人情報の取り扱いについて同意してください。', 'error');
        return;
      }

      // Validate email
      if (!isValidEmail(data.email)) {
        showNotification('有効なメールアドレスを入力してください。', 'error');
        return;
      }

      // Simulate form submission
      const typeNames = {
        'musician': '演奏者',
        'food': '飲食出店',
        'goods': 'グッズ販売',
        'volunteer': 'ボランティア'
      };

      const typeName = typeNames[data.type] || '参加者';
      showNotification(`${typeName}としての申し込みを受け付けました。後日ご連絡いたします。`, 'success');

      // Reset form and close modal
      form.reset();
      closeModal();
    });
  }
}

// Initialize recruitment functionality
document.addEventListener('DOMContentLoaded', function () {
  initRecruitment();
});
