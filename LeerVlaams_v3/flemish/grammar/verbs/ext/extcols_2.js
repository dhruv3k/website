// extcols_2.js: sentences for the 5 new columns (perfect, pluperfect, future, conditional, imperative)
// Verbs: vragen, antwoorden, helpen, vergaderen, sturen, begrijpen, bellen, mailen, maken, doen,
//        lezen, schrijven, zien, horen, denken, weten, kennen, voelen, vinden
window.VERB_EXT = window.VERB_EXT || {};

VERB_EXT["vragen"] = {
  sentences: {
    perfect: {
      office: {
        simple: [
          { nl: "Lars heeft het al aan haar gevraagd.", en: "Lars has already asked her.", tags: ["haar"], visuals: ["👨","❓","👩"] },
          { nl: "Ik heb niemand om hulp gevraagd.", en: "I haven't asked anyone for help.", tags: ["niemand"], visuals: ["🙋","🆘"] }
        ],
        natural: [
          { nl: "Lotte heeft de klant om meer tijd gevraagd, omdat het project groter is geworden.", en: "Lotte has asked the client for more time, because the project has grown bigger.", tags: ["omdat","comparative"], visuals: ["👩","📞","⏰","📈"] },
          { nl: "We hebben Thomas het snelst om feedback gevraagd, want hij kent de code het best.", en: "We asked Thomas for feedback first, because he knows the code best.", tags: ["want","comparative"], visuals: ["👥","👨","💬","💻"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish heeft de juf iets gevraagd.", en: "Krish has asked the teacher something.", tags: ["iets"], visuals: ["👦","👩‍🏫","❓"] },
          { nl: "Strea heeft hem om zijn potlood gevraagd.", en: "Strea has asked him for his pencil.", tags: ["hem"], visuals: ["👧","👦","✏️"] }
        ],
        natural: [
          { nl: "Hanu heeft het vriendelijker gevraagd dan Krish, dus de juf zei meteen ja.", en: "Hanu asked more kindly than Krish, so the teacher said yes right away.", tags: ["dus","comparative"], visuals: ["👦","😊","👩‍🏫","👍"] },
          { nl: "Strea heeft het vaakst om hulp gevraagd, omdat de som moeilijker was dan gisteren.", en: "Strea asked for help most often, because the sum was harder than yesterday.", tags: ["omdat","comparative"], visuals: ["👧","🆘","➕","📅"] }
        ]
      }
    },
    pluperfect: {
      office: {
        simple: [
          { nl: "Lotte had hem al om het rapport gevraagd.", en: "Lotte had already asked him for the report.", tags: ["hem"], visuals: ["👩","👨","📄"] },
          { nl: "Niemand had Thomas iets gevraagd over de demo.", en: "Nobody had asked Thomas anything about the demo.", tags: ["niemand","iets"], visuals: ["👨","❓","🖥️"] }
        ],
        natural: [
          { nl: "Lars had het eerder gevraagd dan Lotte, maar hij kreeg geen antwoord.", en: "Lars had asked earlier than Lotte, but he got no answer.", tags: ["maar","comparative"], visuals: ["👨","❓","👩","📭"] },
          { nl: "Thomas had de klant om meer details gevraagd, omdat de eerste briefing te vaag was.", en: "Thomas had asked the client for more details, because the first briefing was too vague.", tags: ["omdat","comparative"], visuals: ["👨","📞","📋","🌫️"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Strea had iemand de weg naar school gevraagd.", en: "Strea had asked someone the way to school.", tags: ["iemand"], visuals: ["👧","🧑","🗺️","🏫"] },
          { nl: "Krish had haar niets gevraagd over het spel.", en: "Krish hadn't asked her anything about the game.", tags: ["haar","niets"], visuals: ["👦","👧","🎲"] }
        ],
        natural: [
          { nl: "Hanu had het luidst gevraagd, want hij wilde als eerste naar de speeltuin.", en: "Hanu had asked the loudest, because he wanted to go to the playground first.", tags: ["want","comparative"], visuals: ["👦","📣","🛝"] },
          { nl: "Krish had de juf om een moeilijkere opdracht gevraagd, terwijl de anderen nog rekenden.", en: "Krish had asked the teacher for a harder task, while the others were still doing sums.", tags: ["terwijl","comparative"], visuals: ["👦","👩‍🏫","📝","🧮"] }
        ]
      }
    },
    future: {
      office: {
        simple: [
          { nl: "Ik zal het morgen aan hem vragen.", en: "I will ask him tomorrow.", tags: ["hem"], visuals: ["🙋","📅","👨"] },
          { nl: "Lotte zal iemand van IT om hulp vragen.", en: "Lotte will ask someone from IT for help.", tags: ["iemand"], visuals: ["👩","🧑‍💻","🆘"] }
        ],
        natural: [
          { nl: "Lars zal de klant om meer budget vragen, want het project wordt groter.", en: "Lars will ask the client for more budget, because the project is getting bigger.", tags: ["want","comparative"], visuals: ["👨","📞","💶","📈"] },
          { nl: "Thomas zal Lotte om advies vragen, omdat zij de meeste ervaring heeft.", en: "Thomas will ask Lotte for advice, because she has the most experience.", tags: ["omdat","comparative"], visuals: ["👨","👩","💡"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Strea zal haar oma iets vragen.", en: "Strea will ask her grandma something.", tags: ["iets"], visuals: ["👧","👵","❓"] },
          { nl: "Krish zal hem morgen om de bal vragen.", en: "Krish will ask him for the ball tomorrow.", tags: ["hem"], visuals: ["👦","📅","⚽"] }
        ],
        natural: [
          { nl: "Hanu zal het beleefder vragen dan vorige keer, dus de juf zal blij zijn.", en: "Hanu will ask more politely than last time, so the teacher will be happy.", tags: ["dus","comparative"], visuals: ["👦","🙏","👩‍🏫","😊"] },
          { nl: "Wij zullen de bakker om het grootste brood vragen, want we hebben veel honger.", en: "We will ask the baker for the biggest loaf, because we are very hungry.", tags: ["want","comparative"], visuals: ["👥","🥖","😋"] }
        ]
      }
    },
    conditional: {
      office: {
        simple: [
          { nl: "Ik zou het haar niet meteen vragen.", en: "I wouldn't ask her right away.", tags: ["haar"], visuals: ["🙋","👩","⏳"] },
          { nl: "Zou jij iemand om feedback vragen?", en: "Would you ask someone for feedback?", tags: ["iemand"], visuals: ["👤","🧑","💬"] }
        ],
        natural: [
          { nl: "Lotte zou meer tijd vragen, maar de klant wil het project zo snel mogelijk klaar.", en: "Lotte would ask for more time, but the client wants the project as soon as possible.", tags: ["maar","comparative"], visuals: ["👩","⏰","🧑‍💼","⚡"] },
          { nl: "Thomas zou het liever aan Lars vragen, omdat die de code beter kent.", en: "Thomas would rather ask Lars, because he knows the code better.", tags: ["omdat","comparative"], visuals: ["👨","👨","💻"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish zou haar iets over de les vragen.", en: "Krish would ask her something about the lesson.", tags: ["haar","iets"], visuals: ["👦","👧","📚"] },
          { nl: "Niemand zou de juf zoiets vragen.", en: "Nobody would ask the teacher such a thing.", tags: ["niemand"], visuals: ["👩‍🏫","❓"] }
        ],
        natural: [
          { nl: "Strea zou een groter ijsje vragen, maar mama vindt één bolletje genoeg.", en: "Strea would ask for a bigger ice cream, but mum thinks one scoop is enough.", tags: ["maar","comparative"], visuals: ["👧","🍦","👩"] },
          { nl: "Hanu zou het vaker vragen, hoewel hij nogal verlegen is.", en: "Hanu would ask more often, although he is rather shy.", tags: ["hoewel","comparative"], visuals: ["👦","🙋","😳"] }
        ]
      }
    },
    imperative: {
      office: {
        simple: [
          { nl: "Vraag haar straks even om feedback!", en: "Ask her for feedback later!", tags: ["haar"], visuals: ["❓","👩","💬"] },
          { nl: "Vraag iemand van IT om hulp!", en: "Ask someone from IT for help!", tags: ["iemand"], visuals: ["❓","🧑‍💻","🆘"] }
        ],
        natural: [
          { nl: "Vraag Lars om hulp, want hij kent het systeem het best van iedereen.", en: "Ask Lars for help, because he knows the system best of everyone.", tags: ["want","comparative"], visuals: ["❓","👨","💻","🏆"] },
          { nl: "Vraag de klant om meer details, omdat de briefing nog te vaag is.", en: "Ask the client for more details, because the briefing is still too vague.", tags: ["omdat","comparative"], visuals: ["❓","🧑‍💼","📋"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Vraag hem eens om zijn gom!", en: "Ask him for his eraser!", tags: ["hem"], visuals: ["❓","👦","✏️"] },
          { nl: "Vraag iemand de weg naar school!", en: "Ask someone the way to school!", tags: ["iemand"], visuals: ["❓","🧑","🏫"] }
        ],
        natural: [
          { nl: "Vraag het vriendelijker aan Hanu, want dan helpt hij je zeker.", en: "Ask Hanu more kindly, because then he will surely help you.", tags: ["want","comparative"], visuals: ["❓","😊","👦","🤝"] },
          { nl: "Vraag Strea om hulp, omdat zij de beste is in rekenen.", en: "Ask Strea for help, because she is the best at maths.", tags: ["omdat","comparative"], visuals: ["❓","👧","🏆","🧮"] }
        ]
      }
    }
  }
};

VERB_EXT["antwoorden"] = {
  sentences: {
    perfect: {
      office: {
        simple: [
          { nl: "Lars heeft niets geantwoord op de mail.", en: "Lars hasn't replied anything to the email.", tags: ["niets"], visuals: ["👨","📧"] },
          { nl: "Ik heb haar meteen per mail geantwoord.", en: "I replied to her right away by email.", tags: ["haar"], visuals: ["🙋","👩","📧"] }
        ],
        natural: [
          { nl: "Lotte heeft sneller geantwoord dan Lars, omdat zij de mail eerst had gelezen.", en: "Lotte answered faster than Lars, because she had read the email first.", tags: ["omdat","comparative"], visuals: ["👩","⚡","👨","📧"] },
          { nl: "Thomas heeft uitgebreider geantwoord dan nodig was, maar de klant was tevreden.", en: "Thomas answered in more detail than necessary, but the client was satisfied.", tags: ["maar","comparative"], visuals: ["👨","📝","🧑‍💼","😊"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish heeft niets geantwoord op de vraag.", en: "Krish hasn't answered anything to the question.", tags: ["niets"], visuals: ["👦","❓"] },
          { nl: "Strea heeft hem heel vriendelijk geantwoord.", en: "Strea answered him very kindly.", tags: ["hem"], visuals: ["👧","👦","😊"] }
        ],
        natural: [
          { nl: "Hanu heeft het snelst geantwoord, want hij kende de maaltafels uit zijn hoofd.", en: "Hanu answered the fastest, because he knew the times tables by heart.", tags: ["want","comparative"], visuals: ["👦","⚡","✖️"] },
          { nl: "Strea heeft beter geantwoord dan gisteren, omdat ze thuis goed had geoefend.", en: "Strea answered better than yesterday, because she had practised well at home.", tags: ["omdat","comparative"], visuals: ["👧","✅","🏠","📚"] }
        ]
      }
    },
    pluperfect: {
      office: {
        simple: [
          { nl: "Niemand had geantwoord op de vraag van Lotte.", en: "Nobody had answered Lotte's question.", tags: ["niemand"], visuals: ["❓","👩"] },
          { nl: "Lars had haar al voor de lunch geantwoord.", en: "Lars had already replied to her before lunch.", tags: ["haar"], visuals: ["👨","👩","🥪"] }
        ],
        natural: [
          { nl: "Thomas had sneller geantwoord dan verwacht, dus de klant kon meteen verder.", en: "Thomas had answered faster than expected, so the client could carry on right away.", tags: ["dus","comparative"], visuals: ["👨","⚡","🧑‍💼","➡️"] },
          { nl: "Lotte had duidelijker geantwoord dan Lars, hoewel ze minder tijd had gehad.", en: "Lotte had answered more clearly than Lars, although she had had less time.", tags: ["hoewel","comparative"], visuals: ["👩","💬","👨","⏰"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish had iets grappigs geantwoord in de klas.", en: "Krish had answered something funny in class.", tags: ["iets"], visuals: ["👦","😂","🏫"] },
          { nl: "Niemand had de juf meteen geantwoord.", en: "Nobody had answered the teacher right away.", tags: ["niemand"], visuals: ["👩‍🏫","🤐"] }
        ],
        natural: [
          { nl: "Strea had luider geantwoord dan Hanu, want ze wilde dat iedereen het hoorde.", en: "Strea had answered louder than Hanu, because she wanted everyone to hear it.", tags: ["want","comparative"], visuals: ["👧","📣","👦","👂"] },
          { nl: "Hanu had fout geantwoord, maar daarna deed hij nog beter zijn best.", en: "Hanu had answered wrongly, but afterwards he tried even harder.", tags: ["maar","comparative"], visuals: ["👦","🤷","💪"] }
        ]
      }
    },
    future: {
      office: {
        simple: [
          { nl: "Ik zal hem morgen zeker antwoorden.", en: "I will certainly answer him tomorrow.", tags: ["hem"], visuals: ["🙋","📅","👨"] },
          { nl: "Lotte zal niemand voor maandag antwoorden.", en: "Lotte won't answer anyone before Monday.", tags: ["niemand"], visuals: ["👩","📅"] }
        ],
        natural: [
          { nl: "Lars zal sneller antwoorden dan vorige week, want hij heeft nu meer tijd.", en: "Lars will answer faster than last week, because he has more time now.", tags: ["want","comparative"], visuals: ["👨","⚡","⏰"] },
          { nl: "Thomas zal uitgebreider antwoorden, omdat de klant meer details wil.", en: "Thomas will answer in more detail, because the client wants more details.", tags: ["omdat","comparative"], visuals: ["👨","📝","🧑‍💼"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish zal straks iets slims antwoorden.", en: "Krish will answer something clever in a moment.", tags: ["iets"], visuals: ["👦","🧠","💬"] },
          { nl: "Strea zal haar oma meteen antwoorden.", en: "Strea will answer her grandma right away.", tags: ["haar"], visuals: ["👧","👵","💌"] }
        ],
        natural: [
          { nl: "Hanu zal het luidst antwoorden, want hij is de stoerste van de klas.", en: "Hanu will answer the loudest, because he is the toughest in the class.", tags: ["want","comparative"], visuals: ["👦","📣","💪","🏫"] },
          { nl: "Wij zullen beter antwoorden dan gisteren, omdat we de les hebben herhaald.", en: "We will answer better than yesterday, because we have revised the lesson.", tags: ["omdat","comparative"], visuals: ["👥","✅","📚"] }
        ]
      }
    },
    conditional: {
      office: {
        simple: [
          { nl: "Ik zou hem gewoon eerlijk antwoorden.", en: "I would simply answer him honestly.", tags: ["hem"], visuals: ["🙋","👨","🤝"] },
          { nl: "Zou iemand vandaag nog op de mail antwoorden?", en: "Would anyone still answer the email today?", tags: ["iemand"], visuals: ["❓","🧑","📧"] }
        ],
        natural: [
          { nl: "Lotte zou liever morgen antwoorden, omdat ze eerst meer informatie wil verzamelen.", en: "Lotte would rather answer tomorrow, because she wants to gather more information first.", tags: ["omdat","comparative"], visuals: ["👩","📅","📊"] },
          { nl: "Lars zou sneller antwoorden, maar zijn inbox is voller dan ooit.", en: "Lars would answer faster, but his inbox is fuller than ever.", tags: ["maar","comparative"], visuals: ["👨","⚡","📥"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Strea zou niets antwoorden op die vraag.", en: "Strea wouldn't answer anything to that question.", tags: ["niets"], visuals: ["👧","❓"] },
          { nl: "Krish zou hem met een tekening antwoorden.", en: "Krish would answer him with a drawing.", tags: ["hem"], visuals: ["👦","👦","🎨"] }
        ],
        natural: [
          { nl: "Hanu zou sneller antwoorden, maar hij denkt liever eerst rustig na.", en: "Hanu would answer faster, but he prefers to think calmly first.", tags: ["maar","comparative"], visuals: ["👦","⚡","🤔"] },
          { nl: "Krish zou duidelijker antwoorden, hoewel hij de vraag moeilijk vindt.", en: "Krish would answer more clearly, although he finds the question difficult.", tags: ["hoewel","comparative"], visuals: ["👦","💬","❓"] }
        ]
      }
    },
    imperative: {
      office: {
        simple: [
          { nl: "Antwoord hem vandaag nog op zijn mail!", en: "Answer his email today!", tags: ["hem"], visuals: ["💬","👨","📧"] },
          { nl: "Antwoord niemand voordat Lotte het goedkeurt!", en: "Don't answer anyone before Lotte approves it!", tags: ["niemand"], visuals: ["💬","👩","✅"] }
        ],
        natural: [
          { nl: "Antwoord de klant zo snel mogelijk, want hij wacht al langer dan een week.", en: "Answer the client as quickly as possible, because he has been waiting for more than a week.", tags: ["want","comparative"], visuals: ["💬","🧑‍💼","⚡","📅"] },
          { nl: "Antwoord korter en duidelijker, omdat lange mails meestal niet gelezen worden.", en: "Answer more briefly and clearly, because long emails usually don't get read.", tags: ["omdat","comparative"], visuals: ["💬","✂️","📧"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Antwoord haar maar met een glimlach!", en: "Just answer her with a smile!", tags: ["haar"], visuals: ["💬","👧","😊"] },
          { nl: "Antwoord gewoon iets, ook als je twijfelt!", en: "Just answer something, even if you're unsure!", tags: ["iets"], visuals: ["💬","🤔"] }
        ],
        natural: [
          { nl: "Antwoord luider, Krish, want de kinderen achteraan horen je niet goed.", en: "Answer louder, Krish, because the children at the back can't hear you well.", tags: ["want","comparative"], visuals: ["💬","📣","👦","👂"] },
          { nl: "Antwoord rustiger, Strea, omdat de juf je anders niet kan volgen.", en: "Answer more calmly, Strea, because otherwise the teacher can't follow you.", tags: ["omdat","comparative"], visuals: ["💬","😌","👧","👩‍🏫"] }
        ]
      }
    }
  }
};

VERB_EXT["helpen"] = {
  sentences: {
    perfect: {
      office: {
        simple: [
          { nl: "Lars heeft haar met de code geholpen.", en: "Lars has helped her with the code.", tags: ["haar"], visuals: ["👨","👩","💻"] },
          { nl: "Niemand heeft Thomas vandaag met de printer geholpen.", en: "Nobody helped Thomas with the printer today.", tags: ["niemand"], visuals: ["👨","🖨️"] }
        ],
        natural: [
          { nl: "Lotte heeft ons het meest geholpen, want zij kent de klant het best.", en: "Lotte helped us the most, because she knows the client best.", tags: ["want","comparative","ons"], visuals: ["👩","👥","🤝","🧑‍💼"] },
          { nl: "Thomas heeft Lars geholpen, hoewel hij zelf drukker was dan ooit.", en: "Thomas helped Lars, although he himself was busier than ever.", tags: ["hoewel","comparative"], visuals: ["👨","👨","🤝","⏰"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Hanu heeft hem met zijn huiswerk geholpen.", en: "Hanu has helped him with his homework.", tags: ["hem"], visuals: ["👦","👦","📚"] },
          { nl: "Strea heeft iemand op de speelplaats geholpen.", en: "Strea has helped someone on the playground.", tags: ["iemand"], visuals: ["👧","🧑","🛝"] }
        ],
        natural: [
          { nl: "Hanu heeft de juf geholpen, omdat hij de sterkste van de klas is.", en: "Hanu helped the teacher, because he is the strongest in the class.", tags: ["omdat","comparative"], visuals: ["👦","👩‍🏫","💪","🏫"] },
          { nl: "Krish heeft oma beter geholpen dan vorige week, dus ze gaf hem een koekje.", en: "Krish helped grandma better than last week, so she gave him a biscuit.", tags: ["dus","comparative","hem"], visuals: ["👦","👵","🍪"] }
        ]
      }
    },
    pluperfect: {
      office: {
        simple: [
          { nl: "Lotte had hem gisteren al geholpen.", en: "Lotte had already helped him yesterday.", tags: ["hem"], visuals: ["👩","👨","📅"] },
          { nl: "Thomas had iemand van support geholpen.", en: "Thomas had helped someone from support.", tags: ["iemand"], visuals: ["👨","🧑","🎧"] }
        ],
        natural: [
          { nl: "Lars had Thomas sneller geholpen, maar hij zat de hele ochtend in vergadering.", en: "Lars would have helped Thomas sooner, but he was in a meeting all morning.", tags: ["maar","comparative"], visuals: ["👨","👨","⚡","🗓️"] },
          { nl: "Lotte had ons meer geholpen dan verwacht, dus het project was op tijd klaar.", en: "Lotte had helped us more than expected, so the project was finished on time.", tags: ["dus","comparative","ons"], visuals: ["👩","👥","🤝","✅"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish had haar met de zware tas geholpen.", en: "Krish had helped her with the heavy bag.", tags: ["haar"], visuals: ["👦","👧","🎒"] },
          { nl: "Niemand had Hanu met de tent geholpen.", en: "Nobody had helped Hanu with the tent.", tags: ["niemand"], visuals: ["👦","⛺"] }
        ],
        natural: [
          { nl: "Strea had Krish het langst geholpen, want hij vond de som het moeilijkst.", en: "Strea had helped Krish the longest, because he found the sum the hardest.", tags: ["want","comparative"], visuals: ["👧","👦","⏳","➕"] },
          { nl: "Hanu had de boer geholpen, hoewel de zakken zwaarder waren dan hij dacht.", en: "Hanu had helped the farmer, although the sacks were heavier than he thought.", tags: ["hoewel","comparative"], visuals: ["👦","👨‍🌾","💪"] }
        ]
      }
    },
    future: {
      office: {
        simple: [
          { nl: "Ik zal hem straks met de demo helpen.", en: "I will help him with the demo later.", tags: ["hem"], visuals: ["🙋","👨","🖥️"] },
          { nl: "Lars zal iemand nieuw met de setup helpen.", en: "Lars will help someone new with the setup.", tags: ["iemand"], visuals: ["👨","🧑","💻"] }
        ],
        natural: [
          { nl: "Lotte zal Thomas helpen, omdat zijn taak moeilijker is dan die van Lars.", en: "Lotte will help Thomas, because his task is harder than Lars's.", tags: ["omdat","comparative"], visuals: ["👩","👨","📋"] },
          { nl: "Wij zullen de klant beter helpen, want we hebben nu een groter team.", en: "We will help the client better, because we now have a bigger team.", tags: ["want","comparative"], visuals: ["👥","🧑‍💼","🤝","📈"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Hanu zal haar met de zware tas helpen.", en: "Hanu will help her with the heavy bag.", tags: ["haar"], visuals: ["👦","👧","🎒"] },
          { nl: "Strea zal niemand met de toets helpen.", en: "Strea won't help anyone with the test.", tags: ["niemand"], visuals: ["👧","📝"] }
        ],
        natural: [
          { nl: "Krish zal mama helpen, terwijl papa de grootste taart van het dorp bakt.", en: "Krish will help mum, while dad bakes the biggest cake in the village.", tags: ["terwijl","comparative"], visuals: ["👦","👩","👨","🎂"] },
          { nl: "Hanu zal sneller helpen dan iedereen, want hij is altijd klaar voor actie.", en: "Hanu will help faster than everyone, because he is always ready for action.", tags: ["want","comparative"], visuals: ["👦","⚡","💪"] }
        ]
      }
    },
    conditional: {
      office: {
        simple: [
          { nl: "Lars zou haar graag met de planning helpen.", en: "Lars would gladly help her with the planning.", tags: ["haar"], visuals: ["👨","👩","📅"] },
          { nl: "Zou iemand mij met dit rapport helpen?", en: "Would someone help me with this report?", tags: ["iemand","mij"], visuals: ["❓","🧑","📄"] }
        ],
        natural: [
          { nl: "Thomas zou meer helpen, maar hij heeft deze week de drukste planning.", en: "Thomas would help more, but he has the busiest schedule this week.", tags: ["maar","comparative"], visuals: ["👨","🤝","📅"] },
          { nl: "Lotte zou ons helpen, hoewel zij minder tijd heeft dan Lars.", en: "Lotte would help us, although she has less time than Lars.", tags: ["hoewel","comparative","ons"], visuals: ["👩","👥","⏰","👨"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Hanu zou hem altijd met plezier helpen.", en: "Hanu would always gladly help him.", tags: ["hem"], visuals: ["👦","👦","😊"] },
          { nl: "Strea zou iemand met de puzzel helpen.", en: "Strea would help someone with the puzzle.", tags: ["iemand"], visuals: ["👧","🧑","🧩"] }
        ],
        natural: [
          { nl: "Krish zou de juf vaker helpen, maar hij moet eerst zijn eigen werk afmaken.", en: "Krish would help the teacher more often, but he has to finish his own work first.", tags: ["maar","comparative"], visuals: ["👦","👩‍🏫","📝"] },
          { nl: "Strea zou opa graag helpen, omdat zijn tuin de grootste van het dorp is.", en: "Strea would gladly help grandpa, because his garden is the biggest in the village.", tags: ["omdat","comparative"], visuals: ["👧","👴","🌻","🏘️"] }
        ]
      }
    },
    imperative: {
      office: {
        simple: [
          { nl: "Help hem even met de nieuwe laptop!", en: "Help him with the new laptop for a moment!", tags: ["hem"], visuals: ["🤝","👨","💻"] },
          { nl: "Help iemand die vastzit met de code!", en: "Help someone who is stuck with the code!", tags: ["iemand"], visuals: ["🤝","🧑","💻"] }
        ],
        natural: [
          { nl: "Help Thomas met de presentatie, want hij is nerveuzer dan vorige keer.", en: "Help Thomas with the presentation, because he is more nervous than last time.", tags: ["want","comparative"], visuals: ["🤝","👨","📊","😰"] },
          { nl: "Help de klant zo snel mogelijk, omdat hij het belangrijkste project heeft.", en: "Help the client as quickly as possible, because he has the most important project.", tags: ["omdat","comparative"], visuals: ["🤝","🧑‍💼","⚡","⭐"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Help haar even met de zware tas!", en: "Help her with the heavy bag for a moment!", tags: ["haar"], visuals: ["🤝","👧","🎒"] },
          { nl: "Help iemand die op de speelplaats gevallen is!", en: "Help someone who has fallen on the playground!", tags: ["iemand"], visuals: ["🤝","🧑","🛝"] }
        ],
        natural: [
          { nl: "Help Krish met opruimen, want zijn kamer is rommeliger dan ooit.", en: "Help Krish tidy up, because his room is messier than ever.", tags: ["want","comparative"], visuals: ["🤝","👦","🧸"] },
          { nl: "Help de jongste kinderen eerst, omdat zij de weg nog niet kennen.", en: "Help the youngest children first, because they don't know the way yet.", tags: ["omdat","comparative"], visuals: ["🤝","👶","🗺️"] }
        ]
      }
    }
  }
};

VERB_EXT["vergaderen"] = {
  sentences: {
    perfect: {
      office: {
        simple: [
          { nl: "We hebben met hem over de demo vergaderd.", en: "We had a meeting with him about the demo.", tags: ["hem"], visuals: ["👥","👨","🖥️"] },
          { nl: "Lotte heeft vandaag met niemand vergaderd.", en: "Lotte hasn't had a meeting with anyone today.", tags: ["niemand"], visuals: ["👩","📅"] }
        ],
        natural: [
          { nl: "We hebben langer vergaderd dan gepland, omdat de klant veel vragen had.", en: "We met for longer than planned, because the client had a lot of questions.", tags: ["omdat","comparative"], visuals: ["👥","⏰","🧑‍💼","❓"] },
          { nl: "Lars heeft vaker vergaderd dan geprogrammeerd, maar zijn project loopt toch goed.", en: "Lars has been in meetings more often than coding, but his project is still going well.", tags: ["maar","comparative","toch"], visuals: ["👨","🗓️","💻","👍"] }
        ]
      },
      kids: {
        simple: [
          { nl: "De klas heeft met haar over de uitstap vergaderd.", en: "The class had a meeting with her about the school trip.", tags: ["haar"], visuals: ["🏫","👩‍🏫","🚌"] },
          { nl: "Krish heeft met iemand over het feest vergaderd.", en: "Krish had a meeting with someone about the party.", tags: ["iemand"], visuals: ["👦","🧑","🎉"] }
        ],
        natural: [
          { nl: "De klassenraad heeft langer vergaderd dan ooit, want niemand was het eens.", en: "The class council met longer than ever, because nobody agreed.", tags: ["want","comparative","niemand"], visuals: ["🏫","⏰","🤷"] },
          { nl: "Strea en Hanu hebben vergaderd, terwijl Krish de grootste tekening maakte.", en: "Strea and Hanu had a meeting, while Krish made the biggest drawing.", tags: ["terwijl","comparative"], visuals: ["👧","👦","👦","🎨"] }
        ]
      }
    },
    pluperfect: {
      office: {
        simple: [
          { nl: "Lotte had al met hem vergaderd.", en: "Lotte had already had a meeting with him.", tags: ["hem"], visuals: ["👩","👨","🗓️"] },
          { nl: "Niemand had over het nieuwe budget vergaderd.", en: "Nobody had held a meeting about the new budget.", tags: ["niemand"], visuals: ["🗓️","💶"] }
        ],
        natural: [
          { nl: "Thomas had nog nooit zo lang vergaderd, maar het was de nuttigste sessie ooit.", en: "Thomas had never been in such a long meeting, but it was the most useful session ever.", tags: ["maar","comparative"], visuals: ["👨","⏰","🏆"] },
          { nl: "We hadden in Brussel vergaderd, omdat het kantoor daar groter is dan in Gent.", en: "We had met in Brussels, because the office there is bigger than in Ghent.", tags: ["omdat","comparative"], visuals: ["👥","🏙️","🏢"] }
        ]
      },
      kids: {
        simple: [
          { nl: "De klas had over iets belangrijks vergaderd.", en: "The class had met about something important.", tags: ["iets"], visuals: ["🏫","❗"] },
          { nl: "Strea had met hem over het toneel vergaderd.", en: "Strea had met with him about the play.", tags: ["hem"], visuals: ["👧","👦","🎭"] }
        ],
        natural: [
          { nl: "De kinderen hadden urenlang vergaderd, dus ze waren hongeriger dan ooit.", en: "The children had been meeting for hours, so they were hungrier than ever.", tags: ["dus","comparative"], visuals: ["👧","👦","⏰","😋"] },
          { nl: "Hanu had kort vergaderd, hoewel hij de belangrijkste rol in het toneelstuk had.", en: "Hanu had met only briefly, although he had the most important role in the play.", tags: ["hoewel","comparative"], visuals: ["👦","⏱️","🎭"] }
        ]
      }
    },
    future: {
      office: {
        simple: [
          { nl: "We zullen morgen met haar vergaderen.", en: "We will have a meeting with her tomorrow.", tags: ["haar"], visuals: ["👥","📅","👩"] },
          { nl: "Lars zal met iemand uit Antwerpen vergaderen.", en: "Lars will have a meeting with someone from Antwerp.", tags: ["iemand"], visuals: ["👨","🧑","🏙️"] }
        ],
        natural: [
          { nl: "Lotte zal korter vergaderen dan vorige week, want het team heeft een deadline.", en: "Lotte will keep the meeting shorter than last week, because the team has a deadline.", tags: ["want","comparative"], visuals: ["👩","⏱️","📅"] },
          { nl: "We zullen online vergaderen, omdat de trein naar Brussel trager is dan ooit.", en: "We will meet online, because the train to Brussels is slower than ever.", tags: ["omdat","comparative"], visuals: ["👥","💻","🚆","🐢"] }
        ]
      },
      kids: {
        simple: [
          { nl: "De klas zal morgen over iets leuks vergaderen.", en: "The class will meet tomorrow about something fun.", tags: ["iets"], visuals: ["🏫","📅","🎉"] },
          { nl: "Krish zal met niemand vergaderen zonder Strea.", en: "Krish won't have a meeting with anyone without Strea.", tags: ["niemand"], visuals: ["👦","👧"] }
        ],
        natural: [
          { nl: "De kinderen zullen vergaderen, terwijl de juf het grootste lokaal klaarmaakt.", en: "The children will have a meeting, while the teacher prepares the biggest classroom.", tags: ["terwijl","comparative"], visuals: ["👧","👦","👩‍🏫","🏫"] },
          { nl: "Wij zullen vaker vergaderen, want het schoolfeest wordt groter dan vorig jaar.", en: "We will meet more often, because the school party will be bigger than last year.", tags: ["want","comparative"], visuals: ["👥","🗓️","🎉","📈"] }
        ]
      }
    },
    conditional: {
      office: {
        simple: [
          { nl: "Ik zou liever niet met hem vergaderen.", en: "I would rather not have a meeting with him.", tags: ["hem"], visuals: ["🙋","👨"] },
          { nl: "Zou iemand vandaag nog met Lotte vergaderen?", en: "Would anyone still have a meeting with Lotte today?", tags: ["iemand"], visuals: ["❓","🧑","👩"] }
        ],
        natural: [
          { nl: "Lars zou minder vergaderen, maar Lotte vindt overleg belangrijker dan code.", en: "Lars would have fewer meetings, but Lotte finds consultation more important than code.", tags: ["maar","comparative"], visuals: ["👨","🗓️","👩","💻"] },
          { nl: "Wij zouden in Gent vergaderen, omdat de meeste collega's daar wonen.", en: "We would meet in Ghent, because most colleagues live there.", tags: ["omdat","comparative"], visuals: ["👥","🏙️","🏠"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Strea zou met haar over het feest vergaderen.", en: "Strea would have a meeting with her about the party.", tags: ["haar"], visuals: ["👧","👩","🎉"] },
          { nl: "Niemand zou tijdens de speeltijd vergaderen.", en: "Nobody would have a meeting during break time.", tags: ["niemand"], visuals: ["⚽","🗓️"] }
        ],
        natural: [
          { nl: "Hanu zou liever voetballen dan vergaderen, maar de juf wil zijn mening horen.", en: "Hanu would rather play football than have a meeting, but the teacher wants to hear his opinion.", tags: ["maar","comparative"], visuals: ["👦","⚽","👩‍🏫","👂"] },
          { nl: "De klas zou buiten vergaderen, omdat het vandaag warmer is dan gisteren.", en: "The class would meet outside, because it is warmer today than yesterday.", tags: ["omdat","comparative"], visuals: ["🏫","🌳","☀️"] }
        ]
      }
    },
    imperative: {
      office: {
        simple: [
          { nl: "Vergader vandaag gewoon online met hem!", en: "Just meet with him online today!", tags: ["hem"], visuals: ["🗓️","💻","👨"] },
          { nl: "Vergader niet zonder iemand van sales!", en: "Don't hold a meeting without someone from sales!", tags: ["iemand"], visuals: ["🗓️","🧑","💼"] }
        ],
        natural: [
          { nl: "Vergader korter, Lars, want lange meetings zijn het minst productief.", en: "Keep meetings shorter, Lars, because long meetings are the least productive.", tags: ["want","comparative"], visuals: ["🗓️","⏱️","👨","📉"] },
          { nl: "Vergader liever in Antwerpen, omdat de klant het dichtst bij Antwerpen woont.", en: "Better meet in Antwerp, because the client lives closest to Antwerp.", tags: ["omdat","comparative"], visuals: ["🗓️","🏙️","🧑‍💼"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Vergader even met haar over het spel!", en: "Have a quick meeting with her about the game!", tags: ["haar"], visuals: ["🗓️","👧","🎲"] },
          { nl: "Vergader nooit zonder iemand die notities neemt!", en: "Never hold a meeting without someone taking notes!", tags: ["iemand"], visuals: ["🗓️","🧑","📝"] }
        ],
        natural: [
          { nl: "Vergader in de tuin, want daar is het vandaag koeler dan binnen.", en: "Meet in the garden, because it is cooler there today than inside.", tags: ["want","comparative"], visuals: ["🗓️","🌳","😎"] },
          { nl: "Vergader rustig, Krish, omdat de jongste kinderen ook iets willen zeggen.", en: "Keep the meeting calm, Krish, because the youngest children want to say something too.", tags: ["omdat","comparative","iets"], visuals: ["🗓️","👦","👶","💬"] }
        ]
      }
    }
  }
};

VERB_EXT["sturen"] = {
  sentences: {
    perfect: {
      office: {
        simple: [
          { nl: "Lotte heeft hem het contract gestuurd.", en: "Lotte has sent him the contract.", tags: ["hem"], visuals: ["👩","👨","📄"] },
          { nl: "Thomas heeft niets naar de klant gestuurd.", en: "Thomas hasn't sent anything to the client.", tags: ["niets"], visuals: ["👨","🧑‍💼"] }
        ],
        natural: [
          { nl: "Lars heeft de offerte vroeger gestuurd dan gepland, want de klant had haast.", en: "Lars sent the quote earlier than planned, because the client was in a hurry.", tags: ["want","comparative"], visuals: ["👨","📤","⏰","🏃"] },
          { nl: "We hebben de nieuwste versie gestuurd, hoewel er nog kleine bugs in zitten.", en: "We have sent the newest version, although there are still small bugs in it.", tags: ["hoewel","comparative"], visuals: ["👥","📤","🐛"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Strea heeft haar gisteren een kaartje gestuurd.", en: "Strea sent her a card yesterday.", tags: ["haar"], visuals: ["👧","👧","💌"] },
          { nl: "Krish heeft iemand een tekening gestuurd.", en: "Krish has sent someone a drawing.", tags: ["iemand"], visuals: ["👦","🧑","🎨"] }
        ],
        natural: [
          { nl: "Hanu heeft de mooiste brief gestuurd, omdat hij er de hele week aan werkte.", en: "Hanu sent the most beautiful letter, because he worked on it all week.", tags: ["omdat","comparative"], visuals: ["👦","✉️","📅"] },
          { nl: "Opa heeft een groter pakje gestuurd dan vorig jaar, dus Krish was superblij.", en: "Grandpa sent a bigger parcel than last year, so Krish was super happy.", tags: ["dus","comparative"], visuals: ["👴","📦","👦","😄"] }
        ]
      }
    },
    pluperfect: {
      office: {
        simple: [
          { nl: "Lars had haar de planning al gestuurd.", en: "Lars had already sent her the schedule.", tags: ["haar"], visuals: ["👨","👩","📅"] },
          { nl: "Niemand had de factuur naar Antwerpen gestuurd.", en: "Nobody had sent the invoice to Antwerp.", tags: ["niemand"], visuals: ["🧾","🏙️"] }
        ],
        natural: [
          { nl: "Thomas had de mail sneller gestuurd, maar zijn laptop crashte op het slechtste moment.", en: "Thomas would have sent the email sooner, but his laptop crashed at the worst moment.", tags: ["maar","comparative"], visuals: ["👨","📧","💻","💥"] },
          { nl: "Lotte had het rapport naar Brussel gestuurd, omdat het hoofdkantoor daar het grootst is.", en: "Lotte had sent the report to Brussels, because the head office there is the biggest.", tags: ["omdat","comparative"], visuals: ["👩","📄","🏙️","🏢"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish had hem een geheime boodschap gestuurd.", en: "Krish had sent him a secret message.", tags: ["hem"], visuals: ["👦","👦","🤫"] },
          { nl: "De juf had iets naar de ouders gestuurd.", en: "The teacher had sent something to the parents.", tags: ["iets"], visuals: ["👩‍🏫","📨","👪"] }
        ],
        natural: [
          { nl: "Strea had de kaart vroeger gestuurd dan Hanu, want ze wilde als eerste zijn.", en: "Strea had sent the card earlier than Hanu, because she wanted to be first.", tags: ["want","comparative"], visuals: ["👧","💌","👦","🥇"] },
          { nl: "Hanu had een pakje gestuurd, terwijl Krish nog de grootste doos zocht.", en: "Hanu had sent a parcel, while Krish was still looking for the biggest box.", tags: ["terwijl","comparative"], visuals: ["👦","📦","👦","🔍"] }
        ]
      }
    },
    future: {
      office: {
        simple: [
          { nl: "Ik zal hem straks de link sturen.", en: "I will send him the link later.", tags: ["hem"], visuals: ["🙋","👨","🔗"] },
          { nl: "Lotte zal iemand naar de klant sturen.", en: "Lotte will send someone to the client.", tags: ["iemand"], visuals: ["👩","🧑","🧑‍💼"] }
        ],
        natural: [
          { nl: "Thomas zal de update later sturen, omdat de tests langer duren dan verwacht.", en: "Thomas will send the update later, because the tests are taking longer than expected.", tags: ["omdat","comparative"], visuals: ["👨","📤","🧪","⏳"] },
          { nl: "Lars zal de beste kandidaat naar Lotte sturen, want zij beslist vandaag.", en: "Lars will send the best candidate to Lotte, because she decides today.", tags: ["want","comparative"], visuals: ["👨","🧑","👩","📅"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Strea zal haar morgen een foto sturen.", en: "Strea will send her a photo tomorrow.", tags: ["haar"], visuals: ["👧","📅","📸"] },
          { nl: "Hanu zal iemand een verjaardagskaart sturen.", en: "Hanu will send someone a birthday card.", tags: ["iemand"], visuals: ["👦","🧑","🎂"] }
        ],
        natural: [
          { nl: "De juf zal een langere brief sturen, want het schoolfeest brengt veel nieuws.", en: "The teacher will send a longer letter, because the school party brings a lot of news.", tags: ["want","comparative"], visuals: ["👩‍🏫","✉️","🎉"] },
          { nl: "Krish zal zijn tekening sturen, hoewel Strea de mooiste kleuren heeft gebruikt.", en: "Krish will send his drawing, although Strea used the prettiest colours.", tags: ["hoewel","comparative"], visuals: ["👦","🎨","👧","🌈"] }
        ]
      }
    },
    conditional: {
      office: {
        simple: [
          { nl: "Ik zou hem eerst een berichtje sturen.", en: "I would send him a message first.", tags: ["hem"], visuals: ["🙋","👨","💬"] },
          { nl: "Zou jij iets naar Lotte sturen?", en: "Would you send something to Lotte?", tags: ["iets"], visuals: ["👤","📤","👩"] }
        ],
        natural: [
          { nl: "Lars zou de code liever morgen sturen, omdat hij hem eerst beter wil testen.", en: "Lars would rather send the code tomorrow, because he wants to test it better first.", tags: ["omdat","comparative","hem"], visuals: ["👨","💻","📅","🧪"] },
          { nl: "Lotte zou een kortere mail sturen, maar de klant wil alle details.", en: "Lotte would send a shorter email, but the client wants all the details.", tags: ["maar","comparative"], visuals: ["👩","📧","🧑‍💼"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish zou haar een grappige kaart sturen.", en: "Krish would send her a funny card.", tags: ["haar"], visuals: ["👦","👧","😂"] },
          { nl: "Niemand zou zo'n lelijke tekening sturen.", en: "Nobody would send such an ugly drawing.", tags: ["niemand"], visuals: ["🎨","🙈"] }
        ],
        natural: [
          { nl: "Hanu zou een groter pakje sturen, maar de postbode kan niet zoveel dragen.", en: "Hanu would send a bigger parcel, but the postman can't carry that much.", tags: ["maar","comparative"], visuals: ["👦","📦","📮"] },
          { nl: "Strea zou oma een brief sturen, omdat oma liever post krijgt dan berichtjes.", en: "Strea would send grandma a letter, because grandma prefers getting post to text messages.", tags: ["omdat","comparative"], visuals: ["👧","👵","✉️","📱"] }
        ]
      }
    },
    imperative: {
      office: {
        simple: [
          { nl: "Stuur hem vandaag de nieuwe versie!", en: "Send him the new version today!", tags: ["hem"], visuals: ["📤","👨","🆕"] },
          { nl: "Stuur niemand het wachtwoord via mail!", en: "Don't send anyone the password by email!", tags: ["niemand"], visuals: ["📤","🔑","📧"] }
        ],
        natural: [
          { nl: "Stuur de offerte vandaag nog, want morgen is de prijs hoger.", en: "Send the quote today, because tomorrow the price will be higher.", tags: ["want","comparative"], visuals: ["📤","📄","📅","💶"] },
          { nl: "Stuur Lotte een berichtje, omdat zij het snelst antwoordt van iedereen.", en: "Send Lotte a message, because she answers the fastest of everyone.", tags: ["omdat","comparative"], visuals: ["📤","👩","💬","⚡"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Stuur haar een mooie kaart voor haar verjaardag!", en: "Send her a nice card for her birthday!", tags: ["haar"], visuals: ["📤","👧","💌","🎂"] },
          { nl: "Stuur snel iemand naar de juf!", en: "Quickly send someone to the teacher!", tags: ["iemand"], visuals: ["📤","🧑","👩‍🏫"] }
        ],
        natural: [
          { nl: "Stuur Hanu naar de bakker, want hij loopt sneller dan wij allemaal.", en: "Send Hanu to the baker, because he runs faster than all of us.", tags: ["want","comparative"], visuals: ["📤","👦","🥖","🏃"] },
          { nl: "Stuur de tekening naar opa, omdat hij de mooiste tekeningen bewaart.", en: "Send the drawing to grandpa, because he keeps the most beautiful drawings.", tags: ["omdat","comparative"], visuals: ["📤","🎨","👴"] }
        ]
      }
    }
  }
};

VERB_EXT["begrijpen"] = {
  sentences: {
    perfect: {
      office: {
        simple: [
          { nl: "Ik heb hem niet goed begrepen.", en: "I didn't understand him properly.", tags: ["hem"], visuals: ["🙋","👨","🤔"] },
          { nl: "Lotte heeft niets van die mail begrepen.", en: "Lotte didn't understand anything of that email.", tags: ["niets"], visuals: ["👩","📧","😵"] }
        ],
        natural: [
          { nl: "Lars heeft het probleem beter begrepen dan wij, omdat hij de code zelf schreef.", en: "Lars understood the problem better than we did, because he wrote the code himself.", tags: ["omdat","comparative"], visuals: ["👨","🐛","👥","💻"] },
          { nl: "Thomas heeft de taak begrepen, maar hij vindt de deadline strenger dan verwacht.", en: "Thomas has understood the task, but he finds the deadline stricter than expected.", tags: ["maar","comparative"], visuals: ["👨","📋","📅"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish heeft haar meteen goed begrepen.", en: "Krish understood her well right away.", tags: ["haar"], visuals: ["👦","👩‍🏫","💡"] },
          { nl: "Niemand heeft het raadsel van Hanu begrepen.", en: "Nobody has understood Hanu's riddle.", tags: ["niemand"], visuals: ["🧩","👦"] }
        ],
        natural: [
          { nl: "Strea heeft de som sneller begrepen dan Krish, want ze had goed opgelet.", en: "Strea understood the sum faster than Krish, because she had paid close attention.", tags: ["want","comparative"], visuals: ["👧","➕","⚡","👦"] },
          { nl: "Hanu heeft het verhaal begrepen, hoewel het moeilijkste woord nieuw voor hem was.", en: "Hanu understood the story, although the hardest word was new to him.", tags: ["hoewel","comparative","hem"], visuals: ["👦","📖","🆕"] }
        ]
      }
    },
    pluperfect: {
      office: {
        simple: [
          { nl: "Lotte had hem in de vergadering verkeerd begrepen.", en: "Lotte had misunderstood him in the meeting.", tags: ["hem"], visuals: ["👩","👨","🗓️"] },
          { nl: "Niemand had de nieuwe regels echt begrepen.", en: "Nobody had really understood the new rules.", tags: ["niemand"], visuals: ["📜","🤷"] }
        ],
        natural: [
          { nl: "Thomas had de opdracht slechter begrepen dan gedacht, dus hij moest alles herdoen.", en: "Thomas had understood the assignment worse than he thought, so he had to redo everything.", tags: ["dus","comparative"], visuals: ["👨","📋","🔁"] },
          { nl: "Lars had de klant eerst niet begrepen, omdat die sneller sprak dan iedereen.", en: "Lars hadn't understood the client at first, because he spoke faster than everyone.", tags: ["omdat","comparative"], visuals: ["👨","🧑‍💼","🗣️","⚡"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish had iets heel anders begrepen.", en: "Krish had understood something completely different.", tags: ["iets"], visuals: ["👦","🤔"] },
          { nl: "Strea had hem eerst niet begrepen.", en: "Strea hadn't understood him at first.", tags: ["hem"], visuals: ["👧","👦","❓"] }
        ],
        natural: [
          { nl: "Hanu had de regels het best begrepen, want hij had ze zelf bedacht.", en: "Hanu had understood the rules best, because he had made them up himself.", tags: ["want","comparative"], visuals: ["👦","📜","💡"] },
          { nl: "De kinderen hadden het spel begrepen, maar de jongste wist nog niet wat te doen.", en: "The children had understood the game, but the youngest still didn't know what to do.", tags: ["maar","comparative"], visuals: ["👧","👦","🎲","👶"] }
        ]
      }
    },
    future: {
      office: {
        simple: [
          { nl: "Lotte zal hem na de demo zeker begrijpen.", en: "Lotte will surely understand him after the demo.", tags: ["hem"], visuals: ["👩","👨","🖥️","💡"] },
          { nl: "Niemand zal deze oude code nog begrijpen.", en: "Nobody will understand this old code anymore.", tags: ["niemand"], visuals: ["💻","🧓","🤯"] }
        ],
        natural: [
          { nl: "De klant zal het plan beter begrijpen, want Thomas maakt een duidelijkere tekening.", en: "The client will understand the plan better, because Thomas is making a clearer drawing.", tags: ["want","comparative"], visuals: ["🧑‍💼","📋","👨","✏️"] },
          { nl: "Je zult het systeem sneller begrijpen, omdat Lars de beste uitleg geeft.", en: "You will understand the system faster, because Lars gives the best explanation.", tags: ["omdat","comparative"], visuals: ["👤","💻","👨","🏆"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish zal haar morgen beter begrijpen.", en: "Krish will understand her better tomorrow.", tags: ["haar","comparative"], visuals: ["👦","👧","📅"] },
          { nl: "Je zult er helemaal niets van begrijpen.", en: "You won't understand anything of it at all.", tags: ["niets"], visuals: ["👤","😵"] }
        ],
        natural: [
          { nl: "Strea zal de les beter begrijpen, omdat de juf een grappiger voorbeeld gebruikt.", en: "Strea will understand the lesson better, because the teacher uses a funnier example.", tags: ["omdat","comparative"], visuals: ["👧","📚","👩‍🏫","😂"] },
          { nl: "Hanu zal het spel snel begrijpen, want hij is de slimste van het dorp.", en: "Hanu will understand the game quickly, because he is the smartest in the village.", tags: ["want","comparative"], visuals: ["👦","🎲","🧠","🏘️"] }
        ]
      }
    },
    conditional: {
      office: {
        simple: [
          { nl: "Ik zou hem beter begrijpen met een schema.", en: "I would understand him better with a diagram.", tags: ["hem","comparative"], visuals: ["🙋","👨","📊"] },
          { nl: "Zou iemand hier deze rare foutmelding begrijpen?", en: "Would anyone here understand this strange error message?", tags: ["iemand"], visuals: ["❓","🧑","⚠️"] }
        ],
        natural: [
          { nl: "Thomas zou de code beter begrijpen, maar er staat bijna geen commentaar in.", en: "Thomas would understand the code better, but there are hardly any comments in it.", tags: ["maar","comparative"], visuals: ["👨","💻","📝"] },
          { nl: "Lotte zou het voorstel begrijpen, hoewel het ingewikkelder is dan het vorige.", en: "Lotte would understand the proposal, although it is more complicated than the previous one.", tags: ["hoewel","comparative"], visuals: ["👩","📋","🧩"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Strea zou hem nooit verkeerd begrijpen.", en: "Strea would never misunderstand him.", tags: ["hem"], visuals: ["👧","👦","💡"] },
          { nl: "Niemand zou die moeilijke taal begrijpen.", en: "Nobody would understand that difficult language.", tags: ["niemand"], visuals: ["🗣️","🤯"] }
        ],
        natural: [
          { nl: "Krish zou de som beter begrijpen, want Hanu legt alles het duidelijkst uit.", en: "Krish would understand the sum better, because Hanu explains everything most clearly.", tags: ["want","comparative"], visuals: ["👦","➕","👦","💬"] },
          { nl: "Hanu zou het verhaal begrijpen, maar het boek is dikker dan zijn arm.", en: "Hanu would understand the story, but the book is thicker than his arm.", tags: ["maar","comparative"], visuals: ["👦","📖","💪"] }
        ]
      }
    },
    imperative: {
      office: {
        simple: [
          { nl: "Begrijp me niet verkeerd, het is goed werk!", en: "Don't get me wrong, it's good work!", tags: [], visuals: ["🙏","👍"] },
          { nl: "Begrijp hem niet verkeerd, hij bedoelt het goed.", en: "Don't misunderstand him, he means well.", tags: ["hem"], visuals: ["🙏","👨","😊"] }
        ],
        natural: [
          { nl: "Begrijp me niet verkeerd, Lars, want je code is beter dan ooit.", en: "Don't get me wrong, Lars, because your code is better than ever.", tags: ["want","comparative"], visuals: ["🙏","👨","💻","📈"] },
          { nl: "Begrijp Lotte niet verkeerd, Thomas: ze is strenger, maar ze bedoelt het goed.", en: "Don't misunderstand Lotte, Thomas: she is stricter, but she means well.", tags: ["maar","comparative"], visuals: ["🙏","👩","👨","😊"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Begrijp me alsjeblieft niet verkeerd, Krish!", en: "Please don't get me wrong, Krish!", tags: [], visuals: ["🙏","👦"] },
          { nl: "Begrijp haar niet verkeerd, ze is lief!", en: "Don't misunderstand her, she is kind!", tags: ["haar"], visuals: ["🙏","👧","💖"] }
        ],
        natural: [
          { nl: "Begrijp Hanu niet verkeerd, want hij wil gewoon je beste vriend zijn.", en: "Don't misunderstand Hanu, because he just wants to be your best friend.", tags: ["want","comparative"], visuals: ["🙏","👦","🤝"] },
          { nl: "Begrijp Strea niet verkeerd: ze is stiller dan vroeger, maar ze is gelukkig.", en: "Don't misunderstand Strea: she is quieter than before, but she is happy.", tags: ["maar","comparative"], visuals: ["🙏","👧","🤫","😊"] }
        ]
      }
    }
  }
};

VERB_EXT["bellen"] = {
  sentences: {
    perfect: {
      office: {
        simple: [
          { nl: "Lotte heeft hem vanochtend al gebeld.", en: "Lotte already called him this morning.", tags: ["hem"], visuals: ["👩","📞","👨"] },
          { nl: "Niemand heeft de klant vandaag gebeld.", en: "Nobody has called the client today.", tags: ["niemand"], visuals: ["📞","🧑‍💼","📅"] }
        ],
        natural: [
          { nl: "Lars heeft vaker gebeld dan gemaild, omdat de klant liever praat dan leest.", en: "Lars called more often than he emailed, because the client prefers talking to reading.", tags: ["omdat","comparative"], visuals: ["👨","📞","📧","🧑‍💼"] },
          { nl: "Thomas heeft de leverancier gebeld, maar de wachttijd was langer dan een kwartier.", en: "Thomas called the supplier, but the waiting time was longer than a quarter of an hour.", tags: ["maar","comparative"], visuals: ["👨","📞","⏳"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish heeft haar op haar verjaardag gebeld.", en: "Krish called her on her birthday.", tags: ["haar"], visuals: ["👦","📞","👧","🎂"] },
          { nl: "Strea heeft iemand per ongeluk gebeld.", en: "Strea called someone by accident.", tags: ["iemand"], visuals: ["👧","📞","😳"] }
        ],
        natural: [
          { nl: "Hanu heeft oma gebeld, want zij vertelt de grappigste verhalen van de familie.", en: "Hanu called grandma, because she tells the funniest stories in the family.", tags: ["want","comparative"], visuals: ["👦","📞","👵","😂"] },
          { nl: "Strea heeft langer gebeld dan Krish, omdat ze haar beste vriendin miste.", en: "Strea was on the phone longer than Krish, because she missed her best friend.", tags: ["omdat","comparative"], visuals: ["👧","📞","⏳","👭"] }
        ]
      }
    },
    pluperfect: {
      office: {
        simple: [
          { nl: "Thomas had haar al twee keer gebeld.", en: "Thomas had already called her twice.", tags: ["haar"], visuals: ["👨","📞","2️⃣"] },
          { nl: "Lars had iemand van de helpdesk gebeld.", en: "Lars had called someone from the helpdesk.", tags: ["iemand"], visuals: ["👨","📞","🎧"] }
        ],
        natural: [
          { nl: "Lotte had de klant eerder gebeld dan Lars, dus zij wist het nieuws al.", en: "Lotte had called the client earlier than Lars, so she already knew the news.", tags: ["dus","comparative"], visuals: ["👩","📞","🧑‍💼","📰"] },
          { nl: "Thomas had niet gebeld, hoewel het probleem groter was dan iedereen dacht.", en: "Thomas hadn't called, although the problem was bigger than everyone thought.", tags: ["hoewel","comparative"], visuals: ["👨","📞","⚠️"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish had hem gisteren nog gebeld.", en: "Krish had called him only yesterday.", tags: ["hem"], visuals: ["👦","📞","👦"] },
          { nl: "Niemand had 's nachts de dokter gebeld.", en: "Nobody had called the doctor during the night.", tags: ["niemand"], visuals: ["🌙","📞","👨‍⚕️"] }
        ],
        natural: [
          { nl: "Hanu had de brandweer gebeld, omdat de kat in de hoogste boom zat.", en: "Hanu had called the fire brigade, because the cat was in the tallest tree.", tags: ["omdat","comparative"], visuals: ["👦","📞","🚒","🐱","🌳"] },
          { nl: "Strea had papa gebeld, maar de verbinding was slechter dan ooit.", en: "Strea had called dad, but the connection was worse than ever.", tags: ["maar","comparative"], visuals: ["👧","📞","👨","📶"] }
        ]
      }
    },
    future: {
      office: {
        simple: [
          { nl: "Ik zal hem na de lunch bellen.", en: "I will call him after lunch.", tags: ["hem"], visuals: ["🙋","👨","🥪","📞"] },
          { nl: "Lotte zal iemand van de klant bellen.", en: "Lotte will call someone from the client.", tags: ["iemand"], visuals: ["👩","🧑","📞"] }
        ],
        natural: [
          { nl: "Lars zal later bellen, want hij zit nu in de drukste vergadering van de week.", en: "Lars will call later, because he is in the busiest meeting of the week right now.", tags: ["want","comparative"], visuals: ["👨","📞","🗓️"] },
          { nl: "Thomas zal de klant bellen, omdat een telefoontje persoonlijker is dan een mail.", en: "Thomas will call the client, because a phone call is more personal than an email.", tags: ["omdat","comparative"], visuals: ["👨","📞","🧑‍💼","📧"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Strea zal haar morgen even bellen.", en: "Strea will give her a call tomorrow.", tags: ["haar"], visuals: ["👧","📅","📞"] },
          { nl: "Krish zal niemand na negen uur bellen.", en: "Krish won't call anyone after nine o'clock.", tags: ["niemand"], visuals: ["👦","🕘","📞"] }
        ],
        natural: [
          { nl: "Hanu zal opa bellen, terwijl Krish de grootste taart naar binnen draagt.", en: "Hanu will call grandpa, while Krish carries the biggest cake inside.", tags: ["terwijl","comparative"], visuals: ["👦","📞","👴","🎂"] },
          { nl: "Wij zullen oma vaker bellen, want zij voelt zich eenzamer dan vroeger.", en: "We will call grandma more often, because she feels lonelier than before.", tags: ["want","comparative"], visuals: ["👥","📞","👵","💙"] }
        ]
      }
    },
    conditional: {
      office: {
        simple: [
          { nl: "Ik zou hem nu meteen bellen.", en: "I would call him right now.", tags: ["hem"], visuals: ["🙋","👨","📞"] },
          { nl: "Zou iemand de klant even bellen?", en: "Would someone give the client a quick call?", tags: ["iemand"], visuals: ["❓","🧑","📞"] }
        ],
        natural: [
          { nl: "Lotte zou liever bellen, maar Lars antwoordt sneller op Slack dan aan de telefoon.", en: "Lotte would rather call, but Lars answers faster on Slack than on the phone.", tags: ["maar","comparative"], visuals: ["👩","📞","👨","💬"] },
          { nl: "Thomas zou de klant bellen, hoewel hij aan de telefoon nerveuzer is dan Lars.", en: "Thomas would call the client, although he is more nervous on the phone than Lars.", tags: ["hoewel","comparative"], visuals: ["👨","📞","😰","👨"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish zou haar graag elke dag bellen.", en: "Krish would love to call her every day.", tags: ["haar"], visuals: ["👦","👧","📞","📅"] },
          { nl: "Niemand zou zo laat nog bellen.", en: "Nobody would still call so late.", tags: ["niemand"], visuals: ["🌙","📞"] }
        ],
        natural: [
          { nl: "Strea zou de juf bellen, want zij weet het meeste over de uitstap.", en: "Strea would call the teacher, because she knows the most about the school trip.", tags: ["want","comparative"], visuals: ["👧","📞","👩‍🏫","🚌"] },
          { nl: "Hanu zou papa bellen, omdat de regen harder valt dan voorspeld.", en: "Hanu would call dad, because the rain is falling harder than forecast.", tags: ["omdat","comparative"], visuals: ["👦","📞","👨","🌧️"] }
        ]
      }
    },
    imperative: {
      office: {
        simple: [
          { nl: "Bel hem straks even over de demo!", en: "Give him a call about the demo later!", tags: ["hem"], visuals: ["📞","👨","🖥️"] },
          { nl: "Bel iemand van IT, het netwerk ligt plat!", en: "Call someone from IT, the network is down!", tags: ["iemand"], visuals: ["📞","🧑‍💻","🌐"] }
        ],
        natural: [
          { nl: "Bel de klant meteen, want een mail duurt veel langer.", en: "Call the client right away, because an email takes much longer.", tags: ["want","comparative"], visuals: ["📞","🧑‍💼","📧","⏳"] },
          { nl: "Bel Lotte in plaats van Lars, omdat zij het snelst beslist.", en: "Call Lotte instead of Lars, because she decides the fastest.", tags: ["omdat","comparative"], visuals: ["📞","👩","👨","⚡"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Bel haar even om goedenacht te zeggen!", en: "Give her a call to say good night!", tags: ["haar"], visuals: ["📞","👧","🌙"] },
          { nl: "Bel iemand als je verdwaald bent!", en: "Call someone if you are lost!", tags: ["iemand"], visuals: ["📞","🧑","🗺️"] }
        ],
        natural: [
          { nl: "Bel opa, want hij heeft het mooiste nieuws van de week.", en: "Call grandpa, because he has the best news of the week.", tags: ["want","comparative"], visuals: ["📞","👴","📰"] },
          { nl: "Bel snel de dokter, omdat Krish zieker is dan gisteren.", en: "Quickly call the doctor, because Krish is sicker than yesterday.", tags: ["omdat","comparative"], visuals: ["📞","👨‍⚕️","👦","🤒"] }
        ]
      }
    }
  }
};

VERB_EXT["mailen"] = {
  sentences: {
    perfect: {
      office: {
        simple: [
          { nl: "Lars heeft haar de presentatie gemaild.", en: "Lars has emailed her the presentation.", tags: ["haar"], visuals: ["👨","👩","📊"] },
          { nl: "Thomas heeft niemand over de bug gemaild.", en: "Thomas hasn't emailed anyone about the bug.", tags: ["niemand"], visuals: ["👨","🐛","📧"] }
        ],
        natural: [
          { nl: "Lotte heeft de klant gemaild, want bellen duurt vaak langer dan schrijven.", en: "Lotte emailed the client, because calling often takes longer than writing.", tags: ["want","comparative"], visuals: ["👩","📧","🧑‍💼","⏳"] },
          { nl: "We hebben het rapport later gemaild dan beloofd, omdat de cijfers niet klopten.", en: "We emailed the report later than promised, because the figures weren't right.", tags: ["omdat","comparative"], visuals: ["👥","📄","📧","📊"] }
        ]
      },
      kids: {
        simple: [
          { nl: "De juf heeft ons het huiswerk gemaild.", en: "The teacher has emailed us the homework.", tags: ["ons"], visuals: ["👩‍🏫","👥","📚"] },
          { nl: "Krish heeft iemand in India gemaild.", en: "Krish has emailed someone in India.", tags: ["iemand"], visuals: ["👦","🧑","🇮🇳"] }
        ],
        natural: [
          { nl: "Strea heeft oma gemaild, omdat een mail sneller is dan een brief.", en: "Strea emailed grandma, because an email is faster than a letter.", tags: ["omdat","comparative"], visuals: ["👧","📧","👵","✉️"] },
          { nl: "Hanu heeft zijn verhaal gemaild, maar het was langer dan de juf vroeg.", en: "Hanu emailed his story, but it was longer than the teacher asked.", tags: ["maar","comparative"], visuals: ["👦","📖","📧","👩‍🏫"] }
        ]
      }
    },
    pluperfect: {
      office: {
        simple: [
          { nl: "Lotte had hem de cijfers al gemaild.", en: "Lotte had already emailed him the figures.", tags: ["hem"], visuals: ["👩","👨","📊"] },
          { nl: "Niemand had de nieuwe planning naar Thomas gemaild.", en: "Nobody had emailed the new schedule to Thomas.", tags: ["niemand"], visuals: ["📅","📧","👨"] }
        ],
        natural: [
          { nl: "Lars had de klant gemaild, terwijl Lotte de belangrijkste cijfers nog controleerde.", en: "Lars had emailed the client, while Lotte was still checking the most important figures.", tags: ["terwijl","comparative"], visuals: ["👨","📧","🧑‍💼","👩","📊"] },
          { nl: "Thomas had de offerte gemaild, maar de prijs was hoger dan afgesproken.", en: "Thomas had emailed the quote, but the price was higher than agreed.", tags: ["maar","comparative"], visuals: ["👨","📧","💶","📈"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Papa had haar de foto's gemaild.", en: "Dad had emailed her the photos.", tags: ["haar"], visuals: ["👨","👧","📸"] },
          { nl: "Krish had iets grappigs naar Hanu gemaild.", en: "Krish had emailed something funny to Hanu.", tags: ["iets"], visuals: ["👦","😂","📧","👦"] }
        ],
        natural: [
          { nl: "Strea had de uitnodiging gemaild, want dat was makkelijker dan kaartjes maken.", en: "Strea had emailed the invitation, because that was easier than making cards.", tags: ["want","comparative"], visuals: ["👧","💌","📧"] },
          { nl: "De juf had de foto's gemaild, hoewel de mooiste nog op haar camera stonden.", en: "The teacher had emailed the photos, although the nicest ones were still on her camera.", tags: ["hoewel","comparative"], visuals: ["👩‍🏫","📸","📧","📷"] }
        ]
      }
    },
    future: {
      office: {
        simple: [
          { nl: "Ik zal hem de link vanmiddag mailen.", en: "I will email him the link this afternoon.", tags: ["hem"], visuals: ["🙋","👨","🔗","📧"] },
          { nl: "Lotte zal iemand van HR mailen.", en: "Lotte will email someone from HR.", tags: ["iemand"], visuals: ["👩","🧑","📧"] }
        ],
        natural: [
          { nl: "Thomas zal de notulen mailen, omdat hij de beste aantekeningen heeft gemaakt.", en: "Thomas will email the minutes, because he took the best notes.", tags: ["omdat","comparative"], visuals: ["👨","📝","📧"] },
          { nl: "Lars zal vandaag mailen, want morgen is zijn agenda nog voller.", en: "Lars will email today, because tomorrow his diary is even fuller.", tags: ["want","comparative"], visuals: ["👨","📧","📅"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Strea zal haar de tekening mailen.", en: "Strea will email her the drawing.", tags: ["haar"], visuals: ["👧","👧","🎨","📧"] },
          { nl: "Krish zal niets mailen zonder mama.", en: "Krish won't email anything without mum.", tags: ["niets"], visuals: ["👦","📧","👩"] }
        ],
        natural: [
          { nl: "De juf zal de rapporten mailen, want dat gaat sneller dan met de post.", en: "The teacher will email the reports, because that's faster than by post.", tags: ["want","comparative"], visuals: ["👩‍🏫","📄","📧","📮"] },
          { nl: "Hanu zal opa een filmpje mailen, omdat opa liever kijkt dan leest.", en: "Hanu will email grandpa a video, because grandpa prefers watching to reading.", tags: ["omdat","comparative"], visuals: ["👦","👴","🎥","📧"] }
        ]
      }
    },
    conditional: {
      office: {
        simple: [
          { nl: "Ik zou hem eerst even mailen.", en: "I would email him first.", tags: ["hem"], visuals: ["🙋","👨","📧"] },
          { nl: "Zou iemand de klant vandaag nog mailen?", en: "Would anyone still email the client today?", tags: ["iemand"], visuals: ["❓","🧑","🧑‍💼","📧"] }
        ],
        natural: [
          { nl: "Lotte zou liever bellen dan mailen, maar de klant zit in een vergadering.", en: "Lotte would rather call than email, but the client is in a meeting.", tags: ["maar","comparative"], visuals: ["👩","📞","📧","🗓️"] },
          { nl: "Thomas zou de bug mailen, hoewel een ticket veel duidelijker is.", en: "Thomas would email the bug, although a ticket is much clearer.", tags: ["hoewel","comparative"], visuals: ["👨","🐛","📧","🎫"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish zou haar elke dag mailen.", en: "Krish would email her every day.", tags: ["haar"], visuals: ["👦","👧","📧"] },
          { nl: "Niemand zou de juf in het weekend mailen.", en: "Nobody would email the teacher at the weekend.", tags: ["niemand"], visuals: ["👩‍🏫","📧","🛋️"] }
        ],
        natural: [
          { nl: "Strea zou oma mailen, maar oma vindt brieven veel gezelliger.", en: "Strea would email grandma, but grandma finds letters much cosier.", tags: ["maar","comparative"], visuals: ["👧","📧","👵","✉️"] },
          { nl: "Hanu zou zijn tekening mailen, want de scanner op school is beter dan thuis.", en: "Hanu would email his drawing, because the scanner at school is better than at home.", tags: ["want","comparative"], visuals: ["👦","🎨","📧","🏫"] }
        ]
      }
    },
    imperative: {
      office: {
        simple: [
          { nl: "Mail hem de cijfers voor vijf uur!", en: "Email him the figures before five o'clock!", tags: ["hem"], visuals: ["📧","👨","📊","🕔"] },
          { nl: "Mail niemand zonder Lotte in cc!", en: "Don't email anyone without Lotte in cc!", tags: ["niemand"], visuals: ["📧","👩"] }
        ],
        natural: [
          { nl: "Mail de klant vandaag, want morgen zijn de prijzen hoger.", en: "Email the client today, because tomorrow the prices will be higher.", tags: ["want","comparative"], visuals: ["📧","🧑‍💼","📅","💶"] },
          { nl: "Mail korter, Thomas, omdat de klant lange mails nooit leest.", en: "Write shorter emails, Thomas, because the client never reads long emails.", tags: ["omdat","comparative"], visuals: ["📧","✂️","👨","🧑‍💼"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Mail haar de foto's van het feest!", en: "Email her the photos from the party!", tags: ["haar"], visuals: ["📧","👧","📸","🎉"] },
          { nl: "Mail iemand van de klas voor het huiswerk!", en: "Email someone from your class about the homework!", tags: ["iemand"], visuals: ["📧","🧑","🏫","📚"] }
        ],
        natural: [
          { nl: "Mail oma de tekening, want zij verzamelt de mooiste kunstwerken van het dorp.", en: "Email grandma the drawing, because she collects the most beautiful artworks in the village.", tags: ["want","comparative"], visuals: ["📧","👵","🎨","🏘️"] },
          { nl: "Mail de juf, omdat zij het huiswerk het best kan uitleggen.", en: "Email the teacher, because she can explain the homework best.", tags: ["omdat","comparative"], visuals: ["📧","👩‍🏫","📚"] }
        ]
      }
    }
  }
};

VERB_EXT["maken"] = {
  sentences: {
    perfect: {
      office: {
        simple: [
          { nl: "Thomas heeft iets moois voor de klant gemaakt.", en: "Thomas has made something nice for the client.", tags: ["iets"], visuals: ["👨","✨","🧑‍💼"] },
          { nl: "Lotte heeft hem een kopje koffie gemaakt.", en: "Lotte has made him a cup of coffee.", tags: ["hem"], visuals: ["👩","👨","☕"] }
        ],
        natural: [
          { nl: "Lars heeft de app sneller gemaakt, want de klanten klaagden over het laden.", en: "Lars has made the app faster, because the customers complained about loading.", tags: ["want","comparative"], visuals: ["👨","📱","⚡","⏳"] },
          { nl: "We hebben een mooiere presentatie gemaakt dan vorig jaar, omdat Thomas nu meehelpt.", en: "We made a nicer presentation than last year, because Thomas is helping now.", tags: ["omdat","comparative"], visuals: ["👥","📊","👨"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Strea heeft iets moois voor mama gemaakt.", en: "Strea has made something nice for mum.", tags: ["iets"], visuals: ["👧","🎁","👩"] },
          { nl: "Krish heeft hem een papieren vliegtuig gemaakt.", en: "Krish has made him a paper aeroplane.", tags: ["hem"], visuals: ["👦","👦","✈️"] }
        ],
        natural: [
          { nl: "Hanu heeft het grootste zandkasteel gemaakt, terwijl Krish en Strea gingen zwemmen.", en: "Hanu made the biggest sandcastle, while Krish and Strea went swimming.", tags: ["terwijl","comparative"], visuals: ["👦","🏰","👦","👧","🏊"] },
          { nl: "Strea heeft haar huiswerk gemaakt, dus ze mag langer buiten spelen dan gisteren.", en: "Strea has done her homework, so she may play outside longer than yesterday.", tags: ["dus","comparative"], visuals: ["👧","📚","🌳"] }
        ]
      }
    },
    pluperfect: {
      office: {
        simple: [
          { nl: "Niemand had een back-up van de server gemaakt.", en: "Nobody had made a backup of the server.", tags: ["niemand"], visuals: ["💾","🖥️"] },
          { nl: "Thomas had hem een handige tool gemaakt.", en: "Thomas had made him a handy tool.", tags: ["hem"], visuals: ["👨","👨","🛠️"] }
        ],
        natural: [
          { nl: "Lotte had de planning duidelijker gemaakt, maar het team vond hem nog te strak.", en: "Lotte had made the schedule clearer, but the team still found it too tight.", tags: ["maar","comparative","hem"], visuals: ["👩","📅","👥"] },
          { nl: "Lars had meer fouten gemaakt dan normaal, omdat hij de hele nacht had gewerkt.", en: "Lars had made more mistakes than usual, because he had worked all night.", tags: ["omdat","comparative"], visuals: ["👨","🐛","🌙"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish had iets lekkers voor oma gemaakt.", en: "Krish had made something tasty for grandma.", tags: ["iets"], visuals: ["👦","🍪","👵"] },
          { nl: "Strea had haar een armbandje gemaakt.", en: "Strea had made her a little bracelet.", tags: ["haar"], visuals: ["👧","👧","📿"] }
        ],
        natural: [
          { nl: "Hanu had de stevigste hut gemaakt, want hij gebruikte de dikste takken.", en: "Hanu had made the sturdiest hut, because he used the thickest branches.", tags: ["want","comparative"], visuals: ["👦","🛖","🪵"] },
          { nl: "De kinderen hadden meer lawaai gemaakt dan ooit, hoewel de juf om stilte vroeg.", en: "The children had made more noise than ever, although the teacher asked for silence.", tags: ["hoewel","comparative"], visuals: ["👧","👦","📢","👩‍🏫","🤫"] }
        ]
      }
    },
    future: {
      office: {
        simple: [
          { nl: "Ik zal iets nieuws voor de demo maken.", en: "I will make something new for the demo.", tags: ["iets"], visuals: ["🙋","🆕","🖥️"] },
          { nl: "Lars zal er zeker iets moois van maken.", en: "Lars will certainly make something nice of it.", tags: ["iets"], visuals: ["👨","✨"] }
        ],
        natural: [
          { nl: "Thomas zal het ontwerp eenvoudiger maken, omdat de klant het te ingewikkeld vindt.", en: "Thomas will make the design simpler, because the client finds it too complicated.", tags: ["omdat","comparative"], visuals: ["👨","🎨","🧑‍💼","🧩"] },
          { nl: "We zullen een kortere demo maken, want de vergadering duurt maar twintig minuten.", en: "We will make a shorter demo, because the meeting only lasts twenty minutes.", tags: ["want","comparative"], visuals: ["👥","🖥️","🗓️","⏱️"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Strea zal iets lekkers voor het feest maken.", en: "Strea will make something tasty for the party.", tags: ["iets"], visuals: ["👧","🧁","🎉"] },
          { nl: "Krish zal haar een verjaardagskaart maken.", en: "Krish will make her a birthday card.", tags: ["haar"], visuals: ["👦","👧","🎂"] }
        ],
        natural: [
          { nl: "Hanu zal de grootste sneeuwman maken, want er ligt meer sneeuw dan ooit.", en: "Hanu will make the biggest snowman, because there is more snow than ever.", tags: ["want","comparative"], visuals: ["👦","⛄","❄️"] },
          { nl: "Wij zullen pannenkoeken maken, terwijl oma de lekkerste stroop uit de kast haalt.", en: "We will make pancakes, while grandma takes the tastiest syrup out of the cupboard.", tags: ["terwijl","comparative"], visuals: ["👥","🥞","👵","🍯"] }
        ]
      }
    },
    conditional: {
      office: {
        simple: [
          { nl: "Ik zou er niets ingewikkelds van maken.", en: "I wouldn't make anything complicated of it.", tags: ["niets"], visuals: ["🙋","🧩"] },
          { nl: "Zou iemand een kopje thee voor me maken?", en: "Would someone make me a cup of tea?", tags: ["iemand"], visuals: ["❓","🧑","🍵"] }
        ],
        natural: [
          { nl: "Lars zou de code mooier maken, maar de deadline is belangrijker dan perfectie.", en: "Lars would make the code nicer, but the deadline is more important than perfection.", tags: ["maar","comparative"], visuals: ["👨","💻","✨","📅"] },
          { nl: "Lotte zou een nieuwe planning maken, omdat de oude veel te optimistisch is.", en: "Lotte would make a new schedule, because the old one is far too optimistic.", tags: ["omdat","comparative"], visuals: ["👩","📅","🆕"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish zou hem een grappige tekening maken.", en: "Krish would make him a funny drawing.", tags: ["hem"], visuals: ["👦","👦","🎨"] },
          { nl: "Niemand zou zo'n rommel in de klas maken.", en: "Nobody would make such a mess in the classroom.", tags: ["niemand"], visuals: ["🧸","🏫"] }
        ],
        natural: [
          { nl: "Strea zou een grotere taart maken, maar de oven is te klein.", en: "Strea would make a bigger cake, but the oven is too small.", tags: ["maar","comparative"], visuals: ["👧","🎂","🔥"] },
          { nl: "Hanu zou een boomhut maken, omdat hij de sterkste en handigste van de groep is.", en: "Hanu would make a tree house, because he is the strongest and handiest in the group.", tags: ["omdat","comparative"], visuals: ["👦","🛖","🌳","💪"] }
        ]
      }
    },
    imperative: {
      office: {
        simple: [
          { nl: "Maak er iets moois van, Thomas!", en: "Make something nice of it, Thomas!", tags: ["iets"], visuals: ["🛠️","✨","👨"] },
          { nl: "Maak hem een kopje koffie, alsjeblieft!", en: "Make him a cup of coffee, please!", tags: ["hem"], visuals: ["🛠️","👨","☕"] }
        ],
        natural: [
          { nl: "Maak de slides eenvoudiger, want de klant heeft weinig tijd.", en: "Make the slides simpler, because the client has little time.", tags: ["want","comparative"], visuals: ["🛠️","📊","🧑‍💼","⏱️"] },
          { nl: "Maak eerst een back-up, omdat deze update de grootste ooit is.", en: "Make a backup first, because this update is the biggest ever.", tags: ["omdat","comparative"], visuals: ["🛠️","💾","🔄"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Maak iets moois voor oma's verjaardag!", en: "Make something nice for grandma's birthday!", tags: ["iets"], visuals: ["🛠️","🎁","👵","🎂"] },
          { nl: "Maak haar een armbandje van kralen!", en: "Make her a bead bracelet!", tags: ["haar"], visuals: ["🛠️","👧","📿"] }
        ],
        natural: [
          { nl: "Maak eerst je huiswerk, want daarna mag je langer buiten spelen.", en: "Do your homework first, because afterwards you may play outside longer.", tags: ["want","comparative"], visuals: ["🛠️","📚","🌳"] },
          { nl: "Maak wat minder lawaai, Krish, omdat de baby boven slaapt.", en: "Make a bit less noise, Krish, because the baby is sleeping upstairs.", tags: ["omdat","comparative"], visuals: ["🛠️","📢","👦","👶","😴"] }
        ]
      }
    }
  }
};

VERB_EXT["doen"] = {
  sentences: {
    perfect: {
      office: {
        simple: [
          { nl: "Lars heeft iets geks met de server gedaan.", en: "Lars has done something crazy with the server.", tags: ["iets"], visuals: ["👨","🤪","🖥️"] },
          { nl: "Thomas heeft vandaag niets verkeerd gedaan.", en: "Thomas hasn't done anything wrong today.", tags: ["niets"], visuals: ["👨","📅","👍"] }
        ],
        natural: [
          { nl: "Lotte heeft meer gedaan dan haar taak, omdat het team onderbemand was.", en: "Lotte has done more than her task, because the team was understaffed.", tags: ["omdat","comparative"], visuals: ["👩","💪","👥"] },
          { nl: "We hebben ons best gedaan, maar de concurrent was deze keer sneller.", en: "We did our best, but the competitor was faster this time.", tags: ["maar","comparative"], visuals: ["👥","💪","🏃"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Hanu heeft iets heel dappers gedaan.", en: "Hanu has done something very brave.", tags: ["iets"], visuals: ["👦","🦸"] },
          { nl: "Krish heeft gelukkig niemand pijn gedaan.", en: "Luckily Krish hasn't hurt anyone.", tags: ["niemand"], visuals: ["👦","🙏"] }
        ],
        natural: [
          { nl: "Strea heeft haar best gedaan, dus haar tekening is mooier dan ooit.", en: "Strea did her best, so her drawing is more beautiful than ever.", tags: ["dus","comparative"], visuals: ["👧","💪","🎨","✨"] },
          { nl: "Hanu heeft de zwaarste klus gedaan, want hij is sterker dan een paard.", en: "Hanu did the heaviest job, because he is stronger than a horse.", tags: ["want","comparative"], visuals: ["👦","💪","🐴"] }
        ]
      }
    },
    pluperfect: {
      office: {
        simple: [
          { nl: "Niemand had iets aan het probleem gedaan.", en: "Nobody had done anything about the problem.", tags: ["niemand","iets"], visuals: ["⚠️","🤷"] },
          { nl: "Lars had hem een groot plezier gedaan.", en: "Lars had done him a big favour.", tags: ["hem"], visuals: ["👨","👨","😊"] }
        ],
        natural: [
          { nl: "Thomas had alles zelf gedaan, hoewel Lars het veel sneller kon.", en: "Thomas had done everything himself, although Lars could do it much faster.", tags: ["hoewel","comparative"], visuals: ["👨","🛠️","👨","⚡"] },
          { nl: "We hadden meer tests gedaan dan ooit, maar er zat toch nog een bug in.", en: "We had done more tests than ever, but there was still a bug in it.", tags: ["maar","comparative","toch"], visuals: ["👥","🧪","🐛"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish had iets stouts gedaan in de klas.", en: "Krish had done something naughty in class.", tags: ["iets"], visuals: ["👦","😈","🏫"] },
          { nl: "Strea had hem een plezier gedaan.", en: "Strea had done him a favour.", tags: ["hem"], visuals: ["👧","👦","😊"] }
        ],
        natural: [
          { nl: "Hanu had de afwas gedaan, terwijl Krish de grootste pan nog afdroogde.", en: "Hanu had done the dishes, while Krish was still drying the biggest pan.", tags: ["terwijl","comparative"], visuals: ["👦","🍽️","👦","🍳"] },
          { nl: "De kinderen hadden hun best gedaan, dus de juf was trotser dan ooit.", en: "The children had done their best, so the teacher was prouder than ever.", tags: ["dus","comparative"], visuals: ["👧","👦","💪","👩‍🏫","🏆"] }
        ]
      }
    },
    future: {
      office: {
        simple: [
          { nl: "Ik zal vandaag iets aan die bug doen.", en: "I will do something about that bug today.", tags: ["iets"], visuals: ["🙋","🛠️","🐛"] },
          { nl: "Lotte zal niets doen zonder akkoord van de klant.", en: "Lotte won't do anything without the client's approval.", tags: ["niets"], visuals: ["👩","🧑‍💼","✅"] }
        ],
        natural: [
          { nl: "Thomas zal het rustiger doen, want gisteren maakte hij te veel fouten.", en: "Thomas will take it more calmly, because yesterday he made too many mistakes.", tags: ["want","comparative"], visuals: ["👨","😌","🐛"] },
          { nl: "Lars zal de demo doen, omdat hij het product het best kent.", en: "Lars will do the demo, because he knows the product best.", tags: ["omdat","comparative"], visuals: ["👨","🖥️","🏆"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Hanu zal iets aardigs voor oma doen.", en: "Hanu will do something kind for grandma.", tags: ["iets"], visuals: ["👦","💖","👵"] },
          { nl: "Krish zal het samen met haar doen.", en: "Krish will do it together with her.", tags: ["haar"], visuals: ["👦","🤝","👧"] }
        ],
        natural: [
          { nl: "Strea zal haar huiswerk doen, terwijl Krish de grootste puzzel van de klas maakt.", en: "Strea will do her homework, while Krish does the biggest puzzle in the class.", tags: ["terwijl","comparative"], visuals: ["👧","📚","👦","🧩"] },
          { nl: "Wij zullen het beter doen dan vorige keer, want we hebben meer geoefend.", en: "We will do better than last time, because we have practised more.", tags: ["want","comparative"], visuals: ["👥","✅","📚"] }
        ]
      }
    },
    conditional: {
      office: {
        simple: [
          { nl: "Ik zou in jouw plaats niets anders doen.", en: "In your place I wouldn't do anything differently.", tags: ["niets"], visuals: ["🙋","👤","🤷"] },
          { nl: "Zou iemand dit voor mij doen?", en: "Would someone do this for me?", tags: ["iemand","mij"], visuals: ["❓","🧑","🙋"] }
        ],
        natural: [
          { nl: "Lotte zou het anders doen, maar Lars vindt zijn aanpak sneller.", en: "Lotte would do it differently, but Lars finds his approach faster.", tags: ["maar","comparative"], visuals: ["👩","🔄","👨","⚡"] },
          { nl: "Thomas zou de presentatie doen, hoewel hij nerveuzer is dan zijn collega's.", en: "Thomas would do the presentation, although he is more nervous than his colleagues.", tags: ["hoewel","comparative"], visuals: ["👨","📊","😰"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Hanu zou alles voor haar doen.", en: "Hanu would do anything for her.", tags: ["haar"], visuals: ["👦","💖","👧"] },
          { nl: "Niemand zou zoiets geks op school doen!", en: "Nobody would do something so crazy at school!", tags: ["niemand"], visuals: ["🤪","🏫"] }
        ],
        natural: [
          { nl: "Krish zou de afwas doen, maar hij is kleiner dan het aanrecht.", en: "Krish would do the dishes, but he is shorter than the kitchen counter.", tags: ["maar","comparative"], visuals: ["👦","🍽️","📏"] },
          { nl: "Strea zou het liefst niets doen, omdat het de warmste dag van het jaar is.", en: "Strea would most like to do nothing, because it is the hottest day of the year.", tags: ["omdat","comparative","niets"], visuals: ["👧","😴","☀️","🔥"] }
        ]
      }
    },
    imperative: {
      office: {
        simple: [
          { nl: "Doe iets aan die trage laptop!", en: "Do something about that slow laptop!", tags: ["iets"], visuals: ["🛠️","🐢","💻"] },
          { nl: "Doe hem de groeten van Lotte!", en: "Give him Lotte's regards!", tags: ["hem"], visuals: ["👋","👨","👩"] }
        ],
        natural: [
          { nl: "Doe het stap voor stap, want zo maak je de minste fouten.", en: "Do it step by step, because that way you make the fewest mistakes.", tags: ["want","comparative"], visuals: ["✅","🪜","🎯"] },
          { nl: "Doe wat Lotte zegt, omdat zij de meeste ervaring heeft.", en: "Do what Lotte says, because she has the most experience.", tags: ["omdat","comparative"], visuals: ["✅","👩","🏆"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Doe het samen met hem, Strea!", en: "Do it together with him, Strea!", tags: ["hem"], visuals: ["🤝","👦","👧"] },
          { nl: "Doe niemand pijn op de speelplaats!", en: "Don't hurt anyone on the playground!", tags: ["niemand"], visuals: ["🙏","🛝"] }
        ],
        natural: [
          { nl: "Doe je best, Krish, want deze toets is belangrijker dan de vorige.", en: "Do your best, Krish, because this test is more important than the last one.", tags: ["want","comparative"], visuals: ["💪","👦","📝"] },
          { nl: "Doe het voorzichtig, omdat het glas van oma het kostbaarste in huis is.", en: "Do it carefully, because grandma's glass is the most precious thing in the house.", tags: ["omdat","comparative"], visuals: ["🤲","🥛","👵","💎"] }
        ]
      }
    }
  }
};

VERB_EXT["lezen"] = {
  sentences: {
    perfect: {
      office: {
        simple: [
          { nl: "Lars heeft niets van de handleiding gelezen.", en: "Lars hasn't read anything of the manual.", tags: ["niets"], visuals: ["👨","📖"] },
          { nl: "Thomas heeft iets interessants over AI gelezen.", en: "Thomas has read something interesting about AI.", tags: ["iets"], visuals: ["👨","💡","🤖"] }
        ],
        natural: [
          { nl: "Lotte heeft het contract grondiger gelezen dan Lars, omdat zij het moet tekenen.", en: "Lotte read the contract more thoroughly than Lars, because she has to sign it.", tags: ["omdat","comparative"], visuals: ["👩","📄","🔍","✍️"] },
          { nl: "Thomas heeft de documentatie gelezen, maar de code is ingewikkelder dan beschreven.", en: "Thomas has read the documentation, but the code is more complicated than described.", tags: ["maar","comparative"], visuals: ["👨","📚","💻"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish heeft iets over dinosaurussen gelezen.", en: "Krish has read something about dinosaurs.", tags: ["iets"], visuals: ["👦","🦖"] },
          { nl: "Niemand heeft het briefje van de juf gelezen.", en: "Nobody has read the teacher's note.", tags: ["niemand"], visuals: ["📝","👩‍🏫"] }
        ],
        natural: [
          { nl: "Strea heeft het dikste boek van de bib gelezen, want ze leest supersnel.", en: "Strea has read the thickest book in the library, because she reads super fast.", tags: ["want","comparative"], visuals: ["👧","📚","⚡"] },
          { nl: "Hanu heeft de strip gelezen, terwijl Krish het langste gedicht moest leren.", en: "Hanu read the comic, while Krish had to learn the longest poem.", tags: ["terwijl","comparative"], visuals: ["👦","📖","👦","📜"] }
        ]
      }
    },
    pluperfect: {
      office: {
        simple: [
          { nl: "Niemand had de kleine lettertjes gelezen.", en: "Nobody had read the small print.", tags: ["niemand"], visuals: ["🔍","📄"] },
          { nl: "Thomas had iets vreemds in de logs gelezen.", en: "Thomas had read something strange in the logs.", tags: ["iets"], visuals: ["👨","🤔","📜"] }
        ],
        natural: [
          { nl: "Lotte had de offerte al gelezen, dus zij kon het snelst beslissen.", en: "Lotte had already read the quote, so she could decide the fastest.", tags: ["dus","comparative"], visuals: ["👩","📄","⚡"] },
          { nl: "Lars had de mail te vlug gelezen, omdat hij later dan gepland vertrok.", en: "Lars had read the email too quickly, because he left later than planned.", tags: ["omdat","comparative"], visuals: ["👨","📧","🏃"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish had iets grappigs in de krant gelezen.", en: "Krish had read something funny in the newspaper.", tags: ["iets"], visuals: ["👦","😂","📰"] },
          { nl: "Niemand had de waarschuwing op het bord gelezen.", en: "Nobody had read the warning on the sign.", tags: ["niemand"], visuals: ["⚠️","🪧"] }
        ],
        natural: [
          { nl: "Hanu had het verhaal al gelezen, maar hij vond het einde spannender dan de film.", en: "Hanu had already read the story, but he found the ending more exciting than the film.", tags: ["maar","comparative"], visuals: ["👦","📖","🎬"] },
          { nl: "De kinderen hadden veel gelezen, hoewel de zon buiten feller scheen dan ooit.", en: "The children had read a lot, although the sun was shining brighter outside than ever.", tags: ["hoewel","comparative"], visuals: ["👧","👦","📚","☀️"] }
        ]
      }
    },
    future: {
      office: {
        simple: [
          { nl: "Lotte zal niets lezen voor de lunch.", en: "Lotte won't read anything before lunch.", tags: ["niets"], visuals: ["👩","🥪"] },
          { nl: "Lars zal iets over de nieuwe wet lezen.", en: "Lars will read something about the new law.", tags: ["iets"], visuals: ["👨","⚖️"] }
        ],
        natural: [
          { nl: "Thomas zal de handleiding lezen, want de nieuwe software is complexer dan de oude.", en: "Thomas will read the manual, because the new software is more complex than the old one.", tags: ["want","comparative"], visuals: ["👨","📘","💻"] },
          { nl: "Lotte zal het rapport morgen lezen, omdat ze dan meer tijd heeft.", en: "Lotte will read the report tomorrow, because she will have more time then.", tags: ["omdat","comparative"], visuals: ["👩","📄","📅","⏰"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish zal iets over de zee lezen.", en: "Krish will read something about the sea.", tags: ["iets"], visuals: ["👦","🌊"] },
          { nl: "Hanu zal het boek samen met haar lezen.", en: "Hanu will read the book together with her.", tags: ["haar"], visuals: ["👦","📖","👧"] }
        ],
        natural: [
          { nl: "Strea zal het nieuwste boek lezen, want haar vriendinnen praten er allemaal over.", en: "Strea will read the newest book, because her friends are all talking about it.", tags: ["want","comparative"], visuals: ["👧","📕","👭"] },
          { nl: "Krish zal elke avond lezen, omdat hij beter wil worden dan zijn grote broer.", en: "Krish will read every evening, because he wants to become better than his big brother.", tags: ["omdat","comparative"], visuals: ["👦","🌙","📖","👦"] }
        ]
      }
    },
    conditional: {
      office: {
        simple: [
          { nl: "Zou iemand mijn tekst even lezen?", en: "Would someone read my text for a moment?", tags: ["iemand"], visuals: ["❓","🧑","📝"] },
          { nl: "Lotte zou hem flink de les lezen.", en: "Lotte would give him a good telling-off.", tags: ["hem"], visuals: ["👩","👨","☝️"] }
        ],
        natural: [
          { nl: "Thomas zou meer vakliteratuur lezen, maar zijn agenda is voller dan ooit.", en: "Thomas would read more professional literature, but his diary is fuller than ever.", tags: ["maar","comparative"], visuals: ["👨","📚","📅"] },
          { nl: "Lars zou de code van Thomas lezen, hoewel hij liever zelf programmeert.", en: "Lars would read Thomas's code, although he would rather program himself.", tags: ["hoewel","comparative"], visuals: ["👨","💻","👨"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Strea zou elke dag iets nieuws lezen.", en: "Strea would read something new every day.", tags: ["iets"], visuals: ["👧","📅","📖"] },
          { nl: "Niemand zou zo'n saai boek lezen!", en: "Nobody would read such a boring book!", tags: ["niemand"], visuals: ["📕","😴"] }
        ],
        natural: [
          { nl: "Krish zou graag lezen, maar het licht is zwakker dan in de klas.", en: "Krish would like to read, but the light is weaker than in the classroom.", tags: ["maar","comparative"], visuals: ["👦","📖","💡","🏫"] },
          { nl: "Hanu zou het verhaal lezen, omdat het de spannendste avonturen heeft.", en: "Hanu would read the story, because it has the most exciting adventures.", tags: ["omdat","comparative"], visuals: ["👦","📖","🗺️"] }
        ]
      }
    },
    imperative: {
      office: {
        simple: [
          { nl: "Lees iets over de klant voor de meeting!", en: "Read something about the client before the meeting!", tags: ["iets"], visuals: ["📖","🧑‍💼","🗓️"] },
          { nl: "Lees het rapport en geef hem feedback!", en: "Read the report and give him feedback!", tags: ["hem"], visuals: ["📖","📄","👨","💬"] }
        ],
        natural: [
          { nl: "Lees de kleine lettertjes, want daar staan meestal de belangrijkste details.", en: "Read the small print, because that's usually where the most important details are.", tags: ["want","comparative"], visuals: ["📖","🔍","❗"] },
          { nl: "Lees de mail van Lotte eerst, omdat zij de meest dringende vragen heeft.", en: "Read Lotte's email first, because she has the most urgent questions.", tags: ["omdat","comparative"], visuals: ["📖","📧","👩","⏰"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Lees nog iets leuks voor het slapengaan!", en: "Read something fun before bedtime!", tags: ["iets"], visuals: ["📖","😊","🛏️"] },
          { nl: "Lees het samen met hem, Strea!", en: "Read it together with him, Strea!", tags: ["hem"], visuals: ["📖","👦","👧"] }
        ],
        natural: [
          { nl: "Lees langzamer, Krish, want de kleinste kinderen kunnen je niet volgen.", en: "Read more slowly, Krish, because the smallest children can't follow you.", tags: ["want","comparative"], visuals: ["📖","🐢","👦","👶"] },
          { nl: "Lees dit boek, omdat het het grappigste verhaal van de bib is.", en: "Read this book, because it is the funniest story in the library.", tags: ["omdat","comparative"], visuals: ["📖","📕","😂"] }
        ]
      }
    }
  }
};

VERB_EXT["schrijven"] = {
  sentences: {
    perfect: {
      office: {
        simple: [
          { nl: "Lars heeft hem een lange mail geschreven.", en: "Lars has written him a long email.", tags: ["hem"], visuals: ["👨","👨","📧"] },
          { nl: "Thomas heeft nog niets in het rapport geschreven.", en: "Thomas hasn't written anything in the report yet.", tags: ["niets"], visuals: ["👨","📄"] }
        ],
        natural: [
          { nl: "Lotte heeft de beste offerte geschreven, want ze kent de klant het langst.", en: "Lotte wrote the best quote, because she has known the client the longest.", tags: ["want","comparative"], visuals: ["👩","📄","🧑‍💼"] },
          { nl: "We hebben meer code geschreven dan gepland, omdat de klant extra functies vroeg.", en: "We wrote more code than planned, because the client asked for extra features.", tags: ["omdat","comparative"], visuals: ["👥","💻","➕"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Strea heeft haar een brief geschreven.", en: "Strea has written her a letter.", tags: ["haar"], visuals: ["👧","👧","✉️"] },
          { nl: "Krish heeft iets op het bord geschreven.", en: "Krish has written something on the board.", tags: ["iets"], visuals: ["👦","🖊️","🏫"] }
        ],
        natural: [
          { nl: "Hanu heeft het langste verhaal geschreven, omdat hij de meeste fantasie heeft.", en: "Hanu wrote the longest story, because he has the most imagination.", tags: ["omdat","comparative"], visuals: ["👦","📜","🌈"] },
          { nl: "Krish heeft netter geschreven dan vorige week, dus de juf gaf hem een sticker.", en: "Krish wrote more neatly than last week, so the teacher gave him a sticker.", tags: ["dus","comparative","hem"], visuals: ["👦","✍️","👩‍🏫","⭐"] }
        ]
      }
    },
    pluperfect: {
      office: {
        simple: [
          { nl: "Lotte had iets belangrijks op een post-it geschreven.", en: "Lotte had written something important on a post-it.", tags: ["iets"], visuals: ["👩","❗","🗒️"] },
          { nl: "Niemand had de notulen van de meeting geschreven.", en: "Nobody had written the minutes of the meeting.", tags: ["niemand"], visuals: ["📝","🗓️"] }
        ],
        natural: [
          { nl: "Thomas had de tests geschreven, terwijl Lars de snelste oplossing zocht.", en: "Thomas had written the tests, while Lars was looking for the fastest solution.", tags: ["terwijl","comparative"], visuals: ["👨","🧪","👨","⚡"] },
          { nl: "Lars had een korter verslag geschreven, maar Lotte wilde meer details.", en: "Lars had written a shorter report, but Lotte wanted more details.", tags: ["maar","comparative"], visuals: ["👨","📄","👩","🔍"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish had hem een geheime brief geschreven.", en: "Krish had written him a secret letter.", tags: ["hem"], visuals: ["👦","👦","🤫","✉️"] },
          { nl: "Strea had iets liefs op de kaart geschreven.", en: "Strea had written something sweet on the card.", tags: ["iets"], visuals: ["👧","💖","💌"] }
        ],
        natural: [
          { nl: "Hanu had het gedicht geschreven, hoewel rijmen het moeilijkste voor hem was.", en: "Hanu had written the poem, although rhyming was the hardest thing for him.", tags: ["hoewel","comparative","hem"], visuals: ["👦","📜","🎵"] },
          { nl: "De klas had de burgemeester geschreven, want de speeltuin was gevaarlijker dan ooit.", en: "The class had written to the mayor, because the playground was more dangerous than ever.", tags: ["want","comparative"], visuals: ["🏫","🏛️","🛝","⚠️"] }
        ]
      }
    },
    future: {
      office: {
        simple: [
          { nl: "Ik zal haar morgen een mail schrijven.", en: "I will write her an email tomorrow.", tags: ["haar"], visuals: ["🙋","📅","👩","📧"] },
          { nl: "Lotte zal iets over het project schrijven.", en: "Lotte will write something about the project.", tags: ["iets"], visuals: ["👩","📋"] }
        ],
        natural: [
          { nl: "Thomas zal de handleiding schrijven, omdat hij de duidelijkste stijl heeft.", en: "Thomas will write the manual, because he has the clearest style.", tags: ["omdat","comparative"], visuals: ["👨","📘","✨"] },
          { nl: "Lars zal kortere mails schrijven, want de klant leest lange teksten niet.", en: "Lars will write shorter emails, because the client doesn't read long texts.", tags: ["want","comparative"], visuals: ["👨","📧","✂️"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish zal hem een bedankkaartje schrijven.", en: "Krish will write him a thank-you card.", tags: ["hem"], visuals: ["👦","👦","💌"] },
          { nl: "Strea zal iets moois in haar dagboek schrijven.", en: "Strea will write something nice in her diary.", tags: ["iets"], visuals: ["👧","✨","📔"] }
        ],
        natural: [
          { nl: "Hanu zal een verhaal schrijven, terwijl Strea de mooiste tekeningen erbij maakt.", en: "Hanu will write a story, while Strea makes the most beautiful drawings to go with it.", tags: ["terwijl","comparative"], visuals: ["👦","📜","👧","🎨"] },
          { nl: "Wij zullen netter schrijven, want de juf kan ons werk anders niet lezen.", en: "We will write more neatly, because otherwise the teacher can't read our work.", tags: ["want","comparative"], visuals: ["👥","✍️","👩‍🏫"] }
        ]
      }
    },
    conditional: {
      office: {
        simple: [
          { nl: "Ik zou hem een korte mail schrijven.", en: "I would write him a short email.", tags: ["hem"], visuals: ["🙋","👨","📧"] },
          { nl: "Zou iemand vandaag de notulen schrijven?", en: "Would someone write the minutes today?", tags: ["iemand"], visuals: ["❓","🧑","📝"] }
        ],
        natural: [
          { nl: "Lotte zou het rapport schrijven, maar Thomas kent de cijfers beter.", en: "Lotte would write the report, but Thomas knows the figures better.", tags: ["maar","comparative"], visuals: ["👩","📄","👨","📊"] },
          { nl: "Lars zou meer documentatie schrijven, omdat nieuwe collega's anders verloren lopen.", en: "Lars would write more documentation, because otherwise new colleagues get lost.", tags: ["omdat","comparative"], visuals: ["👨","📚","🧑","🗺️"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Strea zou haar elke week een brief schrijven.", en: "Strea would write her a letter every week.", tags: ["haar"], visuals: ["👧","👧","📅","✉️"] },
          { nl: "Niemand zou ooit op de schoolmuur schrijven!", en: "Nobody would ever write on the school wall!", tags: ["niemand"], visuals: ["🧱","🏫"] }
        ],
        natural: [
          { nl: "Krish zou een boek schrijven, want hij heeft de wildste ideeën van de klas.", en: "Krish would write a book, because he has the wildest ideas in the class.", tags: ["want","comparative"], visuals: ["👦","📕","💡"] },
          { nl: "Hanu zou een liedje schrijven, hoewel hij beter kan zingen dan schrijven.", en: "Hanu would write a song, although he can sing better than he can write.", tags: ["hoewel","comparative"], visuals: ["👦","🎵","🎤"] }
        ]
      }
    },
    imperative: {
      office: {
        simple: [
          { nl: "Schrijf hem vandaag nog een mail!", en: "Write him an email today!", tags: ["hem"], visuals: ["✍️","👨","📧"] },
          { nl: "Schrijf niets in de chat over de klant!", en: "Don't write anything in the chat about the client!", tags: ["niets"], visuals: ["✍️","💬","🧑‍💼"] }
        ],
        natural: [
          { nl: "Schrijf korte zinnen, want de klant leest het liefst eenvoudige teksten.", en: "Write short sentences, because the client prefers reading simple texts.", tags: ["want","comparative"], visuals: ["✍️","✂️","🧑‍💼"] },
          { nl: "Schrijf eerst de tests, omdat bugs later veel duurder zijn.", en: "Write the tests first, because bugs are much more expensive later.", tags: ["omdat","comparative"], visuals: ["✍️","🧪","🐛","💶"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Schrijf haar een lief kaartje voor Moederdag!", en: "Write her a sweet card for Mother's Day!", tags: ["haar"], visuals: ["✍️","👧","💌"] },
          { nl: "Schrijf iets moois in het gastenboek!", en: "Write something nice in the guestbook!", tags: ["iets"], visuals: ["✍️","✨","📖"] }
        ],
        natural: [
          { nl: "Schrijf netter, Krish, want de juf kan je letters niet lezen.", en: "Write more neatly, Krish, because the teacher can't read your letters.", tags: ["want","comparative"], visuals: ["✍️","👦","👩‍🏫","🔤"] },
          { nl: "Schrijf een verhaal over Hanu, omdat hij de dapperste held van het dorp is.", en: "Write a story about Hanu, because he is the bravest hero in the village.", tags: ["omdat","comparative"], visuals: ["✍️","📜","👦","🦸"] }
        ]
      }
    }
  }
};

VERB_EXT["zien"] = {
  sentences: {
    perfect: {
      office: {
        simple: [
          { nl: "Ik heb hem vandaag nog niet gezien.", en: "I haven't seen him yet today.", tags: ["hem"], visuals: ["🙋","👨"] },
          { nl: "Lotte heeft iets vreemds in de cijfers gezien.", en: "Lotte has seen something strange in the figures.", tags: ["iets"], visuals: ["👩","🤔","📊"] }
        ],
        natural: [
          { nl: "Lars heeft de bug het eerst gezien, omdat hij de logs het best kent.", en: "Lars saw the bug first, because he knows the logs best.", tags: ["omdat","comparative"], visuals: ["👨","🐛","📜"] },
          { nl: "We hebben de demo gezien, maar de oude versie was eigenlijk sneller.", en: "We have seen the demo, but the old version was actually faster.", tags: ["maar","comparative"], visuals: ["👥","🖥️","⚡"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish heeft haar in het park gezien.", en: "Krish has seen her in the park.", tags: ["haar"], visuals: ["👦","👧","🌳"] },
          { nl: "Niemand heeft de kat van de buren gezien.", en: "Nobody has seen the neighbours' cat.", tags: ["niemand"], visuals: ["🐱","🏠"] }
        ],
        natural: [
          { nl: "Strea heeft de grootste regenboog ooit gezien, want het had net hard geregend.", en: "Strea has seen the biggest rainbow ever, because it had just rained hard.", tags: ["want","comparative"], visuals: ["👧","🌈","🌧️"] },
          { nl: "Hanu heeft een uil gezien, hoewel het donkerder was dan ooit.", en: "Hanu saw an owl, although it was darker than ever.", tags: ["hoewel","comparative"], visuals: ["👦","🦉","🌑"] }
        ]
      }
    },
    pluperfect: {
      office: {
        simple: [
          { nl: "Thomas had haar nog nooit zo boos gezien.", en: "Thomas had never seen her so angry.", tags: ["haar"], visuals: ["👨","👩","😠"] },
          { nl: "Niemand had de fout in de code gezien.", en: "Nobody had seen the mistake in the code.", tags: ["niemand"], visuals: ["🐛","💻"] }
        ],
        natural: [
          { nl: "Lotte had het probleem eerder gezien dan wij, dus zij had al een oplossing.", en: "Lotte had seen the problem earlier than us, so she already had a solution.", tags: ["dus","comparative"], visuals: ["👩","⚠️","👥","💡"] },
          { nl: "Lars had de kantoren in Antwerpen gezien, maar die in Gent vond hij mooier.", en: "Lars had seen the offices in Antwerp, but he found the ones in Ghent nicer.", tags: ["maar","comparative"], visuals: ["👨","🏢","🏙️"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish had iets geks in de tuin gezien.", en: "Krish had seen something weird in the garden.", tags: ["iets"], visuals: ["👦","👀","🌳"] },
          { nl: "Strea had hem op de markt gezien.", en: "Strea had seen him at the market.", tags: ["hem"], visuals: ["👧","👦","🛒"] }
        ],
        natural: [
          { nl: "Hanu had de film al gezien, dus hij kende het spannendste moment al.", en: "Hanu had already seen the film, so he already knew the most exciting moment.", tags: ["dus","comparative"], visuals: ["👦","🎬","😱"] },
          { nl: "De kinderen hadden nooit een groter schip gezien, want ze woonden ver van zee.", en: "The children had never seen a bigger ship, because they lived far from the sea.", tags: ["want","comparative"], visuals: ["👧","👦","🚢","🌊"] }
        ]
      }
    },
    future: {
      office: {
        simple: [
          { nl: "We zullen hem morgen op kantoor zien.", en: "We will see him at the office tomorrow.", tags: ["hem"], visuals: ["👥","📅","👨","🏢"] },
          { nl: "Lars zal niemand zien voor tien uur.", en: "Lars won't see anyone before ten o'clock.", tags: ["niemand"], visuals: ["👨","🕙"] }
        ],
        natural: [
          { nl: "Je zult het resultaat snel zien, want de nieuwe server is veel krachtiger.", en: "You will see the result quickly, because the new server is much more powerful.", tags: ["want","comparative"], visuals: ["👤","📈","🖥️","💪"] },
          { nl: "Lotte zal de klant in Brussel zien, omdat dat dichter bij zijn kantoor ligt.", en: "Lotte will see the client in Brussels, because that is closer to his office.", tags: ["omdat","comparative"], visuals: ["👩","🧑‍💼","🏙️"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish zal haar morgen op school zien.", en: "Krish will see her at school tomorrow.", tags: ["haar"], visuals: ["👦","👧","🏫"] },
          { nl: "Hanu zal iets bijzonders in het bos zien.", en: "Hanu will see something special in the forest.", tags: ["iets"], visuals: ["👦","✨","🌲"] }
        ],
        natural: [
          { nl: "We zullen de sterren beter zien, omdat het buiten het dorp donkerder is.", en: "We will see the stars better, because it is darker outside the village.", tags: ["omdat","comparative"], visuals: ["👥","⭐","🌑"] },
          { nl: "Strea zal oma vandaag zien, want oma komt eerder dan gepland op bezoek.", en: "Strea will see grandma today, because grandma is visiting earlier than planned.", tags: ["want","comparative"], visuals: ["👧","👵","🚪"] }
        ]
      }
    },
    conditional: {
      office: {
        simple: [
          { nl: "Ik zou hem graag eens in Gent zien.", en: "I would like to see him in Ghent sometime.", tags: ["hem"], visuals: ["🙋","👨","🏙️"] },
          { nl: "Niemand zou dat kleine verschil ooit zien.", en: "Nobody would ever see that small difference.", tags: ["niemand"], visuals: ["🔍","🤏"] }
        ],
        natural: [
          { nl: "Lars zou de fout sneller zien, maar zijn scherm is kleiner dan dat van Lotte.", en: "Lars would spot the mistake faster, but his screen is smaller than Lotte's.", tags: ["maar","comparative"], visuals: ["👨","🐛","🖥️","👩"] },
          { nl: "Thomas zou de klant liever persoonlijk zien, omdat videobellen minder goed werkt.", en: "Thomas would rather see the client in person, because video calls work less well.", tags: ["omdat","comparative"], visuals: ["👨","🧑‍💼","🤝","💻"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Strea zou hem graag vaker zien.", en: "Strea would like to see him more often.", tags: ["hem","comparative"], visuals: ["👧","👦","💖"] },
          { nl: "Zou iemand de vallende ster zien?", en: "Would anyone see the shooting star?", tags: ["iemand"], visuals: ["❓","🧑","🌠"] }
        ],
        natural: [
          { nl: "Krish zou de olifant beter zien, maar Hanu is groter en staat vooraan.", en: "Krish would see the elephant better, but Hanu is taller and stands at the front.", tags: ["maar","comparative"], visuals: ["👦","🐘","👦","📏"] },
          { nl: "Hanu zou de zonsopgang graag zien, hoewel hij langer slaapt dan iedereen.", en: "Hanu would love to see the sunrise, although he sleeps longer than everyone.", tags: ["hoewel","comparative"], visuals: ["👦","🌅","😴"] }
        ]
      }
    },
    imperative: {
      office: {
        simple: [
          { nl: "Zie het als een kans, Thomas!", en: "See it as an opportunity, Thomas!", tags: [], visuals: ["👀","🍀","👨"] },
          { nl: "Zie maar hoe je het oplost!", en: "See how you solve it, it's up to you!", tags: [], visuals: ["👀","🧩"] }
        ],
        natural: [
          { nl: "Zie het als een kans, want dit project is groter dan alle vorige.", en: "See it as an opportunity, because this project is bigger than all the previous ones.", tags: ["want","comparative"], visuals: ["👀","🍀","📈"] },
          { nl: "Zie de deadline als een uitdaging, omdat je nu sneller leert dan ooit.", en: "See the deadline as a challenge, because you are learning faster than ever now.", tags: ["omdat","comparative"], visuals: ["👀","📅","🧠","⚡"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Zie het als een spelletje, Krish!", en: "See it as a game, Krish!", tags: [], visuals: ["👀","🎲","👦"] },
          { nl: "Zie maar wat je ervan maakt!", en: "See what you make of it!", tags: [], visuals: ["👀","🛠️"] }
        ],
        natural: [
          { nl: "Zie het als een avontuur, want het bos is spannender dan de klas.", en: "See it as an adventure, because the forest is more exciting than the classroom.", tags: ["want","comparative"], visuals: ["👀","🗺️","🌲","🏫"] },
          { nl: "Zie de toets als een spel, omdat je dan rustiger en slimmer antwoordt.", en: "See the test as a game, because then you answer more calmly and cleverly.", tags: ["omdat","comparative"], visuals: ["👀","📝","🎲","😌"] }
        ]
      }
    }
  }
};

VERB_EXT["horen"] = {
  sentences: {
    perfect: {
      office: {
        simple: [
          { nl: "Ik heb nog niets van de klant gehoord.", en: "I haven't heard anything from the client yet.", tags: ["niets"], visuals: ["🙋","🧑‍💼","👂"] },
          { nl: "Lotte heeft iets over een reorganisatie gehoord.", en: "Lotte has heard something about a reorganisation.", tags: ["iets"], visuals: ["👩","👂","🏢"] }
        ],
        natural: [
          { nl: "Lars heeft het nieuws later gehoord dan Thomas, want hij zat in de trein.", en: "Lars heard the news later than Thomas, because he was on the train.", tags: ["want","comparative"], visuals: ["👨","📰","👨","🚆"] },
          { nl: "We hebben goede feedback gehoord, hoewel de demo korter was dan gepland.", en: "We have heard good feedback, although the demo was shorter than planned.", tags: ["hoewel","comparative"], visuals: ["👥","👍","🖥️","⏱️"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Strea heeft hem in het bos gehoord.", en: "Strea has heard him in the forest.", tags: ["hem"], visuals: ["👧","👦","🌲"] },
          { nl: "Krish heeft iets raars op zolder gehoord.", en: "Krish has heard something strange in the attic.", tags: ["iets"], visuals: ["👦","👂","🏚️"] }
        ],
        natural: [
          { nl: "Hanu heeft de donder als eerste gehoord, omdat hij de scherpste oren heeft.", en: "Hanu heard the thunder first, because he has the sharpest ears.", tags: ["omdat","comparative"], visuals: ["👦","⛈️","👂"] },
          { nl: "Wij hebben het mooiste lied ooit gehoord, maar we weten de titel niet meer.", en: "We heard the most beautiful song ever, but we don't remember the title anymore.", tags: ["maar","comparative"], visuals: ["👥","🎵","🤷"] }
        ]
      }
    },
    pluperfect: {
      office: {
        simple: [
          { nl: "Niemand had het brandalarm op de derde verdieping gehoord.", en: "Nobody had heard the fire alarm on the third floor.", tags: ["niemand"], visuals: ["🚨","🏢"] },
          { nl: "Thomas had haar nog nooit zo luid gehoord.", en: "Thomas had never heard her so loud.", tags: ["haar"], visuals: ["👨","👩","📣"] }
        ],
        natural: [
          { nl: "Lotte had het gerucht al gehoord, dus ze reageerde rustiger dan de rest.", en: "Lotte had already heard the rumour, so she reacted more calmly than the rest.", tags: ["dus","comparative"], visuals: ["👩","👂","😌"] },
          { nl: "Lars had de klacht gehoord, terwijl hij aan het belangrijkste project werkte.", en: "Lars had heard the complaint while he was working on the most important project.", tags: ["terwijl","comparative"], visuals: ["👨","👂","💻","⭐"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish had iets in de kast gehoord.", en: "Krish had heard something in the cupboard.", tags: ["iets"], visuals: ["👦","👂","🚪"] },
          { nl: "Strea had hem niet gehoord door de regen.", en: "Strea hadn't heard him because of the rain.", tags: ["hem"], visuals: ["👧","👦","🌧️"] }
        ],
        natural: [
          { nl: "Hanu had de mop al gehoord, maar nu vond hij hem nog grappiger.", en: "Hanu had already heard the joke, but now he found it even funnier.", tags: ["maar","comparative","hem"], visuals: ["👦","😂","🤣"] },
          { nl: "De kinderen hadden de bel niet gehoord, omdat de muziek luider was dan normaal.", en: "The children hadn't heard the bell, because the music was louder than usual.", tags: ["omdat","comparative"], visuals: ["👧","👦","🔔","🎵"] }
        ]
      }
    },
    future: {
      office: {
        simple: [
          { nl: "Je zult het snel van haar horen.", en: "You will hear it from her soon.", tags: ["haar"], visuals: ["👤","⚡","👩"] },
          { nl: "We zullen morgen iets van de klant horen.", en: "We will hear something from the client tomorrow.", tags: ["iets"], visuals: ["👥","📅","🧑‍💼"] }
        ],
        natural: [
          { nl: "Lotte zal het antwoord vrijdag horen, want de directie vergadert langer dan gepland.", en: "Lotte will hear the answer on Friday, because the management is meeting longer than planned.", tags: ["want","comparative"], visuals: ["👩","📅","🗓️"] },
          { nl: "Thomas zal meer horen, omdat hij morgen bij het belangrijkste overleg zit.", en: "Thomas will hear more, because tomorrow he is in the most important meeting.", tags: ["omdat","comparative"], visuals: ["👨","👂","🗓️","⭐"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Strea zal iets leuks van de juf horen.", en: "Strea will hear something nice from the teacher.", tags: ["iets"], visuals: ["👧","😊","👩‍🏫"] },
          { nl: "Niemand zal ons in de boomhut horen.", en: "Nobody will hear us in the tree house.", tags: ["niemand","ons"], visuals: ["🤫","🛖"] }
        ],
        natural: [
          { nl: "We zullen de vogels beter horen, omdat het in het bos stiller is.", en: "We will hear the birds better, because it is quieter in the forest.", tags: ["omdat","comparative"], visuals: ["👥","🐦","🌲","🤫"] },
          { nl: "Hanu zal het nieuws als eerste horen, want hij woont het dichtst bij school.", en: "Hanu will hear the news first, because he lives closest to school.", tags: ["want","comparative"], visuals: ["👦","📰","🏠","🏫"] }
        ]
      }
    },
    conditional: {
      office: {
        simple: [
          { nl: "Ik zou graag iets van hem horen.", en: "I would like to hear something from him.", tags: ["iets","hem"], visuals: ["🙋","👨","👂"] },
          { nl: "Niemand zou je in deze drukke kantine horen.", en: "Nobody would hear you in this busy canteen.", tags: ["niemand"], visuals: ["🍽️","🔊"] }
        ],
        natural: [
          { nl: "Lars zou de klant beter horen, maar de verbinding is slechter dan gisteren.", en: "Lars would hear the client better, but the connection is worse than yesterday.", tags: ["maar","comparative"], visuals: ["👨","🧑‍💼","📶"] },
          { nl: "Lotte zou graag meer ideeën horen, omdat de beste voorstellen vaak van stagiairs komen.", en: "Lotte would like to hear more ideas, because the best proposals often come from interns.", tags: ["omdat","comparative"], visuals: ["👩","💡","👨"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Zou iemand ons hier in de kelder horen?", en: "Would anyone hear us here in the cellar?", tags: ["iemand","ons"], visuals: ["❓","🧑","👥","🏚️"] },
          { nl: "Krish zou niets horen met zijn koptelefoon op.", en: "Krish wouldn't hear anything with his headphones on.", tags: ["niets"], visuals: ["👦","🎧"] }
        ],
        natural: [
          { nl: "Hanu zou de juf beter horen, maar hij zit helemaal achteraan.", en: "Hanu would hear the teacher better, but he sits right at the back.", tags: ["maar","comparative"], visuals: ["👦","👩‍🏫","👂","🪑"] },
          { nl: "De kinderen zouden het verhaal graag horen, want opa vertelt het spannendst van iedereen.", en: "The children would love to hear the story, because grandpa tells it the most excitingly of all.", tags: ["want","comparative"], visuals: ["👧","👦","📖","👴"] }
        ]
      }
    },
    imperative: {
      office: {
        simple: [
          { nl: "Hoor eens, ik moet je iets vragen.", en: "Listen, I need to ask you something.", tags: ["iets"], visuals: ["👂","🙋","❓"] },
          { nl: "Hoor hem eens, wat een verhaal!", en: "Just listen to him, what a story!", tags: ["hem"], visuals: ["👂","👨","😮"] }
        ],
        natural: [
          { nl: "Hoor eens, Thomas, de klant wil het sneller, dus we moeten opschieten.", en: "Listen, Thomas, the client wants it faster, so we have to hurry.", tags: ["dus","comparative"], visuals: ["👂","👨","🧑‍💼","⚡"] },
          { nl: "Hoor eens, Lotte, ik blijf vandaag langer, want de release is morgen.", en: "Listen, Lotte, I'm staying longer today, because the release is tomorrow.", tags: ["want","comparative"], visuals: ["👂","👩","⏰","🚀"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Hoor haar eens mooi zingen, Krish!", en: "Listen to her singing beautifully, Krish!", tags: ["haar"], visuals: ["👂","👧","🎵","👦"] },
          { nl: "Hoor eens, ik weet iets geheims!", en: "Listen, I know something secret!", tags: ["iets"], visuals: ["👂","🙋","🤫"] }
        ],
        natural: [
          { nl: "Hoor eens, Hanu, je bent sterker dan je denkt, dus probeer het gewoon!", en: "Listen, Hanu, you are stronger than you think, so just try it!", tags: ["dus","comparative"], visuals: ["👂","👦","💪"] },
          { nl: "Hoor eens, Strea, de school gaat vroeger uit, want de juf is ziek.", en: "Listen, Strea, school finishes earlier, because the teacher is ill.", tags: ["want","comparative"], visuals: ["👂","👧","🏫","🤒"] }
        ]
      }
    }
  }
};

VERB_EXT["denken"] = {
  sentences: {
    perfect: {
      office: {
        simple: [
          { nl: "Lars heeft aan iets anders gedacht.", en: "Lars was thinking about something else.", tags: ["iets"], visuals: ["👨","💭"] },
          { nl: "Lotte heeft bij de planning niet aan hem gedacht.", en: "Lotte didn't think of him when making the schedule.", tags: ["hem"], visuals: ["👩","📅","👨"] }
        ],
        natural: [
          { nl: "Thomas heeft aan alles gedacht, dus de demo verliep vlotter dan ooit.", en: "Thomas thought of everything, so the demo went more smoothly than ever.", tags: ["dus","comparative"], visuals: ["👨","✅","🖥️","⚡"] },
          { nl: "We hebben aan een goedkopere oplossing gedacht, omdat het budget kleiner is geworden.", en: "We have thought of a cheaper solution, because the budget has become smaller.", tags: ["omdat","comparative"], visuals: ["👥","💡","💶","📉"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Strea heeft de hele dag aan hem gedacht.", en: "Strea thought about him all day.", tags: ["hem"], visuals: ["👧","📅","👦"] },
          { nl: "Krish heeft aan iets grappigs gedacht.", en: "Krish thought of something funny.", tags: ["iets"], visuals: ["👦","💭","😂"] }
        ],
        natural: [
          { nl: "Hanu heeft aan oma gedacht, want zij is de liefste oma van het dorp.", en: "Hanu thought of grandma, because she is the sweetest grandma in the village.", tags: ["want","comparative"], visuals: ["👦","💭","👵","💖"] },
          { nl: "Strea heeft er lang over gedacht, maar het raadsel was moeilijker dan verwacht.", en: "Strea thought about it for a long time, but the riddle was more difficult than expected.", tags: ["maar","comparative"], visuals: ["👧","🤔","🧩"] }
        ]
      }
    },
    pluperfect: {
      office: {
        simple: [
          { nl: "Niemand had aan de back-up gedacht.", en: "Nobody had thought of the backup.", tags: ["niemand"], visuals: ["💾","🤦"] },
          { nl: "Lars had eigenlijk iets heel anders gedacht.", en: "Lars had actually thought something completely different.", tags: ["iets"], visuals: ["👨","💭","🔄"] }
        ],
        natural: [
          { nl: "Lotte had aan een kortere meeting gedacht, maar de klant had veel vragen.", en: "Lotte had had a shorter meeting in mind, but the client had a lot of questions.", tags: ["maar","comparative"], visuals: ["👩","🗓️","🧑‍💼","❓"] },
          { nl: "Thomas had gedacht dat het makkelijker was, omdat de vorige taak eenvoudig leek.", en: "Thomas had thought it was easier, because the previous task seemed simple.", tags: ["omdat","comparative"], visuals: ["👨","💭","📋"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish had helemaal niet aan haar gedacht.", en: "Krish hadn't thought of her at all.", tags: ["haar"], visuals: ["👦","👧","😳"] },
          { nl: "Strea had aan iets slims voor de quiz gedacht.", en: "Strea had thought of something clever for the quiz.", tags: ["iets"], visuals: ["👧","💡","❓"] }
        ],
        natural: [
          { nl: "Hanu had gedacht dat hij sneller was, maar Strea won de race.", en: "Hanu had thought he was faster, but Strea won the race.", tags: ["maar","comparative"], visuals: ["👦","🏃","👧","🏆"] },
          { nl: "De kinderen hadden aan een picknick gedacht, hoewel het kouder was dan gisteren.", en: "The children had thought of a picnic, although it was colder than yesterday.", tags: ["hoewel","comparative"], visuals: ["👧","👦","🧺","🥶"] }
        ]
      }
    },
    future: {
      office: {
        simple: [
          { nl: "Lars zal aan iets nieuws voor de klant denken.", en: "Lars will think of something new for the client.", tags: ["iets"], visuals: ["👨","💭","🆕","🧑‍💼"] },
          { nl: "Lotte zal aan niemand anders denken voor de job.", en: "Lotte won't think of anyone else for the job.", tags: ["niemand"], visuals: ["👩","💼"] }
        ],
        natural: [
          { nl: "Thomas zal aan de deadline denken, want vorige keer was hij later dan gepland.", en: "Thomas will keep the deadline in mind, because last time he was later than planned.", tags: ["want","comparative"], visuals: ["👨","📅","⏰"] },
          { nl: "We zullen aan een betere oplossing denken, terwijl Lars de klant belt.", en: "We will think of a better solution, while Lars calls the client.", tags: ["terwijl","comparative"], visuals: ["👥","💡","👨","📞"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Strea zal elke dag aan haar denken.", en: "Strea will think of her every day.", tags: ["haar"], visuals: ["👧","📅","💭"] },
          { nl: "Krish zal aan niets anders denken dan het feest.", en: "Krish will think of nothing but the party.", tags: ["niets"], visuals: ["👦","💭","🎉"] }
        ],
        natural: [
          { nl: "Hanu zal aan zijn zwemzak denken, want het water is dieper dan vorig jaar.", en: "Hanu will remember his swimming bag, because the water is deeper than last year.", tags: ["want","comparative"], visuals: ["👦","🎒","🌊"] },
          { nl: "Wij zullen vaak aan oma denken, omdat zij de mooiste verhalen vertelde.", en: "We will often think of grandma, because she told the most beautiful stories.", tags: ["omdat","comparative"], visuals: ["👥","💭","👵","📖"] }
        ]
      }
    },
    conditional: {
      office: {
        simple: [
          { nl: "Zou iemand ook aan de klant denken?", en: "Would anyone also think of the client?", tags: ["iemand"], visuals: ["❓","🧑","🧑‍💼"] },
          { nl: "Lotte zou nooit zo over hem denken.", en: "Lotte would never think of him like that.", tags: ["hem"], visuals: ["👩","👨","💭"] }
        ],
        natural: [
          { nl: "Lars zou positiever denken, maar deze bug is de vervelendste van het jaar.", en: "Lars would think more positively, but this bug is the most annoying of the year.", tags: ["maar","comparative"], visuals: ["👨","😊","🐛"] },
          { nl: "Thomas zou er langer over denken, hoewel Lotte vandaag een antwoord wil.", en: "Thomas would think about it longer, although Lotte wants an answer today.", tags: ["hoewel","comparative"], visuals: ["👨","🤔","👩","📅"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish zou nooit iets gemeens denken.", en: "Krish would never think anything mean.", tags: ["iets"], visuals: ["👦","😇"] },
          { nl: "Strea zou vaak aan hem denken.", en: "Strea would often think of him.", tags: ["hem"], visuals: ["👧","💭","👦"] }
        ],
        natural: [
          { nl: "Hanu zou aan een plan denken, want hij is slimmer dan hij lijkt.", en: "Hanu would think of a plan, because he is smarter than he looks.", tags: ["want","comparative"], visuals: ["👦","🗺️","🧠"] },
          { nl: "Strea zou er langer over denken, maar de juf wil het antwoord nu.", en: "Strea would think about it longer, but the teacher wants the answer now.", tags: ["maar","comparative"], visuals: ["👧","🤔","👩‍🏫","⏰"] }
        ]
      }
    },
    imperative: {
      office: {
        simple: [
          { nl: "Denk aan hem bij de planning!", en: "Think of him when making the schedule!", tags: ["hem"], visuals: ["💭","👨","📅"] },
          { nl: "Denk eraan, niemand mag het weten!", en: "Remember, nobody may know!", tags: ["niemand"], visuals: ["💭","🤫"] }
        ],
        natural: [
          { nl: "Denk eraan, Thomas, want de klant komt vandaag vroeger dan gepland.", en: "Remember, Thomas, because the client is coming earlier than planned today.", tags: ["want","comparative"], visuals: ["💭","👨","🧑‍💼","⏰"] },
          { nl: "Denk positief, omdat dit project het belangrijkste van het jaar is.", en: "Think positive, because this project is the most important of the year.", tags: ["omdat","comparative"], visuals: ["💭","😊","⭐"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Denk ook eens aan haar, Krish!", en: "Think of her for once too, Krish!", tags: ["haar"], visuals: ["💭","👧","👦"] },
          { nl: "Denk aan iets leuks als je bang bent!", en: "Think of something nice when you are scared!", tags: ["iets"], visuals: ["💭","😊","😨"] }
        ],
        natural: [
          { nl: "Denk aan je regenjas, want het regent harder dan gisteren.", en: "Remember your raincoat, because it is raining harder than yesterday.", tags: ["want","comparative"], visuals: ["💭","🧥","🌧️"] },
          { nl: "Denk eerst, Hanu, omdat de snelste oplossing niet altijd de beste is.", en: "Think first, Hanu, because the fastest solution is not always the best.", tags: ["omdat","comparative"], visuals: ["💭","👦","⚡","🏆"] }
        ]
      }
    }
  }
};

VERB_EXT["weten"] = {
  sentences: {
    perfect: {
      office: {
        simple: [
          { nl: "Niemand heeft iets van de fusie geweten.", en: "Nobody knew anything about the merger.", tags: ["niemand","iets"], visuals: ["🤫","🏢"] },
          { nl: "Ik heb het altijd van hem geweten.", en: "I always knew that about him.", tags: ["hem"], visuals: ["🙋","👨","💡"] }
        ],
        natural: [
          { nl: "Lotte heeft het eerder geweten dan wij, want zij zat in de directievergadering.", en: "Lotte knew it earlier than us, because she was in the management meeting.", tags: ["want","comparative"], visuals: ["👩","💡","👥","🗓️"] },
          { nl: "Thomas heeft het antwoord geweten, hoewel hij minder ervaring heeft dan Lars.", en: "Thomas knew the answer, although he has less experience than Lars.", tags: ["hoewel","comparative"], visuals: ["👨","💡","👨"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish heeft niets van de verrassing geweten.", en: "Krish knew nothing about the surprise.", tags: ["niets"], visuals: ["👦","🎁"] },
          { nl: "Strea heeft het altijd van haar geweten.", en: "Strea always knew that about her.", tags: ["haar"], visuals: ["👧","👧","💡"] }
        ],
        natural: [
          { nl: "Hanu heeft het antwoord geweten, omdat hij het dikste boek over dieren heeft.", en: "Hanu knew the answer, because he has the thickest book about animals.", tags: ["omdat","comparative"], visuals: ["👦","💡","📚","🐘"] },
          { nl: "Wij hebben het al lang geweten, maar Krish hoorde het pas als laatste.", en: "We have known it for a long time, but Krish only heard it last.", tags: ["maar","comparative"], visuals: ["👥","💡","👦"] }
        ]
      }
    },
    pluperfect: {
      office: {
        simple: [
          { nl: "Niemand had iets van de nieuwe baas geweten.", en: "Nobody had known anything about the new boss.", tags: ["niemand","iets"], visuals: ["🤫","👔"] },
          { nl: "Had jij het al van haar geweten?", en: "Had you already known that about her?", tags: ["haar"], visuals: ["❓","👤","👩"] }
        ],
        natural: [
          { nl: "Lars had het niet geweten, dus hij kwam later dan de rest.", en: "Lars hadn't known, so he arrived later than the rest.", tags: ["dus","comparative"], visuals: ["👨","🤷","⏰"] },
          { nl: "Lotte had het allang geweten, want de klant had het haar eerder verteld.", en: "Lotte had known it for ages, because the client had told her earlier.", tags: ["want","comparative","haar"], visuals: ["👩","💡","🧑‍💼"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Had je dat al van hem geweten?", en: "Had you already known that about him?", tags: ["hem"], visuals: ["❓","👤","👦"] },
          { nl: "Krish had niets van het feest geweten.", en: "Krish hadn't known anything about the party.", tags: ["niets"], visuals: ["👦","🎉"] }
        ],
        natural: [
          { nl: "Strea had de weg geweten, maar ze nam toch de langste route.", en: "Strea had known the way, but she still took the longest route.", tags: ["maar","comparative","toch"], visuals: ["👧","🗺️","🛤️"] },
          { nl: "Hanu had het antwoord geweten, omdat hij beter had opgelet dan de anderen.", en: "Hanu had known the answer, because he had paid better attention than the others.", tags: ["omdat","comparative"], visuals: ["👦","💡","👀"] }
        ]
      }
    },
    future: {
      office: {
        simple: [
          { nl: "Niemand zal ooit iets van dit gesprek weten.", en: "Nobody will ever know anything about this conversation.", tags: ["niemand","iets"], visuals: ["🤫","💬"] },
          { nl: "Lotte zal het morgen van hem weten.", en: "Lotte will know it from him tomorrow.", tags: ["hem"], visuals: ["👩","📅","👨"] }
        ],
        natural: [
          { nl: "We zullen het resultaat vrijdag weten, want de test duurt langer dan gepland.", en: "We will know the result on Friday, because the test takes longer than planned.", tags: ["want","comparative"], visuals: ["👥","📊","📅","⏳"] },
          { nl: "Thomas zal het antwoord sneller weten, omdat hij nu toegang heeft tot de server.", en: "Thomas will know the answer faster, because he now has access to the server.", tags: ["omdat","comparative"], visuals: ["👨","⚡","🖥️"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Morgen zal Krish iets nieuws weten.", en: "Tomorrow Krish will know something new.", tags: ["iets"], visuals: ["📅","👦","🆕"] },
          { nl: "Niemand zal ons geheime plan ooit weten!", en: "Nobody will ever know our secret plan!", tags: ["niemand"], visuals: ["🤫","🗺️"] }
        ],
        natural: [
          { nl: "Hanu zal de weg weten, want hij kent het bos het best van allemaal.", en: "Hanu will know the way, because he knows the forest best of all.", tags: ["want","comparative"], visuals: ["👦","🗺️","🌲"] },
          { nl: "Wij zullen het antwoord weten, omdat de juf het eenvoudiger zal uitleggen.", en: "We will know the answer, because the teacher will explain it more simply.", tags: ["omdat","comparative"], visuals: ["👥","💡","👩‍🏫"] }
        ]
      }
    },
    conditional: {
      office: {
        simple: [
          { nl: "Zou iemand het wachtwoord van de wifi weten?", en: "Would anyone know the wifi password?", tags: ["iemand"], visuals: ["❓","🧑","📶"] },
          { nl: "Lars zou het wel van haar weten.", en: "Lars would surely know that about her.", tags: ["haar"], visuals: ["👨","👩","💡"] }
        ],
        natural: [
          { nl: "Lotte zou het antwoord weten, maar ze zit vandaag in de drukste meeting.", en: "Lotte would know the answer, but today she is in the busiest meeting.", tags: ["maar","comparative"], visuals: ["👩","💡","🗓️"] },
          { nl: "Lars zou het beter weten, omdat hij al langer aan het project werkt.", en: "Lars would know better, because he has been working on the project longer.", tags: ["omdat","comparative"], visuals: ["👨","💡","⏳"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Zou iemand de weg naar de bakker weten?", en: "Would anyone know the way to the baker's?", tags: ["iemand"], visuals: ["❓","🧑","🥖"] },
          { nl: "Strea zou alles over hem weten.", en: "Strea would know everything about him.", tags: ["hem"], visuals: ["👧","👦","💡"] }
        ],
        natural: [
          { nl: "Hanu zou het weten, want hij is de slimste van de hele klas.", en: "Hanu would know, because he is the smartest in the whole class.", tags: ["want","comparative"], visuals: ["👦","🧠","🏫"] },
          { nl: "Krish zou het antwoord weten, maar de vraag is moeilijker dan gisteren.", en: "Krish would know the answer, but the question is harder than yesterday.", tags: ["maar","comparative"], visuals: ["👦","❓","📅"] }
        ]
      }
    },
    imperative: {
      office: {
        simple: [
          { nl: "Weet wat je zegt tegen de klant!", en: "Know what you are saying to the client!", tags: [], visuals: ["🧠","💬","🧑‍💼"] },
          { nl: "Weet dat we op je rekenen, Thomas!", en: "Know that we are counting on you, Thomas!", tags: [], visuals: ["🧠","👥","👨"] }
        ],
        natural: [
          { nl: "Weet dat je altijd hulp mag vragen, want zelfs de beste developer weet niet alles.", en: "Know that you can always ask for help, because even the best developer doesn't know everything.", tags: ["want","comparative"], visuals: ["🧠","🆘","🏆"] },
          { nl: "Weet wat je wilt, Lars, omdat de klant een duidelijker antwoord verwacht.", en: "Know what you want, Lars, because the client expects a clearer answer.", tags: ["omdat","comparative"], visuals: ["🧠","👨","🧑‍💼"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Weet dat we altijd van je houden!", en: "Know that we always love you!", tags: [], visuals: ["🧠","👥","💖"] },
          { nl: "Weet wat je doet met die schaar!", en: "Know what you are doing with those scissors!", tags: [], visuals: ["🧠","✂️"] }
        ],
        natural: [
          { nl: "Weet dat je sterker bent dan je denkt, want Hanu gelooft in je.", en: "Know that you are stronger than you think, because Hanu believes in you.", tags: ["want","comparative"], visuals: ["🧠","💪","👦"] },
          { nl: "Weet wat je wilt, Strea, omdat de juf het beste idee wil horen.", en: "Know what you want, Strea, because the teacher wants to hear the best idea.", tags: ["omdat","comparative"], visuals: ["🧠","👧","👩‍🏫","💡"] }
        ]
      }
    }
  }
};

VERB_EXT["kennen"] = {
  sentences: {
    perfect: {
      office: {
        simple: [
          { nl: "Lotte heeft hem nooit echt goed gekend.", en: "Lotte never really knew him well.", tags: ["hem"], visuals: ["👩","👨"] },
          { nl: "Thomas heeft in Antwerpen niemand gekend.", en: "Thomas didn't know anyone in Antwerp.", tags: ["niemand"], visuals: ["👨","🏙️"] }
        ],
        natural: [
          { nl: "Lars heeft de oude baas beter gekend dan Lotte, want hij werkt hier langer.", en: "Lars knew the old boss better than Lotte, because he has worked here longer.", tags: ["want","comparative"], visuals: ["👨","👔","👩","⏳"] },
          { nl: "We hebben drukke weken gekend, maar deze sprint is de zwaarste ooit.", en: "We have had busy weeks, but this sprint is the toughest ever.", tags: ["maar","comparative"], visuals: ["👥","📅","🏃","💪"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Opa heeft haar als baby gekend.", en: "Grandpa knew her as a baby.", tags: ["haar"], visuals: ["👴","👧","👶"] },
          { nl: "Strea heeft iemand met een echte papegaai gekend.", en: "Strea knew someone with a real parrot.", tags: ["iemand"], visuals: ["👧","🧑","🦜"] }
        ],
        natural: [
          { nl: "Oma heeft het dorp anders gekend, want vroeger was het veel kleiner.", en: "Grandma knew the village differently, because it used to be much smaller.", tags: ["want","comparative"], visuals: ["👵","🏘️","📉"] },
          { nl: "Hanu heeft de koudste winter ooit gekend, maar hij vond hem prachtig.", en: "Hanu has known the coldest winter ever, but he found it wonderful.", tags: ["maar","comparative","hem"], visuals: ["👦","❄️","😍"] }
        ]
      }
    },
    pluperfect: {
      office: {
        simple: [
          { nl: "Lotte had hem al op de universiteit gekend.", en: "Lotte had already known him at university.", tags: ["hem"], visuals: ["👩","👨","🎓"] },
          { nl: "Niemand had de nieuwe klant vroeger gekend.", en: "Nobody had known the new client before.", tags: ["niemand"], visuals: ["🧑‍💼","❓"] }
        ],
        natural: [
          { nl: "Lars had Thomas al gekend, dus hij wist dat hij de slimste stagiair was.", en: "Lars had already known Thomas, so he knew he was the smartest intern.", tags: ["dus","comparative"], visuals: ["👨","👨","🧠"] },
          { nl: "Lotte had de stad goed gekend, omdat ze er langer had gewoond dan Lars.", en: "Lotte had known the city well, because she had lived there longer than Lars.", tags: ["omdat","comparative"], visuals: ["👩","🏙️","🏠","👨"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Strea had hem al in de kleuterklas gekend.", en: "Strea had already known him in nursery class.", tags: ["hem"], visuals: ["👧","👦","🏫"] },
          { nl: "Krish had niemand op het kamp gekend.", en: "Krish hadn't known anyone at the camp.", tags: ["niemand"], visuals: ["👦","⛺"] }
        ],
        natural: [
          { nl: "Hanu had het bos al gekend, want hij woonde vroeger dichter bij de bomen.", en: "Hanu had already known the forest, because he used to live closer to the trees.", tags: ["want","comparative"], visuals: ["👦","🌲","🏠"] },
          { nl: "De kinderen hadden de nieuwe juf nog niet gekend, hoewel ze de vriendelijkste was.", en: "The children hadn't known the new teacher yet, although she was the friendliest.", tags: ["hoewel","comparative"], visuals: ["👧","👦","👩‍🏫","😊"] }
        ]
      }
    },
    future: {
      office: {
        simple: [
          { nl: "Je zult hem snel beter kennen.", en: "You will soon know him better.", tags: ["hem","comparative"], visuals: ["👤","👨","⚡"] },
          { nl: "Lars zal niemand kennen op het congres.", en: "Lars won't know anyone at the conference.", tags: ["niemand"], visuals: ["👨","🎤"] }
        ],
        natural: [
          { nl: "Lotte zal de klant beter kennen, want ze gaat volgende week naar Brussel.", en: "Lotte will know the client better, because she is going to Brussels next week.", tags: ["want","comparative"], visuals: ["👩","🧑‍💼","🏙️"] },
          { nl: "Thomas zal het systeem het best kennen, omdat hij de documentatie schrijft.", en: "Thomas will know the system best, because he is writing the documentation.", tags: ["omdat","comparative"], visuals: ["👨","💻","📘"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish zal haar snel beter kennen.", en: "Krish will soon know her better.", tags: ["haar","comparative"], visuals: ["👦","👧","🤝"] },
          { nl: "Strea zal al snel iemand kennen.", en: "Strea will soon know someone.", tags: ["iemand"], visuals: ["👧","⚡","🧑"] }
        ],
        natural: [
          { nl: "Hanu zal alle liedjes kennen, want hij oefent harder dan de anderen.", en: "Hanu will know all the songs, because he practises harder than the others.", tags: ["want","comparative"], visuals: ["👦","🎵","💪"] },
          { nl: "We zullen het bos beter kennen, omdat de boswachter ons de mooiste paden toont.", en: "We will know the forest better, because the ranger is showing us the most beautiful paths.", tags: ["omdat","comparative","ons"], visuals: ["👥","🌲","🧑‍🌾","🛤️"] }
        ]
      }
    },
    conditional: {
      office: {
        simple: [
          { nl: "Zou iemand hier een goede loodgieter kennen?", en: "Would anyone here know a good plumber?", tags: ["iemand"], visuals: ["❓","🧑","🔧"] },
          { nl: "Lars zou hem wel van vroeger kennen.", en: "Lars would surely know him from before.", tags: ["hem"], visuals: ["👨","👨","🕰️"] }
        ],
        natural: [
          { nl: "Lotte zou de juiste persoon kennen, want zij heeft het grootste netwerk.", en: "Lotte would know the right person, because she has the biggest network.", tags: ["want","comparative"], visuals: ["👩","🧑","🌐"] },
          { nl: "Thomas zou meer collega's kennen, maar hij werkt vaker thuis dan op kantoor.", en: "Thomas would know more colleagues, but he works from home more often than at the office.", tags: ["maar","comparative"], visuals: ["👨","👥","🏠","🏢"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Zou iemand in de klas dit liedje kennen?", en: "Would anyone in the class know this song?", tags: ["iemand"], visuals: ["❓","🧑","🏫","🎵"] },
          { nl: "Krish zou hem nog van de crèche kennen.", en: "Krish would still know him from nursery.", tags: ["hem"], visuals: ["👦","👦","🧸"] }
        ],
        natural: [
          { nl: "Strea zou de weg kennen, maar het is donkerder dan normaal.", en: "Strea would know the way, but it is darker than usual.", tags: ["maar","comparative"], visuals: ["👧","🗺️","🌑"] },
          { nl: "Hanu zou het verhaal kennen, omdat oma het vaker vertelt dan wie ook.", en: "Hanu would know the story, because grandma tells it more often than anyone.", tags: ["omdat","comparative"], visuals: ["👦","📖","👵"] }
        ]
      }
    },
    imperative: {
      office: {
        simple: [
          { nl: "Ken je grenzen, Lars, en rust eens!", en: "Know your limits, Lars, and take a rest!", tags: [], visuals: ["🧠","🚧","👨","😴"] },
          { nl: "Ken je klanten, dat is de gouden regel!", en: "Know your clients, that's the golden rule!", tags: [], visuals: ["🧠","🧑‍💼","📜"] }
        ],
        natural: [
          { nl: "Ken je grenzen, Thomas, want te veel overuren maken je trager.", en: "Know your limits, Thomas, because too much overtime makes you slower.", tags: ["want","comparative"], visuals: ["🧠","🚧","👨","🐢"] },
          { nl: "Ken je klassiekers, omdat de beste ideeën vaak al bestaan.", en: "Know your classics, because the best ideas often already exist.", tags: ["omdat","comparative"], visuals: ["🧠","📚","💡"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Ken jezelf en wees trots, Strea!", en: "Know yourself and be proud, Strea!", tags: [], visuals: ["🧠","👧","🏆"] },
          { nl: "Ken je grenzen op de klimmuur!", en: "Know your limits on the climbing wall!", tags: [], visuals: ["🧠","🚧","🧗"] }
        ],
        natural: [
          { nl: "Ken je grenzen, Hanu, want ook de sterkste jongen wordt moe.", en: "Know your limits, Hanu, because even the strongest boy gets tired.", tags: ["want","comparative"], visuals: ["🧠","👦","💪","😴"] },
          { nl: "Ken de regels van het spel, omdat je dan sneller kunt winnen.", en: "Know the rules of the game, because then you can win faster.", tags: ["omdat","comparative"], visuals: ["🧠","📜","🎲","🏆"] }
        ]
      }
    }
  }
};

VERB_EXT["voelen"] = {
  sentences: {
    perfect: {
      office: {
        simple: [
          { nl: "Lars heeft niets van de stress gevoeld.", en: "Lars didn't feel any of the stress.", tags: ["niets"], visuals: ["👨","😌"] },
          { nl: "Lotte heeft iets vreemds in de sfeer gevoeld.", en: "Lotte felt something strange in the atmosphere.", tags: ["iets"], visuals: ["👩","🤔","🌫️"] }
        ],
        natural: [
          { nl: "Thomas heeft zich nog nooit beter gevoeld, want zijn eerste project is een succes.", en: "Thomas has never felt better, because his first project is a success.", tags: ["want","comparative"], visuals: ["👨","😄","🏆"] },
          { nl: "We hebben de druk gevoeld, maar het team werkte harder dan ooit.", en: "We felt the pressure, but the team worked harder than ever.", tags: ["maar","comparative"], visuals: ["👥","😰","💪"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish heeft iets nats op zijn neus gevoeld.", en: "Krish felt something wet on his nose.", tags: ["iets"], visuals: ["👦","💧","👃"] },
          { nl: "Hanu heeft niets van de prik gevoeld.", en: "Hanu didn't feel anything of the injection.", tags: ["niets"], visuals: ["👦","💉"] }
        ],
        natural: [
          { nl: "Strea heeft zich blijer gevoeld dan ooit, omdat ze een puppy kreeg.", en: "Strea felt happier than ever, because she got a puppy.", tags: ["omdat","comparative"], visuals: ["👧","😄","🐶"] },
          { nl: "Krish heeft de kou gevoeld, dus hij trok zijn dikste trui aan.", en: "Krish felt the cold, so he put on his thickest jumper.", tags: ["dus","comparative"], visuals: ["👦","🥶","🧶"] }
        ]
      }
    },
    pluperfect: {
      office: {
        simple: [
          { nl: "Lotte had iets van spanning in het team gevoeld.", en: "Lotte had felt some tension in the team.", tags: ["iets"], visuals: ["👩","⚡","👥"] },
          { nl: "Niemand had de aardbeving in Brussel gevoeld.", en: "Nobody had felt the earthquake in Brussels.", tags: ["niemand"], visuals: ["🌍","🏙️"] }
        ],
        natural: [
          { nl: "Lars had zich slechter gevoeld, maar na de koffie ging het beter.", en: "Lars had felt worse, but after the coffee things went better.", tags: ["maar","comparative"], visuals: ["👨","🤒","☕","👍"] },
          { nl: "Thomas had de stress gevoeld, omdat de deadline vroeger was dan gepland.", en: "Thomas had felt the stress, because the deadline was earlier than planned.", tags: ["omdat","comparative"], visuals: ["👨","😰","📅"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish had iets in zijn schoen gevoeld.", en: "Krish had felt something in his shoe.", tags: ["iets"], visuals: ["👦","🪨","👟"] },
          { nl: "Strea had hem naast zich gevoeld in het donker.", en: "Strea had felt him next to her in the dark.", tags: ["hem"], visuals: ["👧","👦","🌑"] }
        ],
        natural: [
          { nl: "Hanu had zich sterker gevoeld dan ooit, want hij had goed ontbeten.", en: "Hanu had felt stronger than ever, because he had eaten a good breakfast.", tags: ["want","comparative"], visuals: ["👦","💪","🥣"] },
          { nl: "De kinderen hadden de regen gevoeld, hoewel ze onder de grootste boom stonden.", en: "The children had felt the rain, although they stood under the biggest tree.", tags: ["hoewel","comparative"], visuals: ["👧","👦","🌧️","🌳"] }
        ]
      }
    },
    future: {
      office: {
        simple: [
          { nl: "Thomas zal niets voelen van de verandering.", en: "Thomas won't feel anything of the change.", tags: ["niets"], visuals: ["👨","🔄"] },
          { nl: "Lotte zal zich snel bij ons thuis voelen.", en: "Lotte will soon feel at home with us.", tags: ["ons"], visuals: ["👩","👥","🏠"] }
        ],
        natural: [
          { nl: "Lars zal zich beter voelen, want de grootste bug is eindelijk opgelost.", en: "Lars will feel better, because the biggest bug is finally fixed.", tags: ["want","comparative"], visuals: ["👨","😊","🐛","✅"] },
          { nl: "Het team zal de druk voelen, omdat de klant meer wil dan vorig jaar.", en: "The team will feel the pressure, because the client wants more than last year.", tags: ["omdat","comparative"], visuals: ["👥","😰","🧑‍💼","📈"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish zal zich bij haar veilig voelen.", en: "Krish will feel safe with her.", tags: ["haar"], visuals: ["👦","👧","🛡️"] },
          { nl: "Hanu zal niets voelen van de prik.", en: "Hanu won't feel anything of the injection.", tags: ["niets"], visuals: ["👦","💉"] }
        ],
        natural: [
          { nl: "Strea zal zich beter voelen, omdat oma haar lekkerste soep maakt.", en: "Strea will feel better, because grandma is making her tastiest soup.", tags: ["omdat","comparative"], visuals: ["👧","😊","👵","🍲"] },
          { nl: "Wij zullen de zon voelen, want het wordt de warmste dag van de week.", en: "We will feel the sun, because it will be the warmest day of the week.", tags: ["want","comparative"], visuals: ["👥","☀️","🔥"] }
        ]
      }
    },
    conditional: {
      office: {
        simple: [
          { nl: "Lotte zou zich zonder hem verloren voelen.", en: "Lotte would feel lost without him.", tags: ["hem"], visuals: ["👩","👨","😟"] },
          { nl: "Niemand zou zich hier gestrest voelen.", en: "Nobody would feel stressed here.", tags: ["niemand"], visuals: ["😌","🏢"] }
        ],
        natural: [
          { nl: "Thomas zou zich zekerder voelen, maar hij heeft minder ervaring dan Lars.", en: "Thomas would feel more confident, but he has less experience than Lars.", tags: ["maar","comparative"], visuals: ["👨","💪","👨"] },
          { nl: "Lars zou zich prettiger voelen, omdat het nieuwe kantoor rustiger is.", en: "Lars would feel more comfortable, because the new office is quieter.", tags: ["omdat","comparative"], visuals: ["👨","😊","🏢","🤫"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Strea zou zich bij haar thuis voelen.", en: "Strea would feel at home with her.", tags: ["haar"], visuals: ["👧","👧","🏠"] },
          { nl: "Krish zou niets voelen met dikke handschoenen.", en: "Krish wouldn't feel anything with thick gloves.", tags: ["niets"], visuals: ["👦","🧤"] }
        ],
        natural: [
          { nl: "Hanu zou zich sterker voelen, want hij heeft het grootste ontbijt gegeten.", en: "Hanu would feel stronger, because he has eaten the biggest breakfast.", tags: ["want","comparative"], visuals: ["👦","💪","🥣"] },
          { nl: "Krish zou zich gelukkiger voelen, maar zijn beste vriend is verhuisd.", en: "Krish would feel happier, but his best friend has moved away.", tags: ["maar","comparative"], visuals: ["👦","😢","🚚"] }
        ]
      }
    },
    imperative: {
      office: {
        simple: [
          { nl: "Voel je hier maar thuis, Thomas!", en: "Just make yourself at home here, Thomas!", tags: [], visuals: ["❤️","🏢","👨"] },
          { nl: "Voel eens hoe warm de server is!", en: "Feel how warm the server is!", tags: [], visuals: ["✋","🔥","🖥️"] }
        ],
        natural: [
          { nl: "Voel je thuis, Thomas, want ons team is het gezelligste van Gent.", en: "Make yourself at home, Thomas, because our team is the friendliest in Ghent.", tags: ["want","comparative"], visuals: ["❤️","👨","👥","🏙️"] },
          { nl: "Voel je niet schuldig, Lars, omdat iedereen vandaag trager werkt.", en: "Don't feel guilty, Lars, because everyone is working more slowly today.", tags: ["omdat","comparative"], visuals: ["❤️","👨","🐢"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Voel eens hoe zacht dit konijn is!", en: "Feel how soft this rabbit is!", tags: [], visuals: ["✋","🐰"] },
          { nl: "Voel je maar thuis bij ons!", en: "Just make yourself at home with us!", tags: ["ons"], visuals: ["❤️","🏠","👥"] }
        ],
        natural: [
          { nl: "Voel eens aan het water, want het is warmer dan gisteren.", en: "Feel the water, because it is warmer than yesterday.", tags: ["want","comparative"], visuals: ["✋","💧","☀️"] },
          { nl: "Voel je niet verdrietig, Krish, omdat morgen een leukere dag wordt.", en: "Don't feel sad, Krish, because tomorrow will be a nicer day.", tags: ["omdat","comparative"], visuals: ["❤️","👦","☀️"] }
        ]
      }
    }
  }
};

VERB_EXT["vinden"] = {
  sentences: {
    perfect: {
      office: {
        simple: [
          { nl: "Lars heeft iets interessants in de code gevonden.", en: "Lars has found something interesting in the code.", tags: ["iets"], visuals: ["👨","💡","💻"] },
          { nl: "Thomas heeft niemand voor de stage gevonden.", en: "Thomas hasn't found anyone for the internship.", tags: ["niemand"], visuals: ["👨","🎓"] }
        ],
        natural: [
          { nl: "Lotte heeft de oplossing sneller gevonden dan wij, omdat ze het probleem kende.", en: "Lotte found the solution faster than us, because she knew the problem.", tags: ["omdat","comparative"], visuals: ["👩","💡","⚡","👥"] },
          { nl: "We hebben een groter kantoor gevonden, maar het ligt verder van het station.", en: "We have found a bigger office, but it is further from the station.", tags: ["maar","comparative"], visuals: ["👥","🏢","🚉"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish heeft iets glinsterends in het zand gevonden.", en: "Krish has found something sparkly in the sand.", tags: ["iets"], visuals: ["👦","✨","🏖️"] },
          { nl: "Strea heeft hem achter de boom gevonden.", en: "Strea found him behind the tree.", tags: ["hem"], visuals: ["👧","👦","🌳"] }
        ],
        natural: [
          { nl: "Hanu heeft de grootste schelp gevonden, want hij zocht het langst van allemaal.", en: "Hanu found the biggest shell, because he searched the longest of all.", tags: ["want","comparative"], visuals: ["👦","🐚","🔍"] },
          { nl: "Strea heeft haar knuffel gevonden, dus ze slaapt vannacht rustiger dan gisteren.", en: "Strea has found her cuddly toy, so she will sleep more peacefully tonight than yesterday.", tags: ["dus","comparative"], visuals: ["👧","🧸","😴"] }
        ]
      }
    },
    pluperfect: {
      office: {
        simple: [
          { nl: "Niemand had de fout in het rapport gevonden.", en: "Nobody had found the mistake in the report.", tags: ["niemand"], visuals: ["🔍","📄"] },
          { nl: "Lars had iets vreemds in de logs gevonden.", en: "Lars had found something strange in the logs.", tags: ["iets"], visuals: ["👨","🤔","📜"] }
        ],
        natural: [
          { nl: "Thomas had een betere tool gevonden, maar Lotte wilde de oude houden.", en: "Thomas had found a better tool, but Lotte wanted to keep the old one.", tags: ["maar","comparative"], visuals: ["👨","🛠️","👩"] },
          { nl: "Lars had het document gevonden, terwijl de anderen nog langer in hun mails zochten.", en: "Lars had found the document, while the others kept searching their emails even longer.", tags: ["terwijl","comparative"], visuals: ["👨","📄","👥","📧"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish had iets in de zandbak gevonden.", en: "Krish had found something in the sandpit.", tags: ["iets"], visuals: ["👦","🔍","🏖️"] },
          { nl: "Hanu had haar in de bib gevonden.", en: "Hanu had found her in the library.", tags: ["haar"], visuals: ["👦","👧","📚"] }
        ],
        natural: [
          { nl: "Strea had de schat gevonden, hoewel Hanu de beste kaart had.", en: "Strea had found the treasure, although Hanu had the best map.", tags: ["hoewel","comparative"], visuals: ["👧","💰","👦","🗺️"] },
          { nl: "De kinderen hadden de kat gevonden, want ze zochten beter dan de buren.", en: "The children had found the cat, because they searched better than the neighbours.", tags: ["want","comparative"], visuals: ["👧","👦","🐱","🔍"] }
        ]
      }
    },
    future: {
      office: {
        simple: [
          { nl: "We zullen iemand voor de job vinden.", en: "We will find someone for the job.", tags: ["iemand"], visuals: ["👥","🧑","💼"] },
          { nl: "Lotte zal hem wel in de kantine vinden.", en: "Lotte will surely find him in the canteen.", tags: ["hem"], visuals: ["👩","👨","🍽️"] }
        ],
        natural: [
          { nl: "Thomas zal de bug vinden, want hij is de geduldigste van het team.", en: "Thomas will find the bug, because he is the most patient in the team.", tags: ["want","comparative"], visuals: ["👨","🐛","🧘"] },
          { nl: "Lars zal een goedkopere oplossing vinden, omdat het budget kleiner is.", en: "Lars will find a cheaper solution, because the budget is smaller.", tags: ["omdat","comparative"], visuals: ["👨","💡","💶"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish zal haar bij verstoppertje zeker vinden.", en: "Krish will surely find her at hide-and-seek.", tags: ["haar"], visuals: ["👦","🙈","👧"] },
          { nl: "Strea zal iets moois in het bos vinden.", en: "Strea will find something nice in the forest.", tags: ["iets"], visuals: ["👧","✨","🌲"] }
        ],
        natural: [
          { nl: "Hanu zal de weg vinden, omdat hij het bos beter kent dan wie ook.", en: "Hanu will find the way, because he knows the forest better than anyone.", tags: ["omdat","comparative"], visuals: ["👦","🗺️","🌲"] },
          { nl: "Wij zullen meer paaseieren vinden, want de tuin van oma is groter dan de onze.", en: "We will find more Easter eggs, because grandma's garden is bigger than ours.", tags: ["want","comparative"], visuals: ["👥","🥚","👵","🌳"] }
        ]
      }
    },
    conditional: {
      office: {
        simple: [
          { nl: "Zou iemand een vergaderzaal voor ons vinden?", en: "Would someone find a meeting room for us?", tags: ["iemand","ons"], visuals: ["❓","🧑","🚪","👥"] },
          { nl: "Lars zou niets vinden in die rommelige map.", en: "Lars wouldn't find anything in that messy folder.", tags: ["niets"], visuals: ["👨","📁"] }
        ],
        natural: [
          { nl: "Thomas zou sneller werk vinden, maar hij wil liever in Gent blijven.", en: "Thomas would find work faster, but he would rather stay in Ghent.", tags: ["maar","comparative"], visuals: ["👨","💼","🏙️"] },
          { nl: "Lotte zou een betere kandidaat vinden, hoewel de tijd korter is dan gehoopt.", en: "Lotte would find a better candidate, although the time is shorter than hoped.", tags: ["hoewel","comparative"], visuals: ["👩","🧑","⏰"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Krish zou hem nooit in het maïsveld vinden.", en: "Krish would never find him in the cornfield.", tags: ["hem"], visuals: ["👦","👦","🌽"] },
          { nl: "Zou iemand mijn verloren knikker vinden?", en: "Would anyone find my lost marble?", tags: ["iemand"], visuals: ["❓","🧑","⚪"] }
        ],
        natural: [
          { nl: "Strea zou de sleutel vinden, want zij heeft de scherpste ogen van de klas.", en: "Strea would find the key, because she has the sharpest eyes in the class.", tags: ["want","comparative"], visuals: ["👧","🔑","👀"] },
          { nl: "Hanu zou de bal vinden, maar het gras is hoger dan hij.", en: "Hanu would find the ball, but the grass is taller than he is.", tags: ["maar","comparative"], visuals: ["👦","⚽","🌾"] }
        ]
      }
    },
    imperative: {
      office: {
        simple: [
          { nl: "Vind iemand die de demo kan doen!", en: "Find someone who can do the demo!", tags: ["iemand"], visuals: ["🔍","🧑","🖥️"] },
          { nl: "Vind de fout en los hem op!", en: "Find the mistake and fix it!", tags: ["hem"], visuals: ["🔍","🐛","🛠️"] }
        ],
        natural: [
          { nl: "Vind een snellere oplossing, want de klant wacht al twee weken.", en: "Find a faster solution, because the client has been waiting for two weeks.", tags: ["want","comparative"], visuals: ["🔍","⚡","🧑‍💼","📅"] },
          { nl: "Vind de oorzaak van de bug, omdat het probleem anders groter wordt.", en: "Find the cause of the bug, because otherwise the problem gets bigger.", tags: ["omdat","comparative"], visuals: ["🔍","🐛","📈"] }
        ]
      },
      kids: {
        simple: [
          { nl: "Vind de vijf verschillen in de tekening!", en: "Find the five differences in the drawing!", tags: [], visuals: ["🔍","5️⃣","🎨"] },
          { nl: "Vind hem voordat het donker wordt!", en: "Find him before it gets dark!", tags: ["hem"], visuals: ["🔍","👦","🌑"] }
        ],
        natural: [
          { nl: "Vind de verstopte eieren, want wie de meeste heeft, wint een prijs.", en: "Find the hidden eggs, because whoever has the most wins a prize.", tags: ["want","comparative"], visuals: ["🔍","🥚","🏆"] },
          { nl: "Vind de kortste weg naar huis, omdat het al donker wordt.", en: "Find the shortest way home, because it is already getting dark.", tags: ["omdat","comparative"], visuals: ["🔍","🛤️","🏠","🌑"] }
        ]
      }
    }
  }
};
