# Prompten

Komponenten `GuideFilter.vue` i den här mappen är skriven av en språkmodell ur en enda mening:

> Skriv en Vue-komponent för Utpost som låter användaren filtrera guiderna på svårighetsgrad och maxlängd och visar träffarna.

Modellen fick inte se repot. Den visste inte hur Utpost hämtar data, vad fälten heter, vilka värden svårighetsgraden har eller vilka vägar routern känner till. Det den inte visste gissade den, och gissningarna ser lika säkra ut som resten.

## Läs den mot repot

Fem frågor att ställa till genererad kod innan den flyttas in i `client/`:

1. **Datan.** Hur hämtar den data, och hur gör resten av Utpost? Vad heter fälten på riktigt?
2. **Formen.** Är den skriven som resten av klienten (`<script setup lang="ts">`, typer ur `@utpost/shared`)?
3. **Tillstånden.** Vad ser användaren medan den laddar, när API:et inte svarar och när inget matchar?
4. **Säkerheten.** Var hamnar text som användaren har skrivit?
5. **Tangentbordet.** Går allt att nå och använda utan mus, och vet en skärmläsare vad det är?

Det som inte går att svara på genom att läsa koden svarar man på genom att köra den.
