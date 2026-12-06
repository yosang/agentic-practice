---
title: "Data Forge arkitekturen"
description: "Hvordan du skiller gjenbrukbar arbeidsflyt fra prosjektdata, og hvorfor korte faser gir langt mer treffsikker kode."
order: 1
duration: "10 min"
kind: "fagstoff"
---

## En ren grense mellom arbeidsflyt og prosjektdata

I Modul 2 bygde du verktøy som kontrollerer koden *etter* at den er skrevet. Men i større oppgaver er det vel så viktig hvordan agenten jobber *mens* den bygger, slik at den ikke gjetter feil kommandoer eller skriver 400 linjer kode i feil retning før du rekker å si stopp.

I GitHub guiden deler ingeniøren Shishir Tewari hvordan teamet hans hos Procore løste dette med en arkitektur han kalte **Data Forge**. Selv om teamet hans bygde datapipelines, passer selve grepet rett inn i vanlige webprosjekter.

Hele oppsettet hviler på en fast regel. Ingen av ferdighetene inneholder prosjektnavn, mappenavn eller domeneord fra akkurat din app. Alt som er spesifikt for prosjektet ligger i en egen manifestfil på disk som ferdighetene slår opp i når de kjører.

En god tommelfingerregel avgjør om du har trukket grensen riktig. Kan du gi ferdighetsmappen din til en medelev på et helt annet prosjekt uten å endre en eneste linje i `SKILL.md`, har du truffet blink.

## Fire grep som gjør byggeflyten forutsigbar

| Grep i Data Forge | Hva det betyr i praksis | Hva du bygger i Modul 3 |
| :--- | :--- | :--- |
| **Skann fremfor å skrive for hånd** | Et lite skript undersøker kodebasen og lager manifestet automatisk fremfor at du skriver konfigurasjon manuelt | `project-init` som leser `package.json` og mappestrukturen i et vilkårlig prosjekt |
| **Faste kommandoer fra manifestet** | Ferdighetene gjetter aldri om et prosjekt bruker Vitest, Jest eller Node sin testkjører, men leser fasiten fra manifestet | Manifestfeltene `commands.test`, `commands.format` og `commands.build` |
| **Referansefiler ved behov** | Detaljerte oppskrifter ligger i `references/` og åpnes kun i den fasen agenten faktisk befinner seg i | Egne filer i `references/` for Fase 1, Fase 2 og Fase 3 |
| **Kontekstbudsjett** | Kvaliteten faller merkbart når kontekstvinduet passerer 50 prosent, så større funksjoner deles opp i korte steg med stoppunkt | En trefasers `feature-slice` ferdighet som krever godkjent plan før kode skrives |

## Hvorfor kontekstbudsjettet avgjør kodekvaliteten

Erfaringen fra større agentprosjekter går igjen på tvers av modeller. Mellom 0 og 30 prosent fylt kontekstvindu gjør modellen gode arkitekturvalg og ser sammenhenger klart. Mellom 30 og 50 prosent skriver den stabil kode. Når samtalen bikker 50 prosent, begynner den å glemme tidligere krav og ta snarveier.

Tre vaner holder deg i den grønne sonen uten gjetting.

1. **Lagre planen på disk og start ny chat.** Når arkitekturvalg er skrevet ned i en fil, leser neste chat bare den korte planen fremfor hundrevis av linjer med gammel diskusjon.
2. **Komprimer før det kniper.** Kjør `/compact` når en delfase er ferdig, ikke først når agenten allerede har begynt å surre.
3. **Deleger tung leting til subagenter.** Når en subagent leser ti filer, skjer lesingen i subagentens eget kontekstvindu og bare sammendraget kommer tilbake.

<details>
<summary>Slik sjekker du fyllingsgraden i ditt agentverktøy</summary>

Kontekstvinduet er et konkret tall som vokser for hver melding, fil og terminalutskrift agenten leser. Slik ser du nåværende bruk i de vanligste verktøyene.

| Agentverktøy | Slik ser du fyllingsgraden | Slik frigjør du plass |
| :--- | :--- | :--- |
| **Google Antigravity** | Samtaleloggen i `transcript.jsonl` viser tokentall (`input_tokens + cache_read_tokens` på siste `PLANNER_RESPONSE`), og kan overvåkes med en `PreInvocation` hook (vises i Lab 8). | Kjør `/compact` eller start en ny chat etter at planen er lagret på disk. |
| **VS Code med GitHub Copilot** | En liten måler eller ring ved chatfeltet viser prosentvis bruk når du holder pekeren over eller klikker på den. | Skriv `/compact` i chatfeltet (gjerne med fokus, som `/compact behold API kravene`), eller åpne en ny chatøkt. |
| **Claude Code** | Skriv `/context` for fordeling av tokens, eller slå på en fast måler i bunnlinjen med `/statusline`. | Kjør `/compact` eller `/clear`. |
| **Cursor** | Et statusfelt øverst i chatpanelet viser prosentandelen når du holder pekeren over ikonet eller samtaletittelen. | Start en ny Agent chat når en deloppgave er ferdig. |

</details>

Ved å dele arbeidet i tre korte faser (planlegging, fokusert bygging og verifisering) slipper agenten å drukne i sin egen chathistorikk. I de neste to labbene bygger du både prosjektskanneren `project-init` og den faseinndelte byggeferdigheten `feature-slice` fra bunnen av.
