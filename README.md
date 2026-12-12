# Cyberware Loadout Builder

Offline desktop app (Windows, macOS, Linux). No browser, no install of anything else needed.

## Get the app
Go to **Releases** on this repo and download the file for your system:
- Windows: `.exe` (installer or portable)
- macOS: `.dmg`
- Linux: `.AppImage` or `.deb`

## Build it yourself
```
npm install
npm start        # run it
npm run dist     # build installer into dist/
```

## Notes
- Everything (3D engine, sounds, art) ships inside the app; it works with no internet.
- The in-app Comms (chat/calls) feature needs a network connection to reach other players.

- Map tab: **2D VIEW** switches to a flat top-down map (drag to pan, scroll/pinch to zoom). **+ MARKER** then tap the map to drop a custom marker; tap a marker to edit its name, notes, color and icon, drag it to move it, and delete it from the editor. Markers placed while viewing the Graveyard stay in the underground layer. They save on this device and are included in Export/Import backup.
- Share a marker: open it in the Map tab and tap **SHARE**, then pick a contact or group. It arrives in Comms as a marker card with **Show on map** and **Add to map**. Comms also retries undelivered messages automatically and reconnects after sleep, a lost connection or an app restart.
- Boot sound: `src/sounds/boot.mp3` plays during the boot-up screen. Replace that file with your own (keep the name `boot.mp3`, about 5 seconds fits the sequence) or delete it for a silent boot.
- Settings > Data > **Import backup** also reads Vortex City runner card generator backups (`vortex-city-backup-*.json`). Pick a runner (if the file has several) and it replaces your loadout, character card and HP: name, handle, class and rank, stats and skills go on the character card, and each implant is placed on a body part by name (unclear ones go to Frontal Cortex, check them). Weapons the runner carries replace your guns and melee list; if the runner has none, Gear is left alone. Cards, classes and inventory rows are not imported.
- Cyberware tab: tap an installed implant for **Move** (pick any slot, an implant already there swaps places), **Stash** (saves it to the Stash list at the bottom of the grid, included in backups) and **Send**. Tap an empty slot to install from your stash, or use **Install** in the Stash list.
- **Send** (implants, guns, melee, grenades): pick **Share a copy** or **Give away** (removes it from you, contacts only), then a contact or group. It arrives in Comms as a gift card with an **Add to my gear** / **Save to stash** button.
- Gear tab: new **Items** sub-tab for everything that is not a weapon or clothing (medkits, tools, ammo boxes, key items, valuables...). Add with a name, type and quantity, adjust the count with − / +, set rarity and notes under Details, and **Send** works like guns and grenades. Items are included in backups and the loadout summary.
