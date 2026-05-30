document.addEventListener('DOMContentLoaded', () => {
  // === STICKY NAVBAR SCROLL ACTION ===
  const header = document.querySelector('.header-wrapper');
  
  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  
  window.addEventListener('scroll', handleScroll);
  // Run once on load just in case page starts scrolled
  handleScroll();

  // === MOBILE HAMBURGER MENU ===
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link, .nav-cta');

  const toggleMenu = () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    // Prevent scrolling when mobile menu is active
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
  };

  hamburger.addEventListener('click', toggleMenu);

  // Close menu when clicking links
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu.classList.contains('active')) {
        toggleMenu();
      }
    });
  });

  // === SMOOTH ACCORDION TRANSITIONS ===
  const accordionHeaders = document.querySelectorAll('.accordion-header');

  accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const content = item.querySelector('.accordion-content');
      const isActive = item.classList.contains('active');

      // Close all other accordion items
      document.querySelectorAll('.accordion-item').forEach(otherItem => {
        if (otherItem !== item && otherItem.classList.contains('active')) {
          otherItem.classList.remove('active');
          const otherContent = otherItem.querySelector('.accordion-content');
          otherContent.style.maxHeight = null;
        }
      });

      // Toggle current accordion item
      if (isActive) {
        item.classList.remove('active');
        content.style.maxHeight = null;
      } else {
        item.classList.add('active');
        // Set dynamic height based on scrollHeight for ultra smooth sliding transition
        content.style.maxHeight = content.scrollHeight + 'px';
      }
    });
  });

  // Pre-open the first accordion item (Consultation) on load
  const firstAccordionItem = document.querySelector('.accordion-item');
  if (firstAccordionItem) {
    firstAccordionItem.classList.add('active');
    const content = firstAccordionItem.querySelector('.accordion-content');
    content.style.maxHeight = content.scrollHeight + 'px';
  }

  // === CONTACT FORM SELECTOR LOGIC ===
  const selectorInputs = document.querySelectorAll('.selector-input');
  const formMessageLabel = document.querySelector('label[for="message"]');
  const formMessageInput = document.getElementById('message');

  selectorInputs.forEach(input => {
    input.addEventListener('change', (e) => {
      if (e.target.value === 'get_a_quote') {
        formMessageLabel.textContent = 'Project Brief & Budget details*';
        formMessageInput.placeholder = 'Please tell us about your project requirements, scope, target audience, timeline, and estimated budget...';
      } else {
        formMessageLabel.textContent = 'Message*';
        formMessageInput.placeholder = 'Message';
      }
    });
  });

  // === CONTACT FORM INTERACTION AND SUBMISSION ===
  const contactForm = document.getElementById('agency-contact-form');
  const successOverlay = document.getElementById('form-success-overlay');
  const closeSuccessBtn = document.getElementById('close-success-btn');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Simple Client-side Validation check
      const nameVal = document.getElementById('name').value.trim();
      const emailVal = document.getElementById('email').value.trim();
      const messageVal = document.getElementById('message').value.trim();

      if (!nameVal || !emailVal || !messageVal) {
        alert('Please fill out all required fields marked with *');
        return;
      }

      // Perform a premium simulated form submission sequence
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending Message...';
      submitBtn.style.opacity = '0.7';

      setTimeout(() => {
        // Reset button
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
        submitBtn.style.opacity = '1';

        // Display beautiful visual overlay indicating success
        successOverlay.classList.add('show');
        document.body.style.overflow = 'hidden'; // Stop scrolling
      }, 1500);
    });
  }

  // Close Success Overlay
  if (closeSuccessBtn) {
    closeSuccessBtn.addEventListener('click', () => {
      successOverlay.classList.remove('show');
      document.body.style.overflow = ''; // Restore scrolling
      
      // Reset form fields
      if (contactForm) {
        contactForm.reset();
        // Reset label just in case it was "Get a Quote"
        formMessageLabel.textContent = 'Message*';
        formMessageInput.placeholder = 'Message';
      }
    });
  }

  // === NEWSLETTER SIGNUP SUBMISSION ===
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = newsletterForm.querySelector('input[type="email"]');
      if (emailInput && emailInput.value.trim()) {
        alert(`Thank you for subscribing! We've sent a confirmation to: ${emailInput.value.trim()}`);
        emailInput.value = '';
      }
    });
  }
});
