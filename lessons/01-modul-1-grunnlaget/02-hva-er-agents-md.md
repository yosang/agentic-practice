---
title: "Slik ser en ekte AGENTS.md ut"
description: "Åpne AGENTS.md filen som allerede ligger i roten av dette prosjektet, og se hvorfor Next.js legger den der automatisk."
order: 2
duration: "6 min"
kind: "fagstoff"
---

## Åpne AGENTS.md i roten av dette prosjektet

Før vi skriver vår egen fil, har du allerede et ekte eksempel rett foran deg. Åpne filen `AGENTS.md` som ligger helt i roten av dette prosjektet (ved siden av `package.json` og `README.md`).

Der finner du en blokk som starter omtrent slik.

```markdown
<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes. Read the relevant guide in
`node_modules/next/dist/docs/` before writing any code.

<!-- END:nextjs-agent-rules -->
```

Mange stusser første gang de ser denne filen og lurer på hvor den kom fra. Svaret viser hele poenget med `AGENTS.md` i praksis.

## Hvorfor Next.js la igjen denne beskjeden

Selve kursportalen du leser på nå er bygget med Next.js 16. Utviklerne bak Next.js vet at nesten alle KI modeller er trent på eldre kode fra Next.js 13 og 14. Uten veiledning vil en agent skrive gammel kode som feiler eller bruker utdaterte funksjoner.

Derfor gjør Next.js to smarte grep automatisk når du kjører `npm run dev` eller `npm run build`.

1. De legger oppdatert dokumentasjon lokalt inne i `node_modules/next/dist/docs/`.
2. De genererer den korte `AGENTS.md` filen i roten av prosjektet som ber enhver KI agent om å slå opp i de lokale filene før den skriver kode.

> Dette er hele prinsippet bak det vi skal bygge i denne workshopen.

## Tre ting du bør merke deg

For det første er filen kort. Next.js limte *ikke* inn hundre sider dokumentasjon i `AGENTS.md`. De la bare inn en kort advarsel på noen få linjer og pekte til hvor detaljene ligger på disk.

For det andre kan du ha egne `AGENTS.md` filer i undermapper. Filen i roten gjelder for selve Next.js kursportalen. Når du jobber i en undermappe (som `lab/` eller `demo-app/`), kan den undermappen ha sin egen lokale `AGENTS.md` med regler kun for den delen.

For det tredje bestemmer du rammene. Akkurat slik Next.js hindrer agenten i å skrive gammel rammeverkskode, skal du i neste leksjon skrive din aller første `AGENTS.md` for å tvinge agenten til å skrive ren, modulær HTML og CSS slik du lærer på studiet.
