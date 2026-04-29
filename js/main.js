/* =============================================
   LAVISH UNISEX SALON & ACADEMY - MAIN JS
   ============================================= */

const WHATSAPP_NUMBER = '917708412377';

// ── Sticky Header ──
const header = document.getElementById('header');
const onScroll = () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
};
window.addEventListener('scroll', onScroll, { passive: true });

// ── Mobile Menu ──
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});

// Close on nav link click
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

// ── Smooth Scroll ──
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      const offset = parseInt(getComputedStyle(document.documentElement)
        .getPropertyValue('--header-h')) || 80;
      window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
    }
  });
});

// ── Scroll Reveal ──
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.fade-up').forEach(el => revealObserver.observe(el));

// ── Notification Popup ──
function showNotif(icon, title, text) {
  const el = document.getElementById('notifPopup');
  el.querySelector('.notif-icon').textContent = icon;
  el.querySelector('.notif-text .title').textContent = title;
  el.querySelector('.notif-text p').textContent = text;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 5000);
}

document.getElementById('notifClose').addEventListener('click', () => {
  document.getElementById('notifPopup').classList.remove('show');
});

// Show offer notification after 3 seconds
setTimeout(() => {
  showNotif('🎉', 'Special Offer!', 'Pongal Offer: Hair Colour + Cut just ₹4000 with Free Hair Spa!');
}, 3000);

// ── WhatsApp Message Builder ──
function buildWhatsAppMsg(data) {
  const lines = [
    '✨ *LAVISH SALON – APPOINTMENT REQUEST*',
    '━━━━━━━━━━━━━━━━━━━━',
    `👤 *Name:* ${data.name}`,
    `📞 *Phone:* ${data.phone}`,
    `💇 *Service:* ${data.service}`,
    `📅 *Date:* ${data.date}`,
    `⏰ *Time:* ${data.time}`,
  ];
  if (data.message && data.message.trim()) {
    lines.push(`💬 *Notes:* ${data.message}`);
  }
  lines.push('━━━━━━━━━━━━━━━━━━━━');
  lines.push('_Sent via lavishsalon.in_');
  return lines.join('\n');
}

function buildAcademyMsg(data) {
  const lines = [
    '🎓 *LAVISH ACADEMY – ENROLLMENT ENQUIRY*',
    '━━━━━━━━━━━━━━━━━━━━',
    `👤 *Name:* ${data.name}`,
    `📞 *Phone:* ${data.phone}`,
    `📧 *Email:* ${data.email}`,
    `📚 *Course:* ${data.course}`,
    `🗓️ *Experience:* ${data.experience}`,
  ];
  if (data.message && data.message.trim()) {
    lines.push(`💬 *Message:* ${data.message}`);
  }
  lines.push('━━━━━━━━━━━━━━━━━━━━');
  lines.push('_Sent via lavishsalon.in_');
  return lines.join('\n');
}

// ── Booking Form Submit ──
document.getElementById('bookingForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const fd = new FormData(this);
  const data = Object.fromEntries(fd);

  // Validate
  if (!data.name || !data.phone || !data.service || !data.date || !data.time) {
    showNotif('⚠️', 'Missing Fields', 'Please fill in all required fields.');
    return;
  }

  const msg = buildWhatsAppMsg(data);
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank');
  this.reset();
  showNotif('✅', 'Booking Sent!', 'Your appointment request is on its way via WhatsApp!');
});

// ── Academy Enrollment Form Submit ──
document.getElementById('academyForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const fd = new FormData(this);
  const data = Object.fromEntries(fd);

  if (!data.name || !data.phone || !data.course) {
    showNotif('⚠️', 'Missing Fields', 'Please fill required fields for enrollment.');
    return;
  }

  const msg = buildAcademyMsg(data);
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank');
  this.reset();
  showNotif('🎓', 'Enquiry Sent!', 'Thank you! We\'ll get back to you soon about your course.');
});

// ── Active Nav Highlight on Scroll ──
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a, .mobile-menu a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(a => {
        a.style.color = a.getAttribute('href') === `#${id}`
          ? 'var(--gold)' : '';
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

// ── Parallax on Hero BG (subtle) ──
const heroBg = document.querySelector('.hero-bg');
if (heroBg) {
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y < window.innerHeight) {
      heroBg.style.transform = `translateY(${y * 0.3}px)`;
    }
  }, { passive: true });
}

// ── Ticker duplicate for seamless loop ──
const track = document.querySelector('.ticker-track');
if (track) {
  track.innerHTML += track.innerHTML;
}
