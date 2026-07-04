# De Mooiste Reis — installeren op Heidi's Android-telefoon

De app staat in de map `HeidiApp` (index.html, style.css, data.js, app.js, manifest.json, sw.js, icons/). Het is een PWA, zelfde aanpak als de apps van Claire en Quirine: één keer via WiFi openen, daarna volledig offline.

## Stap 1: zet de bestanden online

Zelfde recept als bij de Nessie- en Paco-app:

1. Maak op github.com een nieuwe public repository, bijv. `mooiste-reis`.
2. Upload alle bestanden uit de map `HeidiApp` (inclusief de submap `icons`).
3. Settings → Pages → branch `main`, map `/ (root)` → Save.
4. Na 1-2 minuten staat de app op `https://jouwgebruikersnaam.github.io/mooiste-reis/`

## Stap 2: installeren op haar telefoon

1. Open **Chrome** en ga naar de URL.
2. Menu (drie puntjes) → **App installeren** / **Toevoegen aan startscherm**.
3. Open de app één keer helemaal (alle 5 tabbladen) zodat alles offline wordt opgeslagen.

## De stem van Jeroen Stekelenburg

De voorleesknop (🔊 op het Vandaag-scherm en in het verslag) werkt op twee manieren:

1. **Standaard**: de Nederlandse stem van de telefoon leest het dagverslag voor (Google tekst-naar-spraak, werkt offline als de Nederlandse stem is geïnstalleerd: Instellingen → Talen en invoer → Tekst-naar-spraak). Een echte gekloonde Stekelenburg-stem kan en wil ik niet maken — maar er is iets veel leukers:
2. **Eigen opnames**: de app kijkt eerst of er een bestand `audio/dag1.mp3` t/m `audio/dag20.mp3` bestaat, en speelt dán die af in plaats van de computerstem. Alle verslagen staan uitgeschreven in `data.js`. Met andere woorden: als een zekere Jeroen uit eigen huis de verslagen zelf inspreekt (rustig tempo, licht gedragen sporttoon), heeft Heidi elke dag "de stem van Jeroen S." Opnemen kan gewoon met de spraakrecorder-app; opslaan als `dag5.mp3` enz. in een map `audio` in de repository. Je hoeft ze niet allemaal vooraf te doen — elke dag eentje uploaden werkt ook, bij WiFi.

## Hoe de app werkt (kort)

- **Vandaag**: het dagverslag van "Jeroen Stekelenburg" (sportverslaggever van de romantiek), de film of het boek van de dag met echte opnamelocaties, een geschiedenisfeitje, en de quizknop. Ergens op dit scherm fladdert elke dag een **lila vlinder**: aantikken onthult een verstopt weetje over blauw of lila (20 in totaal).
- **Quiz**: 3 vragen per dag over film, boek en plek. Op 8 dagen een goudomrande **Zussen-ster**: een echt moeilijke vraag over De Zeven Zussen (dag 2, 4, 6, 11, 13, 16, 17 en 19 — de Maanzus-vraag valt uiteraard in de Hooglanden). Dag 20 is de grote slotquiz met 5 vragen. Antwoorden zijn definitief (één kans!), met uitleg na elk antwoord.
- **Pilates**: elke dag één oefening van "coach Harrie Lavreysen". Op de treindagen (1, 4, 6, 9, 13, 15, 18) en in het vliegtuig (dag 20) zijn het onzichtbare zit-oefeningen die niemand in de coupé opmerkt; op de overige dagen matoefeningen van ± 5 minuten.
- **Album**: de verzamelde vlinderweetjes, de behaalde zussen-sterren en de puntenstand.
- **Ik ben hier**: dagoverzicht; hiermee kan ze terugbladeren naar eerdere dagen. Toekomstige dagen zijn vergrendeld — de app springt bij openen zelf naar de juiste reisdag (5-24 juli 2026).

## Voortgang resetten

Alles staat lokaal op de telefoon. Opnieuw beginnen: Chrome → Instellingen → Site-instellingen → (app-URL) → Opslag wissen, of de app verwijderen en opnieuw installeren.

## Wat is getest

Functioneel doorgetest met een DOM-simulatie (`node test_app.js`): alle 20 dagen renderen, quiz met goed/fout-afhandeling en scoretelling, alle 8 zussen-sterren, vlinderweetjes en album, pilates-afvinken inclusief treindagen, dagnavigatie en opslag. Alle 22 controles slaagden. Een visuele check op haar telefoon is de beste laatste stap — en check even of de voorleesknop een Nederlandse stem pakt.
