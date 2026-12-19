const filters = document.querySelector('.filters');
filters.hidden = false;
filters.addEventListener('click', event => {
  const topic = event.target.dataset.filter;
  if (!topic) return;
  for (const button of filters.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === topic));
  }
  for (const item of document.querySelectorAll('[data-topic]')) {
    item.hidden = topic !== '0' && item.dataset.topic !== topic;
  }
});

const wechat = document.querySelector('#wechat');
wechat?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('Hoantrbl');
    wechat.textContent = 'WeChat ID copied';
    setTimeout(() => { wechat.textContent = 'WeChat'; }, 2200);
  } catch {
    wechat.textContent = 'WeChat ID: Hoantrbl';
  }
});
