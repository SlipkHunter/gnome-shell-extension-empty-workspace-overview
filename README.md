# Empty Workspace Overview
Shows the Activities overview when the active workspace has no windows.

This is a fork of [Overview When Empty](https://github.com/rliang/gnome-shell-extension-overview-when-empty) by [rliang](https://github.com/rliang), updated for current GNOME Shell versions.

Supports GNOME Shell 45–48.

## Installation
Download the zip from the [latest release](https://github.com/SlipkHunter/gnome-shell-extension-empty-workspace-overview/releases/latest), then install and enable it:

```sh
gnome-extensions install --force empty-workspace-overview@slipkhunter.github.io.zip
gnome-extensions enable empty-workspace-overview@slipkhunter.github.io
```

If the extension does not show up right away, log out and back in.

## From source
```sh
git clone https://github.com/SlipkHunter/gnome-shell-extension-empty-workspace-overview
cd gnome-shell-extension-empty-workspace-overview
make
```

`make` builds the zip, installs it and removes the zip. To only build the release zip, run `make build`.

The GSettings schema is compiled automatically when the extension is installed, so `schemas/gschemas.compiled` is not kept in the repository.

## License
GPL2
