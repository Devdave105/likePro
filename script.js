const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const navbar = document.querySelector('.navbar');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  hamburger.classList.toggle('active');
});

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
});
// Make cards interactive on mobile (hover mimic)
const cards = document.querySelectorAll('.feature-card');

cards.forEach(card => {
  card.addEventListener('touchstart', () => {
    card.classList.add('active');
  });

  card.addEventListener('touchend', () => {
    setTimeout(() => card.classList.remove('active'), 500);
  });
});
// Scroll animation trigger
const animatedElements = document.querySelectorAll('[data-animate]');

function animateOnScroll() {
  const triggerBottom = window.innerHeight * 0.85;
  animatedElements.forEach(el => {
    const boxTop = el.getBoundingClientRect().top;
    if (boxTop < triggerBottom) {
      el.classList.add('active');
    }
  });
}

window.addEventListener('scroll', animateOnScroll);
animateOnScroll(); // run once on load



document.addEventListener('DOMContentLoaded', () => {
  // Scroll animation activation (keeps your previous behavior)
  const animatedElements = document.querySelectorAll('[data-animate]');
  function animateOnScroll() {
    const triggerBottom = window.innerHeight * 0.85;
    animatedElements.forEach(el => {
      const boxTop = el.getBoundingClientRect().top;
      if (boxTop < triggerBottom) el.classList.add('active');
    });
  }
  window.addEventListener('scroll', animateOnScroll);
  animateOnScroll();

  // Count-up animation (robust)
  const counters = document.querySelectorAll('.count');
  let hasCounted = false;

  function formatNumber(n) {
    return Math.floor(n).toLocaleString(); // adds commas
  }

  function startCountUpIfVisible() {
    const section = document.querySelector('#impact') || document.querySelector('#stats');
    if (!section) return;

    const rect = section.getBoundingClientRect();
    if (hasCounted) return;
    if (rect.top < window.innerHeight - 100) {
      hasCounted = true;

      counters.forEach(counter => {
        // Preserve any suffix (like + or %)
        const rawText = counter.textContent.trim();
        const suffixMatch = rawText.match(/[^0-9]*$/); // matches trailing non-digits
        const suffix = suffixMatch ? suffixMatch[0] : '';
        const target = parseFloat(counter.getAttribute('data-target')) || 0;

        let start = 0;
        const duration = 1200; // ms total animation time
        const startTime = performance.now();

        function step(now) {
          const elapsed = now - startTime;
          const progress = Math.min(elapsed / duration, 1);
          // ease-out cubic
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = eased * target;
          counter.textContent = formatNumber(current) + suffix;
          if (progress < 1) requestAnimationFrame(step);
          else counter.textContent = formatNumber(target) + suffix;
        }
        requestAnimationFrame(step);
      });
    }
  }

  // Run on load and on scroll
  window.addEventListener('scroll', startCountUpIfVisible);
  startCountUpIfVisible();
});

document.addEventListener('DOMContentLoaded', () => {
  const counters = document.querySelectorAll('.count');

  // Function to animate a single counter
  function animateCounter(counter) {
    const rawText = counter.textContent.trim();
    const suffixMatch = rawText.match(/[^0-9]*$/);
    const suffix = suffixMatch ? suffixMatch[0] : '';
    const target = parseFloat(counter.getAttribute('data-target')) || 0;
    const duration = 1200; // total time for one animation
    const startTime = performance.now();

    function update(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      const current = eased * target;
      counter.textContent = Math.floor(current).toLocaleString() + suffix;

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        counter.textContent = target.toLocaleString() + suffix;
      }
    }

    requestAnimationFrame(update);
  }

  // Function to trigger all counters every 3 seconds
  function startLoopingCounters() {
    counters.forEach(counter => animateCounter(counter));
    setInterval(() => {
      counters.forEach(counter => animateCounter(counter));
    }, 3000); // repeat every 3 seconds
  }

  startLoopingCounters();
});


// Show more courses button functionality
document.addEventListener('DOMContentLoaded', () => {
  const showMoreBtn = document.getElementById('showMoreBtn');
  const hiddenCourses = document.querySelectorAll('.course-card.hidden');
  let isExpanded = false;

  showMoreBtn.addEventListener('click', () => {
    if (!isExpanded) {
      hiddenCourses.forEach(card => {
        card.style.display = 'block';
        setTimeout(() => card.classList.add('active'), 100);
      });
      showMoreBtn.textContent = 'Show Less';
      isExpanded = true;
    } else {
      hiddenCourses.forEach(card => {
        card.classList.remove('active');
        setTimeout(() => (card.style.display = 'none'), 300);
      });
      showMoreBtn.textContent = 'Show More Courses';
      isExpanded = false;
    }
  });
});

document.addEventListener('DOMContentLoaded', () => {
  const animatedElements = document.querySelectorAll('[data-animate]');

  function animateOnScroll() {
    const triggerBottom = window.innerHeight * 0.85;
    animatedElements.forEach(el => {
      const boxTop = el.getBoundingClientRect().top;
      if (boxTop < triggerBottom) el.classList.add('active');
    });
  }

  window.addEventListener('scroll', animateOnScroll);
  animateOnScroll(); // trigger on page load
});


document.addEventListener('DOMContentLoaded', () => {
  const testimonialCards = document.querySelectorAll('.testimonial-card');
  const showMoreBtn = document.getElementById('showMoreTestimonials');
  const hiddenCards = document.querySelectorAll('.testimonial-card.hidden');
  let isExpanded = false;

  // Scroll animation
  function animateOnScroll() {
    const triggerBottom = window.innerHeight * 0.85;
    testimonialCards.forEach((card, index) => {
      const boxTop = card.getBoundingClientRect().top;
      if (boxTop < triggerBottom) {
        setTimeout(() => card.classList.add('active'), index * 150);
      }
    });
  }

  window.addEventListener('scroll', animateOnScroll);
  animateOnScroll(); // trigger on page load

  // Show More Testimonials
  showMoreBtn.addEventListener('click', () => {
    if (!isExpanded) {
      hiddenCards.forEach((card, i) => {
        card.style.display = 'block';
        setTimeout(() => card.classList.add('active'), i * 150);
      });
      showMoreBtn.textContent = 'Show Less';
      isExpanded = true;
    } else {
      hiddenCards.forEach((card) => {
        card.classList.remove('active');
        setTimeout(() => (card.style.display = 'none'), 300);
      });
      showMoreBtn.textContent = 'Show More Testimonials';
      isExpanded = false;
    }
  });
});
