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
3. **iPhone**: open `https://robmun.github.io/robert-to-do/#k=<code>` in Safari → Deel-icoon → **Zet op beginscherm**. Het icoon bewaart de volledige link, dus de code hoeft niet ingevuld te worden. Vraagt de app er toch om, plak hem dan één keer.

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
