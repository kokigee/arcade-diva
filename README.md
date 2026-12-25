# Arcade Diva

A 2D arcade platformer, minigame collection, Tower Sprint challenge, and built-in level editor created by **kokigee** with [GDevelop 5](https://gdevelop.io) (`1920×1080`, current version **1.2.6**).

Originally started in August 2026 as a fun side project (as the in-game `Start Disclaimer` puts it: *"this game is a fun project and is not meant to be good so keep your expectations low"*). Play the older version at [arcadediva.kokigee.be](https://arcadediva.kokigee.be/).

> Project created with GDevelop `5.6.279` and last saved with `5.6.289`.

## Screenshots

All screenshots below were captured directly from **Arcade Diva v1.2.6**.

### Start Menu

![Start Menu](docs/screenshots/start-menu.png)

Main hub (`ver 1.2.6`) with buttons for **Play**, **Settings**, **Shop**, **Bio** (character bios), **Minigames**, **Editor**, and **Tower sprint**, plus the limited-time **Christmas Level (Play until January)** event, the custom **Welcome / Save Name** profile box, and the website link.

### Story Level — `(Normal) Grass`

![Normal Grass Story Level](docs/screenshots/story-grass.png)

Side-scrolling platforming featuring **Diva Oprella** on grass tiles (`GrassTile`) with climbable wooden ladders (`WoodenLadder`) and a patrolling `AngryRedEnemy` to jump over on the way to the portal.

### Seasonal Event — `Christmas`

![Christmas Event Level](docs/screenshots/christmas-level.png)

Limited-time holiday stage built on snow platforms (`snow_tile`) decorated with red polka-dot presents (`Present`), Christmas trees (`christmas_tree`), and holiday music (`We Wish You a Merry Christmas.aac`).

### Tower Sprint

![Tower Sprint Rising Lava](docs/screenshots/tower-sprint.png)

Vertical platforming race where **Diva Oprella** climbs stacked yellow jump-through platforms (`JumpThroughBlock`) inside a shaft while outrunning rising red lava (`Lava`) that speeds up over time.

### Mini Game — `Divas vs Angrys 1`

![Divas vs Angrys 1](docs/screenshots/minigame-divas-vs-angrys.png)

Plants vs. Zombies–style lane-defense minigame where `AngryRedEnemy` waves march in from the right toward Diva's house while you click the lawn to place `FighterDiva` defenders.

### Level Editor — Slot Select

![Level Editor Select](docs/screenshots/editor-select.png)

Manager for the 7 persistent editor slots (`Editor 1`–`7`) where you set custom level names and descriptions before opening a slot to build and playtest.

## Game Modes

- **Story Levels (23 scenes)**: Start with `Tutorial`, then progress through `(Normal) Grass`, `Stone`, `(Morning) Grass`, the seasonal **`Christmas`** event level (*"Christmas Level (Play until January)"* featuring snow platforms, presents, Christmas trees, and holiday music), themed worlds (`Night`, `Night Stuck`, `Sea`, `Hell`, `Pizza`, `Snow`, `Seasons`, `Speed`, `Castle`, `Castle 2`, `Big`, `Island`, `Island Hell`, `Doppelganger`, `Planet`, `Darkness`), and two finale fights (`Boss`, `Ultimate Boss`).
- **Tower Sprint**: A vertical climb up yellow jump-through platforms escaping rising `Lava`. `LavaSpeed` starts at `4` pixels per frame and speeds up over time alongside `"FASTER!!!"` warning text.
- **Mini Games (16 playable minigames)**:
  - **Chase & Duel**: `Battle` & `Battle Hard` (pathfinding chase by `JonathanOprellaAlt` with a live score counter), `1v1` (`JonathanOprella` chase).
  - **Divas vs Angrys 1–4**: Plants vs. Zombies–style lane defense — click valid tiles on a `200×50` grid to place `FighterDiva` units (8-second cooldown) and stop incoming `AngryRedEnemy` and `FastRedEnemy` waves.
  - **Challenge Stages (9)**: `Grass Tension`, `Speedy Cave`, `Sand Rubbing`, `Long Fever`, `Flipped`, `Steps and Depths`, `Getting Up`, `Getting Down`, `Getting Up Fast`.
- **Level Editor (7 save slots)**: Use `Editor Select` to give each slot a custom name and description, then build levels in `Editor 1`–`7` on a `32×32` tile grid with scrolling, zoom controls, save, and reset. *(Beta warning in-game: uses live instances, so very large levels can lag.)*
- **Menus & Extras**: Character bios (`Divas`), `Settings` (fullscreen/windowed toggle, live window width/height sliders, volume control, live FPS readout), `Patches` (in-game changelog), `Shop Menu` / `Shop`, `Diva Tool` (character lineup resizer/viewer), `Stats`, and persistent player usernames on `Start`.

## Characters

Taken from the in-game **`Divas`** bio screen:

- **Diva Oprella** — The playable protagonist (*"a diva who tends to be selfish"*).
- **Jonathan Oprella** — Diva's brother (*"happy and barebones"*; chases Diva with pathfinding in `Battle`, `Battle Hard`, and `1v1`).
- **Redguy / Angry Red Enemies** — The game's signature hazard (*"kicked Diva in the butt one time"*).
- **Apey** — *"was & is a poor guy, he needs some respect."*
- **Momva** — *"the mom of the Diva, too scared to help Diva though."*
- **Angel(s)** — *"they live in heaven, close to the portal."*
- **Orangeguy** — Scrapped media (*"sad, because he isn't in the game"*).

## Controls

| Mode | Control | Action |
| --- | --- | --- |
| **Platforming** | Arrow keys | Move left / right |
| **Platforming** | `Space` | Jump (also continues on `Win` / `Death` screens) |
| **Platforming** | `Up` arrow | Climb ladders |
| **Platforming** | `Esc` | Return to `Level Select` (or `Start` in Tower Sprint & Editor) |
| **Menus** | Left click / `Enter` | Activate buttons |
| **Bio / Diva Tool** | Mouse wheel | Scroll horizontally through panels / characters |
| **Divas vs Angrys** | Left click | Place `FighterDiva` on valid lawn tiles (8s cooldown) |
| **Level Editor** | Left click | Place grass tile (`32×32` grid) |
| **Level Editor** | Right click | Place ladder tile (`32×32` grid) |
| **Level Editor** | Middle click | Place jump-through platform (`32×32` grid) |
| **Level Editor** | `Backspace` | Delete tile |
| **Level Editor** | Mouse wheel | Scroll left / right |
| **Level Editor** | `S` / `D` | Start / end level test |

## How the Game Works (Code Linked with Assets)

Core GDevelop objects, behaviors, and event logic mapped directly to the project files under `assets/`:

| Object(s) | Scope | Behaviors & Event Logic | Linked Asset File(s) |
| --- | --- | --- | --- |
| `DivaOprella` | Global Sprite | `PlatformerObject`, `SmoothCamera`, `SmoothPlatformerCamera`; drives movement, climbing, and hazard/goal collisions | `assets/images/sprites/diva-oprella-idle.png`, `assets/images/sprites/diva-oprella-front.png`, `assets/images/sprites/diva-oprella-blink.png` |
| `Portal`, `GreenWinPad` | Global Sprites | Collision with `DivaOprella` triggers `Scene("Win")` | `assets/images/sprites/purple-spiral-portal.png`, `assets/images/sprites/green-win-pad.png` |
| `GrassTile`, `StoneTile`, `snow_tile`, `WoodenLadder`, `JumpThroughBlock` | Tiled Sprites | `PlatformBehavior::PlatformBehavior` (solid ground, climbable ladders, jump-through platforms; placed on a `32×32` grid in Editor) | `assets/images/tiles/grass-tile.png`, `assets/images/tiles/dark-stone-tile.png`, `assets/images/tiles/snow-tile.png`, `assets/images/tiles/wooden-ladder-tile.png`, `assets/images/tiles/yellow-jump-through-platform.png` |
| `AngryRedEnemy`, `FastRedEnemy` | Sprites | `TimedBackAndForthMirroredMovement` patrol; contact triggers `Scene("Death")` (in `Divas vs Angrys`, march left at `2` / `4` px/frame) | `assets/images/sprites/angry-red-enemy.png` |
| `Sawblade`, `Lava`, `WaterTile`, `TeleportStone` | Hazards | Collision triggers `Scene("Death")` or `PushScene("Start")`; `Lava` rises each frame in `Tower Sprint` using `LavaSpeed` | `assets/images/sprites/black-sawblade.png`, `assets/images/sprites/lava-block.png`, `assets/images/tiles/water-tile.png`, `assets/images/tiles/dark-stone-tile.png` |
| `JonathanOprella`, `JonathanOprellaAlt` | Sprites | `PathfindingBehavior` continuously targets `(DivaOprella.X(), DivaOprella.Y())` in `Battle`, `Battle Hard`, and `1v1` | `assets/images/sprites/jonathan-oprella.png`, `assets/images/sprites/jonathan-oprella-alt.png` |
| `FighterDiva` | Sprite | Spawned on `200×50` grid cells when `COOLDOWN = 0` in `Divas vs Angrys 1–4`; defeats enemies on collision | `assets/images/sprites/fighter-diva-idle.png`, `assets/images/sprites/fighter-diva-attack-1.png`, `assets/images/sprites/fighter-diva-attack-2.png` |
| `Present`, `christmas_tree` | Sprites (`Christmas`) | Seasonal decorations paired with `snow_tile` platforms and `assets/We Wish You a Merry Christmas.aac` | `assets/images/sprites/present.png`, `assets/images/sprites/christmas-tree.png` |
| `FpsText`, `DarknessSpotlightMask` | Global Objects | `FPS` extension readout in `Settings` / HUD and spotlight overlay for dark levels | `assets/images/sprites/darkness-global-spotlight-mask.png` |

### Save System (`SaveState` → Browser IndexedDB)

All save data uses GDevelop's `SaveState` extension with `clearSceneStack = no` on restore to prevent stale-scene crashes:

| Scene(s) | Storage Key | What It Stores |
| --- | --- | --- |
| `Start` | `"UserProfile"` | Custom player username shown on the start menu |
| `Editor Select` | `"EditorSelect"` | Custom names and descriptions for the 7 editor slots |
| `Editor 1`–`7` | `"EditorSlot1"`–`"EditorSlot7"` | Saved custom level layouts (with Save & Reset/Delete actions) |

### Key Extensions & Asset Breakdown

- **Notable Extensions**: `PlatformBehavior`, `SmoothCamera`, `TimedBackAndForthMovement`, `PathfindingBehavior`, `SaveState`, `FPS`, `PanelSpriteButton`, `PanelSpriteSlider`, `TwoChoicesDialogBoxes`, `ButtonStates`, `Gamepads`, `SpriteMultitouchJoystick`, `URLTools`, `Checkpoints`, `CollapsibleVolumeControl`, `ScoreCounter`, `Terrain3D`.
- **Assets**: `105` sprites, `19` tiles, `50` UI images, `25` export icons, `33` music tracks in `assets/audio/music/` (plus `assets/We Wish You a Merry Christmas.aac`), `11` sound effects, and `21` font files.

## Scenes (65 total)

Scenes are grouped into 9 folders in GDevelop's Project Manager:

| Folder | Count | Scenes |
| --- | --- | --- |
| Boot | 1 | Start Disclaimer |
| Menus | 8 | Start, Patches, Quit Confirm, Mode Select, Settings, Stats, Credits, Divas |
| Shop | 3 | Shop Menu, Shop, Diva Tool |
| Level select | 2 | Level Select, Level Select Down Page |
| Story levels | 23 | Tutorial, (Normal) Grass, Stone, (Morning) Grass, Christmas, Night, Night Stuck, Sea, Hell, Pizza, Snow, Seasons, Speed, Castle, Castle 2, Big, Island, Island Hell, Doppelganger, Planet, Darkness, Boss, Ultimate Boss |
| Mini games | 17 | Mini Games Select, Battle, Battle Hard, 1v1, Grass Tension, Speedy Cave, Sand Rubbing, Long Fever, Flipped, Steps and Depths, Getting Up, Getting Down, Getting Up Fast, Divas vs Angrys 1–4 |
| Tower sprint | 1 | Tower Sprint |
| Level editor | 8 | Editor Select, Editor 1–7 |
| Game over and win | 2 | Death, Win |

## Folder Structure

```text
arcade diva.json          The GDevelop project: scenes, events, objects, variables, extensions
README.md                 Project documentation
docs/
  screenshots/            Fresh game screenshots shown in this README
assets/
  We Wish You a Merry Christmas.aac   Music track for the seasonal Christmas event level
  images/
    sprites/              Images used by Sprite objects (characters, enemies, items, backgrounds)
    tiles/                Textures for Tiled Sprite objects (floors, walls, repeating backgrounds)
    ui/                   Buttons, sliders, bars and other Panel Sprite / interface images
    icons/                Game icons for desktop, Android and iOS exports
  audio/
    music/                Background music (played with "Play music")
    sfx/                  Sound effects (played with "Play sound")
  fonts/                  TrueType fonts and bitmap fonts (.fnt + atlas .png)
art-source/               Editable source art (e.g. GIMP .xcf files), not used by the game directly
```

## Version History

Summarized from the in-game **`Patches`** screen and recent releases:

- **v1.0.0** — Initial (private) release with minigames, editor, and disclaimer.
- **v1.0.2** — First public web release; added disclaimer button, external web links, and visual patches.
- **v1.0.3** — Added button linking to the Arcade Diva website.
- **v1.1.0** — Major update: reordered levels by difficulty, added character bios (`Divas`), updated menus/levels, and introduced `Tower Sprint`.
- **v1.1.1** — Streamlined the start menu.
- **v1.1.3** — Added saving to the level editor.
- **v1.1.5** — Rebalanced level difficulties, added persistent username display on `Start`, reorganized folders/assets/object names into PascalCase.
- **v1.2.5** — Added the seasonal `Christmas` event level (`present.png`, `christmas-tree.png`, holiday music, `snow_tile` platform fix), renamed starter levels to `(Normal) Grass`, `Stone`, and `(Morning) Grass`, and fixed the `Start` SaveState crash.
- **v1.2.6** — Fixed the `Editor Select` and `Editor 1`–`7` SaveState crash by moving to fresh storage keys (`EditorSelect`, `EditorSlot1`–`EditorSlot7`) with `clearSceneStack = no`.

## Credits

From the in-game **`Credits`** screen:

- **Game, UI & Assets**: kokigee (plus GDevelop presets)
- **Sound**: Pixel-Boy and other stock music
- **Special thanks**: Mom, Dad, Frederick, teachers, Matheo, and others

## Opening the Project

1. Install [GDevelop 5](https://gdevelop.io).
2. In GDevelop, choose **Open a project** and select `arcade diva.json` in this folder.
3. Press **Preview** to play. The game starts at the `Start Disclaimer` scene.

> Always open `arcade diva.json` from this folder so GDevelop resolves every asset via relative paths.

## Working with Git

- Save in GDevelop, then commit and push with GitHub Desktop.
- `*.autosave` files from GDevelop are ignored by Git (see `.gitignore`).
- Add new assets to the matching folder under `assets/` before importing them in GDevelop.
