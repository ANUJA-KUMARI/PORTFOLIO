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


// Chapter 03: choose a running code buddy to hear its introduction.
const languageStories = {
  python: { name: 'Python', emoji: '🐍', line: "Hiii! I'm Python. She comes to me when she wants to get things done faster without writing too much code. I keep her company while she's training ML models. Sometimes we struggle together, but she always comes back to me because I feel like home for her. ♡" },
  c: { name: 'C', emoji: '🧩', line: "Hey! I'm C. I make her slow down and think about every little detail — memory, pointers and what's happening under the hood. I can be a tough one, but I make her think like a programmer!" },
  javascript: { name: 'JavaScript', emoji: '🟨', line: "Hiii! I'm JavaScript. I bring her pages to life with clicks, interactions and animations. Whenever she wants a website to feel less like a page and more like an experience, she calls me!" },
  java: { name: 'Java', emoji: '☕', line: "Hello there! I'm Java. I like things organised and structured. She practices object-oriented programming with me and uses me to understand how bigger applications are put together." },
  html: { name: 'HTML', emoji: '🧱', line: "Hey! I'm HTML. I'm the one who gives her web pages their structure. Headings, sections, buttons — I make sure everything has a place before the styling party begins!" },
  css: { name: 'CSS', emoji: '🎨', line: "Hellooo, I'm CSS! I'm here for the colours, layouts and all the pretty details. She brings me her creative ideas, and together we make the web look like her little scrapbook." },
  sql: { name: 'SQL', emoji: '🗄️', line: "Hi! I'm SQL. She calls me when her data needs some organisation. Tables, joins and queries are my thing — I help her find exactly what she's looking for!" }
};
const speechPanel = document.querySelector('#language-speech');
const speechTitle = speechPanel?.querySelector('.speech-title');
const speechText = speechPanel?.querySelector('.speech-text');
const speechKicker = speechPanel?.querySelector('.speech-kicker');
document.querySelectorAll('.code-buddy').forEach(buddy => {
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
    speechTitle.textContent = 'Hiii! I\'m ' + story.name + '!';
    speechText.textContent = story.line;
    speechPanel.classList.remove('has-message');
    void speechPanel.offsetWidth;
    speechPanel.classList.add('has-message');
  });
});
