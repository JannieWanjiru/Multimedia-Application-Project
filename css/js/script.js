// Simple scroll fade effect
const items = document.querySelectorAll('.fade-in');

window.addEventListener('scroll', () => {
    items.forEach(item => {
        const rect = item.getBoundingClientRect();
        if (rect.top < window.innerHeight - 50) {
            item.style.opacity = "1";
        }
    });
});
