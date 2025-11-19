document.addEventListener('DOMContentLoaded', function () {
    const btn = document.querySelector('.hamburguer-btn');
    const nav = document.getElementById('main-nav');
    const header = document.querySelector('header');
    const backBtn = document.getElementById('back-btn');
    

    if (!btn || !nav) return;
    let opened = false;
    btn.addEventListener('click', function () {
        opened = nav.classList.toggle('show');
        header.classList.toggle('nav-open', opened);
    });
    if (backBtn) {
        backBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            opened = false;
            nav.classList.remove('show');
            header.classList.remove('nav-open');
        });
    }

    document.addEventListener('click', function (e) {
        if (!opened || !nav.classList.contains('show')) return;
        if (!nav.contains(e.target) && !btn.contains(e.target)) {
            opened = false;
            nav.classList.remove('show');
            header.classList.remove('nav-open');
        }
    });
});