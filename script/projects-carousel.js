document.addEventListener('DOMContentLoaded', () => {
    const carousel = document.getElementById('projects-carousel');
    if (!carousel) return;

    const previousButton = document.querySelector('.projects-carousel-prev');
    const nextButton = document.querySelector('.projects-carousel-next');
    const cards = Array.from(carousel.querySelectorAll('.projects-carousel-card'));
    if (!previousButton || !nextButton || cards.length === 0) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    function updateControls() {
        const maximumScroll = Math.max(0, carousel.scrollWidth - carousel.clientWidth);
        const position = carousel.scrollLeft;
        previousButton.disabled = position <= 2;
        nextButton.disabled = position >= maximumScroll - 2;
    }

    function scrollAmount() {
        const gap = parseFloat(getComputedStyle(carousel).columnGap) || 0;
        return cards[0].getBoundingClientRect().width + gap;
    }

    function scrollCarousel(direction) {
        carousel.scrollBy({
            left: direction * scrollAmount(),
            behavior: reducedMotion.matches ? 'auto' : 'smooth'
        });
    }

    previousButton.addEventListener('click', () => scrollCarousel(-1));
    nextButton.addEventListener('click', () => scrollCarousel(1));

    carousel.addEventListener('scroll', updateControls, { passive: true });
    carousel.addEventListener('keydown', event => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        scrollCarousel(event.key === 'ArrowRight' ? 1 : -1);
    });

    window.addEventListener('resize', updateControls);

    const panel = document.getElementById('panel-projects');
    if (panel) {
        const observer = new MutationObserver(() => requestAnimationFrame(updateControls));
        observer.observe(panel, { attributes: true, attributeFilter: ['hidden'] });
    }

    updateControls();
});
