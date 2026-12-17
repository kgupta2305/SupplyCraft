# SupplyCraft
A Block-Building Supply Chain Game for Kids Aged 8 and Above

**Play free at https://supplycraft.pages.dev** · [Teacher pack](https://supplycraft.pages.dev/teacher)

![Gather wheat, bake bread, deliver it to the village, build a network in Creative, then share a result card](media/gameplay.gif)

## Playable prototype

`index.html` is a single-file, playable UI prototype of the game described in the design doc and pitch deck. Open it in any modern browser; no build step or server is needed.

- **Campaign:** ten levels that get harder each time, each adding a supply chain idea (sourcing, inventory allocation, multi-modal transport, prioritization, resilience, forecasting, cost control, the cold chain). Finishing a level earns 1-3 stars, and the next level unlocks only after the current one is passed.
- **Factory and workers:** making goods takes time (each factory works through a short queue). Upgrades add a second factory, bigger factory trays, a conveyor belt that feeds the factory automatically, helpers who walk out to collect materials, and a faster, bigger hand cart.
- **Co-op:** pass-and-play with four roles: Farmer, Factory Worker, Driver, Shopkeeper.
- **Creative:** nine challenge levels, one for each industry (each with its own budget, day limit, goal and rules such as rivers, rock walls, fixed towns or building limits; 1-3 stars; each unlocks after the one before is passed), plus a Sandbox where you pick one of nine industries (Bakery, Dairy, Seafood, Flowers, Fruit juice, Furniture, Clothing, Toys, Electronics) and build your own supply network with sources, factories, storage, shops and roads. Every sandbox starts with 100 coins; each building costs coins, and Bulldoze refunds half. New buildings pop with a short bounce. Perishable goods spoil over time; fresher deliveries earn more points, and the network is rated 1-3 stars on how much is saved from spoiling.
- **Disruptions:** floods, power cuts, breakdowns, heat waves, bad weather, traffic jams and shopping rushes target weak spots in the player's own network. Each has a countdown and a goal; if the network isn't saved in time it's game over, and the player can retry from just before the trouble.
- **Live market:** product prices and shopper demand drift over time and react to demand and market news; deliveries earn the current price, and storage can hold stock while prices are low.
- **Guide:** step-by-step goals, "Tap here" highlights, map arrows and Chainy tips walk players through what to do next.
- **Player profiles:** each player picks a name and badge, and the game resumes where they left off. Progress is saved in the browser on that device only; no account or email is collected. A "Reset everything" button on the player screen erases all players and saved progress on that device.
- **Layout:** the map fills the screen; the side panels slide out from tabs on hover and can be pinned open.
- **Sound and music:** sound effects for gathering, building, deliveries, upgrades, alerts and finishing a level, plus an optional gentle music loop. Everything is made in the browser with the Web Audio API, so no sound files are downloaded. Both can be switched off in Settings.
- **Tablets and touch screens:** bigger buttons and action tiles on touch screens, tapping the map shows the same labels a mouse shows on hover, side panels open by tapping their tabs, and in Creative a finger can paint roads without scrolling the page.
- **Offline play:** on the website, a service worker (`sw.js`) keeps a copy of the game on the device, so it opens and plays without the internet once it has been loaded. The game can also be installed to a home screen (`manifest.webmanifest`).
- **Accessibility:** a Settings window with large text, high contrast, reduced motion and a slower game speed; Chainy's tips can be read aloud; and the game can be played from the keyboard (number keys press the action tiles, P pauses, H reads the tip, M mutes, L opens Levels, Esc closes windows). Windows keep keyboard focus inside them and return it when they close.
- **Save codes:** each player has a short code (like `67G7-7005-G000F`) that holds their unlocked levels, stars and badge. Typing it on another device under "Who's playing?" then "Use a save code" brings that progress across, with no account. A level in the middle of being played starts fresh.
- **Teacher mode:** behind a simple grown-ups question in Settings: a lesson guide with the idea, a discussion question and a real-world link for every level and challenge, a progress table for all players on the device, a switch to unlock every level for demonstrations, and a printable version. Nothing leaves the device.
- **Class codes:** in Teacher mode a teacher makes a 4-character class code. Children type it in Settings under "My class" on their own device and get a report code (the class code plus their save code). The teacher types each child's name and report code into Teacher mode to see the whole class's levels and stars in one table. There are no accounts and nothing goes over the internet; names stay on the teacher's device.
- **Teacher pack:** `teacher.html` (at https://supplycraft.pages.dev/teacher) is a printable page with a 45-minute lesson plan, a four-week unit, a card for every level and challenge, key words, suggested curriculum links (C3 Framework, NGSS and England's Key Stage 2 geography) and a "trace a supply chain" worksheet. Teacher mode links to it.
- **Feedback:** "Send feedback" in Settings and Teacher mode (behind the grown-ups question) asks a few short questions, then opens a new GitHub issue with the answers filled in, or copies them to paste into an email. Optional game details (levels passed, stars, language, screen size) never include names. The game sends nothing itself.
- **Result cards:** a finished level, challenge or Today's order can be turned into a square picture with the stars, the player's map, three numbers and the big idea, to save or share. It never shows the player's name.
- **Seasonal events:** for a few weeks each year (Spring planting, Summer fair, Harvest festival, Winter rush) Today's order gets a theme, a bigger order and budget, and a sticker that can only be earned then.
- **Rewards:** stars from levels and challenges unlock looks: truck colours, outfits for Chainy and decorations for the villages. A sticker book has 21 stickers (4 of them only during seasonal events), each for a supply chain skill (for example "Not a crumb wasted" for matching supply to demand, or "Backup plan" for redundancy).
- **Villager requests:** named villagers ask for specific goods in time for an event ("Grandma Rosa needs 3 loaves for the harvest festival"). Meeting a request earns bonus Happiness Points and coins.
- **Celebrations:** villagers cheer and jump when a delivery is perfect, streaks of perfect deliveries earn bonus coins, and each finished level shows highlights: the biggest delivery, the longest streak and the busiest day.
- **Today's order:** a new Creative puzzle every day, made from the date, so everyone gets the same order and friends or classmates can compare stars. Finishing it on consecutive days builds a streak.
- **Share a network:** a Sandbox network turns into a code that holds only the buildings, the industry and the score. A friend loads it with "Load a friend's network" and tries to beat that score. No accounts or names are involved.
- **Player levels:** each new player picks Beginner, Moderate or Advanced, and can change it in Settings (teacher mode can set it for everyone on the device). Beginner starts at Level 1 on easy settings: villages want goods more slowly, food keeps longer, fields regrow faster, there are more starting coins and lower costs, no lost Happiness Points, and Creative challenges get 25% more coins. Moderate opens Levels 1 to 3 and Challenges 1 and 2 at normal difficulty. Advanced opens Levels 1 to 6 and Challenges 1 to 4 and is harder: demand rises 20% faster, food spoils 25% faster, fields regrow more slowly, running costs are higher, there are 2 fewer starting coins, sad villages cost Happiness Points from Level 1, and challenge budgets are 10% smaller.
- **Villager moods:** when a village gets sadder, its villagers shake their heads, a rain cloud appears, the mood bubble flashes red and a label says so; when it gets happier they hop and hearts float up. Reduce motion keeps the labels and colours but drops the movement.
- **Spoil warnings:** when bread in the factory tray or a warehouse drops below 30% freshness, a pop-up and Chainy say where it is, and a yellow warning sign bobs over that building until it is shipped or used. Creative mode warns the same way about goods waiting in factories and storage.
- **Read everything aloud and other languages:** read-aloud can cover everything (windows, goals, alerts and messages), not just Chainy's tips. Menus and buttons can be shown in Español, Français, Português or हिन्दी (beta). Chainy's tips and the step-by-step goals (334 sentences) have written translations in all four languages; sentences with numbers or names are matched as patterns. Other text, such as window descriptions, can be translated by the browser's own on-device translator (Edge and Chrome on computers, after a one-time language pack download offered in Settings); elsewhere it stays in English. Read-aloud speaks translated text in a voice for that language and English text in an English voice; Settings says if the device has no voice for the language. None of the translations have been checked by native speakers yet.
- **Fast drawing on slow devices:** the ground is drawn once and reused. If the map still draws below 30 frames a second (as on a cheap tablet or Chromebook), the game also saves trees, buildings and parked vehicles into that picture, which made it about four times faster in testing on a slowed-down CPU. Moving trucks are then always drawn in front of scenery.

## Files

- `index.html`: the game prototype
- `teacher.html`: the teacher pack
- `media/gameplay.gif`: a short gameplay clip for this README (not part of the website)
- `sw.js` and `manifest.webmanifest`: offline play and installing to a home screen
- `build-site.sh`: builds the website (see below)
- `SupplyCraft Game Design Draft.docx`: game design document
- `SupplyCraft Pitch Deck.pptx`: pitch deck

## Website

The game is live at https://supplycraft.pages.dev, hosted on Cloudflare Pages. Every push to `main` updates it within a couple of minutes.

Cloudflare runs `sh build-site.sh` (output folder `dist`), which copies only the game, its offline and icon files, and its licence files into the website. The design document, pitch deck and other files stay in the repo but are not part of the website. To put a new file on the website, add it to `build-site.sh`.

The game's two fonts, Lilita One and Nunito, are embedded inside `index.html`, so it loads nothing from other servers. They are licensed under the SIL Open Font License; see [FONTS-OFL.txt](FONTS-OFL.txt).

## Privacy

SupplyCraft collects no personal data. There are no accounts, ads, analytics or trackers, and the game loads nothing from other servers. A player's name and progress are saved only in that browser on that device (local storage), and can be erased from the "Who's playing?" screen with "Reset everything". When a player turns on the browser translator, the browser downloads its language pack and translates on the device; the game sends no text anywhere. "Send feedback" only opens a GitHub page when a grown-up chooses to send it there; class codes, report codes and result cards hold stars and levels, never names. Like any website host, Cloudflare Pages processes basic request data, such as IP addresses, to deliver the page.

## Licence

© 2026 Kshitij Gupta. SupplyCraft is open source under the [Apache License 2.0](LICENSE). This covers the game, its code, artwork, levels and documents.

You can use, copy, change and share it, including commercially, as long as you:

- keep the copyright notice and include the [LICENSE](LICENSE) and [NOTICE](NOTICE) files in any copy you share;
- say if you changed any files;
- keep the credit from the NOTICE file: **"Based on SupplyCraft by Kshitij Gupta"**.

The licence does not cover the name "SupplyCraft". Please give modified versions their own name.

Want to help? See [CONTRIBUTING.md](CONTRIBUTING.md).
