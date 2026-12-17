# SupplyCraft
A Block-Building Supply Chain Game for Kids Aged 8 and Above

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

## Files

- `index.html`: the game prototype
- `SupplyCraft Game Design Draft.docx`: game design document
- `SupplyCraft Pitch Deck.pptx`: pitch deck

## Website

The game is live at https://supplycraft.pages.dev, hosted on Cloudflare Pages. Every push to `main` updates it within a couple of minutes.

Cloudflare copies only the game and its licence files into the website (build command `mkdir -p dist && cp index.html LICENSE NOTICE FONTS-OFL.txt dist/`, output folder `dist`). The design document, pitch deck and other files stay in the repo but are not part of the website. To put a new file on the website, add it to that build command in the Cloudflare project settings.

The game's two fonts, Lilita One and Nunito, are embedded inside `index.html`, so it loads nothing from other servers. They are licensed under the SIL Open Font License; see [FONTS-OFL.txt](FONTS-OFL.txt).

## Privacy

SupplyCraft collects no personal data. There are no accounts, ads, analytics or trackers, and the game loads nothing from other servers. A player's name and progress are saved only in that browser on that device (local storage), and can be erased from the "Who's playing?" screen with "Reset everything". Like any website host, Cloudflare Pages processes basic request data, such as IP addresses, to deliver the page.

## Licence

© 2026 Kshitij Gupta. SupplyCraft is open source under the [Apache License 2.0](LICENSE). This covers the game, its code, artwork, levels and documents.

You can use, copy, change and share it, including commercially, as long as you:

- keep the copyright notice and include the [LICENSE](LICENSE) and [NOTICE](NOTICE) files in any copy you share;
- say if you changed any files;
- keep the credit from the NOTICE file: **"Based on SupplyCraft by Kshitij Gupta"**.

The licence does not cover the name "SupplyCraft". Please give modified versions their own name.

Want to help? See [CONTRIBUTING.md](CONTRIBUTING.md).
