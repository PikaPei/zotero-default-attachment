/**
 * Registers the item context menu entries "Set Default" / "Unset Default"
 * through Zotero.MenuManager (Zotero 8+), which adds them to every main window
 * and removes them when the plugin shuts down.
 */

import {
  setDefaultAttachment,
  isDefaultAttachment,
  clearDefaultAttachment,
} from "./default-attachment";
import { config } from "../../package.json";

const FTL_FILE = `${config.addonRef}-main.ftl`;

export function registerContextMenu() {
  Zotero.MenuManager.registerMenu({
    menuID: `${config.addonRef}-item-menu`,
    pluginID: config.addonID,
    target: "main/library/item",
    menus: [
      {
        menuType: "menuitem",
        l10nID: `${config.addonRef}-menu-set-default`,
        onShowing: (_event, { items, setVisible }) => {
          const attachment = getEligibleAttachment(items);
          setVisible(!!attachment && !isDefaultAttachment(attachment));
        },
        onCommand: (_event, { items }) =>
          updateDefault(items, setDefaultAttachment, "Default updated"),
      },
      {
        menuType: "menuitem",
        l10nID: `${config.addonRef}-menu-unset-default`,
        onShowing: (_event, { items, setVisible }) => {
          const attachment = getEligibleAttachment(items);
          setVisible(!!attachment && isDefaultAttachment(attachment));
        },
        onCommand: (_event, { items }) =>
          updateDefault(
            items,
            (attachment) =>
              clearDefaultAttachment(attachment.parentItemID as number),
            "Default cleared",
          ),
      },
    ],
  });
}

/**
 * Menu labels are localized per window, so each one needs the FTL file.
 * The link is deliberately left in place on shutdown: removing it makes
 * Zotero 8 fail to build its own item context menu.
 */
export function addMenuStrings(win: _ZoteroTypes.MainWindow) {
  win.MozXULElement.insertFTLIfNeeded(FTL_FILE);
}

/** The single selected file attachment, if its parent has several files. */
function getEligibleAttachment(items: Zotero.Item[] = []): Zotero.Item | null {
  const item = items[0];
  if (items.length !== 1 || !item.isFileAttachment() || !item.parentItemID) {
    return null;
  }
  const siblings = Zotero.Items.get(item.parentItemID).getAttachments();
  const files = siblings.filter((id) => Zotero.Items.get(id).isFileAttachment());
  return files.length > 1 ? item : null;
}

async function updateDefault(
  items: Zotero.Item[] | undefined,
  update: (attachment: Zotero.Item) => Promise<void>,
  successMessage: string,
) {
  const attachment = getEligibleAttachment(items);
  if (!attachment) return;

  try {
    await update(attachment);
    showMessage(successMessage);
  } catch (e) {
    // e.g. removing a synced tag in a read-only group library
    Zotero.logError(e as Error);
    showMessage("Could not update default: " + e);
  }
}

function showMessage(msg: string) {
  const win = new Zotero.ProgressWindow({ closeOnClick: true });
  win.changeHeadline(config.addonName);
  win.addDescription(msg);
  win.show();
  win.startCloseTimer(3000);
}
