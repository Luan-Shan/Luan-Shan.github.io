(() => {
    const root = document.documentElement;
    const toggle = document.getElementById('language-toggle');
    const menu = document.querySelector('.navbar-toggler');
    const englishTitle = document.title;
    const chineseTitle = document.querySelector('.nav-item.active .in-zh').textContent + ' - ' +
        document.querySelector('.navbar-brand .in-zh').textContent;

    function apply(language) {
        root.lang = language;
        const chinese = language === 'zh-CN';
        document.title = chinese ? chineseTitle : englishTitle;
        toggle.setAttribute('aria-label', chinese ? '切换至英文' : 'Switch to Chinese');
        menu.setAttribute('aria-label', chinese ? '展开或收起导航' : 'Toggle navigation');
        if (window.Masonry) {
            document.querySelectorAll('[data-masonry]').forEach(element => {
                const grid = Masonry.data(element);
                if (grid) grid.layout();
            });
        }
        window.dispatchEvent(new Event('resize'));
    }

    apply(root.lang);
    toggle.hidden = false;
    toggle.addEventListener('click', () => {
        apply(root.lang === 'en' ? 'zh-CN' : 'en');
        try {
            localStorage.setItem('site-language', root.lang);
        } catch (error) { /* Switching still works without persistent storage. */ }
    });
    window.addEventListener('pageshow', event => {
        if (event.persisted) {
            try { apply(localStorage.getItem('site-language') || root.lang); } catch (error) {}
        }
    });
})();
