(() => {
  const slides = Array.from(document.querySelectorAll('.gift-slide'));
  const pause = document.getElementById('gift-pause');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0;
  let playing = !motion.matches;
  let timer;

  function showSlide(next) {
    index = (next + slides.length) % slides.length;
    slides.forEach((slide, position) => { slide.hidden = position !== index; });
  }

  function schedule() {
    clearInterval(timer);
    pause.textContent = playing ? 'Pause' : 'Play';
    pause.setAttribute('aria-label', playing ? 'Pause slides' : 'Play slides');
    if (playing && !document.hidden) timer = setInterval(() => showSlide(index + 1), 6500);
  }

  function step(offset) {
    playing = false;
    showSlide(index + offset);
    schedule();
  }

  document.getElementById('gift-prev').addEventListener('click', () => step(-1));
  document.getElementById('gift-next').addEventListener('click', () => step(1));
  pause.addEventListener('click', () => { playing = !playing; schedule(); });
  document.addEventListener('visibilitychange', schedule);
  motion.addEventListener('change', () => { if (motion.matches) { playing = false; schedule(); } });
  schedule();

  const filter = document.getElementById('gift-category');
  const search = document.getElementById('gift-search');
  const status = document.getElementById('gift-results');
  const grid = document.getElementById('gift-products');
  const more = document.getElementById('gift-more');
  const directory = document.getElementById('gift-category-directory');
  const batch = 24;
  let groups;
  let matches = [];
  let shown = 0;
  const currency = new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD' });

  function node(tag, value) {
    const element = document.createElement(tag);
    if (value !== undefined) element.textContent = value;
    return element;
  }

  function card(product) {
    const item = node('article');
    item.className = 'gift-product';
    const photo = node('img');
    photo.src = product.image;
    photo.alt = product.name;
    photo.loading = 'lazy';
    photo.decoding = 'async';
    photo.referrerPolicy = 'no-referrer';
    photo.addEventListener('error', () => photo.remove(), { once: true });
    const details = node('div');
    details.append(node('h3', product.name));
    if (product.minimum > 1) details.append(node('p', 'Minimum order ' + product.minimum));
    details.append(node('p', product.estimate == null ? 'Price on request' : 'Guide price ' + currency.format(product.estimate)));
    const action = node('a', 'Request a quote');
    const reference = 'SHD-' + product.reference.replace(/(^|-)dynamic(?=-|$)-?/gi, '$1').replace(/-$/, '');
    const brief = [
      'I’d like a quote for ' + product.name + '.',
      '',
      'Quantity: ',
      'Branding or personalisation: ',
      'Delivery postcode and country: ',
      'Date needed: ',
      '',
      'Product reference: ' + reference,
    ].join('\n');
    action.href = 'mailto:hello@samirahomedecor.com.au?subject=' + encodeURIComponent('Gift enquiry — ' + product.name)
      + '&body=' + encodeURIComponent(brief);
    details.append(action);
    item.append(photo, details);
    return item;
  }

  function renderMore() {
    const next = matches.slice(shown, shown + batch);
    grid.append(...next.map(card));
    shown += next.length;
    more.hidden = shown >= matches.length;
    const group = groups.find(group => group.name === filter.value);
    status.textContent = matches.length
      ? 'Showing ' + shown + ' of ' + matches.length + ' gifts'
      : group && !search.value.trim()
        ? 'Ask us about ' + group.name + ' using the gifting enquiry below.'
        : 'No gifts match your search.';
  }

  function refresh() {
    const words = search.value.trim().toLowerCase().split(/\s+/);
    const selected = groups.filter(group => !filter.value ||
      (filter.value === 'lifestyle' ? group.lifestyle : group.name === filter.value));
    const unique = new Map();
    for (const group of selected) {
      for (const product of group.products) {
        const text = (product.name + ' ' + group.name).toLowerCase();
        if (words.every(word => text.includes(word))) unique.set(product.reference, product);
      }
    }
    matches = [...unique.values()];
    shown = 0;
    grid.replaceChildren();
    renderMore();
  }

  fetch('/gifts-collection.json')
    .then(response => {
      if (!response.ok) throw new Error('Catalogue unavailable');
      return response.json();
    })
    .then(collection => {
      groups = collection;
      for (const group of groups) {
        const option = node('option', group.name);
        option.value = group.name;
        filter.append(option);
        const entry = node('li');
        const button = node('button', group.name);
        button.type = 'button';
        button.addEventListener('click', () => {
          filter.value = group.name;
          search.value = '';
          refresh();
          filter.focus();
        });
        entry.append(button);
        directory.append(entry);
      }
      const collectionName = new URLSearchParams(location.search).get('collection');
      if (collectionName === 'lifestyle' || groups.some(group => group.name === collectionName)) {
        filter.value = collectionName;
      }
      filter.addEventListener('change', refresh);
      search.addEventListener('input', refresh);
      more.addEventListener('click', renderMore);
      refresh();
    })
    .catch(() => { status.textContent = 'The catalogue is temporarily unavailable. Please use the gifting enquiry below.'; });
})();
