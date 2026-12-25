# Usage

The interface is in Spanish. All amounts are in euros.

## Choose the month

The **Mes** field at the top sets the month shown in the summary and in the list. The expense form is independent: its date can be in any month.

## Add an expense

1. In **Importe (€)** type the amount, for example `12,50` or `12.50`. Do not use thousands separators.
2. Check the date, which starts as today.
3. Choose a category and, if you want, write a note of up to 200 characters.
4. Press **Añadir gasto**. The date and category stay selected for the next one.

## Edit or delete

Use **Editar** on a row, change the fields and press **Guardar cambios**, or **Cancelar**. **Borrar** asks for confirmation.

## Categories

The default categories are Alimentación, Transporte, Vivienda, Ocio, Salud and Otros. Add your own under **Categorías** (up to 40 characters). Only a custom category with no expenses can be deleted.

## Monthly summary

**Resumen del mes** shows the total and, for each category, a bar, its percentage and its amount, from largest to smallest.

## Backup

**Exportar CSV** downloads every expense as `gastoclaro-YYYY-MM-DD.csv`:

```text
id;fecha;importe;categoria;nota
8c1f;2027-01-15;12,50;Ocio;cine
```

**Importar CSV** reads a file in the same format. Expenses with a known `id` replace the stored ones, the rest are added, and rows with an empty `id` get a new one. If any row is invalid, nothing is imported.

A text that starts with `=`, `+`, `-` or `@` is written with a leading apostrophe, so spreadsheets do not run it as a formula. Importing removes it.

Custom categories without expenses are not part of the file.

## Where the data lives

Data is stored in this browser only and is never sent anywhere. Clearing the browser data deletes it, so export a copy regularly.
