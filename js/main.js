/* ========================================
   CANDID MAGIC - Main JavaScript
   ======================================== */

// DOM Elements
const navbar = document.querySelector('.navbar');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const scrollIndicator = document.querySelector('.scroll-indicator');

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
  if (window.scrollY > 100) {
    navbar.classList.add('scrolled');
    if (scrollIndicator) scrollIndicator.style.display = 'none';
  } else {
    navbar.classList.remove('scrolled');
    if (scrollIndicator && window.innerWidth > 768) scrollIndicator.style.display = 'block';
  }
});

// Mobile Menu Toggle
if (hamburger) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
  });
}

// Close mobile menu on link click
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
  });
});

// Smooth Scroll for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href !== '#') {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    }
  });
});

// Fade In Animation on Scroll
const fadeElements = document.querySelectorAll('.fade-in');

const fadeInOnScroll = () => {
  fadeElements.forEach(element => {
    const elementTop = element.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    
    if (elementTop < windowHeight - 100) {
      element.classList.add('visible');
    }
  });
};

window.addEventListener('scroll', fadeInOnScroll);
fadeInOnScroll(); // Check on initial load

// Testimonial Slider
const testimonialSlider = document.querySelector('.testimonial-slider');
if (testimonialSlider) {
  const testimonials = testimonialSlider.querySelectorAll('.testimonial-item');
  const dots = document.querySelectorAll('.testimonial-dot');
  let currentTestimonial = 0;
  
  const showTestimonial = (index) => {
    testimonials.forEach((testimonial, i) => {
      testimonial.style.display = i === index ? 'block' : 'none';
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
    });
  };
  
  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      currentTestimonial = index;
      showTestimonial(currentTestimonial);
    });
  });
  
  // Auto-rotate testimonials
  setInterval(() => {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    showTestimonial(currentTestimonial);
  }, 5000);
  
  showTestimonial(0); // Initialize
}

// Form Validation
const contactForm = document.querySelector('#contact-form, #booking-form');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    let isValid = true;
    const requiredFields = contactForm.querySelectorAll('[required]');
    
    requiredFields.forEach(field => {
      const errorElement = field.nextElementSibling;
      
      if (!field.value.trim()) {
        field.classList.add('error');
        if (errorElement && errorElement.classList.contains('form-error')) {
          errorElement.style.display = 'block';
        }
        isValid = false;
      } else {
        field.classList.remove('error');
        if (errorElement && errorElement.classList.contains('form-error')) {
          errorElement.style.display = 'none';
        }
        
        // Email validation
        if (field.type === 'email' && field.value) {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRegex.test(field.value)) {
            field.classList.add('error');
            if (errorElement && errorElement.classList.contains('form-error')) {
              errorElement.textContent = 'Please enter a valid email address';
              errorElement.style.display = 'block';
            }
            isValid = false;
          }
        }
      }
    });
    
    if (isValid) {
      // Show success message
      const successMessage = contactForm.querySelector('.form-success');
      if (successMessage) {
        successMessage.classList.add('show');
        setTimeout(() => {
          successMessage.classList.remove('show');
        }, 5000);
      }
      
      // Reset form
      contactForm.reset();
      
      // In production, you would send the form data to a server here
      console.log('Form submitted successfully!');
    }
  });
  
  // Remove error on input
  contactForm.querySelectorAll('.form-input, .form-select, .form-textarea').forEach(field => {
    field.addEventListener('input', () => {
      field.classList.remove('error');
      const errorElement = field.nextElementSibling;
      if (errorElement && errorElement.classList.contains('form-error')) {
        errorElement.style.display = 'none';
      }
    });
  });
}

// FAQ Accordion
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
  const question = item.querySelector('.faq-question');
  if (question) {
    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close all other items
      faqItems.forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove('active');
        }
      });
      
      // Toggle current item
      item.classList.toggle('active', !isActive);
    });
  }
});

// Image Lazy Loading
const lazyImages = document.querySelectorAll('img[data-src]');

const loadLazyImage = (image) => {
  const src = image.getAttribute('data-src');
  if (src) {
    image.src = src;
    image.removeAttribute('data-src');
  }
};

if ('IntersectionObserver' in window) {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        loadLazyImage(entry.target);
        observer.unobserve(entry.target);
      }
    });
  });
  
  lazyImages.forEach(image => imageObserver.observe(image));
} else {
  // Fallback for browsers that don't support IntersectionObserver
  lazyImages.forEach(loadLazyImage);
}

// Filter functionality for portfolio page
const filterButtons = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

if (filterButtons.length > 0) {
  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Update active button
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      
      const filterValue = button.getAttribute('data-filter');
      
      galleryItems.forEach(item => {
        if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
          item.style.display = 'block';
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          }, 50);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.8)';
          setTimeout(() => {
            item.style.display = 'none';
          }, 300);
        }
      });
    });
  });
}

// Lightbox functionality for portfolio
const lightbox = document.querySelector('.lightbox');
const lightboxContent = document.querySelector('.lightbox-content img, .lightbox-content video');
const lightboxClose = document.querySelector('.lightbox-close');
const lightboxPrev = document.querySelector('.lightbox-prev');
const lightboxNext = document.querySelector('.lightbox-next');
const lightboxInfo = document.querySelector('.lightbox-info');

let currentIndex = 0;
let visibleItems = [];

if (lightbox && galleryItems.length > 0) {
  galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => {
      visibleItems = Array.from(galleryItems).filter(i => i.style.display !== 'none');
      currentIndex = visibleItems.indexOf(item);
      
      const img = item.querySelector('img');
      const title = item.querySelector('h3')?.textContent || '';
      const category = item.querySelector('p')?.textContent || '';
      
      if (img) {
        lightboxContent.src = img.src;
        lightboxContent.alt = title;
        
        if (lightboxInfo) {
          lightboxInfo.innerHTML = `
            <h3>${title}</h3>
            <p>${category}</p>
          `;
        }
        
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });
  
  const closeLightbox = () => {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  };
  
  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }
  
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });
  
  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    
    if (e.key === 'Escape') {
      closeLightbox();
    } else if (e.key === 'ArrowLeft' && lightboxPrev) {
      navigateLightbox(-1);
    } else if (e.key === 'ArrowRight' && lightboxNext) {
      navigateLightbox(1);
    }
  });
  
  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', () => navigateLightbox(-1));
  }
  
  if (lightboxNext) {
    lightboxNext.addEventListener('click', () => navigateLightbox(1));
  }
}

const navigateLightbox = (direction) => {
  if (visibleItems.length === 0) return;
  
  currentIndex = (currentIndex + direction + visibleItems.length) % visibleItems.length;
  const currentItem = visibleItems[currentIndex];
  
  const img = currentItem.querySelector('img');
  const title = currentItem.querySelector('h3')?.textContent || '';
  const category = currentItem.querySelector('p')?.textContent || '';
  
  if (img && lightboxContent) {
    lightboxContent.style.opacity = '0';
    setTimeout(() => {
      lightboxContent.src = img.src;
      lightboxContent.alt = title;
      lightboxContent.style.opacity = '1';
    }, 200);
    
    if (lightboxInfo) {
      lightboxInfo.innerHTML = `
        <h3>${title}</h3>
        <p>${category}</p>
      `;
    }
  }
};

// Counter animation for experience section
const counters = document.querySelectorAll('.experience-number');

const animateCounter = (counter) => {
  const target = parseInt(counter.getAttribute('data-target'));
  const duration = 2000;
  const increment = target / (duration / 16);
  let current = 0;
  
  const updateCounter = () => {
    current += increment;
    if (current < target) {
      counter.textContent = Math.floor(current) + '+';
      requestAnimationFrame(updateCounter);
    } else {
      counter.textContent = target + '+';
    }
  };
  
  updateCounter();
};

// Trigger counter animation when in view
if (counters.length > 0 && 'IntersectionObserver' in window) {
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  
  counters.forEach(counter => counterObserver.observe(counter));
}

// Video background handler
const heroVideo = document.querySelector('.hero-video');
if (heroVideo) {
  heroVideo.addEventListener('loadedmetadata', () => {
    heroVideo.play();
  });
  
  heroVideo.addEventListener('error', () => {
    // Fallback if video fails to load
    heroVideo.style.display = 'none';
    const hero = document.querySelector('.hero');
    if (hero) {
      hero.style.backgroundImage = 'url(images/hero-fallback.jpg)';
      hero.style.backgroundSize = 'cover';
      hero.style.backgroundPosition = 'center';
    }
  });
}

// Active navigation link based on current page
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach(link => {
  const href = link.getAttribute('href');
  if (href === currentPage) {
    link.classList.add('active');
  }
});

// Console greeting
console.log('%c🎉 Welcome to Candid Magic!', 'color: #B76E79; font-size: 20px; font-weight: bold;');
console.log('%cCapturing your special moments with elegance and style.', 'color: #36454F; font-size: 14px;');
