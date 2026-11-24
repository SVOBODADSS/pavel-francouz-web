document.addEventListener('DOMContentLoaded', () => {
    // Aktivuje JS stavy (při vypnutém JS zůstanou vidět obě sekce i všechny karty)
    document.documentElement.classList.add('js-enabled');

    // === 1. PŘEPÍNAČ KARIÉRA / ÚSPĚCHY ===
    const tabs = document.querySelectorAll('.subnav-tab');
    const panels = document.querySelectorAll('.tab-panel');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const target = tab.dataset.tab;

            tabs.forEach(t => {
                const isSelected = t === tab;
                t.classList.toggle('active', isSelected);
                t.setAttribute('aria-selected', String(isSelected));
            });

            panels.forEach(panel => {
                panel.classList.toggle('active', panel.id === `panel-${target}`);
            });

            if (target === 'kariera') {
                updateTimelineProgress();
            }
        });
    });

    // === 2. SCROLL REVEAL KARET NA ČASOVÉ OSE ===
    const timelineItems = document.querySelectorAll('.timeline-item');

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        timelineItems.forEach(item => observer.observe(item));
    } else {
        timelineItems.forEach(item => item.classList.add('in-view'));
    }

    // === 3. SVÍTÍCÍ PROGRESS LINKA PŘI SCROLLOVÁNÍ ===
    const timelineEl = document.getElementById('career-timeline');
    const progressEl = document.getElementById('timeline-progress');

    function updateTimelineProgress() {
        if (!timelineEl || !progressEl) return;
        const rect = timelineEl.getBoundingClientRect();
        const viewportMid = window.innerHeight * 0.55;
        const scrolled = viewportMid - rect.top;
        const clamped = Math.max(0, Math.min(rect.height, scrolled));
        progressEl.style.height = `${clamped}px`;
    }

    window.addEventListener('scroll', updateTimelineProgress, { passive: true });
    window.addEventListener('resize', updateTimelineProgress);
    updateTimelineProgress();

    // === 4. DETAILNÍ MODÁLNÍ OKNO PO KLIKNUTÍ NA KARTU ===
    const modal = document.getElementById('career-modal');
    const modalBackdrop = document.getElementById('modal-backdrop');
    const modalClose = document.getElementById('modal-close');
    const modalImg = document.getElementById('modal-img');
    const modalLeague = document.getElementById('modal-league');
    const modalYears = document.getElementById('modal-years');
    const modalClub = document.getElementById('modal-club');
    const modalStats = document.getElementById('modal-stats');
    const modalDesc = document.getElementById('modal-desc');

    let lastFocusedBtn = null;

    function openModal(cardBtn) {
        lastFocusedBtn = cardBtn;
        modalImg.src = cardBtn.dataset.img;
        modalImg.alt = `Pavel Francouz – ${cardBtn.dataset.club}`;
        modalLeague.textContent = cardBtn.dataset.league;
        modalYears.textContent = cardBtn.dataset.years;
        modalClub.textContent = cardBtn.dataset.club;
        modalStats.textContent = cardBtn.dataset.stats;
        modalDesc.textContent = cardBtn.dataset.desc;

        modal.hidden = false;
        document.body.style.overflow = 'hidden';
        modalClose.focus();
    }

    function closeModal() {
        modal.hidden = true;
        document.body.style.overflow = '';
        if (lastFocusedBtn) {
            lastFocusedBtn.focus();
        }
    }

    document.querySelectorAll('.timeline-card').forEach(btn => {
        btn.addEventListener('click', () => openModal(btn));
    });

    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.hidden) {
            closeModal();
        }
    });
});