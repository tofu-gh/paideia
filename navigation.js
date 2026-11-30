// Shared navigation for the hub and every track page.
(() => {
  const header = document.querySelector('[data-paideia-header]');
  const currentTrack = header.dataset.track;
  const tracks = [
    ['literature', 'Literature'],
    ['gnosticism', 'Gnosticism'],
    ['philosophy', 'Philosophy'],
    ['french', 'French'],
    ['creative-writing', 'Creative Writing']
  ];
  const menuLink = 'block rounded px-3 py-2 hover:bg-zinc-800 focus-visible:outline focus-visible:outline-2';
  const navLink = 'rounded-md px-2 py-2 hover:bg-zinc-800 whitespace-nowrap';
  const menuPanel = 'absolute right-0 mt-2 w-48 rounded-lg border border-zinc-700 bg-[#16181c] p-1 shadow-lg';
  header.innerHTML = `
    <div class="max-w-6xl mx-auto px-3 sm:px-6 min-h-16 flex flex-wrap items-center justify-between gap-x-2">
      <a href="./index.html#overview" class="flex items-center gap-2 font-serif-display font-semibold text-lg text-zinc-100">
        <span class="hidden sm:inline-flex items-center justify-center w-8 h-8 rounded-md bg-zinc-800" aria-hidden="true">Π</span>
        Paideia
      </a>
      <nav class="flex items-center gap-0.5 sm:gap-2 text-sm font-medium text-zinc-200" aria-label="Paideia navigation">
        <a href="./index.html#mypath" class="${navLink}" data-global-path>My Path</a>
        <details class="relative">
          <summary class="${navLink} cursor-pointer list-none">Tracks <span aria-hidden="true">▾</span></summary>
          <div class="${menuPanel}">
            <a href="./index.html#syllabus" class="${menuLink} mb-1 border-b border-zinc-700" data-global-syllabus>Full syllabus</a>
            ${tracks.map(([slug, name]) => `<a href="./${slug}-degree.html" class="${menuLink}${currentTrack === slug ? ' bg-zinc-800 font-semibold' : ''}"${currentTrack === slug ? ' aria-current="page"' : ''}>${name}</a>`).join('')}
          </div>
        </details>
        <details class="relative">
          <summary class="${navLink} cursor-pointer list-none">More <span aria-hidden="true">▾</span></summary>
          <div class="${menuPanel}">
            <button id="sync-open-btn" type="button" class="${menuLink} w-full text-left">Sync: Local</button>
          </div>
        </details>
      </nav>
    </div>`;

  const menus = [...header.querySelectorAll('details')];
  document.addEventListener('click', event => {
    for (const menu of menus) {
      if (!menu.contains(event.target) || event.target.closest('a, button')) menu.open = false;
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    for (const menu of menus) {
      if (!menu.open) continue;
      menu.open = false;
      if (menu.contains(document.activeElement)) menu.querySelector('summary').focus();
    }
  });
})();

