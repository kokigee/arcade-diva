# Arcade Diva – DIVA'S VS ANGRY'S

A 2D arcade game made with [GDevelop 5](https://gdevelop.io) (project created with 5.6.279, last saved with 5.6.289).

## Opening the project

1. Install GDevelop 5.
2. In GDevelop, choose **Open a project** and select `arcade diva.json` in this folder.
3. Press **Preview** to play. The game starts at the `startdisclamer` scene.

> Always open the `.json` file from this folder. GDevelop finds every image, sound and font through the paths stored in it, relative to this folder.

## Folder structure

```
arcade diva.json          The GDevelop project: scenes, events, objects, variables, extensions
assets/
  images/
    sprites/              Images used by Sprite objects (characters, enemies, items, backgrounds)
    tiles/                Textures for Tiled Sprite objects (floors, walls, repeating backgrounds)
    ui/                   Buttons, sliders, bars and other Panel Sprite / interface images
    icons/                Game icons for desktop, Android and iOS exports
    misc/                 Images registered in the project but not attached to an object
  audio/
    music/                Background music (played with "Play music")
    sfx/                  Sound effects (played with "Play sound")
  fonts/                  TrueType fonts and bitmap fonts (.fnt + atlas .png)
art-source/               Editable source art (e.g. GIMP .xcf files), not used by the game directly
unused-assets/            Files that are not referenced by the project (kept in case they are needed)
```

## Scenes

Scenes are grouped into folders in GDevelop's Project Manager:

| Folder | Scenes |
| --- | --- |
| Boot | startdisclamer, Patches |
| Main menu | start, start  ore, startquit?, selection mode, settings, stats, avatar, credits, diva's |
| Shop | shopMENU, shop, shop es, diva tool |
| Level select | level select (+ es / bwa1 / dp2 / p2 variants), revers select |
| Story levels | Tutorial, Untitled scene, scene2, level3, night, night stuck, sea, HELL, PIZZA, SNOW, SEASONS, SPEED, CASTLE, CASTLE2, BIG, ISLAND, ISLAND HELL, DOBELGANGER, PLANET, DARNESS, BOSS, Ultimate Boss |
| Battle mode | startselectbattle, battle, battle HARD, 1V1, long, flipped, steps and deps, getting up, getting down, getting up fast, diva's vs angrys 1–4 |
| Reverse mode | revers 1–3 |
| Endless mode | Endless, infinite |
| Level editor | select editor, editor 1–7 |
| Game over and win | death, Win |
| Not linked from any scene | BIG2, hard1, death2, settings2, S |

Scenes in **Not linked from any scene** are not opened by any "Change scene" action. Check them before deleting.

## Working with Git

- Save in GDevelop, then commit and push with GitHub Desktop.
- `*.autosave` files from GDevelop are ignored by Git (see `.gitignore`).
- Add new assets to the matching folder under `assets/` before importing them in GDevelop.
