(() => {
    const websites = {
        'https://www.alxndrr.nl': '99ac06fd-7b40-42b6-9b7c-b5bcb76c5d15',
        'https://films.alxndrr.nl': '24214e9d-ecd0-40b5-b521-7bc166f139ab',
    };
    const websiteId = websites[location.origin];
    if (!websiteId) return;

    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://umami-antelope-72.pikapod.net/script.js';
    script.dataset.websiteId = websiteId;
    script.dataset.domains = location.hostname;
    document.head.appendChild(script);
})();
