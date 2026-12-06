# atletiekpunten
Bereken punten voor Pupillen & U14/U16 onderdelen. Support voor andere ontbreekt nog. 
https://olavmulder.github.io/atletiekpunten/

## Oefeningen

Pagina: `exercises.html` (zoeken, filteren op type en onderdeel, detail per oefening).

### Oefening toevoegen
1. Open `exercisesData.js` en kopieer een bestaand blok in de lijst `EXERCISES`.
2. Geef het een unieke `id` en vul `naam`, `categorie`, `onderdelen`, `doel`, `materiaal`, `variaties`, `coaching` en `resources` in.
3. Foto's/schema's: zet het bestand in `img/oefeningen/` en verwijs ernaar met `{ type: "image", url: "img/oefeningen/naam.jpg", titel: "..." }`. Links en video's: `type: "link"` of `"video"` met een volledige URL.
4. Commit en push; GitHub Pages werkt de site vanzelf bij.

Nieuwe categorie of onderdeel nodig? Voeg het toe aan `CATEGORIES` of `EVENT_GROUPS` bovenin `exercisesData.js`. Een directe link naar één oefening kan met `exercises.html#<id>`.
