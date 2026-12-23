# Arcade Diva – DIVA'S VS ANGRY'S

A 2D arcade game made with [GDevelop 5](https://gdevelop.io) (project created with 5.6.279, last saved with 5.6.289).

## Opening the project

1. Install GDevelop 5.
2. In GDevelop, choose **Open a project** and select `arcade diva.json` in this folder.
3. Press **Preview** to play. The game starts at the `Start Disclaimer` scene.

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
| Boot | Start Disclaimer |
| Menus | Start, Patches, Quit Confirm, Mode Select, Settings, Stats, Credits, Divas |
| Shop | Shop Menu, Shop, Diva Tool |
| Level select | Level Select, Level Select Down Page |
| Story levels | Tutorial, Level 1, Level 2, Level 3, Night, Night Stuck, Sea, Hell, Pizza, Snow, Seasons, Speed, Castle, Castle 2, Big, Island, Island Hell, Doppelganger, Planet, Darkness, Boss, Ultimate Boss |
| Mini games | Mini Games Select, Battle, Battle Hard, 1v1, Grass Tension, Speedy Cave, Sand Rubbing, Long Fever, Flipped, Steps and Depths, Getting Up, Getting Down, Getting Up Fast, Divas vs Angrys 1–4 |
| Tower sprint | Tower Sprint |
| Level editor | Editor Select, Editor 1–7 |
| Game over and win | Death, Win |

## Working with Git

- Save in GDevelop, then commit and push with GitHub Desktop.
- `*.autosave` files from GDevelop are ignored by Git (see `.gitignore`).
- Add new assets to the matching folder under `assets/` before importing them in GDevelop.
