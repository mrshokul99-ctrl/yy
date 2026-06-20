// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});

// Scroll Reveal Animation
function reveal() {
  var reveals = document.querySelectorAll('.reveal');
  
  for (var i = 0; i < reveals.length; i++) {
    var windowHeight = window.innerHeight;
    var elementTop = reveals[i].getBoundingClientRect().top;
    var elementVisible = 100;
    
    if (elementTop < windowHeight - elementVisible) {
      reveals[i].classList.add('active');
    }
  }
}

window.addEventListener('scroll', reveal);

// To check the scroll position on page load
reveal();

// Add simple hover sound effect for interactive elements (optional, can be disabled if too much)
/* 
const ctaBtn = document.querySelector('.cta-btn');
if(ctaBtn) {
  ctaBtn.addEventListener('mouseenter', () => {
    // Play a subtle pop sound (if asset was provided)
  });
}
*/

// Language Toggle Logic
let currentLang = 'th'; // default language
const langBtn = document.getElementById('lang-toggle');
const langElements = document.querySelectorAll('.lang-text');

function setLanguage(lang) {
  currentLang = lang;
  langElements.forEach(el => {
    const text = el.getAttribute(`data-${lang}`);
    if (text) {
      el.innerHTML = text; // use innerHTML because of the <br> and <span> in Hero
    }
  });
  langBtn.textContent = lang === 'th' ? 'EN' : 'TH';
}

langBtn.addEventListener('click', () => {
  const newLang = currentLang === 'th' ? 'en' : 'th';
  setLanguage(newLang);
});

