---
title: "Fork og klon prosjektet"
description: "Lag din egen kopi av prosjektet på GitHub og klon den lokalt så du kan lagre alt du bygger underveis."
order: 3
duration: "3 min"
kind: "fagstoff"
---

## Hvorfor du forker fremfor å klone direkte

Når du kloner et prosjekt du ikke eier direkte, får du feilmeldingen `Permission denied` så snart du prøver å kjøre `git push`. Ved å **forke** [github.com/yosang/agentic](https://github.com/yosang/agentic) oppretter GitHub din egen fullverdige kopi under din egen brukerkonto, slik at du kan committe og pushe dine egne løsninger i `lab/` og `demo-app/` så ofte du vil.

## Fork og klon din egen kopi

1. Gå til [github.com/yosang/agentic](https://github.com/yosang/agentic) og trykk på **Fork** øverst til høyre.
2. Klon din egen kopi ned til maskinen din (bytt ut `<ditt-brukernavn>` med ditt GitHub brukernavn).

```bash
git clone https://github.com/<ditt-brukernavn>/agentic.git
cd agentic
```

3. Leser du kurset på [agentic.yosmel.no](https://agentic.yosmel.no), trenger du ikke installere noe i rotmappen og kan gå rett til neste leksjon. Vil du kjøre selve kursportalen lokalt på `http://localhost:3000`, kjører du `npm install` og `npm run dev`.

<details>
<summary>Valgfritt oppsett for oppdateringer, Issues og Pull Requests</summary>

Du trenger ikke dette for å starte på Modul 1, men oppskriften ligger her hvis du senere vil hente oppdateringer fra originalen eller bidra tilbake.

### Hold forken oppdatert med originalen

Koble på originalprosjektet som `upstream` en gang, så kan du hente nye leksjoner eller feilrettinger senere.

```bash
git remote add upstream https://github.com/yosang/agentic.git
git fetch upstream
git merge upstream/main
```

### Meld inn feil eller send en Pull Request

Kommer du over en skrivefeil eller noe uklart, opprett gjerne en **Issue** på [github.com/yosang/agentic/issues](https://github.com/yosang/agentic/issues). Vil du foreslå en forbedring selv, bruker du en egen branch slik at dine egne øvelser i `lab/` ikke blandes inn.

```bash
git checkout -b fiks/kort-beskrivelse
git add <filene-du-endret>
git commit -m "Kort beskrivelse av endringen"
git push -u origin fiks/kort-beskrivelse
```

Åpne deretter forken din på GitHub og trykk på **Compare & pull request**.

</details>
