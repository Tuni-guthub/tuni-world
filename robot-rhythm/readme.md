# Robot Rhythm

A tiny, self‑contained web game where a little robot dances to the beat.  
The page uses only plain HTML, CSS and JavaScript – no external libraries, fonts or network calls (except the provided `window.TuniScores` helper).

## How to play
1. Open **index.html** in a browser (phone or computer).  
2. Tap anywhere, press any key, or click **Start Game**.  
3. The robot will move left‑right for 10 seconds while a **beat counter** at the top ticks and a blinking arrow prompts you.  
4. Hit the beat by tapping/pressing within the first 500 ms of each beat to build a combo. A bright floating text shows your current combo.  
5. After the time is up you’ll see your score (distance travelled).  
6. Enter a name (max 16 characters) and press **Submit Score**.  
7. The top ten scores are displayed below the game.

## Project structure
- **index.html** – all HTML, CSS and JavaScript in one file.
- **README.md** – this documentation.

## Changes
- **Added combo popup**: when the player hits a beat, a bright floating text appears showing the current combo multiplier.  
- Updated input handling to detect hits within a 500 ms window after each beat.  
- Minor UI polish (combo popup animation, hit/miss logic).  

Enjoy the rhythm!  
— Tuni’s careful coding helper