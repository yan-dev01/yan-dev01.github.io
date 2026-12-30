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
(() => {
    const canvas = document.getElementById('rain');
    const ctx = canvas.getContext('2d');

    if (!ctx || window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches) return;

    let drops = [];

    function resizeRain() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const amount = window.innerWidth < 768 ? 45 : 120;

        drops = Array.from({ length: amount }, () => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            length: Math.random() * 18 + 8,
            speed: Math.random() * 5 + 3
        }));
    }

    function animateRain() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        ctx.strokeStyle = 'rgba(210, 210, 210, 0.20)';
        ctx.lineWidth = 0.8;

        drops.forEach(drop => {
            ctx.beginPath();
            ctx.moveTo(drop.x, drop.y);
            ctx.lineTo(drop.x - 3, drop.y + drop.length);
            ctx.stroke();

            drop.y += drop.speed;
            drop.x -= 0.8;

            if (drop.y > canvas.height || drop.x < -20) {
                drop.y = -20;
                drop.x = Math.random() * canvas.width;
            }
        });

        requestAnimationFrame(animateRain);
    }

    window.addEventListener('resize', resizeRain);

    resizeRain();
    animateRain();
})();