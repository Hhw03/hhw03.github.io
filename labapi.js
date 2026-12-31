// Static examples. No credentials, storage, or provider requests.
(() => {
  'use strict';
  const demo = document.querySelector('#labapi .lab-demo');
  const buttons = [...demo.querySelectorAll('.lab-providers button')];
  const accounts = [
    ['https://api.moonshot.cn/v1', ['kimi-k3.2-flash', 'kimi-k3.1-pro', 'kimi-k2.6']],
    ['https://api.deepseek.com', ['deepseek-flash', 'deepseek-v4-pro']],
    ['https://api.openai.com/v1', ['gpt-4.1', 'gpt-4.1-mini', 'gpt-4.1-nano']]
  ];
  function select(index) {
    const [url, models] = accounts[index];
    buttons.forEach((button,i) => button.setAttribute('aria-pressed', String(i === index)));
    demo.querySelector('#lab-url').textContent = url;
    demo.querySelector('#lab-models').replaceChildren(...models.map(name => {
      const item = document.createElement('li');
      item.textContent = name;
      return item;
    }));
  }
  buttons.forEach((button, i) => button.addEventListener('click', () => select(i)));
  select(0);
  demo.querySelector('.lab-fallback').hidden = true;
  demo.querySelector('.lab-panel').hidden = false;
})();
