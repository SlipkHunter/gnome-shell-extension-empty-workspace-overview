# Empty Workspace Overview
Shows the Activities overview when the active workspace has no windows.

This is a fork of [Overview When Empty](https://github.com/rliang/gnome-shell-extension-overview-when-empty) by [rliang](https://github.com/rliang), updated for current GNOME Shell versions.

Supports GNOME Shell 45–48.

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
