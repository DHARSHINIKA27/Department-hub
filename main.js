document.addEventListener('DOMContentLoaded', () => {
  // Highlight active nav link
  try {
    const navLinks = document.querySelectorAll('header nav a');
    const current = location.pathname.split('/').pop() || 'index.html';
    navLinks.forEach(a => {
      const href = a.getAttribute('href');
      if (href === current || (href === 'index.html' && current === '')) {
        a.classList.add('active');
      } else {
        a.classList.remove('active');
      }
    });
  } catch (e) {
    // ignore if nav not found
  }

  // Enhance announcement marquee (non-blocking)
  const marquee = document.querySelector('.announcements marquee');
  if (marquee) {
    const text = marquee.textContent.trim();
    const container = document.createElement('div');
    container.className = 'js-ticker';
    container.style.overflow = 'hidden';
    container.style.whiteSpace = 'nowrap';
    container.style.boxSizing = 'border-box';
    container.style.width = '100%';
    const inner = document.createElement('div');
    inner.textContent = text + '   •   ' + text;
    inner.style.display = 'inline-block';
    inner.style.paddingLeft = '100%';
    inner.style.willChange = 'transform';
    inner.style.animation = 'ctug-ticker 18s linear infinite';
    container.appendChild(inner);
    marquee.replaceWith(container);

    // Add keyframes dynamically
    const style = document.createElement('style');
    style.textContent = `@keyframes ctug-ticker { from { transform: translateX(0%); } to { transform: translateX(-50%); } }`;
    document.head.appendChild(style);
  }

  // Simple helper: show a toast message (used for validations later)
  window.ctugToast = (msg, timeout = 3000) => {
    const t = document.createElement('div');
    t.textContent = msg;
    t.style.position = 'fixed';
    t.style.right = '16px';
    t.style.bottom = '16px';
    t.style.background = 'rgba(0,0,0,0.8)';
    t.style.color = '#fff';
    t.style.padding = '8px 12px';
    t.style.borderRadius = '6px';
    t.style.zIndex = 9999;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), timeout);
  };
});

// Example exported function for contact form validation (call from form onsubmit)
function validateContactForm(form) {
  if (!form) return false;
  const name = form.querySelector('[name="name"]')?.value?.trim();
  const email = form.querySelector('[name="email"]')?.value?.trim();
  const message = form.querySelector('[name="message"]')?.value?.trim();
  if (!name || !email || !message) {
    window.ctugToast('Please fill all required fields');
    return false;
  }
  // basic email check
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    window.ctugToast('Enter a valid email');
    return false;
  }
  window.ctugToast('Message sent (demo)');
  return false; // prevent real submit in demo; change to true to allow
}

// Export for manual usage
window.validateContactForm = validateContactForm;
