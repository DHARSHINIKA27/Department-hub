const EVENTS = [
  {
    title: "Teachers' Day Celebration",
    date: "2025-09-05",
    category: "Teachers' Day",
    status: "Past",
    description: "Celebrating our amazing faculty with performances and games.",
    media: ["teacher1.jpg", "t2.jpg"]
  },
  {
    title: "CTUG Coding Club Hackathon",
    date: "2025-11-15",
    category: "Competition",
    status: "Upcoming",
    description: "Students showcase coding skills in a 24-hour hackathon filled with creativity and innovation.",
    media: ["codeee.mp4", "code52.jpg", "code522.jpg"]
  },
  {
    title: "Fresh Fusion Event",
    date: "2025-08-20",
    category: "Cultural",
    status: "Past",
    description: "Welcoming new students with fun activities and performances.",
    media: ["Screenshot 2025-10-26 204042.png", "Screenshot 2025-10-26 204403.png"]
  },
  {
    title: "Parents Meeting Meetup",
    date: "2025-10-10",
    category: "Meeting",
    status: "Upcoming",
    description: "Parents meet with faculty to discuss academic progress and achievements.",
    media: ["p1.jpg", "p2.jpg"]
  }
];

function createElement(type, options = {}, children = []) {
  const el = document.createElement(type);
  Object.entries(options).forEach(([key, value]) => {
    if (key === 'className') el.className = value;
    else if (key === 'textContent') el.textContent = value;
    else if (key === 'innerHTML') el.innerHTML = value;
    else el.setAttribute(key, value);
  });
  (Array.isArray(children) ? children : [children]).forEach(child => {
    if (child) el.appendChild(child);
  });
  return el;
}

function injectStyles() {
  const css = `
  * { margin: 0; padding: 0; box-sizing: border-box; font-family: 'Poppins', sans-serif; }
  body { background: white; color: #333; overflow-x: hidden; }
  header { display: flex; justify-content: space-between; align-items: center; padding: 20px 50px; background: rgba(0,0,0,0.7); color: white; position: sticky; top: 0; z-index: 100; box-shadow: 0 4px 10px rgba(0,0,0,0.3); }
  .logo { font-size: 24px; font-weight: bold; display: flex; align-items: center; gap: 8px; }
  nav { display: flex; gap: 20px; align-items: center; }
  nav a { color: white; text-decoration: none; font-weight: 500; display: flex; align-items: center; gap: 5px; transition: 0.3s; }
  nav a:hover { color: #00e0ff; transform: scale(1.1); }
  .events-banner { text-align: center; background: linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.6)), url('eventbanner.jpg') center/cover no-repeat; color: white; padding: 100px 20px 60px; text-shadow: 2px 2px 10px rgba(0,0,0,0.8); }
  .events-banner h1 { font-size: 2.5em; font-weight: 700; }
  .events-banner p { font-size: 1.2em; margin-top: 10px; }
  .events-container { display: flex; flex-wrap: wrap; justify-content: center; gap: 25px; padding: 50px 20px; }
  .event-card { background: white; border-radius: 15px; width: 320px; padding: 20px; text-align: center; box-shadow: 0 8px 16px rgba(0,0,0,0.2); transition: transform 0.4s ease, box-shadow 0.4s ease; cursor: pointer; }
  .event-card:hover { transform: translateY(-10px) scale(1.05); box-shadow: 0 12px 25px rgba(0,128,255,0.5), 0 0 15px rgba(0,224,255,0.4); }
  .event-card img, .event-card video { width: 100%; height: 180px; border-radius: 12px; object-fit: cover; margin-bottom: 10px; }
  .event-card h3 { color: #007bff; font-size: 1.3em; margin: 10px 0 5px; transition: color 0.3s ease; }
  .event-card:hover h3 { color: #00e0ff; }
  .event-card p { font-size: 0.9rem; margin-bottom: 8px; }
  .category { display: inline-block; padding: 5px 10px; background: #e0f3ff; color: #007bff; border-radius: 50px; font-size: 0.8rem; margin-bottom: 8px; }
  .status { font-size: 0.85rem; font-weight: 600; color: #555; margin-bottom: 8px; }
  footer { text-align: center; padding: 20px; background: rgba(0,0,0,0.7); color: white; font-size: 0.9em; letter-spacing: 0.5px; margin-top: 30px; }
  @media (max-width: 768px) {
    nav { flex-direction: column; gap: 10px; }
    .events-banner h1 { font-size: 2em; }
    .event-card { width: 90%; }
  }
  `;
  const style = createElement('style', { innerHTML: css });
  document.head.appendChild(style);
}

function buildLayout() {
  const app = document.getElementById('app');
  if (!app) return console.error('#app element not found');

  const header = createElement('header', {}, [
    createElement('div', { className: 'logo' }, [
      createElement('span', { className: 'material-icons', textContent: 'event' }),
      createElement('span', { textContent: 'CTUG DEPARTMENT HUB' }),
    ]),
    createElement('nav', {}, [
      ['home.html', 'Home'], ['about.html', 'About'], ['facilities.html', 'Facilities'], ['faculty.html', 'Faculty'], ['alumini.html', 'Alumni'], ['portfolio.html', 'Portfolio'], ['event.html', 'Event'], ['contact.html', 'Contact']
        .map(([href, text]) => createElement('a', { href, textContent: text }))
    ])
  ]);

  const banner = createElement('section', { className: 'events-banner' }, [
    createElement('h1', { textContent: 'Department Events' }),
    createElement('p', { textContent: 'Explore our past and upcoming activities, competitions, and celebrations' })
  ]);

  const container = createElement('div', { className: 'events-container', id: 'events-container' });

  const footer = createElement('footer', { textContent: '© 2025 CTUG Department Hub' });

  app.appendChild(header);
  app.appendChild(banner);
  app.appendChild(container);
  app.appendChild(footer);

  return container;
}

function renderEvents(container) {
  EVENTS.forEach(ev => {
    const card = createElement('div', { className: 'event-card' });

    card.innerHTML = `
      <h3>${ev.title}</h3>
      <span class="category">${ev.category}</span>
      <p class="status">${ev.status} | ${new Date(ev.date).toDateString()}</p>
      <p>${ev.description}</p>
    `;

    ev.media.forEach(file => {
      if (/\.(mp4|webm)$/i.test(file)) {
        const video = createElement('video', { src: file, controls: true });
        card.appendChild(video);
      } else {
        const img = createElement('img', { src: file, alt: ev.title });
        card.appendChild(img);
      }
    });

    container.appendChild(card);
  });
}

function init() {
  injectStyles();
  const container = buildLayout();
  if (container) renderEvents(container);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

