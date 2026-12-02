**Granskningspunkter**

1. **`api/src/routes/tours.js`**: `PUT /:id/notes` kräver bara inloggning, inte att användaren äger turen. Alla med ett konto kan alltså skriva över anteckningarna på vilken tur som helst. Det är samma hål som M8-kommentaren direkt nedanför beskriver för titelredigeringen, så ägarkontrollen behöver finnas med här också, till exempel `where id = $2 and user_id = $3`.

2. **`client/src/views/TourDetailView.vue`**: `v-html` med `tour.notes` renderar användarens text som HTML utan escaping, vilket ger lagrad XSS. Ihop med punkt 1 kan vem som helst lägga in skript på andras tursidor. Använd vanlig interpolering `{{ tour.notes }}` och `white-space: pre-line` i CSS för att behålla radbrytningarna.

3. **`api/src/routes/tours.js`**: `notes` från `req.body` valideras inte alls. Värdet kan vara ett objekt, ett tal eller en godtyckligt lång sträng. Kontrollera att det är en sträng (eller `null`) och sätt en maxlängd innan det skrivs till databasen.

4. **`client/src/api.ts` / `TourDetailView.vue`**: `put` kontrollerar inte `res.ok`. Ett 403- eller 404-svar tolkas därför som `TourDetail`, och då sätts `tour.notes` till `undefined` och "Sparat" visas trots att inget sparades. `saveNotes` saknar dessutom felhantering, så nätverksfel blir ett ohanterat promise-fel utan besked till användaren.

5. **`client/src/views/TourDetailView.vue`**: `draft.value` sätts först efter att foton har hämtats. Om foto-anropet misslyckas förblir utkastet tomt, och ett klick på Spara raderar då de befintliga anteckningarna. Sätt `draft` direkt efter att turen har hämtats.

6. **`client/src/views/TourDetailView.vue`**: `textarea` saknar label. En placeholder räcker inte som tillgängligt namn för skärmläsare. Lägg till en `<label>` eller `aria-label`.

7. **`client/src/views/TourDetailView.vue`**: Bekräftelsen "Sparat" läses inte upp för skärmläsare. Ge spannet `role="status"` eller `aria-live="polite"`. `saved` återställs heller aldrig när texten ändras, så "Sparat" står kvar även för osparade ändringar.
