(() => {
    const websites = {
        'https://www.alxndrr.nl': '99ac06fd-7b40-42b6-9b7c-b5bcb76c5d15',
        'https://films.alxndrr.nl': '24214e9d-ecd0-40b5-b521-7bc166f139ab',
    };
    const websiteId = websites[location.origin];
    if (!websiteId) return;

    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://stats.alxndrr.nl/script.js';
    script.dataset.websiteId = websiteId;
    script.dataset.domains = location.hostname;
    script.dataset.excludeSearch = 'true';
    script.dataset.excludeHash = 'true';
    script.addEventListener('load', () => {
        if (typeof window.umami?.track !== 'function') return;

        // Vaste namen, zonder linktekst of doel-URL. De browser verzorgt de navigatie.
        const links = location.hostname === 'films.alxndrr.nl' ? {
            '.film-back, .film-hero .gh-head-logo': 'Naar hoofdsite',
            '.film-section-heading a': 'Naar Momenten',
            '.film-hero-letterboxd, .film-letterboxd': 'Naar Letterboxd',
            '.film-poster-image': 'Filmposter aangeklikt',
        } : {
            '.home-feed .post-card a': 'Blog via homepage',
            '.home-feed .alx-micro-card-destination': 'Micropost via homepage',
            '.home-archive-link': 'Blogarchief via homepage',
            '.home-moments .home-section-link': 'Alle Momenten via posterstrook',
            '.home-explore a[href="/momenten/"]': 'Momenten via tweede menu',
            '.home-explore a[href="https://films.alxndrr.nl/"]': 'Naar Film stats',
            'a[href="/rss.xml"]': 'RSS aangeklikt',
            '.gh-social-links a[aria-label="Threads"]': 'Naar Threads',
            '.gh-social-links a[aria-label="Bluesky"]': 'Naar Bluesky',
        };
        for (const [selector, name] of Object.entries(links)) {
            document.querySelectorAll(selector).forEach(link => {
                link.addEventListener('click', () => window.umami.track(name));
            });
        }

        // Eén signaal per blogpagina, ook als het artikel korter is dan het scherm.
        if (!('IntersectionObserver' in window) || !document.querySelector('.post-template article.post.image-small')) return;
        const footer = document.querySelector('.site-footer');
        if (!footer) return;
        const observer = new IntersectionObserver(entries => {
            if (!entries.some(entry => entry.isIntersecting)) return;
            observer.disconnect();
            window.umami.track('Blogeinde in beeld');
        });
        observer.observe(footer);
    }, { once: true });
    document.head.appendChild(script);
})();
