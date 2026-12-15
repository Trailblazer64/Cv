// Mobile menu
const menuBtn = document.querySelector('.menu-btn');
const links = document.querySelector('.links');
menuBtn.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
links.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => {
    links.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  })
);

// Highlight the nav link of the section in view
const navLinks = document.querySelectorAll('.links a[href^="#"]:not(.btn)');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(l =>
        l.classList.toggle('active', l.getAttribute('href') === '#' + entry.target.id)
      );
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section[id]').forEach(s => observer.observe(s));

// Copy email
document.querySelectorAll('.copy').forEach(btn =>
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      btn.textContent = 'Copied';
    } catch {
      btn.textContent = 'Copy failed';
    }
    setTimeout(() => (btn.textContent = 'Copy'), 1800);
  })
);

// ===== BUILD JOURNAL =====
// To add an entry, copy one block, put it at the TOP of the list and edit it.
const GITHUB_USER = 'trailblazer64';
const entries = [
  {
    date: '2026-12-15',
    title: 'Built my portfolio',
    text: 'Put together this portfolio in HTML, CSS and JavaScript, with my logo, projects and toolkit. Next step is putting it live.',
    tags: ['HTML', 'CSS', 'JavaScript']
  },
  {
    date: '2026-12-13',
    title: 'Oweme is live',
    text: 'My debt tracker is now live on GitHub Pages. It records debts and payments in naira and sends WhatsApp reminders.',
    tags: ['React', 'GitHub Pages']
  },
  {
    date: '2026-12-11',
    title: 'Still building Malete',
    text: 'Working on Malete, a social app for the community. Still shipping updates.',
    tags: ['In progress']
  }
];

const list = document.getElementById('journal-list');
entries.forEach(e => {
  const li = document.createElement('li');
  li.className = 'entry';
  const time = document.createElement('time');
  time.dateTime = e.date;
  time.textContent = new Date(e.date + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  const h3 = document.createElement('h3');
  h3.textContent = e.title;
  const p = document.createElement('p');
  p.textContent = e.text;
  const tags = document.createElement('div');
  tags.className = 'tags';
  (e.tags || []).forEach(t => {
    const sp = document.createElement('span');
    sp.textContent = t;
    tags.appendChild(sp);
  });
  li.append(time, h3, p, tags);
  list.appendChild(li);
});

// ===== LIVE GITHUB STATS =====
document.getElementById('st-projects').textContent = document.querySelectorAll('.project').length;

fetch(`https://api.github.com/users/${GITHUB_USER}`)
  .then(r => r.json())
  .then(d => { if (typeof d.public_repos === 'number') document.getElementById('st-repos').textContent = d.public_repos; })
  .catch(() => {});

fetch(`https://github-contributions-api.jogruber.de/v4/${GITHUB_USER}?y=last`)
  .then(r => r.json())
  .then(d => {
    const days = d.contributions
      .filter(x => x.date <= new Date().toISOString().slice(0, 10))
      .sort((a, b) => a.date.localeCompare(b.date));
    const total = days.reduce((sum, x) => sum + x.count, 0);
    let i = days.length - 1;
    if (i >= 0 && days[i].count === 0) i--; // today may not have a commit yet
    let streak = 0;
    while (i >= 0 && days[i].count > 0) { streak++; i--; }
    document.getElementById('st-contrib').textContent = total.toLocaleString();
    document.getElementById('st-streak').textContent = streak + 'd';
  })
  .catch(() => {});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();