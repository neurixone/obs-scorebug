<p align="center"><img src="docs/hero.png" alt="NeurixOne Scorebug on stream with its OBS control dock" width="100%"></p>

<h1 align="center">Free OBS Scorebug</h1>

<p align="center">A broadcast-style score bug for OBS Studio, controlled from a dock inside OBS.<br>Free, open source and nothing to install.</p>

<p align="center">
  <a href="https://neurixone.github.io/obs-scorebug/"><b>Set it up in 2 minutes</b></a> ·
  <a href="LICENSE">MIT License</a> ·
  <a href="https://neurixone.com">Made by NeurixOne</a>
</p>

---

## Features

- **10 sports built in:** basketball, football, soccer, hockey, baseball, volleyball, lacrosse, rugby, esports and a custom setup, each with the right periods and scoring buttons
- **Game clock** that counts down or up and keeps running smoothly on stream, even if you close the dock
- **Team names and colors** you can change live
- **Keyboard shortcuts** for fast scoring
- **Several games at once:** add `?id=court2` to both addresses for a second, independent score bug
- **Built on the EBU OGraf standard:** the graphic in [`graphic/`](graphic) also runs in any OGraf renderer

## Set it up in OBS

1. Add a **Browser** source to your scene with this address, at 1920 by 1080:
   `https://neurixone.github.io/obs-scorebug/overlay.html`
2. Open **Docks**, then **Custom Browser Docks**, and add a dock named Scorebug with this address:
   `https://neurixone.github.io/obs-scorebug/control.html`
3. Press **Show on air** in the dock.

The dock and the browser source talk to each other inside OBS, so there is no account, server or plugin to install.

## Keyboard shortcuts

Click the dock first so it has focus.

| Key | Action |
|---|---|
| Space | Start or stop the clock |
| Q / P | +1 to home / away |
| A / L | -1 to home / away |
| H | Show or hide the score bug |

## Run it yourself

The project is plain HTML and JavaScript. Serve the folder with any static web server and use your own addresses in OBS:

```bash
npx serve .
```

## How it works

- [`control.html`](control.html) is the dock. It saves the game state and broadcasts it.
- [`overlay.html`](overlay.html) is the browser source. It listens for the state and drives the score bug.
- [`state.mjs`](state.mjs) holds the sport presets and the shared state logic.
- [`graphic/`](graphic) is the NeurixOne Score Bug from [neurixone/ograf-templates](https://github.com/neurixone/ograf-templates).

## Want more?

[Neurix Live](https://neurixone.com) runs lower thirds, tickers, polls, scoreboards and more from your browser, with team accounts and premium graphics packs.

## License

[MIT](LICENSE), Copyright (c) 2026 Neurixmedia LLC. Saira font: SIL Open Font License 1.1.
