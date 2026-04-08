# ManiaSimpleOverlay

A clean, customizable osu!mania overlay for use with [tosu](https://github.com/tosuapp/tosu).

**OBS Size:** FHD -> 520x240

## Original Author

This overlay was originally created by **2ky** (sky / [@s2skky](https://twitter.com/s2skky)), a well-known osu!mania player.

- Original repository: [2222zz/osu-custom-overlay](https://github.com/2222zz/osu-custom-overlay)

## Refactored by

**Xc165543337** ([@xc165543337](https://github.com/xc165543337))

### What was changed from the original

- Migrated from WebSocket API v1 to **v2** for future compatibility
- Replaced `ReconnectingWebSocket` with the official **tosu WebSocketManager**
- Applied WebSocket filters to receive only the data fields used by the overlay
- Bundled **Font Awesome 6.5.0** locally (no CDN)
- Added proper `@font-face` declarations for both TOMMY and GothicB fonts
- Replaced `innerHTML` usage with `textContent` and the Odometer JS API
- Cleaned up CSS (removed IE hacks, merged duplicate selectors, quoted font names)
- Removed unused dependencies (`countUp.js`, `reconnecting-websocket.min.js`, `axios`)
- Rewrote `setting.exe` as a cross-platform **Python script** (`setting/setting.py`)
- Fixed typo: `difficult` -> `difficulty` in subtitle option
- Added `LICENSE` (MIT) and `metadata.txt` for tosu compliance

## Features

- Displays hit counts (320/300/200/100/50/miss) with **rolling number animation**
- Configurable left box: Star Rate / Accuracy / Max Combo
- Configurable right box: Unstable Rate / PP
- Background color options: black / white / gray
- Subtitle options: mapper name / difficulty name
- Simple mode (compact layout)
- Customizable box colors (RGB)
- Works both **in-game** and as an **OBS browser source**

## Settings

Run the settings tool to configure the overlay:

```bash
# Using Python directly
python setting/setting.py

# Or compile to exe first
pip install pyinstaller
pyinstaller --onefile setting/setting.py
```

The settings tool lets you configure:

1. Left box content (Star Rate / Accuracy / Max Combo)
2. Right box content (Unstable Rate / PP)
3. Background color
4. Subtitle content (mapper / difficulty)
5. Simple mode (on / off)
6. Left box color (RGB)
7. Right box color (RGB)

Settings are saved to `setting/setting.json`.

## Installation

1. Place this folder in your tosu `static/` directory
2. Open tosu and navigate to the overlay in the dashboard
3. Add the overlay URL as a **Browser Source** in OBS (520x240)

## License

[MIT License](LICENSE) - Copyright (c) 2ky (sky/@s2skky), Xc165543337
