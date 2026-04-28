// Mobile menu toggle
const toggle = document.querySelector('.menu-toggle');
const links = document.querySelector('.nav-links');
if (toggle && links) {
  toggle.addEventListener('click', () => links.classList.toggle('open'));
}

// Contact form -> mailto fallback
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = data.get('name');
    const email = data.get('email');
    const phone = data.get('phone') || 'N/A';
    const topic = data.get('topic') || 'General';
    const message = data.get('message');
    const subject = encodeURIComponent(`[${topic}] New contact from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nTopic: ${topic}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:communitybuilder2024@gmail.com?subject=${subject}&body=${body}`;
    const success = document.getElementById('success');
    if (success) success.style.display = 'block';
  });
}
