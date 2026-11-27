function loadReviews(lang) {
  if (!lang) lang = localStorage.getItem("lang") || "de";
  // Fetch all reviews regardless of language
  const apiUrl = `${window.location.origin}${BASE_URL}api/reviews`;
  fetch(apiUrl)
    .then(res => {
      if (!res.ok) {
        throw new Error(`HTTP error! Status: ${res.status}`);
      }
      return res.json();
    })
    .then(data => {
      const container = document.getElementById('reviews-container');
      if (!container) return; // Stop if the container isn't on the current page

      container.innerHTML = '';

      if (data.length === 0) {
        // Reset animation, transform, and force centering if no data
        container.style.animation = 'none';
        container.style.transform = 'none';
        container.scrollLeft = 0;
        container.style.width = '100%';
        container.style.display = 'flex';
        container.style.justifyContent = 'center';

        const noReviewsText = (texts && texts[lang] && texts[lang].reviewsNoReviews)
          ? texts[lang].reviewsNoReviews
          : 'Esi pirmais klients, kas atstāj atsauksmi!';

        container.innerHTML = `<p data-key="reviewsNoReviews" style="color:white; text-align:center; width: 100%; margin: 0; padding: 20px 0; white-space: normal;">${noReviewsText}</p>`;
        return;
      }

      // =========================
      // FIXED CAROUSEL LOGIC
      // =========================
      // Reset animation BEFORE rebuilding (IMPORTANT FIX)
      container.style.animation = 'none';
      container.style.width = 'max-content';
      container.style.justifyContent = 'flex-start';

      // Clone the data set to create a seamless loop. 
      // We double it so that the start of the second set is exactly at the 50% mark of the container.
      let allReviews = [...data, ...data];
      
      // If we have very few reviews, double them again to ensure the track exceeds screen width
      if (allReviews.length < 10) {
        allReviews = [...allReviews, ...allReviews];
      }

      allReviews.forEach(review => {
        const div = document.createElement('div');
        div.classList.add('review');

        // Standardize the language code (e.g., "lv" -> "LV").
        // We remove the flag emoji because many desktop browsers render them as letters,
        // which causes redundant text like "LV LV" inside the badge.
        const langCode = (review.lang && typeof review.lang === 'string') ? review.lang.toUpperCase() : '';
        
        const badgeHtml = langCode ? `<span class="review-lang-badge">${langCode}</span>` : '';

        const rating = review.rating || 0;
        const filledStars = '★'.repeat(rating);
        const emptyStars = '☆'.repeat(5 - rating);

        div.innerHTML = `${badgeHtml}<h4><span class="name-emoji">👤</span> ${review.name} <span class="stars">${filledStars}<span class="empty-stars">${emptyStars}</span></span></h4><p>${review.text}</p>`;
        container.appendChild(div);
      });

      // Ensure carousel starts from LEFT (not middle)
      container.scrollLeft = 0;
      container.style.transform = 'translate3d(0, 0, 0)';
      void container.offsetWidth; // Force reflow to ensure styles are applied before measurement

      // =========================
      // SEAMLESS LOOP CALCULATION
      // =========================
      
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          // Calculate duration based on the actual width of half the container
          // (since we are animating to -50%)
          const scrollDistance = container.scrollWidth / 2;
          const pixelsPerSecond = 40;
          const duration = scrollDistance / pixelsPerSecond;

          // Start the infinite scroll. 
          // Using -50% in the CSS keyframe handles the sub-pixel alignment 
          // much better than JS-calculated pixel values on high-refresh monitors.
          container.style.animation = `scroll ${duration}s linear infinite`;
        });
      });
    })
    .catch(error => {
      console.error('Error loading reviews:', error);
    });
}

document.addEventListener("DOMContentLoaded", () => {
  // Initialize reviews on page load
  if (document.getElementById('reviews-container')) {
    loadReviews();
  }

  // =========================
  // STICKY HEADER ON SCROLL
  // =========================
  const headerContainer = document.querySelector('.main-header-container');

if (headerContainer) {
  // Izmantojam 'requestAnimationFrame', lai kods nenoslogotu telefonu un izpildītos plūstoši
  let isScrolling = false;

  window.addEventListener('scroll', () => {
    if (!isScrolling) {
      window.requestAnimationFrame(() => {
        
        // Uz telefoniem (mazākiem ekrāniem) iedodam nedaudz lielāku "atstarpi" (piem. 80px),
        // pirms fons mainās, lai adrešu joslas raustīšanās neizraisa gļukus.
        const scrollTrigger = window.innerWidth < 768 ? 80 : 50;

        if (window.scrollY > scrollTrigger) {
          headerContainer.classList.add('scrolled');
        } else {
          headerContainer.classList.remove('scrolled');
        }
        
        isScrolling = false;
      });
      isScrolling = true;
    }
  });
}

  // =========================
  // SMOOTH SCROLL FOR NAV LINKS
  // =========================
  document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();

      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        const headerOffset = headerContainer ? headerContainer.offsetHeight : 0;
        const elementPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
        const offsetPosition = elementPosition - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth"
        });
      }
    });
  });

  // =========================
  // INTERACTIVE STAR RATING
  // =========================
  const starContainer = document.querySelector('.stars-input');
  const hiddenRatingInput = document.getElementById('reviewRating');

  if (starContainer && hiddenRatingInput) {
    const stars = Array.from(starContainer.children);

    starContainer.addEventListener('click', (e) => {
      if (e.target.tagName === 'SPAN') {
        const ratingValue = parseInt(e.target.dataset.value, 10);
        hiddenRatingInput.value = ratingValue;

        stars.forEach((star, index) => {
          star.classList.toggle('selected', index < ratingValue);
        });
      }
    });
  }

  // =========================
  // ADMIN STATS RESET
  // =========================
  const resetBtn = document.getElementById('reset-stats-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (confirm("Vai tiešām vēlaties dzēst visus statistikas datus? Šo darbību nevar atcelt.")) {
        fetch(`${BASE_URL}api/track-event`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "reset" })
        }).then(() => { // Refresh the page to show zeroed stats
          sessionStorage.setItem('adminPanelReloading', 'true'); // Set flag to prevent logout
          location.reload(); 
        });
      }
    });
  }

  // =========================
  // ANALYTICS & TRACKING
  // =========================

  // Track WhatsApp Clicks
  document.querySelectorAll('.Numberbtn').forEach(btn => {
    btn.addEventListener('click', () => trackEvent('whatsapp_click'));
  });

  // Track Page Views (Services)
  if (document.querySelector('.pakalpojumi')) {
    trackEvent('services_page_view');
  }

  // Track Review Form Submissions
  const reviewForm = document.getElementById('review-form');
  if (reviewForm) {
    reviewForm.addEventListener('submit', () => trackEvent('review_form_submit'));
  }

  // Track Contact Form Submission (The click/attempt)
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', () => trackEvent('contact_form_all'));
  }

  // =========================
  // GALLERY POPUP
  // =========================

  const openBtn = document.getElementById("openGallery");
  const modal = document.getElementById("galleryModal");
  const closeBtn = modal ? modal.querySelector(".close") : null;

  if (modal) document.body.appendChild(modal);

  const toggleModal = (show) => {
    if (!modal) return;
    modal.style.display = show ? "block" : "none";

    if (show) {
      modal.scrollTop = 0;
      document.body.classList.add("modal-open");
      document.documentElement.classList.add("modal-open");
      trackEvent('gallery_open');
    } else {
      document.body.classList.remove("modal-open");
      document.documentElement.classList.remove("modal-open");
    }
  };

  if (openBtn) {
    openBtn.addEventListener("click", () => toggleModal(true));
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", () => toggleModal(false));
  }

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        toggleModal(false);
      }
    });
  }

  // =========================
  // LIGHTBOX (ZOOM)
  // =========================

  const lightbox = document.createElement('div');
  lightbox.id = 'lightbox';
  document.body.appendChild(lightbox);

  const lightboxImg = document.createElement('img');
  lightbox.appendChild(lightboxImg);

  lightbox.addEventListener('click', () => {
    lightbox.style.display = 'none';
  });

  const galleryImages = document.querySelectorAll('.gallery img');
  galleryImages.forEach(img => {
    img.addEventListener('click', () => {
      lightboxImg.src = img.src;
      lightbox.style.display = 'flex';
      trackEvent('project_gallery_image_view');
    });
  });

  // Scroll Depth Tracking
  let scrollFlags = { s50: false, s75: false, s100: false };
  
  // Use a small throttle/delay to prevent immediate firing on page refresh "scroll-snapping"
  let canTrackScroll = false;
  setTimeout(() => { canTrackScroll = true; }, 500);

  window.addEventListener('scroll', () => {
    if (!canTrackScroll) return;

    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight;
    const winHeight = window.innerHeight;
    const scrollableHeight = docHeight - winHeight;

    // If the page is not scrollable, stop here
    if (scrollableHeight <= 0) {
      return;
    }

    const scrollPercent = (scrollTop / scrollableHeight) * 100;

    if (scrollPercent >= 50 && !scrollFlags.s50) {
      trackEvent('scroll_50');
      scrollFlags.s50 = true;
    }
    if (scrollPercent >= 75 && !scrollFlags.s75) {
      trackEvent('scroll_75');
      scrollFlags.s75 = true;
    }
    if (scrollPercent >= 99 && !scrollFlags.s100) {
      trackEvent('scroll_100');
      scrollFlags.s100 = true;
    }
  });

  // =========================
  // COOKIE CONSENT BANNER
  // =========================
  const cookieBanner = document.getElementById('cookie-consent-banner');
  const acceptCookiesBtn = document.getElementById('accept-cookies-btn');
  const declineCookiesBtn = document.getElementById('decline-cookies-btn');

  const hideCookieBanner = () => {
    if (cookieBanner) cookieBanner.style.display = 'none';
  };

  // If navigation is a reload (refresh), clear the flags so banner shows again
  const navEntries = performance.getEntriesByType("navigation");
  if (navEntries.length > 0 && navEntries[0].type === 'reload') {
    sessionStorage.removeItem('cookieConsent');
    sessionStorage.removeItem('cookieConsentTracking');

     if (window.location.pathname.includes('/admin/') && sessionStorage.getItem('adminPanelReloading') !== 'true') {
      window.location.href = BASE_URL + "admin/login?logout=1";
    }
    sessionStorage.removeItem('adminPanelReloading'); 
  }

  // Show banner only if no choice has been made yet
  if (!sessionStorage.getItem('cookieConsent') && cookieBanner) {
    cookieBanner.style.display = 'flex';
  } else {
    hideCookieBanner(); // Hide if already consented/declined
  }

  if (acceptCookiesBtn) {
    acceptCookiesBtn.addEventListener('click', () => {
      sessionStorage.setItem('cookieConsent', 'true');
      sessionStorage.setItem('cookieConsentTracking', 'enabled'); // Enable tracking
      hideCookieBanner();
    });
  }

  if (declineCookiesBtn) {
    declineCookiesBtn.addEventListener('click', () => {
      sessionStorage.setItem('cookieConsent', 'true'); // Still hide the banner
      sessionStorage.setItem('cookieConsentTracking', 'disabled'); // Disable tracking
      hideCookieBanner();
    });
  }

  // =========================
  // ANALYTICS DATE FILTERING
  // =========================
  const statsBody = document.getElementById('stats-body');
  const filterButtons = document.querySelectorAll('#stats-filters .filter-btn');
  let dateRange = "today"; // Initial state

  // Helper Date Functions
  const isSameDay = (d1, d2) => {
    const a = new Date(d1); const b = new Date(d2);
    return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  };
  const isWithinThisWeek = (date) => {
    const now = new Date();
    const startOfWeek = new Date(now.setDate(now.getDate() - now.getDay()));
    return new Date(date) >= startOfWeek;
  };
  const isWithinThisMonth = (date) => {
    const d = new Date(date); const now = new Date();
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  };
  const isWithinLastMonth = (date) => {
    const d = new Date(date); const now = new Date();
    let lastMonth = now.getMonth() - 1; let year = now.getFullYear();
    if (lastMonth < 0) { lastMonth = 11; year--; }
    return d.getMonth() === lastMonth && d.getFullYear() === year;
  };

  function filterByDateRange(data, range) {
    const now = new Date();
    // Note: This logic assumes 'event.date' exists in the data. 
    // If your backend only stores totals, filtering will return empty or all items.
    switch(range) {
      case "all":
        return data;
      case "today":
        return data.filter(event => event.date ? isSameDay(event.date, now) : true);
      case "week":
        return data.filter(event => event.date ? isWithinThisWeek(event.date) : true);
      case "month":
        return data.filter(event => event.date ? isWithinThisMonth(event.date) : true);
      case "lastMonth":
        return data.filter(event => event.date ? isWithinLastMonth(event.date) : true);
      default:
        return data;
    }
  }

  function renderStatsTable() {
    if (!statsBody || !window.rawData) return;
    
    const filteredData = filterByDateRange(window.rawData, dateRange);
    statsBody.innerHTML = '';

    if (filteredData.length === 0) {
      statsBody.innerHTML = '<tr><td colspan="2" style="text-align:center;">Nav datu šajā periodā</td></tr>';
      return;
    }

    filteredData.forEach(s => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${escapeHtml(s.event_name)}</td>
        <td><strong>${s.count}</strong></td>
      `;
      statsBody.appendChild(row);
    });
  }

  function setDateRange(newRange) {
    dateRange = newRange;
    
    // Highlight active filter
    filterButtons.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.range === newRange);
    });

    renderStatsTable();
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  // Initialize listeners and first render
  if (statsBody) {
    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => setDateRange(btn.dataset.range));
    });
    renderStatsTable();
  }

});

function loop(){
    const scene = document.querySelector(".scene");
    // If the scene isn't on this page, stop the animation loop entirely to save resources
    if (!scene) return;

    const data = window.data || {};
    const a = Math.min((Number(data.area) || 0) *2.0, 296);
    const t = Math.min((Number(data.thickness) || 0) *10, 60);

    // Visibility logic
    scene.style.opacity = (a > 0 && t > 0) ? "1" : "0";

    // Use CSS variables for dynamic dimensions on the scene
    scene.style.setProperty('--area-h', a + "px");
    scene.style.setProperty('--thickness-h', t + "px");
    
    requestAnimationFrame(loop);
}

loop();

// Recalculate carousel on window resize to ensure the scroll distance remains pixel-perfect
let resizeTimeout;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimeout);
  resizeTimeout = setTimeout(() => {
    if (document.getElementById('reviews-container')) {
      loadReviews();
    }
  }, 300);
});

// Datu tracking pasākums

function trackEvent(eventName) {
  if (sessionStorage.getItem('cookieConsentTracking') === 'disabled') {
    return;
  }

  const apiUrl = `${window.location.origin}${BASE_URL}api/track-event`;
  fetch(apiUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ event: eventName }),
    keepalive: true // Ensures the request finishes even if the page redirects
  }).catch(() => {}); 
}