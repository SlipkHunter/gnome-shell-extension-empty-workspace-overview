import GLib from 'gi://GLib';
import Meta from 'gi://Meta';

import * as Main from 'resource:///org/gnome/shell/ui/main.js';
import {Extension} from 'resource:///org/gnome/shell/extensions/extension.js';

export default class EmptyWorkspaceOverviewExtension extends Extension {
    // did we activate the overview?
    _active = false;
    _signalIds = [];
    _timeoutIds = new Set();

    enable() {
        if (this.getSettings().get_boolean("show-overview-after-hibernation")) {
            this.showOverviewAfterHibernation();
        }

        this._signalIds[0] = global.workspace_manager.connect('workspace-switched', () => this.check_workspace_switched());
        this._signalIds[1] = global.window_manager.connect('destroy', () => this.showOverview());
        this._signalIds[2] = global.display.connect('window-created', () => this.hideOverview());
    }

    disable() {
        global.workspace_manager.disconnect(this._signalIds[0]);
        global.window_manager.disconnect(this._signalIds[1]);
        global.display.disconnect(this._signalIds[2]);
        this._signalIds = [];

        for (const id of this._timeoutIds)
            GLib.Source.remove(id);
        this._timeoutIds.clear();

        this._active = false;
    }

    _addTimeout(delay, callback) {
        const id = GLib.timeout_add(GLib.PRIORITY_DEFAULT, delay, () => {
            this._timeoutIds.delete(id);
            callback();
            return GLib.SOURCE_REMOVE;
        });
        this._timeoutIds.add(id);
    }

    hasWindowsActive() {
        // Ignore desktop windows, such as the one Desktop Icons NG
        // keeps over the desktop, or the workspace never looks empty.
        return global.workspace_manager.get_active_workspace().list_windows().some(window =>
            window.get_window_type() !== Meta.WindowType.DESKTOP &&
            window.get_gtk_application_id() !== 'com.rastersoft.ding');
    }

    showOverviewAfterHibernation() {
        if (!Main.layoutManager._startingUp) {
            this._addTimeout(100, () => this.showOverview());
        }
    }

    check_workspace_switched() {
        // when switching too fast it causes crash in animations
        this._addTimeout(50, () => {
            if (!this.hasWindowsActive()) {
                // workspace empty
                if (!Main.overview.visible) {
                    this._active = true;
                    Main.overview.show();
                }
            } else {
                // workspace not empty
                if (Main.overview.visible && this._active) {
                    this._active = false;
                    Main.overview.hide();
                }
            }
        });
    }

    /**
     * Hides overview if it is visible with an active window
     */
    hideOverview() {
        if (Main.overview.visible && this.hasWindowsActive()) {
            Main.overview.hide();
        }
    }

    /**
     * Shows overview if it is not visible and does not have an active window
     */
    showOverview() {
        if (!Main.overview.visible && !this.hasWindowsActive()) {
            this._active = true;
            Main.overview.show();
        }
    }
}