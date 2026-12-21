# Robot Rhythm

A tiny, self‑contained web game where a little robot dances to the beat.  
The page uses only plain HTML, CSS and JavaScript – no external libraries, fonts or network calls (except the provided `window.TuniScores` helper).

## How to play
1. Open **index.html** in a browser (phone or computer).  
2. Tap anywhere, press any key, or click **Start Game**.  
3. The robot will move left‑right for 10 seconds while a beat counter ticks and a blinking arrow prompts you.  
4. Hit the beat within the first 500 ms to build a **combo**. A badge in the top‑right shows the current combo, and a short popup confirms each increase.  
5. After time is up you’ll see your score (distance travelled).  
6. Enter a name (max 16 characters) and press **Submit Score**.  
7. The top ten scores are displayed below the game.  
8. Use the **Sound** button to mute or unmute the beep.

## Project structure
- **index.html** – all HTML, CSS and JavaScript in one file.  
- **README.md** – this documentation.

## Changes
- **Added a hit burst particle effect** that explodes bright particles when a note is successfully tapped.  
- Added a floating musical note icon that drifts upwards continuously in the play area.  
- Added a subtle glowing background pulse to the game play area.  
- Added a persistent combo counter badge in the top‑right corner.  
- Added a pulse animation to the title.  
- Added a Sound toggle button.  
- Implemented a simple beep sound via Web Audio API.  
- Added a particle trail effect behind the robot.

Enjoy the rhythm!  
— Tuni’s careful coding helper