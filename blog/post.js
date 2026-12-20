(function() {
    function getAutoTheme() {
        var hour = new Date().getHours();
        return (hour >= 19 || hour < 7) ? 'dark' : 'light';
    }

    function getTheme() {
        var userOverride = localStorage.getItem('theme-override');
        return userOverride || getAutoTheme();
    }

    function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        var btn = document.getElementById('theme-toggle');
        if (btn) {
            btn.textContent = theme === 'dark' ? '☀️' : '🌙';
        }
    }

    applyTheme(getTheme());

    document.addEventListener('DOMContentLoaded', function() {
        var backLink = document.querySelector('.post-back');
        if (backLink && !backLink.parentElement.classList.contains('post-topbar')) {
            var topbar = document.createElement('div');
            topbar.className = 'post-topbar';
            backLink.parentNode.insertBefore(topbar, backLink);
            topbar.appendChild(backLink);

            var toggleBtn = document.createElement('button');
            toggleBtn.type = 'button';
            toggleBtn.className = 'theme-toggle';
            toggleBtn.id = 'theme-toggle';
            toggleBtn.setAttribute('aria-label', 'Toggle color theme');
            topbar.appendChild(toggleBtn);

            toggleBtn.addEventListener('click', function() {
                var current = document.documentElement.getAttribute('data-theme');
                var next = current === 'dark' ? 'light' : 'dark';
                applyTheme(next);
                localStorage.setItem('theme-override', next);
            });
        }

        applyTheme(getTheme());

        setInterval(function() {
            if (!localStorage.getItem('theme-override')) {
                applyTheme(getAutoTheme());
            }
        }, 60000);
    });
})();
