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
