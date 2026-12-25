# To Do Robert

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

1. **Firebase**: [console](https://console.firebase.google.com) → project **to-do-jasmijn** → **Firestore Database → Regels** → vervang alles door de inhoud van `firestore-regels.txt` → **Publiceren**. Dit bestand bevat ook de regels van To Do Jassie. Publiceer dus altijd het hele bestand, anders stopt die app.
2. **GitHub**: **Settings → Pages** → *Deploy from a branch*, branch **main**, map **/(root)** → **Save**.
3. **iPhone**: open `https://robmun.github.io/robert-to-do/#k=<code>` in Safari → Deel-icoon → **Zet op beginscherm**. Vraagt de app om de code, plak die dan één keer.

## Goed om te weten

- Er is geen inlog: wie de code heeft, kan de lijst lezen en wijzigen.
- De app gebruikt hetzelfde Firebase-project als To Do Jassie, maar een eigen lijst met een eigen code. De twee lijsten zien elkaar niet.
- Beide apps staan op hetzelfde webadres (`robmun.github.io`). Daarom hebben de opslagnamen in de browser een eigen voorvoegsel (`robert.` en `todo-robert-`). Laat dat zo.

## Back-up

Tabblad **Done** → **Back-up downloaden** of **Back-up terugzetten**.

## Nieuwe versie

Het versienummer is **JJ.MM.N**: jaar, maand en de zoveelste versie in die maand.

- `index.html`: pas `APP_VERSION` aan en zet bovenaan `VERSIONS` een regel erbij.
- `sw.js`: zet `CACHE` op hetzelfde nummer.
