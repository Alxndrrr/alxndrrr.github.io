/* Mobile navigation adapted from Ghost theme assets/js/init.js (MIT). */
document.documentElement.classList.replace('no-js', 'js');

(() => {
    const button = document.querySelector('.gh-burger');
    const nav = document.querySelector('#main-navigation');
    const root = document.documentElement;
    const mobile = matchMedia('(max-width:767px)');
    const background = [...document.querySelectorAll('.site-content,.site-footer')];
    let scrollPosition = 0;
    function close(restoreFocus = false) {
        if (!document.body.classList.contains('gh-head-open')) return;
        document.body.classList.remove('gh-head-open');
        root.classList.remove('gh-navigation-open');
        root.style.removeProperty('--gh-navigation-scroll-top');
        button.setAttribute('aria-expanded', 'false');
        button.setAttribute('aria-label', 'Menu openen');
        background.forEach(el => el.inert = false);
        window.scrollTo({top:scrollPosition,behavior:'instant'});
        if (restoreFocus) button.focus();
    }
    button?.addEventListener('click', () => {
        if (document.body.classList.contains('gh-head-open')) return close();
        if (!mobile.matches) return;
        scrollPosition = window.scrollY;
        root.style.setProperty('--gh-navigation-scroll-top', `${-scrollPosition}px`);
        root.classList.add('gh-navigation-open');
        document.body.classList.add('gh-head-open');
        button.setAttribute('aria-expanded','true');
        button.setAttribute('aria-label','Menu sluiten');
        background.forEach(el => el.inert = true);
    });
    document.addEventListener('keydown', event => {
        if (!document.body.classList.contains('gh-head-open')) return;
        if (event.key === 'Escape') {event.preventDefault();close(true);}
        if (event.key === 'Tab') {
            const nodes = [...document.querySelector('#gh-head').querySelectorAll('a,button')].filter(el => el.getClientRects().length);
            const first=nodes[0],last=nodes.at(-1);
            if(event.shiftKey && document.activeElement===first){event.preventDefault();last.focus();}
            else if(!event.shiftKey && document.activeElement===last){event.preventDefault();first.focus();}
        }
    });
    nav?.addEventListener('click', event => {if(event.target.closest('a'))close();});
    mobile.addEventListener('change', () => {if(!mobile.matches)close();});
})();

/* Static absolute dates remain useful without JS; relative text follows the reader's clock. */
(() => {
 const dates=[...document.querySelectorAll('time[data-relative-date]')];
 if(!dates.length)return;
 const relative=new Intl.RelativeTimeFormat('nl-NL',{numeric:'auto'});
 const calendarDay=value=>{const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Amsterdam',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(value);const part=type=>Number(parts.find(p=>p.type===type).value);return Date.UTC(part('year'),part('month')-1,part('day'))/86400000;};
 function refresh(){const today=calendarDay(new Date());dates.forEach(el=>{const date=new Date(el.dateTime);if(!Number.isFinite(date.getTime()))return;const days=calendarDay(date)-today;el.textContent=Math.abs(days)<30?relative.format(days,'day'):Math.abs(days)<365?relative.format(Math.trunc(days/30),'month'):relative.format(Math.trunc(days/365),'year');});}
 refresh();setInterval(refresh,60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh();});
})();

/* Ghost-style card navigation, preserving links, controls and text selection. */
(function () {
 document.querySelectorAll('.alx-micro-card').forEach(card => {
  const destination = card.querySelector('.alx-micro-card-destination');
  if (!destination) return;
  card.addEventListener('click', event => {
   if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
   if (event.target.closest('a,button,input,textarea,select,label,video,audio,iframe,summary,[contenteditable],.kg-toggle-card')) return;
   if (window.getSelection().toString()) return;
   destination.click();
  });
 });
})();

/* Elk kijkjaar heeft een eigen pagina. Oude links met ?jaar= blijven werken. */
(() => {
    const select = document.querySelector('#film-year');
    if (!select) return;
    const url = new URL(location.href);
    const oldYear = url.searchParams.get('jaar');
    url.searchParams.delete('jaar');
    const oldOption = [...select.options].find(option => option.dataset.year === oldYear);
    if (oldOption) {
        url.pathname = oldOption.value;
        location.replace(url);
        return;
    }
    const current = select.querySelector('option[selected]').value;
    window.addEventListener('pageshow', () => { select.value = current; });
    select.addEventListener('change', () => {
        const next = new URL(location.href);
        next.pathname = select.value;
        next.searchParams.delete('jaar');
        next.hash = '';
        location.assign(next);
    });
    select.closest('.film-period').hidden = false;
})();
