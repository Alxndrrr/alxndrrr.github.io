(() => {
    if (!['https://www.alxndrr.nl', 'https://films.alxndrr.nl'].includes(location.origin)) return;

    const id = document.currentScript.dataset.measurementId;
    if (!/^G-[A-Z0-9]+$/.test(id)) return;
    const panel = document.getElementById('analytics-choice');
    const settings = document.getElementById('analytics-settings');
    const status = document.getElementById('analytics-status');
    const lifetime = 180 * 86400;
    const cookieOptions = '; Domain=alxndrr.nl; Path=/; Secure; SameSite=Lax';
    const preference = 'alxndrr_stats_v1';
    const disabled = 'ga-disable-' + id;
    let loaded = false;

    function readChoice() {
        try {
            return document.cookie.split('; ').find(item => item.startsWith(preference + '='))?.split('=')[1];
        } catch {
            return undefined;
        }
    }

    function setCookie(name, value, age) {
        try {
            document.cookie = name + '=' + value + '; Max-Age=' + age + cookieOptions;
        } catch {
            // Geen meting als de browser de keuze niet kan opslaan.
        }
    }

    function start() {
        if (loaded || readChoice() !== 'yes') return;
        loaded = true;
        window[disabled] = false;
        window.dataLayer = window.dataLayer || [];
        function gtag() { window.dataLayer.push(arguments); }
        gtag('consent', 'default', {
            analytics_storage: 'granted',
            ad_storage: 'denied',
            ad_user_data: 'denied',
            ad_personalization: 'denied'
        });
        gtag('js', new Date());
        gtag('config', id, {
            allow_google_signals: false,
            allow_ad_personalization_signals: false,
            cookie_domain: 'alxndrr.nl',
            cookie_expires: lifetime,
            cookie_update: false,
            page_location: location.origin + location.pathname,
            page_referrer: document.referrer.split(/[?#]/)[0]
        });
        const tag = document.createElement('script');
        tag.async = true;
        tag.referrerPolicy = 'origin';
        tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
        document.head.appendChild(tag);
    }

    function stop() {
        window[disabled] = true;
        for (const name of ['_ga', '_ga_' + id.slice(2)]) {
            setCookie(name, '', 0);
        }
        if (loaded) location.reload();
    }

    function sync() {
        const choice = readChoice();
        panel.hidden = choice === 'yes' || choice === 'no';
        settings.setAttribute('aria-expanded', String(!panel.hidden));
        if (choice === 'yes') start();
        else if (loaded) stop();
    }

    settings.hidden = false;
    settings.addEventListener('click', () => {
        const choice = readChoice();
        status.hidden = !choice;
        status.textContent = choice === 'yes' ? 'Je hebt toestemming gegeven. Kies ‘Weigeren’ om die in te trekken.' : 'Je hebt statistieken geweigerd.';
        panel.hidden = false;
        settings.setAttribute('aria-expanded', 'true');
        panel.focus();
    });
    for (const button of panel.querySelectorAll('button[data-choice]')) {
        button.addEventListener('click', () => {
            const choice = button.dataset.choice;
            setCookie(preference, choice, lifetime);
            panel.hidden = true;
            settings.setAttribute('aria-expanded', 'false');
            if (choice === 'yes') start();
            else stop();
        });
    }
    window.addEventListener('pageshow', event => {
        if (event.persisted) sync();
    });
    document.addEventListener('visibilitychange', () => {
        if (!document.hidden && readChoice() !== 'yes' && loaded) stop();
    });
    sync();
})();
