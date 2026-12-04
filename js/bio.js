document.addEventListener('DOMContentLoaded', () => {
    document.documentElement.classList.add('js-enabled');

    // === 1. AUTOMATICKÝ VÝPOČET VĚKU (JAKO NA WIKIPEDII) ===
    const ageEl = document.getElementById('player-age');
    if (ageEl) {
        const birthYear = 1990;
        const birthMonth = 6; // červen
        const birthDay = 3;

        const today = new Date();
        let age = today.getFullYear() - birthYear;
        const hasHadBirthday =
            today.getMonth() + 1 > birthMonth ||
            (today.getMonth() + 1 === birthMonth && today.getDate() >= birthDay);

        if (!hasHadBirthday) {
            age -= 1;
        }
        ageEl.textContent = `(${age} let)`;
    }

    // === 2. SCROLL REVEAL KAPITOL ===
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        revealEls.forEach(el => revealObserver.observe(el));
    } else {
        revealEls.forEach(el => el.classList.add('in-view'));
    }

    // === 3. WIKIPEDIA SCROLLSPY + PRŮBĚH ČTENÍ ===
    const articles = Array.from(document.querySelectorAll('.wiki-article'));
    const tocLinks = Array.from(document.querySelectorAll('.toc-link'));
    const wikiSection = document.getElementById('encyklopedie');
    const progressBar = document.getElementById('read-progress');
    const percentLabel = document.getElementById('read-percent');

    function setActiveLink(id) {
        tocLinks.forEach(link => {
            const isActive = link.getAttribute('href') === `#${id}`;
            link.classList.toggle('active', isActive);
        });
    }

    function updateReadingState() {
        // Procentuální ukazatel čtení sekce
        if (wikiSection && progressBar && percentLabel) {
            const rect = wikiSection.getBoundingClientRect();
            const totalScrollable = Math.max(1, wikiSection.offsetHeight - window.innerHeight * 0.7);
            const passed = Math.max(0, -rect.top + window.innerHeight * 0.25);
            const pct = Math.max(0, Math.min(100, Math.round((passed / totalScrollable) * 100)));

            progressBar.style.width = `${pct}%`;
            percentLabel.textContent = `${pct} %`;
        }

        // Zvýraznění aktuálně čtené kapitoly v levém obsahu
        if (articles.length === 0) return;

        // Pokud je uživatel úplně dole na stránce, zvýrazní se poslední kapitola
        const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 20;
        if (atBottom) {
            setActiveLink(articles[articles.length - 1].id);
            return;
        }

        const triggerLine = window.innerHeight * 0.3;
        let currentId = articles[0].id;

        for (const article of articles) {
            if (article.getBoundingClientRect().top <= triggerLine) {
                currentId = article.id;
            }
        }
        setActiveLink(currentId);
    }

    window.addEventListener('scroll', updateReadingState, { passive: true });
    window.addEventListener('resize', updateReadingState);
    updateReadingState();
});