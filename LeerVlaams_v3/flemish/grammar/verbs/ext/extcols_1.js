// extcols_1.js: sentences for the 5 new columns (perfect, pluperfect, future, conditional, imperative)
// Verbs: zijn, hebben, worden, kunnen, moeten, willen, mogen, zullen, hoeven, gaan, werken,
//        komen, fietsen, lopen, rijden, zeggen, vertellen, spreken, praten
window.VERB_EXT = window.VERB_EXT || {};

// ─── zijn ───
VERB_EXT["zijn"] = {
  forms: { imperative: "wees!" },
  sentences: {
    perfect: {
      office: {
        simple: [
          { nl: "Lotte is nog nooit bij hem thuis geweest.", en: "Lotte has never been to his house.", tags: ["hem"], visuals: ["👩","👨","🏠"] },
          { nl: "Ben jij vandaag al bij iemand van IT geweest?", en: "Have you already been to someone from IT today?", tags: ["iemand"], visuals: ["👤","📅","💻","❓"] }
        ],
        natural: [
          { nl: "Thomas is ziek geweest, dus het project is trager gegaan dan gepland.", en: "Thomas has been ill, so the project has gone slower than planned.", tags: ["dus","comparative"], visuals: ["🧑","🤒","📋","🐢"] },
          { nl: "Het is de drukste week ooit geweest, maar Lotte is altijd rustig gebleven.", en: "It has been the busiest week ever, but Lotte has always stayed calm.", tags: ["maar","comparative"], visuals: ["📅","🔥","👩","😌"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish is gisteren bij haar thuis geweest.", en: "Krish was at her house yesterday.", tags: ["haar"], visuals: ["👦","👧","🏠"] },
          { nl: "Is er vandaag iemand in de tuin geweest?", en: "Has anyone been in the garden today?", tags: ["iemand"], visuals: ["📅","👤","🌳","❓"] }
        ],
        natural: [
          { nl: "Strea is de snelste van de klas geweest, want ze heeft elke dag geoefend.", en: "Strea has been the fastest in the class, because she practised every day.", tags: ["want","comparative"], visuals: ["👧","⚡","🏫","📅"] },
          { nl: "Hanu is sterker geweest dan de reus, hoewel hij veel kleiner is.", en: "Hanu was stronger than the giant, although he is much smaller.", tags: ["hoewel","comparative"], visuals: ["💪","🧌","🤏"] }
        ]
      }
    },
    pluperfect: {
      office: {
        simple: [
          { nl: "Lars was nog nooit bij hem in Brussel geweest.", en: "Lars had never visited him in Brussels.", tags: ["hem"], visuals: ["👨","👤","🏙️"] },
          { nl: "Niemand was ooit zo vroeg op kantoor geweest.", en: "Nobody had ever been at the office so early.", tags: ["niemand"], visuals: ["🙅","⏰","🏢"] }
        ],
        natural: [
          { nl: "Lotte was nog nooit zo moe geweest, omdat de deadline vroeger kwam dan verwacht.", en: "Lotte had never been so tired, because the deadline came earlier than expected.", tags: ["omdat","comparative"], visuals: ["👩","😴","📅","⏰"] },
          { nl: "Thomas was al in Gent geweest, dus hij kende de weg beter dan Lars.", en: "Thomas had already been to Ghent, so he knew the way better than Lars.", tags: ["dus","comparative"], visuals: ["🧑","🏰","🗺️","👨"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Strea was nog nooit bij hem thuis geweest.", en: "Strea had never been to his house.", tags: ["hem"], visuals: ["👧","👦","🏠"] },
          { nl: "Krish was al met iemand in het bos geweest.", en: "Krish had already been in the woods with someone.", tags: ["iemand"], visuals: ["👦","👤","🌲"] }
        ],
        natural: [
          { nl: "Hanu was de dapperste geweest, want hij had de kat uit de boom gered.", en: "Hanu had been the bravest, because he had rescued the cat from the tree.", tags: ["want","comparative"], visuals: ["💪","🦸","🐱","🌳"] },
          { nl: "Krish was nog nooit zo blij geweest, omdat zijn tekening de mooiste was.", en: "Krish had never been so happy, because his drawing was the most beautiful.", tags: ["omdat","comparative"], visuals: ["👦","😄","🎨","🏆"] }
        ]
      }
    },
    future: {
      office: {
        simple: [
          { nl: "Lars zal morgen de hele dag bij hem zijn.", en: "Lars will be with him all day tomorrow.", tags: ["hem"], visuals: ["👨","📅","👤"] },
          { nl: "Vrijdag zal er niemand op kantoor zijn.", en: "On Friday nobody will be at the office.", tags: ["niemand"], visuals: ["📅","🙅","🏢"] }
        ],
        natural: [
          { nl: "Het nieuwe kantoor zal groter zijn, maar het zal verder van het station liggen.", en: "The new office will be bigger, but it will be further from the station.", tags: ["maar","comparative"], visuals: ["🏢","📏","🚉"] },
          { nl: "De demo zal beter zijn dan vorig jaar, want Thomas heeft hard gewerkt.", en: "The demo will be better than last year, because Thomas has worked hard.", tags: ["want","comparative"], visuals: ["💻","👍","🧑","💪"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Hanu zal altijd een vriend voor ons zijn.", en: "Hanu will always be a friend to us.", tags: ["ons"], visuals: ["💪","🤝","👥"] },
          { nl: "Morgen zal er iets lekkers op tafel zijn.", en: "Tomorrow there will be something tasty on the table.", tags: ["iets"], visuals: ["📅","🍰","🍽️"] }
        ],
        natural: [
          { nl: "Het feest zal leuker zijn dan vorig jaar, omdat Hanu een verrassing meebrengt.", en: "The party will be more fun than last year, because Hanu is bringing a surprise.", tags: ["omdat","comparative"], visuals: ["🎉","😄","💪","🎁"] },
          { nl: "Strea zal de snelste zijn, hoewel Krish ook elke dag traint.", en: "Strea will be the fastest, although Krish also trains every day.", tags: ["hoewel","comparative"], visuals: ["👧","⚡","👦","🏃"] }
        ]
      }
    },
    conditional: {
      office: {
        simple: [
          { nl: "Het zou fijn zijn om hem te ontmoeten.", en: "It would be nice to meet him.", tags: ["hem"], visuals: ["😊","👤","🤝"] },
          { nl: "Zou er iemand vrij zijn voor een korte call?", en: "Would anyone be free for a short call?", tags: ["iemand"], visuals: ["👤","🆓","📞","❓"] }
        ],
        natural: [
          { nl: "Het zou beter zijn om thuis te werken, want de trein is vandaag trager.", en: "It would be better to work from home, because the train is slower today.", tags: ["want","comparative"], visuals: ["👍","🏠","💻","🚆"] },
          { nl: "Lotte zou blijer zijn met een kleiner team, maar de klant wil meer mensen.", en: "Lotte would be happier with a smaller team, but the client wants more people.", tags: ["maar","comparative"], visuals: ["👩","😊","👥","👤"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Het zou leuk zijn om haar te bezoeken.", en: "It would be fun to visit her.", tags: ["haar"], visuals: ["😄","👧","🏠"] },
          { nl: "Zou er iets lekkers in de koelkast zijn?", en: "Would there be something tasty in the fridge?", tags: ["iets"], visuals: ["🍰","🧊","❓"] }
        ],
        natural: [
          { nl: "Het zou leuker zijn om buiten te spelen, maar het regent.", en: "It would be more fun to play outside, but it is raining.", tags: ["maar","comparative"], visuals: ["😄","🌳","⚽","🌧️"] },
          { nl: "Met Hanu zou het werk sneller klaar zijn, want hij is erg sterk.", en: "With Hanu the work would be done faster, because he is very strong.", tags: ["want","comparative"], visuals: ["💪","🧹","⚡"] }
        ]
      }
    },
    imperative: {
      office: {
        simple: [
          { nl: "Wees vriendelijk tegen hem tijdens de vergadering.", en: "Be friendly to him during the meeting.", tags: ["hem"], visuals: ["😊","👤","📅"] },
          { nl: "Wees eerlijk en zeg het tegen iemand.", en: "Be honest and tell someone.", tags: ["iemand"], visuals: ["🙋","💬","👤"] }
        ],
        natural: [
          { nl: "Wees vandaag wat geduldiger met Thomas, want hij is nog nieuw.", en: "Be a bit more patient with Thomas today, because he is still new.", tags: ["want","comparative"], visuals: ["⏳","🧑","🆕"] },
          { nl: "Wees morgen vroeger op kantoor, omdat de klant om acht uur komt.", en: "Be at the office earlier tomorrow, because the client is coming at eight.", tags: ["omdat","comparative"], visuals: ["⏰","🏢","👤","🕗"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Wees lief voor haar en help haar even.", en: "Be kind to her and help her for a moment.", tags: ["haar"], visuals: ["💖","👧","🤝"] },
          { nl: "Wees niet bang, er is niemand onder het bed.", en: "Don't be scared, there is nobody under the bed.", tags: ["niemand"], visuals: ["😨","🙅","🛏️"] }
        ],
        natural: [
          { nl: "Wees voorzichtiger op de fiets, want de weg is gladder dan gisteren.", en: "Be more careful on the bike, because the road is more slippery than yesterday.", tags: ["want","comparative"], visuals: ["⚠️","🚲","🛣️","🧊"] },
          { nl: "Wees stil in de bib, omdat de andere kinderen rustiger willen lezen.", en: "Be quiet in the library, because the other children want to read more calmly.", tags: ["omdat","comparative"], visuals: ["🤫","📚","👧","📖"] }
        ]
      }
    }
  }
};

// ─── hebben ───
VERB_EXT["hebben"] = {
  sentences: {
    perfect: {
      office: {
        simple: [
          { nl: "Ik heb gisteren een lang gesprek met haar gehad.", en: "I had a long conversation with her yesterday.", tags: ["haar"], visuals: ["👨","📅","💬","👩"] },
          { nl: "Lotte heeft nog geen antwoord van iemand gehad.", en: "Lotte hasn't had an answer from anyone yet.", tags: ["iemand"], visuals: ["👩","📧","👤"] }
        ],
        natural: [
          { nl: "Thomas heeft meer tijd gehad dan Lars, maar zijn code is niet beter.", en: "Thomas has had more time than Lars, but his code is not better.", tags: ["maar","comparative"], visuals: ["🧑","⏳","👨","💻"] },
          { nl: "We hebben de beste week ooit gehad, want de klant heeft het contract getekend.", en: "We have had the best week ever, because the client signed the contract.", tags: ["want","comparative"], visuals: ["👥","🏆","👤","✍️"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Strea heeft een fijne dag met hem gehad.", en: "Strea had a lovely day with him.", tags: ["hem"], visuals: ["👧","☀️","👦"] },
          { nl: "Krish heeft nog nooit iets zo lekkers gehad.", en: "Krish has never had anything so tasty.", tags: ["iets"], visuals: ["👦","🍰","😋"] }
        ],
        natural: [
          { nl: "Hanu heeft het grootste stuk taart gehad, omdat hij jarig was.", en: "Hanu had the biggest piece of cake, because it was his birthday.", tags: ["omdat","comparative"], visuals: ["💪","🍰","🎂"] },
          { nl: "Wij hebben meer plezier gehad dan vorig jaar, dus we komen zeker terug.", en: "We have had more fun than last year, so we will definitely come back.", tags: ["dus","comparative"], visuals: ["👥","😄","📅","🔁"] }
        ]
      }
    },
    pluperfect: {
      office: {
        simple: [
          { nl: "Lotte had al een afspraak met hem gehad.", en: "Lotte had already had a meeting with him.", tags: ["hem"], visuals: ["👩","📅","👤"] },
          { nl: "Niemand had ooit zo'n drukke maandag gehad.", en: "Nobody had ever had such a busy Monday.", tags: ["niemand"], visuals: ["🙅","🔥","📅"] }
        ],
        natural: [
          { nl: "Lars had minder tijd gehad dan Thomas, maar hij was toch eerder klaar.", en: "Lars had had less time than Thomas, but he was still finished earlier.", tags: ["maar","comparative"], visuals: ["👨","⏳","🧑","✅"] },
          { nl: "Het team had al een betere offerte gehad, dus Lotte zei nee.", en: "The team had already had a better offer, so Lotte said no.", tags: ["dus","comparative"], visuals: ["👥","📄","👩","🙅"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Strea had nog nooit een brief van iemand gehad.", en: "Strea had never had a letter from anyone.", tags: ["iemand"], visuals: ["👧","✉️","👤"] },
          { nl: "Krish had geen tijd gehad om hem te helpen.", en: "Krish hadn't had time to help him.", tags: ["hem"], visuals: ["👦","⏰","🤝"] }
        ],
        natural: [
          { nl: "Hanu had de grootste honger gehad, want hij had de hele dag gespeeld.", en: "Hanu had been the hungriest, because he had played all day.", tags: ["want","comparative"], visuals: ["💪","🍽️","⚽","☀️"] },
          { nl: "Strea had meer geluk gehad dan Krish, omdat haar lot gewonnen had.", en: "Strea had had more luck than Krish, because her ticket had won.", tags: ["omdat","comparative"], visuals: ["👧","🍀","👦","🎟️"] }
        ]
      }
    },
    future: {
      office: {
        simple: [
          { nl: "Lars zal morgen geen tijd voor hem hebben.", en: "Lars won't have time for him tomorrow.", tags: ["hem"], visuals: ["👨","📅","⏰","👤"] },
          { nl: "Zal iemand vandaag nog vragen hebben?", en: "Will anyone still have questions today?", tags: ["iemand"], visuals: ["👤","📅","❓"] }
        ],
        natural: [
          { nl: "Het team zal meer werk hebben, maar het budget zal ook groter worden.", en: "The team will have more work, but the budget will also get bigger.", tags: ["maar","comparative"], visuals: ["👥","📚","💶","📈"] },
          { nl: "Lotte zal het drukste kwartaal hebben, omdat er drie projecten tegelijk starten.", en: "Lotte will have the busiest quarter, because three projects are starting at the same time.", tags: ["omdat","comparative"], visuals: ["👩","🔥","📅","3️⃣"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Strea zal straks iets voor je hebben.", en: "Strea will have something for you in a moment.", tags: ["iets"], visuals: ["👧","⏰","🎁","👤"] },
          { nl: "Krish zal morgen een verrassing voor haar hebben.", en: "Krish will have a surprise for her tomorrow.", tags: ["haar"], visuals: ["👦","📅","🎁","👧"] }
        ],
        natural: [
          { nl: "Hanu zal de mooiste vlieger hebben, want hij bouwt hem helemaal zelf.", en: "Hanu will have the most beautiful kite, because he is building it all by himself.", tags: ["want","comparative","hem"], visuals: ["💪","🪁","✨","🔨"] },
          { nl: "Wij zullen meer tijd hebben in de vakantie, dus we gaan vaker zwemmen.", en: "We will have more time in the holidays, so we will go swimming more often.", tags: ["dus","comparative"], visuals: ["👥","⏳","🏖️","🏊"] }
        ]
      }
    },
    conditional: {
      office: {
        simple: [
          { nl: "Zou je straks even tijd voor hem hebben?", en: "Would you have a moment for him later?", tags: ["hem"], visuals: ["👤","⏰","👨","❓"] },
          { nl: "Ik zou graag iets meer informatie hebben.", en: "I would like to have some more information.", tags: ["iets"], visuals: ["👨","🙏","ℹ️"] }
        ],
        natural: [
          { nl: "Lotte zou liever een kleiner kantoor hebben, want het huidige is te lawaaierig.", en: "Lotte would rather have a smaller office, because the current one is too noisy.", tags: ["want","comparative"], visuals: ["👩","🏢","🤏","🔊"] },
          { nl: "We zouden meer klanten hebben, maar de website is trager dan vroeger.", en: "We would have more clients, but the website is slower than before.", tags: ["maar","comparative"], visuals: ["👥","👤","🌐","🐢"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Zou iemand een potlood voor mij hebben?", en: "Would anyone have a pencil for me?", tags: ["iemand"], visuals: ["👤","✏️","👦","❓"] },
          { nl: "Hanu zou nooit schrik van iets hebben.", en: "Hanu would never be afraid of anything.", tags: ["iets"], visuals: ["💪","😨","🙅"] }
        ],
        natural: [
          { nl: "Krish zou liever een grotere fiets hebben, maar zijn oude fiets rijdt nog goed.", en: "Krish would rather have a bigger bike, but his old bike still rides well.", tags: ["maar","comparative"], visuals: ["👦","🚲","📏","👍"] },
          { nl: "Wij zouden meer plezier hebben in het park, want daar is het zonniger.", en: "We would have more fun in the park, because it is sunnier there.", tags: ["want","comparative"], visuals: ["👥","😄","🌳","☀️"] }
        ]
      }
    },
    imperative: {
      office: {
        simple: [
          { nl: "Heb even geduld met hem, alsjeblieft.", en: "Please be patient with him for a moment.", tags: ["hem"], visuals: ["⏳","👤","🙏"] },
          { nl: "Heb geen schrik om iemand iets te vragen.", en: "Don't be afraid to ask someone something.", tags: ["iemand","iets"], visuals: ["😨","👤","❓"] }
        ],
        natural: [
          { nl: "Heb wat meer vertrouwen in Thomas, want hij leert sneller dan je denkt.", en: "Have a bit more confidence in Thomas, because he learns faster than you think.", tags: ["want","comparative"], visuals: ["🤝","🧑","📚","⚡"] },
          { nl: "Heb geduld met de klant, omdat deze deadline moeilijker is dan de vorige.", en: "Be patient with the client, because this deadline is harder than the previous one.", tags: ["omdat","comparative"], visuals: ["⏳","👤","📅","😓"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Heb geen schrik, Hanu beschermt ons wel.", en: "Don't be scared, Hanu will protect us.", tags: ["ons"], visuals: ["😨","💪","🛡️","👥"] },
          { nl: "Heb een fijne dag met haar, Krish!", en: "Have a lovely day with her, Krish!", tags: ["haar"], visuals: ["☀️","👧","👦"] }
        ],
        natural: [
          { nl: "Heb wat meer geduld, want de koekjes worden lekkerder als ze afkoelen.", en: "Be a bit more patient, because the cookies get tastier when they cool down.", tags: ["want","comparative"], visuals: ["⏳","🍪","😋","❄️"] },
          { nl: "Heb respect voor de dieren, omdat ze kleiner en zwakker zijn dan jij.", en: "Respect the animals, because they are smaller and weaker than you.", tags: ["omdat","comparative"], visuals: ["🙏","🐰","🤏","👦"] }
        ]
      }
    }
  }
};

// ─── worden ───
VERB_EXT["worden"] = {
  sentences: {
    perfect: {
      office: {
        simple: [
          { nl: "Thomas is een goede vriend van hem geworden.", en: "Thomas has become a good friend of his.", tags: ["hem"], visuals: ["🧑","🤝","👨"] },
          { nl: "Is er iemand ziek geworden op kantoor?", en: "Has anyone fallen ill at the office?", tags: ["iemand"], visuals: ["👤","🤒","🏢","❓"] }
        ],
        natural: [
          { nl: "Het project is groter geworden dan gepland, dus Lotte zoekt een extra developer.", en: "The project has become bigger than planned, so Lotte is looking for an extra developer.", tags: ["dus","comparative"], visuals: ["📋","📈","👩","💻"] },
          { nl: "Thomas is sneller teamleider geworden dan Lars, hoewel hij jonger is.", en: "Thomas became team leader faster than Lars, although he is younger.", tags: ["hoewel","comparative"], visuals: ["🧑","⚡","👑","👨"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Strea is een goede vriendin van haar geworden.", en: "Strea has become a good friend of hers.", tags: ["haar"], visuals: ["👧","🤝","👧"] },
          { nl: "Krish is gisteren boos op iemand geworden.", en: "Krish got angry at someone yesterday.", tags: ["iemand"], visuals: ["👦","📅","😠","👤"] }
        ],
        natural: [
          { nl: "Hanu is sterker geworden, want hij eet elke dag al zijn groenten op.", en: "Hanu has become stronger, because he eats up all his vegetables every day.", tags: ["want","comparative"], visuals: ["💪","📈","🥦","📅"] },
          { nl: "Het is kouder geworden, dus Strea draagt haar dikste jas.", en: "It has become colder, so Strea is wearing her thickest coat.", tags: ["dus","comparative"], visuals: ["🥶","👧","🧥"] }
        ]
      }
    },
    pluperfect: {
      office: {
        simple: [
          { nl: "Thomas was al snel een vriend van hem geworden.", en: "Thomas had quickly become a friend of his.", tags: ["hem"], visuals: ["🧑","⚡","🤝","👨"] },
          { nl: "Niemand was ooit zo snel manager geworden.", en: "Nobody had ever become a manager so quickly.", tags: ["niemand"], visuals: ["🙅","⚡","👔"] }
        ],
        natural: [
          { nl: "Het was donkerder geworden, maar Lars werkte nog steeds op kantoor.", en: "It had become darker, but Lars was still working at the office.", tags: ["maar","comparative"], visuals: ["🌙","👨","💻","🏢"] },
          { nl: "De server was trager geworden, omdat iemand een grote update had gestart.", en: "The server had become slower, because someone had started a big update.", tags: ["omdat","comparative","iemand"], visuals: ["🖥️","🐢","👤","🔄"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Strea was bang geworden van iets in het bos.", en: "Strea had become scared of something in the woods.", tags: ["iets"], visuals: ["👧","😨","❓","🌲"] },
          { nl: "Krish was een beetje boos geworden op hem.", en: "Krish had become a little angry with him.", tags: ["hem"], visuals: ["👦","😠","👦"] }
        ],
        natural: [
          { nl: "Het was stiller geworden in de klas, omdat de juf een verhaal vertelde.", en: "It had become quieter in the class, because the teacher was telling a story.", tags: ["omdat","comparative"], visuals: ["🤫","🏫","👩‍🏫","📖"] },
          { nl: "Hanu was groter geworden dan zijn vader, dus hij kon de appels plukken.", en: "Hanu had become taller than his father, so he could pick the apples.", tags: ["dus","comparative"], visuals: ["💪","📏","👨","🍎"] }
        ]
      }
    },
    future: {
      office: {
        simple: [
          { nl: "Lars zal snel een goede mentor voor hem worden.", en: "Lars will soon become a good mentor for him.", tags: ["hem"], visuals: ["👨","⚡","🎓","🧑"] },
          { nl: "Dat zal voor niemand een probleem worden.", en: "That won't become a problem for anyone.", tags: ["niemand"], visuals: ["🙅","⚠️"] }
        ],
        natural: [
          { nl: "Het team zal groter worden, want Lotte neemt volgend jaar drie mensen aan.", en: "The team will get bigger, because Lotte is hiring three people next year.", tags: ["want","comparative"], visuals: ["👥","📈","👩","3️⃣"] },
          { nl: "De app zal sneller worden, hoewel de nieuwe functies veel geheugen gebruiken.", en: "The app will become faster, although the new features use a lot of memory.", tags: ["hoewel","comparative"], visuals: ["📱","⚡","🆕","💾"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Wat zal er later van hem worden?", en: "What will become of him later?", tags: ["hem"], visuals: ["❓","⏳","👦"] },
          { nl: "Het zal voor ons een leuke dag worden.", en: "It will turn into a fun day for us.", tags: ["ons"], visuals: ["👥","😄","☀️"] }
        ],
        natural: [
          { nl: "Het zal morgen warmer worden, dus we gaan zwemmen in de rivier.", en: "It will get warmer tomorrow, so we are going swimming in the river.", tags: ["dus","comparative"], visuals: ["📅","☀️","🏊","🏞️"] },
          { nl: "Krish zal sterker worden, want hij oefent elke dag met Hanu.", en: "Krish will get stronger, because he practises with Hanu every day.", tags: ["want","comparative"], visuals: ["👦","💪","📅","💪"] }
        ]
      }
    },
    conditional: {
      office: {
        simple: [
          { nl: "Lotte zou nooit echt boos op hem worden.", en: "Lotte would never really get angry with him.", tags: ["hem"], visuals: ["👩","😠","🙅","👤"] },
          { nl: "Zou iemand zenuwachtig worden voor de demo?", en: "Would anyone get nervous about the demo?", tags: ["iemand"], visuals: ["👤","😬","💻","❓"] }
        ],
        natural: [
          { nl: "Lars zou liever developer blijven dan manager worden, want hij programmeert graag.", en: "Lars would rather stay a developer than become a manager, because he likes programming.", tags: ["want","comparative"], visuals: ["👨","💻","👔","❤️"] },
          { nl: "De planning zou beter worden, maar het team heeft meer tijd nodig.", en: "The planning would get better, but the team needs more time.", tags: ["maar","comparative"], visuals: ["📅","👍","👥","⏳"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish zou nooit boos op haar worden.", en: "Krish would never get angry with her.", tags: ["haar"], visuals: ["👦","😠","🙅","👧"] },
          { nl: "Wat zou er van ons worden zonder Hanu?", en: "What would become of us without Hanu?", tags: ["ons"], visuals: ["❓","👥","💪"] }
        ],
        natural: [
          { nl: "Krish zou later astronaut willen worden, want hij vindt de sterren het mooiste.", en: "Krish would like to become an astronaut later, because he finds the stars the most beautiful.", tags: ["want","comparative"], visuals: ["👦","🧑‍🚀","⭐","😍"] },
          { nl: "Het zou kouder worden, dus Strea nam haar warmste muts mee.", en: "It was going to get colder, so Strea took her warmest hat.", tags: ["dus","comparative"], visuals: ["🥶","👧","🧢"] }
        ]
      }
    },
    imperative: {
      office: {
        simple: [ { nl: "—", en: "Not applicable", tags: [], visuals: [] }, { nl: "—", en: "Not applicable", tags: [], visuals: [] } ],
        natural: [ { nl: "—", en: "Not applicable", tags: [], visuals: [] }, { nl: "—", en: "Not applicable", tags: [], visuals: [] } ]
      },
      kids: {
        simple: [ { nl: "—", en: "Not applicable", tags: [], visuals: [] }, { nl: "—", en: "Not applicable", tags: [], visuals: [] } ],
        natural: [ { nl: "—", en: "Not applicable", tags: [], visuals: [] }, { nl: "—", en: "Not applicable", tags: [], visuals: [] } ]
      }
    }
  }
};

// ─── kunnen ───
VERB_EXT["kunnen"] = {
  sentences: {
    perfect: {
      office: {
        simple: [
          { nl: "Ik heb hem gisteren niet kunnen bellen.", en: "I wasn't able to call him yesterday.", tags: ["hem"], visuals: ["👨","👤","📅","📞"] },
          { nl: "Heeft iemand de bug al kunnen oplossen?", en: "Has anyone been able to fix the bug yet?", tags: ["iemand"], visuals: ["👤","🐛","🔧","❓"] }
        ],
        natural: [
          { nl: "Lars heeft de bug sneller kunnen oplossen, want Thomas heeft hem geholpen.", en: "Lars was able to fix the bug faster, because Thomas helped him.", tags: ["want","comparative","hem"], visuals: ["👨","🐛","⚡","🧑","🤝"] },
          { nl: "Lotte heeft niet langer kunnen blijven, omdat haar trein om vijf uur vertrok.", en: "Lotte couldn't stay any longer, because her train left at five.", tags: ["omdat","comparative"], visuals: ["👩","⏳","🚆","🕔"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish heeft haar nergens kunnen vinden.", en: "Krish couldn't find her anywhere.", tags: ["haar"], visuals: ["👦","👧","🔍"] },
          { nl: "Strea heeft niets kunnen zien in het donker.", en: "Strea couldn't see anything in the dark.", tags: ["niets"], visuals: ["👧","👀","🌑"] }
        ],
        natural: [
          { nl: "Hanu heeft de zwaarste steen kunnen tillen, want hij is heel sterk.", en: "Hanu was able to lift the heaviest stone, because he is very strong.", tags: ["want","comparative"], visuals: ["💪","🪨","🏋️"] },
          { nl: "Strea heeft beter kunnen slapen, omdat het stiller was dan gisteren.", en: "Strea was able to sleep better, because it was quieter than yesterday.", tags: ["omdat","comparative"], visuals: ["👧","😴","🤫","📅"] }
        ]
      }
    },
    pluperfect: {
      office: {
        simple: [
          { nl: "Lars had hem niet op tijd kunnen bereiken.", en: "Lars hadn't been able to reach him in time.", tags: ["hem"], visuals: ["👨","👤","⏰","📞"] },
          { nl: "Niemand had dat probleem kunnen voorspellen.", en: "Nobody could have predicted that problem.", tags: ["niemand"], visuals: ["🙅","⚠️","🔮"] }
        ],
        natural: [
          { nl: "Thomas had sneller kunnen werken, maar zijn laptop was ouder dan de rest.", en: "Thomas could have worked faster, but his laptop was older than the rest.", tags: ["maar","comparative"], visuals: ["🧑","⚡","💻","👴"] },
          { nl: "Lotte had de presentatie beter kunnen geven, hoewel de klant toch tevreden was.", en: "Lotte could have given the presentation better, although the client was satisfied anyway.", tags: ["hoewel","comparative"], visuals: ["👩","📊","👤","😊"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish had niemand kunnen vinden om mee te spelen.", en: "Krish hadn't been able to find anyone to play with.", tags: ["niemand"], visuals: ["👦","🔍","🙅","⚽"] },
          { nl: "Strea had hem bijna niet kunnen horen.", en: "Strea had barely been able to hear him.", tags: ["hem"], visuals: ["👧","👦","👂"] }
        ],
        natural: [
          { nl: "Hanu had hoger kunnen springen, maar hij wilde Krish laten winnen.", en: "Hanu could have jumped higher, but he wanted to let Krish win.", tags: ["maar","comparative"], visuals: ["💪","⬆️","👦","🏆"] },
          { nl: "Wij hadden langer kunnen spelen, want het werd pas later donker.", en: "We could have played longer, because it only got dark later.", tags: ["want","comparative"], visuals: ["👥","⚽","⏳","🌙"] }
        ]
      }
    },
    future: {
      office: {
        simple: [
          { nl: "Lars zal hem morgen niet kunnen helpen.", en: "Lars won't be able to help him tomorrow.", tags: ["hem"], visuals: ["👨","👤","📅","🤝"] },
          { nl: "Zal iemand de demo vrijdag kunnen geven?", en: "Will anyone be able to give the demo on Friday?", tags: ["iemand"], visuals: ["👤","💻","📅","❓"] }
        ],
        natural: [
          { nl: "Thomas zal sneller kunnen werken, want hij krijgt een nieuwere laptop.", en: "Thomas will be able to work faster, because he is getting a newer laptop.", tags: ["want","comparative"], visuals: ["🧑","⚡","💻","🆕"] },
          { nl: "We zullen meer klanten kunnen helpen, omdat het team groter wordt.", en: "We will be able to help more clients, because the team is getting bigger.", tags: ["omdat","comparative"], visuals: ["👥","👤","🤝","📈"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish zal haar morgen kunnen bezoeken.", en: "Krish will be able to visit her tomorrow.", tags: ["haar"], visuals: ["👦","👧","📅","🏠"] },
          { nl: "Niemand zal Hanu ooit kunnen verslaan bij armworstelen.", en: "Nobody will ever be able to beat Hanu at arm wrestling.", tags: ["niemand"], visuals: ["🙅","💪","🏆"] }
        ],
        natural: [
          { nl: "Strea zal beter kunnen lezen, want ze oefent elke avond met haar mama.", en: "Strea will be able to read better, because she practises with her mum every evening.", tags: ["want","comparative"], visuals: ["👧","📖","🌙","👩"] },
          { nl: "Hanu zal het hoogst kunnen klimmen, hoewel de boom erg glad is.", en: "Hanu will be able to climb the highest, although the tree is very slippery.", tags: ["hoewel","comparative"], visuals: ["💪","🧗","🌳","💧"] }
        ]
      }
    },
    conditional: {
      office: {
        simple: [
          { nl: "Zou jij hem straks even kunnen bellen?", en: "Could you call him in a bit?", tags: ["hem"], visuals: ["👤","👨","📞","❓"] },
          { nl: "Zou iemand mijn code kunnen nakijken?", en: "Could someone review my code?", tags: ["iemand"], visuals: ["👤","💻","🔍","❓"] }
        ],
        natural: [
          { nl: "Lars zou sneller kunnen werken, maar de vergaderingen duren altijd te lang.", en: "Lars could work faster, but the meetings always last too long.", tags: ["maar","comparative"], visuals: ["👨","⚡","📅","⏳"] },
          { nl: "Lotte zou eerder kunnen vertrekken, want het rapport is vroeger klaar dan gepland.", en: "Lotte could leave earlier, because the report is ready sooner than planned.", tags: ["want","comparative"], visuals: ["👩","🚪","📄","✅"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Zou jij haar even kunnen helpen?", en: "Could you help her for a moment?", tags: ["haar"], visuals: ["👤","👧","🤝","❓"] },
          { nl: "Zou iemand de bal kunnen pakken?", en: "Could someone grab the ball?", tags: ["iemand"], visuals: ["👤","⚽","✋","❓"] }
        ],
        natural: [
          { nl: "Krish zou hoger kunnen klimmen, maar zijn mama vindt het te gevaarlijk.", en: "Krish could climb higher, but his mum thinks it is too dangerous.", tags: ["maar","comparative"], visuals: ["👦","🧗","👩","⚠️"] },
          { nl: "Strea zou sneller kunnen lopen, want haar nieuwe schoenen zijn lichter.", en: "Strea could run faster, because her new shoes are lighter.", tags: ["want","comparative"], visuals: ["👧","🏃","👟","🪶"] }
        ]
      }
    },
    imperative: {
      office: {
        simple: [ { nl: "—", en: "Not applicable", tags: [], visuals: [] }, { nl: "—", en: "Not applicable", tags: [], visuals: [] } ],
        natural: [ { nl: "—", en: "Not applicable", tags: [], visuals: [] }, { nl: "—", en: "Not applicable", tags: [], visuals: [] } ]
      },
      kids: {
        simple: [ { nl: "—", en: "Not applicable", tags: [], visuals: [] }, { nl: "—", en: "Not applicable", tags: [], visuals: [] } ],
        natural: [ { nl: "—", en: "Not applicable", tags: [], visuals: [] }, { nl: "—", en: "Not applicable", tags: [], visuals: [] } ]
      }
    }
  }
};

// ─── moeten ───
VERB_EXT["moeten"] = {
  sentences: {
    perfect: {
      office: {
        simple: [
          { nl: "Lars heeft hem gisteren drie keer moeten bellen.", en: "Lars had to call him three times yesterday.", tags: ["hem"], visuals: ["👨","👤","3️⃣","📞"] },
          { nl: "Heeft iemand vandaag overuren moeten maken?", en: "Has anyone had to work overtime today?", tags: ["iemand"], visuals: ["👤","📅","⏰","❓"] }
        ],
        natural: [
          { nl: "Thomas heeft langer moeten blijven, want de server is opnieuw gecrasht.", en: "Thomas had to stay longer, because the server crashed again.", tags: ["want","comparative"], visuals: ["🧑","⏳","🖥️","💥"] },
          { nl: "Lotte heeft het rapport sneller moeten schrijven, omdat de klant het vandaag wilde.", en: "Lotte had to write the report faster, because the client wanted it today.", tags: ["omdat","comparative"], visuals: ["👩","📄","⚡","👤"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish heeft haar sorry moeten zeggen.", en: "Krish had to say sorry to her.", tags: ["haar"], visuals: ["👦","👧","🙏"] },
          { nl: "Strea heeft niets moeten betalen voor het ijsje.", en: "Strea didn't have to pay anything for the ice cream.", tags: ["niets"], visuals: ["👧","💶","🍦"] }
        ],
        natural: [
          { nl: "Hanu heeft het langst moeten wachten, maar hij kreeg het grootste ijsje.", en: "Hanu had to wait the longest, but he got the biggest ice cream.", tags: ["maar","comparative"], visuals: ["💪","⏳","🍦","📏"] },
          { nl: "Wij hebben vroeger moeten opstaan, want de bus vertrok om zeven uur.", en: "We had to get up earlier, because the bus left at seven.", tags: ["want","comparative"], visuals: ["👥","⏰","🚌","🕖"] }
        ]
      }
    },
    pluperfect: {
      office: {
        simple: [
          { nl: "Lotte had hem al eerder moeten waarschuwen.", en: "Lotte should have warned him earlier.", tags: ["hem"], visuals: ["👩","👤","⚠️"] },
          { nl: "Niemand had die fout ooit moeten maken.", en: "Nobody should ever have made that mistake.", tags: ["niemand"], visuals: ["🙅","❗"] }
        ],
        natural: [
          { nl: "Lars had beter moeten testen, want de bug was groter dan gedacht.", en: "Lars should have tested better, because the bug was bigger than thought.", tags: ["want","comparative"], visuals: ["👨","🧪","🐛","📏"] },
          { nl: "Thomas had eerder moeten vertrekken, omdat de trein naar Brussel vroeger reed.", en: "Thomas should have left earlier, because the train to Brussels ran earlier.", tags: ["omdat","comparative"], visuals: ["🧑","🚪","🚆","🏙️"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish had iets moeten zeggen tegen de juf.", en: "Krish should have said something to the teacher.", tags: ["iets"], visuals: ["👦","💬","👩‍🏫"] },
          { nl: "Strea had hem moeten helpen met de puzzel.", en: "Strea should have helped him with the puzzle.", tags: ["hem"], visuals: ["👧","👦","🧩"] }
        ],
        natural: [
          { nl: "Hanu had harder moeten lopen, want de bus was al bijna weg.", en: "Hanu should have run faster, because the bus had almost gone.", tags: ["want","comparative"], visuals: ["💪","🏃","🚌","💨"] },
          { nl: "We hadden een warmere jas moeten aandoen, omdat het buiten erg koud was.", en: "We should have put on a warmer coat, because it was very cold outside.", tags: ["omdat","comparative"], visuals: ["👥","🧥","🥶"] }
        ]
      }
    },
    future: {
      office: {
        simple: [
          { nl: "Lars zal hem morgen toch moeten bellen.", en: "Lars will have to call him tomorrow after all.", tags: ["hem"], visuals: ["👨","👤","📅","📞"] },
          { nl: "Iemand zal de klant vandaag moeten informeren.", en: "Someone will have to inform the client today.", tags: ["iemand"], visuals: ["👤","👤","📅","📧"] }
        ],
        natural: [
          { nl: "Het team zal harder moeten werken, want de deadline is vroeger dan gepland.", en: "The team will have to work harder, because the deadline is earlier than planned.", tags: ["want","comparative"], visuals: ["👥","💪","📅","⏰"] },
          { nl: "Lotte zal meer mensen moeten aannemen, omdat het project groter wordt.", en: "Lotte will have to hire more people, because the project is getting bigger.", tags: ["omdat","comparative"], visuals: ["👩","👥","📋","📈"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish zal haar morgen moeten bedanken.", en: "Krish will have to thank her tomorrow.", tags: ["haar"], visuals: ["👦","👧","📅","🙏"] },
          { nl: "Niemand zal vandaag de afwas moeten doen.", en: "Nobody will have to do the dishes today.", tags: ["niemand"], visuals: ["🙅","📅","🍽️"] }
        ],
        natural: [
          { nl: "Strea zal beter moeten oefenen, want de wedstrijd is moeilijker dan vorig jaar.", en: "Strea will have to practise better, because the competition is harder than last year.", tags: ["want","comparative"], visuals: ["👧","🎯","🏆","📅"] },
          { nl: "We zullen sneller moeten fietsen, omdat het straks gaat regenen.", en: "We will have to cycle faster, because it is going to rain soon.", tags: ["omdat","comparative"], visuals: ["👥","🚲","⚡","🌧️"] }
        ]
      }
    },
    conditional: {
      office: {
        simple: [
          { nl: "Je zou hem eens moeten bellen.", en: "You should give him a call sometime.", tags: ["hem"], visuals: ["👤","👨","📞"] },
          { nl: "Iemand zou de printer eens moeten repareren.", en: "Someone should fix the printer sometime.", tags: ["iemand"], visuals: ["👤","🖨️","🔧"] }
        ],
        natural: [
          { nl: "Lars zou meer pauzes moeten nemen, want hij werkt langer dan iedereen.", en: "Lars should take more breaks, because he works longer than everyone.", tags: ["want","comparative"], visuals: ["👨","☕","⏳","👥"] },
          { nl: "We zouden eerder moeten beginnen, maar Lotte komt pas om tien uur.", en: "We should start earlier, but Lotte only arrives at ten.", tags: ["maar","comparative"], visuals: ["👥","⏰","👩","🕙"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Je zou haar eens moeten zien dansen.", en: "You should see her dance sometime.", tags: ["haar"], visuals: ["👤","👀","👧","💃"] },
          { nl: "Krish zou iets aan de juf moeten vragen.", en: "Krish should ask the teacher something.", tags: ["iets"], visuals: ["👦","❓","👩‍🏫"] }
        ],
        natural: [
          { nl: "Hanu zou minder snoep moeten eten, hoewel hij de sterkste van de klas is.", en: "Hanu should eat fewer sweets, although he is the strongest in the class.", tags: ["hoewel","comparative"], visuals: ["💪","🍬","🏫","🏆"] },
          { nl: "We zouden vroeger moeten gaan slapen, want morgen is de schoolreis.", en: "We should go to bed earlier, because tomorrow is the school trip.", tags: ["want","comparative"], visuals: ["👥","😴","📅","🚌"] }
        ]
      }
    },
    imperative: {
      office: {
        simple: [ { nl: "—", en: "Not applicable", tags: [], visuals: [] }, { nl: "—", en: "Not applicable", tags: [], visuals: [] } ],
        natural: [ { nl: "—", en: "Not applicable", tags: [], visuals: [] }, { nl: "—", en: "Not applicable", tags: [], visuals: [] } ]
      },
      kids: {
        simple: [ { nl: "—", en: "Not applicable", tags: [], visuals: [] }, { nl: "—", en: "Not applicable", tags: [], visuals: [] } ],
        natural: [ { nl: "—", en: "Not applicable", tags: [], visuals: [] }, { nl: "—", en: "Not applicable", tags: [], visuals: [] } ]
      }
    }
  }
};

// ─── willen ───
VERB_EXT["willen"] = {
  sentences: {
    perfect: {
      office: {
        simple: [
          { nl: "Lars heeft hem nooit willen storen.", en: "Lars never wanted to disturb him.", tags: ["hem"], visuals: ["👨","👤","🤫"] },
          { nl: "Niemand heeft vandaag de demo willen geven.", en: "Nobody wanted to give the demo today.", tags: ["niemand"], visuals: ["🙅","📅","💻"] }
        ],
        natural: [
          { nl: "Thomas heeft langer willen blijven, maar de laatste trein vertrok om elf uur.", en: "Thomas wanted to stay longer, but the last train left at eleven.", tags: ["maar","comparative"], visuals: ["🧑","⏳","🚆","🕚"] },
          { nl: "Lotte heeft het kleinste team willen houden, omdat dat beter samenwerkt.", en: "Lotte wanted to keep the smallest team, because that works together better.", tags: ["omdat","comparative"], visuals: ["👩","👥","🤏","🤝"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish heeft haar een bloem willen geven.", en: "Krish wanted to give her a flower.", tags: ["haar"], visuals: ["👦","👧","🌸"] },
          { nl: "Strea heeft vanavond niets willen eten.", en: "Strea didn't want to eat anything tonight.", tags: ["niets"], visuals: ["👧","🌙","🍽️"] }
        ],
        natural: [
          { nl: "Hanu heeft de hoogste boom willen beklimmen, want hij wilde de zee zien.", en: "Hanu wanted to climb the tallest tree, because he wanted to see the sea.", tags: ["want","comparative"], visuals: ["💪","🌳","🧗","🌊"] },
          { nl: "Strea heeft langer willen spelen, maar mama riep haar naar binnen.", en: "Strea wanted to play longer, but mum called her inside.", tags: ["maar","comparative","haar"], visuals: ["👧","⚽","👩","🏠"] }
        ]
      }
    },
    pluperfect: {
      office: {
        simple: [
          { nl: "Lotte had hem eigenlijk niet willen storen.", en: "Lotte actually hadn't wanted to disturb him.", tags: ["hem"], visuals: ["👩","👤","🤫"] },
          { nl: "Iemand had de meeting willen verplaatsen.", en: "Someone had wanted to move the meeting.", tags: ["iemand"], visuals: ["👤","📅","🔀"] }
        ],
        natural: [
          { nl: "Lars had sneller willen werken, maar de wifi was trager dan ooit.", en: "Lars had wanted to work faster, but the wifi was slower than ever.", tags: ["maar","comparative"], visuals: ["👨","⚡","📶","🐢"] },
          { nl: "Thomas had de beste demo willen geven, omdat Lotte erbij was.", en: "Thomas had wanted to give the best demo, because Lotte was there.", tags: ["omdat","comparative"], visuals: ["🧑","🏆","💻","👩"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish had haar iets willen vertellen.", en: "Krish had wanted to tell her something.", tags: ["haar","iets"], visuals: ["👦","👧","💬"] },
          { nl: "Niemand had al naar bed willen gaan.", en: "Nobody had wanted to go to bed yet.", tags: ["niemand"], visuals: ["🙅","🛏️","🌙"] }
        ],
        natural: [
          { nl: "Hanu had nog hoger willen springen, want hij wilde de appel pakken.", en: "Hanu had wanted to jump even higher, because he wanted to grab the apple.", tags: ["want","comparative"], visuals: ["💪","⬆️","🍎","✋"] },
          { nl: "Strea had liever thuis willen blijven, omdat het buiten kouder was dan gisteren.", en: "Strea would rather have stayed home, because it was colder outside than yesterday.", tags: ["omdat","comparative"], visuals: ["👧","🏠","🥶","📅"] }
        ]
      }
    },
    future: {
      office: {
        simple: [
          { nl: "Lotte zal hem zeker willen ontmoeten.", en: "Lotte will certainly want to meet him.", tags: ["hem"], visuals: ["👩","👤","🤝"] },
          { nl: "Niemand zal op vrijdagavond willen werken.", en: "Nobody will want to work on Friday evening.", tags: ["niemand"], visuals: ["🙅","📅","🌙","💻"] }
        ],
        natural: [
          { nl: "De klant zal meer functies willen, maar het budget is kleiner dan vorig jaar.", en: "The client will want more features, but the budget is smaller than last year.", tags: ["maar","comparative"], visuals: ["👤","➕","💶","📉"] },
          { nl: "Lars zal de snelste oplossing willen, want de deadline is morgen.", en: "Lars will want the fastest solution, because the deadline is tomorrow.", tags: ["want","comparative"], visuals: ["👨","⚡","💡","📅"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish zal haar straks willen bellen.", en: "Krish will want to call her later.", tags: ["haar"], visuals: ["👦","👧","📞"] },
          { nl: "Hanu zal na het spelen iets lekkers willen eten.", en: "Hanu will want to eat something tasty after playing.", tags: ["iets"], visuals: ["💪","⚽","🍰"] }
        ],
        natural: [
          { nl: "Strea zal het grootste stuk willen, maar ze moet eerlijk delen.", en: "Strea will want the biggest piece, but she has to share fairly.", tags: ["maar","comparative"], visuals: ["👧","🍰","📏","🤝"] },
          { nl: "Krish zal langer willen blijven, omdat het feest leuker is dan verwacht.", en: "Krish will want to stay longer, because the party is more fun than expected.", tags: ["omdat","comparative"], visuals: ["👦","⏳","🎉","😄"] }
        ]
      }
    },
    conditional: {
      office: {
        simple: [
          { nl: "Ik zou hem graag eens willen spreken.", en: "I would like to speak to him sometime.", tags: ["hem"], visuals: ["👨","👤","🗨️"] },
          { nl: "Zou iemand nog een koffie willen?", en: "Would anyone like another coffee?", tags: ["iemand"], visuals: ["👤","☕","❓"] }
        ],
        natural: [
          { nl: "Lotte zou liever in Antwerpen willen werken, want daar woont ze dichterbij.", en: "Lotte would rather work in Antwerp, because she lives closer there.", tags: ["want","comparative"], visuals: ["👩","🏙️","💼","🏠"] },
          { nl: "Thomas zou meer verantwoordelijkheid willen, hoewel hij pas drie maanden stagiair is.", en: "Thomas would like more responsibility, although he has only been an intern for three months.", tags: ["hoewel","comparative"], visuals: ["🧑","📈","🎓","3️⃣"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Zou jij haar willen helpen met tekenen?", en: "Would you like to help her with drawing?", tags: ["haar"], visuals: ["👤","👧","🤝","🎨"] },
          { nl: "Krish zou iets willen vragen aan de juf.", en: "Krish would like to ask the teacher something.", tags: ["iets"], visuals: ["👦","❓","👩‍🏫"] }
        ],
        natural: [
          { nl: "Hanu zou het hoogst willen vliegen, maar hij heeft geen vleugels.", en: "Hanu would like to fly the highest, but he has no wings.", tags: ["maar","comparative"], visuals: ["💪","✈️","⬆️","🪽"] },
          { nl: "Strea zou een grotere hond willen, want haar hondje is erg klein.", en: "Strea would like a bigger dog, because her little dog is very small.", tags: ["want","comparative"], visuals: ["👧","🐕","📏","🐶"] }
        ]
      }
    },
    imperative: {
      office: {
        simple: [ { nl: "—", en: "Not applicable", tags: [], visuals: [] }, { nl: "—", en: "Not applicable", tags: [], visuals: [] } ],
        natural: [ { nl: "—", en: "Not applicable", tags: [], visuals: [] }, { nl: "—", en: "Not applicable", tags: [], visuals: [] } ]
      },
      kids: {
        simple: [ { nl: "—", en: "Not applicable", tags: [], visuals: [] }, { nl: "—", en: "Not applicable", tags: [], visuals: [] } ],
        natural: [ { nl: "—", en: "Not applicable", tags: [], visuals: [] }, { nl: "—", en: "Not applicable", tags: [], visuals: [] } ]
      }
    }
  }
};

// ─── mogen ───
VERB_EXT["mogen"] = {
  sentences: {
    perfect: {
      office: {
        simple: [
          { nl: "Thomas heeft hem vandaag mogen helpen.", en: "Thomas was allowed to help him today.", tags: ["hem"], visuals: ["🧑","👨","📅","🤝"] },
          { nl: "Niemand heeft het nieuwe ontwerp al mogen zien.", en: "Nobody has been allowed to see the new design yet.", tags: ["niemand"], visuals: ["🙅","🎨","👀"] }
        ],
        natural: [
          { nl: "Lars heeft eerder mogen vertrekken, want hij had het hele weekend gewerkt.", en: "Lars was allowed to leave earlier, because he had worked the whole weekend.", tags: ["want","comparative"], visuals: ["👨","🚪","📅","💻"] },
          { nl: "Lotte heeft het grootste project mogen leiden, omdat ze de meeste ervaring heeft.", en: "Lotte was allowed to lead the biggest project, because she has the most experience.", tags: ["omdat","comparative"], visuals: ["👩","📋","👑","🎓"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish heeft bij haar mogen logeren.", en: "Krish was allowed to stay over at her place.", tags: ["haar"], visuals: ["👦","👧","🏠","🛏️"] },
          { nl: "Strea heeft iets uit de snoeppot mogen kiezen.", en: "Strea was allowed to choose something from the sweet jar.", tags: ["iets"], visuals: ["👧","🍬","🫙"] }
        ],
        natural: [
          { nl: "Hanu heeft langer mogen opblijven, want hij was de hele dag braaf.", en: "Hanu was allowed to stay up longer, because he was good all day.", tags: ["want","comparative"], visuals: ["💪","🌙","⏳","😇"] },
          { nl: "Strea heeft het grootste stuk mogen nemen, omdat zij jarig was.", en: "Strea was allowed to take the biggest piece, because it was her birthday.", tags: ["omdat","comparative"], visuals: ["👧","🍰","📏","🎂"] }
        ]
      }
    },
    pluperfect: {
      office: {
        simple: [
          { nl: "Lotte had hem gisteren al mogen feliciteren.", en: "Lotte had already been allowed to congratulate him yesterday.", tags: ["hem"], visuals: ["👩","👤","📅","🎉"] },
          { nl: "Thomas had niemand iets mogen vertellen.", en: "Thomas hadn't been allowed to tell anyone anything.", tags: ["niemand","iets"], visuals: ["🧑","🙅","🤫"] }
        ],
        natural: [
          { nl: "Thomas had langer mogen blijven, maar hij wilde de trein niet missen.", en: "Thomas had been allowed to stay longer, but he didn't want to miss the train.", tags: ["maar","comparative"], visuals: ["🧑","⏳","🚆"] },
          { nl: "Lars had de nieuwste laptop mogen kiezen, want hij werkte er het langst.", en: "Lars had been allowed to choose the newest laptop, because he had worked there the longest.", tags: ["want","comparative"], visuals: ["👨","💻","🆕","⏳"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish had op de markt iets lekkers mogen kopen.", en: "Krish had been allowed to buy something tasty at the market.", tags: ["iets"], visuals: ["👦","🧺","🍰","💶"] },
          { nl: "Strea had hem even mogen aaien.", en: "Strea had been allowed to pet him for a moment.", tags: ["hem"], visuals: ["👧","🐶","✋"] }
        ],
        natural: [
          { nl: "Hanu had vroeger naar huis mogen gaan, maar hij hielp de juf nog.", en: "Hanu had been allowed to go home earlier, but he was still helping the teacher.", tags: ["maar","comparative"], visuals: ["💪","🏠","🤝","👩‍🏫"] },
          { nl: "Wij hadden langer mogen zwemmen, omdat het warmer was dan verwacht.", en: "We had been allowed to swim longer, because it was warmer than expected.", tags: ["omdat","comparative"], visuals: ["👥","🏊","⏳","☀️"] }
        ]
      }
    },
    future: {
      office: {
        simple: [
          { nl: "Thomas zal hem volgende week mogen vervangen.", en: "Thomas will be allowed to replace him next week.", tags: ["hem"], visuals: ["🧑","👨","📅","🔄"] },
          { nl: "Niemand zal het gebouw zonder badge mogen betreden.", en: "Nobody will be allowed to enter the building without a badge.", tags: ["niemand"], visuals: ["🙅","🏢","🪪"] }
        ],
        natural: [
          { nl: "Lars zal vaker thuis mogen werken, want het nieuwe beleid is flexibeler.", en: "Lars will be allowed to work from home more often, because the new policy is more flexible.", tags: ["want","comparative"], visuals: ["👨","🏠","💻","📜"] },
          { nl: "Lotte zal het beste team mogen kiezen, hoewel het budget beperkt is.", en: "Lotte will be allowed to choose the best team, although the budget is limited.", tags: ["hoewel","comparative"], visuals: ["👩","👥","🏆","💶"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Strea zal hem straks mogen voederen.", en: "Strea will be allowed to feed him in a moment.", tags: ["hem"], visuals: ["👧","🐰","🥕"] },
          { nl: "Iemand zal de kaarsjes mogen uitblazen.", en: "Someone will be allowed to blow out the candles.", tags: ["iemand"], visuals: ["👤","🕯️","💨"] }
        ],
        natural: [
          { nl: "Krish zal later mogen opblijven, want morgen is er geen school.", en: "Krish will be allowed to stay up later, because there is no school tomorrow.", tags: ["want","comparative"], visuals: ["👦","🌙","📅","🏫"] },
          { nl: "Hanu zal als eerste mogen kiezen, omdat hij de sterkste speler is.", en: "Hanu will be allowed to choose first, because he is the strongest player.", tags: ["omdat","comparative"], visuals: ["💪","1️⃣","👆","🏆"] }
        ]
      }
    },
    conditional: {
      office: {
        simple: [
          { nl: "Zou ik hem even mogen storen?", en: "Might I disturb him for a moment?", tags: ["hem"], visuals: ["👨","👤","🙋","❓"] },
          { nl: "Zou iemand hier zomaar mogen parkeren?", en: "Would anyone be allowed to just park here?", tags: ["iemand"], visuals: ["👤","🅿️","🚗","❓"] }
        ],
        natural: [
          { nl: "Thomas zou langer mogen blijven, maar zijn stage stopt in juni.", en: "Thomas would be allowed to stay longer, but his internship ends in June.", tags: ["maar","comparative"], visuals: ["🧑","⏳","🎓","📅"] },
          { nl: "Lars zou vaker thuis mogen werken, want hij woont het verst van kantoor.", en: "Lars should be allowed to work from home more often, because he lives the furthest from the office.", tags: ["want","comparative"], visuals: ["👨","🏠","💻","🏢"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Zou ik met haar mogen spelen?", en: "May I play with her?", tags: ["haar"], visuals: ["👦","👧","⚽","❓"] },
          { nl: "Zou ik iets van de taart mogen proeven?", en: "Could I taste some of the cake?", tags: ["iets"], visuals: ["👦","🍰","😋","❓"] }
        ],
        natural: [
          { nl: "Strea zou langer mogen opblijven, maar ze is al heel moe.", en: "Strea would be allowed to stay up longer, but she is already very tired.", tags: ["maar","comparative"], visuals: ["👧","🌙","⏳","😴"] },
          { nl: "Krish zou een groter dier mogen hebben, omdat hij goed voor zijn hamster zorgt.", en: "Krish would be allowed a bigger pet, because he takes good care of his hamster.", tags: ["omdat","comparative"], visuals: ["👦","🐕","📏","🐹"] }
        ]
      }
    },
    imperative: {
      office: {
        simple: [ { nl: "—", en: "Not applicable", tags: [], visuals: [] }, { nl: "—", en: "Not applicable", tags: [], visuals: [] } ],
        natural: [ { nl: "—", en: "Not applicable", tags: [], visuals: [] }, { nl: "—", en: "Not applicable", tags: [], visuals: [] } ]
      },
      kids: {
        simple: [ { nl: "—", en: "Not applicable", tags: [], visuals: [] }, { nl: "—", en: "Not applicable", tags: [], visuals: [] } ],
        natural: [ { nl: "—", en: "Not applicable", tags: [], visuals: [] }, { nl: "—", en: "Not applicable", tags: [], visuals: [] } ]
      }
    }
  }
};

// ─── zullen ───
// zullen has no participle (perfect/pluperfect not used) and "zal zullen" is ungrammatical,
// so perfect, pluperfect, future and imperative are not applicable. The conditional of zullen
// is simply "zou/zouden" + infinitive.
VERB_EXT["zullen"] = {
  forms: { perfect: "—", pluperfect: "—", future: "—", conditional: "zou", imperative: "—" },
  sentences: {
    perfect: {
      office: {
        simple: [ { nl: "—", en: "Not applicable", tags: [], visuals: [] }, { nl: "—", en: "Not applicable", tags: [], visuals: [] } ],
        natural: [ { nl: "—", en: "Not applicable", tags: [], visuals: [] }, { nl: "—", en: "Not applicable", tags: [], visuals: [] } ]
      },
      kids: {
        simple: [ { nl: "—", en: "Not applicable", tags: [], visuals: [] }, { nl: "—", en: "Not applicable", tags: [], visuals: [] } ],
        natural: [ { nl: "—", en: "Not applicable", tags: [], visuals: [] }, { nl: "—", en: "Not applicable", tags: [], visuals: [] } ]
      }
    },
    pluperfect: {
      office: {
        simple: [ { nl: "—", en: "Not applicable", tags: [], visuals: [] }, { nl: "—", en: "Not applicable", tags: [], visuals: [] } ],
        natural: [ { nl: "—", en: "Not applicable", tags: [], visuals: [] }, { nl: "—", en: "Not applicable", tags: [], visuals: [] } ]
      },
      kids: {
        simple: [ { nl: "—", en: "Not applicable", tags: [], visuals: [] }, { nl: "—", en: "Not applicable", tags: [], visuals: [] } ],
        natural: [ { nl: "—", en: "Not applicable", tags: [], visuals: [] }, { nl: "—", en: "Not applicable", tags: [], visuals: [] } ]
      }
    },
    future: {
      office: {
        simple: [ { nl: "—", en: "Not applicable", tags: [], visuals: [] }, { nl: "—", en: "Not applicable", tags: [], visuals: [] } ],
        natural: [ { nl: "—", en: "Not applicable", tags: [], visuals: [] }, { nl: "—", en: "Not applicable", tags: [], visuals: [] } ]
      },
      kids: {
        simple: [ { nl: "—", en: "Not applicable", tags: [], visuals: [] }, { nl: "—", en: "Not applicable", tags: [], visuals: [] } ],
        natural: [ { nl: "—", en: "Not applicable", tags: [], visuals: [] }, { nl: "—", en: "Not applicable", tags: [], visuals: [] } ]
      }
    },
    conditional: {
      office: {
        simple: [
          { nl: "Lars zei dat hij hem morgen zou bellen.", en: "Lars said that he would call him tomorrow.", tags: ["hem"], visuals: ["👨","💬","👤","📞"] },
          { nl: "Ik zou dat aan niemand vertellen.", en: "I wouldn't tell that to anyone.", tags: ["niemand"], visuals: ["👨","🤫","🙅"] }
        ],
        natural: [
          { nl: "Lotte zou de slides eerder sturen, maar haar laptop crashte vanochtend.", en: "Lotte was going to send the slides earlier, but her laptop crashed this morning.", tags: ["maar","comparative"], visuals: ["👩","📊","📤","💻","💥"] },
          { nl: "Ik zou de snelste trein nemen, want de autosnelweg staat helemaal vol.", en: "I would take the fastest train, because the motorway is completely jammed.", tags: ["want","comparative"], visuals: ["👨","🚆","⚡","🚗"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish beloofde dat hij haar zou helpen.", en: "Krish promised that he would help her.", tags: ["haar"], visuals: ["👦","🤞","👧","🤝"] },
          { nl: "Ik zou dat geheim aan niemand zeggen.", en: "I wouldn't tell that secret to anyone.", tags: ["niemand"], visuals: ["👦","🤫","🙅"] }
        ],
        natural: [
          { nl: "Hanu zou de hoogste toren bouwen, maar de blokken vielen om.", en: "Hanu was going to build the tallest tower, but the blocks fell over.", tags: ["maar","comparative"], visuals: ["💪","🏰","⬆️","🧱"] },
          { nl: "Strea zou wat later komen, omdat ze eerst haar oma hielp.", en: "Strea was going to come a bit later, because she was helping her grandma first.", tags: ["omdat","comparative"], visuals: ["👧","⏰","👵","🤝"] }
        ]
      }
    },
    imperative: {
      office: {
        simple: [ { nl: "—", en: "Not applicable", tags: [], visuals: [] }, { nl: "—", en: "Not applicable", tags: [], visuals: [] } ],
        natural: [ { nl: "—", en: "Not applicable", tags: [], visuals: [] }, { nl: "—", en: "Not applicable", tags: [], visuals: [] } ]
      },
      kids: {
        simple: [ { nl: "—", en: "Not applicable", tags: [], visuals: [] }, { nl: "—", en: "Not applicable", tags: [], visuals: [] } ],
        natural: [ { nl: "—", en: "Not applicable", tags: [], visuals: [] }, { nl: "—", en: "Not applicable", tags: [], visuals: [] } ]
      }
    }
  }
};

// ─── hoeven ───
// hoeven needs a negative (niet, geen, niemand, niets...). Perfect/pluperfect use the double
// infinitive without "te" ("heeft niet hoeven wachten"); future/conditional use "hoeven te".
VERB_EXT["hoeven"] = {
  sentences: {
    perfect: {
      office: {
        simple: [
          { nl: "Lars heeft hem gelukkig niet hoeven bellen.", en: "Luckily Lars didn't have to call him.", tags: ["hem"], visuals: ["👨","😌","👤","📞"] },
          { nl: "Niemand heeft vandaag overuren hoeven maken.", en: "Nobody had to work overtime today.", tags: ["niemand"], visuals: ["🙅","📅","⏰"] }
        ],
        natural: [
          { nl: "Thomas heeft niet langer hoeven wachten, want Lotte keurde zijn code snel goed.", en: "Thomas didn't have to wait any longer, because Lotte approved his code quickly.", tags: ["want","comparative"], visuals: ["🧑","⏳","👩","✅"] },
          { nl: "We hebben geen extra developer hoeven zoeken, omdat het project kleiner werd.", en: "We didn't have to look for an extra developer, because the project got smaller.", tags: ["omdat","comparative"], visuals: ["👥","💻","🔍","📉"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish heeft haar vandaag niet hoeven helpen.", en: "Krish didn't have to help her today.", tags: ["haar"], visuals: ["👦","👧","📅","🤝"] },
          { nl: "Strea heeft niets hoeven betalen voor de taart.", en: "Strea didn't have to pay anything for the cake.", tags: ["niets"], visuals: ["👧","💶","🍰"] }
        ],
        natural: [
          { nl: "Hanu heeft niet lang hoeven zoeken, want hij heeft de scherpste ogen.", en: "Hanu didn't have to search long, because he has the sharpest eyes.", tags: ["want","comparative"], visuals: ["💪","🔍","👀","🦅"] },
          { nl: "Wij hebben geen jas hoeven aandoen, omdat het warmer was dan gisteren.", en: "We didn't have to put on a coat, because it was warmer than yesterday.", tags: ["omdat","comparative"], visuals: ["👥","🧥","☀️","📅"] }
        ]
      }
    },
    pluperfect: {
      office: {
        simple: [
          { nl: "Lotte had hem eigenlijk niet hoeven waarschuwen.", en: "Lotte actually hadn't needed to warn him.", tags: ["hem"], visuals: ["👩","👤","⚠️"] },
          { nl: "Niemand had die avond hoeven overwerken.", en: "Nobody had needed to work late that evening.", tags: ["niemand"], visuals: ["🙅","🌙","💻"] }
        ],
        natural: [
          { nl: "Lars had niet zo vroeg hoeven komen, want de vergadering begon later.", en: "Lars hadn't needed to come so early, because the meeting started later.", tags: ["want","comparative"], visuals: ["👨","⏰","📅","🕙"] },
          { nl: "Thomas had geen nieuwe laptop hoeven kopen, maar hij wilde een snellere.", en: "Thomas hadn't needed to buy a new laptop, but he wanted a faster one.", tags: ["maar","comparative"], visuals: ["🧑","💻","🛒","⚡"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish had niets hoeven zeggen tegen de juf.", en: "Krish hadn't needed to say anything to the teacher.", tags: ["niets"], visuals: ["👦","🤐","👩‍🏫"] },
          { nl: "Strea had hem niet hoeven wekken.", en: "Strea hadn't needed to wake him up.", tags: ["hem"], visuals: ["👧","👦","⏰"] }
        ],
        natural: [
          { nl: "Hanu had niet harder hoeven lopen, want de bus wachtte nog op hem.", en: "Hanu hadn't needed to run faster, because the bus was still waiting for him.", tags: ["want","comparative","hem"], visuals: ["💪","🏃","🚌","⏳"] },
          { nl: "We hadden niet langer hoeven blijven, maar het feest was te leuk.", en: "We hadn't needed to stay longer, but the party was too much fun.", tags: ["maar","comparative"], visuals: ["👥","⏳","🎉","😄"] }
        ]
      }
    },
    future: {
      office: {
        simple: [
          { nl: "Je zult hem morgen niet hoeven te bellen.", en: "You won't have to call him tomorrow.", tags: ["hem"], visuals: ["👤","👨","📅","📞"] },
          { nl: "Niemand zal in het weekend hoeven te werken.", en: "Nobody will have to work at the weekend.", tags: ["niemand"], visuals: ["🙅","📅","💻"] }
        ],
        natural: [
          { nl: "Lars zal niet langer hoeven te pendelen, want hij verhuist naar Gent.", en: "Lars won't have to commute any longer, because he is moving to Ghent.", tags: ["want","comparative"], visuals: ["👨","🚆","📦","🏰"] },
          { nl: "We zullen geen grotere server hoeven te kopen, omdat de app nu efficiënter is.", en: "We won't need to buy a bigger server, because the app is more efficient now.", tags: ["omdat","comparative"], visuals: ["👥","🖥️","🛒","📱","⚡"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Strea zal haar niet lang hoeven te zoeken.", en: "Strea won't have to look for her for long.", tags: ["haar"], visuals: ["👧","👧","🔍"] },
          { nl: "Krish zal vandaag niets hoeven op te ruimen.", en: "Krish won't have to tidy up anything today.", tags: ["niets"], visuals: ["👦","📅","🧸"] }
        ],
        natural: [
          { nl: "Hanu zal niet langer hoeven te wachten, want zijn verjaardag is morgen.", en: "Hanu won't have to wait any longer, because his birthday is tomorrow.", tags: ["want","comparative"], visuals: ["💪","⏳","🎂","📅"] },
          { nl: "We zullen geen dikkere jas hoeven aan te doen, omdat het zonnig wordt.", en: "We won't need to put on a thicker coat, because it is going to be sunny.", tags: ["omdat","comparative"], visuals: ["👥","🧥","☀️"] }
        ]
      }
    },
    conditional: {
      office: {
        simple: [
          { nl: "Je zou hem nu niet hoeven te storen.", en: "You wouldn't need to disturb him now.", tags: ["hem"], visuals: ["👤","👨","🤫"] },
          { nl: "Niemand zou dit weekend hoeven te werken.", en: "Nobody would have to work this weekend.", tags: ["niemand"], visuals: ["🙅","📅","💻"] }
        ],
        natural: [
          { nl: "Thomas zou niet langer hoeven te wachten, maar Lotte zit nog in vergadering.", en: "Thomas wouldn't need to wait any longer, but Lotte is still in a meeting.", tags: ["maar","comparative"], visuals: ["🧑","⏳","👩","📅"] },
          { nl: "We zouden niet meer zo vaak hoeven te reizen, want videobellen is makkelijker.", en: "We wouldn't need to travel so often any more, because video calling is easier.", tags: ["want","comparative"], visuals: ["👥","✈️","📹","👍"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Je zou haar niet hoeven te helpen.", en: "You wouldn't need to help her.", tags: ["haar"], visuals: ["👤","👧","🤝"] },
          { nl: "Krish zou niets hoeven te betalen.", en: "Krish wouldn't have to pay anything.", tags: ["niets"], visuals: ["👦","💶"] }
        ],
        natural: [
          { nl: "Strea zou niet vroeger hoeven op te staan, want de school begint later.", en: "Strea wouldn't need to get up earlier, because school starts later.", tags: ["want","comparative"], visuals: ["👧","⏰","🏫","🕙"] },
          { nl: "Hanu zou geen hulp hoeven te vragen, omdat hij de sterkste is.", en: "Hanu wouldn't need to ask for help, because he is the strongest.", tags: ["omdat","comparative"], visuals: ["💪","🆘","🏆"] }
        ]
      }
    },
    imperative: {
      office: {
        simple: [ { nl: "—", en: "Not applicable", tags: [], visuals: [] }, { nl: "—", en: "Not applicable", tags: [], visuals: [] } ],
        natural: [ { nl: "—", en: "Not applicable", tags: [], visuals: [] }, { nl: "—", en: "Not applicable", tags: [], visuals: [] } ]
      },
      kids: {
        simple: [ { nl: "—", en: "Not applicable", tags: [], visuals: [] }, { nl: "—", en: "Not applicable", tags: [], visuals: [] } ],
        natural: [ { nl: "—", en: "Not applicable", tags: [], visuals: [] }, { nl: "—", en: "Not applicable", tags: [], visuals: [] } ]
      }
    }
  }
};

// ─── gaan ───
VERB_EXT["gaan"] = {
  sentences: {
    perfect: {
      office: {
        simple: [
          { nl: "Lars is gisteren met hem naar Antwerpen gegaan.", en: "Lars went to Antwerp with him yesterday.", tags: ["hem"], visuals: ["👨","📅","👤","🏙️"] },
          { nl: "Is er al iemand naar de lunch gegaan?", en: "Has anyone gone to lunch yet?", tags: ["iemand"], visuals: ["👤","🥪","❓"] }
        ],
        natural: [
          { nl: "Thomas is vroeger naar huis gegaan, want hij voelde zich niet goed.", en: "Thomas went home earlier, because he wasn't feeling well.", tags: ["want","comparative"], visuals: ["🧑","🏠","🤒"] },
          { nl: "De migratie is sneller gegaan dan verwacht, dus Lotte trakteert op taart.", en: "The migration went faster than expected, so Lotte is treating everyone to cake.", tags: ["dus","comparative"], visuals: ["🖥️","⚡","👩","🍰"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish is met haar naar het park gegaan.", en: "Krish went to the park with her.", tags: ["haar"], visuals: ["👦","👧","🌳"] },
          { nl: "Niemand is vandaag naar de bakker gegaan.", en: "Nobody went to the baker's today.", tags: ["niemand"], visuals: ["🙅","📅","🥖"] }
        ],
        natural: [
          { nl: "Strea is later naar bed gegaan, omdat ze het boek wilde uitlezen.", en: "Strea went to bed later, because she wanted to finish the book.", tags: ["omdat","comparative"], visuals: ["👧","🛏️","⏰","📖"] },
          { nl: "Hanu is het snelst naar school gegaan, want hij nam de kortste weg.", en: "Hanu got to school the fastest, because he took the shortest route.", tags: ["want","comparative"], visuals: ["💪","⚡","🏫","🛤️"] }
        ]
      }
    },
    pluperfect: {
      office: {
        simple: [
          { nl: "Lotte was al met hem naar Brussel gegaan.", en: "Lotte had already gone to Brussels with him.", tags: ["hem"], visuals: ["👩","👤","🏙️"] },
          { nl: "Niemand was naar de teambuilding gegaan.", en: "Nobody had gone to the team building.", tags: ["niemand"], visuals: ["🙅","👥","🎯"] }
        ],
        natural: [
          { nl: "Lars was eerder naar huis gegaan, omdat zijn dochter ziek was.", en: "Lars had gone home earlier, because his daughter was ill.", tags: ["omdat","comparative"], visuals: ["👨","🏠","👧","🤒"] },
          { nl: "Thomas was te voet gegaan, maar met de tram was het sneller geweest.", en: "Thomas had gone on foot, but by tram it would have been faster.", tags: ["maar","comparative"], visuals: ["🧑","🚶","🚋","⚡"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish was zonder haar naar school gegaan.", en: "Krish had gone to school without her.", tags: ["haar"], visuals: ["👦","👧","🏫"] },
          { nl: "Strea was met iemand naar de markt gegaan.", en: "Strea had gone to the market with someone.", tags: ["iemand"], visuals: ["👧","👤","🧺"] }
        ],
        natural: [
          { nl: "Hanu was als eerste naar binnen gegaan, want hij is de dapperste.", en: "Hanu had gone inside first, because he is the bravest.", tags: ["want","comparative"], visuals: ["💪","1️⃣","🚪","🦸"] },
          { nl: "Wij waren vroeger naar huis gegaan, omdat het steeds harder begon te regenen.", en: "We had gone home earlier, because it started to rain harder and harder.", tags: ["omdat","comparative"], visuals: ["👥","🏠","🌧️","💧"] }
        ]
      }
    },
    future: {
      office: {
        simple: [
          { nl: "Lars zal morgen met haar naar de klant gaan.", en: "Lars will go to the client with her tomorrow.", tags: ["haar"], visuals: ["👨","📅","👩","👤"] },
          { nl: "Zal er iemand naar de conferentie gaan?", en: "Will anyone go to the conference?", tags: ["iemand"], visuals: ["👤","🎤","❓"] }
        ],
        natural: [
          { nl: "Lotte zal met de trein gaan, want dat is sneller dan met de auto.", en: "Lotte will go by train, because that is faster than by car.", tags: ["want","comparative"], visuals: ["👩","🚆","⚡","🚗"] },
          { nl: "Thomas zal later naar kantoor gaan, omdat hij eerst naar de dokter moet.", en: "Thomas will go to the office later, because he has to go to the doctor first.", tags: ["omdat","comparative"], visuals: ["🧑","⏰","🏢","🩺"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish zal straks met hem gaan voetballen.", en: "Krish will go and play football with him later.", tags: ["hem"], visuals: ["👦","⏰","👦","⚽"] },
          { nl: "Niemand zal alleen naar het bos gaan.", en: "Nobody will go to the woods alone.", tags: ["niemand"], visuals: ["🙅","🚶","🌲"] }
        ],
        natural: [
          { nl: "Strea zal vroeger naar bed gaan, want morgen is de schoolreis.", en: "Strea will go to bed earlier, because tomorrow is the school trip.", tags: ["want","comparative"], visuals: ["👧","🛏️","📅","🚌"] },
          { nl: "We zullen naar het grootste zwembad gaan, hoewel het verder ligt.", en: "We will go to the biggest swimming pool, although it is further away.", tags: ["hoewel","comparative"], visuals: ["👥","🏊","📏","🗺️"] }
        ]
      }
    },
    conditional: {
      office: {
        simple: [
          { nl: "Zou jij met hem naar de klant gaan?", en: "Would you go to the client with him?", tags: ["hem"], visuals: ["👤","👨","👤","❓"] },
          { nl: "Zou iemand vandaag met mij gaan lunchen?", en: "Would anyone go for lunch with me today?", tags: ["iemand"], visuals: ["👤","📅","👨","🥪"] }
        ],
        natural: [
          { nl: "Lars zou liever met de fiets gaan, maar het regent harder dan gisteren.", en: "Lars would rather go by bike, but it is raining harder than yesterday.", tags: ["maar","comparative"], visuals: ["👨","🚲","🌧️","📅"] },
          { nl: "Lotte zou vaker naar Antwerpen gaan, want daar zitten de grootste klanten.", en: "Lotte would go to Antwerp more often, because the biggest clients are there.", tags: ["want","comparative"], visuals: ["👩","🏙️","👤","🏆"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Zou jij met haar naar de speeltuin gaan?", en: "Would you go to the playground with her?", tags: ["haar"], visuals: ["👤","👧","🛝","❓"] },
          { nl: "Zou er iemand mee naar de zee gaan?", en: "Would anyone come along to the seaside?", tags: ["iemand"], visuals: ["👤","🌊","❓"] }
        ],
        natural: [
          { nl: "Strea zou liever naar de zee gaan, want daar is het warmer.", en: "Strea would rather go to the seaside, because it is warmer there.", tags: ["want","comparative"], visuals: ["👧","🌊","☀️"] },
          { nl: "Hanu zou nog verder gaan, hoewel zijn benen al erg moe zijn.", en: "Hanu would go even further, although his legs are already very tired.", tags: ["hoewel","comparative"], visuals: ["💪","🛤️","🦵","😴"] }
        ]
      }
    },
    imperative: {
      office: {
        simple: [
          { nl: "Ga even naar hem toe, alsjeblieft.", en: "Please go over to him for a moment.", tags: ["hem"], visuals: ["🚶","👤","🙏"] },
          { nl: "Ga niet zonder iemand naar de serverruimte.", en: "Don't go to the server room without someone.", tags: ["iemand"], visuals: ["🚶","👤","🖥️"] }
        ],
        natural: [
          { nl: "Ga maar vroeger naar huis, want je hebt vandaag het hardst gewerkt.", en: "Go home earlier, because you have worked the hardest today.", tags: ["want","comparative"], visuals: ["🚶","🏠","📅","💪"] },
          { nl: "Ga met de trein naar Brussel, omdat dat sneller is dan rijden.", en: "Go to Brussels by train, because that is faster than driving.", tags: ["omdat","comparative"], visuals: ["🚆","🏙️","⚡","🚗"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Ga met haar naar de speeltuin, Krish.", en: "Go to the playground with her, Krish.", tags: ["haar"], visuals: ["🚶","👧","🛝","👦"] },
          { nl: "Ga niet alleen, neem iemand mee!", en: "Don't go alone, take someone with you!", tags: ["iemand"], visuals: ["🚶","👤","🤝"] }
        ],
        natural: [
          { nl: "Ga vandaag vroeger slapen, want morgen wordt een lange dag.", en: "Go to sleep earlier today, because tomorrow will be a long day.", tags: ["want","comparative"], visuals: ["📅","😴","🌅","⏳"] },
          { nl: "Ga langs het kortste pad, omdat het bijna donker wordt.", en: "Take the shortest path, because it is almost getting dark.", tags: ["omdat","comparative"], visuals: ["🛤️","📏","🌙"] }
        ]
      }
    }
  }
};

// ─── werken ───
VERB_EXT["werken"] = {
  sentences: {
    perfect: {
      office: {
        simple: [
          { nl: "Lars heeft gisteren lang met hem gewerkt.", en: "Lars worked with him for a long time yesterday.", tags: ["hem"], visuals: ["👨","📅","⏳","👤"] },
          { nl: "Heeft iemand dit weekend aan de release gewerkt?", en: "Did anyone work on the release this weekend?", tags: ["iemand"], visuals: ["👤","📅","🚀","❓"] }
        ],
        natural: [
          { nl: "Thomas heeft harder gewerkt dan ooit, want hij wil een vast contract.", en: "Thomas has worked harder than ever, because he wants a permanent contract.", tags: ["want","comparative"], visuals: ["🧑","💪","📄","✍️"] },
          { nl: "Lotte heeft thuis gewerkt, omdat het daar rustiger is dan op kantoor.", en: "Lotte worked from home, because it is quieter there than at the office.", tags: ["omdat","comparative"], visuals: ["👩","🏠","🤫","🏢"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish heeft in de tuin met haar gewerkt.", en: "Krish worked in the garden with her.", tags: ["haar"], visuals: ["👦","🌻","👧"] },
          { nl: "Niemand heeft vandaag in de moestuin gewerkt.", en: "Nobody worked in the vegetable garden today.", tags: ["niemand"], visuals: ["🙅","📅","🥕"] }
        ],
        natural: [
          { nl: "Hanu heeft het hardst gewerkt, dus hij krijgt het grootste stuk taart.", en: "Hanu worked the hardest, so he gets the biggest piece of cake.", tags: ["dus","comparative"], visuals: ["💪","🏆","🍰"] },
          { nl: "Strea heeft netter gewerkt dan gisteren, want de juf gaf haar een sticker.", en: "Strea worked more neatly than yesterday, because the teacher gave her a sticker.", tags: ["want","comparative","haar"], visuals: ["👧","✏️","👩‍🏫","⭐"] }
        ]
      }
    },
    pluperfect: {
      office: {
        simple: [
          { nl: "Lotte had nog nooit met hem gewerkt.", en: "Lotte had never worked with him.", tags: ["hem"], visuals: ["👩","🤝","👤"] },
          { nl: "Niemand had ooit met deze software gewerkt.", en: "Nobody had ever worked with this software.", tags: ["niemand"], visuals: ["🙅","💻","❓"] }
        ],
        natural: [
          { nl: "Lars had langer gewerkt dan gepland, dus hij miste de laatste tram.", en: "Lars had worked longer than planned, so he missed the last tram.", tags: ["dus","comparative"], visuals: ["👨","⏳","🚋","🌙"] },
          { nl: "Thomas had sneller gewerkt, maar zijn code bevatte meer fouten.", en: "Thomas had worked faster, but his code contained more bugs.", tags: ["maar","comparative"], visuals: ["🧑","⚡","💻","🐛"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish had de hele ochtend met hem gewerkt.", en: "Krish had worked with him all morning.", tags: ["hem"], visuals: ["👦","🌅","👦"] },
          { nl: "Iemand had heel hard in de tuin gewerkt.", en: "Someone had worked very hard in the garden.", tags: ["iemand"], visuals: ["👤","💪","🌻"] }
        ],
        natural: [
          { nl: "Hanu had het langst gewerkt, want hij wilde de boomhut afmaken.", en: "Hanu had worked the longest, because he wanted to finish the tree house.", tags: ["want","comparative"], visuals: ["💪","⏳","🌳","🏠"] },
          { nl: "We hadden harder gewerkt dan de andere klas, maar we wonnen niet.", en: "We had worked harder than the other class, but we didn't win.", tags: ["maar","comparative"], visuals: ["👥","💪","🏫","🏆"] }
        ]
      }
    },
    future: {
      office: {
        simple: [
          { nl: "Lars zal morgen samen met haar werken.", en: "Lars will work together with her tomorrow.", tags: ["haar"], visuals: ["👨","📅","🤝","👩"] },
          { nl: "Niemand zal op kerstdag op kantoor werken.", en: "Nobody will work at the office on Christmas Day.", tags: ["niemand"], visuals: ["🙅","🎄","🏢"] }
        ],
        natural: [
          { nl: "Thomas zal in Antwerpen werken, want daar is het kantoor groter.", en: "Thomas will work in Antwerp, because the office is bigger there.", tags: ["want","comparative"], visuals: ["🧑","🏙️","🏢","📏"] },
          { nl: "We zullen sneller werken, omdat de nieuwe tools veel beter zijn.", en: "We will work faster, because the new tools are much better.", tags: ["omdat","comparative"], visuals: ["👥","⚡","🛠️","👍"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish zal morgen met hem in de tuin werken.", en: "Krish will work in the garden with him tomorrow.", tags: ["hem"], visuals: ["👦","📅","👦","🌻"] },
          { nl: "Zal iemand vandaag in de moestuin werken?", en: "Will anyone work in the vegetable garden today?", tags: ["iemand"], visuals: ["👤","📅","🥕","❓"] }
        ],
        natural: [
          { nl: "Strea zal harder werken, want ze wil de mooiste tekening maken.", en: "Strea will work harder, because she wants to make the most beautiful drawing.", tags: ["want","comparative"], visuals: ["👧","💪","🎨","✨"] },
          { nl: "Hanu zal het langst werken, hoewel de zon het heetst is.", en: "Hanu will work the longest, although the sun is at its hottest.", tags: ["hoewel","comparative"], visuals: ["💪","⏳","☀️","🔥"] }
        ]
      }
    },
    conditional: {
      office: {
        simple: [
          { nl: "Lars zou graag eens met haar werken.", en: "Lars would like to work with her sometime.", tags: ["haar"], visuals: ["👨","😊","🤝","👩"] },
          { nl: "Zou iemand vrijdag van thuis uit werken?", en: "Would anyone work from home on Friday?", tags: ["iemand"], visuals: ["👤","📅","🏠","❓"] }
        ],
        natural: [
          { nl: "Lotte zou liever in Gent werken, want daar is de sfeer gezelliger.", en: "Lotte would rather work in Ghent, because the atmosphere is cosier there.", tags: ["want","comparative"], visuals: ["👩","🏰","💼","😊"] },
          { nl: "Thomas zou meer uren werken, maar zijn stagecontract laat dat niet toe.", en: "Thomas would work more hours, but his internship contract doesn't allow it.", tags: ["maar","comparative"], visuals: ["🧑","⏰","📄"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Strea zou graag met hem in de tuin werken.", en: "Strea would like to work in the garden with him.", tags: ["hem"], visuals: ["👧","😊","👦","🌻"] },
          { nl: "Niemand zou op zondag in de tuin werken.", en: "Nobody would work in the garden on Sunday.", tags: ["niemand"], visuals: ["🙅","📅","🌻"] }
        ],
        natural: [
          { nl: "Hanu zou harder werken dan iedereen, want hij is de sterkste.", en: "Hanu would work harder than anyone, because he is the strongest.", tags: ["want","comparative"], visuals: ["💪","👥","🏆"] },
          { nl: "We zouden sneller werken in de tuin, maar het regent te hard.", en: "We would work faster in the garden, but it is raining too hard.", tags: ["maar","comparative"], visuals: ["👥","⚡","🌻","🌧️"] }
        ]
      }
    },
    imperative: {
      office: {
        simple: [
          { nl: "Werk vandaag samen met hem aan de bug.", en: "Work on the bug together with him today.", tags: ["hem"], visuals: ["💼","📅","🤝","🐛"] },
          { nl: "Werk niet alleen, vraag iemand om hulp.", en: "Don't work alone, ask someone for help.", tags: ["iemand"], visuals: ["💼","🙋","👤","🆘"] }
        ],
        natural: [
          { nl: "Werk morgen thuis, want de trein rijdt trager door de staking.", en: "Work from home tomorrow, because the train is running slower because of the strike.", tags: ["want","comparative"], visuals: ["📅","🏠","🚆","🪧"] },
          { nl: "Werk wat rustiger, omdat je vandaag al langer bezig bent dan iedereen.", en: "Work a bit more calmly, because you have already been at it longer than everyone today.", tags: ["omdat","comparative"], visuals: ["😌","💼","⏳","👥"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Werk netjes en help haar ook even.", en: "Work neatly and help her for a moment too.", tags: ["haar"], visuals: ["✏️","🤝","👧"] },
          { nl: "Werk stil en stoor niemand in de klas.", en: "Work quietly and don't disturb anyone in class.", tags: ["niemand"], visuals: ["🤫","✏️","🏫"] }
        ],
        natural: [
          { nl: "Werk wat sneller, want de juf haalt straks de bladen op.", en: "Work a bit faster, because the teacher will collect the sheets soon.", tags: ["want","comparative"], visuals: ["⚡","✏️","👩‍🏫","📄"] },
          { nl: "Werk voorzichtiger met de schaar, omdat ze scherper is dan je denkt.", en: "Work more carefully with the scissors, because they are sharper than you think.", tags: ["omdat","comparative"], visuals: ["⚠️","✂️","🔪"] }
        ]
      }
    }
  }
};

// ─── komen ───
VERB_EXT["komen"] = {
  sentences: {
    perfect: {
      office: {
        simple: [
          { nl: "Lotte is gisteren met hem naar kantoor gekomen.", en: "Lotte came to the office with him yesterday.", tags: ["hem"], visuals: ["👩","📅","👤","🏢"] },
          { nl: "Is er iemand voor mij gekomen?", en: "Has anyone come for me?", tags: ["iemand"], visuals: ["👤","🚪","👨","❓"] }
        ],
        natural: [
          { nl: "Thomas is later gekomen dan gepland, want zijn trein had vertraging.", en: "Thomas came later than planned, because his train was delayed.", tags: ["want","comparative"], visuals: ["🧑","⏰","🚆","🐢"] },
          { nl: "De klant is vroeger gekomen, dus Lars heeft de demo snel opgestart.", en: "The client came earlier, so Lars quickly started the demo.", tags: ["dus","comparative"], visuals: ["👤","⏰","👨","💻"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Oma is met hem naar school gekomen.", en: "Grandma came to school with him.", tags: ["hem"], visuals: ["👵","👦","🏫"] },
          { nl: "Is er iemand naar het feest gekomen?", en: "Did anyone come to the party?", tags: ["iemand"], visuals: ["👤","🎉","❓"] }
        ],
        natural: [
          { nl: "Hanu is het eerst gekomen, want hij liep sneller dan de anderen.", en: "Hanu came first, because he ran faster than the others.", tags: ["want","comparative"], visuals: ["💪","1️⃣","🏃","👥"] },
          { nl: "Strea is later naar huis gekomen, omdat ze nog bij haar oma was.", en: "Strea came home later, because she was still at her grandma's.", tags: ["omdat","comparative"], visuals: ["👧","⏰","🏠","👵"] }
        ]
      }
    },
    pluperfect: {
      office: {
        simple: [
          { nl: "Lars was al met haar naar Brussel gekomen.", en: "Lars had already come to Brussels with her.", tags: ["haar"], visuals: ["👨","👩","🏙️"] },
          { nl: "Niemand was naar de vergadering gekomen.", en: "Nobody had come to the meeting.", tags: ["niemand"], visuals: ["🙅","📅","🪑"] }
        ],
        natural: [
          { nl: "Lotte was vroeger gekomen, maar de deur van het kantoor was nog dicht.", en: "Lotte had come earlier, but the office door was still closed.", tags: ["maar","comparative"], visuals: ["👩","⏰","🚪","🔒"] },
          { nl: "Thomas was te laat gekomen, omdat de tram trager reed dan normaal.", en: "Thomas had come too late, because the tram was running slower than usual.", tags: ["omdat","comparative"], visuals: ["🧑","⏰","🚋","🐢"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Strea was zonder hem naar school gekomen.", en: "Strea had come to school without him.", tags: ["hem"], visuals: ["👧","👦","🏫"] },
          { nl: "Er was niemand naar de speeltuin gekomen.", en: "Nobody had come to the playground.", tags: ["niemand"], visuals: ["🙅","🛝"] }
        ],
        natural: [
          { nl: "Hanu was het snelst gekomen, want hij had de kortste weg genomen.", en: "Hanu had come the fastest, because he had taken the shortest way.", tags: ["want","comparative"], visuals: ["💪","⚡","🛤️","📏"] },
          { nl: "Krish was later gekomen, dus hij miste het mooiste deel van de show.", en: "Krish had come later, so he missed the best part of the show.", tags: ["dus","comparative"], visuals: ["👦","⏰","🎭","✨"] }
        ]
      }
    },
    future: {
      office: {
        simple: [
          { nl: "Lotte zal morgen met hem naar Gent komen.", en: "Lotte will come to Ghent with him tomorrow.", tags: ["hem"], visuals: ["👩","📅","👤","🏰"] },
          { nl: "Zal er iemand van de klant komen?", en: "Will anyone from the client come?", tags: ["iemand"], visuals: ["👤","🏢","❓"] }
        ],
        natural: [
          { nl: "Lars zal later komen, want hij heeft eerst een call met Brussel.", en: "Lars will come later, because he first has a call with Brussels.", tags: ["want","comparative"], visuals: ["👨","⏰","📞","🏙️"] },
          { nl: "De nieuwe collega zal sneller komen dan verwacht, omdat haar contract al klaar is.", en: "The new colleague will come sooner than expected, because her contract is already ready.", tags: ["omdat","comparative"], visuals: ["👩","⚡","📄","✅"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Oma zal haar morgen van school komen halen.", en: "Grandma will come and pick her up from school tomorrow.", tags: ["haar"], visuals: ["👵","👧","📅","🏫"] },
          { nl: "Niemand zal vandaag te laat komen.", en: "Nobody will come late today.", tags: ["niemand"], visuals: ["🙅","📅","⏰"] }
        ],
        natural: [
          { nl: "Hanu zal als eerste komen, want hij fietst het snelst van iedereen.", en: "Hanu will come first, because he cycles the fastest of all.", tags: ["want","comparative"], visuals: ["💪","1️⃣","🚲","⚡"] },
          { nl: "Strea zal later komen, hoewel ze het feest heel leuk vindt.", en: "Strea will come later, although she really likes the party.", tags: ["hoewel","comparative"], visuals: ["👧","⏰","🎉","😄"] }
        ]
      }
    },
    conditional: {
      office: {
        simple: [
          { nl: "Zou jij morgen met hem naar Antwerpen komen?", en: "Would you come to Antwerp with him tomorrow?", tags: ["hem"], visuals: ["👤","📅","👨","🏙️","❓"] },
          { nl: "Zou er iemand naar de demo komen?", en: "Would anyone come to the demo?", tags: ["iemand"], visuals: ["👤","💻","❓"] }
        ],
        natural: [
          { nl: "Thomas zou vroeger komen, maar de treinen rijden vandaag minder vaak.", en: "Thomas would come earlier, but the trains are running less often today.", tags: ["maar","comparative"], visuals: ["🧑","⏰","🚆","📉"] },
          { nl: "Lotte zou vaker naar Gent komen, want daar is het kantoor gezelliger.", en: "Lotte would come to Ghent more often, because the office is cosier there.", tags: ["want","comparative"], visuals: ["👩","🏰","🏢","😊"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Zou je met haar naar mijn feest komen?", en: "Would you come to my party with her?", tags: ["haar"], visuals: ["👤","👧","🎉","❓"] },
          { nl: "Zou er vandaag iemand bij ons komen spelen?", en: "Would anyone come and play at our place today?", tags: ["iemand","ons"], visuals: ["📅","👤","🏠","⚽"] }
        ],
        natural: [
          { nl: "Hanu zou sneller komen, maar hij helpt eerst zijn mama.", en: "Hanu would come faster, but he is helping his mum first.", tags: ["maar","comparative"], visuals: ["💪","⚡","🤝","👩"] },
          { nl: "Krish zou liever met de fiets komen, want dat is leuker dan de bus.", en: "Krish would rather come by bike, because that is more fun than the bus.", tags: ["want","comparative"], visuals: ["👦","🚲","😄","🚌"] }
        ]
      }
    },
    imperative: {
      office: {
        simple: [
          { nl: "Kom even bij hem zitten, Thomas.", en: "Come and sit with him for a moment, Thomas.", tags: ["hem"], visuals: ["🚪","👨","🪑","🧑"] },
          { nl: "Kom morgen samen met iemand van IT.", en: "Come tomorrow together with someone from IT.", tags: ["iemand"], visuals: ["🚪","📅","👤","💻"] }
        ],
        natural: [
          { nl: "Kom wat vroeger naar kantoor, want de klant komt al om acht uur.", en: "Come to the office a bit earlier, because the client is already coming at eight.", tags: ["want","comparative"], visuals: ["⏰","🏢","👤","🕗"] },
          { nl: "Kom met de trein, omdat parkeren in Brussel moeilijker is dan vroeger.", en: "Come by train, because parking in Brussels is harder than before.", tags: ["omdat","comparative"], visuals: ["🚆","🅿️","🏙️","😓"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Kom maar met haar mee, Krish!", en: "Come along with her, Krish!", tags: ["haar"], visuals: ["🚪","👧","👦"] },
          { nl: "Kom snel, er is iemand aan de deur!", en: "Come quickly, there is someone at the door!", tags: ["iemand"], visuals: ["⚡","👤","🚪"] }
        ],
        natural: [
          { nl: "Kom sneller naar binnen, want het regent harder en harder.", en: "Come inside faster, because it is raining harder and harder.", tags: ["want","comparative"], visuals: ["⚡","🏠","🌧️","💧"] },
          { nl: "Kom wat dichterbij, omdat Hanu nu het mooiste verhaal gaat vertellen.", en: "Come a bit closer, because Hanu is now going to tell the most beautiful story.", tags: ["omdat","comparative"], visuals: ["👣","💪","📖","✨"] }
        ]
      }
    }
  }
};

// ─── fietsen ───
VERB_EXT["fietsen"] = {
  sentences: {
    perfect: {
      office: {
        simple: [
          { nl: "Lars is vanochtend met hem naar kantoor gefietst.", en: "Lars cycled to the office with him this morning.", tags: ["hem"], visuals: ["👨","🌅","👤","🚲","🏢"] },
          { nl: "Is er iemand vandaag naar het werk gefietst?", en: "Did anyone cycle to work today?", tags: ["iemand"], visuals: ["👤","📅","🚲","❓"] }
        ],
        natural: [
          { nl: "Lotte is naar het station gefietst, want dat is sneller dan de bus.", en: "Lotte cycled to the station, because that is faster than the bus.", tags: ["want","comparative"], visuals: ["👩","🚲","🚉","🚌"] },
          { nl: "Thomas is harder gefietst dan ooit, omdat hij te laat was voor de stand-up.", en: "Thomas cycled harder than ever, because he was late for the stand-up.", tags: ["omdat","comparative"], visuals: ["🧑","🚲","💨","⏰"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish is met haar naar school gefietst.", en: "Krish cycled to school with her.", tags: ["haar"], visuals: ["👦","👧","🚲","🏫"] },
          { nl: "Niemand is vandaag naar het bos gefietst.", en: "Nobody cycled to the woods today.", tags: ["niemand"], visuals: ["🙅","📅","🚲","🌲"] }
        ],
        natural: [
          { nl: "Hanu is het snelst naar huis gefietst, want hij had de grootste honger.", en: "Hanu cycled home the fastest, because he was the hungriest.", tags: ["want","comparative"], visuals: ["💪","⚡","🚲","🏠","🍽️"] },
          { nl: "Strea is verder gefietst dan vorige week, dus ze is erg trots.", en: "Strea cycled further than last week, so she is very proud.", tags: ["dus","comparative"], visuals: ["👧","🚲","📏","😊"] }
        ]
      }
    },
    pluperfect: {
      office: {
        simple: [
          { nl: "Lars was al met haar naar het station gefietst.", en: "Lars had already cycled to the station with her.", tags: ["haar"], visuals: ["👨","👩","🚲","🚉"] },
          { nl: "Niemand was door de regen naar kantoor gefietst.", en: "Nobody had cycled to the office through the rain.", tags: ["niemand"], visuals: ["🙅","🌧️","🚲","🏢"] }
        ],
        natural: [
          { nl: "Thomas was naar Brussel gefietst, maar de terugweg was zwaarder dan gedacht.", en: "Thomas had cycled to Brussels, but the way back was harder than he thought.", tags: ["maar","comparative"], visuals: ["🧑","🚲","🏙️","😓"] },
          { nl: "Lotte was langs de Leie gefietst, omdat die route mooier is dan de grote baan.", en: "Lotte had cycled along the Leie, because that route is prettier than the main road.", tags: ["omdat","comparative"], visuals: ["👩","🚲","🏞️","🛣️"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Strea was zonder hem naar de bakker gefietst.", en: "Strea had cycled to the baker's without him.", tags: ["hem"], visuals: ["👧","👦","🚲","🥖"] },
          { nl: "Krish was met iemand naar de zee gefietst.", en: "Krish had cycled to the seaside with someone.", tags: ["iemand"], visuals: ["👦","👤","🚲","🌊"] }
        ],
        natural: [
          { nl: "Hanu was het verst gefietst, want hij heeft de sterkste benen.", en: "Hanu had cycled the furthest, because he has the strongest legs.", tags: ["want","comparative"], visuals: ["💪","🚲","📏","🦵"] },
          { nl: "Wij waren langzamer gefietst, omdat de wind harder blies dan gisteren.", en: "We had cycled more slowly, because the wind was blowing harder than yesterday.", tags: ["omdat","comparative"], visuals: ["👥","🚲","🐢","💨"] }
        ]
      }
    },
    future: {
      office: {
        simple: [
          { nl: "Lars zal morgen met hem naar kantoor fietsen.", en: "Lars will cycle to the office with him tomorrow.", tags: ["hem"], visuals: ["👨","📅","👤","🚲","🏢"] },
          { nl: "Zal er iemand naar de teamdag fietsen?", en: "Will anyone cycle to the team day?", tags: ["iemand"], visuals: ["👤","🚲","👥","❓"] }
        ],
        natural: [
          { nl: "Lotte zal vaker naar kantoor fietsen, want dat is gezonder dan de auto.", en: "Lotte will cycle to the office more often, because that is healthier than the car.", tags: ["want","comparative"], visuals: ["👩","🚲","🏢","💚","🚗"] },
          { nl: "Thomas zal langzamer fietsen, omdat de wegen vandaag gladder zijn.", en: "Thomas will cycle more slowly, because the roads are more slippery today.", tags: ["omdat","comparative"], visuals: ["🧑","🚲","🐢","🧊"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish zal straks met haar naar het park fietsen.", en: "Krish will cycle to the park with her later.", tags: ["haar"], visuals: ["👦","👧","🚲","🌳"] },
          { nl: "Niemand zal vandaag zonder helm naar school fietsen.", en: "Nobody will cycle to school without a helmet today.", tags: ["niemand"], visuals: ["🙅","⛑️","🚲","🏫"] }
        ],
        natural: [
          { nl: "Strea zal sneller fietsen, want ze heeft een nieuwe en lichtere fiets.", en: "Strea will cycle faster, because she has a new and lighter bike.", tags: ["want","comparative"], visuals: ["👧","⚡","🚲","🆕"] },
          { nl: "Hanu zal het verst fietsen, hoewel de heuvel steiler is dan gedacht.", en: "Hanu will cycle the furthest, although the hill is steeper than expected.", tags: ["hoewel","comparative"], visuals: ["💪","🚲","📏","⛰️"] }
        ]
      }
    },
    conditional: {
      office: {
        simple: [
          { nl: "Zou jij morgen met hem naar Gent fietsen?", en: "Would you cycle to Ghent with him tomorrow?", tags: ["hem"], visuals: ["👤","📅","👨","🚲","🏰"] },
          { nl: "Zou iemand in deze regen naar kantoor fietsen?", en: "Would anyone cycle to the office in this rain?", tags: ["iemand"], visuals: ["👤","🌧️","🚲","🏢","❓"] }
        ],
        natural: [
          { nl: "Lars zou liever naar kantoor fietsen, maar het regent harder dan voorspeld.", en: "Lars would rather cycle to the office, but it is raining harder than forecast.", tags: ["maar","comparative"], visuals: ["👨","🚲","🏢","🌧️"] },
          { nl: "Lotte zou vaker fietsen, want het fietspad langs de Schelde is veiliger geworden.", en: "Lotte would cycle more often, because the cycle path along the Scheldt has become safer.", tags: ["want","comparative"], visuals: ["👩","🚲","🛤️","🏞️","🛡️"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Zou je met haar naar de bib fietsen?", en: "Would you cycle to the library with her?", tags: ["haar"], visuals: ["👤","👧","🚲","📚","❓"] },
          { nl: "Krish zou nooit zonder iemand door het bos fietsen.", en: "Krish would never cycle through the woods without someone.", tags: ["iemand"], visuals: ["👦","👤","🚲","🌲"] }
        ],
        natural: [
          { nl: "Hanu zou sneller fietsen, maar zijn band is bijna plat.", en: "Hanu would cycle faster, but his tyre is almost flat.", tags: ["maar","comparative"], visuals: ["💪","🚲","⚡","🛞"] },
          { nl: "Strea zou liever naar zee fietsen, want daar is de lucht frisser.", en: "Strea would rather cycle to the seaside, because the air is fresher there.", tags: ["want","comparative"], visuals: ["👧","🚲","🌊","🌬️"] }
        ]
      }
    },
    imperative: {
      office: {
        simple: [
          { nl: "Fiets morgen samen met hem naar kantoor.", en: "Cycle to the office together with him tomorrow.", tags: ["hem"], visuals: ["🚲","📅","👤","🏢"] },
          { nl: "Fiets nooit zonder licht, niemand ziet je dan.", en: "Never cycle without lights, nobody can see you then.", tags: ["niemand"], visuals: ["🚲","💡","🙅","👀"] }
        ],
        natural: [
          { nl: "Fiets langs het kanaal, want die route is veiliger dan de grote baan.", en: "Cycle along the canal, because that route is safer than the main road.", tags: ["want","comparative"], visuals: ["🚲","🏞️","🛡️","🛣️"] },
          { nl: "Fiets wat rustiger, omdat het fietspad vandaag gladder is dan normaal.", en: "Cycle a bit more calmly, because the cycle path is more slippery than usual today.", tags: ["omdat","comparative"], visuals: ["🚲","😌","🛤️","🧊"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Fiets voorzichtig en wacht even op haar.", en: "Cycle carefully and wait for her for a moment.", tags: ["haar"], visuals: ["🚲","⚠️","⏳","👧"] },
          { nl: "Fiets niet zo snel, niemand kan je volgen!", en: "Don't cycle so fast, nobody can keep up with you!", tags: ["niemand"], visuals: ["🚲","⚡","🙅"] }
        ],
        natural: [
          { nl: "Fiets wat trager, want de weg naar school is vandaag natter.", en: "Cycle a bit slower, because the road to school is wetter today.", tags: ["want","comparative"], visuals: ["🚲","🐢","🏫","💧"] },
          { nl: "Fiets achter Hanu, omdat hij de kortste weg naar het meer kent.", en: "Cycle behind Hanu, because he knows the shortest way to the lake.", tags: ["omdat","comparative"], visuals: ["🚲","💪","🛤️","🏞️"] }
        ]
      }
    }
  }
};

// ─── lopen ───
VERB_EXT["lopen"] = {
  sentences: {
    perfect: {
      office: {
        simple: [
          { nl: "Lars is met hem naar het station gelopen.", en: "Lars walked to the station with him.", tags: ["hem"], visuals: ["👨","👤","🚶","🚉"] },
          { nl: "Is er iemand naar de bakker gelopen?", en: "Has anyone walked to the baker's?", tags: ["iemand"], visuals: ["👤","🚶","🥖","❓"] }
        ],
        natural: [
          { nl: "Lotte is via de trap naar de vergadering gelopen, want de lift was trager.", en: "Lotte walked to the meeting via the stairs, because the lift was slower.", tags: ["want","comparative"], visuals: ["👩","🪜","📅","🛗"] },
          { nl: "Thomas is sneller naar kantoor gelopen, omdat hij de tram had gemist.", en: "Thomas walked to the office faster, because he had missed the tram.", tags: ["omdat","comparative"], visuals: ["🧑","🏃","🏢","🚋"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish is met haar naar de speeltuin gelopen.", en: "Krish walked to the playground with her.", tags: ["haar"], visuals: ["👦","👧","🚶","🛝"] },
          { nl: "Niemand is alleen naar het bos gelopen.", en: "Nobody walked to the woods alone.", tags: ["niemand"], visuals: ["🙅","🚶","🌲"] }
        ],
        natural: [
          { nl: "Hanu is het snelst naar de finish gelopen, want hij heeft lange benen.", en: "Hanu ran to the finish the fastest, because he has long legs.", tags: ["want","comparative"], visuals: ["💪","⚡","🏁","🦵"] },
          { nl: "Strea is verder gelopen dan Krish, maar ze is helemaal niet moe.", en: "Strea walked further than Krish, but she is not tired at all.", tags: ["maar","comparative"], visuals: ["👧","🚶","📏","👦"] }
        ]
      }
    },
    pluperfect: {
      office: {
        simple: [
          { nl: "Lotte was al met hem naar de lunch gelopen.", en: "Lotte had already walked to lunch with him.", tags: ["hem"], visuals: ["👩","👤","🚶","🥪"] },
          { nl: "Er was niemand mee naar de kantine gelopen.", en: "Nobody had walked along to the canteen.", tags: ["niemand"], visuals: ["🙅","🚶","🍽️"] }
        ],
        natural: [
          { nl: "Lars was sneller naar het station gelopen, maar de trein was al weg.", en: "Lars had walked to the station faster, but the train had already left.", tags: ["maar","comparative"], visuals: ["👨","🏃","🚉","🚆"] },
          { nl: "Thomas was naar de klant gelopen, omdat dat korter was dan met de auto.", en: "Thomas had walked to the client, because that was quicker than by car.", tags: ["omdat","comparative"], visuals: ["🧑","🚶","👤","🚗"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Strea was zonder hem naar huis gelopen.", en: "Strea had walked home without him.", tags: ["hem"], visuals: ["👧","👦","🚶","🏠"] },
          { nl: "Krish was met iemand naar de bakker gelopen.", en: "Krish had walked to the baker's with someone.", tags: ["iemand"], visuals: ["👦","👤","🚶","🥖"] }
        ],
        natural: [
          { nl: "Hanu was het verst gelopen, want hij wilde de grootste paddenstoel vinden.", en: "Hanu had walked the furthest, because he wanted to find the biggest mushroom.", tags: ["want","comparative"], visuals: ["💪","🚶","📏","🍄"] },
          { nl: "Wij waren langzamer gelopen, omdat het kleine broertje van Strea moe was.", en: "We had walked more slowly, because Strea's little brother was tired.", tags: ["omdat","comparative"], visuals: ["👥","🐢","👶","😴"] }
        ]
      }
    },
    future: {
      office: {
        simple: [
          { nl: "Lars zal straks met haar naar de vergadering lopen.", en: "Lars will walk to the meeting with her later.", tags: ["haar"], visuals: ["👨","👩","🚶","📅"] },
          { nl: "Zal er iemand de 20 km van Brussel lopen?", en: "Will anyone run the 20 km of Brussels?", tags: ["iemand"], visuals: ["👤","🏃","🏙️","❓"] }
        ],
        natural: [
          { nl: "Thomas zal naar het station lopen, want dat is sneller dan op de bus wachten.", en: "Thomas will walk to the station, because that is faster than waiting for the bus.", tags: ["want","comparative"], visuals: ["🧑","🚶","🚉","🚌"] },
          { nl: "Lotte zal de marathon lopen, hoewel ze vorig jaar langzamer was dan Lars.", en: "Lotte will run the marathon, although last year she was slower than Lars.", tags: ["hoewel","comparative"], visuals: ["👩","🏃","🏅","👨"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish zal straks met hem naar school lopen.", en: "Krish will walk to school with him later.", tags: ["hem"], visuals: ["👦","👦","🚶","🏫"] },
          { nl: "Niemand zal alleen door het donkere bos lopen.", en: "Nobody will walk through the dark woods alone.", tags: ["niemand"], visuals: ["🙅","🚶","🌑","🌲"] }
        ],
        natural: [
          { nl: "Strea zal sneller lopen, want ze heeft nieuwe schoenen gekregen.", en: "Strea will run faster, because she has got new shoes.", tags: ["want","comparative"], visuals: ["👧","🏃","👟","🆕"] },
          { nl: "Hanu zal het verst lopen, hoewel zijn rugzak het zwaarst is.", en: "Hanu will walk the furthest, although his backpack is the heaviest.", tags: ["hoewel","comparative"], visuals: ["💪","🚶","📏","🎒"] }
        ]
      }
    },
    conditional: {
      office: {
        simple: [
          { nl: "Zou jij even met hem naar de receptie lopen?", en: "Would you walk to reception with him for a moment?", tags: ["hem"], visuals: ["👤","👨","🚶","🛎️","❓"] },
          { nl: "Zou iemand even naar de bakker lopen?", en: "Would someone pop over to the baker's?", tags: ["iemand"], visuals: ["👤","🚶","🥖","❓"] }
        ],
        natural: [
          { nl: "Lars zou liever naar kantoor lopen, maar het is verder dan hij dacht.", en: "Lars would rather walk to the office, but it is further than he thought.", tags: ["maar","comparative"], visuals: ["👨","🚶","🏢","📏"] },
          { nl: "Lotte zou sneller lopen, want ze is later dan de rest van het team.", en: "Lotte would walk faster, because she is later than the rest of the team.", tags: ["want","comparative"], visuals: ["👩","🏃","⏰","👥"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Zou je met haar naar de bakker lopen?", en: "Would you walk to the baker's with her?", tags: ["haar"], visuals: ["👤","👧","🚶","🥖","❓"] },
          { nl: "Zou er iemand mee naar de beek lopen?", en: "Would anyone walk along to the stream?", tags: ["iemand"], visuals: ["👤","🚶","🏞️","❓"] }
        ],
        natural: [
          { nl: "Hanu zou sneller lopen, maar hij draagt de zwaarste tas.", en: "Hanu would walk faster, but he is carrying the heaviest bag.", tags: ["maar","comparative"], visuals: ["💪","🏃","🎒","🏋️"] },
          { nl: "Strea zou liever langs de beek lopen, want daar is het koeler.", en: "Strea would rather walk along the stream, because it is cooler there.", tags: ["want","comparative"], visuals: ["👧","🚶","🏞️","❄️"] }
        ]
      }
    },
    imperative: {
      office: {
        simple: [
          { nl: "Loop even met hem mee naar de receptie.", en: "Walk along with him to reception for a moment.", tags: ["hem"], visuals: ["🚶","👤","🛎️"] },
          { nl: "Loop niet weg zonder iemand te verwittigen.", en: "Don't walk off without letting someone know.", tags: ["iemand"], visuals: ["🚶","🚪","👤","📢"] }
        ],
        natural: [
          { nl: "Loop via de trap, want de lift is vandaag trager dan ooit.", en: "Take the stairs, because the lift is slower than ever today.", tags: ["want","comparative"], visuals: ["🚶","🪜","🛗","🐢"] },
          { nl: "Loop wat sneller, omdat de vergadering over twee minuten begint.", en: "Walk a bit faster, because the meeting starts in two minutes.", tags: ["omdat","comparative"], visuals: ["🏃","⚡","📅","⏰"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Loop niet zo snel, wacht op haar!", en: "Don't walk so fast, wait for her!", tags: ["haar"], visuals: ["🏃","⏳","👧"] },
          { nl: "Loop met iemand mee naar huis.", en: "Walk home with someone.", tags: ["iemand"], visuals: ["🚶","👤","🏠"] }
        ],
        natural: [
          { nl: "Loop wat trager, want de vloer is natter dan je denkt.", en: "Walk a bit slower, because the floor is wetter than you think.", tags: ["want","comparative"], visuals: ["🚶","🐢","💧","⚠️"] },
          { nl: "Loop achter Hanu aan, omdat hij de kortste weg naar huis kent.", en: "Walk behind Hanu, because he knows the shortest way home.", tags: ["omdat","comparative"], visuals: ["🚶","💪","🛤️","🏠"] }
        ]
      }
    }
  }
};

// ─── rijden ───
VERB_EXT["rijden"] = {
  sentences: {
    perfect: {
      office: {
        simple: [
          { nl: "Lars is gisteren met hem naar Brussel gereden.", en: "Lars drove to Brussels with him yesterday.", tags: ["hem"], visuals: ["👨","📅","👤","🚗","🏙️"] },
          { nl: "Is er iemand met de bedrijfswagen naar Gent gereden?", en: "Did anyone drive the company car to Ghent?", tags: ["iemand"], visuals: ["👤","🚙","🏰","❓"] }
        ],
        natural: [
          { nl: "Lotte is met de auto naar Antwerpen gereden, want de trein was trager.", en: "Lotte drove to Antwerp by car, because the train was slower.", tags: ["want","comparative"], visuals: ["👩","🚗","🏙️","🚆"] },
          { nl: "Thomas is langzamer naar huis gereden, omdat het hard sneeuwde.", en: "Thomas drove home more slowly, because it was snowing heavily.", tags: ["omdat","comparative"], visuals: ["🧑","🚗","🐢","🏠","❄️"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Papa is met haar naar de dokter gereden.", en: "Dad drove to the doctor with her.", tags: ["haar"], visuals: ["👨","👧","🚗","🩺"] },
          { nl: "Niemand is met de bus naar de zee gereden.", en: "Nobody went to the seaside by bus.", tags: ["niemand"], visuals: ["🙅","🚌","🌊"] }
        ],
        natural: [
          { nl: "Hanu is op de pony het verst gereden, want hij is de dapperste ruiter.", en: "Hanu rode the furthest on the pony, because he is the bravest rider.", tags: ["want","comparative"], visuals: ["💪","🐴","📏","🦸"] },
          { nl: "De bus is trager gereden dan gisteren, dus we kwamen te laat op school.", en: "The bus went slower than yesterday, so we were late for school.", tags: ["dus","comparative"], visuals: ["🚌","🐢","📅","🏫","⏰"] }
        ]
      }
    },
    pluperfect: {
      office: {
        simple: [
          { nl: "Lotte was al met hem naar de klant gereden.", en: "Lotte had already driven to the client with him.", tags: ["hem"], visuals: ["👩","👤","🚗","👤"] },
          { nl: "Niemand was ooit zo snel naar Antwerpen gereden.", en: "Nobody had ever driven to Antwerp so fast.", tags: ["niemand"], visuals: ["🙅","⚡","🚗","🏙️"] }
        ],
        natural: [
          { nl: "Lars was over de Ring gereden, maar de file was langer dan verwacht.", en: "Lars had driven via the Ring, but the traffic jam was longer than expected.", tags: ["maar","comparative"], visuals: ["👨","🚗","🛣️","🚦"] },
          { nl: "Thomas was met de tram naar kantoor gereden, omdat dat goedkoper is dan een taxi.", en: "Thomas had taken the tram to the office, because that is cheaper than a taxi.", tags: ["omdat","comparative"], visuals: ["🧑","🚋","🏢","💶","🚕"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish was met hem naar de markt gereden.", en: "Krish had ridden to the market with him.", tags: ["hem"], visuals: ["👦","👨","🚗","🧺"] },
          { nl: "Strea was met iemand naar de kermis gereden.", en: "Strea had gone to the fair with someone by car.", tags: ["iemand"], visuals: ["👧","👤","🚗","🎡"] }
        ],
        natural: [
          { nl: "Hanu was sneller naar huis gereden, want hij wilde de match zien.", en: "Hanu had ridden home faster, because he wanted to see the match.", tags: ["want","comparative"], visuals: ["💪","⚡","🏠","⚽"] },
          { nl: "Wij waren met de trein naar zee gereden, omdat dat leuker is dan de auto.", en: "We had gone to the seaside by train, because that is more fun than the car.", tags: ["omdat","comparative"], visuals: ["👥","🚆","🌊","😄","🚗"] }
        ]
      }
    },
    future: {
      office: {
        simple: [
          { nl: "Lars zal morgen met haar naar Brussel rijden.", en: "Lars will drive to Brussels with her tomorrow.", tags: ["haar"], visuals: ["👨","📅","👩","🚗","🏙️"] },
          { nl: "Zal er iemand vanavond naar Antwerpen rijden?", en: "Will anyone drive to Antwerp tonight?", tags: ["iemand"], visuals: ["👤","🌙","🚗","🏙️","❓"] }
        ],
        natural: [
          { nl: "Lotte zal vroeger naar Brussel rijden, want de file wordt erger na zeven uur.", en: "Lotte will drive to Brussels earlier, because the traffic gets worse after seven.", tags: ["want","comparative"], visuals: ["👩","⏰","🚗","🏙️","🚦"] },
          { nl: "Thomas zal voorzichtiger rijden, omdat hij pas zijn rijbewijs heeft.", en: "Thomas will drive more carefully, because he has only just got his driving licence.", tags: ["omdat","comparative"], visuals: ["🧑","🚗","⚠️","🪪"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Papa zal hem morgen naar school rijden.", en: "Dad will drive him to school tomorrow.", tags: ["hem"], visuals: ["👨","👦","📅","🚗","🏫"] },
          { nl: "Niemand zal vandaag met de bus rijden.", en: "Nobody will go by bus today.", tags: ["niemand"], visuals: ["🙅","📅","🚌"] }
        ],
        natural: [
          { nl: "De trein zal sneller rijden, want het is de nieuwste trein van België.", en: "The train will go faster, because it is the newest train in Belgium.", tags: ["want","comparative"], visuals: ["🚆","⚡","🆕","🇧🇪"] },
          { nl: "Hanu zal het langst op de draaimolen rijden, hoewel hij al duizelig is.", en: "Hanu will ride the merry-go-round the longest, although he is already dizzy.", tags: ["hoewel","comparative"], visuals: ["💪","⏳","🎠","😵"] }
        ]
      }
    },
    conditional: {
      office: {
        simple: [
          { nl: "Zou jij met hem naar de klant rijden?", en: "Would you drive to the client with him?", tags: ["hem"], visuals: ["👤","👨","🚗","👤","❓"] },
          { nl: "Zou iemand vanavond nog naar Gent rijden?", en: "Would anyone still drive to Ghent tonight?", tags: ["iemand"], visuals: ["👤","🌙","🚗","🏰","❓"] }
        ],
        natural: [
          { nl: "Lars zou liever met de trein rijden, want de autosnelweg is drukker dan ooit.", en: "Lars would rather go by train, because the motorway is busier than ever.", tags: ["want","comparative"], visuals: ["👨","🚆","🛣️","🚦"] },
          { nl: "Lotte zou sneller rijden, maar de maximumsnelheid in Brussel is lager geworden.", en: "Lotte would drive faster, but the speed limit in Brussels has become lower.", tags: ["maar","comparative"], visuals: ["👩","🚗","⚡","🏙️","🚸"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Zou papa haar naar de bib rijden?", en: "Would Dad drive her to the library?", tags: ["haar"], visuals: ["👨","👧","🚗","📚","❓"] },
          { nl: "Zou er iemand met ons mee naar zee rijden?", en: "Would anyone ride along with us to the seaside?", tags: ["iemand","ons"], visuals: ["👤","👥","🚗","🌊","❓"] }
        ],
        natural: [
          { nl: "Krish zou liever met de tram rijden, want dat is spannender dan de bus.", en: "Krish would rather ride the tram, because that is more exciting than the bus.", tags: ["want","comparative"], visuals: ["👦","🚋","🤩","🚌"] },
          { nl: "Hanu zou het hardst op zijn step rijden, maar zijn mama zegt nee.", en: "Hanu would ride his scooter the fastest, but his mum says no.", tags: ["maar","comparative"], visuals: ["💪","🛴","⚡","👩","🙅"] }
        ]
      }
    },
    imperative: {
      office: {
        simple: [
          { nl: "Rij even met hem naar de klant.", en: "Drive to the client with him for a moment.", tags: ["hem"], visuals: ["🚗","👤","👤"] },
          { nl: "Rij voorzichtig, er is iemand op het fietspad.", en: "Drive carefully, there is someone on the cycle path.", tags: ["iemand"], visuals: ["🚗","⚠️","👤","🚲"] }
        ],
        natural: [
          { nl: "Rij via Gent, want die route is vandaag korter dan de Ring.", en: "Drive via Ghent, because that route is shorter than the Ring today.", tags: ["want","comparative"], visuals: ["🚗","🏰","🛤️","🛣️"] },
          { nl: "Rij trager in de stad, omdat er meer fietsers zijn dan vroeger.", en: "Drive slower in the city, because there are more cyclists than before.", tags: ["omdat","comparative"], visuals: ["🚗","🐢","🏙️","🚲"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Rij langzaam, Hanu, en wacht op haar!", en: "Ride slowly, Hanu, and wait for her!", tags: ["haar"], visuals: ["🛴","🐢","💪","⏳","👧"] },
          { nl: "Rij met je step niet tegen iemand aan.", en: "Don't bump into anyone with your scooter.", tags: ["iemand"], visuals: ["🛴","💥","👤"] }
        ],
        natural: [
          { nl: "Rij wat trager met je step, want de stoep is gladder dan gisteren.", en: "Ride your scooter a bit slower, because the pavement is more slippery than yesterday.", tags: ["want","comparative"], visuals: ["🛴","🐢","🧊","📅"] },
          { nl: "Rij achter de juf, omdat zij de veiligste weg naar het museum kent.", en: "Ride behind the teacher, because she knows the safest way to the museum.", tags: ["omdat","comparative"], visuals: ["🚲","👩‍🏫","🛡️","🏛️"] }
        ]
      }
    }
  }
};

// ─── zeggen ───
VERB_EXT["zeggen"] = {
  sentences: {
    perfect: {
      office: {
        simple: [
          { nl: "Lars heeft het gisteren tegen haar gezegd.", en: "Lars told her yesterday.", tags: ["haar"], visuals: ["👨","📅","💬","👩"] },
          { nl: "Heeft iemand iets over de deadline gezegd?", en: "Has anyone said anything about the deadline?", tags: ["iemand","iets"], visuals: ["👤","💬","📅","❓"] }
        ],
        natural: [
          { nl: "Lotte heeft gezegd dat het project groter wordt, dus we zoeken mensen.", en: "Lotte has said that the project is getting bigger, so we are looking for people.", tags: ["dus","comparative"], visuals: ["👩","💬","📋","📈","👥"] },
          { nl: "Thomas heeft minder gezegd dan gewoonlijk, want hij was erg moe.", en: "Thomas said less than usual, because he was very tired.", tags: ["want","comparative"], visuals: ["🧑","🤐","😴"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish heeft niets tegen hem gezegd.", en: "Krish didn't say anything to him.", tags: ["niets","hem"], visuals: ["👦","🤐","👦"] },
          { nl: "Strea heeft sorry tegen haar gezegd.", en: "Strea said sorry to her.", tags: ["haar"], visuals: ["👧","🙏","👧"] }
        ],
        natural: [
          { nl: "Hanu heeft het luidst 'hoera' gezegd, want zijn team won de match.", en: "Hanu said 'hooray' the loudest, because his team won the match.", tags: ["want","comparative"], visuals: ["💪","📢","🎉","⚽"] },
          { nl: "De juf heeft gezegd dat Strea het netst schrijft, dus ze is blij.", en: "The teacher said that Strea writes the most neatly, so she is happy.", tags: ["dus","comparative"], visuals: ["👩‍🏫","💬","👧","✏️","😊"] }
        ]
      }
    },
    pluperfect: {
      office: {
        simple: [
          { nl: "Lotte had het al tegen hem gezegd.", en: "Lotte had already told him.", tags: ["hem"], visuals: ["👩","💬","👤"] },
          { nl: "Niemand had iets over de bug gezegd.", en: "Nobody had said anything about the bug.", tags: ["niemand","iets"], visuals: ["🙅","💬","🐛"] }
        ],
        natural: [
          { nl: "Lars had gezegd dat de release sneller zou gaan, maar er waren problemen.", en: "Lars had said that the release would go faster, but there were problems.", tags: ["maar","comparative"], visuals: ["👨","💬","🚀","⚠️"] },
          { nl: "Thomas had niets gezegd, omdat hij de vraag moeilijker vond dan verwacht.", en: "Thomas hadn't said anything, because he found the question harder than expected.", tags: ["omdat","comparative","niets"], visuals: ["🧑","🤐","❓","😓"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish had het geheim aan niemand gezegd.", en: "Krish hadn't told the secret to anyone.", tags: ["niemand"], visuals: ["👦","🤫","🙅"] },
          { nl: "Strea had het nog niet tegen haar gezegd.", en: "Strea hadn't told her yet.", tags: ["haar"], visuals: ["👧","💬","👧"] }
        ],
        natural: [
          { nl: "Hanu had gezegd dat hij de sterkste was, want hij had de steen opgetild.", en: "Hanu had said that he was the strongest, because he had lifted the stone.", tags: ["want","comparative"], visuals: ["💪","💬","🏆","🪨"] },
          { nl: "Mama had gezegd dat het kouder zou worden, dus Krish nam zijn muts mee.", en: "Mum had said that it would get colder, so Krish took his hat.", tags: ["dus","comparative"], visuals: ["👩","💬","🥶","👦","🧢"] }
        ]
      }
    },
    future: {
      office: {
        simple: [
          { nl: "Lars zal het morgen tegen hem zeggen.", en: "Lars will tell him tomorrow.", tags: ["hem"], visuals: ["👨","📅","💬","👤"] },
          { nl: "Niemand zal iets zeggen over de fout.", en: "Nobody will say anything about the mistake.", tags: ["niemand","iets"], visuals: ["🙅","💬","❗"] }
        ],
        natural: [
          { nl: "Lotte zal zeggen dat de planning strakker moet, want de klant is ongeduldig.", en: "Lotte will say that the planning has to be tighter, because the client is impatient.", tags: ["want","comparative"], visuals: ["👩","💬","📅","👤","😤"] },
          { nl: "Thomas zal het eerlijker zeggen dan Lars, hoewel hij nog maar stagiair is.", en: "Thomas will say it more honestly than Lars, although he is only an intern.", tags: ["hoewel","comparative"], visuals: ["🧑","💬","👨","🎓"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish zal het straks tegen haar zeggen.", en: "Krish will tell her in a moment.", tags: ["haar"], visuals: ["👦","⏰","💬","👧"] },
          { nl: "Strea zal het aan niemand zeggen.", en: "Strea won't tell anyone.", tags: ["niemand"], visuals: ["👧","🤫","🙅"] }
        ],
        natural: [
          { nl: "Hanu zal het luider zeggen, want niemand hoorde hem de eerste keer.", en: "Hanu will say it louder, because nobody heard him the first time.", tags: ["want","comparative","niemand","hem"], visuals: ["💪","📢","🙅","👂"] },
          { nl: "De juf zal zeggen wie het mooiste werk heeft gemaakt, dus iedereen is zenuwachtig.", en: "The teacher will say who made the most beautiful work, so everyone is nervous.", tags: ["dus","comparative"], visuals: ["👩‍🏫","💬","🎨","🏆","😬"] }
        ]
      }
    },
    conditional: {
      office: {
        simple: [
          { nl: "Ik zou dat niet tegen hem zeggen.", en: "I wouldn't say that to him.", tags: ["hem"], visuals: ["👨","💬","👤"] },
          { nl: "Zou iemand dat tegen de klant zeggen?", en: "Would anyone say that to the client?", tags: ["iemand"], visuals: ["👤","💬","👤","❓"] }
        ],
        natural: [
          { nl: "Lars zou het liever direct zeggen, maar Lotte wil eerst meer informatie.", en: "Lars would rather say it straight away, but Lotte wants more information first.", tags: ["maar","comparative"], visuals: ["👨","💬","👩","ℹ️"] },
          { nl: "Ik zou het vriendelijker zeggen, want Thomas is nog nieuw in het team.", en: "I would say it more kindly, because Thomas is still new in the team.", tags: ["want","comparative"], visuals: ["👨","😊","💬","🧑","🆕"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Ik zou dat nooit tegen haar zeggen.", en: "I would never say that to her.", tags: ["haar"], visuals: ["👦","🙅","💬","👧"] },
          { nl: "Zou jij iets tegen de juf zeggen?", en: "Would you say something to the teacher?", tags: ["iets"], visuals: ["👤","💬","👩‍🏫","❓"] }
        ],
        natural: [
          { nl: "Krish zou het liever stiller zeggen, want hij is een beetje verlegen.", en: "Krish would rather say it more quietly, because he is a bit shy.", tags: ["want","comparative"], visuals: ["👦","🤫","💬","😳"] },
          { nl: "Strea zou sorry zeggen, hoewel Hanu de grootste fout maakte.", en: "Strea would say sorry, although Hanu made the biggest mistake.", tags: ["hoewel","comparative"], visuals: ["👧","🙏","💪","❗"] }
        ]
      }
    },
    imperative: {
      office: {
        simple: [
          { nl: "Zeg het maar eerlijk tegen hem.", en: "Just tell him honestly.", tags: ["hem"], visuals: ["💬","🙋","👤"] },
          { nl: "Zeg niets tegen iemand van de klant.", en: "Don't say anything to anyone from the client.", tags: ["niets","iemand"], visuals: ["🤐","👤","🏢"] }
        ],
        natural: [
          { nl: "Zeg het duidelijker tegen Thomas, want hij begrijpt het nog niet goed.", en: "Say it more clearly to Thomas, because he doesn't understand it well yet.", tags: ["want","comparative"], visuals: ["💬","🔍","🧑","🤔"] },
          { nl: "Zeg het morgen tegen Lotte, omdat ze vandaag drukker is dan ooit.", en: "Tell Lotte tomorrow, because she is busier than ever today.", tags: ["omdat","comparative"], visuals: ["💬","📅","👩","🔥"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Zeg eens dank je wel tegen haar.", en: "Say thank you to her.", tags: ["haar"], visuals: ["💬","🙏","👧"] },
          { nl: "Zeg het aan niemand, het is een geheim!", en: "Don't tell anyone, it's a secret!", tags: ["niemand"], visuals: ["🤫","🙅","🔒"] }
        ],
        natural: [
          { nl: "Zeg het wat luider, want oma hoort niet zo goed meer.", en: "Say it a bit louder, because grandma doesn't hear so well any more.", tags: ["want","comparative"], visuals: ["📢","👵","👂"] },
          { nl: "Zeg het wat vriendelijker tegen Krish, omdat hij anders verdrietig wordt.", en: "Say it a bit more kindly to Krish, because otherwise he gets sad.", tags: ["omdat","comparative"], visuals: ["😊","💬","👦","😢"] }
        ]
      }
    }
  }
};

// ─── vertellen ───
VERB_EXT["vertellen"] = {
  sentences: {
    perfect: {
      office: {
        simple: [
          { nl: "Lotte heeft hem het goede nieuws verteld.", en: "Lotte told him the good news.", tags: ["hem"], visuals: ["👩","👤","📰","😊"] },
          { nl: "Heeft iemand iets over de reorganisatie verteld?", en: "Has anyone told you anything about the reorganisation?", tags: ["iemand","iets"], visuals: ["👤","🗣️","🏢","❓"] }
        ],
        natural: [
          { nl: "Lars heeft het verhaal beter verteld dan gisteren, dus de klant was overtuigd.", en: "Lars told the story better than yesterday, so the client was convinced.", tags: ["dus","comparative"], visuals: ["👨","🗣️","👍","👤","✅"] },
          { nl: "Thomas heeft meer verteld dan nodig, want hij was erg zenuwachtig.", en: "Thomas told more than necessary, because he was very nervous.", tags: ["want","comparative"], visuals: ["🧑","🗣️","➕","😬"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Opa heeft ons een spannend verhaal verteld.", en: "Grandpa told us an exciting story.", tags: ["ons"], visuals: ["👴","👥","📖","😮"] },
          { nl: "Krish heeft het geheim aan niemand verteld.", en: "Krish hasn't told the secret to anyone.", tags: ["niemand"], visuals: ["👦","🤫","🙅"] }
        ],
        natural: [
          { nl: "Hanu heeft het grappigste verhaal verteld, dus iedereen moest hard lachen.", en: "Hanu told the funniest story, so everyone had to laugh hard.", tags: ["dus","comparative"], visuals: ["💪","📖","😂","👥"] },
          { nl: "Strea heeft het langer verteld dan nodig, maar niemand verveelde zich.", en: "Strea told it longer than necessary, but nobody got bored.", tags: ["maar","comparative","niemand"], visuals: ["👧","🗣️","⏳","🙅","🥱"] }
        ]
      }
    },
    pluperfect: {
      office: {
        simple: [
          { nl: "Lars had haar al alles verteld.", en: "Lars had already told her everything.", tags: ["haar"], visuals: ["👨","🗣️","👩"] },
          { nl: "Niemand had hem iets over de verhuizing verteld.", en: "Nobody had told him anything about the move.", tags: ["niemand","hem","iets"], visuals: ["🙅","🗣️","👤","📦"] }
        ],
        natural: [
          { nl: "Lotte had het nieuws eerder verteld, maar niemand had haar mail gelezen.", en: "Lotte had told the news earlier, but nobody had read her email.", tags: ["maar","comparative","niemand"], visuals: ["👩","📰","🙅","📧"] },
          { nl: "Thomas had het verhaal korter verteld, omdat de vergadering al te lang duurde.", en: "Thomas had told the story more briefly, because the meeting was already running too long.", tags: ["omdat","comparative"], visuals: ["🧑","🗣️","✂️","📅","⏳"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Oma had hem een sprookje verteld.", en: "Grandma had told him a fairy tale.", tags: ["hem"], visuals: ["👵","👦","🧚"] },
          { nl: "Strea had iets grappigs verteld aan de klas.", en: "Strea had told the class something funny.", tags: ["iets"], visuals: ["👧","😂","🗣️","🏫"] }
        ],
        natural: [
          { nl: "Hanu had het spannendste verhaal verteld, want hij had echt een draak gezien.", en: "Hanu had told the most exciting story, because he had really seen a dragon.", tags: ["want","comparative"], visuals: ["💪","📖","😮","🐉"] },
          { nl: "Krish had de grap sneller verteld, dus niemand begreep hem.", en: "Krish had told the joke faster, so nobody understood it.", tags: ["dus","comparative","niemand","hem"], visuals: ["👦","😂","⚡","🙅","🤔"] }
        ]
      }
    },
    future: {
      office: {
        simple: [
          { nl: "Lotte zal het hem morgen persoonlijk vertellen.", en: "Lotte will tell him personally tomorrow.", tags: ["hem"], visuals: ["👩","👤","📅","🗣️"] },
          { nl: "Niemand zal de klant iets vertellen.", en: "Nobody will tell the client anything.", tags: ["niemand","iets"], visuals: ["🙅","🗣️","👤"] }
        ],
        natural: [
          { nl: "Lars zal meer vertellen over het project, want de klant heeft veel vragen.", en: "Lars will tell more about the project, because the client has a lot of questions.", tags: ["want","comparative"], visuals: ["👨","🗣️","📋","👤","❓"] },
          { nl: "Thomas zal het verhaal korter vertellen, omdat hij maar vijf minuten heeft.", en: "Thomas will tell the story more briefly, because he only has five minutes.", tags: ["omdat","comparative"], visuals: ["🧑","🗣️","✂️","5️⃣","⏰"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Opa zal ons straks een verhaal vertellen.", en: "Grandpa will tell us a story in a moment.", tags: ["ons"], visuals: ["👴","👥","⏰","📖"] },
          { nl: "Krish zal het haar morgen vertellen.", en: "Krish will tell her tomorrow.", tags: ["haar"], visuals: ["👦","👧","📅","🗣️"] }
        ],
        natural: [
          { nl: "Hanu zal het mooiste verhaal vertellen, want hij heeft de beste fantasie.", en: "Hanu will tell the most beautiful story, because he has the best imagination.", tags: ["want","comparative"], visuals: ["💪","📖","✨","💭"] },
          { nl: "Strea zal het rustiger vertellen, hoewel ze heel enthousiast is.", en: "Strea will tell it more calmly, although she is very excited.", tags: ["hoewel","comparative"], visuals: ["👧","😌","🗣️","🤩"] }
        ]
      }
    },
    conditional: {
      office: {
        simple: [
          { nl: "Zou jij het haar vandaag vertellen?", en: "Would you tell her today?", tags: ["haar"], visuals: ["👤","👩","📅","🗣️","❓"] },
          { nl: "Zou iemand hem de planning vertellen?", en: "Would someone tell him the schedule?", tags: ["iemand","hem"], visuals: ["👤","👨","📅","❓"] }
        ],
        natural: [
          { nl: "Lotte zou meer vertellen, maar het contract is nog niet getekend.", en: "Lotte would tell more, but the contract hasn't been signed yet.", tags: ["maar","comparative"], visuals: ["👩","🗣️","📄","✍️"] },
          { nl: "Lars zou het verhaal liever zelf vertellen, want hij kent het project het best.", en: "Lars would rather tell the story himself, because he knows the project best.", tags: ["want","comparative"], visuals: ["👨","🗣️","📋","🏆"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Zou opa ons een verhaal vertellen?", en: "Would grandpa tell us a story?", tags: ["ons"], visuals: ["👴","👥","📖","❓"] },
          { nl: "Krish zou het nooit aan iemand vertellen.", en: "Krish would never tell anyone.", tags: ["iemand"], visuals: ["👦","🙅","🗣️","👤"] }
        ],
        natural: [
          { nl: "Strea zou het verhaal beter vertellen, maar ze is een beetje verlegen.", en: "Strea would tell the story better, but she is a bit shy.", tags: ["maar","comparative"], visuals: ["👧","📖","👍","😳"] },
          { nl: "Hanu zou een spannender verhaal vertellen, want hij heeft veel avonturen beleefd.", en: "Hanu would tell a more exciting story, because he has had many adventures.", tags: ["want","comparative"], visuals: ["💪","📖","😮","🗺️"] }
        ]
      }
    },
    imperative: {
      office: {
        simple: [
          { nl: "Vertel hem morgen het goede nieuws.", en: "Tell him the good news tomorrow.", tags: ["hem"], visuals: ["🗣️","👤","📅","📰"] },
          { nl: "Vertel het aan niemand buiten het team.", en: "Don't tell anyone outside the team.", tags: ["niemand"], visuals: ["🤫","🙅","👥"] }
        ],
        natural: [
          { nl: "Vertel het wat korter, want de klant heeft maar tien minuten.", en: "Tell it a bit more briefly, because the client only has ten minutes.", tags: ["want","comparative"], visuals: ["🗣️","✂️","👤","🔟","⏰"] },
          { nl: "Vertel het aan Lotte, omdat zij de meeste ervaring heeft met deze klant.", en: "Tell Lotte, because she has the most experience with this client.", tags: ["omdat","comparative"], visuals: ["🗣️","👩","🎓","👤"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Vertel ons eens een verhaal, opa!", en: "Tell us a story, grandpa!", tags: ["ons"], visuals: ["🗣️","👥","📖","👴"] },
          { nl: "Vertel het haar maar, ze zal niet boos zijn.", en: "Go ahead and tell her, she won't be angry.", tags: ["haar"], visuals: ["🗣️","👧","😠"] }
        ],
        natural: [
          { nl: "Vertel het verhaal wat trager, want de kleintjes kunnen je niet volgen.", en: "Tell the story a bit slower, because the little ones can't follow you.", tags: ["want","comparative"], visuals: ["📖","🐢","👶","🤔"] },
          { nl: "Vertel de grap nog eens, omdat Hanu hem de grappigste vond.", en: "Tell the joke again, because Hanu found it the funniest.", tags: ["omdat","comparative","hem"], visuals: ["😂","🔁","💪","🏆"] }
        ]
      }
    }
  }
};

// ─── spreken ───
VERB_EXT["spreken"] = {
  sentences: {
    perfect: {
      office: {
        simple: [
          { nl: "Lars heeft hem vanochtend aan de telefoon gesproken.", en: "Lars spoke to him on the phone this morning.", tags: ["hem"], visuals: ["👨","🌅","👤","📞"] },
          { nl: "Heeft iemand de klant al gesproken?", en: "Has anyone spoken to the client yet?", tags: ["iemand"], visuals: ["👤","🗨️","👤","❓"] }
        ],
        natural: [
          { nl: "Lotte heeft langer met de klant gesproken, want er waren veel vragen.", en: "Lotte spoke with the client for longer, because there were many questions.", tags: ["want","comparative"], visuals: ["👩","⏳","👤","❓"] },
          { nl: "Thomas heeft beter Frans gesproken dan verwacht, dus hij mag mee naar Brussel.", en: "Thomas spoke better French than expected, so he can come along to Brussels.", tags: ["dus","comparative"], visuals: ["🧑","🇫🇷","👍","🏙️"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish heeft haar vandaag nog niet gesproken.", en: "Krish hasn't spoken to her yet today.", tags: ["haar"], visuals: ["👦","👧","📅","🗨️"] },
          { nl: "Strea heeft met niemand Engels gesproken.", en: "Strea didn't speak English with anyone.", tags: ["niemand"], visuals: ["👧","🙅","🇬🇧"] }
        ],
        natural: [
          { nl: "Hanu heeft het luidst gesproken, want hij stond het verst van de juf.", en: "Hanu spoke the loudest, because he was standing furthest from the teacher.", tags: ["want","comparative"], visuals: ["💪","📢","📏","👩‍🏫"] },
          { nl: "Strea heeft beter Frans gesproken dan Krish, hoewel ze jonger is.", en: "Strea spoke better French than Krish, although she is younger.", tags: ["hoewel","comparative"], visuals: ["👧","🇫🇷","👦","🧒"] }
        ]
      }
    },
    pluperfect: {
      office: {
        simple: [
          { nl: "Lotte had hem nog nooit eerder gesproken.", en: "Lotte had never spoken to him before.", tags: ["hem"], visuals: ["👩","👤","🗨️"] },
          { nl: "Niemand had de nieuwe directeur al gesproken.", en: "Nobody had spoken to the new director yet.", tags: ["niemand"], visuals: ["🙅","👔","🗨️"] }
        ],
        natural: [
          { nl: "Lars had sneller gesproken dan normaal, omdat hij zenuwachtig was.", en: "Lars had spoken faster than usual, because he was nervous.", tags: ["omdat","comparative"], visuals: ["👨","⚡","🗨️","😬"] },
          { nl: "Thomas had duidelijker gesproken, maar de verbinding was slechter dan gisteren.", en: "Thomas had spoken more clearly, but the connection was worse than yesterday.", tags: ["maar","comparative"], visuals: ["🧑","🗨️","📶","👎"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish had haar al op school gesproken.", en: "Krish had already spoken to her at school.", tags: ["haar"], visuals: ["👦","👧","🏫","🗨️"] },
          { nl: "Strea had nog nooit met iemand uit Spanje gesproken.", en: "Strea had never spoken with someone from Spain.", tags: ["iemand"], visuals: ["👧","🗨️","👤","🇪🇸"] }
        ],
        natural: [
          { nl: "Hanu had het zachtst gesproken, want de baby sliep in de kamer ernaast.", en: "Hanu had spoken the most quietly, because the baby was sleeping in the room next door.", tags: ["want","comparative"], visuals: ["💪","🤫","👶","😴"] },
          { nl: "Krish had beter Engels gesproken dan ooit, dus de juf was trots.", en: "Krish had spoken better English than ever, so the teacher was proud.", tags: ["dus","comparative"], visuals: ["👦","🇬🇧","👍","👩‍🏫"] }
        ]
      }
    },
    future: {
      office: {
        simple: [
          { nl: "Lotte zal hem morgen in Brussel spreken.", en: "Lotte will speak to him in Brussels tomorrow.", tags: ["hem"], visuals: ["👩","👤","📅","🏙️"] },
          { nl: "Zal iemand op de conferentie spreken?", en: "Will anyone speak at the conference?", tags: ["iemand"], visuals: ["👤","🎤","❓"] }
        ],
        natural: [
          { nl: "Lars zal langzamer spreken, want de klant spreekt niet zo goed Nederlands.", en: "Lars will speak more slowly, because the client doesn't speak Dutch very well.", tags: ["want","comparative"], visuals: ["👨","🐢","🗨️","👤","🇧🇪"] },
          { nl: "Thomas zal als eerste spreken, omdat zijn deel het kortst is.", en: "Thomas will speak first, because his part is the shortest.", tags: ["omdat","comparative"], visuals: ["🧑","1️⃣","🎤","✂️"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Strea zal haar straks op het feest spreken.", en: "Strea will speak to her at the party later.", tags: ["haar"], visuals: ["👧","👧","🎉","🗨️"] },
          { nl: "Niemand zal tijdens de toets spreken.", en: "Nobody will speak during the test.", tags: ["niemand"], visuals: ["🙅","🗨️","📝"] }
        ],
        natural: [
          { nl: "Krish zal luider spreken, want de zaal is groter dan de klas.", en: "Krish will speak louder, because the hall is bigger than the classroom.", tags: ["want","comparative"], visuals: ["👦","📢","🏛️","🏫"] },
          { nl: "Hanu zal het laatst spreken, hoewel hij het meeste te vertellen heeft.", en: "Hanu will speak last, although he has the most to tell.", tags: ["hoewel","comparative"], visuals: ["💪","🔚","🎤","📖"] }
        ]
      }
    },
    conditional: {
      office: {
        simple: [
          { nl: "Ik zou hem graag even spreken.", en: "I would like to speak to him for a moment.", tags: ["hem"], visuals: ["👨","🙏","👤","🗨️"] },
          { nl: "Zou iemand van het team Duits spreken?", en: "Would anyone on the team speak German?", tags: ["iemand"], visuals: ["👤","👥","🇩🇪","❓"] }
        ],
        natural: [
          { nl: "Lotte zou liever Engels spreken, maar de klant wil Nederlands.", en: "Lotte would rather speak English, but the client wants Dutch.", tags: ["maar","comparative"], visuals: ["👩","🇬🇧","👤","🇧🇪"] },
          { nl: "Thomas zou vlotter Frans spreken, want hij oefent elke avond met een app.", en: "Thomas would speak French more fluently, because he practises with an app every evening.", tags: ["want","comparative"], visuals: ["🧑","🇫🇷","🌙","📱"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Ik zou haar graag eens spreken.", en: "I would like to speak to her sometime.", tags: ["haar"], visuals: ["👦","🙏","👧","🗨️"] },
          { nl: "Zou iemand in de klas Spaans spreken?", en: "Would anyone in the class speak Spanish?", tags: ["iemand"], visuals: ["👤","🏫","🇪🇸","❓"] }
        ],
        natural: [
          { nl: "Strea zou luider spreken, maar ze is een beetje verlegen.", en: "Strea would speak louder, but she is a bit shy.", tags: ["maar","comparative"], visuals: ["👧","📢","😳"] },
          { nl: "Krish zou beter Frans spreken, want hij gaat elke zomer naar Wallonië.", en: "Krish would speak better French, because he goes to Wallonia every summer.", tags: ["want","comparative"], visuals: ["👦","🇫🇷","☀️","🏞️"] }
        ]
      }
    },
    imperative: {
      office: {
        simple: [
          { nl: "Spreek eerst met hem voor de vergadering.", en: "Speak with him first before the meeting.", tags: ["hem"], visuals: ["🗨️","👤","📅"] },
          { nl: "Spreek niet met iemand over het contract.", en: "Don't speak to anyone about the contract.", tags: ["iemand"], visuals: ["🤐","👤","📄"] }
        ],
        natural: [
          { nl: "Spreek wat langzamer, want de klant uit Brussel spreekt liever Frans.", en: "Speak a bit more slowly, because the client from Brussels prefers to speak French.", tags: ["want","comparative"], visuals: ["🐢","🗨️","👤","🏙️","🇫🇷"] },
          { nl: "Spreek eerst met Lotte, omdat zij de beste oplossing voor dit probleem kent.", en: "Speak with Lotte first, because she knows the best solution for this problem.", tags: ["omdat","comparative"], visuals: ["🗨️","👩","💡","🏆"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Spreek altijd vriendelijk tegen haar, Krish.", en: "Always speak kindly to her, Krish.", tags: ["haar"], visuals: ["😊","🗨️","👧","👦"] },
          { nl: "Spreek niet met iemand die je niet kent.", en: "Don't speak to someone you don't know.", tags: ["iemand"], visuals: ["🗨️","👤","❓"] }
        ],
        natural: [
          { nl: "Spreek wat luider, want de kinderen achteraan horen je niet.", en: "Speak a bit louder, because the children at the back can't hear you.", tags: ["want","comparative"], visuals: ["📢","👧","👦","👂"] },
          { nl: "Spreek zachter in de bib, omdat de anderen rustig willen lezen.", en: "Speak more quietly in the library, because the others want to read in peace.", tags: ["omdat","comparative"], visuals: ["🤫","📚","👥","📖"] }
        ]
      }
    }
  }
};

// ─── praten ───
VERB_EXT["praten"] = {
  sentences: {
    perfect: {
      office: {
        simple: [
          { nl: "Lars heeft gisteren lang met haar gepraat.", en: "Lars talked with her for a long time yesterday.", tags: ["haar"], visuals: ["👨","📅","⏳","👩"] },
          { nl: "Heeft iemand al met de klant gepraat?", en: "Has anyone talked with the client yet?", tags: ["iemand"], visuals: ["👤","💭","👤","❓"] }
        ],
        natural: [
          { nl: "Lotte heeft meer gepraat dan Lars, want zij kende de klant beter.", en: "Lotte talked more than Lars, because she knew the client better.", tags: ["want","comparative"], visuals: ["👩","💭","👨","👤"] },
          { nl: "We hebben langer gepraat dan gepland, dus de lunch was al koud.", en: "We talked longer than planned, so the lunch was already cold.", tags: ["dus","comparative"], visuals: ["👥","⏳","🥪","🥶"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish heeft de hele avond met hem gepraat.", en: "Krish talked with him all evening.", tags: ["hem"], visuals: ["👦","🌙","👦","💭"] },
          { nl: "Strea heeft met niemand over haar droom gepraat.", en: "Strea hasn't talked with anyone about her dream.", tags: ["niemand"], visuals: ["👧","🙅","💭","🌙"] }
        ],
        natural: [
          { nl: "Hanu heeft het meest gepraat, want hij had het spannendste avontuur beleefd.", en: "Hanu talked the most, because he had had the most exciting adventure.", tags: ["want","comparative"], visuals: ["💪","💭","🗺️","😮"] },
          { nl: "Wij hebben stiller gepraat, omdat de kleine baby van de buren sliep.", en: "We talked more quietly, because the neighbours' little baby was sleeping.", tags: ["omdat","comparative"], visuals: ["👥","🤫","👶","😴"] }
        ]
      }
    },
    pluperfect: {
      office: {
        simple: [
          { nl: "Lotte had nog niet met hem gepraat.", en: "Lotte hadn't talked with him yet.", tags: ["hem"], visuals: ["👩","💭","👤"] },
          { nl: "Niemand had over het probleem gepraat.", en: "Nobody had talked about the problem.", tags: ["niemand"], visuals: ["🙅","💭","⚠️"] }
        ],
        natural: [
          { nl: "Lars had langer met Thomas gepraat, maar hij moest de trein halen.", en: "Lars would have talked longer with Thomas, but he had to catch the train.", tags: ["maar","comparative"], visuals: ["👨","⏳","🧑","🚆"] },
          { nl: "Thomas had minder gepraat, omdat hij de vergadering korter wilde houden.", en: "Thomas had talked less, because he wanted to keep the meeting shorter.", tags: ["omdat","comparative"], visuals: ["🧑","🤐","📅","✂️"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish had al met haar over het feest gepraat.", en: "Krish had already talked with her about the party.", tags: ["haar"], visuals: ["👦","👧","💭","🎉"] },
          { nl: "Strea had met iemand over de hond gepraat.", en: "Strea had talked with someone about the dog.", tags: ["iemand"], visuals: ["👧","👤","💭","🐶"] }
        ],
        natural: [
          { nl: "Hanu had het hardst gepraat, dus de juf vroeg hem om stil te zijn.", en: "Hanu had talked the loudest, so the teacher asked him to be quiet.", tags: ["dus","comparative","hem"], visuals: ["💪","📢","👩‍🏫","🤫"] },
          { nl: "Wij hadden langer gepraat, want het was de laatste dag voor de vakantie.", en: "We had talked longer, because it was the last day before the holidays.", tags: ["want","comparative"], visuals: ["👥","⏳","📅","🏖️"] }
        ]
      }
    },
    future: {
      office: {
        simple: [
          { nl: "Lotte zal morgen met hem over zijn stage praten.", en: "Lotte will talk with him about his internship tomorrow.", tags: ["hem"], visuals: ["👩","📅","🧑","🎓"] },
          { nl: "Zal iemand met de nieuwe collega praten?", en: "Will anyone talk with the new colleague?", tags: ["iemand"], visuals: ["👤","💭","🆕","❓"] }
        ],
        natural: [
          { nl: "Lars zal eerlijker praten over de problemen, want de klant wil duidelijkheid.", en: "Lars will talk more honestly about the problems, because the client wants clarity.", tags: ["want","comparative"], visuals: ["👨","💭","⚠️","👤","🔍"] },
          { nl: "We zullen korter praten, omdat de volgende vergadering al om tien uur begint.", en: "We will talk more briefly, because the next meeting already starts at ten.", tags: ["omdat","comparative"], visuals: ["👥","✂️","📅","🕙"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Strea zal straks met haar praten.", en: "Strea will talk with her in a moment.", tags: ["haar"], visuals: ["👧","⏰","👧","💭"] },
          { nl: "Niemand zal tijdens de film praten.", en: "Nobody will talk during the film.", tags: ["niemand"], visuals: ["🙅","💭","🎬"] }
        ],
        natural: [
          { nl: "Krish zal zachter praten, want zijn kleine zusje slaapt al in haar bed.", en: "Krish will talk more quietly, because his little sister is already asleep in her bed.", tags: ["want","comparative"], visuals: ["👦","🤫","👶","🛏️"] },
          { nl: "Hanu zal het langst praten, hoewel de anderen ook iets willen zeggen.", en: "Hanu will talk the longest, although the others also want to say something.", tags: ["hoewel","comparative","iets"], visuals: ["💪","⏳","💭","👥"] }
        ]
      }
    },
    conditional: {
      office: {
        simple: [
          { nl: "Ik zou graag eens met hem praten.", en: "I would like to talk with him sometime.", tags: ["hem"], visuals: ["👨","🙏","👤","💭"] },
          { nl: "Zou iemand vandaag met de klant praten?", en: "Would anyone talk with the client today?", tags: ["iemand"], visuals: ["👤","📅","👤","❓"] }
        ],
        natural: [
          { nl: "Thomas zou vaker met Lotte praten, maar ze is drukker dan ooit.", en: "Thomas would talk with Lotte more often, but she is busier than ever.", tags: ["maar","comparative"], visuals: ["🧑","💭","👩","🔥"] },
          { nl: "We zouden beter persoonlijk praten, want dat is duidelijker dan een mail.", en: "We had better talk in person, because that is clearer than an email.", tags: ["want","comparative"], visuals: ["👥","🤝","💭","📧"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Zou jij eens met haar praten?", en: "Would you talk with her?", tags: ["haar"], visuals: ["👤","👧","💭","❓"] },
          { nl: "Krish zou met niemand anders praten.", en: "Krish wouldn't talk with anyone else.", tags: ["niemand"], visuals: ["👦","🙅","💭"] }
        ],
        natural: [
          { nl: "Strea zou liever buiten praten, want daar is het rustiger dan binnen.", en: "Strea would rather talk outside, because it is quieter there than inside.", tags: ["want","comparative"], visuals: ["👧","🌳","💭","🏠"] },
          { nl: "Hanu zou minder praten, maar hij heeft zoveel te vertellen.", en: "Hanu would talk less, but he has so much to tell.", tags: ["maar","comparative"], visuals: ["💪","🤐","📖"] }
        ]
      }
    },
    imperative: {
      office: {
        simple: [
          { nl: "Praat eerst met hem voor je beslist.", en: "Talk with him first before you decide.", tags: ["hem"], visuals: ["💭","👤","🤔"] },
          { nl: "Praat met niemand over het nieuwe project.", en: "Don't talk with anyone about the new project.", tags: ["niemand"], visuals: ["🤐","🙅","📋"] }
        ],
        natural: [
          { nl: "Praat wat trager, want Thomas begrijpt het Vlaams nog niet zo goed.", en: "Talk a bit slower, because Thomas doesn't understand Flemish that well yet.", tags: ["want","comparative"], visuals: ["🐢","💭","🧑","🇧🇪"] },
          { nl: "Praat met Lotte, omdat zij het snelst een oplossing vindt.", en: "Talk with Lotte, because she finds a solution the fastest.", tags: ["omdat","comparative"], visuals: ["💭","👩","⚡","💡"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Praat eens met haar over je dag.", en: "Talk with her about your day.", tags: ["haar"], visuals: ["💭","👧","☀️"] },
          { nl: "Praat niet terwijl iemand anders praat.", en: "Don't talk while someone else is talking.", tags: ["terwijl","iemand"], visuals: ["🤐","👤","💭"] }
        ],
        natural: [
          { nl: "Praat wat zachter, want de baby slaapt in de kamer ernaast.", en: "Talk a bit more quietly, because the baby is sleeping in the room next door.", tags: ["want","comparative"], visuals: ["🤫","👶","😴","🚪"] },
          { nl: "Praat met de juf, omdat zij je het beste kan helpen.", en: "Talk with the teacher, because she can help you best.", tags: ["omdat","comparative"], visuals: ["💭","👩‍🏫","🤝","🏆"] }
        ]
      }
    }
  }
};
