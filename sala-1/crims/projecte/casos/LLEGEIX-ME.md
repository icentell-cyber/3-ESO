# Expedients

- `expedient.js` i `expedient.css`: funcionament i estètica comuns. No cal tocar-los per omplir un cas.
- `exp-01/dades.js`: tots els continguts de l'expedient 01.

## Omplir els apartats pendents (dades.js)

- `text`: un text entre cometes, o una llista de paràgrafs: `['Primer paràgraf.', 'Segon paràgraf.']`.
- `interrogatori`: `[{ pregunta: '…', resposta: '…' }, …]`.
- `recerca` i `elements`: `['…', '…']`.
- Imatges i retrats: `img('nom-del-fitxer.jpg', 'proporció', 'descripció', 'peu de foto')`. Deseu la imatge a `exp-01/imatges/` amb el mateix nom i afegiu el nom a la llista `IMATGES_LLESTES`, a dalt de `dades.js`. Mentre no hi és, la web mostra un espai reservat amb el nom i les proporcions.

Mentre un apartat és `null` o buit, la web hi mostra «Pendent d'incorporar».

El repositori és públic: no hi escriviu la solució, ni en comentaris.

## Crear un altre expedient

1. Copieu la carpeta `exp-01` amb el número nou i canvieu-ne `dades.js` i les imatges.
2. A `../casos.js`, poseu `disponible: true` en aquell cas.
