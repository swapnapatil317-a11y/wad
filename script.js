// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
//   AutoShield Pro â€“ Main JavaScript
// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•

/* â”€â”€ Navbar Scroll Effect â”€â”€ */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

/* â”€â”€ Back to Top Button â”€â”€ */
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
});

/* â”€â”€ Mobile Menu Toggle â”€â”€ */
function toggleMenu() {
  const navLinks = document.getElementById('navLinks');
  const hamburger = document.getElementById('hamburger');
  navLinks.classList.toggle('open');
  hamburger.classList.toggle('active');
}

// Close menu when a nav link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('navLinks').classList.remove('open');
    document.getElementById('hamburger').classList.remove('active');
  });
});

/* â”€â”€ Smooth Scroll Helper â”€â”€ */
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

/* â”€â”€ Set minimum date for appointment picker â”€â”€ */
window.addEventListener('DOMContentLoaded', () => {
  const dateInput = document.getElementById('prefDate');
  if (dateInput) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    dateInput.min = tomorrow.toISOString().split('T')[0];
  }
});

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   PARTS ESTIMATOR
   â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */

const PARTS_DATA = {
  engine: {
    name: 'Engine Components',
    laborRate: 1.4,
  },
  brakes: {
    name: 'Brakes & Suspension',
    laborRate: 1.3,
  },
  electrical: {
    name: 'Electrical & Lighting',
    laborRate: 1.5,
  },
  body: {
    name: 'Body & Exterior',
    laborRate: 1.2,
  },
  ac: {
    name: 'A/C & Cooling',
    laborRate: 1.4,
  },
  tyres: {
    name: 'Tyres & Wheels',
    laborRate: 1.1,
  },
  filters: {
    name: 'Filters & Fluids',
    laborRate: 1.1,
  },
};

function updateEstimate() {
  const makeMult = parseFloat(document.getElementById('carMake').value) || 0;
  const partBase = parseFloat(document.getElementById('specificPart').value) || 0;
  const catKey = document.getElementById('partCat').value;
  const partLabel = document.getElementById('specificPart').options[document.getElementById('specificPart').selectedIndex]?.text || '';
  const makeLabel = document.getElementById('carMake').options[document.getElementById('carMake').selectedIndex]?.text || '';

  const resultDiv = document.getElementById('estimateResult');

  if (!makeMult || !partBase || !catKey) {
    resultDiv.innerHTML = `
      <div class="estimate-placeholder">
        <span>ðŸ”</span>
        <p>Select your vehicle details and part to see an instant estimate.</p>
      </div>`;
    return;
  }

  const catData = PARTS_DATA[catKey] || { laborRate: 1.2 };
  const partsCost = Math.round(partBase * makeMult);
  const laborCost = Math.round(partBase * (catData.laborRate - 1) * makeMult);
  const tax = Math.round((partsCost + laborCost) * 0.18);
  const total = partsCost + laborCost + tax;

  resultDiv.innerHTML = `
    <div class="estimate-output">
      <h4>ðŸ“‹ Estimate for: ${makeLabel} â€“ ${partLabel}</h4>
      <div class="estimate-row">
        <span class="label">Parts Cost</span>
        <span class="value">?${partsCost.toLocaleString('en-IN')}</span>
      </div>
      <div class="estimate-row">
        <span class="label">Labor Charge</span>
        <span class="value">?${laborCost.toLocaleString('en-IN')}</span>
      </div>
      <div class="estimate-row">
        <span class="label">GST (18%)</span>
        <span class="value">?${tax.toLocaleString('en-IN')}</span>
      </div>
      <div class="estimate-row estimate-total">
        <span class="label">Total Estimate</span>
        <span class="value">?${total.toLocaleString('en-IN')}</span>
      </div>
    </div>`;
}

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   BOOKING FORM
   â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */

function handleBooking(event) {
  event.preventDefault();

  const form = document.getElementById('bookingForm');
  const success = document.getElementById('bookingSuccess');
  const firstName = document.getElementById('firstName').value.trim();
  const lastName = document.getElementById('lastName').value.trim();
  const email = document.getElementById('email').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const vehicle = document.getElementById('vehicle').value.trim();
  const service = document.getElementById('serviceType').value;
  const date = document.getElementById('prefDate').value;
  const time = document.getElementById('prefTime').value;

  // Generate a ref number
  const ref = 'ASP-' + Date.now().toString().slice(-6);

  // Save to Database (appointments table) if db.js is loaded
  if (typeof saveToTable === 'function' && typeof DB_KEYS !== 'undefined') {
    saveToTable(DB_KEYS.APPOINTMENTS, {
      ref,
      customer: `${firstName} ${lastName}`.trim(),
      email,
      phone,
      vehicle,
      service,
      date,
      time,
      status: 'Confirmed'
    });
  }

  // Format date nicely
  const dateFormatted = date ? new Date(date + 'T00:00:00').toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  }) : '';

  // Build Email & SMS/WhatsApp API Links
  const summaryText = `AutoShield Pro Booking Confirmed! Ref: ${ref} | Customer: ${firstName} ${lastName} | Vehicle: ${vehicle} | Service: ${service} | Date: ${dateFormatted} (${time})`;
  const emailHref = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent('AutoShield Pro Booking Confirmation - ' + ref)}&body=${encodeURIComponent(summaryText)}`;
  const smsHref = `sms:${encodeURIComponent(phone)}?body=${encodeURIComponent(summaryText)}`;
  const waHref = `https://wa.me/?text=${encodeURIComponent(summaryText)}`;

  const currentUser = (typeof getCurrentUser === 'function') ? getCurrentUser() : null;
  const isAdmin = currentUser && currentUser.role === 'Admin';
  const adminActionsHtml = isAdmin ? `
      <div style="margin-top:12px; font-size:12px; color:var(--text-muted);">Reference: <code>${ref}</code> Â· Saved to Database âœ…</div>
      <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:16px;">
        <a href="${emailHref}" class="btn-outline" style="padding:8px 14px; font-size:12px;">ðŸ“§ Send Email</a>
        <a href="${smsHref}" class="btn-outline" style="padding:8px 14px; font-size:12px;">ðŸ’¬ Send SMS</a>
        <a href="${waHref}" target="_blank" class="btn-outline" style="padding:8px 14px; font-size:12px;">ðŸ“± WhatsApp API</a>
        <a href="database.html" class="btn-primary" style="padding:8px 14px; font-size:12px;">ðŸ—„ï¸ View in DB</a>
      </div>` : `
      <div style="margin-top:12px; font-size:12px; color:var(--text-muted);">Reference: <code>${ref}</code></div>`;

  // Show success state
  form.style.display = 'none';
  success.style.display = 'block';

  document.getElementById('successRef').innerHTML = `
    <div style="text-align:left;">
      <div style="margin-bottom:8px;">ðŸ‘¤ <strong>${firstName} ${lastName}</strong> (${vehicle})</div>
      <div style="margin-bottom:8px;">ðŸ›  ${service}</div>
      <div style="margin-bottom:8px;">ðŸ“… ${dateFormatted} Â· ${time}</div>
      ${adminActionsHtml}
    </div>`;

  // Scroll to success
  success.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function resetForm() {
  const form = document.getElementById('bookingForm');
  const success = document.getElementById('bookingSuccess');
  form.reset();
  form.style.display = 'block';
  success.style.display = 'none';

  // Reset date min
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  document.getElementById('prefDate').min = tomorrow.toISOString().split('T')[0];
}

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   SCROLL REVEAL ANIMATION
   â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */

function revealOnScroll() {
  const reveals = document.querySelectorAll('.package-card, .tier-card, .why-card, .testimonial-card, .gallery-card');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  reveals.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
}

window.addEventListener('DOMContentLoaded', revealOnScroll);

/* â”€â”€ Active nav link on scroll â”€â”€ */
const sections = document.querySelectorAll('section[id], footer[id]');
const navLinks2 = document.querySelectorAll('.nav-links a');

function setActiveNav() {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.getBoundingClientRect().top;
    if (sectionTop <= 80) {
      current = '#' + section.id;
    }
  });
  navLinks2.forEach(link => {
    link.style.color = '';
    if (link.getAttribute('href') === current) {
      link.style.color = 'var(--primary)';
    }
  });
}

window.addEventListener('scroll', setActiveNav, { passive: true });

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   3D AUTOMOTIVE CARD TILT & SHEEN
   â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
function init3DTilt() {
  const cards = document.querySelectorAll('.package-card, .tier-card, .why-card, .gallery-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -7;
      const rotateY = ((x - centerX) / centerX) * 7;

      card.style.setProperty('--mx', `${(x / rect.width) * 100}%`);
      card.style.setProperty('--my', `${(y / rect.height) * 100}%`);
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });
  });
}

window.addEventListener('DOMContentLoaded', init3DTilt);

/* â”€â”€ 3D Scroll-Pull Car Background â”€â”€ */
function update3DScrollCar() {
  const section = document.getElementById('services');
  const bgCar = document.getElementById('servicesBgCar');
  if (!section || !bgCar) return;
  const img = bgCar.querySelector('img');
  if (!img) return;

  const rect = section.getBoundingClientRect();
  const winH = window.innerHeight;
  // Progress 0 (entering bottom) -> 1 (leaving top)
  const progress = Math.min(1, Math.max(0, (winH - rect.top) / (winH + rect.height)));
  const scale = 1.0 + progress * 0.28;
  const rotateX = (0.5 - progress) * 10;
  const translateY = (progress - 0.5) * -50;

  img.style.transform = `perspective(1200px) translateY(${translateY}px) scale(${scale}) rotateX(${rotateX}deg)`;
}

window.addEventListener('scroll', update3DScrollCar, { passive: true });
window.addEventListener('DOMContentLoaded', update3DScrollCar);

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   ENQUIRY PILLS, WHATSAPP & CURTAIN FOOTER
   â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
let selectedEnquiryCategory = 'Service & Detailing';

function selectEnquiryPill(btn, category) {
  document.querySelectorAll('.enquiry-pill').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  selectedEnquiryCategory = category;
}

function sendEnquiryViaWhatsApp() {
  const name = (document.getElementById('firstName')?.value || '').trim();
  const phone = (document.getElementById('phone')?.value || '').trim();
  const email = (document.getElementById('email')?.value || '').trim();
  const date = (document.getElementById('prefDate')?.value || '').trim();
  const city = (document.getElementById('cityLocation')?.value || '').trim();
  const notes = (document.getElementById('notes')?.value || '').trim();
  const msg = `Hi AutoShield Pro! Enquiry [${selectedEnquiryCategory}]%0AName: ${name || 'N/A'}%0APhone: ${phone || 'N/A'}%0AEmail: ${email || 'N/A'}%0ADate: ${date || 'Flexible'}%0ALocation: ${city || 'N/A'}%0ACar/Details: ${notes || 'N/A'}`;
  window.open(`https://wa.me/919591999081?text=${msg}`, '_blank');
}

function initFooterCurtainReveal() {
  const footer = document.querySelector('.curtain-footer');
  if (!footer) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        footer.classList.add('in-view');
      }
    });
  }, { threshold: 0.12 });
  obs.observe(footer);
}

window.addEventListener('DOMContentLoaded', initFooterCurtainReveal);
