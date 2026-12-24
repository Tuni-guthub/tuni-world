# Robot Rhythm

A tiny, self‑contained rhythm game. The robot dances across the screen to a beat. Tap or press any key in time with the flashing arrow to keep the robot moving and earn points.

## How to Play
1. Press **Start Game** (or tap anywhere).  
2. When the arrow flashes, tap the screen or press any key within half a second.  
3. Each successful hit increases your **combo** – shown in the orange badge at the top‑right.  
4. Missing a beat loses a life (three hearts). The game ends after 10 seconds or when lives run out.  
5. After the game you can enter a name (max 16 characters) and submit your **best combo**. The top ten combos are displayed.

## Controls
- **Touch** or **any keyboard key** for hits.  
- **Pause** button to pause/resume.  
- **Sound** toggle to mute/unmute.

## Files
- `index.html` – all HTML, CSS and JavaScript (no external resources).  
- `README.md` – this documentation.

## Changes
**Added high‑score tracker for best combo** – the game now records the highest combo achieved in a round, submits it via `window.TuniScores.submit(name, score)`, and displays the top ten combos after game over. The score shown is the best combo, not the accumulated points.

*No other functionality was altered.*  