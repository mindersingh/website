// The menu's drawer, for any page. This file runs in the browser as it is: index.ts puts the list of pages (PAGES) and drawer.css
// (CSS) in front of it, and serves the whole as /site-menu.js.
//
//   const menu = siteMenu({
//     host,      the element that holds the bar with the button. the drawer goes inside it. from the bottom, it has to be as tall as the screen
//     button,    what opens and closes the menu
//     from,      'top' or 'bottom': the edge the drawer comes from
//     edge,      how far that edge is from the edge of the screen, like '2.75rem': the height of the bar
//     side,      the space at the left and right of the list. 1rem if left out
//     cover,     false leaves the page behind the open menu alone. otherwise it holds still, and a tap on it closes the menu
//     change,    called with true or false when the menu opens or closes, just before it moves
//   });
//   menu.show(true); menu.show(false); menu.open
//
// It also closes on a swipe back to its edge, Escape, the page you are on, and when the keyboard moves on.
function siteMenu({ host, button, from = 'top', edge = '0px', side, cover = true, change = () => {} }) {
  if (!document.getElementById('menu-style')) {
    const style = document.createElement('style');
    style.id = 'menu-style';
    style.textContent = CSS;
    document.head.append(style);
  }
  const make = (tag, name, parent) => {
    const el = document.createElement(tag);
    if (name) el.className = name;
    parent.append(el);
    return el;
  };
  if (cover) make('div', 'menu-cover', host).addEventListener('click', () => show(false));
  const well = make('div', 'menu-well', host);
  well.dataset.from = from;
  well.style.setProperty('--edge', edge);
  if (side) well.style.setProperty('--side', side);
  const drawer = make('div', 'menu-drawer', well);
  drawer.id = 'site-menu';
  drawer.setAttribute('role', 'navigation');
  drawer.setAttribute('aria-label', 'Menu');

  // on a wide screen the list stands in three columns
  const list = make('ul', '', drawer);
  const rows = Math.ceil(PAGES.length / 3);
  const plain = (path) => path.replace(/\/$/, '');
  list.setAttribute('role', 'list');
  list.style.setProperty('--rows', rows);
  const links = PAGES.map((page, i) => {
    const item = make('li', i % rows === rows - 1 ? 'foot' : '', list);
    const a = make('a', '', item);
    a.href = page.href;
    a.draggable = false;
    a.setAttribute('aria-label', page.title);
    if (plain(page.href) === plain(location.pathname)) a.setAttribute('aria-current', 'page');
    a.innerHTML = `<span><svg aria-hidden="true" style="--w:${page.w}" viewBox="0 0 ${page.w} 7"><path d="${page.d}"/></svg></span>`;
    return a;
  });

  let open = false;
  function show(to) {
    if (to === open) return;
    if (to) drawer.scrollTop = 0;
    else if (drawer.contains(document.activeElement)) button.focus({ preventScroll: true });
    open = to;
    change(to);
    host.classList.toggle('menu-open', to);
    button.setAttribute('aria-expanded', to);
  }
  button.setAttribute('aria-expanded', false);
  button.setAttribute('aria-controls', drawer.id);
  button.addEventListener('click', () => show(!open));
  drawer.addEventListener('click', (e) => {
    if (!e.target.closest('[aria-current]') || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault(); // you are here already
    show(false);
  });
  host.addEventListener('focusout', (e) => {
    if (open && e.relatedTarget && !host.contains(e.relatedTarget)) show(false);
  });
  addEventListener('pageshow', (e) => { if (e.persisted) show(false); });
  // before the page's own keys
  addEventListener('keydown', (e) => {
    if (!open) return;
    const i = links.indexOf(document.activeElement);
    const n = links.length;
    const to = { ArrowDown: (i + 1) % n, ArrowUp: (i < 0 ? n : i + n) - 1, Home: 0, End: n - 1 }[e.key];
    if (e.key === 'Escape') {
      show(false);
      button.focus({ preventScroll: true });
    } else if (to !== undefined) {
      e.preventDefault();
      e.stopPropagation();
      links[to % n].focus();
    } else if (cover && (/^Page/.test(e.key) || (e.key === ' ' && !host.contains(document.activeElement)))) e.preventDefault();
  }, true);

  // While it is open the page behind it holds still: only the list itself scrolls, and only where it is longer than the screen.
  const still = cover ? host : drawer;
  const long = (e) => drawer.contains(e.target) && drawer.scrollHeight > drawer.clientHeight + 1;
  still.addEventListener('wheel', (e) => { if (open && !e.ctrlKey && !long(e)) e.preventDefault(); }, { passive: false });
  let start = null; // where a swipe began that may close the menu: not one that has the list to scroll first
  still.addEventListener('touchstart', (e) => {
    const ready = from === 'top' ? drawer.scrollTop >= drawer.scrollHeight - drawer.clientHeight - 1 : drawer.scrollTop <= 0;
    start = open && ready && e.touches.length === 1 ? e.touches[0].clientY : null;
  }, { passive: true });
  still.addEventListener('touchmove', (e) => {
    if (!open) return;
    e.stopPropagation();
    if (e.touches.length > 1) return;
    if (e.cancelable && !long(e)) e.preventDefault();
    if (start !== null && (e.touches[0].clientY - start) * (from === 'top' ? -1 : 1) > 56) {
      start = null;
      show(false);
    }
  }, { passive: false });

  return { show, get open() { return open; } };
}
