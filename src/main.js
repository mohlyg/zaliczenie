const toggleEl = document.getElementById('toggleMenu');

toggleEl?.addEventListener('click', function() {
    const menu = document.getElementById('menu');
    menu?.classList.toggle('active');
});

const breakpointMatch = window.matchMedia('(min-width: 1024px)');
breakpointMatch.addEventListener('change', (event) => {
    if (event.matches) {
        const menu = document.getElementById('menu');
        menu?.classList.remove('active');
    }
});
