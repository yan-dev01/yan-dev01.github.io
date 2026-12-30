const elements = document.querySelectorAll(
    'main section:not(.hero)'
);

const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
).matches;

if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    elements.forEach(element => {
        element.classList.add('reveal');
        observer.observe(element);
    });
}
const discordButton = document.getElementById('copy-discord');
const feedback = document.getElementById('copy-feedback');

discordButton.addEventListener('click', async () => {
    try {
        await navigator.clipboard.writeText('mylastpromisefy');
        feedback.textContent = 'Username copiado!';
    } catch {
        feedback.textContent = 'Discord: mylastpromisefy';
    }
});