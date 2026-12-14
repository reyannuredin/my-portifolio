(() => {
    const $ = (s) => document.querySelector(s);
    const $$ = (s) => [...document.querySelectorAll(s)];
    const nav = $('.nav-links'), btn = $('.menu-btn'), toTop = $('.to-top');
    const links = $$('.nav-links a');

    // Mobile menu
    const setMenu = (open) => {
        nav.classList.toggle('open', open);
        btn.setAttribute('aria-expanded', open);
        btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    btn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
    addEventListener('resize', () => { if (innerWidth > 800) setMenu(false); });

    // Highlight the current section in the navigation
    const setActive = (id) => links.forEach((a) => a.classList.toggle('active', a.hash === '#' + id));
    if ('IntersectionObserver' in window) {
        const spy = new IntersectionObserver((entries) => {
            entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
        }, { rootMargin: '-45% 0px -50% 0px' });
        $$('main section[id]').forEach((s) => spy.observe(s));

        // Reveal content as it scrolls into view
        const io = new IntersectionObserver((entries, obs) => {
            entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); } });
        }, { threshold: 0.12 });
        $$('.reveal').forEach((el) => io.observe(el));
    } else {
        $$('.reveal').forEach((el) => el.classList.add('in'));
    }

    // Back-to-top button; also marks Contact active at the very bottom of the page
    const onScroll = () => {
        toTop.classList.toggle('show', scrollY > 600);
        if (innerHeight + scrollY >= document.body.scrollHeight - 4) setActive('contact');
    };
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
})();
