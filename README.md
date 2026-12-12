# atletiekpunten
Bereken punten voor Pupillen & U14/U16 onderdelen. Support voor andere ontbreekt nog. 
https://olavmulder.github.io/atletiekpunten/

## Oefeningen

Pagina: `exercises.html` (zoeken, filteren op categorie, materiaal en onderdeel, detail per oefening).

### Oefeningen bijwerken
`exercise_database.xlsx` is de bron voor de oefeningenpagina. `exercisesData.js` wordt hieruit gegenereerd en moet niet rechtstreeks worden aangepast.

1. Installeer de Python-dependency: `python3 -m pip install -r requirements.txt`.
2. Bewerk de tabbladen `materials`, `categorie` en `onderdeel` voor ID/label-keuzelijsten.
3. Bewerk de oefeningstabbladen. Op dit moment bevat `Loopscholing` de oefeningen; elke rij is één oefening.
4. Genereer de webdata met `python3 generate_exercises.py`.
5. Controleer de wijzigingen en commit zowel de Excel-bron als `exercisesData.js`. GitHub Pages werkt na push vanzelf bij.

De oefeningstabbladen gebruiken de kolommen `Naam`, `Omschrijving`, `Materiaal`, `Doel / KPI`, `Link/URL`, `Catergorie`, `Onderdeel` en `Variatie`. Materiaal, categorie en onderdeel zijn ID's uit de overeenkomstige keuzelijsttabbladen. Meerdere ID's kunnen met puntkomma's worden gescheiden. De website toont de leesbare labels en biedt filters voor materiaal, categorie en onderdeel.

Een ander Excel-bestand gebruiken kan met `python3 generate_exercises.py pad/naar/bestand.xlsx --output exercisesData.js`. De exporter-tests draaien met `python3 -m unittest discover -s tests`.
