/* BIBT — Live Landing Page Content Loader (reads data/site-content.json) */
(function () {
    'use strict';

    function escHtml(str) {
        return String(str == null ? '' : str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function applyGeneral(g) {
        if (!g) return;
        const brandName = document.querySelector('.brand-name');
        const brandFull = document.querySelector('.brand-full');
        const brandMotto = document.querySelector('.brand-motto');
        if (brandName && g.brandName) brandName.textContent = g.brandName;
        if (brandFull && g.brandFull) brandFull.textContent = g.brandFull;
        if (brandMotto && g.brandMotto) brandMotto.textContent = g.brandMotto;

        const waIntl = (g.whatsappIntl || '8801712242441').replace(/\D/g, '');
        document.querySelectorAll('a[href*="wa.me/"]').forEach(function (a) {
            const href = a.getAttribute('href') || '';
            const updated = href.replace(/wa\.me\/\d+/, 'wa.me/' + waIntl);
            a.setAttribute('href', updated);
            if (a.textContent.trim().startsWith('WhatsApp:')) {
                a.textContent = 'WhatsApp: ' + (g.whatsapp || '01712-242441');
            }
        });

        const cleanPhone1 = (g.phone1 || '').replace(/[^+\d]/g, '');
        const cleanPhone2 = (g.phone2 || '').replace(/[^+\d]/g, '');
        const utilCall = document.querySelector('.utility-links--right a[href^="tel:"]');
        if (utilCall && g.phone1) {
            utilCall.setAttribute('href', 'tel:+88' + cleanPhone1.replace(/^88/, ''));
            utilCall.textContent = 'Call: ' + g.phone1;
        }

        if (g.facebookUrl) {
            document.querySelectorAll('a[href*="facebook.com"]').forEach(function (a) {
                a.setAttribute('href', g.facebookUrl);
            });
        }
        if (g.mapsUrl) {
            document.querySelectorAll('a[href*="maps.app.goo.gl"], a[href*="google.com/maps"]').forEach(function (a) {
                a.setAttribute('href', g.mapsUrl);
            });
        }

        const quoteEl = document.querySelector('.message-quote');
        if (quoteEl && g.facultyQuote) quoteEl.textContent = g.facultyQuote;
        const authorEl = document.querySelector('.message-author');
        if (authorEl && g.facultyAuthor) {
            authorEl.innerHTML = escHtml(g.facultyAuthor) + '<span>' + escHtml(g.facultyOrg || '') + '</span>';
        }

        const feeNote = document.querySelector('.program-fee-note');
        if (feeNote && g.feeNotice) {
            feeNote.innerHTML = '<strong>Note:</strong> ' + escHtml(g.feeNotice);
        }

        const street = document.querySelector('.campus-street');
        if (street && g.addressLine1) {
            street.innerHTML = [g.addressLine1, g.addressLine2, g.addressLine3].filter(Boolean).map(escHtml).join('<br>');
        }
        const hours = document.querySelector('.campus-hours p:last-child');
        if (hours && g.officeDays) {
            hours.innerHTML = escHtml(g.officeDays) + '<br>' + escHtml(g.officeHours || '');
        }

        const datesNote = document.querySelector('.dates-note');
        if (datesNote && g.phone1) {
            const p1Href = 'tel:+88' + cleanPhone1.replace(/^88/, '');
            const p2Href = 'tel:+88' + cleanPhone2.replace(/^88/, '');
            datesNote.innerHTML = 'Prefer to call? <a href="' + p1Href + '">' + escHtml(g.phone1) + '</a>' +
                (g.phone2 ? ' · <a href="' + p2Href + '">' + escHtml(g.phone2) + '</a>' : '');
        }

        const contactCards = document.querySelectorAll('#contact-hub .contact-card');
        if (contactCards.length >= 4) {
            const waDisplay = contactCards[0].querySelectorAll('.contact-detail')[1];
            if (waDisplay && g.whatsapp) waDisplay.textContent = g.whatsapp;

            const phoneLinks = contactCards[1].querySelectorAll('.contact-number-link');
            if (phoneLinks[0] && g.phone1) {
                phoneLinks[0].setAttribute('href', 'tel:+88' + cleanPhone1.replace(/^88/, ''));
                phoneLinks[0].querySelector('span').textContent = g.phone1;
            }
            if (phoneLinks[1] && g.phone2) {
                phoneLinks[1].setAttribute('href', 'tel:+88' + cleanPhone2.replace(/^88/, ''));
                phoneLinks[1].querySelector('span').textContent = g.phone2;
            }

            const locDetail = contactCards[3].querySelector('.contact-detail');
            if (locDetail && g.addressLine1) {
                locDetail.textContent = [g.addressLine1, g.addressLine2, g.addressLine3].filter(Boolean).join(', ') + '.';
            }
        }
    }

    function applyStats(stats) {
        if (!Array.isArray(stats) || !stats.length) return;
        const grid = document.querySelector('.stats-grid');
        if (!grid) return;
        grid.innerHTML = stats.map(function (st) {
            const unitHtml = st.unit ? '<span class="stat-unit">' + escHtml(st.unit) + '</span>' : '';
            return '<div class="stat reveal in">' +
                '<span class="stat-value">' + escHtml(st.value) + unitHtml + '</span>' +
                '<span class="stat-label">' + escHtml(st.label) + '</span>' +
                '</div>';
        }).join('');
    }

    function applyHero(slides, chapters) {
        const slidesWrap = document.querySelector('.hero-slides');
        const copyStack = document.querySelector('.hero-copy-stack');
        if (slidesWrap && Array.isArray(slides) && slides.length) {
            slidesWrap.innerHTML = slides.map(function (s, idx) {
                const layoutCls = s.layout === 'widescreen'
                    ? ' hero-media--widescreen'
                    : (s.layout === 'portrait' ? ' hero-media--portrait' : '');
                const activeCls = idx === 0 ? ' is-active' : '';
                const hiddenAttr = idx === 0 ? '' : ' aria-hidden="true"';
                const posStyle = s.posY ? ' style="--pos-y: ' + escHtml(s.posY) + '"' : '';
                const lazyAttr = idx === 0 ? ' fetchpriority="high"' : ' loading="lazy"';
                return '<div class="hero-media' + layoutCls + activeCls + '" data-slide="' + idx + '" data-chapter="' + Number(s.chapter || 0) + '"' + hiddenAttr + '>' +
                    '<img class="hero-bg-wash" src="' + escHtml(s.src) + '" alt="" aria-hidden="true"' + (idx === 0 ? '' : ' loading="lazy"') + '>' +
                    '<img class="hero-img" src="' + escHtml(s.src) + '"' + posStyle + ' alt="' + escHtml(s.alt || '') + '"' + lazyAttr + '>' +
                    '</div>';
            }).join('');
        }

        if (copyStack && Array.isArray(chapters) && chapters.length) {
            copyStack.innerHTML = chapters.map(function (c, idx) {
                const tag = idx === 0 ? 'h1' : 'h2';
                const activeCls = idx === 0 ? ' is-active' : '';
                const hiddenAttr = idx === 0 ? '' : ' aria-hidden="true"';
                return '<article class="hero-chapter-copy' + activeCls + '" data-chapter-copy="' + idx + '"' + hiddenAttr + '>' +
                    '<p class="hero-kicker"><span class="gold-rule"></span> ' + escHtml(c.kicker) + '</p>' +
                    '<' + tag + ' class="hero-title">' + escHtml(c.titleTop) + '<br><em>' + escHtml(c.titleEm) + '</em></' + tag + '>' +
                    '<p class="hero-sub">' + escHtml(c.sub) + '</p>' +
                    '<div class="hero-cta">' +
                        '<a href="' + escHtml(c.cta1Href || '#admissions') + '" class="btn btn-gold">' + escHtml(c.cta1Text) + '</a>' +
                        '<a href="' + escHtml(c.cta2Href || '#programs') + '" class="btn btn-ghost">' + escHtml(c.cta2Text) + '</a>' +
                    '</div>' +
                    '</article>';
            }).join('');
        }

        if (typeof window.BIBT_REFRESH_HERO === 'function') {
            window.BIBT_REFRESH_HERO();
        }
    }

    function applyPrograms(programs) {
        if (!Array.isArray(programs) || !programs.length) return;
        const container = document.getElementById('programCatalogGrid');
        if (!container) return;

        const groups = [
            { key: 'honours', title: 'Undergraduate — Honours' },
            { key: 'postgraduate', title: 'Postgraduate — MBA' },
            { key: 'diploma', title: 'Postgraduate Diploma' }
        ];

        const counts = { all: programs.length, honours: 0, postgraduate: 0, diploma: 0 };
        programs.forEach(function (p) {
            if (counts[p.category] !== undefined) counts[p.category]++;
        });

        document.querySelectorAll('.program-filter-btn').forEach(function (btn) {
            const f = btn.dataset.filter;
            const span = btn.querySelector('span');
            if (span && counts[f] !== undefined) {
                span.textContent = '(' + counts[f] + ')';
            }
        });

        container.innerHTML = groups.map(function (grp) {
            const list = programs.filter(function (p) { return p.category === grp.key; });
            if (!list.length) return '';
            const rowsHtml = list.map(function (p) {
                const href = p.slug ? ('program.html?slug=' + encodeURIComponent(p.slug)) : '#admissions';
                return '<a href="' + href + '" class="prospectus-row">' +
                    '<div class="prospectus-program">' +
                        '<span class="prospectus-name">' + escHtml(p.name) + '</span>' +
                        '<span class="prospectus-sub">' + escHtml(p.sub) + '</span>' +
                    '</div>' +
                    '<div class="prospectus-duration">' +
                        '<strong>' + escHtml(p.duration) + '</strong>' +
                        '<span>' + escHtml(p.semesters) + '</span>' +
                    '</div>' +
                    '<div class="prospectus-credits">' + escHtml(p.credits) + '</div>' +
                    '<div class="prospectus-tuition">' + escHtml(p.tuition) + '</div>' +
                    '<div class="prospectus-action">Details <span aria-hidden="true">→</span></div>' +
                '</a>';
            }).join('');

            return '<div class="program-group reveal in" data-category="' + grp.key + '">' +
                '<div class="prospectus-head">' +
                    '<h3 class="prospectus-group-title">' + escHtml(grp.title) + '</h3>' +
                    '<span class="prospectus-col-label">Duration</span>' +
                    '<span class="prospectus-col-label">Credits</span>' +
                    '<span class="prospectus-col-label prospectus-col-right">Total Tuition</span>' +
                    '<span class="prospectus-col-label" aria-hidden="true"></span>' +
                '</div>' +
                '<div class="prospectus-list">' + rowsHtml + '</div>' +
            '</div>';
        }).join('');
    }

    function applyAdmissions(adm) {
        if (!adm) return;
        const card = document.querySelector('.dates-card');
        if (!card) return;
        const eyebrow = card.querySelector('.dates-eyebrow');
        const h3 = card.querySelector('h3');
        const dds = card.querySelectorAll('.dates-list dd');
        if (eyebrow && adm.intakeEyebrow) eyebrow.textContent = adm.intakeEyebrow;
        if (h3 && adm.intakeHeading) h3.textContent = adm.intakeHeading;
        if (dds[0] && adm.honoursList) dds[0].textContent = adm.honoursList;
        if (dds[1] && adm.postgradList) dds[1].textContent = adm.postgradList;
        if (dds[2] && adm.diplomaList) dds[2].textContent = adm.diplomaList;
        if (dds[3] && adm.affiliation) dds[3].textContent = adm.affiliation;
    }

    function applyCampusShots(shots) {
        if (!Array.isArray(shots) || !shots.length) return;
        const figs = document.querySelectorAll('.campus-grid .campus-shot');
        shots.forEach(function (shot, idx) {
            const fig = figs[idx];
            if (!fig) return;
            const img = fig.querySelector('img');
            const cap = fig.querySelector('figcaption');
            if (img && shot.src) {
                img.src = shot.src;
                img.alt = shot.alt || shot.caption || '';
            }
            if (cap && shot.caption !== undefined) cap.textContent = shot.caption;
        });
    }

    function applyNews(newsList) {
        if (!Array.isArray(newsList) || !newsList.length) return;
        const grid = document.querySelector('.news-grid');
        if (!grid) return;
        grid.innerHTML = newsList.map(function (item) {
            const href = escHtml(item.href || '#news');
            return '<article class="news-card reveal in">' +
                '<a href="' + href + '" class="news-media" tabindex="-1" aria-hidden="true">' +
                    '<img src="' + escHtml(item.image || 'assets/campus-hero.jpg') + '" alt="" loading="lazy">' +
                '</a>' +
                '<div class="news-body">' +
                    '<div class="news-meta"><span class="news-cat">' + escHtml(item.category) + '</span><time datetime="' + escHtml(item.isoDate || '') + '">' + escHtml(item.date) + '</time></div>' +
                    '<h3><a href="' + href + '">' + escHtml(item.title) + '</a></h3>' +
                    '<p>' + escHtml(item.summary) + '</p>' +
                    '<a href="' + href + '" class="text-link">Read more <span aria-hidden="true">→</span></a>' +
                '</div>' +
            '</article>';
        }).join('');
    }

    function applySiteContent(data) {
        if (!data || typeof data !== 'object') return;
        applyGeneral(data.general);
        applyStats(data.stats);
        applyHero(data.heroSlides, data.heroChapters);
        applyPrograms(data.programs);
        applyAdmissions(data.admissions);
        applyCampusShots(data.campusShots);
        if (Array.isArray(data.mediaGallery) && typeof window.BIBT_RENDER_MEDIA === 'function') {
            window.BIBT_RENDER_MEDIA(data.mediaGallery);
        }
        applyNews(data.news);

        if (window.BIBT_LANG === 'bn' && typeof window.setBibtLanguage === 'function') {
            window.setBibtLanguage('bn');
        }
    }

    /* Listen for real-time live preview updates from admin.html iframe */
    window.addEventListener('message', function (e) {
        if (e.origin !== window.location.origin) return;
        const msg = e.data;
        if (!msg || typeof msg !== 'object') return;
        if (msg.type === 'bibt-preview-update' && msg.data) {
            applySiteContent(msg.data);
        }
        if (msg.type === 'bibt-preview-scroll' && msg.selector) {
            const target = document.querySelector(msg.selector);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    });

    if (window.location.protocol === 'file:') return;

    fetch('data/site-content.json?t=' + Date.now(), { cache: 'no-store' })
        .then(function (res) {
            if (!res.ok) throw new Error('No content JSON');
            return res.json();
        })
        .then(applySiteContent)
        .catch(function () { /* fall back gracefully to built-in HTML */ });
})();
