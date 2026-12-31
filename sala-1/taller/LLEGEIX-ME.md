# Taller de repàs de la Sala 1

## On és cada cosa

| Vull… | On |
|---|---|
| Afegir o corregir preguntes dels jocs | `ludoteca/humanisme.js`, `renaixement.js`, `reforma.js` i `contrareforma.js` |
| Afegir un material (làmina, prova…) | `quadern-sala.js`, a la llista `recursos` |
| Afegir o corregir una paraula | `diccionari/paraules.js` (de la sala) o `recursos/quadern/diccionari-general.js` |
| Afegir o corregir un dubte del SOS | `sos/preguntes.js`, `sos/errors.js` o `recursos/quadern/sos-general.js` |
| Canviar un mapa, un esquema o una taula de l'Atles | `atles/recursos-…js` i `atles/mapes.js` |
| Canviar una història de «Més enllà de l'aula» | `mes-enlla/curiositats.js`, `escandols.js`, `un-dia.js`, `vida.js`, `misteris.js`, `quadres.js` o `avui.js` |
| Canviar una pel·lícula, un llibre o un viatge | `mes-enlla/cine.js`, `llibres.js` o `maletes.js` |
| Canviar els temes o les presentacions | `quadern-sala.js`, a la llista `temes` |
| Penjar un dibuix d'un tema | `imatges/temes/…`, amb el nom exacte |
| Penjar un dibuix dels apartats o la papereria | `recursos/quadern/imatges/…`, amb el nom exacte |

La llista de tots els dibuixos, amb mides i descripcions, és a `recursos/quadern/IMATGES.md`. Quan un dibuix és a la seva carpeta surt sol: no cal tocar cap codi. Mentre no hi és, la pàgina no ensenya cap forat.

El disseny i el funcionament són a `recursos/quadern/` i no s'han de tocar per afegir materials.

La carpeta `continguts/` i `sala.js` són del taller anterior. La web de la Sala 1 ja no els fa servir.

## Més enllà de l'aula

Cada entrada és una línia. `id` és l'adreça (`#mes-enlla/pazzi-missa`), `h` el títol, `q` la pregunta, `p` els paràgrafs, `cur` la curiositat, `v` la pàgina de la presentació i `t` el tema (H, R o T, tots dos). A les obres, `punts` són els números: posició en percentatge, títol i text. Les imatges són a `mes-enlla/img/`, amb el crèdit a cada entrada. Un apartat sense entrades no surt.

Per fer-ho servir en una altra sala: copia-hi la carpeta `mes-enlla/` amb els textos nous i afegeix `'mes-enlla'` a `dades`, a `quadern-sala.js`.
