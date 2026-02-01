document.addEventListener('DOMContentLoaded', function() {
    
    // 🎨 START: LOGIC TO HIGHLIGHT ACTIVE NAV LINK
    const allNavLinks = document.querySelectorAll('.nav-links a');
    const currentPath = window.location.pathname; 
    
    let currentPageFile = currentPath.split('/').pop(); 

    if (currentPageFile === '') {
        currentPageFile = 'index.html';
    }

    allNavLinks.forEach(link => {
        const linkHref = link.getAttribute('href');

        if (linkHref === currentPageFile) {
            link.classList.add('active');
        } else {
            // Ensure no other link retains the active class
            link.classList.remove('active');
        }
    });
    // 🎨 END: LOGIC TO HIGHLIGHT ACTIVE NAV LINK


    // Mobile menu toggle logic (EXISTING CODE)
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    menuToggle.addEventListener("click", () => {
      menuToggle.classList.toggle("active");
      navLinks.classList.toggle("show");
    });

    // --- GSAP ANIMATIONS ---

    // NAV BAR SHADOW EFFECT on scroll (EXISTING CODE)
    gsap.to(".navbar", {
      scrollTrigger: {
        trigger: ".hero",
        start: "bottom top", 
        toggleActions: "play none none reverse",
      },
      backgroundColor: "rgba(255, 255, 255, 1)", 
      boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
      paddingTop: '1rem',
      paddingBottom: '1rem',
      duration: 0.3,
      ease: "power1.out"
    });


    // Hero animations - Smoother easing (EXISTING CODE)
    gsap.from(".hero-text h1", { duration: 1, y: 50, opacity: 0, ease: "power4.out" });
    gsap.from(".hero-text p", { duration: 1, delay: 0.3, y: 50, opacity: 0, ease: "power4.out" });
    gsap.from(".hero-text .btn", { duration: 1, delay: 0.6, y: 30, opacity: 0, ease: "power4.out" });
    gsap.from(".hero-image img", { duration: 1.2, delay: 0.5, x: 60, opacity: 0, ease: "power3.out" });

    // FEATURED SECTION: Staggered Entrance (EXISTING CODE)
    gsap.from(".featured h2", {
      scrollTrigger: { trigger: ".featured h2", start: "top 90%" },
      y: 30, opacity: 0, duration: 0.8, ease: "power2.out",
    });

    gsap.utils.toArray(".card").forEach((card, i) => {
      gsap.from(card, {
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
        y: 50, 
        opacity: 0,
        duration: 1, 
        delay: i * 0.15,
        ease: "power3.out", 
      });
    });


    // About section fade-in (Keep existing for variety) (EXISTING CODE)
    gsap.from(".about-text", {
      scrollTrigger: { trigger: ".about-text", start: "top 80%" },
      y: 40, opacity: 0, duration: 1
    });
    gsap.from(".about-img img", {
      scrollTrigger: { trigger: ".about-img", start: "top 80%" },
      x: 60, opacity: 0, duration: 1
    });

    // CONCEPT SECTION: Staggered Entrance (EXISTING CODE)
    gsap.from(".concept h2", {
      scrollTrigger: { trigger: ".concept h2", start: "top 90%" },
      y: 40, opacity: 0, duration: 0.9, ease: "power2.out"
    });
    
    gsap.from(".concept-card", {
      scrollTrigger: {
        trigger: ".concept-cards",
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
      opacity: 0,
      y: 60,
      duration: 1,
      stagger: 0.2,
      ease: "power3.out",
    });


    // MOODBOARD SHOWCASE: Staggered 'Zoom' up (EXISTING CODE)
    gsap.from(".moodboards h2", {
      scrollTrigger: { trigger: ".moodboards h2", start: "top 90%" },
      y: 30, opacity: 0, duration: 0.8, ease: "power2.out",
    });

    gsap.utils.toArray(".mood-gallery img").forEach((img, i) => {
      gsap.from(img, {
        scrollTrigger: { trigger: img, start: "top 85%" },
        opacity: 0, 
        scale: 0.95, 
        y: 20, 
        duration: 1.2, 
        delay: i * 0.1,
        ease: "elastic.out(1, 0.5)" 
      });
    });

    // CTA bounce-in (Keep existing) (EXISTING CODE)
    gsap.from(".cta h2, .cta p, .cta .btn", {
      scrollTrigger: { trigger: ".cta", start: "top 85%" },
      y: 40, opacity: 0, stagger: 0.2, duration: 0.8
    });
    
    // About page animations (EXISTING CODE)
    if (document.querySelector('.about-full')) {
      gsap.from('.about-left', {
        scrollTrigger: { trigger: '.about-left', start: 'top 80%' },
        opacity: 0, x: -50, duration: 1
      });
      gsap.from('.about-right img', {
        scrollTrigger: { trigger: '.about-right', start: 'top 80%' },
        opacity: 0, x: 50, stagger: 0.2, duration: 1
      });
      gsap.utils.toArray('.goal-card').forEach((card, i) => {
        gsap.from(card, {
          scrollTrigger: { trigger: card, start: 'top 85%' },
          opacity: 0, y: 40, delay: i * 0.1, duration: 0.8
        });
      });
    }

});



gsap.utils.toArray(".philosophy-mission h2, .philosophy-pillars h2, .philosophy-process h2").forEach((title) => {
  gsap.from(title, {
    scrollTrigger: {
      trigger: title,
      start: "top 90%",
    },
    opacity: 0,
    y: 40,
    duration: 1,
    ease: "power3.out"
  });
});


gsap.from(".mission-inner p", {
  scrollTrigger: {
    trigger: ".mission-inner",
    start: "top 85%",
  },
  opacity: 0,
  y: 30,
  duration: 1,
  stagger: 0.25,
  ease: "power2.out"
});


gsap.from(".pillar-card", {
  scrollTrigger: {
    trigger: ".pillar-grid",
  },
  opacity: 0,
  duration: 1.2,
  stagger: 0.25,
  ease: "power3.out"
});


gsap.from(".step-card", {
  scrollTrigger: {
    trigger: ".process-steps",
    start: "top 80%",
  },
  opacity: 0,
  x: -60,
  duration: 1.3,
  stagger: 0.2,
  ease: "power2.out"
});

gsap.from(".cta", {
  scrollTrigger: {
    trigger: ".cta",
    start: "top 85%",
  },
  opacity: 0,
  scale: 0.9,
  duration: 1.2,
  ease: "power3.out"
});





document.addEventListener('DOMContentLoaded', () => {
        const filterButtons = document.querySelectorAll('.filter-btn');
        const projectGrid = document.querySelector('.project-grid');
        const projectItems = document.querySelectorAll('.project-item');

        // --- Filtering Logic ---
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Update active button state
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');

                const filterCategory = button.getAttribute('data-category');

                projectItems.forEach(item => {
                    const itemCategory = item.getAttribute('data-category');
                    
                    // Hide all items first
                    item.style.opacity = 0;
                    item.style.transform = 'scale(0.9)';
                    item.style.display = 'none';
                    
                    // Use GSAP for a delayed fade-in effect on filtered items
                    if (filterCategory === 'all' || filterCategory === itemCategory) {
                        item.style.display = 'block'; // Make it part of the layout
                        gsap.to(item, {
                            opacity: 1,
                            scale: 1,
                            duration: 0.5,
                            delay: Math.random() * 0.2, // Stagger for dynamic effect
                            ease: 'power2.out'
                        });
                    }
                });
                // Note: The masonry layout adjusts automatically with the display: 'block' / 'none' changes
            });
        });

        // Initial GSAP fade-in for all projects on load
        gsap.from(projectItems, {
            opacity: 0,
            y: 50,
            stagger: 0.1,
            duration: 1,
            ease: "power3.out"
        });

        // Hero Text Fade-In
        gsap.from(".projects-hero .hero-text-content h1, .projects-hero .hero-text-content .tagline", {
            opacity: 0,
            y: 30,
            stagger: 0.3,
            duration: 1.2,
            delay: 0.5,
            ease: "power3.out"
        });
    });




       document.addEventListener('DOMContentLoaded', () => {
        const form = document.getElementById('project-enquiry-form');
        const messageDisplay = document.getElementById('form-message');

        form.addEventListener('submit', function(event) {
            event.preventDefault();
            messageDisplay.textContent = 'Sending...';
            messageDisplay.style.color = '#4f4f4f';

            // Simulate form submission success/failure (in a real app, you would use fetch API here)
            setTimeout(() => {
                // Check if all required fields are filled (basic validation)
                if (form.checkValidity()) {
                    messageDisplay.textContent = 'Thank you! Your message has been sent successfully. We will respond within 48 hours.';
                    messageDisplay.style.color = '#b9d3b0'; // Success color
                    form.reset(); // Clear the form on success
                } else {
                    messageDisplay.textContent = 'Please fill out all required fields marked with (*).';
                    messageDisplay.style.color = '#ff6b6b'; // Error color
                }
            }, 1500);
        });

        // GSAP Animation for Hero Text
        gsap.from(".contact-hero-overlay h1, .contact-hero-overlay .tagline", {
            opacity: 0,
            y: 30,
            stagger: 0.3,
            duration: 1.2,
            delay: 0.5,
            ease: "power3.out"
        });

        // GSAP Animation for form and info boxes
        gsap.registerEffect({
            name: "fadeInUp",
            effect: (targets, config) => {
                return gsap.from(targets, {
                    opacity: 0,
                    y: 50,
                    duration: config.duration || 1,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: targets,
                        start: "top 85%",
                        toggleActions: "play none none none",
                    }
                });
            },
            defaults: { duration: 1 },
            extend: true
        });

        gsap.effects.fadeInUp(".contact-form-container", { delay: 0.2 });
        gsap.effects.fadeInUp(".contact-info-map-container", { delay: 0.4 });
    });