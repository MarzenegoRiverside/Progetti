# Campo Base

PWA per gestire progetti e idee: da telefono ritrovi in un attimo dove ci stai lavorando, a che punto sei e cosa viene dopo; da PC aggiungi link, immagini e roadmap.

## File

| File | A cosa serve |
|---|---|
| `index.html` | Tutta l'app (HTML, CSS e JS in un unico file) |
| `manifest.webmanifest` | Nome, icone, scorciatoie e condivisione da altre app |
| `sw.js` | Service worker: l'app si apre anche offline |
| `bg.jpg` | Sfondo montagna |
| `icons/` | Icone dell'app |
| `firestore.rules` | Regole di sicurezza da incollare in Firebase |

## Provala subito (senza Firebase)

Finché in `index.html` la `apiKey` inizia con `INSERISCI`, l'app lavora in **modalità locale**: i dati restano nel browser di quel dispositivo. Serve solo per provarla: per avere gli stessi dati su telefono e PC collega Firebase.

## 1. Firebase

1. Nella [console Firebase](https://console.firebase.google.com) crea un progetto nuovo (es. `campo-base`).
2. **Build → Authentication → Sign-in method**: attiva **Email/Password**.
3. **Build → Firestore Database → Crea database** (modalità produzione, region `eur3` o `europe-west`).
4. Nella scheda **Regole** di Firestore incolla il contenuto di `firestore.rules` e pubblica.
5. **Impostazioni progetto → Le tue app → Web (`</>`)**: registra l'app e copia l'oggetto `firebaseConfig`.
6. In `index.html`, in cima allo script, sostituisci il blocco `firebase: { … }` dentro `CONFIG` con i tuoi valori.
7. **Authentication → Settings → Domini autorizzati**: aggiungi `TUONOME.github.io`.

Le immagini vengono compresse e salvate dentro Firestore, quindi non serve Firebase Storage (che per i progetti nuovi richiede il piano Blaze).

## 2. GitHub Pages

1. Crea un repository (es. `campo-base`) e carica tutti i file mantenendo la cartella `icons/`.
2. **Settings → Pages → Branch `main` / root → Save**.
3. Dopo un minuto l'app è su `https://TUONOME.github.io/campo-base/`.

## 3. Primo accesso

1. Apri l'indirizzo, tocca **Prima volta? Crea un account** e registrati.
2. Se vuoi che nessun altro possa registrarsi: **Authentication → Settings → Azioni utente** e disattiva la creazione di nuovi account (sign-up). Anche senza questo passaggio, le regole Firestore impediscono a chiunque altro di leggere i tuoi dati.

## 4. Installala

- **Android (Chrome)**: menu ⋮ → *Installa app*. Dopo l'installazione, da qualunque app puoi usare **Condividi → Campo Base** per salvare un link o un testo come idea o dentro un progetto.
- **iPhone (Safari)**: Condividi → *Aggiungi alla schermata Home*.
- **PC (Chrome/Edge)**: icona di installazione nella barra degli indirizzi.

## Logo della Lega

In `index.html`, `CONFIG.logoUrl`: incolla il link *raw* di GitHub del logo (png o svg). Compare nel tasto in alto a sinistra, nella schermata di accesso e nelle impostazioni.

## Aggiornare l'app

Quando modifichi i file, cambia `VERSION` in `sw.js` (es. `cb-v1.0.1`): all'apertura successiva l'app mostra **Nuova versione disponibile → Aggiorna**.

## Struttura dei dati

```
users/{uid}/projects/{id}   progetto (roadmap, diario, link, note… dentro al documento)
users/{uid}/ideas/{id}      idea sparsa
users/{uid}/media/{id}      immagine a piena risoluzione (le miniature stanno nel progetto/idea)
users/{uid}/meta/settings   sfondo e preferenze
```

## Scorciatoie da PC

- `Ctrl/Cmd + K` o `/` cerca
- `N` nuova idea, `P` nuovo progetto
- `1` `2` `3` Home, Progetti, Idee
- Dentro un progetto: incolla un link o un'immagine (Ctrl+V) oppure trascina i file nella pagina
- Roadmap: trascina gli step per riordinarli
