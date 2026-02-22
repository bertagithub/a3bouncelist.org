// ===== A3's Bounce List — Site JS =====

const parks = [
  { id: "oxygen-freejumping", name: "Oxygen Freejumping", city: "London (O2)", country: "UK", flag: "🇬🇧", emoji: "🏰", bounce: 5, autism: 3, food: 4, facilities: 4, value: 4, experience: 5, verdict: "Huge space, brilliant zones, but it gets loud on weekends." },
  { id: "airhop-bristol", name: "AirHop Bristol", city: "Bristol", country: "UK", flag: "🇬🇧", emoji: "🎪", bounce: 4, autism: 3, food: 3, facilities: 4, value: 4, experience: 4, verdict: "Solid all-rounder with good variety." },
  { id: "rush-birmingham", name: "Rush Trampoline Park", city: "Birmingham", country: "UK", flag: "🇬🇧", emoji: "🏙️", bounce: 4, autism: 3, food: 3, facilities: 3, value: 3, experience: 4, verdict: "Decent bounce but nothing standout." },
  { id: "newport", name: "Trampoline Park Newport", city: "Newport", country: "UK", flag: "🇬🇧", emoji: "🌉", bounce: 3, autism: 3, food: 3, facilities: 3, value: 4, experience: 3, verdict: "Budget-friendly option, does the job." },
  { id: "ibounce-exeter", name: "iBounce", city: "Exeter", country: "UK", flag: "🇬🇧", emoji: "🌿", bounce: 4, autism: 3, food: 3, facilities: 3, value: 4, experience: 4, verdict: "Surprisingly good for a smaller park." },
  { id: "leos-lekland", name: "Leo's Lekland", city: "Stockholm", country: "Sweden", flag: "🇸🇪", emoji: "🌲", bounce: 3, autism: 4, food: 4, facilities: 5, value: 3, experience: 4, verdict: "More play centre than trampoline park, but brilliant for younger kids." },
  { id: "turku", name: "Turku Trampoline Park", city: "Turku", country: "Finland", flag: "🇫🇮", emoji: "❄️", bounce: 4, autism: 4, food: 3, facilities: 4, value: 4, experience: 4, verdict: "Clean, well-run, and surprisingly spacious." },
  { id: "cardiff", name: "Trampoline Park Cardiff", city: "Cardiff", country: "UK", flag: "🇬🇧", emoji: "🏴", bounce: 3, autism: 3, food: 3, facilities: 3, value: 3, experience: 3, verdict: "Average — nothing terrible, nothing memorable." },
  { id: "funky-warehouse", name: "Funky Warehouse", city: "Cheltenham", country: "UK", flag: "🇬🇧", emoji: "🎉", bounce: 4, autism: 3, food: 3, facilities: 4, value: 4, experience: 4, verdict: "Fun and colourful — A3 loves this one." },
  { id: "airhop-gloucester", name: "AirHop Gloucester", city: "Gloucester", country: "UK", flag: "🇬🇧", emoji: "⛪", bounce: 4, autism: 3, food: 3, facilities: 3, value: 4, experience: 4, verdict: "Similar to Bristol but slightly smaller." },
  { id: "cyber-jump", name: "Cyber Jump", city: "Budapest", country: "Hungary", flag: "🇭🇺", emoji: "🎮", bounce: 4, autism: 3, food: 3, facilities: 4, value: 5, experience: 4, verdict: "Great value and unique tech-style theming." },
  { id: "eleven-park", name: "Eleven Park", city: "Budapest", country: "Hungary", flag: "🇭🇺", emoji: "🏛️", bounce: 5, autism: 4, food: 4, facilities: 5, value: 5, experience: 5, verdict: "One of the best we've ever visited. Incredible value and facilities." },
  { id: "graz", name: "Trampoline Park Graz", city: "Graz", country: "Austria", flag: "🇦🇹", emoji: "⛰️", bounce: 4, autism: 4, food: 3, facilities: 4, value: 4, experience: 4, verdict: "Clean, well-organised, good sensory environment." },
];

function avg(p) {
  return ((p.bounce + p.autism + p.food + p.facilities + p.value + p.experience) / 6).toFixed(1);
}

function tagClass(score) {
  if (score >= 4) return 'tag-green';
  if (score >= 3) return 'tag-yellow';
  return 'tag-red';
}

function trampolines(score) {
  return '🤸'.repeat(score);
}

// Render park cards
function renderParkCards(containerId, parkList) {
  const grid = document.getElementById(containerId);
  if (!grid) return;
  grid.innerHTML = parkList.map(p => `
    <a href="reviews/${p.id}.html" class="park-card">
      <div class="park-card-img">
        <span class="park-card-emoji">${p.emoji}</span>
        <span class="park-card-badge">${p.flag} ${p.country}</span>
        <span class="park-card-score-badge">${avg(p)}/5</span>
      </div>
      <div class="park-card-body">
        <h3>${p.name}</h3>
        <p class="park-card-location">${p.city}, ${p.country}</p>
        <div class="park-card-tags">
          <span class="tag ${tagClass(p.bounce)}">Bounce ${p.bounce}/5</span>
          <span class="tag ${tagClass(p.autism)}">Autism ${p.autism}/5</span>
          <span class="tag ${tagClass(p.value)}">Value ${p.value}/5</span>
        </div>
        <p class="park-card-verdict">"${p.verdict}"</p>
        <span class="park-card-link">Read review →</span>
      </div>
    </a>
  `).join('');
}

// Render ratings table
function renderRatingsTable() {
  const tbody = document.getElementById('ratingsBody');
  if (!tbody) return;
  const sorted = [...parks].sort((a, b) => avg(b) - avg(a));
  tbody.innerHTML = sorted.map(p => `
    <tr>
      <td>
        <a href="reviews/${p.id}.html" style="color:var(--forest);font-weight:700;">${p.flag} ${p.name}</a>
        <br><small style="color:var(--text-light);font-weight:400;">${p.city}</small>
      </td>
      <td>${p.country}</td>
      <td class="trampoline-score">${trampolines(p.bounce)}</td>
      <td class="trampoline-score">${trampolines(p.autism)}</td>
      <td class="trampoline-score">${trampolines(p.food)}</td>
      <td class="trampoline-score">${trampolines(p.facilities)}</td>
      <td class="trampoline-score">${trampolines(p.value)}</td>
      <td class="trampoline-score">${trampolines(p.experience)}</td>
      <td class="overall-cell">${avg(p)}</td>
    </tr>
  `).join('');
}

// Table sorting
let sortDirs = {};
function sortTable(col) {
  const tbody = document.getElementById('ratingsBody');
  if (!tbody) return;
  const rows = Array.from(tbody.rows);
  sortDirs[col] = !sortDirs[col];
  rows.sort((a, b) => {
    let aVal, bVal;
    if (col === 0) {
      aVal = a.cells[0].textContent.trim();
      bVal = b.cells[0].textContent.trim();
    } else if (col === 1) {
      aVal = a.cells[1].textContent.trim();
      bVal = b.cells[1].textContent.trim();
    } else if (col === 8) {
      aVal = parseFloat(a.cells[8].textContent);
      bVal = parseFloat(b.cells[8].textContent);
    } else {
      aVal = a.cells[col].textContent.length;
      bVal = b.cells[col].textContent.length;
    }
    if (aVal < bVal) return sortDirs[col] ? -1 : 1;
    if (aVal > bVal) return sortDirs[col] ? 1 : -1;
    return 0;
  });
  rows.forEach(r => tbody.appendChild(r));
}

// Nav scroll effect
window.addEventListener('scroll', () => {
  const nav = document.querySelector('.nav');
  if (nav) nav.classList.toggle('scrolled', window.scrollY > 20);
});

// Mobile menu toggle
function toggleMenu() {
  const links = document.querySelector('.nav-links');
  const burger = document.querySelector('.hamburger');
  if (links && burger) {
    links.classList.toggle('open');
    burger.classList.toggle('open');
  }
}

// Contact form handler (GitHub Pages uses Formspree or similar)
function handleContactForm(e) {
  e.preventDefault();
  alert('Thanks for your message! We\'ll bounce back to you soon. 🤸');
  e.target.reset();
}

// Init on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  renderParkCards('featuredParks', parks.slice().sort((a,b) => avg(b) - avg(a)).slice(0, 3));
  renderParkCards('allParks', parks.slice().sort((a,b) => avg(b) - avg(a)));
  renderRatingsTable();
  
  const form = document.getElementById('contactForm');
  if (form) form.addEventListener('submit', handleContactForm);
});
