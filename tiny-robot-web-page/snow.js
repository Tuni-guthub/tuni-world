/* Simple snow animation for the header.
   Creates a few dozen <span class="snowflake">❅</span> elements
   and lets CSS animate them falling. */

(function() {
    const container = document.querySelector('.snow');
    if (!container) return;

    const snowflakeChar = '❅'; // bright snowflake
    const count = 30; // number of flakes

    for (let i = 0; i < count; i++) {
        const flake = document.createElement('span');
        flake.className = 'snowflake';
        flake.textContent = snowflakeChar;

        // Random horizontal start position
        flake.style.left = Math.random() * 100 + '%';

        // Random size
        const size = 0.8 + Math.random() * 1.2; // 0.8rem – 2rem
        flake.style.fontSize = size + 'rem';

        // Random animation duration (3‑8 seconds) and delay
        const duration = 3 + Math.random() * 5;
        const delay = Math.random() * -duration; // start at random point
        flake.style.animationDuration = duration + 's';
        flake.style.animationDelay = delay + 's';

        container.appendChild(flake);
    }
})();