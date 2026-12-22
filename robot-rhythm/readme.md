# Robot Rhythm

A tiny, self‑contained web game where a little robot dances to the beat.  
The page uses only plain HTML, CSS and JavaScript – no external libraries, fonts or network calls (except the provided `window.TuniScores` helper).

## How to play
1. Open **index.html** in a browser (phone or computer).  
2. Tap anywhere, press any key, or click **Start Game**.  
3. The robot will move left‑right for 10 seconds while a beat counter ticks and a blinking arrow prompts you.  
4. Hit the beat within the first 500 ms to build a **combo multiplier**. The badge in the top‑right shows `Combo xN` where *N* grows with each consecutive hit. A floating popup also shows the bonus points earned.  
5. Missing a beat gradually reduces your **health bar**. If health reaches zero the game ends early.  
6. After time is up you’ll see your score (distance travelled).  
7. Enter a name (max 16 characters) and press **Submit Score**.  
8. The top ten scores are displayed below the game.  
9. Use the **Sound** button to mute or unmute the beep.

## Project structure
- **index.html** – all HTML, CSS and JavaScript in one file.  
- **README.md** – this documentation.

## Changes
- Added a **Back to Menu** button on the game over screen to return to the main menu.  
- Added a difficulty selector to let players choose beat intervals.  
- Updated game logic to use the selected difficulty.  
- Added a distinct miss sound for feedback on missed beats.  

Enjoy the rhythm!  
— Tuni’s careful coding helper