// Het station van Lede (heritage sign at Lede station) — word cards. See lessons/CLAUDE.md for the structure.
(function () {
const S1 = "Lede werd vanaf 1854 via het spoor verbonden met Gent en Brussel.";
const S2 = "De eerste stoomlocomotieven denderden doorheen het voorheen landelijke Lede.";
const S3 = "Naast een nieuw station, verschenen ook nieuwe ondernemingen, werd pendelarbeid mogelijk en konden goederen en grondstoffen makkelijker in- en uitgevoerd worden.";
const S4 = "Kortom, de wereld werd een stukje kleiner.";
const S5 = "Stap mee in het boeiende spoorverleden van Lede en ontdek verrassende erfgoedverhalen over sporen en treinen, over ondernemers en pendelaars, over kostuums en hemden, over zusters en internaatsmeisjes.";

window.WORDS = {

"Lede":{pron:"[ˈleːdə]",type:"noun (proper)",typeClass:"tag-noun",
  meaning:"Lede — a municipality in East Flanders, Belgium",
  root:"Old Germanic place-name. Possibly from <i>lede</i> meaning a water channel or ditch — the area has many small waterways. Related to English <i>lead</i> (a channel).",
  storyQuote:S1,
  forms:[
    {label:"Type",value:"gemeente (municipality)",examples:[{nl:"Lede is een gemeente in Oost-Vlaanderen.",en:"Lede is a municipality in East Flanders."},{nl:"De gemeente Lede heeft ongeveer 18.000 inwoners.",en:"The municipality of Lede has about 18,000 inhabitants."}]},
    {label:"Province",value:"Oost-Vlaanderen",examples:[{nl:"Oost-Vlaanderen grenst aan de provincie Antwerpen.",en:"East Flanders borders the province of Antwerp."},{nl:"Gent is de hoofdstad van Oost-Vlaanderen.",en:"Ghent is the capital of East Flanders."}]},
    {label:"Adjective",value:"Leds (of Lede)",examples:[{nl:"De Ledse bevolking groeide door het spoor.",en:"The Lede population grew thanks to the railway."},{nl:"De Ledse stationsbuurt heeft veel geschiedenis.",en:"The Lede station neighbourhood has a lot of history."}]}
  ],
  synonyms:[],antonyms:[],
  examples:[{nl:"Lede werd in 1854 verbonden met het spoorwegnetwerk.",en:"Lede was connected to the railway network in 1854."},{nl:"Het Statieplein van Lede is een historische plek.",en:"Lede's station square is a historic place."}]
},

"werd":{pron:"[wɛrt]",type:"verb",typeClass:"tag-verb",
  meaning:"became / was (past tense of 'worden')",
  root:"From <b>worden</b> (to become). Old Germanic <i>werdan</i>. One of Dutch's most important auxiliary verbs — used to form the <b>passive voice</b>: <i>werd verbonden</i> = was connected. Related to German <i>werden</i>.",
  storyQuote:S1,
  forms:[
    {label:"Infinitive",value:"worden",examples:[{nl:"Ik wil arts worden.",en:"I want to become a doctor."},{nl:"Het wordt morgen warmer.",en:"It will become warmer tomorrow."}]},
    {label:"Present (ik / hij)",value:"word / wordt",examples:[{nl:"Ik word moe van het wachten.",en:"I'm getting tired of waiting."},{nl:"Ze wordt elke dag beter.",en:"She gets better every day."}]},
    {label:"Past (ik/hij — wij/zij)",value:"werd — werden",examples:[{nl:"Lede werd in 1854 verbonden met Gent.",en:"Lede was connected to Ghent in 1854."},{nl:"Hij werd arts na jaren studie.",en:"He became a doctor after years of study."}]},
    {label:"Past participle",value:"(is) geworden",examples:[{nl:"Ze is directeur geworden.",en:"She has become director."},{nl:"De wereld is kleiner geworden.",en:"The world has become smaller."}]},
    {label:"Passive use",value:"wordt / werd + past participle",examples:[{nl:"Het station werd in 1854 gebouwd.",en:"The station was built in 1854."},{nl:"De trein wordt elke dag gebruikt.",en:"The train is used every day."}]}
  ],
  synonyms:[{word:"raakte (became, got)",examples:[{nl:"Hij raakte gewond tijdens de reis.",en:"He got injured during the trip."},{nl:"Ze raakte verliefd op de stad.",en:"She fell in love with the city."}]}],
  antonyms:[],
  examples:[{nl:"De wereld werd een stukje kleiner dankzij de trein.",en:"The world became a little smaller thanks to the train."},{nl:"Lede werd in de 19e eeuw sterk geïndustrialiseerd.",en:"Lede became heavily industrialised in the 19th century."}]
},

"vanaf":{pron:"[vɑnˈɑf]",type:"prep",typeClass:"tag-prep",
  meaning:"from / starting from / as of",
  root:"Compound: <b>van</b> (from/of) + <b>af</b> (off/away). Together they mark a starting point in time or space. Very common for 'from … onwards'.",
  storyQuote:S1,
  forms:[
    {label:"Spatial",value:"vanaf (from a place)",examples:[{nl:"Vanaf de berg kun je de zee zien.",en:"From the mountain you can see the sea."},{nl:"Vanaf hier is het station vijf minuten lopen.",en:"From here the station is five minutes' walk."}]},
    {label:"Temporal",value:"vanaf (from a time)",examples:[{nl:"Vanaf 1854 reed er een trein door Lede.",en:"From 1854 a train ran through Lede."},{nl:"Vanaf morgen werk ik thuis.",en:"Starting tomorrow I work from home."}]},
    {label:"Related",value:"van … af (aan)",examples:[{nl:"Van nu af aan doe ik het anders.",en:"From now on I'll do it differently."},{nl:"Van jongs af aan hield hij van treinen.",en:"From a young age he loved trains."}]}
  ],
  synonyms:[{word:"van … af aan",examples:[{nl:"Van die dag af aan veranderde alles.",en:"From that day on everything changed."},{nl:"Van het begin af aan was het duidelijk.",en:"From the beginning it was clear."}]},{word:"te rekenen van",examples:[{nl:"Te rekenen van 1 januari geldt de nieuwe wet.",en:"As of January 1st the new law applies."},{nl:"Te rekenen van vandaag heb je twee weken.",en:"As of today you have two weeks."}]}],
  antonyms:[{word:"tot (until / as far as)",examples:[{nl:"De trein rijdt tot Brussel.",en:"The train runs as far as Brussels."},{nl:"Tot morgen!",en:"Until tomorrow!"}]}],
  examples:[{nl:"Vanaf 1854 was Lede verbonden met Gent en Brussel.",en:"From 1854 Lede was connected to Ghent and Brussels."},{nl:"Vanaf de brug heb je een mooi uitzicht op het kanaal.",en:"From the bridge you have a beautiful view of the canal."}]
},

"via":{pron:"[ˈviːjaː]",type:"prep",typeClass:"tag-prep",
  meaning:"via / through / by way of",
  root:"Borrowed directly from Latin <i>via</i> (road, way). The same word gave English <i>via</i>, <i>viaduct</i>, <i>trivial</i> (at the crossroads of three roads).",
  storyQuote:S1,
  forms:[
    {label:"Route",value:"via (through a place)",examples:[{nl:"De trein gaat via Gent naar Brussel.",en:"The train goes via Ghent to Brussels."},{nl:"Ze reden via de snelweg.",en:"They drove via the motorway."}]},
    {label:"Means",value:"via (by means of)",examples:[{nl:"Via het spoor kwamen goederen sneller aan.",en:"Via the railway goods arrived faster."},{nl:"Ze stuurde het bericht via e-mail.",en:"She sent the message via email."}]}
  ],
  synonyms:[{word:"door (through)",examples:[{nl:"De treinen rijden door de tunnel.",en:"The trains ride through the tunnel."},{nl:"Ze liepen door het bos.",en:"They walked through the forest."}]},{word:"langs (along / by)",examples:[{nl:"De trein rijdt langs het kanaal.",en:"The train runs along the canal."},{nl:"Kom eens langs als je tijd hebt.",en:"Come by when you have time."}]}],
  antonyms:[],
  examples:[{nl:"Lede werd via het spoor verbonden met Brussel.",en:"Lede was connected to Brussels via the railway."},{nl:"Via internet kan iedereen informatie vinden.",en:"Via the internet, everyone can find information."}]
},

"het":{pron:"[ɦɛt] / [ət]",type:"article / pronoun",typeClass:"tag-art",
  meaning:"the (neuter article) / it",
  root:"Old Dutch <i>het</i>. Dutch has two genders: <i>de</i> (common gender) and <i>het</i> (neuter). About 1/4 of nouns take <i>het</i> — e.g. <i>het spoor</i>, <i>het station</i>. As a pronoun, <i>het</i> means 'it'.",
  storyQuote:S1,
  forms:[
    {label:"Definite article",value:"het (neuter nouns)",examples:[{nl:"Het station is groot.",en:"The station is big."},{nl:"Het spoor loopt door het dorp.",en:"The track runs through the village."}]},
    {label:"Personal pronoun",value:"het (it)",examples:[{nl:"Het regent al de hele dag.",en:"It has been raining all day."},{nl:"Hoe gaat het?",en:"How is it going? / How are you?"}]},
    {label:"Diminutives are het",value:"het stukje, het meisje",examples:[{nl:"Het meisje neemt de trein.",en:"The girl takes the train."},{nl:"Ik eet het laatste stukje.",en:"I'm eating the last little piece."}]},
    {label:"Contrast: de",value:"de (common nouns)",examples:[{nl:"De trein rijdt op het spoor.",en:"The train runs on the track."},{nl:"De wereld werd kleiner.",en:"The world became smaller."}]}
  ],
  synonyms:[],antonyms:[],
  examples:[{nl:"Het spoor werd in 1854 aangelegd.",en:"The track was laid in 1854."},{nl:"Het station staat nog altijd op het Statieplein.",en:"The station still stands on the station square."}]
},

"spoor":{pron:"[spoːr]",type:"noun",typeClass:"tag-noun",
  meaning:"track / railway / rail / trace / clue",
  root:"Old Germanic root meaning 'footprint' or 'trace'. Related to English <i>spoor</i> (animal track). In modern Dutch also the railway track. The plural <i>sporen</i> can mean both rail tracks and traces/clues.",
  storyQuote:S1,
  forms:[
    {label:"Singular (het)",value:"het spoor",examples:[{nl:"De trein rijdt op het spoor.",en:"The train runs on the track."},{nl:"Het spoor loopt van Gent naar Brussel.",en:"The track runs from Ghent to Brussels."}]},
    {label:"Plural",value:"de sporen",examples:[{nl:"De speurders volgden de sporen.",en:"The detectives followed the traces/clues."},{nl:"Er zijn twee sporen in dit station.",en:"There are two tracks at this station."}]},
    {label:"Compound",value:"de spoorweg (railway)",examples:[{nl:"Het spoorwegnet werd in de 19e eeuw uitgebreid.",en:"The railway network was expanded in the 19th century."},{nl:"De spoorweg verbindt steden met het platteland.",en:"The railway connects cities with the countryside."}]},
    {label:"Compound",value:"de spoorlijn (rail line)",examples:[{nl:"De spoorlijn Gent–Brussel is erg druk.",en:"The Ghent–Brussels rail line is very busy."},{nl:"Ze bouwden een nieuwe spoorlijn door de bergen.",en:"They built a new rail line through the mountains."}]},
    {label:"Related verb",value:"opsporen (to track down)",examples:[{nl:"De hond spoorde het wild op in het bos.",en:"The dog tracked down the game in the forest."},{nl:"De onderzoekers spoorden de oorzaak op.",en:"The researchers tracked down the cause."}]}
  ],
  synonyms:[{word:"de rails",examples:[{nl:"De rails zijn beschadigd door roest.",en:"The rails are damaged by rust."},{nl:"De werklieden legden nieuwe rails.",en:"The workers laid new rails."}]},{word:"de spoorbaan (railway track)",examples:[{nl:"De spoorbaan loopt langs het kanaal.",en:"The railway track runs along the canal."},{nl:"Er wordt gewerkt aan de spoorbaan.",en:"Work is being done on the railway track."}]}],
  antonyms:[],
  examples:[{nl:"Lede werd via het spoor verbonden met Gent.",en:"Lede was connected to Ghent via the railway."},{nl:"De politie vond geen spoor van de dader.",en:"The police found no trace of the perpetrator."}]
},

"verbonden":{pron:"[vərˈbɔndə(n)]",type:"verb",typeClass:"tag-verb",
  meaning:"connected / linked / joined (past participle of 'verbinden')",
  root:"Root: <b>binden</b> (to bind/tie), prefix <i>ver-</i>. Past participle of <b>verbinden</b> (to connect). Related to English <i>bind</i>, German <i>verbinden</i>. <i>werd verbonden</i> = was connected (passive).",
  storyQuote:S1,
  forms:[
    {label:"Infinitive",value:"verbinden",examples:[{nl:"Ze wilden de twee steden verbinden.",en:"They wanted to connect the two cities."},{nl:"De snelweg verbindt noord en zuid.",en:"The motorway connects north and south."}]},
    {label:"Present (ik / hij)",value:"verbind / verbindt",examples:[{nl:"Ik verbind u door met de klantendienst.",en:"I'm putting you through to customer service."},{nl:"Ze verbindt de draden zorgvuldig.",en:"She connects the wires carefully."}]},
    {label:"Past (hij/zij)",value:"verbond",examples:[{nl:"Het spoor verbond het dorp met de stad.",en:"The railway connected the village to the city."},{nl:"De brug verbond de twee oevers.",en:"The bridge connected the two banks."}]},
    {label:"Past participle",value:"verbonden",examples:[{nl:"De stad is via een kanaal verbonden met de haven.",en:"The city is connected to the port via a canal."},{nl:"Lede werd in 1854 verbonden met Gent.",en:"Lede was connected to Ghent in 1854."}]},
    {label:"Noun",value:"de verbinding (connection)",examples:[{nl:"De internetverbinding is traag vandaag.",en:"The internet connection is slow today."},{nl:"Er is een rechtstreekse treinverbinding.",en:"There is a direct train connection."}]}
  ],
  synonyms:[{word:"gekoppeld (coupled)",examples:[{nl:"De twee wagons zijn aan elkaar gekoppeld.",en:"The two carriages are coupled together."},{nl:"Het systeem is gekoppeld aan de databank.",en:"The system is linked to the database."}]},{word:"gelinkt (linked)",examples:[{nl:"De twee artikels zijn gelinkt in het rapport.",en:"The two articles are linked in the report."},{nl:"Ze zijn gelinkt via een gedeeld netwerk.",en:"They are linked via a shared network."}]}],
  antonyms:[{word:"losgekoppeld (disconnected)",examples:[{nl:"De wagon is losgekoppeld van de locomotief.",en:"The carriage is disconnected from the locomotive."},{nl:"Na de storm was de stroom losgekoppeld.",en:"After the storm the electricity was disconnected."}]},{word:"verbroken (broken off)",examples:[{nl:"De verbinding is verbroken.",en:"The connection has been broken."},{nl:"Ze heeft de relatie verbroken.",en:"She broke off the relationship."}]}],
  examples:[{nl:"Lede werd vanaf 1854 via het spoor verbonden met Gent en Brussel.",en:"From 1854 Lede was connected to Ghent and Brussels via the railway."},{nl:"Ze voelen zich verbonden met hun stad.",en:"They feel connected to their town."}]
},

"met":{pron:"[mɛt]",type:"prep",typeClass:"tag-prep",
  meaning:"with / by means of",
  root:"Old Dutch <i>met</i>, Germanic root. Related to English <i>mid-</i> (as in <i>midwife</i>) and German <i>mit</i>. One of the most frequent words in Dutch.",
  storyQuote:S1,
  forms:[
    {label:"Accompaniment",value:"met (together with)",examples:[{nl:"Ze reisde met haar zus.",en:"She travelled with her sister."},{nl:"Kom met ons mee!",en:"Come along with us!"}]},
    {label:"Means",value:"met (by means of)",examples:[{nl:"Ze reisden met de trein.",en:"They travelled by train."},{nl:"Hij schreef met een pen.",en:"He wrote with a pen."}]},
    {label:"Related",value:"mee (along — separable particle)",examples:[{nl:"Kom mee naar het station.",en:"Come along to the station."},{nl:"Ze nam haar kinderen mee.",en:"She took her children along."}]}
  ],
  synonyms:[{word:"samen met (together with)",examples:[{nl:"Samen met zijn collega's bouwde hij het station.",en:"Together with his colleagues he built the station."},{nl:"Ze werkte samen met de onderzoekers.",en:"She worked together with the researchers."}]}],
  antonyms:[{word:"zonder (without)",examples:[{nl:"Ze reisde zonder bagage.",en:"She travelled without luggage."},{nl:"Zonder trein was het veel moeilijker.",en:"Without the train it was much harder."}]}],
  examples:[{nl:"Lede werd verbonden met Gent en Brussel.",en:"Lede was connected with Ghent and Brussels."},{nl:"Ze gaan met de trein naar Brussel.",en:"They go to Brussels by train."}]
},

"Gent":{pron:"[ɣɛnt]",type:"noun (proper)",typeClass:"tag-noun",
  meaning:"Ghent — the capital city of East Flanders, Belgium",
  root:"Celtic/Latin origin. The Romans called it <i>Ganda</i>, from Celtic for 'confluence' (where rivers meet). Ghent lies where the Scheldt (Schelde) and the Lys (Leie) meet.",
  storyQuote:S1,
  forms:[
    {label:"Dutch name",value:"Gent",examples:[{nl:"Gent is een historische stad in België.",en:"Ghent is a historic city in Belgium."},{nl:"De Gentse Feesten zijn heel bekend.",en:"The Ghent Festivities are very well known."}]},
    {label:"Adjective",value:"Gents / Gentse (of Ghent)",examples:[{nl:"Het Gents dialect verschilt van het Brusselse.",en:"The Ghent dialect differs from the Brussels one."},{nl:"Ze sprak met een Gents accent.",en:"She spoke with a Ghent accent."}]},
    {label:"Inhabitants",value:"de Gentenaar(s)",examples:[{nl:"De Gentenaars zijn trots op hun stad.",en:"The people of Ghent are proud of their city."},{nl:"Als echte Gentenaar kent hij elke straat.",en:"As a true Ghent native he knows every street."}]}
  ],
  synonyms:[],antonyms:[],
  examples:[{nl:"Lede ligt op ongeveer 20 km van Gent.",en:"Lede is about 20 km from Ghent."},{nl:"Gent heeft een beroemd middeleeuws stadscentrum.",en:"Ghent has a famous medieval city centre."}]
},

"en":{pron:"[ɛn]",type:"conj",typeClass:"tag-conj",
  meaning:"and",
  root:"Old Dutch <i>ende</i>, Germanic root. Related to German <i>und</i>, English <i>and</i>. A coordinating conjunction: it does <b>not</b> change the word order.",
  storyQuote:S1,
  forms:[
    {label:"Simple conjunction",value:"en (and)",examples:[{nl:"Gent en Brussel zijn grote steden.",en:"Ghent and Brussels are large cities."},{nl:"Ze kocht brood en melk.",en:"She bought bread and milk."}]},
    {label:"Strengthened",value:"en ook (and also)",examples:[{nl:"Er kwamen nieuwe bedrijven, en ook nieuwe mensen.",en:"New companies arrived, and also new people."},{nl:"Ze spreekt Frans en ook een beetje Duits.",en:"She speaks French and also a little German."}]}
  ],
  synonyms:[{word:"alsook (as well as)",examples:[{nl:"Mannen en vrouwen alsook kinderen mochten meerijden.",en:"Men and women as well as children could ride along."},{nl:"Ze nodigt vrienden alsook familie uit.",en:"She invites friends as well as family."}]},{word:"plus",examples:[{nl:"Twee plus drie is vijf.",en:"Two plus three is five."},{nl:"Het station plus de omgeving werden gerenoveerd.",en:"The station plus the surroundings were renovated."}]}],
  antonyms:[{word:"maar (but)",examples:[{nl:"Ze wilden reizen, maar ze hadden geen geld.",en:"They wanted to travel but had no money."},{nl:"Het station is oud maar goed onderhouden.",en:"The station is old but well maintained."}]},{word:"of (or)",examples:[{nl:"Neem je de trein of de bus?",en:"Are you taking the train or the bus?"},{nl:"Gent of Brussel — welke stad heb je liever?",en:"Ghent or Brussels — which city do you prefer?"}]}],
  examples:[{nl:"Gent en Brussel werden via het spoor verbonden.",en:"Ghent and Brussels were connected via the railway."},{nl:"Over kostuums en hemden, over zusters en internaatsmeisjes.",en:"About suits and shirts, about nuns and boarding-school girls."}]
},

"de":{pron:"[də]",type:"article",typeClass:"tag-art",
  meaning:"the (common-gender article; all plurals)",
  root:"Old Dutch <i>de</i>. Dutch has two grammatical genders: <i>de</i> (common, ~75% of nouns) and <i>het</i> (neuter, ~25%). <b>All plurals take de</b>: het station → de stations.",
  storyQuote:S2,
  forms:[
    {label:"Common gender",value:"de (most nouns)",examples:[{nl:"De trein vertrok op tijd.",en:"The train departed on time."},{nl:"De wereld werd kleiner.",en:"The world became smaller."}]},
    {label:"Contrast: het",value:"het (neuter nouns)",examples:[{nl:"Het station staat op het Statieplein.",en:"The station stands on the station square."},{nl:"Het spoor loopt door Lede.",en:"The track runs through Lede."}]},
    {label:"All plurals",value:"de (all plurals)",examples:[{nl:"De treinen rijden op tijd.",en:"The trains run on time."},{nl:"De hemden zijn van linnen.",en:"The shirts are made of linen."}]}
  ],
  synonyms:[],antonyms:[],
  examples:[{nl:"De eerste stoomlocomotieven reden in 1854.",en:"The first steam locomotives ran in 1854."},{nl:"De wereld werd een stukje kleiner.",en:"The world became a little smaller."}]
},

"eerste":{pron:"[ˈeːrstə]",type:"adj (ordinal)",typeClass:"tag-adj",
  meaning:"first",
  root:"From <b>eerst</b> (first), originally a superlative of an old word for 'early' (compare <i>eer</i>, 'before'). Related to German <i>erst</i>, archaic English <i>erst</i> (formerly).",
  storyQuote:S2,
  forms:[
    {label:"Ordinal",value:"eerste (first)",examples:[{nl:"De eerste trein reed in 1854.",en:"The first train ran in 1854."},{nl:"Ze was de eerste vrouwelijke burgemeester.",en:"She was the first female mayor."}]},
    {label:"Adverb",value:"eerst (first / firstly)",examples:[{nl:"Eerst moet je het station vinden.",en:"First you have to find the station."},{nl:"Ze aten eerst en gingen daarna wandelen.",en:"They ate first and then went for a walk."}]},
    {label:"Related",value:"ten eerste (first of all)",examples:[{nl:"Ten eerste is het goedkoper.",en:"First of all, it is cheaper."},{nl:"Ten eerste was er geen water, ten tweede geen eten.",en:"Firstly there was no water, secondly no food."}]}
  ],
  synonyms:[{word:"voorste (frontmost)",examples:[{nl:"De voorste wagon is voor eerste klas.",en:"The front carriage is for first class."},{nl:"Neem een stoel op de voorste rij.",en:"Take a seat in the front row."}]}],
  antonyms:[{word:"laatste (last)",examples:[{nl:"De laatste trein vertrekt om middernacht.",en:"The last train departs at midnight."},{nl:"Ze kwamen als laatste aan.",en:"They arrived last."}]}],
  examples:[{nl:"De eerste stoomlocomotieven denderden door Lede.",en:"The first steam locomotives thundered through Lede."},{nl:"Het was de eerste keer dat ze met de trein reisde.",en:"It was the first time she travelled by train."}]
},

"stoom":{pron:"[stoːm]",type:"noun",typeClass:"tag-noun",
  meaning:"steam — in the sign: stoomlocomotieven (steam locomotives)",
  root:"Old Dutch/Germanic <i>stoom</i>, same word as English <i>steam</i>. The Industrial Revolution made it essential: <b>stoom</b> + <b>locomotief</b> → <i>de stoomlocomotief</i>, plural <i>stoomlocomotieven</i> (f → v before -en).",
  storyQuote:S2,
  forms:[
    {label:"Singular (de)",value:"de stoom",examples:[{nl:"Er stijgt stoom op uit de pot.",en:"Steam rises from the pot."},{nl:"De stoom dreef de machines aan.",en:"The steam powered the machines."}]},
    {label:"Compound",value:"de stoomlocomotief — stoomlocomotieven",examples:[{nl:"De stoomlocomotief floot luid in het station.",en:"The steam locomotive whistled loudly in the station."},{nl:"Stoomlocomotieven werden vervangen door dieseltreinen.",en:"Steam locomotives were replaced by diesel trains."}]},
    {label:"Compound",value:"de stoomboot (steamboat)",examples:[{nl:"De stoomboot voer over de rivier.",en:"The steamboat sailed across the river."},{nl:"In de 19e eeuw verving de stoomboot de zeilschepen.",en:"In the 19th century the steamboat replaced sailing ships."}]},
    {label:"Compound",value:"de stoomkracht (steam power)",examples:[{nl:"Stoomkracht dreef de industriële revolutie aan.",en:"Steam power drove the industrial revolution."},{nl:"Fabrieken gebruikten stoomkracht om machines te laten draaien.",en:"Factories used steam power to run machines."}]}
  ],
  synonyms:[{word:"de damp (vapour)",examples:[{nl:"Er steeg damp op uit het hete bad.",en:"Vapour rose from the hot bath."},{nl:"Er hing een dikke damp boven de fabriek.",en:"A thick vapour hung over the factory."}]},{word:"de waterdamp (water vapour)",examples:[{nl:"Waterdamp is water in gasvorm.",en:"Water vapour is water in gas form."},{nl:"Er zit veel waterdamp in de lucht.",en:"There is a lot of water vapour in the air."}]}],
  antonyms:[{word:"het ijs (ice)",examples:[{nl:"IJs smelt bij nul graden.",en:"Ice melts at zero degrees."},{nl:"In de winter lag er ijs op de sporen.",en:"In winter there was ice on the tracks."}]}],
  examples:[{nl:"De stoomlocomotieven denderden door het landelijke Lede.",en:"The steam locomotives thundered through rural Lede."},{nl:"In de 19e eeuw dreef stoom de industrie aan.",en:"In the 19th century, steam powered industry."}]
},

"denderden":{pron:"[ˈdɛndərdə(n)]",type:"verb",typeClass:"tag-verb",
  meaning:"thundered / rumbled (past tense plural of 'denderen')",
  root:"From <b>denderen</b>, an expressive, sound-imitating verb for a loud rumbling. Related to <i>donder</i> (thunder). It beautifully describes the noise of the early locomotives.",
  storyQuote:S2,
  forms:[
    {label:"Infinitive",value:"denderen",examples:[{nl:"Je hoort de treinen door de tunnel denderen.",en:"You hear the trains thundering through the tunnel."},{nl:"Zware vrachtwagens denderen over de brug.",en:"Heavy lorries thunder over the bridge."}]},
    {label:"Present (hij)",value:"dendert",examples:[{nl:"De trein dendert door het dorp.",en:"The train thunders through the village."},{nl:"Het onweer dendert in de verte.",en:"The thunderstorm rumbles in the distance."}]},
    {label:"Past (hij — zij)",value:"denderde — denderden",examples:[{nl:"De locomotieven denderden door het landschap.",en:"The locomotives thundered through the landscape."},{nl:"De vrachtwagen denderde over de brug.",en:"The lorry thundered over the bridge."}]},
    {label:"Related",value:"de donder (thunder)",examples:[{nl:"Na de bliksem hoorden we de donder.",en:"After the lightning we heard the thunder."},{nl:"Het donderde de hele nacht.",en:"It thundered all night."}]}
  ],
  synonyms:[{word:"raasde (raced / roared)",examples:[{nl:"De storm raasde over de vlakte.",en:"The storm raged across the plain."},{nl:"De trein raasde langs het perron.",en:"The train roared past the platform."}]},{word:"daverde (rumbled / shook)",examples:[{nl:"De ontploffing daverde door de vallei.",en:"The explosion resounded through the valley."},{nl:"De zaal daverde van het applaus.",en:"The hall shook with applause."}]}],
  antonyms:[{word:"gleed (glided)",examples:[{nl:"De moderne trein gleed stil voorbij.",en:"The modern train glided quietly past."},{nl:"Het schip gleed over het kalme water.",en:"The ship glided over the calm water."}]}],
  examples:[{nl:"De eerste stoomlocomotieven denderden doorheen het landelijke Lede.",en:"The first steam locomotives thundered through rural Lede."},{nl:"Het vrachtverkeer denderde dag en nacht over de weg.",en:"The freight traffic thundered along the road day and night."}]
},

"doorheen":{pron:"[doːrˈɦeːn]",type:"prep",typeClass:"tag-prep",
  meaning:"through (typical of Belgian Dutch)",
  root:"Compound: <b>door</b> (through) + <b>heen</b> (away/past). Characteristic of Flemish/Belgian Dutch, where it is often used before the noun. In the Netherlands people mostly just say <i>door</i>.",
  storyQuote:S2,
  forms:[
    {label:"Flemish",value:"doorheen (through)",examples:[{nl:"De trein reed doorheen het dorp.",en:"The train rode through the village."},{nl:"Ze liep doorheen het park.",en:"She walked through the park."}]},
    {label:"Netherlands",value:"door (through)",examples:[{nl:"De trein reed door het dorp.",en:"The train rode through the village."},{nl:"Loop maar door de gang.",en:"Just walk through the hallway."}]},
    {label:"Related",value:"erdoorheen (through it)",examples:[{nl:"Er is een tunnel; de trein rijdt erdoorheen.",en:"There's a tunnel; the train goes through it."},{nl:"Ze wrong zich erdoorheen.",en:"She squeezed her way through it."}]}
  ],
  synonyms:[{word:"door (through)",examples:[{nl:"De zon schijnt door het raam.",en:"The sun shines through the window."},{nl:"Ze liepen door de stad.",en:"They walked through the city."}]}],
  antonyms:[{word:"langs (past / along)",examples:[{nl:"De trein reed langs het station zonder te stoppen.",en:"The train went past the station without stopping."},{nl:"Ze liepen langs de rivier.",en:"They walked along the river."}]}],
  examples:[{nl:"De stoomlocomotieven denderden doorheen het voorheen landelijke Lede.",en:"The steam locomotives thundered through what was formerly rural Lede."},{nl:"De weg loopt doorheen het bos.",en:"The road runs through the forest."}]
},

"voorheen":{pron:"[ˈvoːrɦeːn]",type:"adv",typeClass:"tag-adv",
  meaning:"formerly / previously",
  root:"Compound: <b>voor</b> (before) + <b>heen</b> (away/past) = 'before this point in time'. A somewhat formal word, typical of historical or official texts. Everyday Dutch: <i>vroeger</i>.",
  storyQuote:S2,
  forms:[
    {label:"Adverb",value:"voorheen (formerly)",examples:[{nl:"Voorheen was dit een landelijk gebied.",en:"Formerly this was a rural area."},{nl:"De voorheen kleine gemeente groeide sterk.",en:"The formerly small municipality grew strongly."}]},
    {label:"Everyday word",value:"vroeger (in the past)",examples:[{nl:"Vroeger was er geen spoorweg in Lede.",en:"In the past there was no railway in Lede."},{nl:"Vroeger reisden mensen met paard en kar.",en:"In the past people travelled by horse and cart."}]}
  ],
  synonyms:[{word:"vroeger (in the past)",examples:[{nl:"Vroeger was reizen langzamer.",en:"In the past, travel was slower."},{nl:"Vroeger moesten mensen te voet gaan.",en:"In the past, people had to go on foot."}]},{word:"eerder (earlier / previously)",examples:[{nl:"Eerder was dit gebied onbebouwd.",en:"Earlier this area was undeveloped."},{nl:"Ze had eerder in Gent gewoond.",en:"She had previously lived in Ghent."}]}],
  antonyms:[{word:"tegenwoordig (nowadays)",examples:[{nl:"Tegenwoordig reist iedereen met de auto.",en:"Nowadays everyone travels by car."},{nl:"Tegenwoordig zijn er hogesnelheidstreinen.",en:"Nowadays there are high-speed trains."}]},{word:"later (later)",examples:[{nl:"Later werd het gebied geïndustrialiseerd.",en:"Later the area was industrialised."},{nl:"Later kwamen er ook auto's en vliegtuigen.",en:"Later cars and aeroplanes also came."}]}],
  examples:[{nl:"De stoomlocomotieven reden doorheen het voorheen landelijke Lede.",en:"The steam locomotives ran through what was formerly rural Lede."},{nl:"Voorheen was de reis naar Brussel een hele onderneming.",en:"Formerly the journey to Brussels was quite an undertaking."}]
},

"landelijke":{pron:"[ˈlɑndələkə]",type:"adj",typeClass:"tag-adj",
  meaning:"rural / country(side) — also: national",
  root:"From <b>land</b> (land/country) + suffix <b>-elijk</b>. Related to German <i>ländlich</i>. <i>Landelijk</i> can mean both 'rural' and 'national' — context decides! Here: <i>het voorheen landelijke Lede</i> = Lede, which used to be rural.",
  storyQuote:S2,
  forms:[
    {label:"Base",value:"landelijk",examples:[{nl:"Het gebied was landelijk en rustig.",en:"The area was rural and quiet."},{nl:"Er kwam een landelijke campagne.",en:"A national campaign was launched."}]},
    {label:"Inflected",value:"landelijke (before a noun / after het)",examples:[{nl:"Lede was voorheen een landelijke gemeente.",en:"Lede was formerly a rural municipality."},{nl:"De landelijke overheid besliste om te investeren.",en:"The national government decided to invest."}]},
    {label:"Noun",value:"het platteland (countryside)",examples:[{nl:"Ze verhuisde van de stad naar het platteland.",en:"She moved from the city to the countryside."},{nl:"Op het platteland is de lucht frisser.",en:"In the countryside the air is fresher."}]},
    {label:"Related",value:"het land (country / land)",examples:[{nl:"Ze reisden door het land.",en:"They travelled through the country."},{nl:"Het land is groot en mooi.",en:"The country is large and beautiful."}]}
  ],
  synonyms:[{word:"ruraal (rural)",examples:[{nl:"Het rurale gebied werd getroffen door de droogte.",en:"The rural area was hit by the drought."},{nl:"Ze woont in een rurale gemeente.",en:"She lives in a rural municipality."}]},{word:"agrarisch (agricultural)",examples:[{nl:"Lede had vroeger een agrarisch karakter.",en:"Lede formerly had an agricultural character."},{nl:"Ze werkte in de agrarische sector.",en:"She worked in the agricultural sector."}]}],
  antonyms:[{word:"stedelijk (urban)",examples:[{nl:"In stedelijke gebieden zijn er meer treinen.",en:"In urban areas there are more trains."},{nl:"Ze woont liever stedelijk.",en:"She prefers urban living."}]},{word:"industrieel (industrial)",examples:[{nl:"Lede werd later een industrieel centrum.",en:"Lede later became an industrial centre."},{nl:"De industriële revolutie veranderde alles.",en:"The industrial revolution changed everything."}]}],
  examples:[{nl:"De stoomlocomotieven reden doorheen het voorheen landelijke Lede.",en:"The steam locomotives ran through what was formerly rural Lede."},{nl:"Het landelijke gebied veranderde snel door de komst van de trein.",en:"The rural area changed rapidly with the arrival of the train."}]
},

"naast":{pron:"[naːst]",type:"prep",typeClass:"tag-prep",
  meaning:"next to / beside — also: in addition to, besides",
  root:"Old Dutch <i>naast</i>, superlative of <i>na</i> (near) — 'the nearest'. Related to German <i>nächst</i> and English <i>next</i>. Means both physical closeness and 'in addition to' (as on the sign).",
  storyQuote:S3,
  forms:[
    {label:"Physical",value:"naast (next to)",examples:[{nl:"Ze ging naast hem zitten.",en:"She sat down next to him."},{nl:"Naast het station staat een café.",en:"Next to the station there is a café."}]},
    {label:"Additive",value:"naast (in addition to)",examples:[{nl:"Naast een station kwamen er ook winkels.",en:"Besides a station, shops also appeared."},{nl:"Naast zijn werk zorgt hij voor zijn kinderen.",en:"In addition to his work, he cares for his children."}]},
    {label:"Related",value:"naastgelegen (adjacent)",examples:[{nl:"Het naastgelegen gebouw is een museum.",en:"The adjacent building is a museum."},{nl:"De naastgelegen gemeente is Erpe-Mere.",en:"The neighbouring municipality is Erpe-Mere."}]},
    {label:"Related",value:"nabij (near)",examples:[{nl:"Het station ligt nabij de markt.",en:"The station is near the market."},{nl:"In de nabije toekomst komen er nieuwe treinen.",en:"In the near future new trains will come."}]}
  ],
  synonyms:[{word:"bij (at / near / with)",examples:[{nl:"Ik wacht bij het station.",en:"I'll wait at the station."},{nl:"Ze woont bij haar ouders.",en:"She lives with her parents."}]},{word:"behalve / buiten (besides)",examples:[{nl:"Buiten het station was er niets in het dorp.",en:"Besides the station there was nothing in the village."},{nl:"Behalve treinen kwamen er ook fabrieken.",en:"Besides trains, factories came too."}]}],
  antonyms:[{word:"tegenover (opposite)",examples:[{nl:"Het café ligt tegenover het station.",en:"The café is opposite the station."},{nl:"Ze zaten tegenover elkaar in de trein.",en:"They sat opposite each other on the train."}]},{word:"ver van (far from)",examples:[{nl:"Het station ligt ver van het centrum.",en:"The station is far from the centre."},{nl:"Gent ligt niet ver van Lede.",en:"Ghent is not far from Lede."}]}],
  examples:[{nl:"Naast een nieuw station verschenen ook nieuwe ondernemingen.",en:"Besides a new station, new businesses also appeared."},{nl:"Ze woont naast een bakkerij.",en:"She lives next to a bakery."}]
},

"een":{pron:"[ən] / [eːn]",type:"article",typeClass:"tag-art",
  meaning:"a / an (indefinite article) — stressed één = one",
  root:"Old Dutch <i>een</i>, Germanic root. Related to English <i>one</i> and <i>a/an</i>, German <i>ein</i>. Unstressed it is the article 'a' [ən]; stressed it is the number 'one', written <i>één</i> when needed for clarity.",
  storyQuote:S4,
  forms:[
    {label:"Article",value:"een (a / an)",examples:[{nl:"Er is een nieuw station.",en:"There is a new station."},{nl:"Ze nam een trein naar Brussel.",en:"She took a train to Brussels."}]},
    {label:"Numeral",value:"één (one)",examples:[{nl:"Er is maar één station in Lede.",en:"There is only one station in Lede."},{nl:"Eén ding is zeker: de trein veranderde alles.",en:"One thing is certain: the train changed everything."}]},
    {label:"Pronoun",value:"er één (one of them)",examples:[{nl:"Er is er maar één.",en:"There is only one."},{nl:"Heb je er een voor mij?",en:"Do you have one for me?"}]}
  ],
  synonyms:[],
  antonyms:[{word:"geen (no / not a)",examples:[{nl:"Er is geen station in dat dorp.",en:"There is no station in that village."},{nl:"Ze heeft geen geld voor een treinticket.",en:"She has no money for a train ticket."}]}],
  examples:[{nl:"Naast een nieuw station verschenen ook nieuwe ondernemingen.",en:"Besides a new station, new businesses also appeared."},{nl:"Een stoomlocomotief was een indrukwekkende machine.",en:"A steam locomotive was an impressive machine."}]
},

"nieuw":{pron:"[niu̯]",type:"adj",typeClass:"tag-adj",
  meaning:"new",
  root:"Old Dutch <i>niuwe</i>, Germanic root. Related to English <i>new</i>, German <i>neu</i>, Latin <i>novus</i>. No <b>-e</b> in <i>een nieuw station</i>: after <i>een</i>, het-words keep the adjective bare.",
  storyQuote:S3,
  forms:[
    {label:"Uninflected",value:"nieuw (een nieuw station)",examples:[{nl:"Het gebouw is nieuw.",en:"The building is new."},{nl:"Ze kregen een nieuw station.",en:"They got a new station."}]},
    {label:"Inflected",value:"nieuwe",examples:[{nl:"Er is een nieuwe stoomlocomotief aangekomen.",en:"A new steam locomotive has arrived."},{nl:"Ze kochten een nieuwe woning naast het station.",en:"They bought a new house next to the station."}]},
    {label:"Comparative",value:"nieuwer",examples:[{nl:"Dit station is nieuwer dan het andere.",en:"This station is newer than the other one."},{nl:"Ze heeft een nieuwere gsm dan ik.",en:"She has a newer phone than me."}]},
    {label:"Superlative",value:"nieuwst(e)",examples:[{nl:"Dit is het nieuwste station van de lijn.",en:"This is the newest station on the line."},{nl:"Wat is het nieuwste nieuws?",en:"What is the latest news?"}]},
    {label:"Noun",value:"het nieuws (news)",examples:[{nl:"Heb je het nieuws gehoord?",en:"Did you hear the news?"},{nl:"Het nieuws over de spoorlijn verraste iedereen.",en:"The news about the railway line surprised everyone."}]},
    {label:"Verb",value:"vernieuwen (to renew)",examples:[{nl:"Ze vernieuwden het stationsgebouw.",en:"They renovated the station building."},{nl:"De sporen werden volledig vernieuwd.",en:"The tracks were completely renewed."}]}
  ],
  synonyms:[{word:"vers (fresh)",examples:[{nl:"Vers brood smaakt het best.",en:"Fresh bread tastes best."},{nl:"Ze droeg verse kleren.",en:"She wore fresh clothes."}]},{word:"recent (recent)",examples:[{nl:"Dat is een recente ontwikkeling.",en:"That is a recent development."},{nl:"Ze las het meest recente rapport.",en:"She read the most recent report."}]}],
  antonyms:[{word:"oud (old)",examples:[{nl:"Het oude stationsgebouw is een monument.",en:"The old station building is a monument."},{nl:"Ze hield van oude treinen.",en:"She loved old trains."}]},{word:"verouderd (outdated)",examples:[{nl:"De stoomlocomotieven raakten verouderd.",en:"The steam locomotives became outdated."},{nl:"Het systeem is verouderd.",en:"The system is outdated."}]}],
  examples:[{nl:"Naast een nieuw station verschenen ook nieuwe ondernemingen.",en:"Besides a new station, new businesses also appeared."},{nl:"De trein bracht een nieuw tijdperk voor Lede.",en:"The train brought a new era for Lede."}]
},

"station":{pron:"[staˈʃɔn]",type:"noun",typeClass:"tag-noun",
  meaning:"(railway) station",
  root:"Borrowed from French <i>station</i>, from Latin <i>statio</i> (a standing place, a post). Same root as static, status, state. In Flemish everyday speech also <b>de statie</b> — hence the <i>Statieplein</i> in Lede.",
  storyQuote:S3,
  forms:[
    {label:"Singular (het)",value:"het station",examples:[{nl:"Het station van Lede dateert van 1854.",en:"Lede station dates from 1854."},{nl:"Ik wacht op je aan het station.",en:"I'll wait for you at the station."}]},
    {label:"Plural",value:"de stations",examples:[{nl:"Er zijn twee stations in deze stad.",en:"There are two stations in this city."},{nl:"De stations worden gerenoveerd.",en:"The stations are being renovated."}]},
    {label:"Flemish variant",value:"de statie",examples:[{nl:"Ze wacht aan de statie.",en:"She's waiting at the station. (Flemish)"},{nl:"Breng me naar de statie, alsjeblieft.",en:"Take me to the station, please. (Flemish)"}]},
    {label:"Compound",value:"het stationsgebouw",examples:[{nl:"Het stationsgebouw is prachtig gerestaureerd.",en:"The station building is beautifully restored."},{nl:"Ze spraken af in het stationsgebouw.",en:"They met in the station building."}]},
    {label:"Compound",value:"het stationsplein (station square)",examples:[{nl:"Op het stationsplein wachten mensen.",en:"People are waiting on the station square."},{nl:"De foto toont het stationsplein van Lede.",en:"The photo shows Lede's station square."}]}
  ],
  synonyms:[{word:"de statie (Flemish)",examples:[{nl:"De statie van Gent is groot.",en:"The Ghent station is large."},{nl:"Ze gingen naar de statie.",en:"They went to the station."}]},{word:"het treinstation",examples:[{nl:"Het treinstation is tien minuten lopen.",en:"The train station is ten minutes' walk."},{nl:"Het treinstation werd gerenoveerd.",en:"The train station was renovated."}]}],
  antonyms:[{word:"de bestemming (destination)",examples:[{nl:"Wat is uw bestemming vandaag?",en:"What is your destination today?"},{nl:"Brussel was de bestemming van de eerste trein.",en:"Brussels was the destination of the first train."}]}],
  examples:[{nl:"Naast een nieuw station verschenen ook nieuwe ondernemingen.",en:"Besides a new station, new businesses also appeared."},{nl:"Het station van Lede staat aan het Statieplein.",en:"Lede station is on the station square."}]
},

"verschenen":{pron:"[vərˈsxeːnə(n)]",type:"verb",typeClass:"tag-verb",
  meaning:"appeared / emerged (past tense plural of 'verschijnen')",
  root:"From <b>verschijnen</b> (to appear): prefix <i>ver-</i> + <i>schijnen</i> (to shine/seem). Same root as <i>schijn</i> (appearance). Related to German <i>erscheinen</i>. Irregular: verschijnen – verscheen – verschenen.",
  storyQuote:S3,
  forms:[
    {label:"Infinitive",value:"verschijnen",examples:[{nl:"De zon verschijnt achter de wolken.",en:"The sun appears from behind the clouds."},{nl:"Er verschijnen nieuwe bedrijven in de stad.",en:"New businesses are appearing in the city."}]},
    {label:"Present (hij)",value:"verschijnt",examples:[{nl:"Het nieuwe boek verschijnt volgende maand.",en:"The new book comes out next month."},{nl:"Ze verschijnt altijd op tijd.",en:"She always shows up on time."}]},
    {label:"Past (hij — zij)",value:"verscheen — verschenen",examples:[{nl:"Er verschenen nieuwe ondernemingen langs het spoor.",en:"New businesses appeared along the railway."},{nl:"Hij verscheen laat op het feest.",en:"He turned up late at the party."}]},
    {label:"Perfect",value:"is verschenen",examples:[{nl:"Het boek is vorig jaar verschenen.",en:"The book came out last year."},{nl:"Er is een nieuwe winkel verschenen.",en:"A new shop has appeared."}]},
    {label:"Noun",value:"de verschijning (appearance)",examples:[{nl:"Het was een vreemde verschijning.",en:"It was a strange apparition."},{nl:"Zijn verschijning verraste iedereen.",en:"His appearance surprised everyone."}]}
  ],
  synonyms:[{word:"opkomen (to arise)",examples:[{nl:"Er kwamen nieuwe ideeën op.",en:"New ideas came up."},{nl:"Tijdens de bouw kwamen er problemen op.",en:"Problems arose during the construction."}]},{word:"opduiken (to pop up)",examples:[{nl:"Overal doken nieuwe cafés op.",en:"New cafés popped up everywhere."},{nl:"Er doken geruchten op over het nieuwe station.",en:"Rumours popped up about the new station."}]}],
  antonyms:[{word:"verdwijnen (to disappear)",examples:[{nl:"De oude fabrieken zijn verdwenen.",en:"The old factories have disappeared."},{nl:"Ze verdween in de menigte.",en:"She disappeared into the crowd."}]}],
  examples:[{nl:"Naast een nieuw station verschenen ook nieuwe ondernemingen.",en:"Besides a new station, new businesses also appeared."},{nl:"Er verschenen reizigers op het perron.",en:"Travellers appeared on the platform."}]
},

"ook":{pron:"[oːk]",type:"adv",typeClass:"tag-adv",
  meaning:"also / too / as well",
  root:"Old Dutch <i>ooc</i>, Germanic root. Related to German <i>auch</i>, archaic English <i>eke</i> (also). One of the most common adverbs in Dutch; it usually comes right after the conjugated verb.",
  storyQuote:S3,
  forms:[
    {label:"Adverb",value:"ook (also / too)",examples:[{nl:"Er verschenen ook nieuwe winkels.",en:"New shops also appeared."},{nl:"Ik ga ook mee.",en:"I'm coming along too."}]},
    {label:"Strengthened",value:"ook nog (on top of that)",examples:[{nl:"Ze sprak ook nog Duits.",en:"She also spoke German on top of that."},{nl:"Ze brachten ook nog bloemen mee.",en:"They brought flowers as well."}]},
    {label:"In questions",value:"ook alweer (again)",examples:[{nl:"Hoe heet hij ook alweer?",en:"What's his name again?"},{nl:"Wanneer vertrekt de trein ook alweer?",en:"When does the train leave again?"}]}
  ],
  synonyms:[{word:"eveneens (likewise)",examples:[{nl:"De pendelaars kwamen eveneens in groten getale.",en:"The commuters likewise came in large numbers."},{nl:"Ze sprak eveneens voor de groep.",en:"She likewise spoke to the group."}]},{word:"tevens (also, furthermore)",examples:[{nl:"Ze was tevens de eerste vrouwelijke ondernemer.",en:"She was also the first female entrepreneur."},{nl:"Het station is tevens cultureel erfgoed.",en:"The station is also cultural heritage."}]}],
  antonyms:[{word:"ook niet (not … either)",examples:[{nl:"Ik ga ook niet mee.",en:"I'm not coming either."},{nl:"Ze heeft ook niet gereageerd.",en:"She didn't respond either."}]}],
  examples:[{nl:"Naast een nieuw station verschenen ook nieuwe ondernemingen.",en:"Besides a new station, new businesses also appeared."},{nl:"Ze wil ook leren autorijden.",en:"She also wants to learn to drive."}]
},

"nieuwe":{pron:"[ˈniu̯ə]",type:"adj",typeClass:"tag-adj",
  meaning:"new (inflected form of 'nieuw')",
  root:"See <b>nieuw</b>. Dutch adds <b>-e</b> to an adjective before a noun after <i>de/het</i>, before plurals (<i>nieuwe ondernemingen</i>) and before de-words after <i>een</i>. Only <i>een</i> + het-word stays bare: <i>een nieuw station</i>.",
  storyQuote:S3,
  forms:[
    {label:"Inflected",value:"nieuwe",examples:[{nl:"De nieuwe trein is sneller.",en:"The new train is faster."},{nl:"Een nieuwe onderneming opende langs het spoor.",en:"A new business opened along the railway."}]},
    {label:"Predicative",value:"nieuw (after zijn/worden)",examples:[{nl:"Het station is nieuw.",en:"The station is new."},{nl:"De trein is helemaal nieuw.",en:"The train is completely new."}]},
    {label:"Pattern",value:"de/het + adj + -e",examples:[{nl:"Het nieuwe station is prachtig.",en:"The new station is magnificent."},{nl:"De nieuwe spoorlijn is klaar.",en:"The new railway line is ready."}]}
  ],
  synonyms:[{word:"vers (fresh)",examples:[{nl:"Een verse start in een nieuwe stad.",en:"A fresh start in a new city."},{nl:"Verse ideeën zijn welkom.",en:"Fresh ideas are welcome."}]},{word:"modern (modern)",examples:[{nl:"Een moderne locomotief verbruikt minder energie.",en:"A modern locomotive uses less energy."},{nl:"De moderne treinen zijn stiller.",en:"The modern trains are quieter."}]}],
  antonyms:[{word:"oude (old)",examples:[{nl:"De oude stoomlocomotieven zijn vervangen.",en:"The old steam locomotives have been replaced."},{nl:"In het oude stationsgebouw is nu een museum.",en:"There is now a museum in the old station building."}]}],
  examples:[{nl:"Naast het station verschenen ook nieuwe ondernemingen.",en:"Next to the station, new businesses also appeared."},{nl:"De nieuwe spoorlijn veranderde het leven in Lede.",en:"The new railway line changed life in Lede."}]
},

"ondernemingen":{pron:"[ɔndərˈneːmɪŋə(n)]",type:"noun",typeClass:"tag-noun",
  meaning:"enterprises / businesses / ventures",
  root:"From <b>ondernemen</b> (to undertake): <i>onder-</i> (under) + <i>nemen</i> (to take) — exactly like English <i>under-take</i>! Suffix <i>-ing</i> makes a noun, plural <i>-en</i>.",
  storyQuote:S3,
  forms:[
    {label:"Singular (de)",value:"de onderneming",examples:[{nl:"De onderneming groeide snel.",en:"The enterprise grew quickly."},{nl:"Ze leidde de onderneming met succes.",en:"She led the enterprise successfully."}]},
    {label:"Plural",value:"de ondernemingen",examples:[{nl:"Nieuwe ondernemingen openden langs het spoor.",en:"New businesses opened along the railway."},{nl:"De ondernemingen werkten samen.",en:"The businesses worked together."}]},
    {label:"Verb",value:"ondernemen (to undertake)",examples:[{nl:"Ze ondernam een lange reis.",en:"She undertook a long journey."},{nl:"Ze ondernamen actie voor het milieu.",en:"They took action for the environment."}]},
    {label:"Person",value:"de ondernemer",examples:[{nl:"Hij is een succesvolle ondernemer.",en:"He is a successful entrepreneur."},{nl:"De ondernemer investeerde in nieuwe machines.",en:"The entrepreneur invested in new machines."}]},
    {label:"Adjective",value:"ondernemend (enterprising)",examples:[{nl:"Ze is een ondernemende vrouw.",en:"She is an enterprising woman."},{nl:"De streek staat bekend als ondernemend.",en:"The region is known as enterprising."}]}
  ],
  synonyms:[{word:"het bedrijf (company)",examples:[{nl:"Ze werkt bij een groot bedrijf.",en:"She works at a large company."},{nl:"Het bedrijf werd in 1900 opgericht.",en:"The company was founded in 1900."}]},{word:"de zaak (business, shop)",examples:[{nl:"Ze heeft een eigen zaak.",en:"She has her own business."},{nl:"Het is een familiezaak.",en:"It's a family business."}]},{word:"de firma (firm)",examples:[{nl:"De firma bestaat al 100 jaar.",en:"The firm has existed for 100 years."},{nl:"Ze ging bij de firma werken.",en:"She went to work for the firm."}]}],
  antonyms:[{word:"de stilstand (standstill)",examples:[{nl:"Stilstand is achteruitgang.",en:"Standing still is going backwards. (proverb)"},{nl:"De economie kwam tot stilstand.",en:"The economy came to a standstill."}]}],
  examples:[{nl:"Langs het spoor verschenen ook nieuwe ondernemingen.",en:"New businesses also appeared along the railway."},{nl:"De komst van de trein bracht veel nieuwe ondernemingen.",en:"The arrival of the train brought many new businesses."}]
},

"pendelarbeid":{pron:"[ˈpɛndəlˌɑrbɛi̯t]",type:"noun",typeClass:"tag-noun",
  meaning:"commuting (to work)",
  root:"<b>pendel</b> (pendulum, shuttle) + <b>arbeid</b> (work/labour). The image: a pendulum swinging back and forth — daily travel between home and work. <i>Arbeid</i> is related to German <i>Arbeit</i>.",
  storyQuote:S3,
  forms:[
    {label:"Singular (de)",value:"de pendelarbeid",examples:[{nl:"Pendelarbeid werd mogelijk dankzij de trein.",en:"Commuting became possible thanks to the train."},{nl:"Pendelarbeid nam toe tijdens de industriële revolutie.",en:"Commuting increased during the industrial revolution."}]},
    {label:"Verb",value:"pendelen (to commute)",examples:[{nl:"Ze pendelt elke dag van Lede naar Gent.",en:"She commutes every day from Lede to Ghent."},{nl:"Veel mensen pendelen naar de stad.",en:"Many people commute to the city."}]},
    {label:"Person",value:"de pendelaar",examples:[{nl:"De pendelaar neemt altijd de vroege trein.",en:"The commuter always takes the early train."},{nl:"Pendelaars vullen elke ochtend de treinen.",en:"Commuters fill the trains every morning."}]},
    {label:"Related",value:"de arbeid (labour / work)",examples:[{nl:"Arbeid en kapitaal zijn pijlers van de economie.",en:"Labour and capital are pillars of the economy."},{nl:"De arbeid in de fabriek was zwaar.",en:"The work in the factory was hard."}]},
    {label:"Related",value:"de pendel (pendulum / shuttle)",examples:[{nl:"De pendel zwaait regelmatig heen en weer.",en:"The pendulum swings regularly back and forth."},{nl:"Er is een pendeldienst tussen de twee steden.",en:"There is a shuttle service between the two cities."}]}
  ],
  synonyms:[{word:"forensen (to commute, NL)",examples:[{nl:"Veel mensen forensden in de jaren '50.",en:"Many people commuted in the 1950s."},{nl:"Ze forensden dagelijks naar Brussel.",en:"They commuted daily to Brussels."}]},{word:"het woon-werkverkeer",examples:[{nl:"Het woon-werkverkeer is een probleem in grote steden.",en:"Commuter traffic is a problem in large cities."},{nl:"Ze vermijdt het woon-werkverkeer door thuis te werken.",en:"She avoids commuter traffic by working from home."}]}],
  antonyms:[{word:"thuiswerken (working from home)",examples:[{nl:"Thuiswerken werd populairder na de pandemie.",en:"Working from home became more popular after the pandemic."},{nl:"Ze werkt drie dagen per week thuis.",en:"She works from home three days a week."}]}],
  examples:[{nl:"Pendelarbeid werd mogelijk dankzij het nieuwe spoor.",en:"Commuting became possible thanks to the new railway."},{nl:"De trein maakte pendelarbeid voor iedereen mogelijk.",en:"The train made commuting possible for everyone."}]
},

"mogelijk":{pron:"[ˈmoːɣələk]",type:"adj",typeClass:"tag-adj",
  meaning:"possible / feasible — as adverb: possibly",
  root:"From <b>mogen</b> (may / to be allowed) + <b>-lijk</b>. Literally 'may-able'. Related to English <i>may</i> and German <i>möglich</i>. <i>werd mogelijk</i> = became possible.",
  storyQuote:S3,
  forms:[
    {label:"Adjective",value:"mogelijk (possible)",examples:[{nl:"Pendelarbeid werd mogelijk door de trein.",en:"Commuting became possible thanks to the train."},{nl:"Is het mogelijk om vroeger te vertrekken?",en:"Is it possible to leave earlier?"}]},
    {label:"Adverb",value:"mogelijk (possibly)",examples:[{nl:"Ze komt mogelijk morgen aan.",en:"She will possibly arrive tomorrow."},{nl:"Dat is mogelijk het beste idee.",en:"That is possibly the best idea."}]},
    {label:"Noun",value:"de mogelijkheid (possibility)",examples:[{nl:"De trein bood nieuwe mogelijkheden.",en:"The train offered new possibilities."},{nl:"Er zijn verschillende mogelijkheden.",en:"There are several possibilities."}]},
    {label:"Expression",value:"zo veel mogelijk (as much as possible)",examples:[{nl:"Ze probeerde zo veel mogelijk te reizen.",en:"She tried to travel as much as possible."},{nl:"Kom zo snel mogelijk.",en:"Come as quickly as possible."}]}
  ],
  synonyms:[{word:"haalbaar (feasible)",examples:[{nl:"Het plan is haalbaar met de juiste middelen.",en:"The plan is feasible with the right resources."},{nl:"Ze vroeg of het haalbaar was.",en:"She asked whether it was feasible."}]},{word:"uitvoerbaar (doable)",examples:[{nl:"Het project is uitvoerbaar binnen een jaar.",en:"The project can be done within a year."},{nl:"Ze controleerden of het uitvoerbaar was.",en:"They checked whether it was doable."}]}],
  antonyms:[{word:"onmogelijk (impossible)",examples:[{nl:"Zonder trein was pendelen bijna onmogelijk.",en:"Without a train commuting was almost impossible."},{nl:"Het leek onmogelijk, maar het lukte.",en:"It seemed impossible, but it worked."}]}],
  examples:[{nl:"Pendelarbeid werd mogelijk dankzij de nieuwe spoorlijn.",en:"Commuting became possible thanks to the new railway line."},{nl:"De trein maakte het mogelijk om verder van huis te werken.",en:"The train made it possible to work farther from home."}]
},

"goederen":{pron:"[ˈɣudərə(n)]",type:"noun",typeClass:"tag-noun",
  meaning:"goods / merchandise / freight",
  root:"Plural of <b>het goed</b> (property, goods). Same root as English <i>good(s)</i> and German <i>Gut, Güter</i>.",
  storyQuote:S3,
  forms:[
    {label:"Plural (de)",value:"de goederen",examples:[{nl:"Goederen konden sneller vervoerd worden.",en:"Goods could be transported more quickly."},{nl:"De goederen werden in de wagon geladen.",en:"The goods were loaded into the wagon."}]},
    {label:"Singular",value:"het goed (property / goods)",examples:[{nl:"Zijn goed werd gestolen.",en:"His belongings were stolen."},{nl:"Ze beheerde haar goed zorgvuldig.",en:"She managed her property carefully."}]},
    {label:"Compound",value:"de goederentrein (freight train)",examples:[{nl:"De goederentrein vervoerde steenkool.",en:"The freight train carried coal."},{nl:"Goederentreinen rijden ook 's nachts.",en:"Freight trains also run at night."}]},
    {label:"Compound",value:"het goederenvervoer (freight transport)",examples:[{nl:"Het goederenvervoer per spoor neemt toe.",en:"Rail freight transport is increasing."},{nl:"Goederenvervoer over zee is goedkoop.",en:"Sea freight is cheap."}]}
  ],
  synonyms:[{word:"de waren (wares)",examples:[{nl:"De koopman bood zijn waren aan.",en:"The merchant offered his wares."},{nl:"Exotische waren kwamen per schip.",en:"Exotic goods came by ship."}]},{word:"de producten (products)",examples:[{nl:"De fabriek maakte producten voor de export.",en:"The factory made products for export."},{nl:"Landbouwproducten werden per trein vervoerd.",en:"Farm products were transported by train."}]}],
  antonyms:[],
  examples:[{nl:"Goederen en grondstoffen konden makkelijker in- en uitgevoerd worden.",en:"Goods and raw materials could be imported and exported more easily."},{nl:"De trein maakte het vervoer van goederen goedkoper.",en:"The train made transporting goods cheaper."}]
},

"grondstoffen":{pron:"[ˈɣrɔntstɔfə(n)]",type:"noun",typeClass:"tag-noun",
  meaning:"raw materials / natural resources",
  root:"Compound: <b>grond</b> (ground/base) + <b>stoffen</b> (materials, substances). Literally 'ground stuffs' — the basic materials things are made from. Related to English <i>ground</i> and <i>stuff</i>.",
  storyQuote:S3,
  forms:[
    {label:"Plural (de)",value:"de grondstoffen",examples:[{nl:"Grondstoffen werden per trein aangevoerd.",en:"Raw materials were brought in by train."},{nl:"De fabriek had grondstoffen nodig.",en:"The factory needed raw materials."}]},
    {label:"Singular",value:"de grondstof",examples:[{nl:"Katoen is een belangrijke grondstof.",en:"Cotton is an important raw material."},{nl:"Welke grondstof gebruiken ze?",en:"Which raw material do they use?"}]},
    {label:"Related",value:"de grond (ground / soil)",examples:[{nl:"De grond hier is vruchtbaar.",en:"The soil here is fertile."},{nl:"Ze bouwden op de grond van het oude station.",en:"They built on the site of the old station."}]},
    {label:"Related",value:"de stof (material / dust)",examples:[{nl:"Van welke stof is dit hemd gemaakt?",en:"What material is this shirt made of?"},{nl:"Er lag stof op de oude locomotief.",en:"There was dust on the old locomotive."}]}
  ],
  synonyms:[{word:"de materialen (materials)",examples:[{nl:"Ze bestelden de materialen voor de bouw.",en:"They ordered the materials for the construction."},{nl:"Duurzame materialen zijn beter voor het milieu.",en:"Sustainable materials are better for the environment."}]},{word:"de hulpbronnen (resources)",examples:[{nl:"De streek is rijk aan natuurlijke hulpbronnen.",en:"The region is rich in natural resources."},{nl:"Ze gingen zuinig om met de hulpbronnen.",en:"They used the resources sparingly."}]}],
  antonyms:[{word:"de eindproducten (finished products)",examples:[{nl:"De fabriek verwerkte grondstoffen tot eindproducten.",en:"The factory turned raw materials into finished products."},{nl:"Ze voerden eindproducten uit naar heel Europa.",en:"They exported finished products all over Europe."}]}],
  examples:[{nl:"Goederen en grondstoffen konden makkelijker in- en uitgevoerd worden.",en:"Goods and raw materials could be imported and exported more easily."},{nl:"De textielfabriek had veel grondstoffen nodig.",en:"The textile factory needed a lot of raw materials."}]
},

"makkelijker":{pron:"[ˈmɑkələkər]",type:"adj/adv (comparative)",typeClass:"tag-adj",
  meaning:"easier / more easily (comparative of 'makkelijk')",
  root:"From <b>makkelijk</b> (easy), also <i>gemakkelijk</i> (more formal), related to <i>gemak</i> (ease, comfort). Comparative: add <b>-er</b>. In Dutch the same form works as adjective and adverb.",
  storyQuote:S3,
  forms:[
    {label:"Base",value:"makkelijk / gemakkelijk",examples:[{nl:"Het is makkelijk om met de trein te pendelen.",en:"It is easy to commute by train."},{nl:"Ze leerde gemakkelijk nieuwe talen.",en:"She learned new languages easily."}]},
    {label:"Comparative",value:"makkelijker",examples:[{nl:"Reizen werd makkelijker met de trein.",en:"Travel became easier with the train."},{nl:"Goederen konden makkelijker ingevoerd worden.",en:"Goods could be imported more easily."}]},
    {label:"Superlative",value:"makkelijkst(e)",examples:[{nl:"De trein is de makkelijkste manier om te reizen.",en:"The train is the easiest way to travel."},{nl:"Wat is het makkelijkste vervoermiddel?",en:"What is the easiest means of transport?"}]},
    {label:"Noun",value:"het gemak (ease / convenience)",examples:[{nl:"Ze reisde met gemak naar Brussel.",en:"She travelled to Brussels with ease."},{nl:"Het gemak van de trein overtuigde velen.",en:"The convenience of the train convinced many."}]},
    {label:"Verb",value:"vergemakkelijken (to make easier)",examples:[{nl:"De trein vergemakkelijkte het transport.",en:"The train made transport easier."},{nl:"Technologie vergemakkelijkt ons leven.",en:"Technology makes our lives easier."}]}
  ],
  synonyms:[{word:"eenvoudiger (simpler)",examples:[{nl:"Reizen werd eenvoudiger met elke nieuwe lijn.",en:"Travel became simpler with each new line."},{nl:"Ze zocht een eenvoudigere route.",en:"She looked for a simpler route."}]},{word:"vlotter (more smoothly)",examples:[{nl:"Het transport verliep vlotter.",en:"The transport went more smoothly."},{nl:"Met de trein gaat het veel vlotter.",en:"By train it goes much more smoothly."}]}],
  antonyms:[{word:"moeilijker (more difficult)",examples:[{nl:"Zonder trein was reizen veel moeilijker.",en:"Without a train, travel was much more difficult."},{nl:"De winter maakte het reizen moeilijker.",en:"Winter made travelling more difficult."}]},{word:"ingewikkelder (more complicated)",examples:[{nl:"Het werd ingewikkelder door de stakingen.",en:"It became more complicated because of the strikes."},{nl:"Ze maakte het ingewikkelder dan nodig.",en:"She made it more complicated than necessary."}]}],
  examples:[{nl:"Goederen en grondstoffen konden makkelijker in- en uitgevoerd worden.",en:"Goods and raw materials could be imported and exported more easily."},{nl:"De nieuwe spoorlijn maakte alles makkelijker voor de inwoners.",en:"The new railway line made everything easier for the residents."}]
},

"kortom":{pron:"[kɔrˈtɔm]",type:"conj (discourse marker)",typeClass:"tag-conj",
  meaning:"in short / in brief / to sum up",
  root:"Compound: <b>kort</b> (short) + <b>om</b> (around). 'To put it briefly' — a discourse marker that introduces a summary. It stands outside the sentence, so no inversion: <i>Kortom, de wereld werd…</i>",
  storyQuote:S4,
  forms:[
    {label:"Discourse marker",value:"kortom (in short)",examples:[{nl:"Kortom, de wereld werd kleiner.",en:"In short, the world became smaller."},{nl:"Kortom, het was een succes.",en:"In short, it was a success."}]},
    {label:"Related adj",value:"kort (short / brief)",examples:[{nl:"Ze gaf een korte uitleg.",en:"She gave a brief explanation."},{nl:"De reis was kort maar interessant.",en:"The journey was short but interesting."}]},
    {label:"Comparative",value:"korter (shorter)",examples:[{nl:"De reis werd korter met de trein.",en:"The journey became shorter with the train."},{nl:"Kun je het korter samenvatten?",en:"Can you summarise it more briefly?"}]},
    {label:"Superlative",value:"kortst(e) (shortest)",examples:[{nl:"Wat is de kortste weg?",en:"What is the shortest route?"},{nl:"Ze nam de kortste weg naar het station.",en:"She took the shortest way to the station."}]},
    {label:"Verb",value:"verkorten (to shorten)",examples:[{nl:"De trein verkortte de reistijd enorm.",en:"The train hugely shortened the travel time."},{nl:"Ze verkortte haar werkdag.",en:"She shortened her working day."}]}
  ],
  synonyms:[{word:"samengevat (in summary)",examples:[{nl:"Samengevat: de trein bracht welvaart.",en:"In summary: the train brought prosperity."},{nl:"Samengevat waren de resultaten positief.",en:"In summary, the results were positive."}]},{word:"met andere woorden (in other words)",examples:[{nl:"Met andere woorden: de wereld kromp.",en:"In other words: the world shrank."},{nl:"Met andere woorden, iedereen had er voordeel van.",en:"In other words, everyone benefited."}]},{word:"kortweg (simply, briefly)",examples:[{nl:"Ze noemde het kortweg een revolutie.",en:"She simply called it a revolution."},{nl:"Kortweg: het werkte.",en:"Briefly: it worked."}]}],
  antonyms:[{word:"uitgebreid (at length)",examples:[{nl:"Ze legde het uitgebreid uit.",en:"She explained it at length."},{nl:"Het rapport beschreef de gevolgen uitgebreid.",en:"The report described the consequences extensively."}]}],
  examples:[{nl:"Kortom, de wereld werd een stukje kleiner.",en:"In short, the world became a little smaller."},{nl:"Kortom, de komst van het spoor veranderde Lede voorgoed.",en:"In short, the arrival of the railway changed Lede forever."}]
},

"wereld":{pron:"[ˈʋeːrəlt]",type:"noun",typeClass:"tag-noun",
  meaning:"world",
  root:"Old Dutch <i>werelt</i>, from Germanic <i>wer</i> (man) + <i>ald</i> (age) = 'the age of man'. Related to English <i>world</i> and German <i>Welt</i>.",
  storyQuote:S4,
  forms:[
    {label:"Singular (de)",value:"de wereld",examples:[{nl:"De wereld werd een stukje kleiner.",en:"The world became a little smaller."},{nl:"Ze heeft de hele wereld rondgereisd.",en:"She has travelled around the whole world."}]},
    {label:"Plural (rare)",value:"de werelden",examples:[{nl:"Er bestaan verschillende werelden naast elkaar.",en:"Different worlds exist side by side."},{nl:"De werelden van arm en rijk liggen ver uit elkaar.",en:"The worlds of rich and poor are far apart."}]},
    {label:"Adjective",value:"wereldwijd (worldwide)",examples:[{nl:"Er liggen wereldwijd spoorwegen.",en:"There are railways worldwide."},{nl:"Ze heeft wereldwijd fans.",en:"She has fans worldwide."}]},
    {label:"Compound",value:"de wereldoorlog (world war)",examples:[{nl:"De spoorwegen speelden een rol in de wereldoorlogen.",en:"The railways played a role in the world wars."},{nl:"Na de Tweede Wereldoorlog werd het spoor heropgebouwd.",en:"After the Second World War the railway was rebuilt."}]},
    {label:"Idiom",value:"de wereld op zijn kop",examples:[{nl:"De industriële revolutie zette de wereld op zijn kop.",en:"The industrial revolution turned the world upside down."},{nl:"Na het nieuws stond de wereld op zijn kop.",en:"After the news the world was turned upside down."}]}
  ],
  synonyms:[{word:"de aarde (earth)",examples:[{nl:"De aarde draait rond de zon.",en:"The earth revolves around the sun."},{nl:"Ze wil de aarde beschermen.",en:"She wants to protect the earth."}]},{word:"de wereldbol (globe)",examples:[{nl:"Ze bekeek de wereldbol in de bibliotheek.",en:"She looked at the globe in the library."},{nl:"Op de wereldbol zie je alle landen.",en:"On the globe you can see all the countries."}]}],
  antonyms:[],
  examples:[{nl:"Kortom, de wereld werd een stukje kleiner.",en:"In short, the world became a little smaller."},{nl:"De trein maakte de wereld kleiner voor gewone mensen.",en:"The train made the world smaller for ordinary people."}]
},

"stukje":{pron:"[ˈstʏkjə]",type:"noun",typeClass:"tag-noun",
  meaning:"little piece / a little bit",
  root:"Diminutive of <b>het stuk</b> (piece). The diminutive suffix <b>-je</b> is one of the most typical features of Dutch: it makes things smaller, cuter or less important — and every diminutive is a het-word. <i>een stukje kleiner</i> = a little bit smaller. Related to German <i>Stück</i>.",
  storyQuote:S4,
  forms:[
    {label:"Diminutive (het)",value:"het stukje",examples:[{nl:"De wereld werd een stukje kleiner.",en:"The world became a little bit smaller."},{nl:"Ze at een stukje taart.",en:"She ate a little piece of cake."}]},
    {label:"Base noun",value:"het stuk (piece)",examples:[{nl:"Er is een stuk van de rail afgebroken.",en:"A piece of the rail has broken off."},{nl:"Een stuk brood voor onderweg.",en:"A piece of bread for the journey."}]},
    {label:"Idiomatic",value:"een stukje (a little way / a bit)",examples:[{nl:"Ze liep een stukje verder.",en:"She walked a little further."},{nl:"Kun je een stukje opschuiven?",en:"Can you move up a little?"}]},
    {label:"Related",value:"stukken (much / pieces)",examples:[{nl:"De trein is stukken sneller dan de koets.",en:"The train is much faster than the coach."},{nl:"Het glas viel in stukken.",en:"The glass fell to pieces."}]}
  ],
  synonyms:[{word:"een beetje (a bit)",examples:[{nl:"Ze leerde een beetje Nederlands.",en:"She learnt a little Dutch."},{nl:"Wacht nog een beetje.",en:"Wait a little longer."}]},{word:"het stuk (piece)",examples:[{nl:"Ze gaf hem een stuk brood.",en:"She gave him a piece of bread."},{nl:"Het muziekstuk duurde twintig minuten.",en:"The piece of music lasted twenty minutes."}]}],
  antonyms:[{word:"veel (much / a lot)",examples:[{nl:"De trein bracht veel verandering.",en:"The train brought a lot of change."},{nl:"Ze had veel geleerd over het verleden.",en:"She had learned a lot about the past."}]}],
  examples:[{nl:"De wereld werd een stukje kleiner door de komst van de trein.",en:"The world became a little smaller through the arrival of the train."},{nl:"Ze wandelden een stukje langs het spoor.",en:"They walked a short way along the railway."}]
},

"kleiner":{pron:"[ˈklɛi̯nər]",type:"adj (comparative)",typeClass:"tag-adj",
  meaning:"smaller (comparative of 'klein')",
  root:"From <b>klein</b> (small). Related to German <i>klein</i> and English <i>clean</i> (originally: fine, slender). Comparative: just add <b>-er</b>; superlative <b>-st</b>.",
  storyQuote:S4,
  forms:[
    {label:"Base",value:"klein (small)",examples:[{nl:"Het dorp was klein maar gezellig.",en:"The village was small but cosy."},{nl:"Ze hebben een kleintje thuis.",en:"They have a little one at home."}]},
    {label:"Comparative",value:"kleiner (smaller)",examples:[{nl:"De wereld werd kleiner dankzij de trein.",en:"The world became smaller thanks to the train."},{nl:"Dit station is kleiner dan dat van Gent.",en:"This station is smaller than the one in Ghent."}]},
    {label:"Superlative",value:"kleinst(e) (smallest)",examples:[{nl:"Lede is een van de kleinste gemeenten aan de lijn.",en:"Lede is one of the smallest towns on the line."},{nl:"Ze koos de kleinste wagon.",en:"She chose the smallest carriage."}]},
    {label:"Noun",value:"het kleintje (little one)",examples:[{nl:"Ze paste op het kleintje.",en:"She looked after the little one."},{nl:"Alle kleintjes helpen.",en:"Every little helps."}]},
    {label:"Verb",value:"verkleinen (to make smaller)",examples:[{nl:"De trein verkleinde de afstanden.",en:"The train reduced the distances."},{nl:"Ze verkleinden de foto voor de presentatie.",en:"They made the photo smaller for the presentation."}]}
  ],
  synonyms:[{word:"minder groot (less big)",examples:[{nl:"Het nieuwe station is minder groot dan verwacht.",en:"The new station is less big than expected."},{nl:"De nieuwe wagons zijn minder groot.",en:"The new carriages are less big."}]}],
  antonyms:[{word:"groter (bigger)",examples:[{nl:"Gent is groter dan Lede.",en:"Ghent is bigger than Lede."},{nl:"Ze wilden een groter huis.",en:"They wanted a bigger house."}]},{word:"ruimer (more spacious)",examples:[{nl:"De nieuwe wagons zijn ruimer.",en:"The new carriages are more spacious."},{nl:"Ze verhuisden naar een ruimer huis.",en:"They moved to a more spacious house."}]}],
  examples:[{nl:"Kortom, de wereld werd een stukje kleiner.",en:"In short, the world became a little smaller."},{nl:"Door het internet is de wereld nog kleiner geworden.",en:"Thanks to the internet the world has become even smaller."}]
},

"stap":{pron:"[stɑp]",type:"verb (imperative) / noun",typeClass:"tag-verb",
  meaning:"step! (imperative of 'stappen') / a step (de stap)",
  root:"Germanic root, related to English <i>step</i>. On the sign it is an imperative: <b>Stap mee in …</b> = 'Step along into … / Join us in …'. The imperative is just the verb stem: <i>stappen</i> → <i>stap</i>.",
  storyQuote:S5,
  forms:[
    {label:"Imperative",value:"stap! (step!)",examples:[{nl:"Stap mee in het boeiende verleden.",en:"Step into the fascinating past with us."},{nl:"Stap snel in de trein!",en:"Get on the train quickly!"}]},
    {label:"Noun (de)",value:"de stap — de stappen",examples:[{nl:"Ze zette de eerste stap naar de trein.",en:"She took the first step towards the train."},{nl:"Het was een grote stap voor de gemeente.",en:"It was a big step for the municipality."}]},
    {label:"Related",value:"instappen (to get on, board)",examples:[{nl:"De reizigers mogen nu instappen.",en:"Passengers may now board."},{nl:"Ze stapte op het laatste moment in.",en:"She got on at the last moment."}]},
    {label:"Related",value:"uitstappen (to get off)",examples:[{nl:"Alle reizigers stappen hier uit.",en:"All passengers get off here."},{nl:"Ze stapte uit in Gent.",en:"She got off in Ghent."}]}
  ],
  synonyms:[{word:"de tred (tread, formal)",examples:[{nl:"Ze liep met vaste tred door het station.",en:"She walked through the station with a firm step."},{nl:"Met elke tred kwam het station dichterbij.",en:"With each step the station came closer."}]}],
  antonyms:[{word:"stilstaan (to stand still)",examples:[{nl:"De trein stond stil in het station.",en:"The train stood still in the station."},{nl:"Ze stond even stil bij het verleden.",en:"She paused for a moment to reflect on the past."}]}],
  examples:[{nl:"Stap mee in het boeiende spoorverleden van Lede.",en:"Join us in the fascinating railway past of Lede."},{nl:"Ze zette een stap terug in de tijd.",en:"She took a step back in time."}]
},

"mee":{pron:"[meː]",type:"adv (particle)",typeClass:"tag-adv",
  meaning:"along / with (particle: taking part)",
  root:"Old Dutch <i>mede</i>, shortened to <i>mee</i>. The form of <i>met</i> used as a separable particle: <i>meekomen, meegaan, meedoen</i>. <b>Stap mee</b> = step along, join in.",
  storyQuote:S5,
  forms:[
    {label:"Particle",value:"mee (along)",examples:[{nl:"Stap mee in het verleden.",en:"Step along into the past. (Join us!)"},{nl:"Ze gaat mee naar het museum.",en:"She is going along to the museum."}]},
    {label:"Compound verb",value:"meekomen (to come along)",examples:[{nl:"Kom mee naar het station.",en:"Come along to the station."},{nl:"Ze mochten niet meekomen.",en:"They were not allowed to come along."}]},
    {label:"Compound verb",value:"meenemen (to take along)",examples:[{nl:"Ze nam haar kinderen mee op reis.",en:"She took her children along on the journey."},{nl:"Neem een boek mee voor op de trein.",en:"Take a book along for the train."}]},
    {label:"Compound verb",value:"meedoen (to take part)",examples:[{nl:"Iedereen kan meedoen aan de rondleiding.",en:"Everyone can take part in the tour."},{nl:"Ze deden enthousiast mee.",en:"They joined in enthusiastically."}]}
  ],
  synonyms:[{word:"samen (together)",examples:[{nl:"Ze gingen samen op stap.",en:"They went out together."},{nl:"Ze reisden samen naar Brussel.",en:"They travelled to Brussels together."}]}],
  antonyms:[{word:"alleen (alone)",examples:[{nl:"Ze reisde alleen.",en:"She travelled alone."},{nl:"Ze ging alleen naar het museum.",en:"She went to the museum alone."}]}],
  examples:[{nl:"Stap mee in het boeiende spoorverleden van Lede.",en:"Join us in the fascinating railway past of Lede."},{nl:"Kom mee op reis door de geschiedenis.",en:"Come along on a journey through history."}]
},

"boeiende":{pron:"[ˈbuiəndə]",type:"adj",typeClass:"tag-adj",
  meaning:"fascinating / captivating / gripping",
  root:"Present participle of <b>boeien</b> (to captivate; originally: to put in chains). Something boeiend 'chains' your attention! <i>De boei</i> also means a buoy or handcuffs. <i>het boeiende spoorverleden</i>: -e after <i>het</i>.",
  storyQuote:S5,
  forms:[
    {label:"Base",value:"boeiend",examples:[{nl:"Het verhaal is boeiend.",en:"The story is captivating."},{nl:"Dat is een boeiend idee.",en:"That is a fascinating idea."}]},
    {label:"Inflected",value:"boeiende",examples:[{nl:"Stap mee in het boeiende spoorverleden.",en:"Step into the fascinating railway past."},{nl:"Ze schreef een boeiende roman.",en:"She wrote a captivating novel."}]},
    {label:"Comparative",value:"boeiender",examples:[{nl:"Geschiedenis is boeiender dan ik dacht.",en:"History is more fascinating than I thought."},{nl:"Ze vond het boeiender dan verwacht.",en:"She found it more captivating than expected."}]},
    {label:"Verb",value:"boeien (to fascinate)",examples:[{nl:"Treinen boeiden hem al van kindsbeen af.",en:"Trains have fascinated him since childhood."},{nl:"Wat boeit jou het meest?",en:"What fascinates you the most?"}]},
    {label:"Noun",value:"de boei (buoy / handcuff)",examples:[{nl:"De boei dreef op het water.",en:"The buoy floated on the water."},{nl:"De politie deed hem de boeien om.",en:"The police put handcuffs on him."}]}
  ],
  synonyms:[{word:"fascinerend (fascinating)",examples:[{nl:"Het museum is fascinerend.",en:"The museum is fascinating."},{nl:"Ze gaf een fascinerende lezing.",en:"She gave a fascinating lecture."}]},{word:"meeslepend (gripping)",examples:[{nl:"Het was een meeslepend verhaal.",en:"It was a gripping story."},{nl:"Ze las een meeslepende roman.",en:"She read a gripping novel."}]},{word:"interessant (interesting)",examples:[{nl:"De geschiedenis van Lede is interessant.",en:"The history of Lede is interesting."},{nl:"Ze vond het interessant om bij te leren.",en:"She found it interesting to learn more."}]}],
  antonyms:[{word:"saai (boring)",examples:[{nl:"Ze vond de lezing erg saai.",en:"She found the lecture very boring."},{nl:"Saai is het tegenovergestelde van boeiend.",en:"Boring is the opposite of fascinating."}]},{word:"vervelend (boring / annoying)",examples:[{nl:"Het wachten was vervelend.",en:"The waiting was tedious."},{nl:"Ze had een vervelende dag.",en:"She had an annoying day."}]}],
  examples:[{nl:"Stap mee in het boeiende spoorverleden van Lede.",en:"Join us in the fascinating railway past of Lede."},{nl:"Het museum geeft een boeiende kijk op de lokale geschiedenis.",en:"The museum offers a fascinating look at local history."}]
},

"spoorverleden":{pron:"[ˈspoːrvərˌleːdə(n)]",type:"noun",typeClass:"tag-noun",
  meaning:"railway past / railway history",
  root:"Compound: <b>spoor</b> (railway) + <b>verleden</b> (past). <i>Verleden</i> is the old participle of <i>verlijden</i> (to pass by) — literally 'what has passed'. The last part decides the article: <i>het verleden</i> → <i>het spoorverleden</i>.",
  storyQuote:S5,
  forms:[
    {label:"Singular (het)",value:"het spoorverleden",examples:[{nl:"Het boeiende spoorverleden van Lede.",en:"The fascinating railway past of Lede."},{nl:"Het spoorverleden van België is rijk.",en:"Belgium's railway past is rich."}]},
    {label:"Component",value:"het verleden (the past)",examples:[{nl:"Het verleden leert ons iets over het heden.",en:"The past teaches us something about the present."},{nl:"Ze bestudeerde het verleden van de streek.",en:"She studied the past of the region."}]},
    {label:"Related",value:"de spoorgeschiedenis",examples:[{nl:"Ze schreef een boek over de spoorgeschiedenis.",en:"She wrote a book about railway history."},{nl:"De Belgische spoorgeschiedenis begint in 1835.",en:"Belgian railway history begins in 1835."}]},
    {label:"Related",value:"het erfgoed (heritage)",examples:[{nl:"Het spoor is cultureel erfgoed.",en:"The railway is cultural heritage."},{nl:"Erfgoed verbindt generaties.",en:"Heritage connects generations."}]}
  ],
  synonyms:[{word:"de spoorgeschiedenis (railway history)",examples:[{nl:"De spoorgeschiedenis van Lede is uniek.",en:"The railway history of Lede is unique."},{nl:"Ze bracht de spoorgeschiedenis van de streek in kaart.",en:"She documented the railway history of the region."}]},{word:"het spoorwegerfgoed (railway heritage)",examples:[{nl:"Het spoorwegerfgoed wordt bewaard in het museum.",en:"The railway heritage is preserved in the museum."},{nl:"Ze waren trots op hun spoorwegerfgoed.",en:"They were proud of their railway heritage."}]}],
  antonyms:[{word:"de toekomst (the future)",examples:[{nl:"De toekomst van het spoor is elektrisch.",en:"The future of the railway is electric."},{nl:"Ze dachten na over de toekomst van het station.",en:"They thought about the future of the station."}]}],
  examples:[{nl:"Stap mee in het boeiende spoorverleden van Lede.",en:"Step into the fascinating railway past of Lede."},{nl:"Het Belgische spoorverleden begint al in 1835.",en:"Belgium's railway past already begins in 1835."}]
},

"ontdek":{pron:"[ɔnˈdɛk]",type:"verb (imperative)",typeClass:"tag-verb",
  meaning:"discover! (imperative of 'ontdekken')",
  root:"From <b>ontdekken</b>: prefix <i>ont-</i> (un-) + <i>dekken</i> (to cover) — literally 'to uncover'. Related to English <i>deck</i> and German <i>entdecken</i>. Imperative = stem: <i>ontdekken</i> → <i>ontdek</i>.",
  storyQuote:S5,
  forms:[
    {label:"Imperative",value:"ontdek! (discover!)",examples:[{nl:"Ontdek verrassende erfgoedverhalen.",en:"Discover surprising heritage stories."},{nl:"Ontdek de stad op je eigen tempo.",en:"Discover the city at your own pace."}]},
    {label:"Infinitive",value:"ontdekken",examples:[{nl:"Ze wilde de geschiedenis ontdekken.",en:"She wanted to discover the history."},{nl:"Er valt veel te ontdekken in Lede.",en:"There is a lot to discover in Lede."}]},
    {label:"Past",value:"ontdekte / ontdekten",examples:[{nl:"Ze ontdekten de resten van het oude station.",en:"They discovered the remains of the old station."},{nl:"Columbus ontdekte Amerika in 1492.",en:"Columbus discovered America in 1492."}]},
    {label:"Noun",value:"de ontdekking (discovery)",examples:[{nl:"De ontdekking van de oude sporen verraste iedereen.",en:"The discovery of the old tracks surprised everyone."},{nl:"Ze deed een verrassende ontdekking in het archief.",en:"She made a surprising discovery in the archive."}]}
  ],
  synonyms:[{word:"vinden (to find)",examples:[{nl:"Ze vond een oud document over het station.",en:"She found an old document about the station."},{nl:"Hij vond zijn weg door de stad.",en:"He found his way through the city."}]},{word:"achterhalen (to find out)",examples:[{nl:"Ze achterhaalden de geschiedenis van het gebouw.",en:"They found out the history of the building."},{nl:"De onderzoekers achterhaalden de oorzaak.",en:"The researchers found out the cause."}]}],
  antonyms:[{word:"verbergen (to hide)",examples:[{nl:"Ze verborgen de documenten in het archief.",en:"They hid the documents in the archive."},{nl:"Het museum wil de geschiedenis niet verbergen.",en:"The museum doesn't want to hide history."}]}],
  examples:[{nl:"Ontdek verrassende erfgoedverhalen over sporen en treinen.",en:"Discover surprising heritage stories about tracks and trains."},{nl:"Ze ontdekte het rijke verleden van de streek.",en:"She discovered the rich past of the region."}]
},

"verrassende":{pron:"[vəˈrɑsəndə]",type:"adj",typeClass:"tag-adj",
  meaning:"surprising / unexpected",
  root:"Present participle of <b>verrassen</b> (to surprise): <i>ver-</i> + <i>ras</i> (old word for 'quick') — originally to catch someone quickly, off guard. Plural noun follows → <b>-e</b>: <i>verrassende erfgoedverhalen</i>.",
  storyQuote:S5,
  forms:[
    {label:"Base",value:"verrassend",examples:[{nl:"Het nieuws was verrassend.",en:"The news was surprising."},{nl:"Ze gaf een verrassend antwoord.",en:"She gave a surprising answer."}]},
    {label:"Inflected",value:"verrassende",examples:[{nl:"Ontdek verrassende erfgoedverhalen.",en:"Discover surprising heritage stories."},{nl:"Ze bracht verrassende informatie mee.",en:"She brought surprising information."}]},
    {label:"Noun",value:"de verrassing (surprise)",examples:[{nl:"De komst van de trein was een grote verrassing.",en:"The arrival of the train was a big surprise."},{nl:"Ze had een verrassing voor hem.",en:"She had a surprise for him."}]},
    {label:"Verb",value:"verrassen (to surprise)",examples:[{nl:"De geschiedenis van Lede verrast altijd.",en:"The history of Lede always surprises."},{nl:"Ze verraste hem met een bezoek.",en:"She surprised him with a visit."}]}
  ],
  synonyms:[{word:"onverwacht (unexpected)",examples:[{nl:"Het was een onverwachte ontdekking.",en:"It was an unexpected discovery."},{nl:"Ze deed een onverwachte vondst in het archief.",en:"She made an unexpected find in the archive."}]},{word:"verbazingwekkend (amazing)",examples:[{nl:"De verzameling was verbazingwekkend rijk.",en:"The collection was amazingly rich."},{nl:"Het is verbazingwekkend dat zo weinig mensen dit weten.",en:"It is amazing that so few people know this."}]}],
  antonyms:[{word:"voorspelbaar (predictable)",examples:[{nl:"De dienstregeling is voorspelbaar.",en:"The timetable is predictable."},{nl:"Ze hield niet van voorspelbare verhalen.",en:"She didn't like predictable stories."}]}],
  examples:[{nl:"Ontdek verrassende erfgoedverhalen over sporen en treinen.",en:"Discover surprising heritage stories about tracks and trains."},{nl:"Het was verrassend hoeveel de trein de streek veranderde.",en:"It was surprising how much the train changed the region."}]
},

"erfgoedverhalen":{pron:"[ˈɛrfxutfərˌɦaːlə(n)]",type:"noun",typeClass:"tag-noun",
  meaning:"heritage stories",
  root:"Chained compound: <b>erf</b> (inheritance) + <b>goed</b> (property) + <b>verhalen</b> (stories). <i>Erfgoed</i> = heritage; <i>het verhaal</i> = story (plural <i>verhalen</i>). Dutch happily glues nouns together like this!",
  storyQuote:S5,
  forms:[
    {label:"Singular (het)",value:"het erfgoedverhaal",examples:[{nl:"Ze schreef een erfgoedverhaal over het station.",en:"She wrote a heritage story about the station."},{nl:"Elk erfgoedverhaal is uniek.",en:"Every heritage story is unique."}]},
    {label:"Plural",value:"de erfgoedverhalen",examples:[{nl:"Ontdek verrassende erfgoedverhalen over Lede.",en:"Discover surprising heritage stories about Lede."},{nl:"Ze verzamelde de erfgoedverhalen van de buurt.",en:"She collected the heritage stories of the neighbourhood."}]},
    {label:"Component",value:"het erfgoed (heritage)",examples:[{nl:"Het station is cultureel erfgoed.",en:"The station is cultural heritage."},{nl:"Ze beheerden het erfgoed zorgvuldig.",en:"They managed the heritage carefully."}]},
    {label:"Component",value:"het verhaal (story)",examples:[{nl:"Ze vertelde een boeiend verhaal.",en:"She told a fascinating story."},{nl:"Elk verhaal heeft een begin en een einde.",en:"Every story has a beginning and an end."}]},
    {label:"Related",value:"erven / de erfenis (inherit / inheritance)",examples:[{nl:"De spoorwegen zijn een erfenis van de industriële revolutie.",en:"The railways are a legacy of the industrial revolution."},{nl:"Ze erfde een huis van haar grootouders.",en:"She inherited a house from her grandparents."}]}
  ],
  synonyms:[{word:"historische verhalen",examples:[{nl:"Ze las historische verhalen over de streek.",en:"She read historical stories about the region."},{nl:"Historische verhalen verbinden verleden en heden.",en:"Historical stories connect past and present."}]},{word:"de herinneringen (memories)",examples:[{nl:"Oudere inwoners vertelden hun herinneringen aan de stoomtrein.",en:"Older residents told their memories of the steam train."},{nl:"De herinneringen werden opgeschreven.",en:"The memories were written down."}]}],
  antonyms:[{word:"verzonnen verhalen (made-up stories)",examples:[{nl:"Ze hield meer van verzonnen verhalen dan van echte.",en:"She preferred made-up stories to real ones."},{nl:"Het museum toont echte verhalen, geen verzonnen verhalen.",en:"The museum shows real stories, not made-up ones."}]}],
  examples:[{nl:"Ontdek verrassende erfgoedverhalen over sporen en treinen.",en:"Discover surprising heritage stories about tracks and trains."},{nl:"De erfgoedverhalen van Lede zijn voor iedereen toegankelijk.",en:"The heritage stories of Lede are accessible to everyone."}]
},

"over":{pron:"[ˈoːvər]",type:"prep",typeClass:"tag-prep",
  meaning:"about / over / across — also: in (time)",
  root:"Old Dutch <i>over</i>, Germanic root. Related to English <i>over</i>, German <i>über</i>. Very versatile: topic (about), place (over/across) and time (in … from now).",
  storyQuote:S5,
  forms:[
    {label:"Topic",value:"over (about)",examples:[{nl:"Ze lazen over de geschiedenis van Lede.",en:"They read about the history of Lede."},{nl:"Ze praatten over de nieuwe spoorlijn.",en:"They talked about the new railway line."}]},
    {label:"Place",value:"over (over / across)",examples:[{nl:"De trein reed over de brug.",en:"The train went over the bridge."},{nl:"Ze klommen over de muur.",en:"They climbed over the wall."}]},
    {label:"Time",value:"over (in … from now)",examples:[{nl:"Over vijf jaar is er een nieuwe lijn.",en:"In five years there will be a new line."},{nl:"Ze komt over een uur aan.",en:"She arrives in an hour."}]},
    {label:"Related",value:"overal (everywhere)",examples:[{nl:"Overal in België zijn er spoorwegen.",en:"There are railways everywhere in Belgium."},{nl:"Ze zag overal treinen.",en:"She saw trains everywhere."}]}
  ],
  synonyms:[{word:"betreffende (regarding)",examples:[{nl:"Informatie betreffende het station vindt u hier.",en:"Information regarding the station can be found here."},{nl:"Ze schreef een rapport betreffende het vervoer.",en:"She wrote a report concerning transport."}]},{word:"in verband met (in connection with)",examples:[{nl:"Vragen in verband met de dienstregeling?",en:"Questions about the timetable?"},{nl:"Ze belde in verband met de vertraging.",en:"She called about the delay."}]}],
  antonyms:[{word:"onder (under)",examples:[{nl:"De tunnel loopt onder de rivier door.",en:"The tunnel runs under the river."},{nl:"Ze sliepen onder de sterren.",en:"They slept under the stars."}]}],
  examples:[{nl:"Ontdek verhalen over sporen en treinen.",en:"Discover stories about tracks and trains."},{nl:"Ze schreef een boek over de geschiedenis van het Belgische spoor.",en:"She wrote a book about the history of the Belgian railway."}]
},

"treinen":{pron:"[ˈtrɛi̯nə(n)]",type:"noun",typeClass:"tag-noun",
  meaning:"trains (plural of 'de trein')",
  root:"Borrowed from French <i>train</i> (a line of things pulled along), from <i>traîner</i> (to drag). Same as English <i>train</i>. Came into Dutch in the 19th century together with the railways.",
  storyQuote:S5,
  forms:[
    {label:"Singular (de)",value:"de trein",examples:[{nl:"Ze nam de trein naar Brussel.",en:"She took the train to Brussels."},{nl:"De trein vertrok op tijd.",en:"The train left on time."}]},
    {label:"Plural",value:"de treinen",examples:[{nl:"De treinen rijden vandaag niet.",en:"The trains aren't running today."},{nl:"De eerste treinen reden op stoom.",en:"The first trains ran on steam."}]},
    {label:"Diminutive",value:"het treintje",examples:[{nl:"Het treintje reed door het dorp.",en:"The little train went through the village."},{nl:"Haar zoontje speelt met zijn treintje.",en:"Her little son plays with his toy train."}]},
    {label:"Compound",value:"het treinstation",examples:[{nl:"Het treinstation van Lede is historisch.",en:"Lede's train station is historic."},{nl:"Ze spraken af in het treinstation.",en:"They met at the train station."}]},
    {label:"Compound",value:"de treinreis (train journey)",examples:[{nl:"De treinreis naar Brussel duurde 30 minuten.",en:"The train journey to Brussels took 30 minutes."},{nl:"Ze houdt van lange treinreizen.",en:"She loves long train journeys."}]}
  ],
  synonyms:[{word:"de rijtuigen (railway carriages)",examples:[{nl:"De oude rijtuigen waren van hout.",en:"The old railway carriages were made of wood."},{nl:"Ze restaureerden historische rijtuigen.",en:"They restored historic carriages."}]},{word:"de locomotieven (locomotives)",examples:[{nl:"De stoomlocomotieven worden bewaard als erfgoed.",en:"The steam locomotives are preserved as heritage."},{nl:"Ze schilderde locomotieven voor het museum.",en:"She painted locomotives for the museum."}]}],
  antonyms:[{word:"de auto (car)",examples:[{nl:"Ze nam de auto in plaats van de trein.",en:"She took the car instead of the train."},{nl:"Voor velen verving de auto de trein.",en:"For many, the car replaced the train."}]},{word:"het vliegtuig (aeroplane)",examples:[{nl:"Voor lange afstanden namen ze het vliegtuig.",en:"For long distances they took the plane."},{nl:"Het vliegtuig is sneller maar minder gezellig.",en:"The plane is faster but less cosy."}]}],
  examples:[{nl:"Ontdek verhalen over sporen en treinen.",en:"Discover stories about tracks and trains."},{nl:"De treinen van 1854 waren heel anders dan die van vandaag.",en:"The trains of 1854 were very different from those of today."}]
},

"ondernemers":{pron:"[ˈɔndərˌneːmərs]",type:"noun",typeClass:"tag-noun",
  meaning:"entrepreneurs / business people",
  root:"See <b>ondernemingen</b>. From <b>ondernemen</b> (to undertake) + <b>-er</b>, the suffix for the person who does the action. Plural with <b>-s</b>.",
  storyQuote:S5,
  forms:[
    {label:"Singular (de)",value:"de ondernemer",examples:[{nl:"Hij is een succesvolle ondernemer.",en:"He is a successful entrepreneur."},{nl:"De ondernemer investeerde in het spoor.",en:"The entrepreneur invested in the railway."}]},
    {label:"Plural",value:"de ondernemers",examples:[{nl:"Over ondernemers en pendelaars.",en:"About entrepreneurs and commuters."},{nl:"De ondernemers hadden voordeel van de spoorlijn.",en:"The entrepreneurs benefited from the railway line."}]},
    {label:"Feminine",value:"de onderneemster",examples:[{nl:"Ze was de eerste onderneemster in de streek.",en:"She was the first female entrepreneur in the region."},{nl:"De onderneemster leidde haar bedrijf met succes.",en:"The businesswoman ran her company successfully."}]},
    {label:"Adjective",value:"ondernemend (enterprising)",examples:[{nl:"Ze is ondernemend en creatief.",en:"She is enterprising and creative."},{nl:"De streek heeft een ondernemende geest.",en:"The region has an enterprising spirit."}]}
  ],
  synonyms:[{word:"de zakenman / zakenvrouw",examples:[{nl:"De zakenman reisde elke dag met de trein.",en:"The businessman travelled by train every day."},{nl:"Ze was een succesvolle zakenvrouw.",en:"She was a successful businesswoman."}]},{word:"de bedrijfsleider (manager)",examples:[{nl:"De bedrijfsleider koos voor de trein.",en:"The manager chose the train."},{nl:"Ze was bedrijfsleider van een textielfabriek.",en:"She was the manager of a textile factory."}]}],
  antonyms:[{word:"de werknemer (employee)",examples:[{nl:"De werknemer ging met de trein naar zijn werk.",en:"The employee went to work by train."},{nl:"Ze was werknemer bij een groot bedrijf.",en:"She was an employee at a large company."}]}],
  examples:[{nl:"Over ondernemers en pendelaars.",en:"About entrepreneurs and commuters."},{nl:"De komst van de trein trok veel ondernemers aan.",en:"The arrival of the train attracted many entrepreneurs."}]
},

"pendelaars":{pron:"[ˈpɛndəlaːrs]",type:"noun",typeClass:"tag-noun",
  meaning:"commuters",
  root:"From <b>pendelen</b> (to commute) + <b>-aar</b> (person who does it), plural <b>-s</b>. See <b>pendelarbeid</b>. The usual Belgian word; in the Netherlands people often say <i>forensen</i>.",
  storyQuote:S5,
  forms:[
    {label:"Singular (de)",value:"de pendelaar",examples:[{nl:"De pendelaar neemt altijd de vroege trein.",en:"The commuter always takes the early train."},{nl:"Hij is al twintig jaar pendelaar.",en:"He has been a commuter for twenty years."}]},
    {label:"Plural",value:"de pendelaars",examples:[{nl:"Over ondernemers en pendelaars.",en:"About entrepreneurs and commuters."},{nl:"Pendelaars vullen elke ochtend de treinen.",en:"Commuters fill the trains every morning."}]},
    {label:"Feminine",value:"de pendelaarster",examples:[{nl:"Ze was pendelaarster tussen Lede en Gent.",en:"She was a commuter between Lede and Ghent."},{nl:"De pendelaarster las altijd op de trein.",en:"The commuter always read on the train."}]},
    {label:"Verb",value:"pendelen",examples:[{nl:"Ze pendelt 50 km per dag.",en:"She commutes 50 km a day."},{nl:"Veel mensen pendelen naar de stad.",en:"Many people commute to the city."}]}
  ],
  synonyms:[{word:"de forensen (commuters, NL)",examples:[{nl:"De forensen uit Lede reisden naar Gent.",en:"The commuters from Lede travelled to Ghent."},{nl:"Steeds meer forensen kiezen de fiets.",en:"More and more commuters choose the bike."}]},{word:"de dagelijkse reizigers",examples:[{nl:"De dagelijkse reizigers kenden het station van buiten.",en:"The daily travellers knew the station by heart."},{nl:"De NMBS houdt rekening met de dagelijkse reizigers.",en:"The Belgian railways take the daily travellers into account."}]}],
  antonyms:[{word:"de thuiswerkers (home workers)",examples:[{nl:"Thuiswerkers hoeven niet te pendelen.",en:"Home workers don't need to commute."},{nl:"Ze werd thuiswerker en nam de trein niet meer.",en:"She started working from home and stopped taking the train."}]}],
  examples:[{nl:"Over ondernemers en pendelaars.",en:"About entrepreneurs and commuters."},{nl:"Voor pendelaars werd de trein een tweede thuis.",en:"For commuters the train became a second home."}]
},

"kostuums":{pron:"[kɔsˈtyms]",type:"noun",typeClass:"tag-noun",
  meaning:"suits / costumes",
  root:"Borrowed from French <i>costume</i>, from Italian <i>costume</i> (custom, fashion), from Latin <i>consuetudo</i> (habit). Related to English <i>costume</i> and <i>custom</i>. In Belgium <b>een kostuum</b> is the usual word for a man's suit.",
  storyQuote:S5,
  forms:[
    {label:"Singular (het)",value:"het kostuum",examples:[{nl:"Hij paste het kostuum in de winkel.",en:"He tried on the suit in the shop."},{nl:"Hij droeg een elegant kostuum.",en:"He wore an elegant suit."}]},
    {label:"Plural",value:"de kostuums",examples:[{nl:"Over kostuums en hemden.",en:"About suits and shirts."},{nl:"De kostuums worden bewaard in het museum.",en:"The costumes are kept in the museum."}]},
    {label:"Diminutive",value:"het kostuumpje",examples:[{nl:"Het kind droeg een klein kostuumpje.",en:"The child wore a little suit."},{nl:"Ze naaide een kostuumpje voor het feest.",en:"She sewed a little costume for the party."}]},
    {label:"Related",value:"het pak (suit)",examples:[{nl:"Hij droeg een pak naar het werk.",en:"He wore a suit to work."},{nl:"Hij kocht een nieuw pak voor de vergadering.",en:"He bought a new suit for the meeting."}]},
    {label:"Related",value:"de kledij / kleding (clothing)",examples:[{nl:"Historische kledij vertelt ons veel over die tijd.",en:"Historical clothing tells us a lot about that period."},{nl:"De tentoonstelling toont kledij uit de 19e eeuw.",en:"The exhibition shows clothing from the 19th century."}]}
  ],
  synonyms:[{word:"het pak (suit)",examples:[{nl:"Hij droeg een pak naar de vergadering.",en:"He wore a suit to the meeting."},{nl:"De mannen droegen pakken in de 19e eeuw.",en:"The men wore suits in the 19th century."}]},{word:"de klederdracht (traditional costume)",examples:[{nl:"Op het feest droegen ze de oude klederdracht.",en:"At the festival they wore the old traditional costume."},{nl:"Elke streek had haar eigen klederdracht.",en:"Every region had its own traditional dress."}]},{word:"de outfit",examples:[{nl:"Ze had een mooie outfit voor de gelegenheid.",en:"She had a nice outfit for the occasion."},{nl:"Ze koos een stijlvolle outfit.",en:"She chose a stylish outfit."}]}],
  antonyms:[{word:"vrijetijdskleding (casual clothes)",examples:[{nl:"In het weekend draagt hij vrijetijdskleding.",en:"At the weekend he wears casual clothes."},{nl:"Ze verkiest vrijetijdskleding boven een kostuum.",en:"She prefers casual clothes to a suit."}]}],
  examples:[{nl:"Over kostuums en hemden, over zusters en internaatsmeisjes.",en:"About suits and shirts, about nuns and boarding-school girls."},{nl:"De tentoonstelling toont historische kostuums uit de 19e eeuw.",en:"The exhibition shows historical costumes from the 19th century."}]
},

"hemden":{pron:"[ˈɦɛmdə(n)]",type:"noun",typeClass:"tag-noun",
  meaning:"shirts",
  root:"Old Dutch <i>hemede</i>, Germanic root. Related to German <i>Hemd</i>, Old English <i>hemeþe</i>. Originally an undergarment. In Belgium <b>een hemd</b> is the normal word for a (dress) shirt — Lede had a textile and clothing industry.",
  storyQuote:S5,
  forms:[
    {label:"Singular (het)",value:"het hemd",examples:[{nl:"Het hemd was van linnen gemaakt.",en:"The shirt was made of linen."},{nl:"Ze waste het hemd met de hand.",en:"She washed the shirt by hand."}]},
    {label:"Plural",value:"de hemden",examples:[{nl:"Over kostuums en hemden.",en:"About suits and shirts."},{nl:"De hemden werden in de fabriek genaaid.",en:"The shirts were sewn in the factory."}]},
    {label:"Diminutive",value:"het hemdje",examples:[{nl:"Ze droeg een wit hemdje.",en:"She wore a little white shirt."},{nl:"De baby had een mooi hemdje aan.",en:"The baby was wearing a pretty little vest."}]},
    {label:"Compound (NL)",value:"het overhemd (dress shirt)",examples:[{nl:"Hij streek zijn overhemd voor de vergadering.",en:"He ironed his dress shirt for the meeting."},{nl:"Ze kocht een wit overhemd.",en:"She bought a white dress shirt."}]},
    {label:"Proverb",value:"Het hemd is nader dan de rok",examples:[{nl:"Het hemd is nader dan de rok: hij helpt eerst zijn familie.",en:"Charity begins at home: he helps his family first."},{nl:"Ze dacht: het hemd is nader dan de rok.",en:"She thought: blood is thicker than water."}]}
  ],
  synonyms:[{word:"het shirt",examples:[{nl:"Ze droeg een mooi shirt.",en:"She wore a nice shirt."},{nl:"De shirts van de fabriek waren beroemd.",en:"The factory's shirts were famous."}]},{word:"de blouse",examples:[{nl:"Ze droeg een witte blouse naar het werk.",en:"She wore a white blouse to work."},{nl:"De blouses waren met de hand gemaakt.",en:"The blouses were handmade."}]}],
  antonyms:[{word:"de jas (coat)",examples:[{nl:"Ze trok haar jas aan over het hemd.",en:"She put her coat on over the shirt."},{nl:"De jas beschermde tegen de kou.",en:"The coat protected against the cold."}]},{word:"de broek (trousers)",examples:[{nl:"Hij droeg een broek met een hemd.",en:"He wore trousers with a shirt."},{nl:"De arbeiders droegen stevige broeken.",en:"The workers wore sturdy trousers."}]}],
  examples:[{nl:"Over kostuums en hemden: de kledingindustrie van Lede.",en:"About suits and shirts: the clothing industry of Lede."},{nl:"De fabrieken van Lede maakten fijne hemden.",en:"Lede's factories made fine shirts."}]
},

"zusters":{pron:"[ˈzʏstərs]",type:"noun",typeClass:"tag-noun",
  meaning:"sisters — here: nuns (religious sisters); also nurses",
  root:"Old Dutch <i>suster</i>, Germanic. Related to English <i>sister</i>, German <i>Schwester</i>, Latin <i>soror</i>. In Flanders <i>zuster</i> also means a Catholic nun and (older usage) a nurse. Everyday word for a sibling: <i>zus</i>.",
  storyQuote:S5,
  forms:[
    {label:"Singular (de)",value:"de zuster",examples:[{nl:"De zuster leidde het internaat.",en:"The sister (nun) ran the boarding school."},{nl:"De zuster gaf de patiënt zijn medicijnen.",en:"The nurse gave the patient his medicine."}]},
    {label:"Plural",value:"de zusters",examples:[{nl:"De zusters hadden een internaat in Lede.",en:"The sisters ran a boarding school in Lede."},{nl:"De zusters verzorgden de zieken.",en:"The sisters cared for the sick."}]},
    {label:"Informal",value:"de zus (sister)",examples:[{nl:"Mijn zus woont in Gent.",en:"My sister lives in Ghent."},{nl:"Ze gaat met haar zus op vakantie.",en:"She goes on holiday with her sister."}]},
    {label:"Diminutive",value:"het zusje (little sister)",examples:[{nl:"Ze paste op haar zusje.",en:"She looked after her little sister."},{nl:"Het zusje reisde ook mee met de trein.",en:"The little sister also came along on the train."}]},
    {label:"Religious",value:"de kloosterzuster (convent sister)",examples:[{nl:"De kloosterzusters leidden de school.",en:"The convent sisters ran the school."},{nl:"Ze trad in als kloosterzuster.",en:"She entered the convent as a sister."}]}
  ],
  synonyms:[{word:"de zus (sister, informal)",examples:[{nl:"Ze is mijn zus.",en:"She is my sister."},{nl:"Haar zus werkte in de fabriek.",en:"Her sister worked in the factory."}]},{word:"de non (nun)",examples:[{nl:"De nonnen zorgden voor het weeshuis.",en:"The nuns ran the orphanage."},{nl:"Ze werd non in een klooster.",en:"She became a nun in a convent."}]},{word:"de verpleegster (nurse)",examples:[{nl:"De verpleegster verzorgde de patiënten.",en:"The nurse cared for the patients."},{nl:"Ze was verpleegster in het ziekenhuis.",en:"She was a nurse in the hospital."}]}],
  antonyms:[{word:"de broer (brother)",examples:[{nl:"Haar broer werkte in het station.",en:"Her brother worked at the station."},{nl:"Ze heeft twee broers en een zus.",en:"She has two brothers and a sister."}]}],
  examples:[{nl:"Over zusters en internaatsmeisjes.",en:"About nuns and boarding-school girls."},{nl:"De zusters van het klooster leidden de school in Lede.",en:"The sisters of the convent ran the school in Lede."}]
},

"konden":{pron:"[ˈkɔndə(n)]",type:"verb (modal)",typeClass:"tag-verb",
  meaning:"could / were able to (past tense plural of 'kunnen')",
  root:"From <b>kunnen</b> (can, to be able to), one of the key modal verbs. Related to English <i>can</i>, German <i>können</i>. Irregular past: <i>kon</i> (singular) / <i>konden</i> (plural). With a passive: <i>konden … uitgevoerd worden</i> = could be exported.",
  storyQuote:S3,
  forms:[
    {label:"Infinitive",value:"kunnen",examples:[{nl:"Ze willen de trein kunnen nemen.",en:"They want to be able to take the train."},{nl:"Kunnen we vroeger vertrekken?",en:"Can we leave earlier?"}]},
    {label:"Present (ik / jij / hij)",value:"kan / kan (kunt) / kan",examples:[{nl:"Ik kan morgen niet komen.",en:"I can't come tomorrow."},{nl:"Kan ik u helpen?",en:"Can I help you?"}]},
    {label:"Present (wij / zij)",value:"kunnen",examples:[{nl:"Zonder trein kunnen ze niet pendelen.",en:"Without a train they can't commute."},{nl:"Treinen kunnen veel goederen vervoeren.",en:"Trains can carry a lot of goods."}]},
    {label:"Past (ik/hij)",value:"kon",examples:[{nl:"Hij kon niet op tijd komen.",en:"He couldn't arrive on time."},{nl:"Ze kon de trein nog net halen.",en:"She just managed to catch the train."}]},
    {label:"Past (wij/zij)",value:"konden",examples:[{nl:"Goederen konden makkelijker ingevoerd worden.",en:"Goods could be imported more easily."},{nl:"Ze konden nu elke dag pendelen.",en:"They could now commute every day."}]},
    {label:"Past participle",value:"gekund",examples:[{nl:"Ik heb het niet gekund.",en:"I wasn't able to do it."},{nl:"Had je dat vroeger gekund?",en:"Could you have done that before?"}]}
  ],
  synonyms:[{word:"in staat zijn (to be able to)",examples:[{nl:"Ze was in staat om elke dag te pendelen.",en:"She was able to commute every day."},{nl:"Hij is in staat om het probleem op te lossen.",en:"He is able to solve the problem."}]},{word:"mogen (to be allowed to)",examples:[{nl:"Mogen we hier fotograferen?",en:"Are we allowed to take photos here?"},{nl:"Je mag de trein nemen.",en:"You may take the train."}]}],
  antonyms:[{word:"niet kunnen (to be unable)",examples:[{nl:"Ze kon niet zonder de trein.",en:"She couldn't do without the train."},{nl:"Vroeger konden de mensen niet ver reizen.",en:"In the past people couldn't travel far."}]}],
  examples:[{nl:"Goederen en grondstoffen konden makkelijker in- en uitgevoerd worden.",en:"Goods and raw materials could be imported and exported more easily."},{nl:"Dankzij de trein konden mensen ver van huis werken.",en:"Thanks to the train, people could work far from home."}]
},

"uitgevoerd":{pron:"[ˈœy̯txəˌvuːrt]",type:"verb",typeClass:"tag-verb",
  meaning:"exported / carried out (past participle of 'uitvoeren')",
  root:"Separable verb: <b>uit</b> (out) + <b>voeren</b> (to carry, lead). Literally 'to carry out': in trade 'to export', otherwise 'to carry out' a plan. The participle puts <b>ge-</b> between the parts: <i>uit-ge-voerd</i>. On the sign: <i>in- en uitgevoerd</i> = imported and exported (<i>in-</i> stands for <i>ingevoerd</i>).",
  storyQuote:S3,
  forms:[
    {label:"Infinitive",value:"uitvoeren",examples:[{nl:"Ze wil goederen uitvoeren naar Engeland.",en:"She wants to export goods to England."},{nl:"Ze moeten het plan nog uitvoeren.",en:"They still have to carry out the plan."}]},
    {label:"Present (separable!)",value:"ik voer … uit",examples:[{nl:"Ik voer het werk zorgvuldig uit.",en:"I carry out the work carefully."},{nl:"Ze voert goederen uit naar andere landen.",en:"She exports goods to other countries."}]},
    {label:"Past participle",value:"uitgevoerd",examples:[{nl:"Goederen konden makkelijker uitgevoerd worden.",en:"Goods could be exported more easily."},{nl:"Het plan werd met succes uitgevoerd.",en:"The plan was carried out successfully."}]},
    {label:"Opposite",value:"invoeren — ingevoerd (to import)",examples:[{nl:"Ze voerden katoen in uit India.",en:"They imported cotton from India."},{nl:"Steenkool werd per trein ingevoerd.",en:"Coal was imported by train."}]},
    {label:"Noun",value:"de uitvoer (export)",examples:[{nl:"De uitvoer van textiel groeide sterk.",en:"Textile exports grew strongly."},{nl:"In- en uitvoer namen toe dankzij het spoor.",en:"Imports and exports increased thanks to the railway."}]},
    {label:"Noun",value:"de uitvoering (execution / performance)",examples:[{nl:"De uitvoering van het project duurde twee jaar.",en:"The execution of the project took two years."},{nl:"Het orkest gaf een schitterende uitvoering.",en:"The orchestra gave a brilliant performance."}]}
  ],
  synonyms:[{word:"exporteren (to export)",examples:[{nl:"Ze exporteerden wol naar Engeland.",en:"They exported wool to England."},{nl:"Het land exporteert veel landbouwproducten.",en:"The country exports a lot of farm products."}]},{word:"ten uitvoer brengen (to put into effect, formal)",examples:[{nl:"Ze brachten het plan ten uitvoer.",en:"They put the plan into effect."},{nl:"Het besluit werd ten uitvoer gebracht.",en:"The decision was put into effect."}]}],
  antonyms:[{word:"invoeren (to import)",examples:[{nl:"Ze voerden grondstoffen in met de trein.",en:"They imported raw materials by train."},{nl:"De invoer van steenkool nam toe.",en:"The import of coal increased."}]},{word:"importeren (to import)",examples:[{nl:"Ze importeerden machines uit Engeland.",en:"They imported machines from England."},{nl:"Het land importeert veel olie.",en:"The country imports a lot of oil."}]}],
  examples:[{nl:"Goederen konden makkelijker in- en uitgevoerd worden.",en:"Goods could be imported and exported more easily."},{nl:"De spoorlijn maakte het uitvoeren van producten veel goedkoper.",en:"The railway made exporting products much cheaper."}]
},

"internaatsmeisjes":{pron:"[ɪntərˈnaːtsmɛi̯ʃəs]",type:"noun",typeClass:"tag-noun",
  meaning:"boarding-school girls",
  root:"Compound: <b>internaat</b> (boarding school) + linking <b>-s-</b> + <b>meisjes</b> (girls). <i>Internaat</i> from French <i>internat</i>, Latin <i>internus</i> (inner). <i>Meisje</i> is itself a diminutive of <i>meid</i> (girl) — so it is a <b>het</b>-word: <i>het meisje</i>.",
  storyQuote:S5,
  forms:[
    {label:"Singular (het)",value:"het internaatsmeisje",examples:[{nl:"Ze was een internaatsmeisje in Gent.",en:"She was a boarding-school girl in Ghent."},{nl:"Het internaatsmeisje reisde met de trein.",en:"The boarding-school girl travelled by train."}]},
    {label:"Plural",value:"de internaatsmeisjes",examples:[{nl:"De internaatsmeisjes reisden met de trein naar huis.",en:"The boarding-school girls travelled home by train."},{nl:"Ze waren internaatsmeisjes bij de zusters.",en:"They were boarding-school girls with the nuns."}]},
    {label:"Component",value:"het internaat (boarding school)",examples:[{nl:"Ze bleef de hele week op het internaat.",en:"She stayed at the boarding school the whole week."},{nl:"Het internaat bood plaats aan 50 meisjes.",en:"The boarding school had room for 50 girls."}]},
    {label:"Component",value:"het meisje (girl)",examples:[{nl:"Het meisje reisde alleen met de trein.",en:"The girl travelled alone by train."},{nl:"De meisjes waren blij om naar huis te gaan.",en:"The girls were happy to go home."}]},
    {label:"Related",value:"de kostschool (boarding school)",examples:[{nl:"Ze ging naar de kostschool in Gent.",en:"She went to boarding school in Ghent."},{nl:"Op de kostschool leerden ze Frans en naaien.",en:"At boarding school they learned French and sewing."}]}
  ],
  synonyms:[{word:"de internen (boarders)",examples:[{nl:"De internen sliepen op school.",en:"The boarders slept at school."},{nl:"Ze was intern van maandag tot vrijdag.",en:"She was a boarder from Monday to Friday."}]},{word:"de kostschoolmeisjes",examples:[{nl:"De kostschoolmeisjes kwamen uit heel de streek.",en:"The boarding-school girls came from all over the region."},{nl:"De kostschoolmeisjes gingen op vrijdag naar huis.",en:"The boarding-school girls went home on Fridays."}]}],
  antonyms:[{word:"de externen (day pupils)",examples:[{nl:"De externen gingen elke avond naar huis.",en:"The day pupils went home every evening."},{nl:"Ze was extern en sliep thuis.",en:"She was a day pupil and slept at home."}]}],
  examples:[{nl:"Over zusters en internaatsmeisjes.",en:"About nuns and boarding-school girls."},{nl:"De internaatsmeisjes namen op vrijdagavond de trein naar huis.",en:"The boarding-school girls took the train home on Friday evenings."}]
}

};
})();

// Every inflected / other form of a card word (lowercase) → card key.
window.WORD_ALIASES = {
  "lede":"Lede","ledse":"Lede",
  "gent":"Gent","gentse":"Gent","gents":"Gent",
  "werd":"werd","werden":"werd","worden":"werd","wordt":"werd","word":"werd","geworden":"werd",
  "spoor":"spoor","sporen":"spoor",
  "verbonden":"verbonden","verbinden":"verbonden","verbindt":"verbonden","verbond":"verbonden",
  "stoom":"stoom","stoomlocomotieven":"stoom","stoomlocomotief":"stoom",
  "denderden":"denderden","denderde":"denderden","dendert":"denderden","denderen":"denderden",
  "landelijke":"landelijke","landelijk":"landelijke",
  "nieuw":"nieuw","nieuwer":"nieuw","nieuwste":"nieuw",
  "nieuwe":"nieuwe",
  "station":"station","stations":"station",
  "verschenen":"verschenen","verscheen":"verschenen","verschijnen":"verschenen","verschijnt":"verschenen",
  "ondernemingen":"ondernemingen","onderneming":"ondernemingen",
  "makkelijker":"makkelijker","makkelijk":"makkelijker",
  "kleiner":"kleiner","klein":"kleiner",
  "stap":"stap","stappen":"stap",
  "boeiende":"boeiende","boeiend":"boeiende",
  "ontdek":"ontdek","ontdekken":"ontdek",
  "verrassende":"verrassende","verrassend":"verrassende",
  "erfgoedverhalen":"erfgoedverhalen","erfgoedverhaal":"erfgoedverhalen",
  "treinen":"treinen","trein":"treinen",
  "ondernemers":"ondernemers","ondernemer":"ondernemers",
  "pendelaars":"pendelaars","pendelaar":"pendelaars",
  "kostuums":"kostuums","kostuum":"kostuums",
  "hemden":"hemden","hemd":"hemden",
  "zusters":"zusters","zuster":"zusters",
  "konden":"konden","kon":"konden",
  "uitgevoerd":"uitgevoerd","ingevoerd":"uitgevoerd",
  "internaatsmeisjes":"internaatsmeisjes","internaatsmeisje":"internaatsmeisjes"
};
