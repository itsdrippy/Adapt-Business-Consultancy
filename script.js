/* ===============================
   ADAPT BUSINESS CONSULTANCY
   INTERACTIVE SCRIPT
=============================== */

// ✅ FORM ID
const FORMSPREE_FORM_ID = 'f/xanlrorp';

/* ===============================
   PRELOADER
=============================== */
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  preloader.style.opacity = 0;
  setTimeout(() => preloader.remove(), 600);
});

/* ===============================
   TYPING ANIMATION
=============================== */
const typingEl = document.getElementById('typing');
const phrases = [
  "Business Registration • Tax Returns • SME Coaching",
  "Project & Sales Proposals • Market Analysis",
  "Your Growth, Our Expertise."
];

let i = 0, j = 0, forward = true;

function type() {
  const current = phrases[i];
  typingEl.textContent = current.slice(0, j);

  if (forward) {
    j++;
    if (j === current.length) {
      forward = false;
      setTimeout(type, 1500);
      return;
    }
  } else {
    j--;
    if (j === 0) {
      forward = true;
      i = (i + 1) % phrases.length;
    }
  }
  setTimeout(type, forward ? 80 : 40);
}
if (typingEl) type();

/* ===============================
   HERO PARALLAX EFFECT
=============================== */
const heroBg = document.getElementById('heroBg');
window.addEventListener('scroll', () => {
  const offset = window.scrollY * 0.2;
  heroBg.style.transform = `translateY(${offset}px) scale(1.05)`;
});

/* ===============================
   BACK TO TOP BUTTON
=============================== */
const backTop = document.getElementById('backTop');
window.addEventListener('scroll', () => {
  if (window.scrollY > 400) backTop.classList.add('show');
  else backTop.classList.remove('show');
});
backTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ===============================
   MOBILE MENU TOGGLE
=============================== */
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');
hamburger.addEventListener('click', () => {
  const open = mobileNav.style.display === 'flex';
  mobileNav.style.display = open ? 'none' : 'flex';
});

/* ===============================
   SERVICE BUTTON SELECTION LOGIC
=============================== */
const serviceButtons = document.querySelectorAll('.service-btn');
const hiddenServiceInput = document.getElementById('service');

serviceButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    // remove 'selected' class from all buttons
    serviceButtons.forEach(b => b.classList.remove('selected'));
    // add to clicked button
    btn.classList.add('selected');
    // update hidden input value
    hiddenServiceInput.value = btn.dataset.service;
  });
});

/* ===============================
   FORM SUBMISSION (FORMSPREE)
=============================== */
const contactForm = document.getElementById('contactForm');
const formResult = document.getElementById('formResult');

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  formResult.textContent = "Sending...";

  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const email = document.getElementById('email').value.trim();
  const service = document.getElementById('service').value;
  const message = document.getElementById('message').value.trim();

  // ✅ Require at least one contact method
  if (!phone && !email) {
    formResult.innerHTML = "⚠️ Please provide at least a <strong>phone number</strong> or an <strong>email address</strong>.";
    return;
  }

  // Construct auto summary
  const autoSummary = `
  New Client Inquiry:
  ------------------------
  Name: ${name}
  ${phone ? `Phone: ${phone}` : ""}
  ${email ? `Email: ${email}` : ""}
  Selected Service: ${service}

  Summary:
  ${name} is interested in ${service}.
  ${message ? `Client’s note: "${message}"` : "No additional message provided."}

  Please reach out promptly to discuss details.
  `;

  try {
    const res = await fetch(`https://formspree.io/${FORMSPREE_FORM_ID}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        phone,
        email,
        service,
        message: autoSummary
      })
    });

    if (res.ok) {
      formResult.innerHTML = `✅ Thank you, <strong>${name}</strong>!<br>Your request for <strong>${service}</strong> has been sent successfully.`;
      contactForm.reset();
    } else {
      formResult.textContent = "⚠️ There was an issue sending your inquiry. Please try again.";
    }
  } catch (err) {
    formResult.textContent = "⚠️ Network error. Please check your connection.";
  }
});


/* ===============================
   SMOOTH SCROLL ON NAV LINKS
=============================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
      if (window.innerWidth < 768) mobileNav.style.display = 'none';
    }
  });
});

/* ===============================
   SCROLL REVEAL EFFECTS
=============================== */
const sections = document.querySelectorAll('.section');
window.addEventListener('scroll', () => {
  sections.forEach(section => {
    const top = section.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      section.style.opacity = 1;
      section.style.transform = "translateY(0)";
    }
  });
});

/* ===============================
   END OF SCRIPT
=============================== */
