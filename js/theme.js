/* ==========================================================================
   theme.js - chế độ sáng / tối
   - Lưu lựa chọn trong localStorage (nếu trình duyệt cho phép)
   - Đồng bộ data-theme (CSS riêng) và data-bs-theme (Bootstrap)
   ========================================================================== */
(function () {
    'use strict';

    var STORAGE_KEY = 'portfolio-theme';
    var DEFAULT_THEME = 'dark';
    var root = document.documentElement;
    var button = document.getElementById('themeToggle');

    function readStored() {
        try {
            var value = localStorage.getItem(STORAGE_KEY);
            return value === 'light' || value === 'dark' ? value : null;
        } catch (e) {
            return null;
        }
    }

    function store(theme) {
        try {
            localStorage.setItem(STORAGE_KEY, theme);
        } catch (e) {
            /* bỏ qua: chế độ riêng tư hoặc bị chặn */
        }
    }

    function applyTheme(theme) {
        root.setAttribute('data-theme', theme);
        root.setAttribute('data-bs-theme', theme);

        if (button) {
            // Biểu tượng hiển thị chế độ hiện tại: mặt trời = sáng, mặt trăng = tối
            button.innerHTML = theme === 'light'
                ? '<i class="fas fa-sun" aria-hidden="true"></i>'
                : '<i class="fas fa-moon" aria-hidden="true"></i>';
            button.setAttribute('aria-pressed', String(theme === 'dark'));
        }

        var meta = document.querySelector('meta[name="theme-color"]');
        if (meta) {
            meta.setAttribute('content', theme === 'light' ? '#f8fafc' : '#030712');
        }
    }

    function toggleTheme() {
        var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        applyTheme(next);
        store(next);
    }

    applyTheme(readStored() || DEFAULT_THEME);

    if (button) {
        button.addEventListener('click', toggleTheme);
    }
})();
