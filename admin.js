/* BIBT Modern Admin Panel — Zero-Developer Content & Media Manager */
(function () {
    'use strict';

    const API_BASE = 'api.php';
    let siteData = null;
    let activeTab = 'general';
    let isDirty = false;
    let toastTimer = null;

    const loginScreen = document.getElementById('loginScreen');
    const loginForm = document.getElementById('loginForm');
    const loginUser = document.getElementById('loginUser');
    const loginPass = document.getElementById('loginPass');
    const loginError = document.getElementById('loginError');
    const defaultHint = document.getElementById('defaultHint');

    const adminApp = document.getElementById('adminApp');
    const adminSidebar = document.getElementById('adminSidebar');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const signedInUser = document.getElementById('signedInUser');
    const logoutBtn = document.getElementById('logoutBtn');
    const panelTitle = document.getElementById('panelTitle');
    const saveState = document.getElementById('saveState');
    const saveAllBtn = document.getElementById('saveAllBtn');
    const contentArea = document.getElementById('contentArea');
    const toastEl = document.getElementById('toast');
    const workspaceGrid = document.getElementById('workspaceGrid');
    const togglePreviewBtn = document.getElementById('togglePreviewBtn');
    const previewJumpBtn = document.getElementById('previewJumpBtn');
    const previewSectionLabel = document.getElementById('previewSectionLabel');
    const previewViewport = document.getElementById('previewViewport');
    const livePreviewFrame = document.getElementById('livePreviewFrame');
    const previewUrlText = document.getElementById('previewUrlText');

    const TAB_TITLES = {
        general: 'General & Contact',
        hero: 'Hero Slides & Story',
        programs: 'Academic Programs',
        media: 'Campus Media Gallery',
        news: 'News & Announcements',
        admissions: 'Admissions & Campus',
        settings: 'Settings & Security'
    };

    const TAB_PREVIEW_MAP = {
        general: { selector: '#home', label: 'Header, Stats & Contact' },
        hero: { selector: '#home', label: 'Hero Banner & Story' },
        programs: { selector: '#programs', label: 'Academic Programs' },
        media: { selector: '#media', label: 'Campus Media Gallery' },
        news: { selector: '#news', label: 'News & Announcements' },
        admissions: { selector: '#admissions', label: 'Admissions & Campus Life' },
        settings: { selector: '#home', label: 'Homepage Overview' }
    };

    function resizePreviewIframe() {
        if (!previewViewport || !livePreviewFrame) return;
        const w = previewViewport.clientWidth;
        if (!w) return;
        const scale = w / 1280;
        livePreviewFrame.style.transform = 'scale(' + scale.toFixed(4) + ')';
        livePreviewFrame.style.height = Math.round(previewViewport.clientHeight / scale) + 'px';
    }

    function pushPreviewUpdate(scrollToTab) {
        if (!livePreviewFrame || !livePreviewFrame.contentWindow || !siteData) return;
        try {
            livePreviewFrame.contentWindow.postMessage({
                type: 'bibt-preview-update',
                data: siteData
            }, window.location.origin);
            if (scrollToTab) {
                const info = TAB_PREVIEW_MAP[activeTab] || TAB_PREVIEW_MAP.general;
                livePreviewFrame.contentWindow.postMessage({
                    type: 'bibt-preview-scroll',
                    selector: info.selector
                }, window.location.origin);
            }
        } catch (e) { /* ignore cross-origin or loading iframe */ }
    }

    function showToast(msg, type) {
        toastEl.textContent = msg;
        toastEl.className = 'toast is-visible' + (type ? ' is-' + type : '');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () {
            toastEl.classList.remove('is-visible');
        }, 3200);
    }

    function markDirty() {
        isDirty = true;
        saveState.textContent = 'Unsaved changes';
        saveState.classList.add('is-dirty');
        pushPreviewUpdate(false);
    }

    function markClean(msg) {
        isDirty = false;
        saveState.textContent = msg || 'All changes saved';
        saveState.classList.remove('is-dirty');
    }

    function esc(str) {
        return String(str == null ? '' : str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    async function apiCall(action, method, body) {
        const opts = {
            method: method || 'GET',
            credentials: 'same-origin',
            headers: {}
        };
        if (body !== undefined) {
            opts.headers['Content-Type'] = 'application/json';
            opts.body = JSON.stringify(body);
        }
        const res = await fetch(API_BASE + '?action=' + encodeURIComponent(action), opts);
        const json = await res.json().catch(function () { return { ok: false, error: 'Server returned invalid response' }; });
        if (!res.ok || !json.ok) {
            throw new Error(json.error || 'Request failed (' + res.status + ')');
        }
        return json;
    }

    function readFileAsDataUrl(file) {
        return new Promise(function (resolve, reject) {
            const reader = new FileReader();
            reader.onload = function () { resolve(reader.result); };
            reader.onerror = function () { reject(new Error('Could not read file')); };
            reader.readAsDataURL(file);
        });
    }

    async function uploadImageFile(file) {
        if (!file) return null;
        if (!/^image\/(jpeg|png|webp)$/i.test(file.type)) {
            throw new Error('Please choose a JPG, PNG, or WebP image.');
        }
        if (file.size > 8 * 1024 * 1024) {
            throw new Error('Image must be under 8 MB.');
        }
        const dataUrl = await readFileAsDataUrl(file);
        const res = await apiCall('upload', 'POST', { filename: file.name, dataUrl: dataUrl });
        return res.url;
    }

    /* ---------------- Render Tabs ---------------- */

    function renderGeneralTab() {
        const g = siteData.general;
        const statsHtml = (siteData.stats || []).map(function (st, i) {
            return '<div class="item-box">' +
                '<div class="form-grid form-grid--3">' +
                    '<label class="field"><span>Value</span><input type="text" data-stat="' + i + '" data-k="value" value="' + esc(st.value) + '"></label>' +
                    '<label class="field"><span>Unit (optional, e.g. %)</span><input type="text" data-stat="' + i + '" data-k="unit" value="' + esc(st.unit) + '"></label>' +
                    '<label class="field"><span>Label</span><input type="text" data-stat="' + i + '" data-k="label" value="' + esc(st.label) + '"></label>' +
                '</div>' +
            '</div>';
        }).join('');

        contentArea.innerHTML =
            '<div class="panel-card">' +
                '<div class="panel-card-head"><div><h3>Institution Identity &amp; Contact</h3><p>Header brand, phone numbers, WhatsApp, Facebook, and campus address.</p></div></div>' +
                '<div class="form-grid">' +
                    '<label class="field"><span>Short Brand Name</span><input type="text" data-gen="brandName" value="' + esc(g.brandName) + '"></label>' +
                    '<label class="field"><span>Motto</span><input type="text" data-gen="brandMotto" value="' + esc(g.brandMotto) + '"></label>' +
                    '<label class="field field--full"><span>Full Institution Name</span><input type="text" data-gen="brandFull" value="' + esc(g.brandFull) + '"></label>' +
                    '<label class="field"><span>WhatsApp Display Number</span><input type="text" data-gen="whatsapp" value="' + esc(g.whatsapp) + '"></label>' +
                    '<label class="field"><span>WhatsApp International Digits (for links)</span><input type="text" data-gen="whatsappIntl" value="' + esc(g.whatsappIntl) + '"></label>' +
                    '<label class="field"><span>Hotline 1</span><input type="text" data-gen="phone1" value="' + esc(g.phone1) + '"></label>' +
                    '<label class="field"><span>Hotline 2</span><input type="text" data-gen="phone2" value="' + esc(g.phone2) + '"></label>' +
                    '<label class="field"><span>Facebook Page URL</span><input type="url" data-gen="facebookUrl" value="' + esc(g.facebookUrl) + '"></label>' +
                    '<label class="field"><span>Google Maps Link</span><input type="url" data-gen="mapsUrl" value="' + esc(g.mapsUrl) + '"></label>' +
                    '<label class="field"><span>Address Line 1</span><input type="text" data-gen="addressLine1" value="' + esc(g.addressLine1) + '"></label>' +
                    '<label class="field"><span>Address Line 2</span><input type="text" data-gen="addressLine2" value="' + esc(g.addressLine2) + '"></label>' +
                    '<label class="field"><span>Address Line 3</span><input type="text" data-gen="addressLine3" value="' + esc(g.addressLine3) + '"></label>' +
                    '<label class="field"><span>Office Days</span><input type="text" data-gen="officeDays" value="' + esc(g.officeDays) + '"></label>' +
                    '<label class="field"><span>Office Hours</span><input type="text" data-gen="officeHours" value="' + esc(g.officeHours) + '"></label>' +
                '</div>' +
            '</div>' +
            '<div class="panel-card">' +
                '<div class="panel-card-head"><div><h3>Faculty Quote &amp; Fee Notice</h3></div></div>' +
                '<div class="form-grid">' +
                    '<label class="field field--full"><span>Faculty Quote</span><textarea data-gen="facultyQuote">' + esc(g.facultyQuote) + '</textarea></label>' +
                    '<label class="field"><span>Quote Author</span><input type="text" data-gen="facultyAuthor" value="' + esc(g.facultyAuthor) + '"></label>' +
                    '<label class="field"><span>Author Organization</span><input type="text" data-gen="facultyOrg" value="' + esc(g.facultyOrg) + '"></label>' +
                    '<label class="field field--full"><span>Tuition Fee Disclaimer</span><textarea data-gen="feeNotice">' + esc(g.feeNotice) + '</textarea></label>' +
                '</div>' +
            '</div>' +
            '<div class="panel-card">' +
                '<div class="panel-card-head"><div><h3>Key Statistics Strip</h3><p>The 4 highlight numbers shown above Academic Programs.</p></div></div>' +
                statsHtml +
            '</div>';

        contentArea.querySelectorAll('[data-gen]').forEach(function (el) {
            el.addEventListener('input', function () {
                siteData.general[el.dataset.gen] = el.value;
                markDirty();
            });
        });

        contentArea.querySelectorAll('[data-stat]').forEach(function (el) {
            el.addEventListener('input', function () {
                siteData.stats[Number(el.dataset.stat)][el.dataset.k] = el.value;
                markDirty();
            });
        });
    }

    function renderHeroTab() {
        const chaptersHtml = (siteData.heroChapters || []).map(function (c, i) {
            return '<div class="item-box">' +
                '<div class="item-box-head"><span class="item-box-title">Story Chapter ' + (i + 1) + '</span></div>' +
                '<div class="form-grid">' +
                    '<label class="field"><span>Small Label (Kicker)</span><input type="text" data-ch="' + i + '" data-k="kicker" value="' + esc(c.kicker) + '"></label>' +
                    '<label class="field"><span>Headline Line 1</span><input type="text" data-ch="' + i + '" data-k="titleTop" value="' + esc(c.titleTop) + '"></label>' +
                    '<label class="field"><span>Headline Line 2 (Gold Italic)</span><input type="text" data-ch="' + i + '" data-k="titleEm" value="' + esc(c.titleEm) + '"></label>' +
                    '<label class="field field--full"><span>Subtitle</span><textarea data-ch="' + i + '" data-k="sub">' + esc(c.sub) + '</textarea></label>' +
                    '<label class="field"><span>Primary Button Text</span><input type="text" data-ch="' + i + '" data-k="cta1Text" value="' + esc(c.cta1Text) + '"></label>' +
                    '<label class="field"><span>Secondary Button Text</span><input type="text" data-ch="' + i + '" data-k="cta2Text" value="' + esc(c.cta2Text) + '"></label>' +
                '</div>' +
            '</div>';
        }).join('');

        const slidesHtml = (siteData.heroSlides || []).map(function (s, i) {
            const chapterOpts = (siteData.heroChapters || []).map(function (c, ci) {
                return '<option value="' + ci + '"' + (Number(s.chapter) === ci ? ' selected' : '') + '>Chapter ' + (ci + 1) + ': ' + esc(c.titleTop) + '</option>';
            }).join('');
            return '<div class="item-box">' +
                '<div class="item-box-head">' +
                    '<span class="item-box-title">Slide ' + (i + 1) + '</span>' +
                    '<div class="item-actions">' +
                        (i > 0 ? '<button type="button" class="btn-secondary" data-move-slide="' + i + '" data-dir="-1">↑</button>' : '') +
                        (i < siteData.heroSlides.length - 1 ? '<button type="button" class="btn-secondary" data-move-slide="' + i + '" data-dir="1">↓</button>' : '') +
                        '<button type="button" class="btn-danger" data-del-slide="' + i + '">Delete</button>' +
                    '</div>' +
                '</div>' +
                '<div class="thumb-row">' +
                    '<div>' +
                        '<img class="thumb-preview" src="' + esc(s.src) + '" alt="">' +
                        '<div class="upload-inline">' +
                            '<label class="btn-secondary">Replace Photo<input type="file" accept="image/*" data-upload-slide="' + i + '" hidden></label>' +
                        '</div>' +
                        '<span class="upload-spec"><strong>Ideal:</strong> 1920×1080 px (16:9) · JPG/WebP · &lt;500 KB (Portrait: 1080×1350)</span>' +
                    '</div>' +
                    '<div class="form-grid">' +
                        '<label class="field"><span>Linked Story Chapter</span><select data-sl="' + i + '" data-k="chapter">' + chapterOpts + '</select></label>' +
                        '<label class="field"><span>Photo Framing</span><select data-sl="' + i + '" data-k="layout">' +
                            '<option value="standard"' + (s.layout === 'standard' ? ' selected' : '') + '>Standard</option>' +
                            '<option value="widescreen"' + (s.layout === 'widescreen' ? ' selected' : '') + '>Widescreen (Campus)</option>' +
                            '<option value="portrait"' + (s.layout === 'portrait' ? ' selected' : '') + '>Portrait</option>' +
                        '</select></label>' +
                        '<label class="field field--full"><span>Image Path / URL</span><input type="text" data-sl="' + i + '" data-k="src" value="' + esc(s.src) + '"></label>' +
                        '<label class="field field--full"><span>Alt Description</span><input type="text" data-sl="' + i + '" data-k="alt" value="' + esc(s.alt) + '"></label>' +
                    '</div>' +
                '</div>' +
            '</div>';
        }).join('');

        contentArea.innerHTML =
            '<div class="panel-card">' +
                '<div class="panel-card-head">' +
                    '<div><h3>Hero Background Photos (' + siteData.heroSlides.length + ')</h3><p>Reorder, replace, or upload new full-screen hero photographs.</p></div>' +
                    '<div><h3>Hero Background Photos (' + siteData.heroSlides.length + ')</h3><p>Reorder, replace, or upload new full-screen hero photographs. <strong>Ideal size: 1920 × 1080 px (16:9)</strong>, JPG/WebP under 500 KB (max 8 MB).</p></div>' +
                    '<label class="btn-primary">+ Upload New Slide<input type="file" accept="image/*" id="addHeroSlideFile" hidden></label>' +
                '</div>' +
                slidesHtml +
            '</div>' +
            '<div class="panel-card">' +
                '<div class="panel-card-head"><div><h3>Hero Story Headlines (5 Chapters)</h3><p>Text shown on the left side of the hero banner as slides advance.</p></div></div>' +
                chaptersHtml +
            '</div>';

        contentArea.querySelectorAll('[data-ch]').forEach(function (el) {
            el.addEventListener('input', function () {
                siteData.heroChapters[Number(el.dataset.ch)][el.dataset.k] = el.value;
                markDirty();
            });
        });

        contentArea.querySelectorAll('[data-sl]').forEach(function (el) {
            el.addEventListener('input', function () {
                const val = el.dataset.k === 'chapter' ? Number(el.value) : el.value;
                siteData.heroSlides[Number(el.dataset.sl)][el.dataset.k] = val;
                markDirty();
            });
        });

        contentArea.querySelectorAll('[data-move-slide]').forEach(function (btn) {
            btn.addEventListener('click', function () {
                const idx = Number(btn.dataset.moveSlide);
                const dir = Number(btn.dataset.dir);
                const target = idx + dir;
                const tmp = siteData.heroSlides[idx];
                siteData.heroSlides[idx] = siteData.heroSlides[target];
                siteData.heroSlides[target] = tmp;
                markDirty();
                renderHeroTab();
            });
        });

        contentArea.querySelectorAll('[data-del-slide]').forEach(function (btn) {
            btn.addEventListener('click', function () {
                if (siteData.heroSlides.length <= 1) {
                    showToast('At least one hero slide is required.', 'error');
                    return;
                }
                siteData.heroSlides.splice(Number(btn.dataset.delSlide), 1);
                markDirty();
                renderHeroTab();
            });
        });

        contentArea.querySelectorAll('[data-upload-slide]').forEach(function (input) {
            input.addEventListener('change', async function () {
                const file = input.files[0];
                if (!file) return;
                try {
                    showToast('Uploading photo...');
                    const url = await uploadImageFile(file);
                    siteData.heroSlides[Number(input.dataset.uploadSlide)].src = url;
                    markDirty();
                    renderHeroTab();
                    showToast('Photo uploaded! Click Save & Publish.', 'success');
                } catch (err) {
                    showToast(err.message, 'error');
                }
            });
        });

        const addInput = document.getElementById('addHeroSlideFile');
        if (addInput) {
            addInput.addEventListener('change', async function () {
                const file = addInput.files[0];
                if (!file) return;
                try {
                    showToast('Uploading new hero slide...');
                    const url = await uploadImageFile(file);
                    siteData.heroSlides.push({
                        src: url,
                        alt: 'BIBT campus photo',
                        chapter: 0,
                        layout: 'standard',
                        posY: '50%'
                    });
                    markDirty();
                    renderHeroTab();
                    showToast('Slide added! Click Save & Publish.', 'success');
                } catch (err) {
                    showToast(err.message, 'error');
                }
            });
        }
    }

    function renderProgramsTab() {
        const listHtml = (siteData.programs || []).map(function (p, i) {
            return '<div class="item-box">' +
                '<div class="item-box-head">' +
                    '<span class="item-box-title">' + esc(p.name || 'New Program') + '</span>' +
                    '<button type="button" class="btn-danger" data-del-prog="' + i + '">Remove</button>' +
                '</div>' +
                '<div class="form-grid form-grid--3">' +
                    '<label class="field"><span>Program Name</span><input type="text" data-prog="' + i + '" data-k="name" value="' + esc(p.name) + '"></label>' +
                    '<label class="field"><span>Category</span><select data-prog="' + i + '" data-k="category">' +
                        '<option value="honours"' + (p.category === 'honours' ? ' selected' : '') + '>Undergraduate — Honours</option>' +
                        '<option value="postgraduate"' + (p.category === 'postgraduate' ? ' selected' : '') + '>Postgraduate — MBA</option>' +
                        '<option value="diploma"' + (p.category === 'diploma' ? ' selected' : '') + '>Postgraduate Diploma</option>' +
                    '</select></label>' +
                    '<label class="field"><span>Total Tuition</span><input type="text" data-prog="' + i + '" data-k="tuition" value="' + esc(p.tuition) + '"></label>' +
                    '<label class="field field--full"><span>Degree &amp; School Subtitle</span><input type="text" data-prog="' + i + '" data-k="sub" value="' + esc(p.sub) + '"></label>' +
                    '<label class="field"><span>Duration</span><input type="text" data-prog="' + i + '" data-k="duration" value="' + esc(p.duration) + '"></label>' +
                    '<label class="field"><span>Semesters</span><input type="text" data-prog="' + i + '" data-k="semesters" value="' + esc(p.semesters) + '"></label>' +
                    '<label class="field"><span>Credits</span><input type="text" data-prog="' + i + '" data-k="credits" value="' + esc(p.credits) + '"></label>' +
                '</div>' +
            '</div>';
        }).join('');

        contentArea.innerHTML =
            '<div class="panel-card">' +
                '<div class="panel-card-head">' +
                    '<div><h3>Academic Programs Directory (' + siteData.programs.length + ')</h3><p>Edit tuition fees, durations, credits, or add new programs.</p></div>' +
                    '<button type="button" class="btn-primary" id="addProgramBtn">+ Add Program</button>' +
                '</div>' +
                listHtml +
            '</div>';

        contentArea.querySelectorAll('[data-prog]').forEach(function (el) {
            el.addEventListener('input', function () {
                siteData.programs[Number(el.dataset.prog)][el.dataset.k] = el.value;
                markDirty();
            });
        });

        contentArea.querySelectorAll('[data-del-prog]').forEach(function (btn) {
            btn.addEventListener('click', function () {
                siteData.programs.splice(Number(btn.dataset.delProg), 1);
                markDirty();
                renderProgramsTab();
            });
        });

        document.getElementById('addProgramBtn').addEventListener('click', function () {
            siteData.programs.push({
                slug: '',
                category: 'honours',
                name: 'New Program',
                sub: 'Degree Title · School Name',
                duration: '4 Years',
                semesters: '8 Semesters',
                credits: '120 Credits',
                tuition: '৳ 1,50,000'
            });
            markDirty();
            renderProgramsTab();
        });
    }

    function renderMediaTab() {
        const tilesHtml = (siteData.mediaGallery || []).map(function (src, i) {
            return '<div class="admin-media-tile">' +
                '<img src="' + esc(src) + '" alt="Media ' + (i + 1) + '" loading="lazy">' +
                '<button type="button" class="admin-media-del" data-del-media="' + i + '" title="Remove photo">&times;</button>' +
            '</div>';
        }).join('');

        contentArea.innerHTML =
            '<div class="panel-card">' +
                '<div class="panel-card-head">' +
                    '<div><h3>Campus Media Gallery (' + siteData.mediaGallery.length + ' photos)</h3><p>Upload new event/campus photos (multiple at once) or remove existing ones.</p></div>' +
                '</div>' +
                '<div class="upload-dropzone">' +
                    '<p>Select one or multiple JPG, PNG, or WebP photos (up to 8 MB each) to add to the Campus Media gallery.</p>' +
                    '<p>Select one or multiple photos to add to the Campus Media gallery.<br><strong>Ideal size: 1200 × 900 px (4:3 landscape)</strong> · JPG or WebP · under 400 KB each (max 8 MB).</p>' +
                    '<label class="btn-primary">+ Upload Photos<input type="file" accept="image/*" multiple id="mediaUploadInput" hidden></label>' +
                '</div>' +
                '<div class="admin-media-grid">' + tilesHtml + '</div>' +
            '</div>';

        contentArea.querySelectorAll('[data-del-media]').forEach(function (btn) {
            btn.addEventListener('click', function () {
                siteData.mediaGallery.splice(Number(btn.dataset.delMedia), 1);
                markDirty();
                renderMediaTab();
            });
        });

        document.getElementById('mediaUploadInput').addEventListener('change', async function (e) {
            const files = Array.from(e.target.files || []);
            if (!files.length) return;
            let added = 0;
            showToast('Uploading ' + files.length + ' photo(s)...');
            for (const f of files) {
                try {
                    const url = await uploadImageFile(f);
                    siteData.mediaGallery.unshift(url);
                    added++;
                } catch (err) {
                    showToast(f.name + ': ' + err.message, 'error');
                }
            }
            if (added > 0) {
                markDirty();
                renderMediaTab();
                showToast('Added ' + added + ' photo(s)! Click Save & Publish.', 'success');
            }
        });
    }

    function renderNewsTab() {
        const itemsHtml = (siteData.news || []).map(function (n, i) {
            return '<div class="item-box">' +
                '<div class="item-box-head">' +
                    '<span class="item-box-title">News Item ' + (i + 1) + '</span>' +
                    '<button type="button" class="btn-danger" data-del-news="' + i + '">Delete</button>' +
                '</div>' +
                '<div class="thumb-row">' +
                    '<div>' +
                        '<img class="thumb-preview" src="' + esc(n.image) + '" alt="">' +
                        '<div class="upload-inline">' +
                            '<label class="btn-secondary">Upload Photo<input type="file" accept="image/*" data-upload-news="' + i + '" hidden></label>' +
                        '</div>' +
                        '<span class="upload-spec"><strong>Ideal:</strong> 1200×800 px (3:2) · JPG/WebP · &lt;300 KB</span>' +
                    '</div>' +
                    '<div class="form-grid">' +
                        '<label class="field"><span>Category</span><input type="text" data-news="' + i + '" data-k="category" value="' + esc(n.category) + '"></label>' +
                        '<label class="field"><span>Display Date</span><input type="text" data-news="' + i + '" data-k="date" value="' + esc(n.date) + '"></label>' +
                        '<label class="field field--full"><span>Headline</span><input type="text" data-news="' + i + '" data-k="title" value="' + esc(n.title) + '"></label>' +
                        '<label class="field field--full"><span>Short Summary</span><textarea data-news="' + i + '" data-k="summary">' + esc(n.summary) + '</textarea></label>' +
                        '<label class="field field--full"><span>Link URL (optional, e.g. #admissions or Facebook post)</span><input type="text" data-news="' + i + '" data-k="href" value="' + esc(n.href) + '"></label>' +
                    '</div>' +
                '</div>' +
            '</div>';
        }).join('');

        contentArea.innerHTML =
            '<div class="panel-card">' +
                '<div class="panel-card-head">' +
                    '<div><h3>News &amp; Announcements (' + siteData.news.length + ')</h3><p>Publish notices, events, and campus announcements.</p></div>' +
                    '<button type="button" class="btn-primary" id="addNewsBtn">+ Add News</button>' +
                '</div>' +
                itemsHtml +
            '</div>';

        contentArea.querySelectorAll('[data-news]').forEach(function (el) {
            el.addEventListener('input', function () {
                siteData.news[Number(el.dataset.news)][el.dataset.k] = el.value;
                markDirty();
            });
        });

        contentArea.querySelectorAll('[data-del-news]').forEach(function (btn) {
            btn.addEventListener('click', function () {
                siteData.news.splice(Number(btn.dataset.delNews), 1);
                markDirty();
                renderNewsTab();
            });
        });

        contentArea.querySelectorAll('[data-upload-news]').forEach(function (input) {
            input.addEventListener('change', async function () {
                const file = input.files[0];
                if (!file) return;
                try {
                    showToast('Uploading news photo...');
                    const url = await uploadImageFile(file);
                    siteData.news[Number(input.dataset.uploadNews)].image = url;
                    markDirty();
                    renderNewsTab();
                    showToast('Photo uploaded! Click Save & Publish.', 'success');
                } catch (err) {
                    showToast(err.message, 'error');
                }
            });
        });

        document.getElementById('addNewsBtn').addEventListener('click', function () {
            const today = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
            siteData.news.unshift({
                category: 'Notice',
                date: today,
                isoDate: new Date().toISOString().slice(0, 10),
                title: 'New Announcement Title',
                summary: 'Write a short summary of the notice or campus event here.',
                image: 'assets/campus-hero.jpg',
                href: '#news'
            });
            markDirty();
            renderNewsTab();
        });
    }

    function renderAdmissionsTab() {
        const a = siteData.admissions;
        const shotsHtml = (siteData.campusShots || []).map(function (s, i) {
            return '<div class="item-box">' +
                '<div class="thumb-row">' +
                    '<div>' +
                        '<img class="thumb-preview" src="' + esc(s.src) + '" alt="">' +
                        '<div class="upload-inline">' +
                            '<label class="btn-secondary">Replace Photo<input type="file" accept="image/*" data-upload-shot="' + i + '" hidden></label>' +
                        '</div>' +
                        '<span class="upload-spec"><strong>Ideal:</strong> ' + (i === 0 ? '1200×1500 px (4:5 tall)' : '1200×900 px (4:3)') + ' · JPG/WebP · &lt;400 KB</span>' +
                    '</div>' +
                    '<div class="form-grid">' +
                        '<label class="field field--full"><span>Caption</span><input type="text" data-shot="' + i + '" data-k="caption" value="' + esc(s.caption) + '"></label>' +
                        '<label class="field field--full"><span>Image Path</span><input type="text" data-shot="' + i + '" data-k="src" value="' + esc(s.src) + '"></label>' +
                    '</div>' +
                '</div>' +
            '</div>';
        }).join('');

        contentArea.innerHTML =
            '<div class="panel-card">' +
                '<div class="panel-card-head"><div><h3>Admissions Intake Card</h3><p>Shown in the dark blue Admissions section.</p></div></div>' +
                '<div class="form-grid">' +
                    '<label class="field"><span>Intake Session Label</span><input type="text" data-adm="intakeEyebrow" value="' + esc(a.intakeEyebrow) + '"></label>' +
                    '<label class="field"><span>Card Heading</span><input type="text" data-adm="intakeHeading" value="' + esc(a.intakeHeading) + '"></label>' +
                    '<label class="field"><span>Honours Summary</span><input type="text" data-adm="honoursList" value="' + esc(a.honoursList) + '"></label>' +
                    '<label class="field"><span>Postgraduate Summary</span><input type="text" data-adm="postgradList" value="' + esc(a.postgradList) + '"></label>' +
                    '<label class="field"><span>Diploma Summary</span><input type="text" data-adm="diplomaList" value="' + esc(a.diplomaList) + '"></label>' +
                    '<label class="field"><span>Affiliation</span><input type="text" data-adm="affiliation" value="' + esc(a.affiliation) + '"></label>' +
                '</div>' +
            '</div>' +
            '<div class="panel-card">' +
                '<div class="panel-card-head"><div><h3>Campus Life Featured Photos (3 Slots)</h3><p>The 3 highlighted campus photos above the media gallery.</p></div></div>' +
                shotsHtml +
            '</div>';

        contentArea.querySelectorAll('[data-adm]').forEach(function (el) {
            el.addEventListener('input', function () {
                siteData.admissions[el.dataset.adm] = el.value;
                markDirty();
            });
        });

        contentArea.querySelectorAll('[data-shot]').forEach(function (el) {
            el.addEventListener('input', function () {
                siteData.campusShots[Number(el.dataset.shot)][el.dataset.k] = el.value;
                markDirty();
            });
        });

        contentArea.querySelectorAll('[data-upload-shot]').forEach(function (input) {
            input.addEventListener('change', async function () {
                const file = input.files[0];
                if (!file) return;
                try {
                    showToast('Uploading campus photo...');
                    const url = await uploadImageFile(file);
                    siteData.campusShots[Number(input.dataset.uploadShot)].src = url;
                    markDirty();
                    renderAdmissionsTab();
                    showToast('Photo uploaded! Click Save & Publish.', 'success');
                } catch (err) {
                    showToast(err.message, 'error');
                }
            });
        });
    }

    function renderSettingsTab() {
        contentArea.innerHTML =
            '<div class="panel-card">' +
                '<div class="panel-card-head"><div><h3>Change Admin Login</h3><p>Update the operator username and password.</p></div></div>' +
                '<form id="pwForm" class="form-grid">' +
                    '<label class="field"><span>Username</span><input type="text" id="setUser" value="' + esc(signedInUser.dataset.user || 'admin') + '" required></label>' +
                    '<label class="field"><span>Current Password</span><input type="password" id="curPass" required></label>' +
                    '<label class="field"><span>New Password (min 6 chars)</span><input type="password" id="newPass" minlength="6" required></label>' +
                    '<div class="field" style="justify-content:flex-end;"><button type="submit" class="btn-primary">Update Credentials</button></div>' +
                '</form>' +
            '</div>' +
            '<div class="panel-card">' +
                '<div class="panel-card-head"><div><h3>Backup Website Data</h3><p>Download a copy of all current landing page content (site-content.json).</p></div></div>' +
                '<button type="button" class="btn-secondary" id="downloadBackupBtn">Download JSON Backup</button>' +
            '</div>';

        document.getElementById('pwForm').addEventListener('submit', async function (e) {
            e.preventDefault();
            try {
                const res = await apiCall('change-password', 'POST', {
                    username: document.getElementById('setUser').value.trim(),
                    currentPassword: document.getElementById('curPass').value,
                    newPassword: document.getElementById('newPass').value
                });
                signedInUser.textContent = 'Signed in as ' + res.username;
                signedInUser.dataset.user = res.username;
                document.getElementById('curPass').value = '';
                document.getElementById('newPass').value = '';
                showToast('Credentials updated successfully!', 'success');
            } catch (err) {
                showToast(err.message, 'error');
            }
        });

        document.getElementById('downloadBackupBtn').addEventListener('click', function () {
            const blob = new Blob([JSON.stringify(siteData, null, 2)], { type: 'application/json' });
            const a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = 'bibt-site-content-' + new Date().toISOString().slice(0, 10) + '.json';
            a.click();
            URL.revokeObjectURL(a.href);
        });
    }

    function switchTab(tab) {
        activeTab = tab;
        panelTitle.textContent = TAB_TITLES[tab] || tab;
        document.querySelectorAll('.nav-btn').forEach(function (b) {
            b.classList.toggle('is-active', b.dataset.tab === tab);
        });
        adminSidebar.classList.remove('is-open');

        if (tab === 'general') renderGeneralTab();
        else if (tab === 'hero') renderHeroTab();
        else if (tab === 'programs') renderProgramsTab();
        else if (tab === 'media') renderMediaTab();
        else if (tab === 'news') renderNewsTab();
        else if (tab === 'admissions') renderAdmissionsTab();
        else if (tab === 'settings') renderSettingsTab();

        const pInfo = TAB_PREVIEW_MAP[tab] || TAB_PREVIEW_MAP.general;
        if (previewSectionLabel) previewSectionLabel.textContent = 'Showing: ' + pInfo.label;
        pushPreviewUpdate(true);
    }

    async function loadContentAndOpen(username) {
        signedInUser.textContent = 'Signed in as ' + (username || 'admin');
        signedInUser.dataset.user = username || 'admin';
        const res = await apiCall('get', 'GET');
        siteData = res.data;
        loginScreen.hidden = true;
        loginScreen.style.display = 'none';
        adminApp.hidden = false;
        adminApp.style.display = '';
        window.scrollTo(0, 0);
        markClean('Loaded live content');
        if (previewUrlText) previewUrlText.textContent = window.location.host + '/';
        switchTab(activeTab);
        setTimeout(function () {
            resizePreviewIframe();
            pushPreviewUpdate(true);
        }, 120);
    }

    if (livePreviewFrame) {
        livePreviewFrame.addEventListener('load', function () {
            resizePreviewIframe();
            pushPreviewUpdate(true);
        });
    }

    window.addEventListener('resize', resizePreviewIframe);

    if (togglePreviewBtn && workspaceGrid) {
        togglePreviewBtn.addEventListener('click', function () {
            const hidden = workspaceGrid.classList.toggle('is-preview-hidden');
            togglePreviewBtn.textContent = hidden ? 'Show Preview' : 'Hide Preview';
            togglePreviewBtn.setAttribute('aria-pressed', String(!hidden));
            if (!hidden) resizePreviewIframe();
        });
    }

    if (previewJumpBtn) {
        previewJumpBtn.addEventListener('click', function () {
            pushPreviewUpdate(true);
        });
    }

    /* ---------------- Events ---------------- */

    document.querySelectorAll('.nav-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
            switchTab(btn.dataset.tab);
        });
    });

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function () {
            adminSidebar.classList.toggle('is-open');
        });
    }

    saveAllBtn.addEventListener('click', async function () {
        if (!siteData) return;
        saveAllBtn.disabled = true;
        saveAllBtn.textContent = 'Saving...';
        try {
            await apiCall('save', 'POST', { data: siteData });
            markClean('Published at ' + new Date().toLocaleTimeString());
            showToast('Changes published to live website!', 'success');
        } catch (err) {
            showToast(err.message, 'error');
        } finally {
            saveAllBtn.disabled = false;
            saveAllBtn.textContent = 'Save & Publish';
        }
    });

    loginForm.addEventListener('submit', async function (e) {
        e.preventDefault();
        loginError.hidden = true;
        try {
            const res = await apiCall('login', 'POST', {
                username: loginUser.value.trim(),
                password: loginPass.value
            });
            loginPass.value = '';
            await loadContentAndOpen(res.username);
        } catch (err) {
            loginError.textContent = err.message;
            loginError.hidden = false;
        }
    });

    logoutBtn.addEventListener('click', async function () {
        await apiCall('logout', 'POST').catch(function () {});
        adminApp.hidden = true;
        adminApp.style.display = 'none';
        loginScreen.hidden = false;
        loginScreen.style.display = '';
        window.scrollTo(0, 0);
        showToast('Signed out.');
    });

    window.addEventListener('beforeunload', function (e) {
        if (isDirty) {
            e.preventDefault();
            e.returnValue = '';
        }
    });

    /* ---------------- Boot ---------------- */
    apiCall('status', 'GET')
        .then(function (status) {
            if (status.isDefault && defaultHint) defaultHint.hidden = false;
            if (status.authenticated) {
                return loadContentAndOpen(status.username);
            }
        })
        .catch(function (err) {
            loginError.textContent = 'Could not reach admin API: ' + err.message;
            loginError.hidden = false;
        });
})();
