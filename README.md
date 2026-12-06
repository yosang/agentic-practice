# Agent Skills workshop

Praktisk kursportal og øvingsprosjekt for å lære flyttbare `SKILL.md` ferdigheter, faste sjekkskript, **Proof Agent** og **Data Forge** fra grunnen av.

- `lessons/` inneholder kurset på norsk som rene `.md` filer (fasit for struktur, rekkefølge og slugs).
- `lessons-en/` inneholder tilsvarende engelske `.md` filer og `meta.json` med identiske mappe- og filnavn.
- `demo-app/` er et lite, selvstendig øvingsprosjekt uten eksterne pakker som alle øvelsene testes mot.
- `lab/` er mappen der du bygger dine egne ferdigheter, skript og manifester.
- `docs/` inneholder delbare fagmoduloversikter på [norsk](docs/fagmodul-nb.md) og [engelsk](docs/fagmodul-en.md) som oppsummerer innholdet og alle fem modulene.

## Kom i gang

Les kurset direkte på [agentic.yosmel.no](https://agentic.yosmel.no) (progresjonen lagres automatisk i `localStorage`), og **fork** dette prosjektet til din egen GitHub konto for å løse oppgavene i `lab/` og `demo-app/` lokalt.

```bash
git clone https://github.com/<ditt-brukernavn>/agentic.git
cd agentic
```

Leser du kurset på `agentic.yosmel.no`, trenger du ikke engang kjøre `npm install` i rotmappen for å gjennomføre øvelsene. Vil du også kjøre selve kursportalen lokalt på maskinen din, starter du den i terminalen.

```bash
npm install
npm run dev
```

Åpne `http://localhost:3000` i nettleseren (eller `http://localhost:3000/en` for engelsk).

## Språk og tospråklig arkitektur (NO / EN)

Kursportalen støtter både **norsk** og **engelsk** uten eksterne i18n-rammeverk og uten KI-genererte ordlister. Alt er filbasert, statisk bygget og ment å være enkelt å vedlikeholde manuelt.

### Slik fungerer det

- **URL-struktur:** Norsk ligger på roten (`/`, `/lessons/...`, `/begreper`, `/faq`). Engelsk ligger under `/en` (`/en`, `/en/lessons/...`, `/en/begreper`, `/en/faq`).
- **Automatisk nettleserdeteksjon (`proxy.ts`):** Ved første besøk (når ingen cookie er satt) leser `proxy.ts` nettleserens `Accept-Language`-header på serveren. Brukere uten nordisk språkpreferanse (`nb`, `nn`, `no`, `da`, `sv`) sendes automatisk til `/en/...`.
- **Manuell språkvelger (`NO | EN`):** Språkknappen i topp-/sidemenyen (`components/LanguageSwitch.tsx`) lagrer valget i cookien `agentic-locale` og sender deg direkte til samme side på det andre språket. Progresjonen i `localStorage` deles på tvers av språk fordi `lessonId` er identisk.
- **Leksjoner (`lib/course.ts`):** `lessons/` er alltid fasit for mappestruktur, slugs og rekkefølge. På `/en/...` leses tilsvarende fil fra `lessons-en/<modul>/<leksjon>.md` og `lessons-en/<modul>/meta.json`. Mangler en engelsk fil, faller siden automatisk tilbake til den norske originalen med en liten varseltekst øverst.
- **Skjermbilder (`public/images/` og `public/images/en/`):** Norske skjermbilder ligger i `public/images/<filnavn>`. Engelske skjermbilder legges i `public/images/en/<filnavn>` med **samme filnavn** (eller samme grunnavn med `.png`/`.jpg`/`.webp`). Når en engelsk leksjon rendres, bytter `lib/course.ts` automatisk `src="/images/..."` til `/images/en/...` dersom filen finnes der — og faller ellers tilbake til originalbildet (slik at f.eks. `portrait.jpg` ikke trenger å dupliseres).
- **UI-tekster, FAQ og Begreper:** Felles grensesnitt-tekster ligger i `lib/i18n/no.ts` og `lib/i18n/en.ts` (TypeScript gir feil ved bygg hvis en nøkkel mangler på engelsk). Innholdet for FAQ og Begreper ligger side om side for begge språk i `components/views/FaqView.tsx` og `components/views/GlossaryView.tsx`.

### Sjekkliste når du gjør endringer (for bidragsytere og elever)

Skal du rette en feil, legge til en leksjon eller sende inn en Pull Request? Husk å holde norsk og engelsk i sync:

1. **Endrer du tekst i en leksjon:** Oppdater både `lessons/<modul>/<leksjon>.md` og tilsvarende fil i `lessons-en/<modul>/<leksjon>.md` (hvis den engelske versjonen finnes).
2. **Legger du til en ny leksjon eller modul:** Opprett alltid filen i `lessons/` først (det styrer rekkefølge og slugs). Legg deretter til den engelske versjonen med **nøyaktig samme mappe- og filnavn** i `lessons-en/`.
3. **Endrer du modulnavn eller beskrivelse:** Oppdater `meta.json` i både `lessons/<modul>/meta.json` og `lessons-en/<modul>/meta.json`.
4. **Legger du til eller bytter ut et skjermbilde:** Legg norsk versjon i `public/images/<filnavn>` og engelsk versjon i `public/images/en/<filnavn>`. Du trenger ikke endre bilde-stien i Markdown — bruk `/images/<filnavn>` i begge språkfilene.
5. **Endrer du UI-tekster, FAQ eller Begreper:** Oppdater både `lib/i18n/no.ts` og `lib/i18n/en.ts` (eller begge listene i `FaqView.tsx` / `GlossaryView.tsx`).
6. **Verifiser før du lager Pull Request:** Kjør `npm run typecheck` og `npm run build` for å sikre at både norske og engelske sider bygger uten feil.

## Bidra

Finner du feil i fagstoffet eller øvelsene, opprett gjerne en Issue. Har du forbedringer eller nye eksempler, send inn en Pull Request — følg sjekklisten over hvis endringen berører innhold som finnes på begge språk.

## Kommandoer

| Kommando | Gjør |
| :--- | :--- |
| `npm run dev` | Starter kursportalen lokalt |
| `npm run build` | Bygger alle norske og engelske Markdown-leksjoner som statiske sider |
| `npm run typecheck` | Kjører `tsc --noEmit` |
