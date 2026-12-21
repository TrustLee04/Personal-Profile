/* ==========================================================================
   language.js - chuyển đổi Tiếng Việt / English
   - Nội dung song ngữ nằm trong HTML (span.lang-vi / span.lang-en);
     CSS ẩn hiện theo thuộc tính data-lang trên <html>.
   - File này lo: lưu lựa chọn, cập nhật <title>, meta description,
     nhãn nút (data-title-vi / data-title-en) và hiệu ứng gõ chữ ở hero.
   Cần nạp sau thư viện Typed.js.
   ========================================================================== */
(function () {
    'use strict';

    var STORAGE_KEY = 'portfolio-lang';
    var DEFAULT_LANG = 'vi';
    var SUPPORTED = ['vi', 'en'];

    var root = document.documentElement;
    var button = document.getElementById('langToggle');
    var typedTarget = document.querySelector('.hero-role');
    var typedInstance = null;
    var currentLang = DEFAULT_LANG;

    /* Nội dung động (không nằm trong HTML)  */
    var CONTENT = {
        vi: {
            title: 'Lý Tính Nhiệm - IT Portfolio',
            description: 'Hồ sơ năng lực của Lý Tính Nhiệm: IT Support / Helpdesk, quản trị hệ thống và mạng (Active Directory, Exchange, mạng và camera giám sát). Tốt nghiệp FPT Polytechnic loại Xuất Sắc, GPA 3.92/4.0.',
            roles: [
                'Chuyên viên IT Support & Helpdesk^1000'
            ]
        },
        en: {
            title: 'Lý Tính Nhiệm - IT Portfolio',
            description: 'Portfolio of Lý Tính Nhiệm: IT Support / Helpdesk and system & network administration (Active Directory, Exchange, network and CCTV). FPT Polytechnic graduate with Excellent classification, GPA 3.92/4.0.',
            roles: [
                'Helpdesk & Support Specialist^1000'
            ]
        }
    };

    function readStored() {
        try {
            var value = localStorage.getItem(STORAGE_KEY);
            return SUPPORTED.indexOf(value) !== -1 ? value : null;
        } catch (e) {
            return null;
        }
    }

    function store(lang) {
        try {
            localStorage.setItem(STORAGE_KEY, lang);
        } catch (e) {
            /* bỏ qua */
        }
    }

    function prefersReducedMotion() {
        return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    function stripTypedControls(text) {
        return text.replace(/\^\d+/g, '');
    }

    function renderRoles(lang) {
        if (!typedTarget) return;

        if (typedInstance) {
            typedInstance.destroy();
            typedInstance = null;
        }

        var roles = CONTENT[lang].roles;

        if (prefersReducedMotion() || typeof Typed === 'undefined') {
            typedTarget.textContent = stripTypedControls(roles[0]);
            return;
        }

        typedTarget.textContent = '';
        typedInstance = new Typed(typedTarget, {
            strings: roles,
            typeSpeed: 60,
            backSpeed: 40,
            loop: true
        });
    }

    function updateMeta(lang) {
        document.title = CONTENT[lang].title;

        var description = document.querySelector('meta[name="description"]');
        if (description) description.setAttribute('content', CONTENT[lang].description);

        var ogTitle = document.querySelector('meta[property="og:title"]');
        if (ogTitle) ogTitle.setAttribute('content', CONTENT[lang].title);

        var ogDescription = document.querySelector('meta[property="og:description"]');
        if (ogDescription) ogDescription.setAttribute('content', CONTENT[lang].description);
    }

    function updateTitles(lang) {
        var elements = document.querySelectorAll('[data-title-vi][data-title-en]');
        Array.prototype.forEach.call(elements, function (el) {
            var label = el.getAttribute('data-title-' + lang);
            el.setAttribute('title', label);
            el.setAttribute('aria-label', label);
        });
    }

    function applyLanguage(lang) {
        currentLang = lang;
        root.setAttribute('data-lang', lang);
        root.setAttribute('lang', lang);

        // Nút hiển thị ngôn ngữ SẼ chuyển sang
        if (button) {
            button.textContent = lang === 'vi' ? 'EN' : 'VI';
        }

        updateMeta(lang);
        updateTitles(lang);
        renderRoles(lang);

        document.dispatchEvent(new CustomEvent('portfolio:langchange', { detail: { lang: lang } }));
    }

    function toggleLanguage() {
        var next = currentLang === 'vi' ? 'en' : 'vi';
        applyLanguage(next);
        store(next);
    }

    applyLanguage(readStored() || DEFAULT_LANG);

    if (button) {
        button.addEventListener('click', toggleLanguage);
    }
})();
