/* BIBT — institutional site interactions */
(function () {
    'use strict';

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const header = document.getElementById('siteHeader');
    const menuToggle = document.getElementById('menuToggle');
    const siteNav = document.getElementById('siteNav');
    const backTop = document.getElementById('backTop');
    const mobileQuery = window.matchMedia('(max-width: 1024px)');

    /* ---------------------------------------------------------------
       Sticky header + back to top
    --------------------------------------------------------------- */
    let scrollTicking = false;

    function onScroll() {
        const y = window.scrollY;
        if (header) header.classList.toggle('is-scrolled', y > 10);
        if (backTop) backTop.classList.toggle('is-visible', y > 600);
        scrollTicking = false;
    }

    window.addEventListener('scroll', function () {
        if (!scrollTicking) {
            window.requestAnimationFrame(onScroll);
            scrollTicking = true;
        }
    }, { passive: true });

    onScroll();

    if (backTop) {
        backTop.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
        });
    }

    /* ---------------------------------------------------------------
       Mobile menu
    --------------------------------------------------------------- */
    function closeMenu() {
        if (!siteNav || !menuToggle) return;
        siteNav.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open menu');
        document.body.classList.remove('is-locked');

        dropdownItems.forEach(function (item) {
            item.classList.remove('is-open');
            const btn = item.querySelector('.nav-sub-toggle');
            if (btn) btn.setAttribute('aria-expanded', 'false');
        });
    }

    if (menuToggle && siteNav) {
        menuToggle.addEventListener('click', function () {
            const open = !siteNav.classList.contains('is-open');
            siteNav.classList.toggle('is-open', open);
            menuToggle.setAttribute('aria-expanded', String(open));
            menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
            document.body.classList.toggle('is-locked', open);
        });

        siteNav.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', closeMenu);
        });
    }

    /* ---------------------------------------------------------------
       Dropdowns (mobile accordion)
    --------------------------------------------------------------- */
    const dropdownItems = Array.from(document.querySelectorAll('.has-dropdown'));

    dropdownItems.forEach(function (item) {
        const trigger = item.querySelector('.nav-sub-toggle');
        if (!trigger) return;

        trigger.addEventListener('click', function () {
            if (!mobileQuery.matches) return;
            const willOpen = !item.classList.contains('is-open');

            dropdownItems.forEach(function (other) {
                other.classList.remove('is-open');
                const btn = other.querySelector('.nav-sub-toggle');
                if (btn) btn.setAttribute('aria-expanded', 'false');
            });

            item.classList.toggle('is-open', willOpen);
            trigger.setAttribute('aria-expanded', String(willOpen));
        });
    });

    mobileQuery.addEventListener('change', function (event) {
        if (!event.matches) {
            closeMenu();
            dropdownItems.forEach(function (item) {
                item.classList.remove('is-open');
                const btn = item.querySelector('.nav-sub-toggle');
                if (btn) btn.setAttribute('aria-expanded', 'false');
            });
        }
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            closeMenu();
            closeSearch();
        }
    });

    /* ---------------------------------------------------------------
       Hero Showreel — Full-Bleed 5-Chapter University Story
    --------------------------------------------------------------- */
    const heroSection = document.getElementById('home');
    let slides = Array.from(document.querySelectorAll('.hero-media'));
    let chapterCopies = Array.from(document.querySelectorAll('.hero-chapter-copy'));

    const prevBtn = document.getElementById('heroPrev');
    const pauseBtn = document.getElementById('heroPause');
    const nextBtn = document.getElementById('heroNext');

    const SLIDE_MS = 5400;
    let current = 0;
    let activeChapter = 0;
    let manuallyPaused = prefersReduced;
    let elapsed = 0;
    let lastTick = 0;

    function preloadSlide(index) {
        const target = slides[(index + slides.length) % slides.length];
        if (!target) return;
        target.querySelectorAll('img').forEach(function (img) {
            if (img.loading === 'lazy') img.loading = 'eager';
        });
    }

    function goTo(index, resetTimer) {
        if (!slides.length) return;
        current = (index + slides.length) % slides.length;
        const activeSlide = slides[current];
        const nextChapter = Number(activeSlide.dataset.chapter || 0);

        slides.forEach(function (slide, i) {
            const active = i === current;
            slide.classList.toggle('is-active', active);
            slide.setAttribute('aria-hidden', String(!active));

            if (active && !prefersReduced) {
                const heroImg = slide.querySelector('.hero-img');
                if (heroImg) {
                    heroImg.style.animation = 'none';
                    void heroImg.offsetWidth;
                    heroImg.style.animation = '';
                }
            }
        });

        if (nextChapter !== activeChapter) {
            activeChapter = nextChapter;
            chapterCopies.forEach(function (copy, idx) {
                const active = idx === activeChapter;
                copy.classList.toggle('is-active', active);
                copy.setAttribute('aria-hidden', String(!active));
            });
        }

        preloadSlide(current + 1);

        if (resetTimer !== false) {
            elapsed = 0;
            lastTick = performance.now();
        }
    }

    function tick(now) {
        if (!lastTick) lastTick = now;
        const delta = now - lastTick;
        lastTick = now;

        if (!manuallyPaused && !document.hidden && slides.length > 1) {
            elapsed += delta;
            if (elapsed >= SLIDE_MS) {
                elapsed = 0;
                goTo(current + 1, false);
            }
        }

        window.requestAnimationFrame(tick);
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', function () {
            goTo(current - 1, true);
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', function () {
            goTo(current + 1, true);
        });
    }

    if (pauseBtn) {
        if (prefersReduced) {
            pauseBtn.classList.add('is-paused');
            pauseBtn.setAttribute('aria-pressed', 'true');
            pauseBtn.setAttribute('aria-label', 'Play slideshow');
        }

        pauseBtn.addEventListener('click', function () {
            manuallyPaused = !manuallyPaused;
            lastTick = performance.now();
            pauseBtn.classList.toggle('is-paused', manuallyPaused);
            pauseBtn.setAttribute('aria-pressed', String(manuallyPaused));
            pauseBtn.setAttribute('aria-label', manuallyPaused ? 'Play slideshow' : 'Pause slideshow');
        });
    }

    document.addEventListener('keydown', function (e) {
        if (!heroSection || !heroSection.contains(document.activeElement)) return;
        if (e.key === 'ArrowLeft') {
            e.preventDefault();
            goTo(current - 1, true);
        } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            goTo(current + 1, true);
        }
    });

    if (heroSection) {
        let touchStartX = 0;
        let touchStartY = 0;

        heroSection.addEventListener('touchstart', function (e) {
            if (!e.touches.length) return;
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
        }, { passive: true });

        heroSection.addEventListener('touchend', function (e) {
            if (!e.changedTouches.length) return;
            const dx = e.changedTouches[0].clientX - touchStartX;
            const dy = e.changedTouches[0].clientY - touchStartY;
            if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.2) {
                goTo(dx < 0 ? current + 1 : current - 1, true);
            }
        }, { passive: true });
    }

    document.addEventListener('visibilitychange', function () {
        lastTick = performance.now();
    });

    goTo(0, true);
    if (!prefersReduced && slides.length > 1) {
        window.requestAnimationFrame(tick);
    }

    window.BIBT_REFRESH_HERO = function () {
        slides = Array.from(document.querySelectorAll('.hero-media'));
        chapterCopies = Array.from(document.querySelectorAll('.hero-chapter-copy'));
        current = 0;
        activeChapter = -1;
        if (slides.length) goTo(0, true);
    };

    /* ---------------------------------------------------------------
       Search
    --------------------------------------------------------------- */
    const searchOverlay = document.getElementById('searchOverlay');
    const searchOpen = document.getElementById('searchOpen');
    const searchClose = document.getElementById('searchClose');
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');

    const searchData = [
        { label: 'Professional BBA — 4 Years · 120 Credits · ৳ 1,70,000/-', meta: 'Honours', href: 'program.html?slug=professional-bba' },
        { label: 'BSc in Textile – AMT (Apparel Manufacture & Technology) — 148 Credits · ৳ 2,40,000/-', meta: 'Honours', href: 'program.html?slug=bsc-textile-amt' },
        { label: 'BSc in CSE (Computer Science & Engineering) — 129 Credits · ৳ 2,26,000/-', meta: 'Honours', href: 'program.html?slug=bsc-cse' },
        { label: 'BSc in Biochemistry & Molecular Biology — 4 Years · ৳ 2,92,000/-', meta: 'Honours', href: 'program.html?slug=bsc-biochemistry' },
        { label: 'MBA (Professional) — 1 Year · 33 Credits · ৳ 47,000/-', meta: 'Postgraduate', href: 'program.html?slug=mba-professional' },
        { label: 'MBA in Apparel Merchandising — 2 Years · 60 Credits · ৳ 1,10,000/-', meta: 'Postgraduate', href: 'program.html?slug=mba-apparel-merchandising' },
        { label: 'Diploma in Library & Information Science — 1 Year · 42 Credits · ৳ 40,500/-', meta: 'Diploma', href: 'program.html?slug=diploma-library-science' },
        { label: 'Admissions — how to apply', meta: 'Admissions', href: '#admissions' },
        { label: 'Campus & facilities (Chasara, Narayanganj)', meta: 'Campus', href: '#campus' },
        { label: 'Contact BIBT — Phone, WhatsApp, Facebook & Map', meta: 'Contact', href: '#contact-hub' }
    ];

    const popularMarkup = searchResults ? searchResults.innerHTML : '';

    function renderResults(query) {
        if (!searchResults) return;
        const q = query.trim().toLowerCase();

        if (!q) {
            searchResults.innerHTML = popularMarkup;
            return;
        }

        const matches = searchData.filter(function (item) {
            return (item.label + ' ' + item.meta).toLowerCase().includes(q);
        });

        searchResults.innerHTML = '';

        if (!matches.length) {
            const empty = document.createElement('p');
            empty.className = 'search-empty';
            empty.textContent = 'No results for “' + query + '”. Try “BBA”, “admissions” or “campus”.';
            searchResults.appendChild(empty);
            return;
        }

        const list = document.createElement('div');
        list.className = 'search-result-list';

        matches.forEach(function (item) {
            const link = document.createElement('a');
            link.href = item.href;

            const label = document.createElement('span');
            label.textContent = item.label;

            const meta = document.createElement('small');
            meta.textContent = item.meta;

            link.appendChild(label);
            link.appendChild(meta);
            link.addEventListener('click', closeSearch);
            list.appendChild(link);
        });

        searchResults.appendChild(list);
    }

    function openSearch() {
        if (!searchOverlay) return;
        closeMenu();
        searchOverlay.hidden = false;
        document.body.classList.add('is-locked');
        if (searchInput) {
            searchInput.value = '';
            renderResults('');
            window.setTimeout(function () { searchInput.focus(); }, 30);
        }
    }

    function closeSearch() {
        if (!searchOverlay || searchOverlay.hidden) return;
        searchOverlay.hidden = true;
        document.body.classList.remove('is-locked');
    }

    if (searchOpen) searchOpen.addEventListener('click', openSearch);
    if (searchClose) searchClose.addEventListener('click', closeSearch);

    if (searchOverlay) {
        searchOverlay.addEventListener('click', function (e) {
            if (e.target === searchOverlay) closeSearch();
        });
    }

    if (searchInput) {
        searchInput.addEventListener('input', function () {
            renderResults(searchInput.value);
        });

        searchInput.addEventListener('keydown', function (e) {
            if (e.key === 'Enter') {
                const first = searchResults && searchResults.querySelector('a');
                if (first) first.click();
            }
        });
    }

    if (searchResults) {
        searchResults.addEventListener('click', function (e) {
            if (e.target.closest('a')) closeSearch();
        });
    }

    /* ---------------------------------------------------------------
       Scroll reveal
    --------------------------------------------------------------- */
    const revealItems = Array.from(document.querySelectorAll('.reveal'));

    revealItems.forEach(function (el) {
        const siblings = Array.from(el.parentElement.children).filter(function (child) {
            return child.classList && child.classList.contains('reveal');
        });
        const index = siblings.indexOf(el);
        if (index > 0) {
            el.style.transitionDelay = Math.min(index * 70, 280) + 'ms';
        }
    });

    /* ---------------------------------------------------------------
       Stat counters
    --------------------------------------------------------------- */
    function animateCount(el) {
        const target = Number(el.dataset.count);
        const pad = Number(el.dataset.pad || 0);
        if (!target || prefersReduced) return;

        const duration = 1300;
        const start = performance.now();

        function frame(now) {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const value = Math.round(target * eased);
            el.textContent = pad ? String(value).padStart(pad, '0') : String(value);
            if (progress < 1) window.requestAnimationFrame(frame);
        }

        el.textContent = pad ? '0'.repeat(pad) : '0';
        window.requestAnimationFrame(frame);
    }

    if (!prefersReduced && 'IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

        revealItems.forEach(function (el) { revealObserver.observe(el); });

        const counterObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    animateCount(entry.target);
                    counterObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.6 });

        document.querySelectorAll('[data-count]').forEach(function (el) {
            counterObserver.observe(el);
        });
    } else {
        revealItems.forEach(function (el) { el.classList.add('in'); });
        document.querySelectorAll('[data-count]').forEach(function (el) {
            const pad = Number(el.dataset.pad || 0);
            el.textContent = pad
                ? String(el.dataset.count).padStart(pad, '0')
                : el.dataset.count;
        });
    }

    /* ---------------------------------------------------------------
       Program Category Filter Tabs
    --------------------------------------------------------------- */
    const filterButtons = Array.from(document.querySelectorAll('.program-filter-btn'));
    const programGroups = Array.from(document.querySelectorAll('#programCatalogGrid .program-group'));

    filterButtons.forEach(function (btn) {
        btn.addEventListener('click', function () {
            const selected = btn.dataset.filter || 'all';

            filterButtons.forEach(function (other) {
                const active = other === btn;
                other.classList.toggle('is-active', active);
                other.setAttribute('aria-selected', String(active));
            });

            const programGroups = Array.from(document.querySelectorAll('#programCatalogGrid .program-group'));
            programGroups.forEach(function (group) {
                const matches = selected === 'all' || group.dataset.category === selected;
                group.classList.toggle('is-hidden', !matches);
                if (matches) group.classList.add('in');
            });
        });
    });

    /* ---------------------------------------------------------------
       Close menu when viewport grows
    --------------------------------------------------------------- */
    window.addEventListener('resize', function () {
        if (!mobileQuery.matches) closeMenu();
    });
    /* ---------------------------------------------------------------
       Campus Media Gallery & Lightbox (46 real BIBT photographs)
    --------------------------------------------------------------- */
    const mediaGrid = document.getElementById('mediaGrid');
    const mediaToggleBtn = document.getElementById('mediaToggleBtn');
    const lightbox = document.getElementById('mediaLightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCounter = document.getElementById('lightboxCounter');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');

    if (mediaGrid) {
        const INITIAL_VISIBLE = 12;
        let mediaFiles = [];
        let lightboxIndex = 0;

        for (let i = 1; i <= 46; i++) {
            mediaFiles.push('assets/media/bibt-' + String(i).padStart(2, '0') + '.jpg');
        }

        function renderMediaGallery(files) {
            mediaFiles = Array.isArray(files) && files.length ? files.slice() : mediaFiles;
            const total = mediaFiles.length;
            const expanded = mediaGrid.dataset.expanded === 'true';

            mediaGrid.innerHTML = '';
            const frag = document.createDocumentFragment();
            mediaFiles.forEach(function (src, index) {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'media-tile' + (!expanded && index >= INITIAL_VISIBLE ? ' is-collapsed' : '');
                btn.setAttribute('aria-label', 'Open BIBT campus photo ' + (index + 1) + ' of ' + total);

                const img = document.createElement('img');
                img.src = src;
                img.alt = 'BIBT campus photo ' + (index + 1);
                img.loading = 'lazy';
                img.decoding = 'async';

                btn.appendChild(img);
                btn.addEventListener('click', function () {
                    openLightbox(index);
                });
                frag.appendChild(btn);
            });
            mediaGrid.appendChild(frag);

            const countEl = document.getElementById('mediaCount');
            if (countEl) {
                countEl.textContent = total + ' photos';
            }
            if (mediaToggleBtn) {
                mediaToggleBtn.style.display = total <= INITIAL_VISIBLE ? 'none' : '';
                const isBn = window.BIBT_LANG === 'bn';
                mediaToggleBtn.textContent = isBn
                    ? (expanded ? 'কম ছবি দেখুন' : 'সব ' + total + 'টি ছবি দেখুন')
                    : (expanded ? 'Show fewer photos' : 'Show all ' + total + ' photos');
            }
        }

        window.BIBT_RENDER_MEDIA = renderMediaGallery;
        renderMediaGallery(mediaFiles);

        if (mediaToggleBtn) {
            mediaToggleBtn.addEventListener('click', function () {
                const expanded = mediaGrid.dataset.expanded === 'true';
                const nextState = !expanded;
                mediaGrid.dataset.expanded = String(nextState);
                mediaToggleBtn.setAttribute('aria-expanded', String(nextState));
                const isBn = window.BIBT_LANG === 'bn';
                mediaToggleBtn.textContent = isBn
                    ? (nextState ? 'কম ছবি দেখুন' : 'সব ' + mediaFiles.length + 'টি ছবি দেখুন')
                    : (nextState ? 'Show fewer photos' : 'Show all ' + mediaFiles.length + ' photos');

                const tiles = mediaGrid.querySelectorAll('.media-tile');
                tiles.forEach(function (tile, idx) {
                    if (idx >= INITIAL_VISIBLE) {
                        tile.classList.toggle('is-collapsed', !nextState);
                    }
                });
            });
        }

        function showLightboxImage(idx) {
            lightboxIndex = (idx + mediaFiles.length) % mediaFiles.length;
            if (lightboxImg) {
                lightboxImg.src = mediaFiles[lightboxIndex];
                lightboxImg.alt = 'BIBT campus photo ' + (lightboxIndex + 1) + ' of ' + mediaFiles.length;
            }
            if (lightboxCounter) {
                lightboxCounter.textContent = (lightboxIndex + 1) + ' / ' + mediaFiles.length;
            }
        }

        function openLightbox(idx) {
            if (!lightbox) return;
            showLightboxImage(idx);
            lightbox.hidden = false;
            document.body.classList.add('is-locked');
            if (lightboxClose) lightboxClose.focus();
        }

        function closeLightbox() {
            if (!lightbox || lightbox.hidden) return;
            lightbox.hidden = true;
            document.body.classList.remove('is-locked');
        }

        if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
        if (lightboxPrev) {
            lightboxPrev.addEventListener('click', function () {
                showLightboxImage(lightboxIndex - 1);
            });
        }
        if (lightboxNext) {
            lightboxNext.addEventListener('click', function () {
                showLightboxImage(lightboxIndex + 1);
            });
        }

        if (lightbox) {
            lightbox.addEventListener('click', function (e) {
                if (e.target === lightbox) closeLightbox();
            });
        }

        document.addEventListener('keydown', function (e) {
            if (!lightbox || lightbox.hidden) return;
            if (e.key === 'Escape') {
                closeLightbox();
            } else if (e.key === 'ArrowLeft') {
                showLightboxImage(lightboxIndex - 1);
            } else if (e.key === 'ArrowRight') {
                showLightboxImage(lightboxIndex + 1);
            }
        });
    }

})();
