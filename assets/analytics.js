(() => {
    if (!['https://www.alxndrr.nl', 'https://films.alxndrr.nl'].includes(location.origin)) return;

    const id = document.currentScript.dataset.measurementId;
    if (!/^G-[A-Z0-9]+$/.test(id)) return;

    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    gtag('consent', 'default', {
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied'
    });
    gtag('js', new Date());
    gtag('config', id, {
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
        page_location: location.origin + location.pathname,
        page_referrer: document.referrer.split(/[?#]/)[0]
    });
    const tag = document.createElement('script');
    tag.async = true;
    tag.referrerPolicy = 'origin';
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.appendChild(tag);
})();
