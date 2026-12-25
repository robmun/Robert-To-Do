# Robert To do

Persoonlijke to-do-lijst. Een webapp op GitHub Pages die de lijst bewaart in Firebase, zodat telefoon en computer gelijk lopen. Werkt als app op het beginscherm, ook zonder internet. Eén gebruiker, geen meldingen. Gebaseerd op [To Do Jassie](https://github.com/robmun/todo) 26.10.8.

## Bestanden

| Bestand | Wat |
|---|---|
| `index.html` | De app |
| `sw.js` | Laat de app offline werken |
| `manifest.webmanifest` | Maakt er een echte app van op het beginscherm |
| `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `favicon.png` | Iconen |

**Nooit op GitHub** (deze repository is openbaar): de persoonlijke code, `firestore-regels.txt` (daar staat de code in) en back-ups.

## Installeren

1. **Firebase** (eigen project, los van To Do Jassie; het gratis Spark-abonnement is genoeg):
   1. [Console](https://console.firebase.google.com) → **Project toevoegen**. Google Analytics is niet nodig.
   2. **Firestore Database → Database maken**, locatie in Europa, **productiemodus**.
   3. **Firestore Database → Regels** → vervang alles door de inhoud van `firestore-regels.txt` → **Publiceren**.
   4. **Projectinstellingen → Algemeen → Jouw apps** → webapp (`</>`) toevoegen, zonder Hosting. Zet de `firebaseConfig` die je krijgt in `index.html` bij `FIREBASE_CONFIG`. Die gegevens zijn niet geheim.
2. **GitHub**: **Settings → Pages** → *Deploy from a branch*, branch **main**, map **/(root)** → **Save**.
3. **iPhone**: open `https://robmun.github.io/Robert-To-Do/#k=<code>` in Safari → Deel-icoon → **Zet op beginscherm**. Het icoon bewaart de volledige link, dus de code hoeft niet ingevuld te worden. Vraagt de app er toch om, plak hem dan één keer.
4. **Windows**: open dezelfde link in Edge of Chrome en kies **App installeren**. Vanaf 900 pixels breed met een muis krijgt de app een eigen weergave: details naast de lijst, afvinken met het rondje en de sneltoetsen `N`, `/`, `↑`, `↓` en `Esc`.

## Wat kan de app

- **Vandaag**: alles wat te laat is of vandaag moet, met de totale tijd.
- **Snel invoeren**: `elke maandag vuilnis buiten 5 min #huis` vult herhaling, datum, tijd en label in.
- **Uitstellen**: veeg naar rechts, of wijs op de pc een regel aan. Naar links vegen of het rondje = klaar.
- **Terugkerend**: bij afvinken komt de volgende keer als nieuwe actie in de lijst. Uitstellen verandert het vaste ritme niet.
- **Labels, zoeken en subtaken**: zoeken kijkt ook in notities, subtaken en Done.

Nieuwe velden per actie: `label`, `subs`, `herhaal` (bijv. `2 week`), `herhaalVan`, `herhaalDag` en `volgende`. De Firestore-regels staan maximaal 30 velden per actie toe.

## Goed om te weten

- Er is geen inlog: wie de code heeft, kan de lijst lezen en wijzigen.
- De app heeft een eigen Firebase-project en deelt geen gegevens met To Do Jassie.
- Beide apps staan op hetzelfde webadres (`robmun.github.io`). Daarom hebben de opslagnamen in de browser een eigen voorvoegsel (`robert.` en `todo-robert-`). Laat dat zo.

## Back-up

Tabblad **Done** → **Back-up downloaden** of **Back-up terugzetten**.

## Nieuwe versie

Het versienummer is **JJ.MM.N**: jaar, maand en de zoveelste versie in die maand.

- `index.html`: pas `APP_VERSION` aan en zet bovenaan `VERSIONS` een regel erbij.
- `sw.js`: zet `CACHE` op hetzelfde nummer.
