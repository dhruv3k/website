// In bad (Kaatje Luisterverhalen, aflevering 1) — word cards. See lessons/CLAUDE.md for the structure.
window.WORDS = {

"bad":{pron:"[bɑt]",type:"noun",typeClass:"tag-noun",
  meaning:"bath / bathtub (het bad); 'in bad gaan' = to take a bath",
  root:"Same Germanic word as English <i>bath</i> and German <i>Bad</i>. Note the fixed phrase <b>in bad gaan</b> without an article (like English 'go to bed'). Also in <i>badkamer</i> (bathroom), <i>zwembad</i> (swimming pool).",
  storyQuote:"Als je vuil bent, moet je in bad, of je nu wilt of niet.",
  forms:[
    {label:"Noun (het)",value:"het bad — de baden",examples:[{nl:"Friets en Frats lieten het bad vollopen.",en:"Friets and Frats let the bath fill up."},{nl:"In het hotel waren twee baden.",en:"There were two bathtubs in the hotel."}]},
    {label:"Fixed phrase",value:"in bad gaan (to take a bath)",examples:[{nl:"In bad gaan is saai, vindt Kamiel.",en:"Taking a bath is boring, Kamiel thinks."},{nl:"De kinderen gaan elke avond in bad.",en:"The children take a bath every evening."}]},
    {label:"Compound",value:"de badkamer (bathroom)",examples:[{nl:"De zeep ligt in de badkamer.",en:"The soap is in the bathroom."},{nl:"Onze badkamer is heel klein.",en:"Our bathroom is very small."}]}
  ],
  synonyms:[{word:"de douche (shower)",examples:[{nl:"Ik neem liever een douche dan een bad.",en:"I'd rather take a shower than a bath."},{nl:"Na het voetballen gaan ze onder de douche.",en:"After football they go into the shower."}]},{word:"de badkuip (bathtub)",examples:[{nl:"De badkuip was tot de rand gevuld.",en:"The bathtub was filled to the brim."},{nl:"Er zit een goudvisje in de badkuip!",en:"There's a little goldfish in the bathtub!"}]}],
  antonyms:[],
  examples:[{nl:"Jullie moeten in bad.",en:"You (all) need to take a bath."},{nl:"In bad gaan is leuk, want dan ruik je lekker fris.",en:"Taking a bath is nice, because afterwards you smell nice and fresh."}]
},

"vuil":{pron:"[vœy̯l]",type:"adj",typeClass:"tag-adj",
  meaning:"dirty (also a noun: het vuil = dirt, rubbish)",
  root:"Related to English <i>foul</i> and German <i>faul</i> (rotten). In Flanders <b>vuil</b> is the everyday word for 'dirty'; in the Netherlands people say <i>vies</i> more often. <i>Het vuil</i> also means household rubbish.",
  storyQuote:"Soms moet dat, hè, zeker als je vuil bent.",
  forms:[
    {label:"Adjective",value:"vuil / vuile (before de-nouns)",examples:[{nl:"Ze waren vuil, echt heel vuil.",en:"They were dirty, really very dirty."},{nl:"Leg die vuile kleren in de wasmand.",en:"Put those dirty clothes in the laundry basket."}]},
    {label:"Comparative",value:"vuiler — het vuilst",examples:[{nl:"Ze waren nog nooit zo vuil geweest.",en:"They had never been so dirty."},{nl:"Kamiel was nog vuiler dan Victor.",en:"Kamiel was even dirtier than Victor."}]},
    {label:"Noun",value:"het vuil (dirt / rubbish)",examples:[{nl:"Er zit vuil onder je nagels.",en:"There's dirt under your nails."},{nl:"Zet het vuil buiten op dinsdag.",en:"Put the rubbish out on Tuesday."}]}
  ],
  synonyms:[{word:"vies (dirty, Netherlands)",examples:[{nl:"Je handen zijn vies.",en:"Your hands are dirty."},{nl:"Wat een vieze schoenen!",en:"What dirty shoes!"}]}],
  antonyms:[{word:"proper (clean, Flemish)",examples:[{nl:"Na het bad waren ze weer proper.",en:"After the bath they were clean again."},{nl:"Is je kamer al proper?",en:"Is your room clean yet?"}]},{word:"schoon (clean)",examples:[{nl:"De handdoek is schoon.",en:"The towel is clean."},{nl:"Doe een schone broek aan.",en:"Put on clean trousers."}]}],
  examples:[{nl:"Na de voetbalmatch waren Victor en Kamiel heel vuil.",en:"After the football match Victor and Kamiel were very dirty."},{nl:"Als je vuil bent, moet je je wassen.",en:"If you are dirty, you have to wash."}]
},

"proper":{pron:"[ˈproːpər]",type:"adj",typeClass:"tag-adj",
  meaning:"clean (typically Flemish; Netherlands: schoon)",
  root:"From French <b>propre</b> (clean; also 'own'), ultimately Latin <i>proprius</i>. Not the same as English <i>proper</i>! A classic Flemish word: <i>proper gewassen</i> = washed clean.",
  storyQuote:"Zijn jullie proper gewassen?",
  forms:[
    {label:"Adjective",value:"proper / propere",examples:[{nl:"Ik ben weer helemaal proper.",en:"I'm completely clean again."},{nl:"Neem een propere handdoek.",en:"Take a clean towel."}]},
    {label:"Comparative",value:"properder — het properst",examples:[{nl:"Na het schrobben was Kamiel properder dan ooit.",en:"After the scrubbing Kamiel was cleaner than ever."},{nl:"Dit is de properste kamer van het huis.",en:"This is the cleanest room in the house."}]},
    {label:"Verb",value:"kuisen (to clean, Flemish)",examples:[{nl:"Ik moet de badkamer nog kuisen.",en:"I still have to clean the bathroom."},{nl:"Zaterdag kuisen we het huis.",en:"On Saturday we clean the house."}]}
  ],
  synonyms:[{word:"schoon (clean)",examples:[{nl:"Mijn handen zijn schoon.",en:"My hands are clean."},{nl:"De vloer is weer schoon.",en:"The floor is clean again."}]}],
  antonyms:[{word:"vuil (dirty)",examples:[{nl:"Jullie zijn helemaal vuil.",en:"You're completely dirty."},{nl:"De bal is vuil van de modder.",en:"The ball is dirty from the mud."}]}],
  examples:[{nl:"Kaatje schrobde tot ze helemaal proper waren.",en:"Kaatje scrubbed until they were completely clean."},{nl:"Zijn je handen proper? Dan mag je eten.",en:"Are your hands clean? Then you may eat."}]
},

"wassen":{pron:"[ˈʋɑsə(n)]",type:"verb",typeClass:"tag-verb",
  meaning:"to wash; zich wassen = to wash (oneself)",
  root:"Germanic: English <i>wash</i>, German <i>waschen</i>. Can be reflexive: <b>ik was me</b> (I wash myself). Past tense <i>waste</i> (regular), participle <i>gewassen</i> (strong-looking, irregular!).",
  storyQuote:"Ik waste Kamiel zijn benen. Alle twee, hè.",
  forms:[
    {label:"Present",value:"ik was — jij/hij wast",examples:[{nl:"Ik was mijn handen voor het eten.",en:"I wash my hands before dinner."},{nl:"Hij wast de auto op zondag.",en:"He washes the car on Sunday."}]},
    {label:"Past",value:"waste — wasten",examples:[{nl:"Ik schrobde en waste en spoelde.",en:"I scrubbed and washed and rinsed."},{nl:"Ze wasten samen de borden.",en:"They washed the plates together."}]},
    {label:"Participle",value:"heeft gewassen",examples:[{nl:"Zijn jullie proper gewassen?",en:"Have you washed yourselves clean?"},{nl:"Ik heb de handdoeken gewassen.",en:"I've washed the towels."}]},
    {label:"Reflexive",value:"zich wassen (ik was me, jij wast je, hij wast zich)",examples:[{nl:"Was je eens goed, je bent vuil!",en:"Give yourself a good wash, you're dirty!"},{nl:"De kat wast zich met haar tong.",en:"The cat washes itself with its tongue."}]}
  ],
  synonyms:[{word:"schrobben (to scrub)",examples:[{nl:"Ik zal jullie eens goed schrobben.",en:"I'll give you a good scrub."},{nl:"Ze schrobt de vloer.",en:"She scrubs the floor."}]},{word:"kuisen (to clean, Flemish)",examples:[{nl:"Hij kuist de keuken.",en:"He cleans the kitchen."},{nl:"Kuis je schoenen voor je binnenkomt.",en:"Clean your shoes before you come in."}]}],
  antonyms:[{word:"vuil maken (to make dirty)",examples:[{nl:"Maak je kleren niet vuil!",en:"Don't get your clothes dirty!"},{nl:"De modder maakte alles vuil.",en:"The mud made everything dirty."}]}],
  examples:[{nl:"Zeg, hoe moet ik Victor nu wassen?",en:"Say, how am I supposed to wash Victor now?"},{nl:"Na het voetballen wassen de jongens zich.",en:"After football the boys wash themselves."}]
},

"poetsen":{pron:"[ˈputsə(n)]",type:"verb",typeClass:"tag-verb",
  meaning:"to brush (teeth), to polish, to clean",
  root:"Borrowed from German <i>putzen</i> (to clean). Fixed combination: <b>tanden poetsen</b> (to brush teeth). In Flanders <i>poetsen</i> is also used for cleaning in general.",
  storyQuote:"Zijn jullie tandjes gepoetst?",
  forms:[
    {label:"Present",value:"ik poets — hij poetst",examples:[{nl:"Ik poets mijn tanden twee keer per dag.",en:"I brush my teeth twice a day."},{nl:"Hij poetst zijn schoenen.",en:"He polishes his shoes."}]},
    {label:"Past",value:"poetste — poetsten",examples:[{nl:"Ze poetste haar tandjes voor het slapengaan.",en:"She brushed her little teeth before bed."},{nl:"We poetsten de ramen.",en:"We cleaned the windows."}]},
    {label:"Participle",value:"heeft gepoetst",examples:[{nl:"Heb je je tanden al gepoetst?",en:"Have you brushed your teeth yet?"},{nl:"De tandjes zijn gepoetst.",en:"The little teeth have been brushed."}]}
  ],
  synonyms:[{word:"schoonmaken (to clean)",examples:[{nl:"We maken de badkamer schoon.",en:"We clean the bathroom."},{nl:"Ze heeft alles schoongemaakt.",en:"She has cleaned everything."}]}],
  antonyms:[],
  examples:[{nl:"Eerst tandjes poetsen, dan een verhaaltje.",en:"First brush your teeth, then a story."},{nl:"Vergeet niet je tanden te poetsen.",en:"Don't forget to brush your teeth."}]
},

"kammen":{pron:"[ˈkɑmə(n)]",type:"verb",typeClass:"tag-verb",
  meaning:"to comb",
  root:"From <b>de kam</b> (comb) — English <i>comb</i>, German <i>Kamm/kämmen</i>. Participle <i>gekamd</i> (with -d, because the stem ends in m).",
  storyQuote:"Zijn jullie haartjes gekamd?",
  forms:[
    {label:"Present",value:"ik kam — hij kamt",examples:[{nl:"Ik kam mijn haar elke ochtend.",en:"I comb my hair every morning."},{nl:"Mama kamt de haartjes van de baby.",en:"Mum combs the baby's hair."}]},
    {label:"Participle",value:"heeft gekamd",examples:[{nl:"Zijn jullie haartjes gekamd?",en:"Is your hair combed?"},{nl:"Ik heb mijn haar nog niet gekamd.",en:"I haven't combed my hair yet."}]},
    {label:"Noun",value:"de kam (comb)",examples:[{nl:"Waar is mijn kam?",en:"Where is my comb?"},{nl:"De kam ligt naast de zeep.",en:"The comb is next to the soap."}]}
  ],
  synonyms:[{word:"borstelen (to brush)",examples:[{nl:"Ze borstelt haar lange haar.",en:"She brushes her long hair."},{nl:"Borstel je haar even.",en:"Brush your hair quickly."}]}],
  antonyms:[],
  examples:[{nl:"Na het bad kammen we je haartjes.",en:"After the bath we'll comb your hair."},{nl:"Heb je je haar wel gekamd?",en:"Did you actually comb your hair?"}]
},

"haartjes":{pron:"[ˈɦaːrtjəs]",type:"noun",typeClass:"tag-noun",
  meaning:"(little) hair — diminutive plural of 'het haar', used affectionately with children",
  root:"<b>het haar</b> (hair) + <b>-tje</b> + plural <b>-s</b>. English <i>hair</i>, German <i>Haar</i>. Kaatje uses diminutives (haartjes, tandjes) to sound sweet and child-friendly.",
  storyQuote:"Zijn jullie haartjes gekamd? Zijn jullie tandjes gepoetst?",
  forms:[
    {label:"Base noun",value:"het haar",examples:[{nl:"Ze heeft lang haar.",en:"She has long hair."},{nl:"Mijn haar is nat.",en:"My hair is wet."}]},
    {label:"Diminutive",value:"het haartje — de haartjes",examples:[{nl:"De baby heeft nog maar een paar haartjes.",en:"The baby only has a few little hairs."},{nl:"Er zit een haartje in mijn soep!",en:"There's a hair in my soup!"}]},
    {label:"Same pattern",value:"de tand → het tandje → de tandjes",examples:[{nl:"Zijn jullie tandjes gepoetst?",en:"Are your little teeth brushed?"},{nl:"Ons dochtertje heeft haar eerste tandje.",en:"Our little daughter has her first tooth."}]}
  ],
  synonyms:[],
  antonyms:[],
  examples:[{nl:"Kom, ik droog je haartjes.",en:"Come, I'll dry your hair."},{nl:"Je haartjes ruiken naar roosjes.",en:"Your hair smells of roses."}]
},

"modder":{pron:"[ˈmɔdər]",type:"noun",typeClass:"tag-noun",
  meaning:"mud (de modder); de modderpoel = mud puddle",
  root:"Related to English <i>mud</i> and German <i>Moder</i> (decay). <b>Modderpoel</b> = modder + <i>poel</i> (pool, puddle; English <i>pool</i>). Fixed phrase: <i>vol modder hangen</i> = to be covered in mud.",
  storyQuote:"Het veld is één grote modderpoel.",
  forms:[
    {label:"Noun (de)",value:"de modder",examples:[{nl:"Kamiel gleed uit in de modder.",en:"Kamiel slipped in the mud."},{nl:"Er zit modder op je schoenen.",en:"There's mud on your shoes."}]},
    {label:"Compound",value:"de modderpoel (mud puddle)",examples:[{nl:"Het veld is één grote modderpoel.",en:"The pitch is one big mud puddle."},{nl:"De varkens rollen in de modderpoel.",en:"The pigs roll in the mud puddle."}]},
    {label:"Adjective",value:"modderig (muddy)",examples:[{nl:"Na de regen is het pad modderig.",en:"After the rain the path is muddy."},{nl:"Doe je modderige laarzen uit.",en:"Take off your muddy boots."}]}
  ],
  synonyms:[{word:"het slijk (mud, mire)",examples:[{nl:"De auto zat vast in het slijk.",en:"The car was stuck in the mud."},{nl:"Zijn broek zat vol slijk.",en:"His trousers were covered in mud."}]}],
  antonyms:[],
  examples:[{nl:"Jullie hangen vol modder!",en:"You're covered in mud!"},{nl:"Kinderen spelen graag in de modder.",en:"Children love playing in the mud."}]
},

"regenen":{pron:"[ˈreːɣənə(n)]",type:"verb",typeClass:"tag-verb",
  meaning:"to rain (het regent = it is raining)",
  root:"From <b>de regen</b> (rain) — English <i>rain</i>, German <i>Regen</i>. Flemish speech often says <b>het is beginnen regenen</b> (no <i>te</i>, double infinitive) where standard Dutch says <i>het is gaan regenen / het is begonnen te regenen</i>.",
  storyQuote:"Het is hier intussen flink beginnen regenen.",
  forms:[
    {label:"Present",value:"het regent",examples:[{nl:"Het regent al de hele dag.",en:"It's been raining all day."},{nl:"Regent het nog?",en:"Is it still raining?"}]},
    {label:"Past / participle",value:"het regende — het heeft geregend",examples:[{nl:"Het regende hard tijdens de match.",en:"It rained hard during the match."},{nl:"Het heeft vannacht geregend.",en:"It rained last night."}]},
    {label:"Flemish",value:"het is beginnen regenen",examples:[{nl:"Het is flink beginnen regenen.",en:"It has started to rain heavily."},{nl:"Net toen we buiten kwamen, is het beginnen regenen.",en:"Just as we came outside, it started to rain."}]},
    {label:"Noun",value:"de regen (rain)",examples:[{nl:"Ze voetbalden in de regen.",en:"They played football in the rain."},{nl:"Na regen komt zonneschijn.",en:"Every cloud has a silver lining. (lit. after rain comes sunshine)"}]}
  ],
  synonyms:[{word:"gieten (to pour)",examples:[{nl:"Het giet buiten!",en:"It's pouring outside!"},{nl:"Het goot de hele middag.",en:"It poured all afternoon."}]}],
  antonyms:[{word:"de zon schijnt (the sun shines)",examples:[{nl:"Vandaag schijnt de zon.",en:"Today the sun is shining."},{nl:"Als de zon schijnt, gaan we buiten spelen.",en:"When the sun shines, we go out to play."}]}],
  examples:[{nl:"Victor en Kamiel voetbalden terwijl het regende.",en:"Victor and Kamiel played football while it was raining."},{nl:"Als het regent, wordt het veld een modderpoel.",en:"When it rains, the pitch turns into a mud puddle."}]
},

"voetballen":{pron:"[ˈvudbɑlə(n)]",type:"verb",typeClass:"tag-verb",
  meaning:"to play football (soccer)",
  root:"From <b>de voetbal</b> = <i>voet</i> (foot) + <i>bal</i> (ball), modelled on English <i>football</i>. One word as a verb: <i>ik voetbal</i>, <i>we hebben gevoetbald</i>. Football words in Flanders are often English: <i>de goal</i>, <i>de keeper</i>, <i>een pass</i>.",
  storyQuote:"Ja, wij hebben gevoetbald.",
  forms:[
    {label:"Present",value:"ik voetbal — hij voetbalt",examples:[{nl:"Ik voetbal elke woensdag.",en:"I play football every Wednesday."},{nl:"Victor voetbalt heel graag.",en:"Victor loves playing football."}]},
    {label:"Participle",value:"heeft gevoetbald",examples:[{nl:"Ze hadden heel de dag buiten gevoetbald.",en:"They had played football outside all day."},{nl:"Wij hebben gevoetbald in de regen.",en:"We played football in the rain."}]},
    {label:"Noun",value:"de voetbal (football) — de voetbalmatch",examples:[{nl:"Victor heeft de bal.",en:"Victor has the ball."},{nl:"De voetbalmatch begint om drie uur.",en:"The football match starts at three."}]}
  ],
  synonyms:[{word:"een balletje trappen (kick a ball about)",examples:[{nl:"Zullen we een balletje trappen?",en:"Shall we kick a ball about?"},{nl:"Na school trappen ze een balletje.",en:"After school they kick a ball about."}]}],
  antonyms:[],
  examples:[{nl:"Victor en Kamiel voetballen in de modder.",en:"Victor and Kamiel play football in the mud."},{nl:"Na het voetballen moeten ze in bad.",en:"After playing football they have to take a bath."}]
},

"uitglijden":{pron:"[ˈœy̯tɣlɛi̯də(n)]",type:"verb",typeClass:"tag-verb",
  meaning:"to slip (and fall); separable",
  root:"Separable: <b>uit</b> (out) + <b>glijden</b> (to glide, slide). English <i>glide</i>, German <i>gleiten/ausgleiten</i>. Strong verb: <i>gleed uit — is uitgegleden</i> (with <b>zijn</b>!).",
  storyQuote:"Als Kamiel nu niet uitgegleden was in de modder, dan was het vast en zeker een goal geweest.",
  forms:[
    {label:"Present",value:"ik glij uit — hij glijdt uit",examples:[{nl:"Pas op, je glijdt uit!",en:"Careful, you'll slip!"},{nl:"Ik glij altijd uit op het ijs.",en:"I always slip on the ice."}]},
    {label:"Past",value:"gleed uit — gleden uit",examples:[{nl:"Kamiel gleed uit in de modder.",en:"Kamiel slipped in the mud."},{nl:"Ze gleden allebei uit.",en:"They both slipped."}]},
    {label:"Participle",value:"is uitgegleden",examples:[{nl:"Kamiel is uitgegleden voor het doel.",en:"Kamiel slipped in front of the goal."},{nl:"Ben je uitgegleden op de zeep?",en:"Did you slip on the soap?"}]}
  ],
  synonyms:[{word:"vallen (to fall)",examples:[{nl:"Hij viel in de modder.",en:"He fell in the mud."},{nl:"De zeep valt in het bad.",en:"The soap falls into the bath."}]}],
  antonyms:[{word:"blijven staan (to stay standing)",examples:[{nl:"Ondanks de modder bleef Victor staan.",en:"Despite the mud, Victor stayed on his feet."},{nl:"Probeer te blijven staan.",en:"Try to stay standing."}]}],
  examples:[{nl:"Ik kan er toch niks aan doen dat ik uitgleed.",en:"It's not my fault that I slipped."},{nl:"Natte tegels zijn glad: je glijdt snel uit.",en:"Wet tiles are slippery: you slip easily."}]
},

"scoren":{pron:"[ˈskoːrə(n)]",type:"verb",typeClass:"tag-verb",
  meaning:"to score (a goal)",
  root:"Borrowed from English <i>to score</i>. Regular Dutch verb: <i>scoorde — heeft gescoord</i>. In Flanders a goal is simply <i>een goal</i>; in the Netherlands also <i>een doelpunt</i>.",
  storyQuote:"Oh, als jij gescoord had, dan hadden we gewonnen.",
  forms:[
    {label:"Present",value:"ik scoor — hij scoort",examples:[{nl:"Kamiel scoort bijna nooit.",en:"Kamiel almost never scores."},{nl:"Ik scoor een goal!",en:"I score a goal!"}]},
    {label:"Participle",value:"heeft gescoord",examples:[{nl:"Als jij gescoord had, dan hadden we gewonnen.",en:"If you had scored, we would have won."},{nl:"Victor heeft twee keer gescoord.",en:"Victor scored twice."}]},
    {label:"Related",value:"winnen — won — gewonnen",examples:[{nl:"Dan hadden we gewonnen.",en:"Then we would have won."},{nl:"Wie heeft de match gewonnen?",en:"Who won the match?"}]}
  ],
  synonyms:[{word:"een doelpunt maken (to score a goal)",examples:[{nl:"Hij maakte een mooi doelpunt.",en:"He scored a beautiful goal."},{nl:"Niemand maakte een doelpunt.",en:"Nobody scored a goal."}]}],
  antonyms:[{word:"missen (to miss)",examples:[{nl:"Hij miste de goal.",en:"He missed the goal."},{nl:"Ik mis nooit!",en:"I never miss!"}]}],
  examples:[{nl:"Het doel was vrij, maar Kamiel scoorde niet.",en:"The goal was open, but Kamiel didn't score."},{nl:"Wie het eerst scoort, wint.",en:"Whoever scores first wins."}]
},

"roepen":{pron:"[ˈrupə(n)]",type:"verb",typeClass:"tag-verb",
  meaning:"to call, to shout",
  root:"Germanic: German <i>rufen</i>, Old English <i>hrōpan</i>. Strong verb: <i>riep — riepen — heeft geroepen</i>. <b>Waarom roep jij zo?</b> = Why are you shouting like that?",
  storyQuote:"Zeg Kaatje, waarom roep jij zo?",
  forms:[
    {label:"Present",value:"ik roep — hij roept",examples:[{nl:"Waarom roep jij zo?",en:"Why are you shouting like that?"},{nl:"Mama roept: 'Eten!'",en:"Mum calls: 'Dinner!'"}]},
    {label:"Past",value:"riep — riepen",examples:[{nl:"Kaatje riep heel luid.",en:"Kaatje shouted very loudly."},{nl:"Ze riepen om hulp.",en:"They called for help."}]},
    {label:"Participle",value:"heeft geroepen",examples:[{nl:"Wie heeft mij geroepen?",en:"Who called me?"},{nl:"Ik heb drie keer geroepen!",en:"I called three times!"}]}
  ],
  synonyms:[{word:"schreeuwen (to scream, yell)",examples:[{nl:"Kamiel schreeuwde van schrik.",en:"Kamiel screamed with fright."},{nl:"Niet schreeuwen, de baby slaapt.",en:"Don't yell, the baby's sleeping."}]}],
  antonyms:[{word:"fluisteren (to whisper)",examples:[{nl:"Ze fluisterde een geheimpje.",en:"She whispered a little secret."},{nl:"Fluister maar, hij slaapt.",en:"Just whisper, he's asleep."}]}],
  examples:[{nl:"Ik roep je als het bad klaar is.",en:"I'll call you when the bath is ready."},{nl:"Victor roept: 'Ik sta vrij!'",en:"Victor shouts: 'I'm open!'"}]
},

"saai":{pron:"[saːi̯]",type:"adj",typeClass:"tag-adj",
  meaning:"boring, dull",
  root:"Originally a type of thin woollen fabric (<i>saai</i>, English <i>say</i>): plain, grey cloth became a word for 'dull'. <b>Iets saai vinden</b> = to find something boring.",
  storyQuote:"In bad gaan is saai.",
  forms:[
    {label:"Adjective",value:"saai / saaie",examples:[{nl:"In bad gaan is saai.",en:"Taking a bath is boring."},{nl:"Wat een saaie film.",en:"What a boring film."}]},
    {label:"Comparative",value:"saaier — het saaist",examples:[{nl:"Opruimen is nog saaier dan in bad gaan.",en:"Tidying up is even more boring than taking a bath."},{nl:"Dat was de saaiste dag ooit.",en:"That was the most boring day ever."}]},
    {label:"Phrase",value:"iets saai vinden",examples:[{nl:"Ik vind het nog altijd saai.",en:"I still find it boring."},{nl:"Vind jij wiskunde saai?",en:"Do you find maths boring?"}]}
  ],
  synonyms:[{word:"vervelend (boring / annoying)",examples:[{nl:"Wachten is vervelend.",en:"Waiting is tedious."},{nl:"Wat een vervelende les.",en:"What a tedious lesson."}]}],
  antonyms:[{word:"leuk (fun, nice)",examples:[{nl:"In bad gaan is leuk!",en:"Taking a bath is fun!"},{nl:"Het was een leuke dag.",en:"It was a fun day."}]},{word:"spannend (exciting)",examples:[{nl:"De match was heel spannend.",en:"The match was very exciting."},{nl:"Wat een spannend verhaal!",en:"What an exciting story!"}]}],
  examples:[{nl:"Ik vind het nog altijd saai, maar het water is wel perfect.",en:"I still think it's boring, but the water is perfect."},{nl:"Regenweer is saai voor kinderen.",en:"Rainy weather is boring for children."}]
},

"nat":{pron:"[nɑt]",type:"adj",typeClass:"tag-adj",
  meaning:"wet",
  root:"Germanic: German <i>nass</i>. Kamiel's joke: <i>het water is altijd zo nat</i> — of course it is! <b>Kletsnat</b> = soaking wet.",
  storyQuote:"En het water is altijd zo nat.",
  forms:[
    {label:"Adjective",value:"nat / natte",examples:[{nl:"Het water is nog altijd nat.",en:"The water is still wet."},{nl:"Hang die natte handdoek op.",en:"Hang up that wet towel."}]},
    {label:"Comparative",value:"natter — het natst",examples:[{nl:"Na het duiken waren ze nog natter.",en:"After diving they were even wetter."},{nl:"Dit is de natste maand van het jaar.",en:"This is the wettest month of the year."}]},
    {label:"Intensified",value:"kletsnat (soaking wet)",examples:[{nl:"Ik ben kletsnat van de regen.",en:"I'm soaking wet from the rain."},{nl:"Zijn trui was kletsnat.",en:"His sweater was soaking wet."}]}
  ],
  synonyms:[{word:"vochtig (damp)",examples:[{nl:"Het gras is nog vochtig.",en:"The grass is still damp."},{nl:"De badkamer is vochtig.",en:"The bathroom is damp."}]}],
  antonyms:[{word:"droog (dry)",examples:[{nl:"Droog je goed af na het bad.",en:"Dry yourself well after the bath."},{nl:"Is de was al droog?",en:"Is the laundry dry yet?"}]}],
  examples:[{nl:"Het water is nog altijd nat, maar het heeft een lekker temperatuurtje.",en:"The water is still wet, but it's a nice temperature."},{nl:"Je haar is nog nat.",en:"Your hair is still wet."}]
},

"gelijk":{pron:"[ɣəˈlɛi̯k]",type:"noun",typeClass:"tag-noun",
  meaning:"gelijk hebben = to be right; also adj. 'equal, the same'",
  root:"<b>gelijk</b> = 'alike, equal' (English <i>like</i>, German <i>gleich</i>). In <b>gelijk hebben</b> it means 'to be right' (lit. to have equality / justice). Dutch says 'have right', not 'be right': <i>je hebt gelijk</i>.",
  storyQuote:"Je hebt gelijk, Kaatje. Helemaal gelijk.",
  forms:[
    {label:"Phrase",value:"gelijk hebben (to be right)",examples:[{nl:"Ah, ik heb toch gelijk.",en:"Ah, I'm right after all."},{nl:"Je hebt helemaal gelijk.",en:"You're completely right."}]},
    {label:"Past",value:"gelijk hadden — gelijk gehad",examples:[{nl:"Zie je wel, ik had gelijk hoor.",en:"See, I was right."},{nl:"Kaatje heeft weer gelijk gehad.",en:"Kaatje was right again."}]},
    {label:"Opposite phrase",value:"ongelijk hebben (to be wrong)",examples:[{nl:"Je hebt ongelijk.",en:"You're wrong."},{nl:"Ik geef toe dat ik ongelijk had.",en:"I admit I was wrong."}]},
    {label:"Adjective",value:"gelijk (equal)",examples:[{nl:"Het staat gelijk: 1-1.",en:"The score is level: 1-1."},{nl:"De twee stukken zijn gelijk.",en:"The two pieces are equal."}]}
  ],
  synonyms:[{word:"juist (right, correct)",examples:[{nl:"Dat is juist!",en:"That's right!"},{nl:"Is dit het juiste antwoord?",en:"Is this the right answer?"}]}],
  antonyms:[{word:"ongelijk (wrong / unequal)",examples:[{nl:"Victor had ongelijk.",en:"Victor was wrong."},{nl:"De teams waren ongelijk.",en:"The teams were unequal."}]}],
  examples:[{nl:"Zie je wel? Ik had gelijk!",en:"See? I was right!"},{nl:"Misschien heb je gelijk.",en:"Maybe you're right."}]
},

"zagen":{pron:"[ˈzaːɣə(n)]",type:"verb",typeClass:"tag-verb",
  meaning:"(Flemish, informal) to whine, moan, nag; literally 'to saw'",
  root:"Literally <b>zagen</b> = to saw (<i>de zaag</i> = saw; English <i>saw</i>, German <i>sägen</i>). The repetitive back-and-forth noise gave it the Flemish meaning 'to go on and on, complain'. A <b>zaag</b> or <b>zageman</b> is a moaner.",
  storyQuote:"Soms kunnen Victor en Kamiel toch zo zagen, hè?",
  forms:[
    {label:"Present",value:"ik zaag — hij zaagt",examples:[{nl:"Hij zaagt altijd over het weer.",en:"He always moans about the weather."},{nl:"Zaag niet zo!",en:"Stop whining!"}]},
    {label:"Participle",value:"heeft gezaagd",examples:[{nl:"Ze hebben de hele avond gezaagd.",en:"They moaned all evening."},{nl:"Papa heeft een plank gezaagd.",en:"Dad sawed a plank. (literal meaning)"}]},
    {label:"Phrase",value:"zagen om iets (to nag for something)",examples:[{nl:"De kinderen zagen om een ijsje.",en:"The kids are nagging for an ice cream."},{nl:"Blijf niet zagen om snoep.",en:"Don't keep nagging for sweets."}]}
  ],
  synonyms:[{word:"klagen (to complain)",examples:[{nl:"Hij klaagt over het koude water.",en:"He complains about the cold water."},{nl:"Niet klagen, gewoon doen!",en:"Don't complain, just do it!"}]},{word:"zeuren (to nag, Netherlands)",examples:[{nl:"Zeur niet zo!",en:"Stop nagging!"},{nl:"Ze zeurt de hele dag.",en:"She nags all day."}]}],
  antonyms:[],
  examples:[{nl:"Niet zagen, in bad nu!",en:"No whining, into the bath now!"},{nl:"Mijn zoontje zaagt elke avond om nog een verhaaltje.",en:"My little son nags every night for one more story."}]
},

"zeep":{pron:"[zeːp]",type:"noun",typeClass:"tag-noun",
  meaning:"soap (de zeep); het zeepje = a (little) bar of soap",
  root:"Germanic: English <i>soap</i>, German <i>Seife</i>. In Flemish, de-words like <i>zeep</i> are often referred to as <b>ze</b> (she): <i>ze ruikt naar roosjes</i>, <i>ik laat ze niet vallen</i>.",
  storyQuote:"Friets, geef mij de zeep eens.",
  forms:[
    {label:"Noun (de)",value:"de zeep",examples:[{nl:"De zeep is glibberig.",en:"The soap is slippery."},{nl:"Was je handen met water en zeep.",en:"Wash your hands with soap and water."}]},
    {label:"Diminutive",value:"het zeepje",examples:[{nl:"Dag zeepje!",en:"Bye, little soap!"},{nl:"In het hotel ligt een klein zeepje.",en:"There's a little bar of soap in the hotel."}]},
    {label:"Compounds",value:"het stuk zeep, de zeepbel (soap bubble)",examples:[{nl:"Het goudvisje heeft een stuk zeep bij.",en:"The goldfish has a piece of soap with it."},{nl:"De kinderen blazen zeepbellen.",en:"The children blow soap bubbles."}]}
  ],
  synonyms:[{word:"de douchegel (shower gel)",examples:[{nl:"Deze douchegel ruikt naar citroen.",en:"This shower gel smells of lemon."},{nl:"De douchegel is op.",en:"The shower gel has run out."}]}],
  antonyms:[],
  examples:[{nl:"Amai, de zeep ruikt heel lekker naar roosjes.",en:"Wow, the soap smells really nice, of roses."},{nl:"De zeep viel in het bad.",en:"The soap fell into the bath."}]
},

"ruiken":{pron:"[ˈrœy̯kə(n)]",type:"verb",typeClass:"tag-verb",
  meaning:"to smell (ruiken naar = to smell of / like)",
  root:"Germanic: German <i>riechen</i>, English <i>reek</i>. Strong verb: <i>rook — roken — heeft geroken</i>. Note the preposition: <b>ruiken naar</b> roosjes = smell <i>of</i> roses.",
  storyQuote:"Ik ben weer helemaal proper en ik ruik helemaal naar roosjes.",
  forms:[
    {label:"Present",value:"ik ruik — hij ruikt",examples:[{nl:"Ruik ik ook naar roosjes, Victor?",en:"Do I smell of roses too, Victor?"},{nl:"De zeep ruikt heel lekker.",en:"The soap smells really nice."}]},
    {label:"Past",value:"rook — roken",examples:[{nl:"Ze roken lekker fris naar roosjes.",en:"They smelled nice and fresh, of roses."},{nl:"Het rook naar verse koffie.",en:"It smelled of fresh coffee."}]},
    {label:"Participle",value:"heeft geroken",examples:[{nl:"Heb jij die zeep al geroken?",en:"Have you smelled that soap yet?"},{nl:"Ik heb nog nooit zoiets lekkers geroken.",en:"I've never smelled anything so nice."}]},
    {label:"Noun",value:"de geur (smell, scent)",examples:[{nl:"Wat een lekkere geur!",en:"What a nice smell!"},{nl:"De geur van rozen is heerlijk.",en:"The scent of roses is lovely."}]}
  ],
  synonyms:[{word:"geuren (to give off a scent)",examples:[{nl:"De bloemen geuren in de tuin.",en:"The flowers are fragrant in the garden."},{nl:"Het hele huis geurt naar taart.",en:"The whole house smells of cake."}]}],
  antonyms:[{word:"stinken (to stink)",examples:[{nl:"Je sokken stinken!",en:"Your socks stink!"},{nl:"Na het voetballen stonken ze een beetje.",en:"After football they stank a bit."}]}],
  examples:[{nl:"Jullie ruiken allebei naar roosjes, overal.",en:"You both smell of roses, all over."},{nl:"Jouw armen ruiken ook naar roosjes.",en:"Your arms smell of roses too."}]
},

"roosje":{pron:"[ˈroːʃə]",type:"noun",typeClass:"tag-noun",
  meaning:"little rose (diminutive of 'de roos')",
  root:"<b>de roos</b> (rose) + <b>-je</b>; from Latin <i>rosa</i>, like English <i>rose</i>. The s+j sound becomes 'sh': <i>roosje</i> ≈ 'ROH-shuh'. Diminutives are <b>het</b>-words and the plural is <b>-s</b>: <i>de roosjes</i>.",
  storyQuote:"Amai, ze ruikt heel lekker naar roosjes.",
  forms:[
    {label:"Base noun",value:"de roos — de rozen",examples:[{nl:"Ze kreeg een bos rode rozen.",en:"She got a bunch of red roses."},{nl:"De roos heeft doornen.",en:"The rose has thorns."}]},
    {label:"Diminutive",value:"het roosje — de roosjes",examples:[{nl:"Ik ruik helemaal naar roosjes.",en:"I smell completely of roses."},{nl:"Op haar kleedje staan kleine roosjes.",en:"There are little roses on her dress."}]},
    {label:"Related",value:"roze (pink)",examples:[{nl:"De zeep is roze.",en:"The soap is pink."},{nl:"Ze draagt een roze trui.",en:"She wears a pink sweater."}]}
  ],
  synonyms:[{word:"de bloem (flower)",examples:[{nl:"De zeep ruikt naar bloemen.",en:"The soap smells of flowers."},{nl:"Pluk geen bloemen in het park.",en:"Don't pick flowers in the park."}]}],
  antonyms:[],
  examples:[{nl:"Ze roken lekker fris naar roosjes van de zeep.",en:"They smelled nice and fresh, of roses from the soap."},{nl:"In de tuin bloeien roosjes.",en:"Little roses are blooming in the garden."}]
},

"glibberig":{pron:"[ˈɣlɪbərəx]",type:"adj",typeClass:"tag-adj",
  meaning:"slippery, slimy",
  root:"Sound-imitating word, related to <i>glijden</i> (to slide) and English <i>glib</i>. Wet soap is the classic example: <b>zeep is glibberig</b>.",
  storyQuote:"Zeep is glibberig en jij laat ze toch maar vallen.",
  forms:[
    {label:"Adjective",value:"glibberig / glibberige",examples:[{nl:"Zeep is glibberig.",en:"Soap is slippery."},{nl:"Een vis is glibberig.",en:"A fish is slippery."}]},
    {label:"Comparative",value:"glibberiger — het glibberigst",examples:[{nl:"Natte zeep is nog glibberiger.",en:"Wet soap is even more slippery."},{nl:"Dit is de glibberigste kikker!",en:"This is the slipperiest frog!"}]}
  ],
  synonyms:[{word:"glad (slippery, smooth)",examples:[{nl:"De vloer is glad.",en:"The floor is slippery."},{nl:"Het is glad op de weg door het ijs.",en:"The road is slippery because of the ice."}]}],
  antonyms:[{word:"stroef (rough, not slippery)",examples:[{nl:"Deze badmat is stroef.",en:"This bath mat is non-slip."},{nl:"De tegels zijn stroef.",en:"The tiles are non-slip."}]}],
  examples:[{nl:"Hou de glibberige zeep goed vast!",en:"Hold on tight to the slippery soap!"},{nl:"De rotsen aan zee zijn glibberig.",en:"The rocks by the sea are slippery."}]
},

"vallen":{pron:"[ˈvɑlə(n)]",type:"verb",typeClass:"tag-verb",
  meaning:"to fall; iets laten vallen = to drop something",
  root:"Germanic: English <i>fall</i>, German <i>fallen</i>. Strong verb with <b>zijn</b>: <i>viel — is gevallen</i>. With <b>laten</b> it becomes 'to drop': <i>ik laat de zeep vallen</i>. In the perfect: <i>we hebben ze laten vallen</i> (double infinitive, no <i>gelaten</i>).",
  storyQuote:"Dat is niet waar. Ik laat ze niet vallen.",
  forms:[
    {label:"Present",value:"ik val — hij valt",examples:[{nl:"Straks valt de zeep nog in het bad.",en:"Soon the soap will end up falling in the bath."},{nl:"Pas op, je valt!",en:"Careful, you'll fall!"}]},
    {label:"Past / participle",value:"viel — is gevallen",examples:[{nl:"De zeep viel recht op het hoofd van het visje.",en:"The soap fell right on the fish's head."},{nl:"Kamiel is in de modder gevallen.",en:"Kamiel fell in the mud."}]},
    {label:"laten vallen (to drop)",value:"liet vallen — heeft laten vallen",examples:[{nl:"Wij hebben die in het bad laten vallen.",en:"We dropped it in the bath."},{nl:"Niet meer laten vallen, hè.",en:"Don't drop it again, OK?"}]}
  ],
  synonyms:[{word:"omvallen (to fall over)",examples:[{nl:"Het glas valt om.",en:"The glass falls over."},{nl:"De toren is omgevallen.",en:"The tower fell over."}]}],
  antonyms:[{word:"vasthouden (to hold on to)",examples:[{nl:"Ik hou ze vast.",en:"I'm holding on to it."},{nl:"Hou de zeep goed vast.",en:"Hold the soap tight."}]},{word:"opvangen (to catch)",examples:[{nl:"Victor vangt de bal op.",en:"Victor catches the ball."},{nl:"Kun jij de zeep opvangen?",en:"Can you catch the soap?"}]}],
  examples:[{nl:"Jij laat ze toch maar vallen.",en:"You'll just drop it anyway."},{nl:"Oeps! De zeep is in het bad gevallen.",en:"Oops! The soap has fallen into the bath."}]
},

"vasthouden":{pron:"[ˈvɑstɦɑu̯də(n)]",type:"verb",typeClass:"tag-verb",
  meaning:"to hold (on to), to hold tight; separable",
  root:"Separable: <b>vast</b> (firm, fixed; English <i>fast</i> as in 'hold fast') + <b>houden</b> (to hold/keep). Colloquially <i>ik hou</i> instead of <i>ik houd</i>. Past: <i>hield vast — heeft vastgehouden</i>.",
  storyQuote:"Nee, ik hou ze vast.",
  forms:[
    {label:"Present",value:"ik hou vast — hij houdt vast",examples:[{nl:"Ik hou de zeep vast.",en:"I'm holding the soap."},{nl:"Hij houdt de hand van zijn papa vast.",en:"He holds his dad's hand."}]},
    {label:"Past",value:"hield vast — hielden vast",examples:[{nl:"Frats hield de zeep stevig vast.",en:"Frats held the soap tightly."},{nl:"Ze hielden elkaar vast.",en:"They held on to each other."}]},
    {label:"Participle",value:"heeft vastgehouden",examples:[{nl:"Ik heb ze goed vastgehouden.",en:"I held on to it well."},{nl:"Heb je de bal vastgehouden?",en:"Did you hold on to the ball?"}]},
    {label:"Imperative",value:"Hou vast!",examples:[{nl:"Hou je goed vast!",en:"Hold on tight!"},{nl:"Hou de leuning vast.",en:"Hold the railing."}]}
  ],
  synonyms:[{word:"vastpakken (to grab)",examples:[{nl:"Pak mijn hand vast.",en:"Grab my hand."},{nl:"Hij pakte de zeep vast.",en:"He grabbed the soap."}]}],
  antonyms:[{word:"loslaten (to let go)",examples:[{nl:"Laat de zeep los!",en:"Let go of the soap!"},{nl:"Hij liet het touw los.",en:"He let go of the rope."}]}],
  examples:[{nl:"Hou de zeep vast, anders valt ze in het bad.",en:"Hold the soap, otherwise it'll fall into the bath."},{nl:"Kinderen houden graag een knuffel vast.",en:"Children like to hold a cuddly toy."}]
},

"ruzie":{pron:"[ˈryzi]",type:"noun",typeClass:"tag-noun",
  meaning:"quarrel, fight (de ruzie); ruzie maken = to quarrel",
  root:"From Old French <i>ruse</i> (trick, commotion). Fixed verb phrase: <b>ruzie maken</b> (lit. 'make quarrel') = to argue. <i>Geen ruzie maken!</i> is what every parent says.",
  storyQuote:"Hé, geen ruzie maken. Straks valt de zeep nog in het bad.",
  forms:[
    {label:"Noun (de)",value:"de ruzie — de ruzies",examples:[{nl:"Ze hadden ruzie over de zeep.",en:"They had a fight over the soap."},{nl:"Kleine ruzies zijn normaal.",en:"Small quarrels are normal."}]},
    {label:"Phrase",value:"ruzie maken (met)",examples:[{nl:"Geen ruzie maken, jongens!",en:"No fighting, boys!"},{nl:"Friets maakt ruzie met Frats.",en:"Friets is quarrelling with Frats."}]},
    {label:"Phrase",value:"ruzie hebben",examples:[{nl:"Hebben jullie weer ruzie?",en:"Are you fighting again?"},{nl:"Ze hebben nooit lang ruzie.",en:"They never fight for long."}]}
  ],
  synonyms:[{word:"de discussie (argument, discussion)",examples:[{nl:"Er was een discussie over de match.",en:"There was an argument about the match."},{nl:"Geen discussie: in bad!",en:"No arguing: into the bath!"}]}],
  antonyms:[{word:"vrede (peace)",examples:[{nl:"Na de ruzie sloten ze vrede.",en:"After the quarrel they made peace."},{nl:"Laat ons in vrede.",en:"Leave us in peace."}]}],
  examples:[{nl:"Friets en Frats maken ruzie over de zeep.",en:"Friets and Frats are quarrelling over the soap."},{nl:"Na een ruzie zeg je sorry.",en:"After a fight you say sorry."}]
},

"oplossen":{pron:"[ˈɔplɔsə(n)]",type:"verb",typeClass:"tag-verb",
  meaning:"to solve, to sort out; (also) to dissolve; separable",
  root:"Separable: <b>op</b> (up) + <b>lossen</b> (to loosen, release; English <i>loose</i>, German <i>lösen/auflösen</i>). <b>Wij lossen dat wel op</b> = We'll sort that out.",
  storyQuote:"Geen probleem. Wij lossen dat wel op. We zijn zo terug.",
  forms:[
    {label:"Present",value:"ik los op — hij lost op",examples:[{nl:"Wij lossen dat wel op.",en:"We'll sort that out."},{nl:"Zij lost elk raadsel op.",en:"She solves every riddle."}]},
    {label:"Past",value:"loste op — losten op",examples:[{nl:"Friets en Frats losten het probleem op.",en:"Friets and Frats solved the problem."},{nl:"De suiker loste op in de thee.",en:"The sugar dissolved in the tea."}]},
    {label:"Participle",value:"heeft opgelost",examples:[{nl:"Het probleem is opgelost!",en:"The problem is solved!"},{nl:"Hoe hebben ze het opgelost?",en:"How did they solve it?"}]},
    {label:"Noun",value:"de oplossing (solution)",examples:[{nl:"Ik heb een oplossing!",en:"I have a solution!"},{nl:"Duiken was de oplossing.",en:"Diving was the solution."}]}
  ],
  synonyms:[{word:"regelen (to arrange, sort out)",examples:[{nl:"Ik regel dat wel.",en:"I'll take care of that."},{nl:"Alles is geregeld.",en:"Everything is sorted."}]}],
  antonyms:[],
  examples:[{nl:"Jullie zijn waarschijnlijk benieuwd hoe Friets en Frats het konden oplossen.",en:"You're probably curious how Friets and Frats managed to solve it."},{nl:"Zeep lost langzaam op in water.",en:"Soap slowly dissolves in water."}]
},

"benieuwd":{pron:"[bəˈniʋt]",type:"adj",typeClass:"tag-adj",
  meaning:"curious, eager to know (benieuwd zijn naar = to be curious about)",
  root:"From <b>nieuw</b> (new): literally 'made eager for news'. English <i>new</i>, German <i>neugierig</i>. Common phrase: <b>Ik ben benieuwd!</b> = I can't wait to see / I wonder!",
  storyQuote:"Jullie zijn waarschijnlijk benieuwd naar hoe Friets en Frats het konden oplossen, hè?",
  forms:[
    {label:"Phrase",value:"benieuwd zijn naar",examples:[{nl:"Ik ben benieuwd naar het einde van het verhaal.",en:"I'm curious about the end of the story."},{nl:"Ze is benieuwd naar haar nieuwe school.",en:"She's curious about her new school."}]},
    {label:"Exclamation",value:"Ik ben benieuwd!",examples:[{nl:"Wel, ik was ook heel benieuwd.",en:"Well, I was very curious too."},{nl:"Wat zou er in het pakje zitten? Ik ben benieuwd!",en:"What could be in the parcel? I can't wait to see!"}]}
  ],
  synonyms:[{word:"nieuwsgierig (curious, nosy)",examples:[{nl:"Kinderen zijn nieuwsgierig.",en:"Children are curious."},{nl:"Wees niet zo nieuwsgierig!",en:"Don't be so nosy!"}]}],
  antonyms:[{word:"onverschillig (indifferent)",examples:[{nl:"Het laat hem onverschillig.",en:"He doesn't care about it."},{nl:"Ze reageerde onverschillig.",en:"She reacted indifferently."}]}],
  examples:[{nl:"Ik ben benieuwd wat er in het bad ligt.",en:"I wonder what's lying in the bath."},{nl:"Zijn jullie benieuwd hoe het afloopt?",en:"Are you curious how it ends?"}]
},

"duiken":{pron:"[ˈdœy̯kə(n)]",type:"verb",typeClass:"tag-verb",
  meaning:"to dive; de duiker = diver",
  root:"Germanic: German <i>tauchen</i>, related to English <i>duck</i> (to dip under). Strong verb: <i>dook — doken — heeft/is gedoken</i>. <b>De duiker</b> = diver.",
  storyQuote:"Ben je klaar om te duiken, Frats?",
  forms:[
    {label:"Present",value:"ik duik — hij duikt",examples:[{nl:"Wij duiken nog even terug in het bad.",en:"We're diving back into the bath for a bit."},{nl:"De eend duikt onder water.",en:"The duck dives under water."}]},
    {label:"Past",value:"dook — doken",examples:[{nl:"Friets en Frats doken naar de bodem.",en:"Friets and Frats dived to the bottom."},{nl:"Hij dook in het zwembad.",en:"He dived into the pool."}]},
    {label:"Participle",value:"heeft/is gedoken",examples:[{nl:"Ze zijn naar de bodem gedoken.",en:"They dived to the bottom."},{nl:"Heb je al eens gedoken in de zee?",en:"Have you ever dived in the sea?"}]},
    {label:"Noun",value:"de duiker — de duikers",examples:[{nl:"Wij zijn echte duikers, hè.",en:"We're real divers, you know."},{nl:"De duiker zag een haai.",en:"The diver saw a shark."}]}
  ],
  synonyms:[{word:"springen (to jump)",examples:[{nl:"Ze sprongen met een plons in het water.",en:"They jumped into the water with a splash."},{nl:"Kamiel springt uit bad.",en:"Kamiel jumps out of the bath."}]}],
  antonyms:[{word:"bovenkomen (to surface)",examples:[{nl:"Tot ze terug boven water kwamen.",en:"Until they came back up out of the water."},{nl:"De walvis komt boven om te ademen.",en:"The whale surfaces to breathe."}]}],
  examples:[{nl:"Drie, twee, één… duiken!",en:"Three, two, one… dive!"},{nl:"Met een duikbril kun je onder water kijken.",en:"With diving goggles you can see under water."}]
},

"zwemvlies":{pron:"[ˈzʋɛmvlis]",type:"noun",typeClass:"tag-noun",
  meaning:"flipper, swim fin (het zwemvlies — de zwemvliezen); also the web of a duck's foot",
  root:"<b>zwemmen</b> (to swim) + <b>het vlies</b> (membrane, thin skin; English <i>fleece</i>). The s becomes z in the plural: <i>vlies → vliezen</i> (like <i>huis → huizen</i>).",
  storyQuote:"En zwemvliezen aan onze voeten. Kijk.",
  forms:[
    {label:"Noun (het)",value:"het zwemvlies — de zwemvliezen",examples:[{nl:"Met onze zwemvliezen zwemmen wij tot de bodem.",en:"With our flippers we swim to the bottom."},{nl:"Ik ben één zwemvlies kwijt.",en:"I've lost one flipper."}]},
    {label:"Verb",value:"zwemmen — zwom — gezwommen",examples:[{nl:"Eerst zwommen ze over de buik van Kamiel.",en:"First they swam over Kamiel's belly."},{nl:"Maar zeep kan toch niet zwemmen!",en:"But soap can't swim!"}]},
    {label:"Phrase",value:"zwemvliezen aandoen (put on flippers)",examples:[{nl:"Doe je zwemvliezen aan.",en:"Put on your flippers."},{nl:"Met zwemvliezen aan loop je grappig.",en:"With flippers on you walk funnily."}]}
  ],
  synonyms:[],
  antonyms:[],
  examples:[{nl:"Een eend heeft zwemvliezen aan haar poten.",en:"A duck has webbed feet."},{nl:"Met zwemvliezen zwem je veel sneller.",en:"With flippers you swim much faster."}]
},

"duikbril":{pron:"[ˈdœy̯kbrɪl]",type:"noun",typeClass:"tag-noun",
  meaning:"diving goggles / mask (de duikbril); in the story 'duikersbril'",
  root:"<b>duiken</b> (to dive) + <b>de bril</b> (glasses; from <i>beryl</i>, the gem once used for lenses — German <i>Brille</i>). <i>Een bril</i> is singular in Dutch, unlike English 'glasses'. Phrase: <b>een bril op hebben</b> = to wear glasses.",
  storyQuote:"Ja, we hebben wel een duikersbril op, hè.",
  forms:[
    {label:"Noun (de)",value:"de duikbril — de duikbrillen",examples:[{nl:"Met onze duikbrillen kijken we op de bodem.",en:"With our goggles we look at the bottom."},{nl:"Mijn duikbril is beslagen.",en:"My goggles are fogged up."}]},
    {label:"Base noun",value:"de bril (glasses)",examples:[{nl:"Opa zoekt zijn bril.",en:"Grandpa is looking for his glasses."},{nl:"Ze draagt een rode bril.",en:"She wears red glasses."}]},
    {label:"Phrase",value:"een bril op hebben / opzetten",examples:[{nl:"We hebben een duikbril op.",en:"We're wearing diving goggles."},{nl:"Zet je duikbril op!",en:"Put your goggles on!"}]}
  ],
  synonyms:[{word:"de zwembril (swimming goggles)",examples:[{nl:"Neem je zwembril mee naar het zwembad.",en:"Take your swimming goggles to the pool."},{nl:"Met een zwembril prikken je ogen niet.",en:"With goggles your eyes don't sting."}]}],
  antonyms:[],
  examples:[{nl:"Wat zien jullie er grappig uit met die duikbril!",en:"You look so funny with those goggles!"},{nl:"Met een duikbril zie je de visjes onder water.",en:"With goggles you can see the little fish under water."}]
},

"bodem":{pron:"[ˈboːdəm]",type:"noun",typeClass:"tag-noun",
  meaning:"bottom (of the bath, sea, a container); ground, soil (de bodem)",
  root:"Germanic: English <i>bottom</i>, German <i>Boden</i>. <b>Op de bodem van het bad</b> = at the bottom of the bath.",
  storyQuote:"Oké, Frats. We zijn op de bodem van het bad.",
  forms:[
    {label:"Noun (de)",value:"de bodem — de bodems",examples:[{nl:"Ze zwommen tot de bodem van het bad.",en:"They swam to the bottom of the bath."},{nl:"Er ligt zand op de bodem van de zee.",en:"There's sand on the bottom of the sea."}]},
    {label:"Phrase",value:"op de bodem (at the bottom)",examples:[{nl:"De zeep ligt op de bodem.",en:"The soap is lying on the bottom."},{nl:"Op de bodem zag hij een schelp.",en:"On the bottom he saw a shell."}]}
  ],
  synonyms:[{word:"de grond (ground, floor)",examples:[{nl:"De zeep viel op de grond.",en:"The soap fell on the floor."},{nl:"De grond is nat.",en:"The ground is wet."}]}],
  antonyms:[{word:"het oppervlak (surface)",examples:[{nl:"Het bootje drijft op het oppervlak.",en:"The little boat floats on the surface."},{nl:"Ze zwommen terug naar het oppervlak.",en:"They swam back to the surface."}]},{word:"de rand (edge, rim)",examples:[{nl:"Het bad was tot de rand gevuld.",en:"The bath was filled to the brim."},{nl:"Ga niet op de rand zitten.",en:"Don't sit on the edge."}]}],
  examples:[{nl:"Ze zwommen van de bodem van het bad helemaal terug naar boven.",en:"They swam from the bottom of the bath all the way back up."},{nl:"Wat ligt daar op de bodem?",en:"What's that lying on the bottom?"}]
},

"kietelen":{pron:"[ˈkitələ(n)]",type:"verb",typeClass:"tag-verb",
  meaning:"to tickle; dat kietelt = that tickles",
  root:"Imitative word, related to English <i>tickle</i>, German <i>kitzeln</i>. Used intransitively too: <b>dat kietelt!</b> = that tickles!",
  storyQuote:"Dat kietelt!",
  forms:[
    {label:"Present",value:"ik kietel — het kietelt",examples:[{nl:"Dat kietelt!",en:"That tickles!"},{nl:"Papa kietelt mij onder mijn voeten.",en:"Dad tickles me under my feet."}]},
    {label:"Past",value:"kietelde — kietelden",examples:[{nl:"De zwemvliezen kietelden zijn buik.",en:"The flippers tickled his belly."},{nl:"Ze kietelde haar broertje.",en:"She tickled her little brother."}]},
    {label:"Participle",value:"heeft gekieteld",examples:[{nl:"Wie heeft mij gekieteld?",en:"Who tickled me?"},{nl:"Ik heb hem gekieteld tot hij lachte.",en:"I tickled him until he laughed."}]},
    {label:"Adjective",value:"kittelig (ticklish)",examples:[{nl:"Ben jij kittelig?",en:"Are you ticklish?"},{nl:"Kamiel is heel kittelig aan zijn buik.",en:"Kamiel is very ticklish on his belly."}]}
  ],
  synonyms:[],
  antonyms:[],
  examples:[{nl:"Friets en Frats zwemmen tussen de tenen van Victor. Dat kietelt!",en:"Friets and Frats swim between Victor's toes. That tickles!"},{nl:"Niet kietelen, ik moet lachen!",en:"Don't tickle, it makes me laugh!"}]
},

"teen":{pron:"[teːn]",type:"noun",typeClass:"tag-noun",
  meaning:"toe (de teen — de tenen)",
  root:"Germanic: English <i>toe</i>, German <i>Zehe</i>. Plural <b>tenen</b> (one e, because the syllable is open: te-nen). Don't confuse with <i>tien</i> (ten).",
  storyQuote:"Dan tussen de tenen van Victor.",
  forms:[
    {label:"Noun (de)",value:"de teen — de tenen",examples:[{nl:"Ze zwommen tussen de tenen van Victor.",en:"They swam between Victor's toes."},{nl:"Ik heb tien tenen.",en:"I have ten toes."}]},
    {label:"Diminutive",value:"het teentje",examples:[{nl:"De baby speelt met haar teentjes.",en:"The baby is playing with her little toes."},{nl:"Au, mijn kleine teentje!",en:"Ouch, my little toe!"}]},
    {label:"Related",value:"de voet — de voeten (foot)",examples:[{nl:"Zwemvliezen aan onze voeten.",en:"Flippers on our feet."},{nl:"Mijn voeten zijn koud.",en:"My feet are cold."}]}
  ],
  synonyms:[],
  antonyms:[{word:"de vinger (finger)",examples:[{nl:"Ik tel op mijn vingers.",en:"I count on my fingers."},{nl:"Steek je vinger in het water.",en:"Put your finger in the water."}]}],
  examples:[{nl:"Was ook goed tussen je tenen.",en:"Wash well between your toes too."},{nl:"Op je tenen lopen, de baby slaapt!",en:"Walk on tiptoe, the baby's sleeping!"}]
},

"buik":{pron:"[bœy̯k]",type:"noun",typeClass:"tag-noun",
  meaning:"belly, tummy (de buik); bollebuik = round tummy (playful)",
  root:"Germanic: German <i>Bauch</i>, Old English <i>būc</i>. <b>Bollebuik</b> = <i>bol</i> (round, ball-shaped) + <i>buik</i> — a cute word for a round belly. Note the Flemish possessive: <i>Kamiel zijn buik</i> = Kamiel's belly.",
  storyQuote:"Victor zijn rug, Kamiel zijn bollebuik.",
  forms:[
    {label:"Noun (de)",value:"de buik — de buiken",examples:[{nl:"Eerst zwommen ze over de buik van Kamiel.",en:"First they swam over Kamiel's belly."},{nl:"Jouw buik is heel groot.",en:"Your belly is very big."}]},
    {label:"Playful",value:"de bollebuik",examples:[{nl:"Kaatje waste Kamiel zijn bollebuik.",en:"Kaatje washed Kamiel's round tummy."},{nl:"Na het eten heb ik een bollebuik.",en:"After dinner I've got a round tummy."}]},
    {label:"Compound",value:"de buikpijn (stomach ache)",examples:[{nl:"Ik heb buikpijn.",en:"I have a stomach ache."},{nl:"Van te veel snoep krijg je buikpijn.",en:"Too many sweets give you a stomach ache."}]}
  ],
  synonyms:[{word:"de maag (stomach)",examples:[{nl:"Mijn maag knort.",en:"My stomach is rumbling."},{nl:"Hij heeft een lege maag.",en:"He has an empty stomach."}]}],
  antonyms:[{word:"de rug (back)",examples:[{nl:"Kaatje waste Victor zijn rug.",en:"Kaatje washed Victor's back."},{nl:"Ik lig op mijn rug.",en:"I'm lying on my back."}]}],
  examples:[{nl:"Jouw buik kan toch nooit door het putje.",en:"Your belly could never go down the drain."},{nl:"Mijn buik is wel een beetje groot.",en:"My belly is a bit big, admittedly."}]
},

"goudvisje":{pron:"[ˈɣɑu̯tfɪʃə]",type:"noun",typeClass:"tag-noun",
  meaning:"little goldfish (het goudvisje); de goudvis = goldfish",
  root:"<b>goud</b> (gold) + <b>vis</b> (fish; English <i>fish</i>, German <i>Fisch</i>) + <b>-je</b>. The s+j blends into 'sh': <i>visje</i> ≈ 'VISH-uh'.",
  storyQuote:"Maar Frats, dat is de zeep niet. Dat is een goudvisje.",
  forms:[
    {label:"Base noun",value:"de goudvis — de goudvissen",examples:[{nl:"De goudvis zwemt in een kom.",en:"The goldfish swims in a bowl."},{nl:"We hebben twee goudvissen.",en:"We have two goldfish."}]},
    {label:"Diminutive",value:"het goudvisje — de goudvisjes",examples:[{nl:"Wij gaan nog eens op bezoek bij het goudvisje.",en:"We're going to visit the little goldfish again."},{nl:"Het goudvisje heet Blop.",en:"The little goldfish is called Blop."}]},
    {label:"Related",value:"het visje (little fish)",examples:[{nl:"Dag visje!",en:"Bye, little fish!"},{nl:"Er zwemmen visjes in de vijver.",en:"There are little fish swimming in the pond."}]}
  ],
  synonyms:[],
  antonyms:[],
  examples:[{nl:"Het goudvisje heeft wel een stuk zeep bij.",en:"The little goldfish does have a piece of soap with it."},{nl:"Het goudvisje zegt 'blop blop'.",en:"The little goldfish says 'blop blop'."}]
},

"bult":{pron:"[bʏlt]",type:"noun",typeClass:"tag-noun",
  meaning:"bump, lump (de bult); pijn doen = to hurt",
  root:"Related to German <i>Beule</i> and English <i>bulge</i>. <b>Een bult hebben</b> = to have a bump (on your head). Also: a camel's hump. Combine with <b>pijn doen</b>: <i>dat deed pijn</i> = that hurt.",
  storyQuote:"Dat deed wel pijn, hoor. En nu heb ik een bult.",
  forms:[
    {label:"Noun (de)",value:"de bult — de bulten",examples:[{nl:"En nu heb ik een bult.",en:"And now I've got a bump."},{nl:"Een kameel heeft twee bulten.",en:"A camel has two humps."}]},
    {label:"Phrase",value:"pijn doen — deed pijn",examples:[{nl:"Dat deed wel pijn, hoor.",en:"That really did hurt, you know."},{nl:"Doet het nog pijn?",en:"Does it still hurt?"}]},
    {label:"Remedy",value:"er water op doen (put water on it)",examples:[{nl:"Ik heb er al water op gedaan.",en:"I've already put water on it."},{nl:"Doe er wat ijs op, dan gaat de bult weg.",en:"Put some ice on it, then the bump will go down."}]}
  ],
  synonyms:[{word:"de buil (bump, Netherlands)",examples:[{nl:"Hij heeft een buil op zijn hoofd.",en:"He has a bump on his head."},{nl:"De buil wordt blauw.",en:"The bump is turning blue."}]}],
  antonyms:[],
  examples:[{nl:"De zeep viel recht op zijn hoofd en nu heeft hij een bult.",en:"The soap fell right on his head and now he has a bump."},{nl:"Het is al veel beter.",en:"It's already much better."}]
},

"schrobben":{pron:"[ˈsxrɔbə(n)]",type:"verb",typeClass:"tag-verb",
  meaning:"to scrub; related: spoelen = to rinse",
  root:"Related to English <i>scrub</i> (both from Low German / Dutch sailors' words). Regular: <i>schrobde — heeft geschrobd</i>. Flemish: <b>beginnen schrobben</b> without <i>te</i>. Partner verb <b>spoelen</b> (to rinse) — <i>de wc doorspoelen</i>.",
  storyQuote:"Goed zo, dan kan ik eindelijk beginnen schrobben.",
  forms:[
    {label:"Present",value:"ik schrob — hij schrobt",examples:[{nl:"Ik schrob de vloer.",en:"I'm scrubbing the floor."},{nl:"Kaatje schrobt de jongens proper.",en:"Kaatje scrubs the boys clean."}]},
    {label:"Past",value:"schrobde — schrobden",examples:[{nl:"Ik schrobde en waste en spoelde.",en:"I scrubbed and washed and rinsed."},{nl:"Ze schrobden de hele middag.",en:"They scrubbed all afternoon."}]},
    {label:"Participle",value:"heeft geschrobd",examples:[{nl:"Ik heb ze eens goed geschrobd.",en:"I gave them a good scrub."},{nl:"De badkuip is geschrobd.",en:"The tub has been scrubbed."}]},
    {label:"Related",value:"spoelen (to rinse)",examples:[{nl:"Spoel de zeep van je armen.",en:"Rinse the soap off your arms."},{nl:"Ze spoelde tot ze helemaal proper waren.",en:"She rinsed until they were completely clean."}]}
  ],
  synonyms:[{word:"wrijven (to rub)",examples:[{nl:"Wrijf de zeep over je armen.",en:"Rub the soap over your arms."},{nl:"Hij wreef in zijn ogen.",en:"He rubbed his eyes."}]}],
  antonyms:[],
  examples:[{nl:"Dan zal ik jullie eens goed schrobben.",en:"Then I'll give you a good scrub."},{nl:"Daar ben ik zeker een uur mee bezig geweest.",en:"That took me at least an hour."}]
},

"fris":{pron:"[frɪs]",type:"adj",typeClass:"tag-adj",
  meaning:"fresh; also cool (weather) or refreshing",
  root:"Germanic: English <i>fresh</i>, German <i>frisch</i>. <b>Lekker fris</b> = nice and fresh. In Flanders <i>het is fris</i> also means 'it's chilly'. <i>Een frisdrank</i> = a soft drink.",
  storyQuote:"In bad gaan is leuk, want dan ruik je daarna lekker fris naar roosjes.",
  forms:[
    {label:"Adjective",value:"fris / frisse",examples:[{nl:"Ze roken lekker fris.",en:"They smelled nice and fresh."},{nl:"Neem een frisse handdoek.",en:"Take a fresh towel."}]},
    {label:"Comparative",value:"frisser — het frist",examples:[{nl:"Na het bad voel ik me frisser.",en:"After the bath I feel fresher."},{nl:"'s Ochtends is de lucht het frist.",en:"The air is freshest in the morning."}]},
    {label:"Weather",value:"het is fris (it's chilly)",examples:[{nl:"Het is fris vandaag, doe een jas aan.",en:"It's chilly today, put on a coat."},{nl:"'s Avonds wordt het fris.",en:"In the evening it gets chilly."}]}
  ],
  synonyms:[{word:"proper (clean)",examples:[{nl:"Ik ben weer helemaal proper.",en:"I'm completely clean again."},{nl:"Een propere badkamer ruikt fris.",en:"A clean bathroom smells fresh."}]}],
  antonyms:[{word:"muf (musty, stale)",examples:[{nl:"De kelder ruikt muf.",en:"The cellar smells musty."},{nl:"Doe het raam open, het is hier muf.",en:"Open the window, it's stuffy in here."}]}],
  examples:[{nl:"Na het bad ruiken jullie lekker fris.",en:"After the bath you smell nice and fresh."},{nl:"Wil je iets fris drinken?",en:"Would you like something cool to drink?"}]
},

"stopje":{pron:"[ˈstɔpjə]",type:"noun",typeClass:"tag-noun",
  meaning:"(little) plug, stopper (het stopje) — in the bath",
  root:"<b>de stop</b> (plug, stopper; English <i>stop/stopper</i>) + <b>-je</b>. Phrase: <b>het stopje uit het bad trekken</b> = to pull the plug out of the bath. <i>Trekken</i> = to pull (German <i>trecken</i>, English <i>trek</i>).",
  storyQuote:"Trek jij het stopje maar uit het bad, Victor, dan kan het water weglopen.",
  forms:[
    {label:"Diminutive (het)",value:"het stopje",examples:[{nl:"Trek het stopje maar uit het bad.",en:"Go ahead and pull the plug out of the bath."},{nl:"Waar is het stopje van de lavabo?",en:"Where is the plug for the washbasin?"}]},
    {label:"Verb",value:"trekken — trok — getrokken (to pull)",examples:[{nl:"Als je het stopje uit het bad trekt, loopt het water weg.",en:"If you pull the plug out of the bath, the water drains away."},{nl:"Victor trok het stopje eruit.",en:"Victor pulled the plug out."}]},
    {label:"Verb",value:"weglopen (to run off / drain away)",examples:[{nl:"Dan kan het water weglopen.",en:"Then the water can drain away."},{nl:"Al het water loopt weg.",en:"All the water drains away."}]}
  ],
  synonyms:[{word:"de stop (plug)",examples:[{nl:"Doe de stop in het bad.",en:"Put the plug in the bath."},{nl:"De stop is kwijt.",en:"The plug is lost."}]}],
  antonyms:[],
  examples:[{nl:"Victor trekt het stopje uit het bad.",en:"Victor pulls the plug out of the bath."},{nl:"Steek het stopje erin, anders loopt het bad niet vol.",en:"Put the plug in, otherwise the bath won't fill up."}]
},

"putje":{pron:"[ˈpʏtjə]",type:"noun",typeClass:"tag-noun",
  meaning:"(little) drain, plughole (het putje); de put = well, pit",
  root:"<b>de put</b> (well, pit; from Latin <i>puteus</i>, like English <i>pit</i>, German <i>Pfütze</i>) + <b>-je</b>. <b>Het putje</b> = the drain/plughole of a bath or sink.",
  storyQuote:"Dat putje is heel klein en jouw buik is heel groot.",
  forms:[
    {label:"Diminutive (het)",value:"het putje — de putjes",examples:[{nl:"Zijn jullie bang van het putje in het bad?",en:"Are you scared of the plughole in the bath?"},{nl:"Het water loopt door het putje.",en:"The water runs down the drain."}]},
    {label:"Base noun",value:"de put (well, pit)",examples:[{nl:"Op de boerderij is een oude put.",en:"There's an old well on the farm."},{nl:"Hij viel in een put.",en:"He fell into a pit."}]},
    {label:"Verb",value:"zuigen — zoog — gezogen (to suck)",examples:[{nl:"Dan word ik mee in het putje gezogen.",en:"Then I'll get sucked down the plughole too."},{nl:"De stofzuiger zuigt het stof op.",en:"The vacuum cleaner sucks up the dust."}]}
  ],
  synonyms:[{word:"de afvoer (drain)",examples:[{nl:"De afvoer is verstopt.",en:"The drain is blocked."},{nl:"Giet geen olie in de afvoer.",en:"Don't pour oil down the drain."}]}],
  antonyms:[],
  examples:[{nl:"Die kan toch nooit door het putje.",en:"That could never get through the plughole."},{nl:"Misschien dat die inderdaad niet door dat putje kan.",en:"Maybe it really can't fit through that plughole."}]
},

"schrikken":{pron:"[ˈsxrɪkə(n)]",type:"verb",typeClass:"tag-verb",
  meaning:"to get a fright, to be startled",
  root:"Germanic: German <i>erschrecken</i>, related to English <i>shriek</i>. Strong verb with <b>zijn</b>: <i>schrok — is geschrokken</i>. <b>Ik was geschrokken</b> = I'd got a fright. <i>De schrik</i> = fright.",
  storyQuote:"Ja, sorry, hoor. Ik was ook geschrokken.",
  forms:[
    {label:"Present",value:"ik schrik — hij schrikt",examples:[{nl:"Ik schrik van de donder.",en:"Thunder startles me."},{nl:"Schrik niet, ik ben het maar!",en:"Don't be scared, it's only me!"}]},
    {label:"Past",value:"schrok — schrokken",examples:[{nl:"Kamiel schrok en sprong uit het bad.",en:"Kamiel got a fright and jumped out of the bath."},{nl:"We schrokken van het lawaai.",en:"The noise startled us."}]},
    {label:"Participle",value:"is geschrokken",examples:[{nl:"Ik was ook geschrokken.",en:"I'd got a fright too."},{nl:"Ben je geschrokken?",en:"Did you get a fright?"}]},
    {label:"Noun",value:"de schrik (fright)",examples:[{nl:"Ik kreeg de schrik van mijn leven.",en:"I got the fright of my life."},{nl:"Wat een schrik!",en:"What a fright!"}]}
  ],
  synonyms:[{word:"in paniek zijn (to be in a panic)",examples:[{nl:"Hij was helemaal in paniek.",en:"He was in a complete panic."},{nl:"Geen paniek!",en:"Don't panic!"}]}],
  antonyms:[{word:"kalm blijven (to stay calm)",examples:[{nl:"Blijf kalm, er is niks aan de hand.",en:"Stay calm, nothing's wrong."},{nl:"Victor bleef kalm in het bad.",en:"Victor stayed calm in the bath."}]}],
  examples:[{nl:"Wat er toen gebeurde, had ik niet zien aankomen.",en:"I hadn't seen what happened next coming."},{nl:"De kinderen schrokken van het geroep.",en:"The children were startled by the shouting."}]
},

"bang":{pron:"[bɑŋ]",type:"adj",typeClass:"tag-adj",
  meaning:"afraid, scared (bang zijn van/voor = to be afraid of)",
  root:"Related to German <i>bange</i> (anxious). In Flanders you often hear <b>bang zijn van</b>; standard Dutch prefers <i>bang zijn voor</i>. Both: 'to be afraid of'.",
  storyQuote:"Zijn jullie bang van het putje in het bad?",
  forms:[
    {label:"Adjective",value:"bang / bange",examples:[{nl:"Kamiel was bang van het putje.",en:"Kamiel was scared of the plughole."},{nl:"Het bange konijntje verstopte zich.",en:"The scared little rabbit hid."}]},
    {label:"Comparative",value:"banger — het bangst",examples:[{nl:"Kamiel is banger dan Victor.",en:"Kamiel is more scared than Victor."},{nl:"Waar ben jij het bangst voor?",en:"What are you most afraid of?"}]},
    {label:"Phrase",value:"bang zijn voor / van",examples:[{nl:"Ik ben niet bang voor water.",en:"I'm not afraid of water."},{nl:"Ben je bang van spinnen?",en:"Are you scared of spiders?"}]}
  ],
  synonyms:[{word:"angstig (anxious, fearful)",examples:[{nl:"Het kind keek angstig rond.",en:"The child looked around fearfully."},{nl:"Ze werd angstig in het donker.",en:"She became anxious in the dark."}]}],
  antonyms:[{word:"dapper (brave)",examples:[{nl:"Friets en Frats zijn dappere duikers.",en:"Friets and Frats are brave divers."},{nl:"Wat ben jij dapper!",en:"How brave you are!"}]}],
  examples:[{nl:"Nee hè? Ik ook niet, hoor.",en:"You're not, are you? Me neither."},{nl:"Je hoeft niet bang te zijn van het putje.",en:"You don't need to be afraid of the plughole."}]
},

"amai":{pron:"[aˈmaːi̯]",type:"excl",typeClass:"tag-excl",
  meaning:"wow! / gosh! / oh my! — typically Flemish exclamation of surprise or admiration",
  root:"From <b>ach mij</b> / <i>ai mij</i> ('oh me!'), compare German <i>ach je</i>. Used only in Flanders: <i>Amai, dat is lekker!</i> Also spelled <i>amaai</i>, and <i>amai mijn frak</i> (lit. 'oh my jacket') for extra emphasis.",
  storyQuote:"Amai, ze ruikt heel lekker naar roosjes.",
  forms:[
    {label:"Surprise",value:"Amai!",examples:[{nl:"Amai, wat ben jij vuil!",en:"Wow, you're so dirty!"},{nl:"Amai, dat was snel!",en:"Wow, that was quick!"}]},
    {label:"Emphatic",value:"amai mijn frak",examples:[{nl:"Amai mijn frak, wat een modder!",en:"Oh my goodness, what a lot of mud!"},{nl:"Amai mijn frak, dat is duur!",en:"Blimey, that's expensive!"}]}
  ],
  synonyms:[{word:"wauw (wow)",examples:[{nl:"Wauw, wat een mooi bad!",en:"Wow, what a nice bath!"},{nl:"Wauw, je bent echt proper!",en:"Wow, you're really clean!"}]},{word:"goh (gosh, Netherlands)",examples:[{nl:"Goh, wat lekker!",en:"Gosh, how nice!"},{nl:"Goh, dat wist ik niet.",en:"Gosh, I didn't know that."}]}],
  antonyms:[],
  examples:[{nl:"Amai, die zeep ruikt lekker!",en:"Wow, that soap smells nice!"},{nl:"Amai, jullie hangen vol modder!",en:"Wow, you're covered in mud!"}]
},

"hè":{pron:"[ɦɛ]",type:"excl",typeClass:"tag-excl",
  meaning:"right? / isn't it? / eh? — tag at the end of a sentence; alone: 'huh?'",
  root:"Interjection used all over the Low Countries; compare English <i>eh?</i> and German <i>ne?/gell?</i>. In this episode it appears in almost every other line: <i>Raar, hè?</i>, <i>Spijtig, hè?</i>, <i>Niet meer laten vallen, hè.</i>",
  storyQuote:"Soms kunnen Victor en Kamiel toch zo zagen, hè?",
  forms:[
    {label:"Tag question",value:"…, hè?",examples:[{nl:"Raar, hè?",en:"Strange, isn't it?"},{nl:"Het verhaaltje is gedaan nu. Spijtig, hè?",en:"The story's over now. A pity, isn't it?"}]},
    {label:"Emphasis / warning",value:"…, hè!",examples:[{nl:"Niet meer laten vallen, hè.",en:"Don't drop it again, OK?"},{nl:"Wij zijn wel echte duikers, hè.",en:"We're real divers, you know."}]},
    {label:"Surprise",value:"Hè?",examples:[{nl:"Hè? Wat zeg je?",en:"Huh? What did you say?"},{nl:"Hè? Waar is de zeep?",en:"Huh? Where's the soap?"}]}
  ],
  synonyms:[{word:"hoor (you know — emphasis)",examples:[{nl:"Dat deed wel pijn, hoor.",en:"That really hurt, you know."},{nl:"Ik vind het nog altijd saai, hoor.",en:"I still think it's boring, mind you."}]},{word:"toch? (right?)",examples:[{nl:"Je komt morgen, toch?",en:"You're coming tomorrow, right?"},{nl:"Zeep kan toch niet zwemmen?",en:"Soap can't swim, can it?"}]}],
  antonyms:[],
  examples:[{nl:"Wij duiken nog even terug in het bad, hè.",en:"We're diving back into the bath for a bit, OK?"},{nl:"Doe ze de groeten daar, hè, onder water.",en:"Say hello to them down there, under the water, won't you."}]
},

"spijtig":{pron:"[ˈspɛi̯təx]",type:"adj",typeClass:"tag-adj",
  meaning:"a pity, too bad (Flemish; Netherlands: jammer)",
  root:"From <b>de spijt</b> (regret; from Old French <i>despit</i>, English <i>spite</i>). <b>Spijtig, hè?</b> = What a pity! Related: <i>spijt hebben</i> = to be sorry / regret.",
  storyQuote:"Het verhaaltje is gedaan nu. Spijtig, hè?",
  forms:[
    {label:"Adjective",value:"spijtig",examples:[{nl:"Spijtig, hè?",en:"A pity, isn't it?"},{nl:"Het is spijtig dat je niet kunt komen.",en:"It's a pity you can't come."}]},
    {label:"Noun",value:"de spijt (regret)",examples:[{nl:"Ik heb er spijt van.",en:"I regret it."},{nl:"Tot mijn spijt is het gedaan.",en:"To my regret, it's over."}]},
    {label:"Phrase",value:"gedaan zijn (to be over, Flemish)",examples:[{nl:"Het verhaaltje is gedaan nu.",en:"The story is over now."},{nl:"Is de les al gedaan?",en:"Is the lesson over already?"}]}
  ],
  synonyms:[{word:"jammer (a pity)",examples:[{nl:"Wat jammer!",en:"What a pity!"},{nl:"Het is jammer dat het regent.",en:"It's a shame it's raining."}]}],
  antonyms:[{word:"gelukkig (fortunately)",examples:[{nl:"Gelukkig is het water perfect.",en:"Fortunately the water is perfect."},{nl:"Gelukkig vonden ze de zeep.",en:"Luckily they found the soap."}]}],
  examples:[{nl:"Spijtig dat het verhaaltje al gedaan is!",en:"Too bad the story's already over!"},{nl:"Het is spijtig, maar we moeten naar huis.",en:"It's a pity, but we have to go home."}]
},

"zin":{pron:"[zɪn]",type:"noun",typeClass:"tag-noun",
  meaning:"desire, mood (zin hebben in = to feel like); also 'sentence' and 'sense'",
  root:"Related to German <i>Sinn</i> and English <i>sense</i>. <b>Zin hebben in iets</b> = to feel like / fancy something. <i>Zin hebben om te…</i> = to feel like doing… The same word means 'sentence' in grammar.",
  storyQuote:"Hebben jullie misschien nog zin in een liedje?",
  forms:[
    {label:"Phrase",value:"zin hebben in (iets)",examples:[{nl:"Hebben jullie nog zin in een liedje?",en:"Do you feel like a song?"},{nl:"Ik heb zin in een warm bad.",en:"I fancy a warm bath."}]},
    {label:"Phrase",value:"zin hebben om te + infinitive",examples:[{nl:"Ik heb geen zin om in bad te gaan.",en:"I don't feel like taking a bath."},{nl:"Heb je zin om te voetballen?",en:"Do you feel like playing football?"}]},
    {label:"Other meaning",value:"de zin — de zinnen (sentence)",examples:[{nl:"Lees de zin hardop.",en:"Read the sentence aloud."},{nl:"Maak een zin met 'zeep'.",en:"Make a sentence with 'soap'."}]}
  ],
  synonyms:[{word:"graag willen (would like)",examples:[{nl:"Ik wil graag een liedje zingen.",en:"I'd like to sing a song."},{nl:"Wil je graag nog een verhaaltje?",en:"Would you like another story?"}]}],
  antonyms:[{word:"geen zin hebben (not feel like it)",examples:[{nl:"Ik heb geen zin.",en:"I don't feel like it."},{nl:"Kamiel had geen zin in een bad.",en:"Kamiel didn't feel like a bath."}]}],
  examples:[{nl:"Heb je zin in een ijsje?",en:"Do you fancy an ice cream?"},{nl:"We hebben zin om te zingen!",en:"We feel like singing!"}]
}

};

window.WORD_ALIASES = {
  "bad":"bad","baden":"bad","badkamer":"bad","badkuip":"bad",
  "vuil":"vuil","vuile":"vuil","vuiler":"vuil","vuilst":"vuil",
  "proper":"proper","propere":"proper",
  "wassen":"wassen","wast":"wassen","waste":"wassen","wasten":"wassen","gewassen":"wassen",
  "poetsen":"poetsen","poets":"poetsen","poetst":"poetsen","gepoetst":"poetsen",
  "kammen":"kammen","kam":"kammen","kamt":"kammen","gekamd":"kammen",
  "haartjes":"haartjes","haartje":"haartjes","tandjes":"haartjes","tandje":"haartjes",
  "modder":"modder","modderpoel":"modder","modderig":"modder",
  "regenen":"regenen","regent":"regenen","regende":"regenen","geregend":"regenen","regen":"regenen",
  "voetballen":"voetballen","voetbal":"voetballen","voetbalt":"voetballen","gevoetbald":"voetballen",
  "uitglijden":"uitglijden","uitgegleden":"uitglijden","uitgleed":"uitglijden","gleed":"uitglijden","glijdt":"uitglijden",
  "scoren":"scoren","scoort":"scoren","scoorde":"scoren","gescoord":"scoren",
  "roepen":"roepen","roep":"roepen","roept":"roepen","riep":"roepen","geroepen":"roepen",
  "saai":"saai","saaie":"saai","saaier":"saai",
  "nat":"nat","natte":"nat","natter":"nat","kletsnat":"nat",
  "gelijk":"gelijk","ongelijk":"gelijk",
  "zagen":"zagen","zaagt":"zagen","zaag":"zagen","gezaagd":"zagen",
  "zeep":"zeep","zeepje":"zeep",
  "ruiken":"ruiken","ruik":"ruiken","ruikt":"ruiken","rook":"ruiken","roken":"ruiken","geroken":"ruiken",
  "roosje":"roosje","roosjes":"roosje","roos":"roosje","rozen":"roosje",
  "glibberig":"glibberig","glibberige":"glibberig",
  "vallen":"vallen","valt":"vallen","viel":"vallen","gevallen":"vallen",
  "vasthouden":"vasthouden","hou":"vasthouden","houdt":"vasthouden","vastgehouden":"vasthouden",
  "ruzie":"ruzie","ruzies":"ruzie",
  "oplossen":"oplossen","lossen":"oplossen","lost":"oplossen","opgelost":"oplossen",
  "benieuwd":"benieuwd",
  "duiken":"duiken","duik":"duiken","duikt":"duiken","dook":"duiken","doken":"duiken","gedoken":"duiken","duikers":"duiken","duiker":"duiken",
  "zwemvlies":"zwemvlies","zwemvliezen":"zwemvlies",
  "duikbril":"duikbril","duikersbril":"duikbril","duikersbrillen":"duikbril","duikbrillen":"duikbril",
  "bodem":"bodem",
  "kietelen":"kietelen","kietelt":"kietelen","kietelde":"kietelen",
  "teen":"teen","tenen":"teen","teentje":"teen",
  "buik":"buik","bollebuik":"buik",
  "goudvisje":"goudvisje","goudvis":"goudvisje","visje":"goudvisje",
  "bult":"bult",
  "schrobben":"schrobben","schrob":"schrobben","schrobde":"schrobben","geschrobd":"schrobben","spoelde":"schrobben",
  "fris":"fris","frisse":"fris",
  "stopje":"stopje","stop":"stopje",
  "putje":"putje","put":"putje",
  "schrikken":"schrikken","schrok":"schrikken","geschrokken":"schrikken",
  "bang":"bang",
  "amai":"amai",
  "hè":"hè",
  "spijtig":"spijtig",
  "zin":"zin"
};
