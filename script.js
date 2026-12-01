const tabs = [...document.querySelectorAll('.screen-tab')];
const panels = [...document.querySelectorAll('[role="tabpanel"]')];

function selectTab(tab, focus = false) {
  tabs.forEach((item) => {
    const selected = item === tab;
    item.classList.toggle('is-active', selected);
    item.setAttribute('aria-selected', String(selected));
    item.tabIndex = selected ? 0 : -1;
  });

  panels.forEach((panel) => {
    panel.hidden = panel.id !== tab.getAttribute('aria-controls');
  });

  if (focus) tab.focus();
}

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectTab(tab));
  tab.addEventListener('keydown', (event) => {
    let nextIndex;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') nextIndex = (index + 1) % tabs.length;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') nextIndex = (index - 1 + tabs.length) % tabs.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = tabs.length - 1;
    if (nextIndex === undefined) return;
    event.preventDefault();
    selectTab(tabs[nextIndex], true);
  });
});

// Header gains a solid, blurred background once the page scrolls.
const header = document.querySelector('.site-header');
const updateHeader = () => header?.classList.toggle('is-scrolled', window.scrollY > 24);
updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

// "Read another" cycles through public-domain excerpts in the poem card.
const poems = [
  { lang: 'hi', label: 'Geet', lines: 'बाँधो न नाव इस ठाँव, बंधु!<br>पूछेगा सारा गाँव, बंधु!<br><br>यह घाट वही जिस पर हँसकर,<br>वह कभी नहाती थी धँसकर…', poet: "सूर्यकांत त्रिपाठी 'निराला'", title: 'बाँधो न नाव', seal: 'नि' },
  { lang: 'hi', label: 'Kavita', lines: 'वह तोड़ती पत्थर;<br>देखा मैंने उसे इलाहाबाद के पथ पर—<br>वह तोड़ती पत्थर।', poet: "सूर्यकांत त्रिपाठी 'निराला'", title: 'तोड़ती पत्थर', seal: 'नि' },
  { lang: 'en', label: 'Poem', lines: '“Hope” is the thing with feathers —<br>That perches in the soul —<br>And sings the tune without the words —<br>And never stops — at all —', poet: 'Emily Dickinson', title: '“Hope” is the thing with feathers', seal: 'E' },
];
const poemCard = document.querySelector('.poem-card');
const nextPoem = document.querySelector('[data-poem-next]');
let poemIndex = 0;
nextPoem?.addEventListener('click', () => {
  poemIndex = (poemIndex + 1) % poems.length;
  const p = poems[poemIndex];
  poemCard.classList.add('is-changing');
  setTimeout(() => {
    const lines = poemCard.querySelector('[data-poem-lines]');
    const poet = poemCard.querySelector('[data-poem-poet]');
    const seal = poemCard.querySelector('[data-poem-seal]');
    lines.innerHTML = p.lines;
    poemCard.querySelector('[data-poem-label]').textContent = p.label;
    poemCard.querySelector('[data-poem-title]').textContent = p.title;
    poet.textContent = p.poet;
    seal.textContent = p.seal;
    [lines, poet, seal].forEach((el) => (p.lang === 'hi' ? el.setAttribute('lang', 'hi') : el.removeAttribute('lang')));
    seal.classList.toggle('poet-seal-en', p.lang !== 'hi');
    poemCard.classList.remove('is-changing');
  }, 300);
});

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealItems = [...document.querySelectorAll('[data-reveal]')];
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -40px 0px', threshold: .08 });

  document.documentElement.classList.add('reveal-ready');
  revealItems.forEach((item) => observer.observe(item));
}
