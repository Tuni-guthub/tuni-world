(function() {
    const container = document.querySelector('.snow');
    if (!container) return;
    const flakeChar = '❅';
    const count = 30;
    for (let i = 0; i < count; i++) {
        const flake = document.createElement('span');
        flake.className = 'snowflake';
        flake.textContent = flakeChar;
        flake.style.left = Math.random() * 100 + '%';
        const size = 0.8 + Math.random() * 1.2;
        flake.style.fontSize = size + 'rem';
        const duration = 3 + Math.random() * 5;
        const delay = Math.random() * -duration;
        flake.style.animationDuration = duration + 's';
        flake.style.animationDelay = delay + 's';
        container.appendChild(flake);
    }
})();