---
title: "De Berlijnse verdediging en het Nash-evenwicht bij schaken"
excerpt: >-
  Na 3...Pf6 valt zwart de witte e-pion aan. Speel de opening van Kasparov en Kramnik na en onderzoek wat de uitslag vertelt over de keuzes van beide spelers.
seoTitle: "De Berlijnse verdediging bij schaken: zetten en Nash-evenwicht"
seoDescription: "Zo herken je de Berlijnse verdediging na 3...Pf6. Volg Kasparov en Kramnik tot de dameruil en ontdek welke vraag een Nash-evenwicht over de opening stelt."
frSlug: graphes-de-nash-equilibre-ouvertures
draft: false
faq:
  - question: "Is een hele opening weerlegd als één variant verliest?"
    answer: >-
      Een concrete weerlegging betreft de zetten tot aan de fout. Onderzoek het laatste moment waarop de speler kon afwijken. Een andere zettenvolgorde, tussenzet of zijvariant kan nog speelbaar zijn.
  - question: "Waarom 'lossen' engines niet alle openingen op?"
    answer: >-
      Om een opening op te lossen moet vaststaan wat beide partijen bij optimaal tegenspel kunnen bereiken. Een engine kan een sterke voortzetting vinden en een eerder oordeel corrigeren. Een evaluatie rond nul na een eindige zoekopdracht bewijst geen geforceerde remise.
  - question: "Garandeert een Nash-evenwicht het beste collectieve resultaat?"
    answer: >-
      Nee, en dat is wezenlijk. Het gevangenendilemmaprisma toont het: het evenwicht kan
      Pareto-gedomineerd zijn (beiden zouden er beter van af zijn door te coördineren, maar niemand
      heeft afzonderlijk belang bij afwijken). In een gewone schaakpartij tellen de punten op tot één. Een hogere score voor wit betekent dan een lagere score voor zwart. Een toernooispeler kan behalve de partijscore ook de kans op de toernooizege willen vergroten.
  - question: "Wat is een 'gemengd evenwicht' in de praktijk voor een amateur?"
    answer: >-
      Stel dat je voor een vaste tegenstander zowel het Italiaans als het Spaans voorbereidt. Je kunt loten welke opening je kiest. Of die verdeling een evenwicht is, hangt af van de antwoorden van de tegenstander en de verwachte scores in het gekozen model. De enkele vaststelling dat je beide openingen speelt, bepaalt geen optimale mengverhouding.
  - question: "Waarom spreken we van 'grafen' en niet van 'bomen' van openingen?"
    answer: >-
      Omdat openingen <strong>transponeren</strong>: verschillende zettenreeksen leiden naar dezelfde
      stelling. Vergelijk 1.Pf3 d5 2.d4 met 1.d4 d5 2.Pf3. Een boom geeft beide zettenreeksen een eigen tak. Een graaf van openingsstellingen kan ze in één knoop laten samenkomen. Voor een beoordeling van een partij kunnen ook de voorgeschiedenis en de remiseclaims tellen.
heroImageAlt: Twee schaakstukken die tegen elkaar leunen en elkaar in evenwicht houden.
---

## Met welke zetten begint de Berlijnse verdediging?

De **Berlijnse verdediging** ontstaat uit het Spaans na **1.e4 e5 2.Pf3 Pc6 3.Lb5 Pf6**. De witte loper op b5 valt het paard op c6 aan. Zwart antwoordt door met het andere paard de pion op e4 aan te vallen. Wit is aan zet. Met 4.d3 kan wit die pion dekken, terwijl 4.0-0 eerst de koning in veiligheid brengt. De keuze bepaalt welke stelling je verder moet onderzoeken.

Deze opening keerde in de wereldtitelmatch van 2000 terug op het hoogste podium. De interessante vraag voor de speltheorie is wat elke speler had kunnen winnen door van zijn gekozen plan af te wijken. De gespeelde zetten vertellen welk pad de spelers kozen. Ze laten niet alle antwoorden zien die ze op een afwijking hadden kunnen geven.

## John Nash en het evenwicht dat zijn naam draagt

[John Forbes Nash jr.](https://nl.wikipedia.org/wiki/John_Forbes_Nash) ontving in 1994 de Nobelprijs voor Economie voor zijn bijdragen aan de niet-coöperatieve speltheorie. Zijn evenwichtsconcept, gepubliceerd in [een artikel van twee pagina's in 1950](https://www.pnas.org/doi/10.1073/pnas.36.1.48), behoort tot de invloedrijkste ideeën van de twintigste eeuw.

Een Nash-evenwicht is een strategieprofiel (één strategie per speler) waarbij geen enkele speler zijn uitkomst kan verbeteren door eenzijdig zijn eigen strategie te wijzigen, ervan uitgaande dat de anderen bij hun strategie blijven. Het is een toestand van wederzijdse stabiliteit.

Om de intuïtie te begrijpen kan het gevangenisdilemma helpen. Twee handlangers worden afzonderlijk verhoord. Als beiden zwijgen, krijgen ze elk één jaar. Als de één praat en de ander niet, wordt de eerste vrijgelaten en krijgt de ander tien jaar. Als beiden praten, krijgen ze elk vijf jaar. Het Nash-evenwicht is dat beiden praten: hoewel dit collectief suboptimaal is, kan niemand zijn situatie verbeteren door van gedrag te veranderen zolang de ander zijn strategie handhaaft.

## Wanneer houdt een opening stand?

Wanneer een variant ‘theoretisch gelijk’ heet, is dat een oordeel over de stelling op basis van de bekende analyses. Voor een Nash-evenwicht moet voor beide spelers een volledige strategie vastliggen, ook voor zetten die in de gespeelde partij nooit op het bord kwamen. Vervolgens moet vaststaan dat geen van beiden eenzijdig zijn resultaat kan verbeteren. Een gunstige partijstatistiek alleen geeft die informatie niet.

Neem de [Siciliaanse verdediging](https://nl.wikipedia.org/wiki/Siciliaanse_verdediging), een veelgespeeld antwoord op 1.e4. Waarom houdt deze opening al eeuwen stand?

Na 1.e4 c5 kan zwart in het open Siciliaans zijn c-pion tegen de witte d-pion ruilen. Er ontstaan twee verschillende halfopen lijnen, met andere aanknopingspunten voor de torens. Zwart kan tegenspel krijgen waar wit juist ruimte heeft gewonnen. Zulke concrete afwegingen helpen verklaren waarom beide spelers verder willen analyseren. Ze vertellen ons nog niet welke uitkomst vanuit de beginstelling kan worden afgedwongen.

### Wanneer een variant aan herziening toe is

Het oordeel over een opening verandert wanneer een speler of onderzoeker een afwijking vindt die het resultaat daadwerkelijk verbetert. Dat kan een theoretische noviteit zijn, een andere zettenorde of een nieuw conceptueel idee.

De schaakgeschiedenis is doorzaaid met zulke herzieningen. In de jaren zeventig ontwikkelden [Viktor Kortchnoi](https://nl.wikipedia.org/wiki/Viktor_Kortsjnoj) en anderen nieuwe ideeën in varianten die al decennialang als "opgelost" golden, wat leidde tot een volledige herziening van bepaalde structuren. Meer recentelijk hebben schaakengines gevestigde beoordelingen onderuitgehaald door contra-intuïtieve zetten te identificeren die beter zijn dan de gevestigde menselijke praktijk.

Wanneer een bekende variant tekortschiet, moet de theorie zich aanpassen. Spelers laten de aangetaste variant varen, analisten zoeken nieuwe lijnen, en uiteindelijk ontstaat er een nieuw oordeel over de stelling, soms na jaren van aftasten.

### Casestudie: de Berlijnse verdediging na Kramnik 2000

In de [eerste partij van de WK-match in Londen](https://historicchessgames.com/games/world-championship-2000-kasparov-kramnik-1/) speelde Vladimir Kramnik met zwart 3...Pf6 tegen Garry Kasparov. Na **4.0-0 Pxe4 5.d4 Pd6 6.Lxc6 dxc6 7.dxe5 Pf5 8.Dxd8+ Kxd8** waren de dames geruild. Zwart had zijn rokaderecht verloren, maar beschikte over het loperpaar. Wie alleen de kwetsbare positie van de zwarte koning ziet, mist dus iets wezenlijks aan de materiaalverdeling.

Zet de stelling na 8...Kxd8 op. De pion die op d2 begon, staat nu op e5. De oorspronkelijke e-pionnen van beide spelers zijn van het bord. Voor de zwarte witveldige loper op c8 is d7 vrijgekomen, doordat de d-pion op c6 heeft teruggeslagen. Zo verandert één ruil tegelijk de pionnenstructuur en de ontwikkeling. De partij eindigde in remise. Dat is één antwoord van de praktijk op de vraag hoe houdbaar het zwarte spel was. Een bewijs van de waarde van 3...Pf6 zou ook rekening moeten houden met witte alternatieven, te beginnen met 4.d3.

## De graafrepresentatie van schaakstellingen

Het begrip graaf is voor schaken vanzelfsprekend. Een [gerichte graaf](https://nl.wikipedia.org/wiki/Gerichte_graaf) is een verzameling knopen verbonden door gerichte bogen. In schaken zijn de knopen de legale stellingen en de bogen de legale zetten.

Deze graaf is immens: hij bevat ongeveer $10^{44}$ knopen (schattingen van het aantal onderscheiden legale stellingen) en nog meer bogen. Maar zijn structuur is veelzeggend.

Vanuit de beginpositie vertakt de spelboom zich exponentieel. Maar veel verschillende varianten convergeren naar dezelfde stellingen (transpositie). De structuur is dus geen zuivere boom maar een gerichte graaf: bepaalde knopen kunnen via meerdere paden worden bereikt.

### Meerdere routes naar dezelfde stelling

Een populaire stelling is in een verzameling partijen langs meer dan één route te bereiken. Je kunt in een database nagaan of de keuze van de volgende zet verandert met de route waarlangs spelers daar kwamen. Dat kan bijvoorbeeld gebeuren als de ene zettenvolgorde vooral in het repertoire van een kleine groep specialisten voorkomt. Een hoge frequentie is dan een aanwijzing over die spelersgroep.

Als je alleen de bordstelling met dezelfde speler aan zet en dezelfde zetrechten opslaat, kunnen stukken naar een vroeger knooppunt terugkeren. Het aantal eerdere herhalingen staat niet op het bord. Wil je beslissen of iemand remise kan claimen, dan heb je ook de partijgeschiedenis nodig. Een cyclus in zo’n graaf zegt op zichzelf niets over wat de spelers winnen door een andere zet te kiezen.

## Nash-evenwichten in eindspelen

Eindspelen bieden nauwkeuriger analyseterrein voor het Nash-evenwicht, omdat het aantal stellingen klein genoeg is voor uitputtende analyse.

In een eindspel met Koning en Pion tegen Koning is de stelling bij perfect spel van beide kanten ofwel winnend voor de partij met de pion, ofwel remise. De waarde is de uitkomst. Een strategie vertelt de speler op welke manier hij die uitkomst ook tegen de sterkste verdediging kan bereiken.

[Tablebases](https://nl.wikipedia.org/wiki/Eindspeldatabase) geven voor de stellingen die ze bestrijken de uitslag bij optimaal spel, onder de regels en telwijze van de database. Vergelijk de waarden na twee verschillende legale zetten. Gaan beide over in een verloren stelling voor de tegenstander, dan bewaren beide de winst, ook als één vervolg korter duurt. Uit een waarde volgt dus niet dat er voor beide spelers maar één goede strategie is.

## Openingsvoorbereiding als herhaald Nash-spel

Op het hoogste niveau is openingsvoorbereiding in schaken niet enkel theorieleren. Het is op zichzelf een strategisch spel, een herhaald Nash-metaspel.

Twee spelers die elkaar regelmatig in toernooien ontmoeten, passen zich wederzijds aan. Als A altijd Siciliaans speelt en B een agressieve lijn voorbereidt tegen Siciliaans, kan A zich aanpassen door van opening te wisselen. Maar als A te vaak van opening wisselt, verliest hij aan voorbereidingsdiepte. Als B te veel verschillende lijnen voorbereidt, mist hij diepte in elk ervan.

Een denkbare aanpak bij zulke tegenstanders is spreiding: elke variant met een bepaalde frequentie spelen om de globale strategie onvoorspelbaar te maken terwijl een voldoende voorbereiding wordt gehandhaafd. Moderne topspelers, vaak bijgestaan door analyseteams en engines, beheren deze strategische dimensie expliciet.

[Magnus Carlsen](https://nl.wikipedia.org/wiki/Magnus_Carlsen) staat bekend om een bijzonder gesofisticeerde benadering van dit metaspel. Hij speelt een breed openingsrepertoire, inclusief ongewone of als inferieur beschouwde varianten, precies om de voorbereiding van de tegenstander te verstoren. Een breed repertoire zegt echter niets over de kans waarmee een speler tegen één bepaalde tegenstander voor een variant zal kiezen.

Anish Giri, vertegenwoordiger van de Nederlandse schaaktraditie bij Tata Steel Wijk aan Zee, heeft in interviews beschreven hoe het beheer van zijn openingsrepertoire een voortdurend strategisch metaspel is. Zijn repertoire verandert van toernooi tot toernooi, gedeeltelijk afhankelijk van de tegenstanders die hij verwacht.

### De verfijning van Selten: het "trillende hand"-evenwicht

Het standaard Nash-evenwicht veronderstelt perfect rationele spelers. Maar wat als de tegenstander met kans ε een fout maakt? [Reinhard Selten](https://nl.wikipedia.org/wiki/Reinhard_Selten) (Nobelprijs 1994 samen met Nash) introduceerde het concept van het **trembling-hand perfect equilibrium**. Daarbij onderzoekt men of strategieën beste antwoorden blijven langs een reeks kleine verstoringen waarin elke actie een positieve kans krijgt.

Voor de voorbereiding is het zinvol om gevoeligheid voor fouten te bekijken. Zet bijvoorbeeld naast een enginevariant de eerste aannemelijke afwijking waarop je zelf geen goed antwoord hebt. Vergelijk dat met een tweede lijn waarin je het plan goed begrijpt. Die oefening zegt iets over jouw uitvoerbaarheid aan het bord. Seltens verfijning vraagt om een formeel model van de keuzes van alle spelers en de bijbehorende opbrengsten.

## Wat verandert er als je móét winnen?

Een contra-intuïtief resultaat van [speltheorie](/nl/blog/speltheorie-schaken/) is dat er Nash-evenwichten kunnen bestaan die niet de best mogelijke uitkomsten zijn voor beide spelers. Dat kon in het gevangenisdilemma omdat beide gevangenen tegelijk een kortere straf konden krijgen. Bij punten voor één schaakpartij kan een verbetering voor de ene speler alleen ten koste van de andere gaan.

Sommige openingsvarianten leiden naar stellingen die "remise maar saai" zijn en die beide spelers om sportieve redenen liever vermijden. In een wereldkampioenschapsmatch waar remise onvoldoende is, kan juist de achtervolger belang hebben bij het kiezen van meer onevenwichtige varianten, zelfs als die theoretisch minder solide zijn. De sportieve context verandert de nutsfuncties waarmee je de keuze tussen twee varianten beoordeelt.

Daarom zie je in belangrijke matches vaak ongebruikelijke varianten ten opzichte van de standaardpraktijk. Spelers wijken bewust af van vertrouwde varianten om stellingen te zoeken waar onnauwkeurig spel van de tegenstander meer kan worden benut.

## Hoe controleer je een openingscorrectie?

Wanneer een variant ‘weerlegd’ wordt genoemd, zoek dan eerst de stelling waarin de oude voortzetting tekortschiet. Leg op het bord vast welke verdediging werd aangenomen en waar de nieuwe analyse afwijkt. Zo voorkom je dat een probleem met één voortzetting wordt aangezien voor een probleem met de hele opening.

De [Encyclopedie van Schaakopeningen](https://nl.wikipedia.org/wiki/Encyclopedie_van_Schaakopeningen) geeft je een indeling om de juiste varianten terug te vinden. Zoek ook dezelfde bordstelling bij andere zettenvolgorden. Een verbetering kan daar al bekend zijn, ook al is ze nieuw in de variant die je aan het bestuderen was.

Gebruik daarna de engine om je eigen bezwaar te toetsen. Schrijf bij een verandering in de evaluatie op welke zet de eerdere analyse miste. Als de witte stelling na één zwarte verdediging gunstig blijft maar na een andere verdediging omslaat, weet je welke variant je moet bijwerken.

## Wat Nash onthult over de aard van schaakvooruitgang

Het Nash-perspectief biedt een andere manier om vooruitgang in schaken te begrijpen dan de Elo-progressie of het aantal gememoriseerde tactische patronen.

Vooruitgaan in schaken betekent vooruitgaan in het vermogen om de sterkste tegenzet te vinden en je oorspronkelijke plan opnieuw te beoordelen. Een sterke speler is niet eenvoudigweg iemand die sneller berekent of meer theorie kent. Het is een speler die concrete alternatieven voor beide kleuren onderzoekt, ook als een eerdere partij de gewenste uitslag opleverde.

Een rustige zet kan een dreiging voorkómen die na een direct offer beslissend zou zijn. Omgekeerd kan een offer juist de enige manier zijn om een verdediging uit te schakelen. De vraag naar een beste antwoord schrijft geen voorkeur voor een van beide speelstijlen voor.

**Na het lezen:** noteer voor **één opening** die je vaak speelt welk antwoord op je voorkeurszet je nog niet hebt onderzocht; pas aan op basis van het format (must-win versus remise aanvaardbaar).

---

## Kernpunten

- Een Nash-evenwicht is een situatie waarbij geen enkele speler zijn resultaat kan verbeteren door eenzijdig van strategie te veranderen
- De Berlijnse verdediging begint met 1.e4 e5 2.Pf3 Pc6 3.Lb5 Pf6. Een dameruil is één mogelijke voortzetting.
- Partijresultaten en engineoordelen helpen kandidaten vergelijken. Een bewijs vereist dat ook de alternatieven van beide partijen zijn afgedekt.
- Een openingsgraaf maakt zichtbaar wanneer verschillende zettenvolgorden dezelfde stelling opleveren. Een vaak bereikte stelling kan een nuttig vertrekpunt zijn voor je voorbereiding.

### Bronnen en referenties

- **Nash, J. F.** [*Non-Cooperative Games.*](https://www.jstor.org/stable/1969529) Annals of Mathematics, 54(2), 286-295, 1951. (Het grondleggende artikel over het Nash-evenwicht.)
- **Nash, J. F.** *Equilibrium Points in n-Person Games.* Proceedings of the National Academy of Sciences, 36(1), 48-49, 1950. (De initiële publicatie van het evenwichtsconcept.)
- **Selten, R.** *Reexamination of the Perfectness Concept for Equilibrium Points in Extensive Games.* International Journal of Game Theory, 4(1), 25-55, 1975. (De "trillende hand"-verfijning die evenwichten robuust maakt ten opzichte van tegenstrandersfouten.)
- **Osborne, M. J., & Rubinstein, A.** [*A Course in Game Theory.*](https://theory.economics.utoronto.ca/books/gametheory.pdf) MIT Press, 1994. (Toegankelijke inleiding tot speltheorie inclusief het Nash-evenwicht en zijn verfijningen.)
- [Kasparov – Kramnik, Londen 2000, partij 1](https://historicchessgames.com/games/world-championship-2000-kasparov-kramnik-1/). De partijnotatie voor het voorbeeld van de Berlijnse verdediging.
- **de Groot, A. D.** *Thought and Choice in Chess.* Mouton, 1965. (De psychologie van het schaakdenken en patroonherkenning - het standaardwerk van de Nederlandse schaakpsycholoog.)
- **Lasker, E.** *Manual of Chess.* Dover Publications, 1947. (De fundamentele strategische principes van openingen en positioneel evenwicht.)
