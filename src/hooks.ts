import {
  patchGetBestAttachment,
  unpatchGetBestAttachment,
} from "./modules/default-attachment";
import { addMenuStrings, registerContextMenu } from "./modules/menu";

async function onStartup() {
  await Promise.all([
    Zotero.initializationPromise,
    Zotero.unlockPromise,
    Zotero.uiReadyPromise,
  ]);

  patchGetBestAttachment();

  Zotero.PreferencePanes.register({
    pluginID: addon.data.config.addonID,
    src: rootURI + "content/preferences.xhtml",
    label: "Default Attachment",
    image: rootURI + "content/icons/set_default_48.png",
  });

  registerContextMenu();
  Zotero.getMainWindows().forEach(onMainWindowLoad);

  addon.data.initialized = true;
}

function onMainWindowLoad(win: _ZoteroTypes.MainWindow): void {
  addMenuStrings(win);
}

function onShutdown(): void {
  unpatchGetBestAttachment();
  addon.data.alive = false;
  // @ts-expect-error - Plugin instance is not typed
  delete Zotero[addon.data.config.addonInstance];
}

export default {
  onStartup,
  onShutdown,
  onMainWindowLoad,
};
