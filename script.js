
const content = document.getElementById('screenContent');
const scrollTrack = document.getElementById('screenScrollbar');
const scrollThumb = document.getElementById('screenScrollbarThumb');
const navButtons = [...document.querySelectorAll('.nav-btn')];
const nav = document.querySelector('.nav');

let scrollbarDragOffset = 0;
let scrollbarDragging = false;

function syncScrollbar() {
  const scrollable = content.scrollHeight - content.clientHeight;

  if (scrollable <= 0) {
    scrollTrack.hidden = true;
    return;
  }

  scrollTrack.hidden = false;

  const trackHeight = scrollTrack.clientHeight;
  if (trackHeight <= 0) return;

  const thumbHeight = Math.min(
    trackHeight,
    Math.max(18, trackHeight * content.clientHeight / content.scrollHeight)
  );

  const maxThumbTop = trackHeight - thumbHeight;
  const progress = content.scrollTop / scrollable;

  scrollThumb.style.height = `${thumbHeight}px`;
  scrollThumb.style.top = `${maxThumbTop * progress}px`;

  scrollTrack.setAttribute(
    'aria-valuenow',
    String(Math.round(progress * 100))
  );
}

function dragScrollbarTo(event) {
  const trackRect = scrollTrack.getBoundingClientRect();
  const thumbHeight = scrollThumb.offsetHeight;
  const maxThumbTop = trackRect.height - thumbHeight;

  if (maxThumbTop <= 0) return;

  const thumbTop = Math.max(
    0,
    Math.min(
      maxThumbTop,
      event.clientY - trackRect.top - scrollbarDragOffset
    )
  );

  content.scrollTop =
    (thumbTop / maxThumbTop) *
    (content.scrollHeight - content.clientHeight);
}

const pages = {
  home: `
    <section class="page home-page">
      <div class="hero-copy">
        <p class="eyebrow">
          CREATIVE DIRECTION · ANALYSIS · PROJECT MANAGEMENT / 2026
        </p>
        <h1>Strategy.<br>Insight.<br><em>Impact.</em></h1>
        <p class="intro">
          I connect the details, recognize patterns, and bring people and
          projects together to make work better.
        </p>
        <button class="gold-button" data-page="projects">
          Explore selected work <span>↗</span>
        </button>
      </div>

      <div class="hero-mark" aria-hidden="true">
        <span>Q</span><i>✳</i>
      </div>

      <div class="home-foot">
        <span>PROJECT MANAGER</span>
        <span>ANALYTICAL THINKER</span>
        <span>TECHNOLOGY BUILDER</span>
      </div>
    </section>
  `,

  vision: `
    <section class="page">
      <p class="section-kicker">THE APPROACH</p>
      <h2>Vision that drives<br>excellence.</h2>

      <p class="page-lead">
        I bring people, processes, information and technology together
        to move meaningful work forward.
      </p>

      <div class="vision-grid">
        <article class="info-card">
          <span class="symbol">✳</span>
          <h3>Project leadership</h3>
          <p>
            Organizing people, priorities, timelines, and deliverables
            so work keeps moving.
          </p>
        </article>

        <article class="info-card">
          <span class="symbol">⌁</span>
          <h3>Business analysis</h3>
          <p>
            Finding connections, asking better questions, and turning
            information into action.
          </p>
        </article>

        <article class="info-card">
          <span class="symbol">▦</span>
          <h3>Data & technology</h3>
          <p>
            Using data and practical technology to understand problems
            and improve experiences.
          </p>
        </article>

        <article class="info-card">
          <span class="symbol">✧</span>
          <h3>Quality mindset</h3>
          <p>
            Reviewing the details, testing what matters, and making
            the final result stronger.
          </p>
        </article>
      </div>
    </section>
  `,

  projects: `
    <section class="page">
      <p class="section-kicker">A SELECTION OF MY WORK / 01—03</p>
      <h2>Selected work.</h2>

      <p class="page-lead">
        A few examples of how I connect analysis, technology, learning
        and user experience.
      </p>

      <div class="project-grid">
        <article class="project-card" data-project="onetouch">
          <span class="project-no">01 / PROCESS EXCELLENCE</span>
          <h3>OneTouch</h3>
          <span class="tag">BUSINESS ANALYSIS · PRODUCT CONCEPT</span>
          <p>
            A ServiceNow-inspired workspace concept with ticket intelligence,
            parent-child relationships and attention highlights.
          </p>
          <span class="open">Open project ↗</span>
        </article>

        <article class="project-card" data-project="beatdrop">
          <span class="project-no">02 / RHYTHM & LOGIC</span>
          <h3>BeatDrop</h3>
          <span class="tag">INTERACTIVE MUSIC · TYPING GAME</span>
          <p>
            A rhythm-based typing game with keyboard practice, tempo controls,
            MIDI imports and performance replays.
          </p>
          <span class="open">Open project ↗</span>
        </article>

        <article class="project-card" data-project="tecla">
          <span class="project-no">03 / LANGUAGE & LEARNING</span>
          <h3>Tecla</h3>
          <span class="tag">INTERACTIVE LEARNING · GAME DESIGN</span>
          <p>
            A Spanish and touch-typing game that turns falling words
            into an interactive learning experience.
          </p>
          <span class="open">Open project ↗</span>
        </article>
      </div>
    </section>
  `,

  about: `
    <section class="page">
      <p class="section-kicker">ABOUT ME</p>
      <h2>Curious by nature.<br>Focused on what connects.</h2>

      <div class="about-copy">
        <p>
          My career journey has taken me from telecommunications and customer
          service to data analytics, technical support, leadership, and
          technology innovation. Backed by a degree in Business Administration
          with a concentration in Project Management, I've spent the last
          eight years learning how to solve problems, support people, and
          improve processes from multiple perspectives.
        </p>

        <p>
          What drives me is curiosity. I enjoy asking questions, finding
          patterns, and understanding how individual pieces connect to create
          the bigger picture. Through i.c.Stars Milwaukee, I've continued
          building skills in technology, business analysis, SQL, and project
          management while developing solutions that blend analytical
          thinking with human-centered problem solving.
        </p>

        <p>
          Beyond work, I love creating, building, and reimagining. Whether
          it's a DIY project, a home redesign, or exploring unconventional
          housing concepts, I'm always looking for ways to transform
          something ordinary into something new. Container homes are a
          particular passion of mine.
        </p>
      </div>
    </section>
  `,

  contact: `
    <section class="page">
      <p class="section-kicker">LET'S CONNECT</p>
      <h2>Let's build something<br>great together.</h2>

      <p class="page-lead">
        Have a project, an opportunity, or an idea worth exploring?
        I'd love to connect.
      </p>

      <div class="contact-links">
        <a href="mailto:quebell1982@gmail.com">
          Email Q ↗
        </a>

        <a
          href="https://www.linkedin.com/in/queshabell"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn ↗
        </a>

        <a
          href="https://docs.google.com/document/d/19qMQOMKOtX7RdspWfdqqNnwVXrkDj_ea/edit?ouid=117804450004729346311&rtpof=true&sd=true&usp=sharing"
          target="_blank"
          rel="noreferrer"
        >
          Analyst resume ↗
        </a>

        <a
          href="https://docs.google.com/document/d/1bDnqAYiGBADvcpfDg38RA6L4-C6jZ0P3/edit?ouid=117804450004729346311&rtpof=true&sd=true&usp=sharing"
          target="_blank"
          rel="noreferrer"
        >
          Project management resume ↗
        </a>

        <a
          href="https://docs.google.com/document/d/1wXCWg9iyIzkGT_9hG7AsPFH0OGw1FbUT/edit?usp=sharing"
          target="_blank"
          rel="noreferrer"
        >
          IT Help Desk resume ↗
        </a>
      </div>
    </section>
  `
};

const projects = {
  onetouch: {
    name: 'OneTouch',
    url: 'https://lbell4stars.github.io/Que_Bell_Professional_Portfolio/onetouch/index.html'
  },

  beatdrop: {
    name: 'BeatDrop',
    url: 'https://lbell4stars.github.io/Que_Bell_Professional_Portfolio/BEATDROP.html'
  },

  tecla: {
    name: 'Tecla',
    url: 'https://lbell4stars.github.io/Que_Bell_Professional_Portfolio/TECLA.html'
  }
};

function showPage(page) {
  nav.classList.remove('open');

  if (!pages[page]) return;

  content.innerHTML = pages[page];

  navButtons.forEach(button => {
    button.classList.toggle(
      'active',
      button.dataset.page === page
    );
  });

  content.scrollTop = 0;
  syncScrollbar();
}

function showProject(key) {
  const project = projects[key];

  if (!project) return;

  navButtons.forEach(button => {
    button.classList.toggle(
      'active',
      button.dataset.page === 'projects'
    );
  });

  content.innerHTML = `
    <section class="page project-view">
      <div class="project-toolbar">
        <span>${project.name.toUpperCase()} / LIVE PROJECT</span>

        <div style="display:flex;gap:6px">
          <a
            class="back-btn"
            href="${project.url}"
            target="_blank"
            rel="noreferrer"
            style="text-decoration:none"
          >
            Open ↗
          </a>

          <button class="back-btn" data-page="projects">
            ← Back
          </button>
        </div>
      </div>

      <iframe
        class="project-frame"
        title="${project.name} project"
        src="${project.url}"
        loading="lazy"
        allow="fullscreen; autoplay; clipboard-read; clipboard-write"
      ></iframe>
    </section>
  `;

  content.scrollTop = 0;
  syncScrollbar();
}

document.addEventListener('click', event => {
  const page = event.target.closest('[data-page]');

  if (page) {
    event.preventDefault();
    showPage(page.dataset.page);
    return;
  }

  const project = event.target.closest('[data-project]');

  if (project) {
    showProject(project.dataset.project);
    return;
  }
});

document.querySelector('.menu-toggle').addEventListener('click', () => {
  nav.classList.toggle('open');
});

content.addEventListener('keydown', event => {
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault();

    content.scrollBy({
      top: event.key === 'ArrowDown' ? 36 : -36,
      behavior: 'smooth'
    });
  }
});

content.addEventListener('scroll', syncScrollbar, {
  passive: true
});

scrollTrack.addEventListener('pointerdown', event => {
  if (event.button !== 0) return;

  event.preventDefault();

  scrollbarDragging = true;

  const thumbRect = scrollThumb.getBoundingClientRect();

  scrollbarDragOffset =
    event.target === scrollThumb
      ? event.clientY - thumbRect.top
      : thumbRect.height / 2;

  scrollTrack.classList.add('dragging');
  scrollTrack.setPointerCapture(event.pointerId);

  dragScrollbarTo(event);
});

scrollTrack.addEventListener('pointermove', event => {
  if (scrollbarDragging) {
    dragScrollbarTo(event);
  }
});

scrollTrack.addEventListener('pointerup', () => {
  scrollbarDragging = false;
  scrollTrack.classList.remove('dragging');
});

scrollTrack.addEventListener('pointercancel', () => {
  scrollbarDragging = false;
  scrollTrack.classList.remove('dragging');
});

scrollTrack.addEventListener('keydown', event => {
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault();

    content.scrollBy({
      top: event.key === 'ArrowDown' ? 36 : -36,
      behavior: 'smooth'
    });
  }
});

window.addEventListener('resize', syncScrollbar);

showPage('home');

// Procedural rain animation
const canvas = document.getElementById('rain');
const ctx = canvas.getContext('2d');

let w = 0;
let h = 0;
let drops = [];

const reduced = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  w = innerWidth;
  h = innerHeight;

  canvas.width = w * dpr;
  canvas.height = h * dpr;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  drops = Array.from(
    { length: Math.max(75, Math.round(w * h / 9500)) },
    () => makeDrop(true)
  );
}

function makeDrop(initial = false) {
  const depth = Math.random();

  return {
    x: Math.random() * w,
    y: initial ? Math.random() * h : -20 - Math.random() * h * 0.15,
    len: 8 + depth * 22,
    speed: 8 + depth * 18,
    alpha: 0.08 + depth * 0.24,
    width: 0.45 + depth * 0.8,
    drift: 1.1 + depth * 2.1
  };
}

function draw() {
  ctx.clearRect(0, 0, w, h);

  for (let i = 0; i < drops.length; i++) {
    const drop = drops[i];

    ctx.beginPath();
    ctx.moveTo(drop.x, drop.y);

    ctx.lineTo(
      drop.x - drop.drift,
      drop.y + drop.len
    );

    ctx.strokeStyle =
      `rgba(205,218,238,${drop.alpha})`;

    ctx.lineWidth = drop.width;
    ctx.lineCap = 'round';
    ctx.stroke();

    drop.x -= drop.drift;
    drop.y += drop.speed;

    if (drop.y > h + 30 || drop.x < -30) {
      drops[i] = makeDrop();
    }
  }

  if (!reduced) {
    requestAnimationFrame(draw);
  }
}

resize();

if (reduced) {
  draw();
} else {
  draw();
}

window.addEventListener('resize', resize);
