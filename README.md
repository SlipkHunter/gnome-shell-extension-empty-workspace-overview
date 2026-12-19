# Empty Workspace Overview

A GNOME Shell extension that shows the Activities overview when the active workspace has no windows, so an empty workspace presents your applications and workspaces instead of a blank desktop.

This is a fork of [Overview When Empty](https://github.com/rliang/gnome-shell-extension-overview-when-empty) by [rliang](https://github.com/rliang), updated for current GNOME Shell versions and renamed to distinguish it from the original.

## Features

- Switching to an empty workspace opens the overview.
- Closing the last window on a workspace opens the overview.
- Opening a window closes the overview.
- Optionally, the overview is shown after resuming from hibernation.

## Requirements

- GNOME Shell 45–50

## Installation

Download the zip from the [latest release](https://github.com/SlipkHunter/gnome-shell-extension-empty-workspace-overview/releases/latest) and install it:

```sh
gnome-extensions install --force empty-workspace-overview@slipkhunter.github.io.zip
```

Then log out and back in, so GNOME Shell picks up the new extension. After logging back in, enable it:

```sh
gnome-extensions enable empty-workspace-overview@slipkhunter.github.io
```

The enable command only works after logging back in; before that, GNOME Shell does not know the extension yet.

## Preferences

The extension has a single preference, **Show overview after hibernation**, enabled by default. When it is on, resuming from hibernation opens the overview; turn it off in the extension preferences if you prefer to return to the desktop as you left it.

## From source

```sh
git clone https://github.com/SlipkHunter/gnome-shell-extension-empty-workspace-overview
cd gnome-shell-extension-empty-workspace-overview
make
```

`make` builds the zip, installs it and removes the zip. To only build the release zip, run `make build`. After installing, log out and back in, then enable the extension as shown above.

The GSettings schema is compiled automatically when the extension is installed, so `schemas/gschemas.compiled` is not kept in the repository.

## License

[GPL-2.0](LICENSE)
