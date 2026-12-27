(() => {
  // Reuse the selected publications for the sample library, including their original links.
  const preview = document.querySelector('.bp-preview');
  const title = preview.querySelector('.bp-title');
  const hint = preview.querySelector('.bp-hint');
  const topics = preview.querySelector('.bp-topics');
  const folder = preview.querySelector('.bp-folder');
  const papers = preview.querySelector('.bp-papers');
  const back = preview.querySelector('.bp-back');
  const toggle = preview.querySelector('.bp-switch');
  const [share, count] = toggle.querySelectorAll('button');
  const groups = ['Networks', 'Graph theory', 'Public health'].map(name => ({
    name, rows: [...document.querySelectorAll('#publications [data-topic="' + name + '"]')]
  }));
  const total = groups.reduce((n, group) => n + group.rows.length, 0);
  if (groups.some(group => !group.rows.length)) return;

  let lastTopic;
  function openTopic(group) {
    lastTopic = group.button;
    title.textContent = group.name;
    papers.replaceChildren();
    for (const row of group.rows) {
      const link = row.querySelector('h3 a').cloneNode(true);
      const year = document.createElement('small');
      year.textContent = row.querySelector('.pub-year').textContent;
      link.prepend(year);
      link.append(row.querySelector('.external').cloneNode(true));
      papers.append(link);
    }
    topics.hidden = toggle.hidden = true;
    folder.hidden = false;
    hint.textContent = 'Select a paper to open it in a new tab.';
    back.focus({preventScroll:true});
  }

  function showTopics() {
    folder.hidden = true;
    topics.hidden = toggle.hidden = false;
    title.textContent = 'Sample library';
    hint.textContent = total + ' papers · Select a bubble to see the titles.';
    lastTopic?.focus({preventScroll:true});
  }

  function setLabels(asShare) {
    share.setAttribute('aria-pressed', asShare);
    count.setAttribute('aria-pressed', !asShare);
    for (const {rows, name, button} of groups) {
      const value = asShare ? Math.round(100 * rows.length / total) + '%' : rows.length;
      button.querySelector('b').textContent = value;
      button.setAttribute('aria-label', name + ', ' + value + (asShare ? '' : value === 1 ? ' paper' : ' papers'));
    }
  }

  const largest = Math.max(...groups.map(group => group.rows.length));
  for (const group of groups) {
    const button = group.button = document.createElement('button');
    button.className = 'bp-topic';
    button.type = 'button';
    // Area encodes paper count. Keep the largest bubble within its allotted space.
    button.style.width = 43 * Math.sqrt(group.rows.length / largest) + '%';
    button.append(group.name, document.createElement('b'));
    button.addEventListener('click', () => openTopic(group));
    topics.append(button);
  }
  share.addEventListener('click', () => setLabels(true));
  count.addEventListener('click', () => setLabels(false));
  back.addEventListener('click', showTopics);
  folder.addEventListener('keydown', e => { if (e.key === 'Escape') showTopics(); });
  setLabels(true);
  preview.querySelector('.bp-chart').hidden = false;
  showTopics();
})();
