(() => {
    if (!['https://www.alxndrr.nl', 'https://films.alxndrr.nl'].includes(location.origin)) return;

    window.plausible = window.plausible || function () {
        (window.plausible.q = window.plausible.q || []).push(arguments);
    };
    window.plausible.init = window.plausible.init || function (options) {
        window.plausible.o = options || {};
    };
    window.plausible.init();

    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://stats.alxndrr.nl/js/pa-BZEwdrSvBVntTJiKVfUSP.js';
    document.head.appendChild(script);
})();
