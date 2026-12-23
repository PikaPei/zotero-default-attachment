# Zotero Default Attachment

A Zotero plugin that lets you choose which file opens when you double-click an item with multiple attachments.

Compatible with Zotero 8 and later (tested on 8, 10 and 11). For Zotero 7, use [v1.1.0](https://github.com/PikaPei/zotero-default-attachment/releases/tag/v1.1.0).

## How It Works

1. Expand an item that has multiple file attachments
2. Right-click the file you want as the default
3. Click **Set Default**

![context menu](docs/screenshot.png)

To undo, right-click the same file and click **Unset Default**.

By default the choice is stored as an automatic tag `default-attach` on the chosen file, so it syncs with the library. Double-click then opens that file instead of Zotero's usual pick (oldest PDF, then URL match). Linked URLs cannot be set as default.

In **Settings → Default Attachment** you can change the tag name, or turn tags off to keep the tag list clean. With tags off, the choice is stored only on this computer.

## Notes

- **Defaults set with v1.0.0** keep working, but they are stored only on this computer. Set them again to store them as a tag and sync them.
- **Renaming the tag or turning tags off** stops existing tag-based defaults from applying. The old tags stay in the library; switch back to bring them back.
- Because the tag is automatic, **Delete Automatic Tags in This Library…** in the tag selector also removes every default.

## Alternatives

- [mjthoraval/Weavero](https://github.com/mjthoraval/Weavero) (see also [The default-attachment problem](https://mjthoraval.github.io/Weavero/default-attachment), a write-up by the same author)
