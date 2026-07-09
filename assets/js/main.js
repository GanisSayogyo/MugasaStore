/* Mugasa's Locomodel Store — Vanilla JS */

// Mobile nav toggle
document.addEventListener('click', (e) => {
  const t = e.target.closest('[data-toggle="nav"]');
  if (t) {
    document.querySelector('.nav')?.classList.toggle('open');
  }
});

// Product search (catalog & articles) — filter cards by data-title
function bindSearch(inputSel, cardSel) {
  const input = document.querySelector(inputSel);
  if (!input) return;
  input.addEventListener('input', () => {
    const q = input.value.toLowerCase().trim();
    document.querySelectorAll(cardSel).forEach(c => {
      const hay = (c.dataset.title || c.textContent).toLowerCase();
      c.style.display = hay.includes(q) ? '' : 'none';
    });
  });
}
bindSearch('#searchProduct', '.product-card');
bindSearch('#searchArticle', '.article-card');
bindSearch('#adminSearch', 'tbody tr');

// Category filter (checkbox)
document.querySelectorAll('.filter-check').forEach(cb => {
  cb.addEventListener('change', () => {
    const active = Array.from(document.querySelectorAll('.filter-check:checked')).map(x => x.value);
    document.querySelectorAll('.product-card').forEach(c => {
      if (!active.length) { c.style.display = ''; return; }
      c.style.display = active.includes(c.dataset.cat) ? '' : 'none';
    });
  });
});

// Sort
const sortSel = document.querySelector('#sortBy');
if (sortSel) {
  sortSel.addEventListener('change', () => {
    const grid = document.querySelector('#productGrid');
    if (!grid) return;
    const items = Array.from(grid.children);
    const v = sortSel.value;
    items.sort((a, b) => {
      const pa = +a.dataset.price, pb = +b.dataset.price;
      if (v === 'low') return pa - pb;
      if (v === 'high') return pb - pa;
      return (a.dataset.title || '').localeCompare(b.dataset.title || '');
    });
    items.forEach(i => grid.appendChild(i));
  });
}

// Gallery thumbnail switch
document.querySelectorAll('.pd-thumbs .thumb').forEach(t => {
  t.addEventListener('click', () => {
    document.querySelectorAll('.pd-thumbs .thumb').forEach(x => x.classList.remove('active'));
    t.classList.add('active');
    const main = document.querySelector('.pd-main .code');
    if (main) main.textContent = t.dataset.label || main.textContent;
  });
});

// Quantity selector
document.querySelectorAll('.qty').forEach(q => {
  const input = q.querySelector('input');
  q.querySelector('.qty-dec')?.addEventListener('click', () => {
    input.value = Math.max(1, (+input.value || 1) - 1);
    input.dispatchEvent(new Event('change'));
  });
  q.querySelector('.qty-inc')?.addEventListener('click', () => {
    input.value = (+input.value || 1) + 1;
    input.dispatchEvent(new Event('change'));
  });
});

// Payment method selector
document.querySelectorAll('.pm').forEach(p => {
  p.addEventListener('click', () => {
    document.querySelectorAll('.pm').forEach(x => x.classList.remove('selected'));
    p.classList.add('selected');
    const label = document.querySelector('#pmLabel');
    if (label) label.textContent = p.dataset.method || '';
  });
});

// Upload payment proof
const upload = document.querySelector('#uploadProof');
if (upload) {
  const input = upload.querySelector('input[type=file]');
  upload.addEventListener('click', () => input.click());
  input.addEventListener('change', () => {
    upload.querySelector('.upload-label').textContent =
      input.files[0] ? `Selected: ${input.files[0].name}` : 'Click to upload proof';
  });
}

// Simple form validation
document.querySelectorAll('form[data-validate]').forEach(form => {
  form.addEventListener('submit', (e) => {
    let ok = true;
    form.querySelectorAll('[required]').forEach(f => {
      if (!String(f.value || '').trim()) {
        ok = false;
        f.style.borderColor = 'var(--danger)';
      } else {
        f.style.borderColor = '';
      }
    });
    if (!ok) {
      e.preventDefault();
      alert('Please complete the required fields.');
    }
  });
});

// Admin login → redirect to dashboard (demo)
const loginForm = document.querySelector('#adminLoginForm');
if (loginForm) {
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    window.location.href = 'dashboard.html';
  });
}

// Tabs
document.querySelectorAll('[data-tab]').forEach(t => {
  t.addEventListener('click', (e) => {
    e.preventDefault();
    const group = t.dataset.tab;
    document.querySelectorAll(`[data-tab="${group}"]`).forEach(x => x.classList.remove('active'));
    t.classList.add('active');
    document.querySelectorAll(`[data-panel^="${group}:"]`).forEach(p => p.style.display = 'none');
    const panel = document.querySelector(`[data-panel="${group}:${t.dataset.target}"]`);
    if (panel) panel.style.display = '';
  });
});
