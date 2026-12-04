document.addEventListener('DOMContentLoaded', () => {
    document.documentElement.classList.add('js-enabled');

    const galleryGrid = document.getElementById('gallery-grid');
    const triggers = Array.from(document.querySelectorAll('.gallery-trigger'));
    const items = Array.from(document.querySelectorAll('.gallery-item'));

    // === 1. SCROLL REVEAL ANIMACE FOTEK ===
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08 });

        items.forEach(item => observer.observe(item));
    } else {
        items.forEach(item => item.classList.add('in-view'));
    }

    // === 2. PŘEPÍNAČ ROZLOŽENÍ (MASONRY vs. MŘÍŽKA) ===
    const viewButtons = document.querySelectorAll('.view-switcher .toolbar-btn');
    viewButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const view = btn.dataset.view;
            viewButtons.forEach(b => b.classList.toggle('active', b === btn));

            if (view === 'grid') {
                galleryGrid.classList.remove('layout-masonry');
                galleryGrid.classList.add('layout-grid');
            } else {
                galleryGrid.classList.remove('layout-grid');
                galleryGrid.classList.add('layout-masonry');
            }
        });
    });

    // === 3. LIGHTBOX & PREZENTACE ===
    const lightbox = document.getElementById('lightbox');
    const lbBackdrop = document.getElementById('lightbox-backdrop');
    const lbClose = document.getElementById('lightbox-close');
    const lbImg = document.getElementById('lightbox-img');
    const lbCaption = document.getElementById('lightbox-caption');
    const lbCounter = document.getElementById('lightbox-counter');
    const lbPrev = document.getElementById('lb-prev');
    const lbNext = document.getElementById('lb-next');
    const lbThumbs = document.getElementById('lightbox-thumbs');
    const lbSlideshowBtn = document.getElementById('lb-slideshow-toggle');
    const startSlideshowBtn = document.getElementById('start-slideshow');
    const progressWrap = document.getElementById('slideshow-progress');
    const progressBar = document.getElementById('slideshow-progress-bar');

    const SLIDE_INTERVAL = 3500; // 3,5 sekundy na fotku
    let currentIndex = 0;
    let slideshowTimer = null;
    let lastFocused = null;
    let touchStartX = 0;

    // Načtení dat ze všech 12 tlačítek v HTML
    const photos = triggers.map((btn, i) => {
        const img = btn.querySelector('img');
        return {
            src: img.getAttribute('src'),
            alt: img.getAttribute('alt') || `Fotografie ${i + 1}`,
            caption: btn.dataset.caption || `Fotografie ${i + 1}`
        };
    });

    // Vygenerování pásu miniatur dole v lightboxu
    photos.forEach((photo, index) => {
        const thumbBtn = document.createElement('button');
        thumbBtn.type = 'button';
        thumbBtn.className = 'thumb-btn';
        thumbBtn.setAttribute('aria-label', `Zobrazit fotografii ${index + 1}`);
        thumbBtn.innerHTML = `<img src="${photo.src}" alt="">`;
        thumbBtn.addEventListener('click', () => {
            showPhoto(index);
            if (slideshowTimer) restartProgressBar();
        });
        lbThumbs.appendChild(thumbBtn);
    });

    const thumbButtons = Array.from(lbThumbs.querySelectorAll('.thumb-btn'));

    function formatTwoDigits(n) {
        return String(n).padStart(2, '0');
    }

    function showPhoto(index, immediate = false) {
        currentIndex = (index + photos.length) % photos.length;
        const photo = photos[currentIndex];

        const updateContent = () => {
            lbImg.src = photo.src;
            lbImg.alt = photo.alt;
            lbCaption.textContent = photo.caption;
            lbCounter.textContent = `${formatTwoDigits(currentIndex + 1)} / ${formatTwoDigits(photos.length)}`;
            lbImg.classList.remove('switching');
        };

        if (immediate) {
            updateContent();
        } else {
            lbImg.classList.add('switching');
            setTimeout(updateContent, 140);
        }

        thumbButtons.forEach((btn, i) => {
            const isActive = i === currentIndex;
            btn.classList.toggle('active', isActive);
            if (isActive) {
                btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
            }
        });
    }

    function openLightbox(index, autoPlay = false) {
        lastFocused = document.activeElement;
        showPhoto(index, true);
        lightbox.hidden = false;
        document.body.style.overflow = 'hidden';
        lbClose.focus();

        if (autoPlay) {
            startSlideshow();
        }
    }

    function closeLightbox() {
        stopSlideshow();
        lightbox.hidden = true;
        document.body.style.overflow = '';
        if (lastFocused) lastFocused.focus();
    }

    function restartProgressBar() {
        progressBar.style.transition = 'none';
        progressBar.style.width = '0%';
        void progressBar.offsetWidth;
        progressBar.style.transition = `width ${SLIDE_INTERVAL}ms linear`;
        progressBar.style.width = '100%';
    }

    function startSlideshow() {
        if (slideshowTimer) return;
        lbSlideshowBtn.classList.add('playing');
        lbSlideshowBtn.textContent = '⏸ Pozastavit';
        progressWrap.classList.add('active');
        restartProgressBar();

        slideshowTimer = setInterval(() => {
            showPhoto(currentIndex + 1);
            restartProgressBar();
        }, SLIDE_INTERVAL);
    }

    function stopSlideshow() {
        if (!slideshowTimer) return;
        clearInterval(slideshowTimer);
        slideshowTimer = null;
        lbSlideshowBtn.classList.remove('playing');
        lbSlideshowBtn.textContent = '▶ Prezentace';
        progressWrap.classList.remove('active');
        progressBar.style.transition = 'none';
        progressBar.style.width = '0%';
    }

    // Otevření kliknutím na fotku
    triggers.forEach((btn, index) => {
        btn.addEventListener('click', () => openLightbox(index, false));
    });

    // Tlačítko "Spustit prezentaci" nad galerií
    if (startSlideshowBtn) {
        startSlideshowBtn.addEventListener('click', () => openLightbox(0, true));
    }

    // Ovládací prvky lightboxu
    lbClose.addEventListener('click', closeLightbox);
    lbBackdrop.addEventListener('click', closeLightbox);

    lbPrev.addEventListener('click', () => {
        showPhoto(currentIndex - 1);
        if (slideshowTimer) restartProgressBar();
    });

    lbNext.addEventListener('click', () => {
        showPhoto(currentIndex + 1);
        if (slideshowTimer) restartProgressBar();
    });

    lbSlideshowBtn.addEventListener('click', () => {
        if (slideshowTimer) {
            stopSlideshow();
        } else {
            startSlideshow();
        }
    });

    // Klávesové zkratky (šipky, Esc, mezerník)
    document.addEventListener('keydown', (e) => {
        if (lightbox.hidden) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') {
            showPhoto(currentIndex + 1);
            if (slideshowTimer) restartProgressBar();
        }
        if (e.key === 'ArrowLeft') {
            showPhoto(currentIndex - 1);
            if (slideshowTimer) restartProgressBar();
        }
        if (e.key === ' ') {
            e.preventDefault();
            slideshowTimer ? stopSlideshow() : startSlideshow();
        }
    });

    // Gesta (swipe) pro mobily
    lightbox.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    lightbox.addEventListener('touchend', (e) => {
        const diff = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(diff) > 50) {
            showPhoto(diff < 0 ? currentIndex + 1 : currentIndex - 1);
            if (slideshowTimer) restartProgressBar();
        }
    }, { passive: true });
});