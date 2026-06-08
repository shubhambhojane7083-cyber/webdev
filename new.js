(function () {
  const WHATSAPP_PHONE = "917083821426";
  const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_PHONE}`;

  const packageMessages = {
    landing: `Hello Shubham,

I am interested in your Landing Page Package (₹3,000+).

My Name:
Business Name:
Mobile Number:
Project Details:

Please contact me regarding this package.`,
    business: `Hello Shubham,

I am interested in your Business Website Package (₹8,000+).

My Name:
Business Name:
Mobile Number:
Project Details:

Please contact me regarding this package.`,
    premium: `Hello Shubham,

I am interested in your Premium Website Package (₹15,000+).

My Name:
Business Name:
Mobile Number:
Project Details:

Please contact me regarding this package.`
  };

  const ctaMessages = {
    hero: `Hello Shubham,

I would like to get a free website audit for my business.

My Name:
Business Name:
Mobile Number:
Project Details:

Please contact me.`,
    services: `Hello Shubham,

I want to discuss a website project.

Service Required:
My Name:
Business Name:
Mobile Number:
Project Details:

Please contact me regarding this project.`,
    pricing: `Hello Shubham,

I want to learn more about your website packages and pricing.

Package:
My Name:
Business Name:
Mobile Number:
Project Details:

Please contact me.`,
    portfolio: `Hello Shubham,

I saw your portfolio and want to build a similar website for my business.

My Name:
Business Name:
Mobile Number:
Reference/Project Details:

Please contact me.`,
    faq: `Hello Shubham,

I have questions about your website services.

My Name:
Mobile Number:
Question:

Please contact me.`,
    contact: `Hello Shubham,

I want to chat about my website project.

My Name:
Business Name:
Mobile Number:
Project Details:

Please contact me.`,
    quickChat: `Hello Shubham,

I'm looking for a professional website solution. Can you help?`
  };

  function whatsappUrl(message) {
    if (!message) {
      return WHATSAPP_BASE_URL;
    }
    return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
  }

  function redirectToWhatsApp(message) {
    window.location.href = whatsappUrl(message);
  }

  function bindWhatsAppAction(element, message) {
    const url = whatsappUrl(message);
    if (element.tagName.toLowerCase() === "a") {
      element.setAttribute("href", url);
      element.setAttribute("rel", "noopener");
      element.setAttribute("target", "_blank");
      return;
    }
    element.addEventListener("click", function () {
      redirectToWhatsApp(message);
    });
  }

  function getFormValue(formData, names) {
    for (const name of names) {
      const value = formData.get(name);
      if (typeof value === "string" && value.trim()) {
        return value.trim();
      }
    }
    return "";
  }

  function contactFormMessage(form) {
    const formData = new FormData(form);
    const name = getFormValue(formData, ["name", "Name"]);
    const mobile = getFormValue(formData, ["mobile", "mobile_number", "phone", "Mobile Number"]);
    const business = getFormValue(formData, ["business", "business_name", "Business Name"]);
    const service = getFormValue(formData, ["service", "service_required", "Service Required"]);
    const details = getFormValue(formData, ["details", "project_details", "Project Details"]);

    return `Hello Shubham,

I have a website project inquiry.

Name: ${name}
Mobile: ${mobile}
Business: ${business}
Service Required: ${service}
Project Details: ${details}

Please contact me with a quote and proposal.`;
  }

  function bindContactForm(form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const message = contactFormMessage(form);
      redirectToWhatsApp(message);
    });
  }

  // Initialize all WhatsApp actions
  function init() {
    // Bind CTA links
    document.querySelectorAll('[data-wa-cta]').forEach(function (element) {
      const ctaType = element.getAttribute('data-wa-cta');
      const message = ctaMessages[ctaType] || ctaMessages.quickChat;
      bindWhatsAppAction(element, message);
    });

    // Bind package links
    document.querySelectorAll('[data-wa-package]').forEach(function (element) {
      const packageType = element.getAttribute('data-wa-package');
      const message = packageMessages[packageType] || ctaMessages.quickChat;
      bindWhatsAppAction(element, message);
    });

    // Bind direct WhatsApp links
    document.querySelectorAll('[data-wa-direct]').forEach(function (element) {
      bindWhatsAppAction(element, ctaMessages.quickChat);
    });

    // Bind contact form
    const contactForm = document.querySelector('[data-wa-contact-form]');
    if (contactForm) {
      bindContactForm(contactForm);
    }

    // Initialize FAQ accordion
    initializeFAQ();
    
    // Initialize smooth scroll offset
    initializeSmoothScroll();
    
    // Initialize form validation
    initializeFormValidation();
  }

  // FAQ Accordion functionality
  function initializeFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(function (item) {
      const header = item.querySelector('.faq-header');
      if (header) {
        header.addEventListener('click', function () {
          // Close other items
          faqItems.forEach(function (otherItem) {
            if (otherItem !== item && otherItem.classList.contains('active')) {
              otherItem.classList.remove('active');
            }
          });
          // Toggle current item
          item.classList.toggle('active');
        });
      }
    });
  }

  // Smooth scroll with offset
  function initializeSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#' || href === '#top') return;
        
        // Only handle internal navigation links, not WhatsApp links
        if (this.hasAttribute('data-wa-cta') || 
            this.hasAttribute('data-wa-package') || 
            this.hasAttribute('data-wa-direct')) {
          return;
        }

        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }

  // Form validation
  function initializeFormValidation() {
    const form = document.querySelector('[data-wa-contact-form]');
    if (!form) return;

    const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
    
    inputs.forEach(function (input) {
      input.addEventListener('blur', function () {
        validateField(this);
      });
      
      input.addEventListener('input', function () {
        if (this.classList.contains('error')) {
          validateField(this);
        }
      });
    });
  }

  function validateField(field) {
    if (!field.value.trim()) {
      field.classList.add('error');
      return false;
    }
    
    if (field.type === 'tel' || field.name === 'mobile') {
      // Basic phone number validation
      const phoneRegex = /^[0-9+\-\s()]{7,}$/;
      if (!phoneRegex.test(field.value.trim())) {
        field.classList.add('error');
        return false;
      }
    }
    
    field.classList.remove('error');
    return true;
  }

  // Add animation on scroll
  function observeElements() {
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      });

      document.querySelectorAll('.service-card, .pricing-card, .testimonial-card, .faq-item').forEach(function (element) {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'all 0.6s ease-out';
        observer.observe(element);
      });
    }
  }

  // Run initialization when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      init();
      observeElements();
    });
  } else {
    init();
    observeElements();
  }

  // Expose for external use if needed
  window.WhatsAppIntegration = {
    redirectToWhatsApp: redirectToWhatsApp,
    whatsappUrl: whatsappUrl
  };
})();