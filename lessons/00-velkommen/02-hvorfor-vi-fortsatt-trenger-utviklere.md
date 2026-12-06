---
title: "Hvorfor vi fortsatt trenger utviklere"
description: "Hvorfor lange chatter sprekker på ekte prosjekter, forskjellen på en rask prototype og produksjonskode, og hva du aldri må sette bort til KI."
order: 2
duration: "6 min"
kind: "fagstoff"
---

## Runddansen i chatvinduet

Har du prøvd å bygge en app ved å åpne ChatGPT, Gemini eller en annen chat og sende inn hele bestillingen på en gang? Du ramser opp funksjonalitet, design, database, sikkerhet og teknologivalg, og modellen leverer en ferdig app på første forsøk.

Så starter du appen og tester den manuelt. Du finner noe du ikke liker, eller en funksjon du aldri ba om. Du ber modellen fjerne det, den rydder opp, og plutselig har den ødelagt noe helt annet et annet sted i koden. Etter ti til tjue runder frem og tilbake er chatten enorm, og modellen sier høflig *"Beklager, jeg skal passe på at det aldri skjer igjen."* To meldinger senere gjør den nøyaktig samme feil på nytt.

## Tre grunner til at chatten sprekker

Modellen er laget for å levere raskt og gjøre deg fornøyd, men selve arbeidsformen i en lang chat jobber imot den. Selv med store kontekstvinduer skjer det tre ting så snart samtalen blir lang.

1. **Viktige regler drukner i midten.** For hvert nytt svar må modellen veie alt som allerede ligger i samtalen. Når historikken fylles med gamle kodeblokker, feilmeldinger og rettelser, faller treffsikkerheten lenge før kontekstvinduet er fullt. Arkitekturkravene du skrev helt i starten havner i modellens statistiske blindsone.
2. **Gamle feil og nye rettelser lever side om side.** En språkmodell har ingen fast state i hodet. Den leser hele samtalen på nytt fra toppen ved hver eneste melding. Når både den opprinnelige feilen og rettelsen din ligger i samme tråd, trekkes modellen ofte tilbake mot de tidlige kodemønstrene og legger tilbake feilen den nettopp fjernet.
3. **Høflige løfter lagrer ingen regler.** Når modellen lover at en feil aldri skal skje igjen, oppdaterer den ingen regelbok. Den skriver bare det mest sannsynlige og høflige svaret på en rettelse.

## Fra rask prototype til kode i produksjon

Mange studenter kjenner på en uro for å bli erstattet av KI før de rekker å få sin første utviklerjobb. Begrensningene over er selve grunnen til at bransjen fortsatt trenger utviklere.

Hvem som helst kan skrive en lang superprompt på en kveld og få ut en imponerende prototype å vise frem til venner. Skal du bare lage en rask demo for deg selv, tåler du tjue runder i chatten for å komme i mål. Men en slik prototype overlever aldri møtet med en etablert kodebase i arbeidslivet. Så snart koden skal vokse over seks måneder, følge strenge sikkerhetskrav og vedlikeholdes av et team, bryter den sammen ved neste endring uten faste rammer fra start.

| Rask prototype i chat | Produksjonsklar utvikling med KI |
| :--- | :--- |
| Regler ligger spredt i en lang chathistorikk | Faste rammer ligger lagret på disk i prosjektet |
| Du tester alt manuelt og håper modellen husker | Skript, tester, uavhengig kontroll og CI fanger feil mekanisk |
| Hele appen bygges i en lang og støyete tråd | Funksjoner bygges i korte faser med ren kontekst mellom stegene |
| Koden blir vanskelig å lese og farlig å endre senere | Kodekart og tydelige modulgrenser gir teamet fullt eierskap |

Utviklerrollen står støtt, og selve håndverket flytter seg et lag opp. Jobben handler om å sette opp arkitekturen, grensene og kontrollene som holder modellen på plass fra første linje, slik at koden faktisk tåler videre utvikling.

## Hva du aldri må sette bort til KI

Når rammene fungerer så godt som i denne workshopen, kan det være fristende å bruke oppsettet som en snarvei for å komme raskere i mål på innleveringer og eksamen uten å sette seg ordentlig inn i koden selv. Det er en felle som straffer seg hardt så snart du skal ut i jobb.

I foredraget [7 AI Skills You Actually Need](https://www.youtube.com/watch?v=q90cWKfItQU) peker Bri Kopecki hos IBM på skillet mellom å be om alternativer og å ta reelle faglige valg. Ber du en språkmodell gjøre en vanskelig avveining, lister den høflig opp argumenter på begge sider og legger seg trygt i midten fordi den er trent til å gjøre deg fornøyd. Modellen kan hjelpe deg å kartlegge muligheter, men du må selv lukke skjermen, velge retning og stå inne for konsekvensene i arkitektur, sikkerhet og datamodell.

Verktøy og ferdige oppskrifter går raskt ut på dato, mens grunnforståelsen blir med deg videre. Du klarer heller ikke å fange opp når en agent gjetter med selvsikker tone hvis du mangler det faglige grunnlaget i bunn. Setter du bort selve forståelsen og valgene for å spare tid før en frist, har du i praksis automatisert deg selv ut av rommet. Hver eneste arbeidsgiver merker raskt i et teknisk intervju om du faktisk behersker faget på egen hånd eller bare har levert noe en agent har skrevet for deg.

Målet med modulene som følger er nettopp at du skal sitte i førersetet for arkitekturen og forstå hver eneste byggestein selv. I neste leksjon forker vi prosjektet til din egen GitHub konto så du har din egen arbeidsmappe klar.
