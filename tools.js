// Build one preview per article. The full articles also work as a no-script fallback.
(() => {
  'use strict';
  const section = document.querySelector('#tools');
  const strip = section.querySelector('#tool-strip');
  const panels = section.querySelector('#tool-panels');
  const articles = [...panels.querySelectorAll('article[data-cover]')];
  if (!articles.length) return;
  const nav = section.querySelector('.tool-nav');
  const arrows = nav.querySelector('.tool-arrows');
  const [prev, next] = arrows.querySelectorAll('button');
  const more = nav.querySelector('.tool-more');
  const back = panels.querySelector('.tool-return');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const wide = articles.length > 6;
  let selected = -1;
  let transition;
  let previousScroll = 0;

  const cards = articles.map((article, index) => {
    const title = article.querySelector('h3');
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'tool-card';
    card.setAttribute('aria-controls',article.id);
    card.setAttribute('aria-expanded','false');
    card.innerHTML =
      '<span class="tool-cover"><img alt="" loading="lazy" draggable="false"></span>' +
      '<span class="tool-copy"><span class="tool-name"></span>' +
      '<span class="tool-summary"></span><span class="tool-toggle" aria-hidden="true"></span></span>';
    card.querySelector('img').src = article.dataset.cover;
    card.querySelector('.tool-name').textContent = title.textContent;
    card.querySelector('.tool-summary').textContent = article.dataset.summary;
    card.onclick = () => choose(index === selected ? -1 : index);
    strip.append(card);
    article.hidden = true;
    return card;
  });
  strip.dataset.count = cards.length;
  section.classList.add('is-ready');
  strip.hidden = false;
  more.hidden = !wide;

  function syncArrows() {
    const end = strip.scrollWidth - strip.clientWidth;
    arrows.hidden = strip.classList.contains('is-grid') || end < 2;
    nav.hidden = arrows.hidden && !wide;
    prev.disabled = strip.scrollLeft < 2;
    next.disabled = strip.scrollLeft >= end - 2;
  }
  function move(left) {
    strip.scrollTo({left, behavior: reduced.matches ? 'instant' : 'smooth'});
  }
  function align(card) {
    const box = card.getBoundingClientRect(), rail = strip.getBoundingClientRect();
    if (box.left < rail.left - 1 || box.right > rail.right + 1)
      move(strip.scrollLeft + box.left - rail.left);
  }
  function step(direction) {
    const edge = strip.getBoundingClientRect().left;
    const stops = cards.map(card => card.getBoundingClientRect().left - edge);
    const offset = direction > 0 ? stops.find(x=>x>2) : stops.reverse().find(x=>x< -2);
    if (offset !== undefined) move(strip.scrollLeft + offset);
  }
  prev.onclick = () => step(-1);
  next.onclick = () => step(1);
  strip.addEventListener('scroll',syncArrows,{passive:true});
  if ('ResizeObserver' in window) new ResizeObserver(syncArrows).observe(strip);
  window.addEventListener('resize',syncArrows);
  strip.addEventListener('keydown', e => {
    const here = cards.indexOf(e.target);
    if (here < 0 || e.altKey || e.ctrlKey || e.metaKey) return;
    const destinations = {ArrowRight: here+1, ArrowLeft: here-1, Home:0, End:cards.length-1};
    if (!Object.hasOwn(destinations,e.key)) return;
    e.preventDefault();
    const card = cards[destinations[e.key]];
    if (card) {card.focus({preventScroll:true});align(card)}
  });

  // Demos are initialized once. Keeping their DOM preserves the last folder or figure.
  function loadDemo(article) {
    const src = article.dataset.demo;
    if (!src || article.dataset.started) return;
    const script = document.createElement('script');
    const preview = article.querySelector('.bp-preview');
    if (preview) preview.dataset.loading = '';
    article.dataset.started = 'true';
    script.src = src;
    script.onload = () => { if (preview) delete preview.dataset.loading; };
    script.onerror = () => {
      if (preview) delete preview.dataset.loading;
      delete article.dataset.started;
      script.remove();
    };
    document.head.append(script);
  }

  function show(index, animate) {
    const before = panels.getBoundingClientRect().height;
    if (transition) transition.cancel();
    const closing = index < 0;
    if (animate && !reduced.matches && panels.animate) section.dataset.resizing = '';
    section.classList.toggle('has-detail', !closing);
    const visible = closing && animate ? selected : index;
    cards.forEach((card,i) => {
      card.setAttribute('aria-expanded',String(index===i));
      articles[i].hidden = i!==visible;
      articles[i].inert = i!==index;
    });
    back.hidden = visible<0;
    selected = index;
    const article = articles[index];
    if (article) loadDemo(article);
    const after = closing ? 0 : panels.offsetHeight;
    function finish() {
      delete panels.dataset.moving;
      delete section.dataset.resizing;
      if (closing) {
        if (articles[visible]) articles[visible].hidden = true;
        back.hidden = true;
      }
      transition = null;
    }
    if (!animate || reduced.matches || !panels.animate) {finish();return}
    panels.dataset.moving = '';
    const timing = {duration:270,easing:'cubic-bezier(.23,.68,.25,1)'};
    transition = panels.animate(
      [{height:before+'px',opacity:before && closing ? 1 : .2},
       {height:after+'px',opacity:closing ? 0 : 1}],timing);
    transition.onfinish = finish;
  }
  function scroll(y, animate=true) {
    window.scrollBy({top:y,behavior:animate && !reduced.matches ? 'smooth' : 'instant'});
  }
  function reveal(index, direct=false) {
    const article = articles[index];
    const rect = article.getBoundingClientRect();
    const top = rect.top - Math.min(strip.offsetHeight + 38, innerHeight * .2);
    // Leave the active card's title in view, including on small screens.
    const delta = direct ? top : Math.min(top,rect.bottom - innerHeight + 16);
    if (direct || delta>1) scroll(delta,!direct);
  }
  function goToStrip() {
    scroll(section.getBoundingClientRect().top - 24);
  }
  function replaceHash(id) {
    if (location.hash !== '#'+id) history.replaceState(history.state,'','#'+id);
  }
  function choose(index) {
    const old = selected;
    show(index,true);
    if (index >= 0) {
      align(cards[index]);
      replaceHash(articles[index].id);
      if (strip.getBoundingClientRect().top < 0) goToStrip();
      else if (transition) transition.addEventListener('finish', () => reveal(index), {once:true});
      else reveal(index);
    } else {
      replaceHash(strip.classList.contains('is-grid') ? 'tools-all' : 'tools');
      if (cards[old]) cards[old].focus({preventScroll:true});
      if (strip.getBoundingClientRect().top<0) goToStrip();
    }
  }
  back.onclick = () => choose(-1);
  section.addEventListener('keydown', e => {
    if (e.key!=='Escape' || selected<0 || e.defaultPrevented) return;
    if (e.target.closest('.bp-folder, .nfa-canvas, select, textarea')) return;
    choose(-1);
  });
  function grid(on) {
    if (on === strip.classList.contains('is-grid')) return;
    if (on) previousScroll = strip.scrollLeft;
    strip.classList.toggle('is-grid',on);
    more.href = on ? '#tools' : '#tools-all';
    more.textContent = on ? 'Show fewer' : 'View all';
    if (!on) strip.scrollLeft = previousScroll;
    syncArrows();
  }
  function route() {
    const key = location.hash.slice(1);
    const i = articles.findIndex(a=>key===a.id || key===a.getAttribute('aria-labelledby'));
    if (i >= 0) {
      grid(false);
      show(i,false);
      align(cards[i]);
      reveal(i,true);
    } else if (key==='tools' || (wide && key==='tools-all')) {
      show(-1,false);
      grid(key==='tools-all');
      if (key==='tools-all') goToStrip();
    }
  }
  syncArrows();
  window.addEventListener('hashchange',route);
  route();
})();
