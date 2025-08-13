window.addEventListener('scroll', function () {
    const header = document.getElementById('myHeader');
    if (window.scrollY > 10) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
})

document.addEventListener('DOMContentLoaded', function () {
  const menyKnapp = document.getElementById('meny-knapp');
  const meny = document.getElementById('meny');

  menyKnapp.addEventListener('click', function () {
    meny.classList.toggle('open');
  });

  // Klick utanför meny stänger den
  document.addEventListener('click', function (e) {
    if (!meny.contains(e.target) && !menyKnapp.contains(e.target)) {
      meny.classList.remove('open');
    }
  });
});


document.addEventListener('DOMContentLoaded', function () {
const knapp = document.querySelector('.dropdown-knapp');
const dropdown = document.querySelector('.sprak-dropdown');

knapp.addEventListener('click', function () {
    dropdown.classList.toggle('visa');
});

// Stäng dropdown om man klickar utanför
document.addEventListener('click', function (e) {
    if (!dropdown.contains(e.target)) {
    dropdown.classList.remove('visa');
    }
});
});

// skroll Pil

  window.addEventListener('DOMContentLoaded', () => {
    const scrollArrow = document.querySelector('.scroll-down-arrow');

    window.addEventListener('scroll', () => {
      // Visa pil bara när man är i toppen (t.ex. första 100px)
      if (window.scrollY <= 1650) {
        scrollArrow.style.opacity = '1';
        scrollArrow.style.pointerEvents = 'auto';
      } else {
        scrollArrow.style.opacity = '0';
        scrollArrow.style.pointerEvents = 'none';
      }
    });
  });



// TRANSLATION //

const translations = {
  sv: {
    welcome: "Skaffa din proffesionella <br> hemsida hos oss",
    intro: "Vi skapar en perfekt hemsida för dig och ditt företag",
    button: '<span class="fi fi-se"></span> Svenska',
    stortext: "Få gratis tips först"
  },
  en: {
    welcome: "Get your proffesional website with us",
    intro: "We create the perfect website for you and your company.",
    button: '<span class="fi fi-us"></span> English',
    stortext: "Get free tips first"
  },
};

let currentLang = 'sv';

const langBtn = document.getElementById('langBtn');
const langList = document.getElementById('langList');

// Språkknapp: öppna/stäng meny
langBtn.addEventListener('click', function (e) {
  e.stopPropagation();
  langList.classList.toggle('visa');
});

// Uppdatera dropdown-menyn med tillgängliga språk
function updateDropdown() {
  langList.innerHTML = '';
  for (const [key, value] of Object.entries(translations)) {
    if (key !== currentLang) {
      const li = document.createElement('li');
      li.innerHTML = `<a href="#" data-lang="${key}">${value.button}</a>`;
      langList.appendChild(li);
    }
  }

  // Lägg till klickfunktion för varje språkval
  langList.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      const newLang = this.getAttribute('data-lang');
      changeLang(newLang);
    });
  });
}

// Byt språk och uppdatera sidan
function changeLang(lang) {
  if (!translations[lang]) return;

  currentLang = lang;

  // Översätt all text
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.innerHTML = translations[currentLang][key];
  });

  // Uppdatera språkknapp
  langBtn.innerHTML = translations[currentLang].button;

  // Stäng dropdown
  langList.classList.remove('visa');

  // Uppdatera språklistan
  updateDropdown();
}

// Klick utanför stänger dropdown
document.addEventListener('click', () => {
  langList.classList.remove('visa');
});

// Start
updateDropdown();

//FADE

const fadeEls = document.querySelectorAll('.fade-in');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, {
  threshold: 0.2 // 20% av elementet synligt triggar animationen
});

fadeEls.forEach(el => observer.observe(el));

/* COOKIES */ 

document.addEventListener('DOMContentLoaded', function () {
  const overlay = document.getElementById('cookie-overlay');
  const banner = document.getElementById('cookie-banner');
  const settings = document.getElementById('cookie-settings');
  const acceptAll = document.getElementById('accept-all');
  const customize = document.getElementById('customize');
  const saveSettings = document.getElementById('save-settings');

  // Kontrollera om användaren redan har gjort ett val
  const cookiesAccepted = localStorage.getItem('cookiesAccepted');

  if (!cookiesAccepted) {
    overlay.style.display = 'block';
    banner.classList.remove('hidden');
    document.body.classList.add('cookie-blocked');
  } else {
    overlay.style.display = 'none';
    banner.classList.add('hidden');
    settings.style.display = 'none';
    document.body.classList.remove('cookie-blocked');
  }

  acceptAll.addEventListener('click', () => {
    localStorage.setItem('cookiesAccepted', JSON.stringify({
      essential: true,
      analytics: true,
      marketing: true
    }));
    stängBanner();
  });

  customize.addEventListener('click', () => {
    banner.classList.add('hidden');
    settings.style.display = 'block';
  });

  saveSettings.addEventListener('click', () => {
    const analytics = document.getElementById('analytics').checked;
    const marketing = document.getElementById('marketing').checked;

    localStorage.setItem('cookiesAccepted', JSON.stringify({
      essential: true,
      analytics: analytics,
      marketing: marketing
    }));
    stängBanner();
  });

  function stängBanner() {
    overlay.style.display = 'none';
    banner.classList.add('hidden');
    settings.style.display = 'none';
    document.body.classList.remove('cookie-blocked');
  }
});

/* Snurrande kaka */


document.addEventListener('DOMContentLoaded', function () {
  const cookieButton = document.getElementById('cookie-button');
  const banner = document.getElementById('cookie-banner');
  const settings = document.getElementById('cookie-settings');
  const overlay = document.getElementById('cookie-overlay');

  cookieButton.addEventListener('click', () => {
    // Om användaren redan har valt cookies, öppna inställningar direkt
    banner.classList.add('hidden');
    settings.style.display = 'block';
    overlay.style.display = 'block';
    document.body.classList.add('cookie-blocked');
  });
});


