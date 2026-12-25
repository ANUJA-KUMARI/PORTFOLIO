const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));

// Reveal chapter headings gently as each scrapbook page enters the viewport.
const revealTargets = document.querySelectorAll('.next-chapter .eyebrow, .next-chapter .section-title, .next-chapter .body-note, .next-chapter .sticker-button');
revealTargets.forEach(el => el.classList.add('reveal'));
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.16 });
  revealTargets.forEach(el => observer.observe(el));
} else {
  revealTargets.forEach(el => el.classList.add('visible'));
}

// Keep the active chapter reflected in the handwritten navigation.
const sections = document.querySelectorAll('main section[id]');
const links = document.querySelectorAll('.nav a');
if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
      }
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  sections.forEach(section => sectionObserver.observe(section));
}


// Interactive About Me scrapbook notes.
const aboutNotes = {
  education: { title: 'Education', icon: '🎓' },
  college: { title: 'My college', icon: '♡' },
  experience: { title: 'Experience', icon: '💻' },
  sports: { title: 'Sports', icon: '🏏' },
  interests: { title: 'Little things I love', icon: '🎧' },
  personality: { title: 'My personality', icon: '✨' },
  next: { title: "What's next?", icon: '🚀' },
  funny: { title: 'Random funny facts', icon: '🤭' }
};
const noteDialog = document.querySelector('#about-note-dialog');
const noteBackdrop = document.querySelector('.dialog-backdrop');
const noteTitle = noteDialog?.querySelector('.dialog-title');
const noteIcon = noteDialog?.querySelector('.dialog-icon');
const noteClose = noteDialog?.querySelector('.dialog-close');
let lastNoteTrigger = null;
function closeAboutNote() {
  if (!noteDialog || !noteBackdrop) return;
  noteDialog.hidden = true;
  noteBackdrop.hidden = true;
  document.body.classList.remove('note-open');
  lastNoteTrigger?.focus();
}
document.querySelectorAll('.about-note').forEach(note => {
  note.addEventListener('click', () => {
    const content = aboutNotes[note.dataset.note];
    if (!content || !noteDialog || !noteBackdrop) return;
    lastNoteTrigger = note;
    noteTitle.textContent = content.title;
    noteIcon.textContent = content.icon;
    noteDialog.hidden = false;
    noteBackdrop.hidden = false;
    document.body.classList.add('note-open');
    noteClose?.focus();
  });
});
noteClose?.addEventListener('click', closeAboutNote);
noteBackdrop?.addEventListener('click', closeAboutNote);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && noteDialog && !noteDialog.hidden) closeAboutNote();
});


// Chapter 03: click a skill-runner to hear its first-person introduction.
const languageStories = {
  python: { name: 'Python', emoji: '🐍', line: "Hiii! I'm Python. She uses me for machine learning, computer vision, data work and quick experiments. I help her move from an idea to a working model without too much fuss. Even when model training gets tricky, she keeps coming back to me — I feel like home! ♡" },
  cpp: { name: 'C++', emoji: '⚙️', line: "Hey! I'm C++. She brings me out for problem-solving, algorithms and data structures. I make her think carefully about efficiency — no shortcuts with me!" },
  c: { name: 'C', emoji: '🧩', line: "Hi, I'm C! I'm the one who makes her pay attention to memory, pointers and the little details happening under the hood. I can be strict, but I build strong fundamentals." },
  javascript: { name: 'JavaScript', emoji: '🟨', line: "Hellooo! I'm JavaScript. I make websites interactive — buttons, events, dynamic pages and all those little details that make a project feel alive." },
  typescript: { name: 'TypeScript', emoji: '🔷', line: "Hey, I'm TypeScript! I'm JavaScript's organised sibling. I help her build larger applications with clearer types and fewer unexpected surprises." },
  sql: { name: 'SQL', emoji: '🗄️', line: "I'm SQL! She calls me when data needs structure. Tables, joins and queries are my thing — I help her store information and find the right records." },
  pytorch: { name: 'PyTorch', emoji: '🔥', line: "Hey! I'm PyTorch. I join her deep-learning experiments, from building neural networks to training and evaluating computer-vision models." },
  sklearn: { name: 'Scikit-learn', emoji: '🌳', line: "Hi there, I'm Scikit-learn! I help her prepare data, train classical ML models and compare their performance. Clean experiments make me happy!" },
  fastapi: { name: 'FastAPI', emoji: '⚡', line: "I'm FastAPI! She uses me to put model predictions behind APIs, so a trained model can actually be used by an application." },
  flask: { name: 'Flask', emoji: '🧪', line: "Hello, I'm Flask! I'm a lightweight web framework she has used while building a secure online examination system. Small, flexible and ready to help!" },
  node: { name: 'Node.js & Express', emoji: '🌿', line: "We're Node.js and Express! We help her build server-side applications, REST endpoints, routes and middleware. The backend is our playground!" },
  next: { name: 'Next.js', emoji: '▲', line: "Hey, I'm Next.js! She uses me with TypeScript to build web applications and bring interfaces and application logic together." },
  docker: { name: 'Docker', emoji: '🐳', line: "Hi! I'm Docker. I help package applications and their dependencies so they can run more consistently across environments." },

  html: { name: 'HTML', emoji: '🧡', line: "Heyyy! I'm HTML. I give her web pages their structure — headings, sections, forms and all the little building blocks. I'm where every web idea begins!" },
  css: { name: 'CSS', emoji: '💙', line: "Hiii! I'm CSS. I bring colour, layout and personality to her websites. She loves experimenting with me to turn a plain page into something that feels like her!" },
  java: { name: 'Java', emoji: '☕', line: "Hello! I'm Java. I help her practise object-oriented programming and understand how structured applications are designed. I like keeping things organised!" },
};
const speechPanel = document.querySelector('#language-speech');
const speechTitle = speechPanel?.querySelector('.speech-title');
const speechText = speechPanel?.querySelector('.speech-text');
const speechKicker = speechPanel?.querySelector('.speech-kicker');
document.querySelectorAll('.code-buddy').forEach(buddy => {
  buddy.setAttribute('aria-pressed', 'false');
  buddy.addEventListener('click', () => {
    const story = languageStories[buddy.dataset.language];
    if (!story || !speechPanel) return;
    document.querySelectorAll('.code-buddy').forEach(item => {
      item.classList.remove('selected');
      item.setAttribute('aria-pressed', 'false');
    });
    buddy.classList.add('selected');
    buddy.setAttribute('aria-pressed', 'true');
    speechKicker.textContent = story.emoji + ' ' + story.name + ' says...';
    speechTitle.textContent = "Hiii! I'm " + story.name + '!';
    speechText.textContent = story.line;
    speechPanel.hidden = false;
    const playground = buddy.closest('.code-playground');
    const buddyRect = buddy.getBoundingClientRect();
    const boardRect = playground.getBoundingClientRect();
    const panelWidth = Math.min(370, boardRect.width * 0.42);
    const panelHeight = speechPanel.offsetHeight || 190;
    let left = buddyRect.right - boardRect.left + 18;
    if (left + panelWidth > boardRect.width - 12) left = buddyRect.left - boardRect.left - panelWidth - 18;
    left = Math.max(12, Math.min(left, boardRect.width - panelWidth - 12));
    let top = buddyRect.top - boardRect.top + buddyRect.height / 2 - panelHeight / 2;
    top = Math.max(58, Math.min(top, boardRect.height - panelHeight - 18));
    if (window.matchMedia('(max-width: 760px)').matches) {
      left = Math.max(12, Math.min(buddyRect.left - boardRect.left + buddyRect.width / 2 - panelWidth / 2, boardRect.width - panelWidth - 12));
      top = buddyRect.top - boardRect.top + buddyRect.height + 16;
      if (top + panelHeight > boardRect.height - 12) top = Math.max(58, buddyRect.top - boardRect.top - panelHeight - 14);
    }
    speechPanel.style.left = left + 'px';
    speechPanel.style.top = top + 'px';
    speechPanel.classList.remove('has-message');
    void speechPanel.offsetWidth;
    speechPanel.classList.add('has-message');
  });
});
