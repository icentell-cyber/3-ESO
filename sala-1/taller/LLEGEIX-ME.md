# Taller de repàs · com funciona

## On és cada cosa

| Vull… | Fitxer |
|---|---|
| Afegir jocs | `continguts/01-ludoteca.js` |
| Afegir esquemes, mapes, eixos, làmines | `continguts/02-atles.js` |
| Afegir conceptes i targetes | `continguts/03-diccionari.js` |
| Afegir qüestionaris o activitats | `continguts/04-prova.js` |
| Afegir dubtes i errors habituals | `continguts/05-sos.js` |
| Afegir guies d'estudi | `continguts/06-preparat.js` |
| Afegir museus, vídeos, lectures, reptes | `continguts/07-mes-enlla.js` |
| Canviar els temes o el quadre de la portada | `sala.js` |

El disseny i el funcionament són a `recursos/taller/` i no s'han de tocar per afegir materials.

## Afegir un recurs

1. Obre el fitxer de l'apartat. A dalt hi ha un model comentat.
2. Copia el model, enganxa'l entre els claudàtors `[ ]` i canvia'n els textos.
3. Si ja n'hi ha un altre, separa'ls amb una coma.
4. Obre el taller amb `?mostra` al final de l'adreça (`…/sala-1/taller/?mostra`). A dalt t'avisa si hi falta alguna dada, si un tema no existeix o si un id està repetit.

L'estat buit desapareix sol quan hi ha el primer recurs. Els comptadors de la portada i dels temes també s'actualitzen sols. Un filtre surt quan hi ha almenys dues opcions per triar.

Dins dels textos, fes servir l'apòstrof tipogràfic (’). Amb el recte cal escriure `\'`.
Si un fitxer té un error d'escriptura, només deixa de sortir el que hi ha en aquell fitxer.

Les activitats de la Ludoteca i de Posa't a prova són obligatòries i compten per a nota. Es decideix a `sala.js`, a `apartats`. Si un recurs és una excepció, posa `obligatori: false` (o `true`) a la seva fitxa.

## Vista de prova

`?mostra` també omple els apartats amb exemples inventats perquè puguis veure com queden. Són a `continguts/mostra.js`. L'alumnat no hi arriba des de cap enllaç. Si no la vols, esborra el fitxer.

## Fer el taller d'una altra sala

1. Copia la carpeta `sala-1/taller` dins de la nova sala.
2. A `sala.js`, canvia l'`id`, el `nom` i els temes, i esborra el bloc `escena`. L'habitació és una imatge feta a mida per als set temes de la Sala 1. Sense `escena`, la portada surt amb un moble de prestatges que s'adapta sol a qualsevol nombre de temes.
3. Buida els fitxers de `continguts`.
4. Canvia el `<title>` d'`index.html`.
5. Afegeix a la portada de la sala un enllaç a `taller/`.

## Avenços de l'alumnat

Els conceptes dominats, les llistes marcades i les preguntes fallades es guarden només al navegador de cada alumne. No s'envia res enlloc. A baix de la pàgina hi ha un botó per esborrar-ho.

## L'habitació de la portada

És una escena 3D pròpia (`imatges/sala.webp`). Els textos i els enllaços van a sobre i surten de `sala.js`: si canvies el nom d'un tema, canvia també al llibre. `llom` és la versió curta que es llegeix al llom; el nom complet surt en passar-hi el ratolí. Al mòbil es veuen els quadres, l'escriptori i les lleixes un sota l'altre.

Si canvies `taller.js`, `taller.css` o `sala.js`, apuja el número `?v=` a `index.html` perquè l'alumnat vegi els canvis de seguida.

## Imatges

- Escultures de l'habitació, a partir de models 3D escanejats: «Lucy», Stanford University Computer Graphics Laboratory; «Bimba», AIM@SHAPE; «Igea» i «Horse», Cyberware. Costes dels mapes: Natural Earth. La pàgina del llibre obert és de la Bíblia de Gutenberg. La resta s'ha modelat per al taller.

- Els quadres dels temes són a `imatges/` i surten de les presentacions de la sala. L'autor i el museu de cada obra són a `sala.js`. Per canviar-ne un, posa la imatge nova a la carpeta i canvia `imatge`, `obra` i `peu`.
- *Sant Jeroni al seu estudi*, Antonello da Messina, cap a 1475, National Gallery, Londres. Domini públic. És la mateixa imatge de la presentació de l'humanisme.
- Els set objectes i la textura de noguera s'han dibuixat expressament per al taller.
