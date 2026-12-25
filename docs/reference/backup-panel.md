# backup-panel

CSV export and import.

Source: [`src/ui/backup-panel.ts`](../../src/ui/backup-panel.ts)

## mountBackupPanel

```ts
export function mountBackupPanel(root: HTMLElement, change: Change, read: () => Data)
```

Mounts the backup panel.

- Parameter `root`: Parent element.
- Parameter `change`: Saves imported expenses.
- Parameter `read`: Returns the data to export.

## Example

```ts
mountBackupPanel(root, change, load);
```
