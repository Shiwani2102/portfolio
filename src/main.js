
document.addEventListener('DOMContentLoaded', () => {
  // -------------------------------------------------------------------------
  // 1. Custom Cursor Engine
  // -------------------------------------------------------------------------
  const cursorOuter = document.getElementById('customCursor');
  const cursorInner = document.getElementById('customCursorDot');
  
  if (cursorOuter && cursorInner) {
    let mouseX = 0, mouseY = 0;
    let outerX = 0, outerY = 0;
    
    // Show cursor when mouse moves
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      cursorInner.style.left = `${mouseX}px`;
      cursorInner.style.top = `${mouseY}px`;
      
      // Make cursor visible on first move
      if (cursorOuter.style.opacity === '0' || cursorOuter.style.opacity === '') {
        cursorOuter.style.opacity = '1';
        cursorInner.style.opacity = '1';
      }
    });

    // Smooth outer cursor follow (damping)
    const renderCursor = () => {
      const dx = mouseX - outerX;
      const dy = mouseY - outerY;
      outerX += dx * 0.15;
      outerY += dy * 0.15;
      
      cursorOuter.style.left = `${outerX}px`;
      cursorOuter.style.top = `${outerY}px`;
      
      requestAnimationFrame(renderCursor);
    };
    renderCursor();
    
    // Hover scale effects for interactive elements
    const hoverElements = document.querySelectorAll('a, button, input, textarea, .project-card, .timeline-content, .copy-btn, .social-icon');
    hoverElements.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursorOuter.classList.add('hovered');
        cursorInner.classList.add('hovered');
      });
      el.addEventListener('mouseleave', () => {
        cursorOuter.classList.remove('hovered');
        cursorInner.classList.remove('hovered');
      });
    });

    // Hide cursor when leaving window
    document.addEventListener('mouseleave', () => {
      cursorOuter.style.opacity = '0';
      cursorInner.style.opacity = '0';
    });
  }

  // -------------------------------------------------------------------------
  // 2. Typewriter Effect
  // -------------------------------------------------------------------------
  const typewriterText = document.getElementById('typewriter');
  if (typewriterText) {
    const words = [
      "B.Tech IT Student", 
      "Software Developer", 
      "Python Programmer", 
      "Problem Solver"
    ];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    const type = () => {
      const currentWord = words[wordIndex];
      if (isDeleting) {
        typewriterText.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 50; // Deleting is faster
      } else {
        typewriterText.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 150; // Typing speed
      }

      if (!isDeleting && charIndex === currentWord.length) {
        // Pause at completion
        isDeleting = true;
        typeSpeed = 1500; 
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typeSpeed = 500; // Pause before typing next word
      }

      setTimeout(type, typeSpeed);
    };

    setTimeout(type, 1000);
  }

  // -------------------------------------------------------------------------
  // 3. Theme Toggle (Dark / Light)
  // -------------------------------------------------------------------------
  const themeToggle = document.getElementById('themeToggle');
  const activeTheme = localStorage.getItem('theme') || 'dark';
  
  // Set default theme
  document.documentElement.setAttribute('data-theme', activeTheme);
  updateThemeIcon(activeTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
      updateThemeIcon(newTheme);
    });
  }

  function updateThemeIcon(theme) {
    if (!themeToggle) return;
    const icon = themeToggle.querySelector('i');
    if (theme === 'light') {
      icon.className = 'fa-solid fa-sun';
      icon.style.color = '#eab308'; // Gold color sun
    } else {
      icon.className = 'fa-solid fa-moon';
      icon.style.color = ''; // Default styles
    }
  }

  // -------------------------------------------------------------------------
  // 4. Mobile Hamburger Drawer
  // -------------------------------------------------------------------------
  const menuHamburger = document.getElementById('menuHamburger');
  const navMenu = document.getElementById('navMenu');
  
  if (menuHamburger && navMenu) {
    menuHamburger.addEventListener('click', () => {
      menuHamburger.classList.toggle('active');
      navMenu.classList.toggle('mobile-open');
    });

    // Close menu when links are clicked
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuHamburger.classList.remove('active');
        navMenu.classList.remove('mobile-open');
      });
    });
  }

  // -------------------------------------------------------------------------
  // 5. Sticky Navbar & Active Navigation Highlight
  // -------------------------------------------------------------------------
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    // Scroll Shrink Navbar
    if (window.scrollY > 50) {
      navbar.classList.add('shrunk');
    } else {
      navbar.classList.remove('shrunk');
    }

    // Dynamic Navigation Active Highlight
    let currentSectionId = '';
    sections.forEach(sec => {
      const secTop = sec.offsetTop - 100;
      const secHeight = sec.offsetHeight;
      if (window.scrollY >= secTop && window.scrollY < secTop + secHeight) {
        currentSectionId = sec.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  });

  // -------------------------------------------------------------------------
  // 6. Scroll Reveal Engine & Stats Counter Animation
  // -------------------------------------------------------------------------
  const animatedElements = document.querySelectorAll('.scroll-anim');
  const skillsCardSection = document.querySelectorAll('.skill-category-card');
  let countersAnimated = false;

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        
        // Trigger Skills progress bar filling
        if (entry.target.classList.contains('skill-category-card')) {
          entry.target.classList.add('animate-skills');
        }
        
        // Trigger Stats Counter Animation (only once)
        if (entry.target.id === 'aboutBio' && !countersAnimated) {
          animateCounters();
          countersAnimated = true;
        }
        
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  animatedElements.forEach(el => revealObserver.observe(el));
  skillsCardSection.forEach(card => revealObserver.observe(card));

  function animateCounters() {
    const counterElements = document.querySelectorAll('.stat-num');
    counterElements.forEach(counter => {
      const targetVal = parseFloat(counter.getAttribute('data-val'));
      const isInteger = Number.isInteger(targetVal);
      const duration = 2000; // 2 seconds
      const startTime = performance.now();

      const updateCount = (currentTime) => {
        const elapsedTime = currentTime - startTime;
        const progress = Math.min(elapsedTime / duration, 1);
        
        // Easing function (easeOutQuad)
        const easeVal = progress * (2 - progress);
        const currentVal = easeVal * targetVal;

        if (isInteger) {
          counter.textContent = Math.floor(currentVal);
        } else {
          // Keep two decimal places
          counter.textContent = currentVal.toFixed(2);
        }

        if (progress < 1) {
          requestAnimationFrame(updateCount);
        } else {
          // Final exact value
          counter.textContent = isInteger ? targetVal : targetVal.toFixed(2);
        }
      };

      requestAnimationFrame(updateCount);
    });
  }

  // -------------------------------------------------------------------------
  // 7. Projects Filtering
  // -------------------------------------------------------------------------
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active class on filter buttons
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterVal = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        
        // Apply smooth scale fade filter
        card.style.opacity = '0';
        card.style.transform = 'scale(0.9) translateY(15px)';

        setTimeout(() => {
          if (filterVal === 'all' || category === filterVal) {
            card.classList.remove('filtered-out');
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'scale(1) translateY(0)';
            }, 50);
          } else {
            card.classList.add('filtered-out');
          }
        }, 300);
      });
    });
  });

  // -------------------------------------------------------------------------
  // 8. Clipboard Contact Copy Utility
  // -------------------------------------------------------------------------
  const copyButtons = document.querySelectorAll('.copy-btn');
  copyButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const copyVal = btn.getAttribute('data-copy');
      
      navigator.clipboard.writeText(copyVal).then(() => {
        // Successful copy UI update
        const originalIcon = btn.innerHTML;
        btn.innerHTML = '<i class="fa-solid fa-check" style="color: var(--accent-secondary)"></i>';
        
        // Temporary tooltip style response
        btn.style.transform = 'scale(1.2)';
        
        setTimeout(() => {
          btn.innerHTML = originalIcon;
          btn.style.transform = '';
        }, 2000);
      }).catch(err => {
        console.error('Failed to copy: ', err);
      });
    });
  });

  // -------------------------------------------------------------------------
  // 9. Contact Form Simulation
  // -------------------------------------------------------------------------
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  const btnSubmitForm = document.getElementById('btnSubmitForm');

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Update button UI to loading state
      const btnOriginalContent = btnSubmitForm.innerHTML;
      btnSubmitForm.innerHTML = '<span>Sending Message...</span> <i class="fa-solid fa-circle-notch fa-spin"></i>';
      btnSubmitForm.disabled = true;
      formStatus.className = 'form-status';
      formStatus.textContent = '';

      // Extract details
      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;

      // Simulate API submit delay (1.5 seconds)
      setTimeout(() => {
        // Verification / Validation check
        if (name && email) {
          formStatus.textContent = `Thank you, ${name}! Your message has been sent successfully.`;
          formStatus.classList.add('success');
          contactForm.reset();
        } else {
          formStatus.textContent = 'Oops! Please fill in all fields before sending.';
          formStatus.classList.add('error');
        }

        // Reset button state
        btnSubmitForm.innerHTML = btnOriginalContent;
        btnSubmitForm.disabled = false;
        
        // Clear status text after 5 seconds
        setTimeout(() => {
          formStatus.style.opacity = '0';
          setTimeout(() => {
            formStatus.textContent = '';
            formStatus.style.opacity = '1';
          }, 300);
        }, 5000);

      }, 1500);
    });
  }
});
