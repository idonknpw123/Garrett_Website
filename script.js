/* ==========================================================================
   script.js
   Every block below is independent — comment one out and the rest still
   works. That's intentional, so you can study them one at a time.
   ========================================================================== */

/* --------------------------------------------------------------------------
   0. WAIT FOR THE PAGE TO LOAD
   If a <script> tag runs before the HTML below it exists, calls like
   document.getElementById(...) return null. Putting our code inside this
   event listener guarantees the whole page is parsed first.
   -------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {

  /* ------------------------------------------------------------------------
     1. MOBILE NAV TOGGLE
     Grab the hamburger button and the list of links, and flip a CSS class
     on click. All the actual show/hide styling lives in style.css
     (.nav__list.is-open) — JS just adds or removes the class.
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById('navToggle');
  const navList = document.getElementById('navList');

  navToggle.addEventListener('click', () => {
    const isOpen = navList.classList.toggle('is-open');
    // aria-expanded tells screen readers whether the menu is open —
    // keep it in sync with the actual state.
    navToggle.setAttribute('aria-expanded', isOpen);
  });

  // Close the mobile menu automatically after tapping a link
  document.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => navList.classList.remove('is-open'));
  });

  /* ------------------------------------------------------------------------
     2. HIGHLIGHT THE ACTIVE NAV LINK WHILE SCROLLING
     IntersectionObserver watches elements and fires a callback whenever
     they enter or leave the viewport. It's more efficient than listening
     to the 'scroll' event yourself, which fires constantly.
     ------------------------------------------------------------------------ */
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav__link');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, {
    rootMargin: '-40% 0px -55% 0px' // treat a section as "active" once it's near the middle of the screen
  });

  sections.forEach(section => sectionObserver.observe(section));

  /* ------------------------------------------------------------------------
     3. PROJECT FILTERING
     Each project card has a data-tags attribute, e.g. data-tags="cad
     fabrication". Each filter button has a data-filter attribute. Clicking
     a button shows only the cards whose tags include that filter.
     ------------------------------------------------------------------------ */
  const filterButtons = document.querySelectorAll('.filter');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      const chosenFilter = button.dataset.filter; // dataset reads data-* attributes

      // Update which button looks "active"
      filterButtons.forEach(b => b.classList.remove('active'));
      button.classList.add('active');

      // Show/hide cards based on whether their tags include the chosen filter
      projectCards.forEach(card => {
        const tags = card.dataset.tags.split(' '); // "cad fabrication" -> ["cad", "fabrication"]
        const shouldShow = chosenFilter === 'all' || tags.includes(chosenFilter);
        card.classList.toggle('is-hidden', !shouldShow);
      });
    });
  });

  /* ------------------------------------------------------------------------
     4. ANIMATE SKILL BARS WHEN THEY SCROLL INTO VIEW
     The bar widths are already set inline in the HTML (style="width:85%").
     We start them at width:0 in CSS, then reveal the real width via
     IntersectionObserver so the bar visibly fills in the first time you
     scroll to it, instead of just appearing at full length.
     ------------------------------------------------------------------------ */
  const skillBars = document.querySelectorAll('.skill-bars__bar span');

  const skillObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const targetWidth = bar.style.width; // read the value already set in the HTML
        bar.style.width = '0';               // reset to 0
        requestAnimationFrame(() => {        // then on the next frame, animate to the real value
          bar.style.width = targetWidth;
        });
        observer.unobserve(bar); // only animate once per bar
      }
    });
  }, { threshold: 0.5 });

  skillBars.forEach(bar => skillObserver.observe(bar));

  /* ------------------------------------------------------------------------
     5. AUTO-FILL TODAY'S DATE IN THE TITLE BLOCK FOOTER
     A small, practical example of writing text into the page from JS.
     ------------------------------------------------------------------------ */
  const dateEl = document.getElementById('tbDate');
  const today = new Date();
  dateEl.textContent = today.toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric'
  });

});
