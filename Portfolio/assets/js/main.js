/**
* Template Name: iPortfolio
* Template URL: https://bootstrapmade.com/iportfolio-bootstrap-portfolio-websites-template/
* Updated: Jun 29 2024 with Bootstrap v5.3.3
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

//const { type } = require("express/lib/response");

(function () {
  "use strict";

  /**
   * Header toggle
   */
  const headerToggleBtn = document.querySelector('.header-toggle');

  function headerToggle() {
    document.querySelector('#header').classList.toggle('header-show');
    headerToggleBtn.classList.toggle('bi-list');
    headerToggleBtn.classList.toggle('bi-x');
  }
  headerToggleBtn.addEventListener('click', headerToggle);

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.header-show')) {
        headerToggle();
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  tsParticles.load("particles-js", {
    particles: {
      number: {
        value: 207,
        density: {
          enable: true,
          area: 800
        }
      },
      color: {
        value: ["#ff6a00", "#ffcc00", "#ffffff"], // Neon orange, yellow, and white
        animation: {
          enable: true,
          speed: 20,
          sync: false
        }
      },
      shape: {
        type: "circle"
      },
      opacity: {
        value: 0.2,
        random: true
      },
      size: {
        value: 3,
        random: true
      },
      links: {
        enable: true,
        color: "#fff700",
        opacity: 1,
        width: 2
      },
      move: {
        enable: true,
        speed: 3,
        direction: "none",
        random: true,
        straight: false,
        outMode: "out"
      }
    },
    interactivity: {
      detectsOn: "canvas",
      events: {
        onHover: {
          enable: false,
          mode: "repulse"
        },
        onClick: {
          enable: false,
          mode: "push"
        }
      },
      modes: {
        repulse: {
          distance: 100,
          duration: 0.4
        },
        push: {
          quantity: 4
        }
      }
    },
    retina_detect: true
  });
  

    document.addEventListener('DOMContentLoaded', function () {
      // Lottie animation configuration
      var animation = bodymovin.loadAnimation({
        container: document.getElementById('lottie-loader'), // Where to render the animation
        renderer: 'svg', // Animation format
        loop: true, // Set to true if you want it to loop
        autoplay: true, // Automatically start the animation
        path: 'Portfolio/assets/lottie/loader.json' // Path to the JSON file
      });
    
      // Optional: Hide the preloader after the page content has fully loaded
      window.addEventListener('load', function () {
        document.getElementById('preloader').style.display = 'none';
      });
    });
    

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);

  /**
   * Init typed.js
   */
  const selectTyped = document.querySelector('.typed');
  if (selectTyped) {
    let typed_strings = selectTyped.getAttribute('data-typed-items');
    typed_strings = typed_strings.split(',');
    new Typed('.typed', {
      strings: typed_strings,
      loop: true,
      typeSpeed: 90,
      backSpeed: 50,
      backDelay: 2000
    });
  }

  /**
   * Initiate Pure Counter
   */
  new PureCounter();

  /**
   * Animate the skills items on reveal
   */
  let skillsAnimation = document.querySelectorAll('.skills-animation');
  skillsAnimation.forEach((item) => {
    new Waypoint({
      element: item,
      offset: '80%',
      handler: function (direction) {
        let progress = item.querySelectorAll('.progress .progress-bar');
        progress.forEach(el => {
          el.style.width = el.getAttribute('aria-valuenow') + '%';
        });
      }
    });
  });

  /**
   * Initiate glightbox
   */
  const glightbox = GLightbox({
    selector: '.glightbox',
    startAt: 0,
  });
  

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function (swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

  /**
   * Correct scrolling position upon page load for URLs containing hash links.
   */
  window.addEventListener('load', function (e) {
    if (window.location.hash) {
      if (document.querySelector(window.location.hash)) {
        setTimeout(() => {
          let section = document.querySelector(window.location.hash);
          let scrollMarginTop = getComputedStyle(section).scrollMarginTop;
          window.scrollTo({
            top: section.offsetTop - parseInt(scrollMarginTop),
            behavior: 'smooth'
          });
        }, 100);
      }
    }
  });

  /**
   * Navmenu Scrollspy
   */
  let navmenulinks = document.querySelectorAll('.navmenu a');

  function navmenuScrollspy() {
    navmenulinks.forEach(navmenulink => {
      if (!navmenulink.hash) return;
      let section = document.querySelector(navmenulink.hash);
      if (!section) return;
      let position = window.scrollY + 200;
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        document.querySelectorAll('.navmenu a.active').forEach(link => link.classList.remove('active'));
        navmenulink.classList.add('active');
      } else {
        navmenulink.classList.remove('active');
      }
    })
  }
  window.addEventListener('load', navmenuScrollspy);
  document.addEventListener('scroll', navmenuScrollspy);

  

  $(document).ready(function() {
    const form = $("#contact-form");  
    const loading = $(".loading");  
    const errorMessage = $(".error-message");  
    const successMessage = $(".sent-message");  
    const submitButton = $("#submit-button"); 
  
    form.submit(function(event) {
      event.preventDefault();  // Prevent the default form submission

      // Disable the submit button to prevent multiple submissions
      submitButton.prop("disabled", true); 

      // Serialize the form data
      const formData = form.serialize();  

      // Hide all messages at the beginning of the request
      successMessage.hide();  
      errorMessage.hide();    
      loading.show();  

      // Start the AJAX request
      $.ajax({
        url: "Portfolio/assets/php/email.php",  
        method: "POST",  
        data: formData,  
        dataType: "json",  // Expect JSON response
        success: function(response) {
          loading.hide();  // Hide the loading spinner when done

          // Check if the response status is success
          if (response.status === "success") {
            
            errorMessage.hide(); 
            form[0].reset();  // Reset the form (clear the fields)
            
            successMessage.text(response.message).show();  
            
            // Hide success message after 5 seconds
            setTimeout(function() {
              successMessage.hide();
            }, 5000);
          } else {
            // If the response status is not success, show the error message
            successMessage.hide();  
            errorMessage.text(response.message || "An error occurred.")
              .show();  // Show error message
          }
        },
        error: function() {
          loading.hide();  
          errorMessage.text("An error occurred while sending the message.")
            .show();  
        },
        complete: function() {
          // Re-enable the submit button after AJAX completes
          submitButton.prop("disabled", false);  
        }
      });
    });
});




  

})();