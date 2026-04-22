/**
 * RevoTap Landing Page Scripts
 * Handles scroll animations and button interactions
 */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
  initScrollAnimations();
  initSmoothScroll();
  initButtonEffects();
});

/**
 * Initialize Intersection Observer for fade-in animations
 * Elements with .fade-in class will animate when they enter the viewport
 */
function initScrollAnimations() {
  const fadeElements = document.querySelectorAll('.fade-in');
  
  // Check if IntersectionObserver is supported
  if (!('IntersectionObserver' in window)) {
    // Fallback: show all elements immediately
    fadeElements.forEach(el => el.classList.add('visible'));
    return;
  }

  const observerOptions = {
    root: null, // viewport
    rootMargin: '0px',
    threshold: 0.1 // trigger when 10% of element is visible
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Add staggered delay based on element index within its parent
        const parent = entry.target.parentElement;
        const siblings = parent.querySelectorAll('.fade-in');
        const index = Array.from(siblings).indexOf(entry.target);
        
        // Apply delay for staggered animation effect
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, index * 100);
        
        // Stop observing once animated
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all fade-in elements
  fadeElements.forEach(el => observer.observe(el));
}

/**
 * Initialize smooth scrolling for anchor links
 * Handles navigation to sections when clicking buttons/links
 */
function initSmoothScroll() {
  const anchors = document.querySelectorAll('a[href^="#"]');
  
  anchors.forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      
      // Skip if href is just "#"
      if (href === '#') return;
      
      const target = document.querySelector(href);
      
      if (target) {
        e.preventDefault();
        
        // Calculate offset for fixed navigation
        const navHeight = document.querySelector('.nav').offsetHeight;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

/**
 * Initialize button click effects
 * Adds ripple/press effect on button clicks
 */
function initButtonEffects() {
  const buttons = document.querySelectorAll('.btn');
  
  buttons.forEach(button => {
    // Add press effect
    button.addEventListener('mousedown', () => {
      button.style.transform = 'scale(0.98)';
    });
    
    button.addEventListener('mouseup', () => {
      button.style.transform = '';
    });
    
    button.addEventListener('mouseleave', () => {
      button.style.transform = '';
    });
    
    // Touch support for mobile
    button.addEventListener('touchstart', () => {
      button.style.transform = 'scale(0.98)';
    }, { passive: true });
    
    button.addEventListener('touchend', () => {
      button.style.transform = '';
    }, { passive: true });
  });
}

/**
 * Optional: Add scroll-based navigation highlight
 * Highlights current section in navigation
 */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  
  window.addEventListener('scroll', () => {
    const scrollPosition = window.scrollY + 100;
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');
      
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        // Current section is active
        document.querySelectorAll('.nav a').forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, { passive: true });
}
