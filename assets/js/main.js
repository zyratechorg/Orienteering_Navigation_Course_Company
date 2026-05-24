/* main.js - Core Logic for WildNav Orienteering & Navigation Course Company */

document.addEventListener('DOMContentLoaded', () => {
  // --- 1. CORE THEMING & CONFIGURATION ---
  const htmlElement = document.documentElement;
  const themeToggleBtns = document.querySelectorAll('.theme-toggle');
  const rtlToggleBtns = document.querySelectorAll('.rtl-toggle');
  
  // Initialize Theme (Respect local storage first, then system preference)
  const savedTheme = localStorage.getItem('wildnav-theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
    htmlElement.classList.add('dark-mode');
    updateThemeIcons('dark');
  } else {
    htmlElement.classList.remove('dark-mode');
    updateThemeIcons('light');
  }
  
  // Theme Toggle Event
  themeToggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (htmlElement.classList.contains('dark-mode')) {
        htmlElement.classList.remove('dark-mode');
        localStorage.setItem('wildnav-theme', 'light');
        updateThemeIcons('light');
      } else {
        htmlElement.classList.add('dark-mode');
        localStorage.setItem('wildnav-theme', 'dark');
        updateThemeIcons('dark');
      }
    });
  });
  
  function updateThemeIcons(mode) {
    const icons = document.querySelectorAll('.theme-toggle i');
    icons.forEach(icon => {
      if (mode === 'dark') {
        icon.className = 'fa-solid fa-sun'; // Show sun to switch to light
      } else {
        icon.className = 'fa-solid fa-moon'; // Show moon to switch to dark
      }
    });
  }

  // Initialize RTL (Respect local storage)
  const savedRTL = localStorage.getItem('wildnav-rtl');
  if (savedRTL === 'enabled') {
    htmlElement.setAttribute('dir', 'rtl');
    updateRtlButtons(true);
  } else {
    htmlElement.setAttribute('dir', 'ltr');
    updateRtlButtons(false);
  }
  
  // RTL Toggle Event
  rtlToggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const isCurrentlyRtl = htmlElement.getAttribute('dir') === 'rtl';
      if (isCurrentlyRtl) {
        htmlElement.setAttribute('dir', 'ltr');
        localStorage.setItem('wildnav-rtl', 'disabled');
        updateRtlButtons(false);
      } else {
        htmlElement.setAttribute('dir', 'rtl');
        localStorage.setItem('wildnav-rtl', 'enabled');
        updateRtlButtons(true);
      }
    });
  });
  
  function updateRtlButtons(isRtl) {
    const textElements = document.querySelectorAll('.rtl-text');
    textElements.forEach(el => {
      el.textContent = isRtl ? 'LTR' : 'RTL';
    });
  }

  // --- 2. MOBILE NAVIGATION HAMBURGER SYSTEM ---
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
    });
    
    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }

  // --- 3. HIGHLIGHT ACTIVE NAVIGATION LINK ---
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    const linkPath = link.getAttribute('href');
    if (currentPath.endsWith(linkPath) || (currentPath === '/' && linkPath === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // --- 4. SECURE CLIENT-SIDE VALIDATION SYSTEM ---
  const validatedForms = document.querySelectorAll('.validated-form');
  validatedForms.forEach(form => {
    form.addEventListener('submit', (e) => {
      let isFormValid = true;
      const inputs = form.querySelectorAll('.form-input[required]');
      
      inputs.forEach(input => {
        const group = input.closest('.form-group');
        let isInputValid = true;
        
        if (!input.value.trim()) {
          isInputValid = false;
        } else if (input.type === 'email') {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          isInputValid = emailRegex.test(input.value.trim());
        } else if (input.id === 'password-confirm') {
          const mainPass = form.querySelector('#password').value;
          isInputValid = input.value === mainPass;
        } else if (input.type === 'checkbox' && !input.checked) {
          isInputValid = false;
        }
        
        if (!isInputValid) {
          isFormValid = false;
          if (group) group.classList.add('invalid');
        } else {
          if (group) group.classList.remove('invalid');
        }
      });
      
      if (!isFormValid) {
        e.preventDefault(); // Stop submission
      } else {
        // Prevent default only for demo presentation so user can see success toasts
        e.preventDefault();
        showNotification('Success!', 'Your request has been successfully processed.', 'success');
        form.reset();
      }
    });
    
    // Live validation feedback on typing
    form.querySelectorAll('.form-input').forEach(input => {
      input.addEventListener('input', () => {
        const group = input.closest('.form-group');
        if (group && group.classList.contains('invalid')) {
          group.classList.remove('invalid');
        }
      });
    });
  });

  // Password Visibility Toggle
  const passToggles = document.querySelectorAll('.password-toggle');
  passToggles.forEach(toggle => {
    toggle.addEventListener('click', () => {
      const input = toggle.closest('.form-input-wrapper').querySelector('.form-input');
      if (input.type === 'password') {
        input.type = 'text';
        toggle.innerHTML = '<i class="fa-solid fa-eye-slash"></i>';
      } else {
        input.type = 'password';
        toggle.innerHTML = '<i class="fa-solid fa-eye"></i>';
      }
    });
  });

  // --- 5. INTERACTIVE LIVE EVENT COUNTDOWNS ---
  const countdownElements = document.querySelectorAll('.countdown-timer-live');
  countdownElements.forEach(timer => {
    const targetDateStr = timer.getAttribute('data-target-date');
    if (!targetDateStr) return;
    const targetDate = new Date(targetDateStr).getTime();
    
    const updateCountdown = () => {
      const now = new Date().getTime();
      const distance = targetDate - now;
      
      if (distance < 0) {
        timer.innerHTML = "EVENT STARTED";
        return;
      }
      
      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);
      
      const daysEl = timer.querySelector('.days');
      const hoursEl = timer.querySelector('.hours');
      const minsEl = timer.querySelector('.minutes');
      const secsEl = timer.querySelector('.seconds');
      
      if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
      if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
      if (minsEl) minsEl.textContent = String(minutes).padStart(2, '0');
      if (secsEl) secsEl.textContent = String(seconds).padStart(2, '0');
    };
    
    updateCountdown();
    setInterval(updateCountdown, 1000);
  });

  // --- 6. DYNAMIC GROUP WORKSHOP CALCULATOR (Services & Home 2) ---
  const calcSlider = document.getElementById('group-size-slider');
  const calcOutputCount = document.getElementById('group-size-count');
  const calcPricePerPerson = document.getElementById('price-per-person');
  const calcTotalSavings = document.getElementById('total-savings');
  const calcTotalPrice = document.getElementById('total-price');
  
  if (calcSlider) {
    const basePrice = 65; // $65 per person for small groups
    
    const recalculatePrice = () => {
      const groupSize = parseInt(calcSlider.value);
      calcOutputCount.textContent = groupSize;
      
      let discount = 0;
      if (groupSize >= 20) {
        discount = 0.30; // 30% discount
      } else if (groupSize >= 10) {
        discount = 0.20; // 20% discount
      } else if (groupSize >= 5) {
        discount = 0.10; // 10% discount
      }
      
      const rate = Math.round(basePrice * (1 - discount));
      const normalTotal = basePrice * groupSize;
      const actualTotal = rate * groupSize;
      const savings = normalTotal - actualTotal;
      
      calcPricePerPerson.textContent = `$${rate}`;
      calcTotalSavings.textContent = `$${savings}`;
      calcTotalPrice.textContent = `$${actualTotal}`;
    };
    
    calcSlider.addEventListener('input', recalculatePrice);
    recalculatePrice(); // initial run
  }

  // --- 7. NAVIGATION IQ MINI DIAGNOSTIC APP (Home 2) ---
  const quizCards = document.querySelectorAll('.quiz-option-card');
  const quizNextBtn = document.getElementById('quiz-next-btn');
  const quizProgress = document.getElementById('quiz-progress-bar');
  const quizQuestionBox = document.getElementById('quiz-question-text');
  const quizContentWrapper = document.getElementById('quiz-content-wrapper');
  
  let currentQuizStep = 0;
  const quizQuestions = [
    {
      question: "Which of these contour lines indicates the steepest slope?",
      options: [
        { text: "Lines spaced far apart", desc: "Gentle flat land" },
        { text: "Closely packed together lines", desc: "Correct! Tight lines signify sharp elevation drop.", correct: true },
        { text: "Perfect concentric circles", desc: "This indicates a peak/hill top" }
      ]
    },
    {
      question: "What is 'declination' in compass navigation?",
      options: [
        { text: "The difference between True North and Magnetic North", desc: "Correct! Must be adjusted for precision navigation.", correct: true },
        { text: "The drop in battery life of an altimeter", desc: "Inaccurate, that is battery drainage" },
        { text: "Loss of GPS signal strength in valleys", desc: "This is known as multi-path interference" }
      ]
    },
    {
      question: "Which side of a tree does moss naturally grow thickest?",
      options: [
        { text: "Only on the North side", desc: "Myth! Moss grows anywhere moisture remains shade-protected." },
        { text: "Varies depending on local moisture & shade", desc: "Correct! Moss is not a reliable compass substitute.", correct: true },
        { text: "Only on the East side", desc: "Inaccurate, morning sun evaporates moisture quickly" }
      ]
    }
  ];
  
  if (quizQuestionBox && quizCards.length > 0) {
    let selectedOption = null;
    let score = 0;
    
    const loadQuestion = (step) => {
      selectedOption = null;
      if (quizNextBtn) quizNextBtn.disabled = true;
      
      if (step >= quizQuestions.length) {
        // Show results
        let rank = "Beginner Explorer";
        if (score === 3) rank = "Master Navigator (Elite 1%)";
        else if (score === 2) rank = "Competent Pathfinder";
        
        quizContentWrapper.innerHTML = `
          <div class="center-card" style="margin: 0 auto; max-width: 500px; padding: 40px; animation: fade-in-up 0.5s ease-out;">
            <div class="card-icon-wrapper" style="background-color: var(--color-accent-light); color: var(--color-accent);">
              <i class="fa-solid fa-trophy"></i>
            </div>
            <h3 class="card-title">IQ Quiz Complete!</h3>
            <p class="card-desc" style="font-size: 1.1rem; margin-bottom: 20px;">
              Your Score: <strong>${score} / ${quizQuestions.length}</strong>
            </p>
            <div class="difficulty-badge ${score === 3 ? 'advanced' : score === 2 ? 'intermediate' : 'beginner'}" style="margin-bottom: 20px;">
              ${rank}
            </div>
            <p class="card-desc" style="margin-bottom: 30px;">
              ${score === 3 ? 'Sensational! You are fully equipped for backcountry challenges. Discover advanced races!' : 'Excellent start! To refine your bearings and topo interpretation, try our Level 1 and 2 courses.'}
            </p>
            <button class="btn-primary" onclick="window.location.reload()"><i class="fa-solid fa-rotate-left"></i> Try Again</button>
          </div>
        `;
        return;
      }
      
      const currentQ = quizQuestions[step];
      quizQuestionBox.textContent = currentQ.question;
      
      // Update progress bar
      if (quizProgress) {
        const percentage = ((step) / quizQuestions.length) * 100;
        quizProgress.style.width = `${percentage}%`;
      }
      
      // Clear options and insert new
      const container = document.getElementById('quiz-options-container');
      if (container) {
        container.innerHTML = '';
        currentQ.options.forEach((opt, idx) => {
          const card = document.createElement('div');
          card.className = 'center-card quiz-option-card';
          card.innerHTML = `
            <div class="card-title" style="font-size: 1.1rem; font-weight: 600; margin-bottom: 5px;">${opt.text}</div>
            <div class="quiz-feedback" style="font-size: 0.85rem; color: var(--color-text-muted); display: none;">${opt.desc}</div>
          `;
          
          card.addEventListener('click', () => {
            if (selectedOption !== null) return; // Allow only one click
            selectedOption = idx;
            
            // Highlight result
            const feedbackEls = card.querySelectorAll('.quiz-feedback');
            feedbackEls.forEach(fb => fb.style.display = 'block');
            
            if (opt.correct) {
              card.style.borderColor = '#2e7d32';
              card.style.backgroundColor = 'rgba(46, 125, 50, 0.05)';
              score++;
            } else {
              card.style.borderColor = '#c2185b';
              card.style.backgroundColor = 'rgba(194, 24, 91, 0.05)';
            }
            
            if (quizNextBtn) quizNextBtn.disabled = false;
          });
          container.appendChild(card);
        });
      }
    };
    
    if (quizNextBtn) {
      quizNextBtn.addEventListener('click', () => {
        currentQuizStep++;
        loadQuestion(currentQuizStep);
      });
    }
    
    loadQuestion(0); // load question 1
  }

  // --- Helper Notification System ---
  function showNotification(title, message, type) {
    const toast = document.createElement('div');
    toast.style.position = 'fixed';
    toast.style.bottom = '20px';
    toast.style.right = '20px';
    toast.style.backgroundColor = type === 'success' ? '#1b4332' : '#b83a12';
    toast.style.color = '#ffffff';
    toast.style.padding = '15px 25px';
    toast.style.borderRadius = '8px';
    toast.style.boxShadow = '0 10px 25px rgba(0,0,0,0.3)';
    toast.style.zIndex = '10000';
    toast.style.fontFamily = 'Outfit, sans-serif';
    toast.style.animation = 'fade-in-up 0.3s ease-out';
    toast.innerHTML = `<strong>${title}</strong><p style="font-size:0.85rem;margin-top:4px;">${message}</p>`;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'opacity 0.3s, transform 0.3s';
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  }

  // --- 8. FLOATING BACK TO TOP BUTTON SYSTEM ---
  const backToTopBtn = document.getElementById('backToTopBtn');
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        backToTopBtn.classList.add('show');
      } else {
        backToTopBtn.classList.remove('show');
      }
    });
    
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
});
