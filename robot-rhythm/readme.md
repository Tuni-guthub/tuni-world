# Robot Rhythm

A tiny, self‑contained rhythm game. The robot dances across the screen to a steady beat. Tap or press any key in time with the flashing arrow to keep the robot moving and build a combo. When the 10‑second session ends you can submit your score and see the top ten.

## How to play
* **Start** – press the **Start Game** button or tap anywhere.
* **Keep the beat** – an arrow flashes on each beat. Tap or press a key within 0.5 s of the flash.
* **Combo** – each consecutive hit raises the combo counter (shown in the orange badge). Missing a beat resets it.
* **Lives** – you have three hearts; a miss costs one heart. Lose all hearts and the game ends early.
* **Score** – your distance travelled, shown under **Score**.
* **Submit** – after game over, enter a name (max 16 chars) and submit to see the top scores.

## Files
* `index.html` – the whole game (HTML, CSS, JavaScript). No external resources.
* `README.md` – this documentation.

## Changes
**Added start button to screen** – a visible **Start Game** button appears in the main menu, letting players begin the game with a single click or tap.

**Added combo counter** – a visible badge updates with each consecutive hit, resets on miss, and shows a popup “Combo xN!” when it grows. The logic is integrated into the hit/miss handling.

*(previous functionality unchanged)*