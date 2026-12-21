/* ==========================================================================
   main.js - hành vi chung của trang
   1. Preloader
   2. Hiệu ứng cuộn (AOS)
   3. Navbar: thu gọn khi cuộn, đánh dấu mục đang xem, đóng menu mobile
   4. Nút "lên đầu trang"
   5. Ảnh đại diện dự phòng
   6. Năm ở footer
   Cần nạp sau Bootstrap, AOS, theme.js và language.js.
   ========================================================================== */
(function () {
    'use strict';

    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* 1. Preloader ------------------------------------------------------- */
    var preloader = document.getElementById('preloader');

    function hidePreloader() {
        if (preloader) preloader.classList.add('is-hidden');
    }

    window.addEventListener('load', hidePreloader);
    // Dự phòng: nếu một thư viện CDN tải chậm thì vẫn không bị kẹt màn hình chờ
    setTimeout(hidePreloader, 4000);


    /* 2. AOS ------------------------------------------------------------- */
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-in-out',
            once: true,
            disable: reduceMotion
        });
    }


    /* 3. Navbar ---------------------------------------------------------- */
    var navbar = document.querySelector('.navbar');
    var navLinks = document.querySelectorAll('.navbar .nav-link[href^="#"]');
    var navCollapse = document.getElementById('navbarNav');

    // 3a. Thu gọn navbar khi cuộn
    function onScroll() {
        var scrolled = window.scrollY > 50;
        if (navbar) navbar.classList.toggle('scrolled', scrolled);

        var toTop = document.getElementById('backToTop');
        if (toTop) toTop.classList.toggle('visible', window.scrollY > 600);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // 3b. Đánh dấu mục đang xem (scroll-spy)
    function setActiveLink(id) {
        Array.prototype.forEach.call(navLinks, function (link) {
            var isActive = link.getAttribute('href') === '#' + id;
            link.classList.toggle('active', isActive);
            if (isActive) {
                link.setAttribute('aria-current', 'true');
            } else {
                link.removeAttribute('aria-current');
            }
        });
    }

    if ('IntersectionObserver' in window) {
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) setActiveLink(entry.target.id);
            });
        }, { rootMargin: '-45% 0px -50% 0px' });

        Array.prototype.forEach.call(document.querySelectorAll('main section[id]'), function (section) {
            observer.observe(section);
        });
    }

    // 3c. Đóng menu mobile sau khi chọn một mục
    Array.prototype.forEach.call(navLinks, function (link) {
        link.addEventListener('click', function () {
            if (navCollapse && navCollapse.classList.contains('show') && typeof bootstrap !== 'undefined') {
                bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
            }
        });
    });


    /* 4. Lên đầu trang --------------------------------------------------- */
    var backToTop = document.getElementById('backToTop');

    if (backToTop) {
        backToTop.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
        });
    }


    /* 5. Ảnh đại diện dự phòng ------------------------------------------- */
    // Nếu assets/images/avatar.jpg chưa có, hiện ảnh chữ cái LTN thay vì ảnh vỡ.
    var FALLBACK_AVATAR = 'data:image/svg+xml;utf8,' + encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500" viewBox="0 0 400 500">' +
        '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
        '<stop offset="0" stop-color="#3b82f6"/><stop offset="1" stop-color="#00f2fe"/>' +
        '</linearGradient></defs>' +
        '<rect width="400" height="500" fill="url(#g)"/>' +
        '<text x="200" y="275" font-family="Arial, sans-serif" font-size="96" font-weight="700" ' +
        'text-anchor="middle" fill="#ffffff">LTN</text></svg>'
    );

    Array.prototype.forEach.call(document.querySelectorAll('img[data-fallback="avatar"]'), function (img) {
        function useFallback() {
            img.removeEventListener('error', useFallback);
            img.src = FALLBACK_AVATAR;
        }

        img.addEventListener('error', useFallback);
        // Trường hợp ảnh đã lỗi trước khi script chạy
        if (img.complete && img.naturalWidth === 0) useFallback();
    });


    /* 6. Năm ở footer ---------------------------------------------------- */
    var year = document.getElementById('year');
    if (year) year.textContent = String(new Date().getFullYear());
})();
