# Troubleshooting

| Message | Cause | What to do |
|---|---|---|
| Escribe un importe mayor que cero, como 12,50. | The amount is zero, has thousands separators or more than two decimals | Type it like `1250,50` |
| No se han podido guardar los datos en este navegador. | Storage is full or blocked | Allow site storage, free space, and export a CSV copy |
| Los datos guardados están dañados. | The stored data cannot be read | The original is kept in `localStorage` under `gastoclaro-damaged`; copy it from the browser developer tools before adding anything, or import a CSV backup |
| La primera línea debe ser "id;fecha;importe;categoria;nota". | The file is not a GastoClaro CSV, or a spreadsheet saved it with another separator | Save it with `;` as separator and keep the header |
| La fila N no es válida. | Wrong date, amount, category or repeated id in that row | Fix the row and import again |
