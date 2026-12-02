/* BIBT — Program Detail Page Renderer & Interactions */
(function () {
    'use strict';

    const data = window.BIBT_DATA;
    if (!data) return;

    const params = new URLSearchParams(window.location.search);
    const slug = params.get('slug') || 'professional-bba';
    const program = data.getProgramBySlug(slug);

    /* Update document title & meta */
    document.title = program.shortTitle + ' — BIBT | Bangladesh Institute of Business & Technology';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
        metaDesc.setAttribute('content', program.title + ' at BIBT — ' + program.duration + ', ' + program.semesters + ', Total Cost ' + program.totalCost + '.');
    }

    /* Populate Hero */
    const heroWash = document.getElementById('progHeroWash');
    const heroImg = document.getElementById('progHeroImg');
    if (heroWash) heroWash.src = program.heroImage;
    if (heroImg) {
        heroImg.src = program.heroImage;
        heroImg.alt = program.title;
    }

    setText('progCrumbCategory', program.categoryLabel);
    setText('progCrumbTitle', program.shortTitle);
    setText('progBadge', program.degreeBadge);
    setText('progSchool', program.school);
    setText('progTitle', program.title);
    setText('progSubtitle', program.subtitle);

    const waUrl = data.getWhatsAppUrl(program.title);
    const heroWaBtn = document.getElementById('progHeroWaBtn');
    const sideWaBtn = document.getElementById('sideWaBtn');
    if (heroWaBtn) heroWaBtn.href = waUrl;
    if (sideWaBtn) sideWaBtn.href = waUrl;

    /* Populate Key Facts Ribbon */
    setText('factDuration', program.duration);
    setText('factSemesters', program.semesters);
    setText('factCredits', program.credits === 'TBA' ? 'To Be Announced' : program.credits);
    setText('factCost', program.totalCost);

    /* Populate Sidebar */
    setText('sideTitle', program.shortTitle);
    setText('sideCost', program.totalCost);
    setText('sideCategory', program.categoryLabel);
    setText('sideDuration', program.duration);
    setText('sideSemesters', program.semesters);
    setText('sideCredits', program.credits === 'TBA' ? 'To Be Announced' : program.credits);
    setText('sideSchedule', program.schedule);
    setText('sideAffiliation', program.affiliation);

    /* Overview Paragraphs */
    const overviewEl = document.getElementById('progOverview');
    if (overviewEl) {
        overviewEl.innerHTML = program.overview.map(function (para) {
            return '<p>' + escapeHtml(para) + '</p>';
        }).join('');
    }

    /* Highlights */
    const highlightsEl = document.getElementById('progHighlights');
    if (highlightsEl) {
        highlightsEl.innerHTML = program.highlights.map(function (h) {
            return '<article class="prog-highlight-card">' +
                '<span class="prog-highlight-num">' + escapeHtml(h.num) + '</span>' +
                '<h3>' + escapeHtml(h.title) + '</h3>' +
                '<p>' + escapeHtml(h.desc) + '</p>' +
                '</article>';
        }).join('');
    }

    /* Visual Gallery + Lightbox */
    const galleryEl = document.getElementById('progGallery');
    const lightbox = document.getElementById('progLightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxClose = document.getElementById('lightboxClose');

    function openLightbox(src, caption) {
        if (!lightbox || !lightboxImg) return;
        lightboxImg.src = src;
        lightboxImg.alt = caption;
        if (lightboxCaption) lightboxCaption.textContent = caption;
        lightbox.hidden = false;
        document.body.classList.add('is-locked');
    }

    function closeLightbox() {
        if (!lightbox || lightbox.hidden) return;
        lightbox.hidden = true;
        document.body.classList.remove('is-locked');
    }

    if (galleryEl) {
        galleryEl.innerHTML = program.gallery.map(function (img, idx) {
            return '<figure class="prog-gallery-item" tabindex="0" role="button" data-idx="' + idx + '" aria-label="View larger image: ' + escapeHtml(img.caption) + '">' +
                '<img src="' + escapeHtml(img.src) + '" alt="' + escapeHtml(img.caption) + '" loading="lazy">' +
                '<figcaption>' + escapeHtml(img.caption) + '</figcaption>' +
                '</figure>';
        }).join('');

        galleryEl.addEventListener('click', function (e) {
            const item = e.target.closest('.prog-gallery-item');
            if (!item) return;
            const photo = program.gallery[Number(item.dataset.idx)];
            if (photo) openLightbox(photo.src, photo.caption);
        });

        galleryEl.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                const item = e.target.closest('.prog-gallery-item');
                if (!item) return;
                e.preventDefault();
                const photo = program.gallery[Number(item.dataset.idx)];
                if (photo) openLightbox(photo.src, photo.caption);
            }
        });
    }

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightbox) {
        lightbox.addEventListener('click', function (e) {
            if (e.target === lightbox) closeLightbox();
        });
    }

    /* Curriculum */
    const creditsNoteEl = document.getElementById('progCreditsNote');
    if (creditsNoteEl) {
        creditsNoteEl.textContent = program.creditsNote
            ? program.duration + ' · ' + program.semesters + ' · ' + program.creditsNote
            : program.duration + ' · ' + program.semesters + ' · ' + program.credits + ' (National University Syllabus)';
    }

    const curriculumEl = document.getElementById('progCurriculum');
    if (curriculumEl) {
        curriculumEl.innerHTML = program.curriculum.map(function (stage) {
            const pills = stage.courses.map(function (course) {
                return '<span class="curriculum-course-pill">' + escapeHtml(course) + '</span>';
            }).join('');
            return '<div class="curriculum-stage">' +
                '<p class="curriculum-stage-meta">' + escapeHtml(stage.stage) + '</p>' +
                '<h3>' + escapeHtml(stage.title) + '</h3>' +
                '<div class="curriculum-courses">' + pills + '</div>' +
                '</div>';
        }).join('');
    }

    /* Careers */
    const careersEl = document.getElementById('progCareers');
    if (careersEl) {
        careersEl.innerHTML = program.careers.map(function (role) {
            return '<div class="career-chip">' + escapeHtml(role) + '</div>';
        }).join('');
    }

    /* Eligibility */
    const eligibilityEl = document.getElementById('progEligibility');
    if (eligibilityEl) {
        eligibilityEl.innerHTML = program.eligibility.map(function (req) {
            return '<li>' + escapeHtml(req) + '</li>';
        }).join('');
    }

    /* Other Programs Strip */
    const otherGrid = document.getElementById('otherProgramsGrid');
    if (otherGrid) {
        const others = data.programs.filter(function (p) { return p.slug !== program.slug; });
        otherGrid.innerHTML = others.map(function (p) {
            const href = 'program.html?slug=' + encodeURIComponent(p.slug);
            return '<article class="program-card">' +
                '<a href="' + href + '" class="program-media" aria-hidden="true" tabindex="-1">' +
                '<img src="' + escapeHtml(p.cardImage) + '" alt="' + escapeHtml(p.shortTitle) + '" loading="lazy">' +
                '<span class="program-tag">' + escapeHtml(p.categoryLabel) + '</span>' +
                '</a>' +
                '<div class="program-body">' +
                '<p class="program-school">' + escapeHtml(p.school) + '</p>' +
                '<h3><a href="' + href + '">' + escapeHtml(p.shortTitle) + '</a></h3>' +
                '<p class="program-desc">' + escapeHtml(p.cardDesc) + '</p>' +
                '<div class="program-meta">' +
                '<span>' + escapeHtml(p.duration) + '</span>' +
                '<span>' + escapeHtml(p.semesters) + '</span>' +
                '<span>' + escapeHtml(p.creditsShort) + '</span>' +
                '</div>' +
                '<div class="program-cost-row">' +
                '<span class="program-cost-label">Total Cost</span>' +
                '<strong class="program-cost-val">' + escapeHtml(p.costShort) + '</strong>' +
                '</div>' +
                '<a href="' + href + '" class="text-link">View Program <span aria-hidden="true">→</span></a>' +
                '</div>' +
                '</article>';
        }).join('');
    }

    /* Header sticky, mobile menu, dropdowns, back-to-top */
    const header = document.getElementById('siteHeader');
    const menuToggle = document.getElementById('menuToggle');
    const siteNav = document.getElementById('siteNav');
    const backTop = document.getElementById('backTop');
    const mobileQuery = window.matchMedia('(max-width: 1024px)');
    const dropdownItems = Array.from(document.querySelectorAll('.has-dropdown'));

    function onScroll() {
        const y = window.scrollY;
        if (header) header.classList.toggle('is-scrolled', y > 10);
        if (backTop) backTop.classList.toggle('is-visible', y > 500);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (backTop) {
        backTop.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    function closeMenu() {
        if (!siteNav || !menuToggle) return;
        siteNav.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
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
            document.body.classList.toggle('is-locked', open);
        });
    }

    dropdownItems.forEach(function (item) {
        const trigger = item.querySelector('.nav-sub-toggle');
        if (!trigger) return;
        trigger.addEventListener('click', function () {
            if (!mobileQuery.matches) return;
            const willOpen = !item.classList.contains('is-open');
            item.classList.toggle('is-open', willOpen);
            trigger.setAttribute('aria-expanded', String(willOpen));
        });
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            closeLightbox();
            closeMenu();
        }
    });

    function setText(id, val) {
        const el = document.getElementById(id);
        if (el) el.textContent = val;
    }

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }
})();
