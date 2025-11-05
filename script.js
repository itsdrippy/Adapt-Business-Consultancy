// Formspree ID
const FORMSPREE_FORM_ID = 'f/xanlrorp';

// Typing animation
const typingEl = document.getElementById('typing');
const phrases = [
  "Business Registration • Tax Returns • Coaching",
  "Project Proposals • SME Loans • Market Analysis",
  "Local Expertise. Real Results."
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
  setTimeout(type, forward ? 70 : 35);
}
type();

// Scroll progress bar
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const width = (scrollTop / docHeight) * 100;
  document.getElementById('progress').style.width = width + '%';
});

// Parallax hero
const heroBg = document.getElementById('heroBg');
window.addEventListener('scroll', () => {
  heroBg.style.transform = `translateY(${window.scrollY * 0.2}px) scale(1.05)`;
});

// Back to top button
const backTop = document.getElementById('backTop');
window.addEventListener('scroll', () => {
  if (window.scrollY > 400) backTop.classList.add('show');
  else backTop.classList.remove('show');
});
backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Mobile menu
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const mobileNav = document.getElementById('mobileNav');
hamburger.addEventListener('click', () => {
  const open = mobileNav.style.display === 'flex';
  mobileNav.style.display = open ? 'none' : 'flex';
});

// Preloader fade-out
window.addEventListener('load', () => {
  const pre = document.getElementById('preloader');
  pre.style.opacity = 0;
  setTimeout(() => pre.remove(), 500);
});

// Formspree submission
const contactForm = document.getElementById('contactForm');
const formResult = document.getElementById('formResult');
contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  formResult.textContent = "Sending...";

  const data = {
    name: document.getElementById('name').value,
    phone: document.getElementById('phone').value,
    email: document.getElementById('email').value,
    amount: document.getElementById('amount').value,
    message: document.getElementById('message').value
  };

  try {
    const res = await fetch(`https://formspree.io/${FORMSPREE_FORM_ID}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    if (res.ok) {
      formResult.innerHTML = `✅ Thank you, <strong>${data.name}</strong>! Your inquiry has been sent successfully.`;
      contactForm.reset();
    } else {
      formResult.textContent = "⚠️ Failed to send. Please try again later.";
    }
  } catch (err) {
    formResult.textContent = "⚠️ Network error. Please check your connection.";
  }
});
