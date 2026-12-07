// newverbs_1.js: 15 complete NEW verbs (Movement, Daily Life, Position & Staying, Perception & Thinking)
// Each batch below is its own concat statement, so the file stays valid if a batch is edited.

// ─── Batch 1: aankomen, eten ───
window.NEW_VERBS = (window.NEW_VERBS || []).concat([
  // ─── aankomen ───
  {
    cat: "Movement", en: "to arrive", nl: "aankomen", emoji: "🛬",
    ik: "kom aan", jij: "komt aan", hij: "komt aan", pastIk: "kwam aan", pastRest: "kwamen aan",
    participle: "aangekomen", aux: "zijn", pp: "—", pp2: "—",
    sentences: {
      infinitive: {
        office: {
          simple: [
            { nl: "Zij komen samen met hem aan in Gent.", en: "They arrive in Ghent together with him.", tags: ["hem"], visuals: ["👥","👨","🏙️"] },
            { nl: "We willen vóór iedereen op kantoor aankomen.", en: "We want to arrive at the office before everyone.", tags: ["iedereen"], visuals: ["👥","🏢","⏰"] }
          ],
          natural: [
            { nl: "Wij komen vandaag vroeger aan dan Lotte, omdat de trein uit Antwerpen sneller reed.", en: "We arrive earlier than Lotte today, because the train from Antwerp went faster.", tags: ["omdat","comparative"], visuals: ["👥","⏰","👩","🚆"] },
            { nl: "Jullie moeten vroeger aankomen dan de klant, want hij wil meteen beginnen.", en: "You all have to arrive earlier than the client, because he wants to start right away.", tags: ["want","comparative"], visuals: ["👥","⏰","🤝"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij komen straks met haar aan bij oma.", en: "We arrive at grandma's with her shortly.", tags: ["haar"], visuals: ["👥","👧","👵"] },
            { nl: "Zij komen met iets lekkers voor de juf aan.", en: "They arrive with something tasty for the teacher.", tags: ["iets"], visuals: ["👥","🍪","👩‍🏫"] }
          ],
          natural: [
            { nl: "Krish en Strea komen sneller aan dan Hanu, omdat ze de korte weg nemen.", en: "Krish and Strea arrive faster than Hanu, because they take the short way.", tags: ["omdat","comparative"], visuals: ["👦","👧","⚡","🛤️"] },
            { nl: "Wij komen later aan dan gisteren, want de bus naar het dorp was trager.", en: "We arrive later than yesterday, because the bus to the village was slower.", tags: ["want","comparative"], visuals: ["👥","⏰","🚌","🏘️"] }
          ]
        }
      },
      ik_pres: {
        office: {
          simple: [
            { nl: "Ik kom aan en ik bel hem meteen.", en: "I arrive and I call him right away.", tags: ["hem"], visuals: ["👨","🛬","📞"] },
            { nl: "Ik kom vandaag samen met haar aan.", en: "I am arriving together with her today.", tags: ["haar"], visuals: ["👨","👩","🛬"] }
          ],
          natural: [
            { nl: "Ik kom vandaag later aan dan gepland, omdat er een file op de E40 staat.", en: "I am arriving later than planned today, because there is a traffic jam on the E40.", tags: ["omdat","comparative"], visuals: ["👨","⏰","🚗","🛣️"] },
            { nl: "Ik kom meestal vroeger aan dan Thomas, maar vandaag ben ik de laatste.", en: "I usually arrive earlier than Thomas, but today I am the last one.", tags: ["maar","comparative"], visuals: ["👨","⏰","👨","🐢"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik kom aan en ik zie hem al.", en: "I arrive and I already see him.", tags: ["hem"], visuals: ["👦","🛬","👀"] },
            { nl: "Ik kom bij oma aan met iets lekkers.", en: "I arrive at grandma's with something tasty.", tags: ["iets"], visuals: ["👦","👵","🍰"] }
          ],
          natural: [
            { nl: "Ik kom altijd sneller aan dan Strea, want ik fiets het hardst van iedereen.", en: "I always arrive faster than Strea, because I cycle the fastest of everyone.", tags: ["want","comparative"], visuals: ["👦","⚡","👧","🚲"] },
            { nl: "Ik kom later aan dan Krish, omdat ik eerst mijn jas moet zoeken.", en: "I arrive later than Krish, because I first have to look for my coat.", tags: ["omdat","comparative"], visuals: ["👦","⏰","🧥","🔍"] }
          ]
        }
      },
      jij_pres: {
        office: {
          simple: [
            { nl: "Kom jij morgen samen met hem aan?", en: "Are you arriving together with him tomorrow?", tags: ["hem"], visuals: ["👤","👨","❓"] },
            { nl: "Jij komt aan en Lotte haalt je op.", en: "You arrive and Lotte picks you up.", tags: ["je"], visuals: ["👤","🛬","👩","🚗"] }
          ],
          natural: [
            { nl: "Kom jij vroeger aan dan Lars, want hij heeft de sleutel van het kantoor?", en: "Are you arriving earlier than Lars, because he has the key to the office?", tags: ["want","comparative"], visuals: ["👤","⏰","👨","🔑"] },
            { nl: "Jij komt later aan dan de anderen, dus wij beginnen de demo zonder jou.", en: "You are arriving later than the others, so we start the demo without you.", tags: ["dus","comparative","jou"], visuals: ["👤","⏰","👥","💻"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Kom jij straks samen met haar aan?", en: "Are you arriving together with her later?", tags: ["haar"], visuals: ["👤","👧","❓"] },
            { nl: "Jij komt aan en Hanu zwaait naar je.", en: "You arrive and Hanu waves at you.", tags: ["je"], visuals: ["👤","🛬","👦","👋"] }
          ],
          natural: [
            { nl: "Jij komt altijd vroeger aan dan ik, omdat jij dichter bij school woont.", en: "You always arrive earlier than me, because you live closer to school.", tags: ["omdat","comparative"], visuals: ["👤","⏰","🏠","🏫"] },
            { nl: "Jij komt later aan dan Strea, maar ze is toch niet boos.", en: "You arrive later than Strea, but she isn't angry anyway.", tags: ["maar","comparative"], visuals: ["👤","⏰","👧","😊"] }
          ]
        }
      },
      hij_pres: {
        office: {
          simple: [
            { nl: "Lars komt aan en Lotte begroet hem.", en: "Lars arrives and Lotte greets him.", tags: ["hem"], visuals: ["👨","🛬","👩","👋"] },
            { nl: "Thomas komt vandaag met iemand van de klant aan.", en: "Thomas arrives today with someone from the client.", tags: ["iemand"], visuals: ["👨","🙋","🤝"] }
          ],
          natural: [
            { nl: "Lotte komt vroeger aan dan haar team, omdat ze de vergaderzaal wil klaarzetten.", en: "Lotte arrives earlier than her team, because she wants to set up the meeting room.", tags: ["omdat","comparative"], visuals: ["👩","⏰","👥","🪑"] },
            { nl: "Het pakket komt later aan dan verwacht, dus Thomas belt de koerier opnieuw.", en: "The parcel arrives later than expected, so Thomas calls the courier again.", tags: ["dus","comparative"], visuals: ["📦","⏰","👨","📞"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Hanu komt aan en iedereen juicht voor hem.", en: "Hanu arrives and everyone cheers for him.", tags: ["hem"], visuals: ["👦","🛬","👥","🎉"] },
            { nl: "Strea komt met iets moois aan op school.", en: "Strea arrives at school with something pretty.", tags: ["iets"], visuals: ["👧","🎁","🏫"] }
          ],
          natural: [
            { nl: "Krish komt het snelst aan van iedereen, want hij rent de hele weg.", en: "Krish arrives the fastest of everyone, because he runs the whole way.", tags: ["want","comparative"], visuals: ["👦","⚡","👥","🏃"] },
            { nl: "De bus komt later aan dan gisteren, dus de kinderen wachten in de regen.", en: "The bus arrives later than yesterday, so the children wait in the rain.", tags: ["dus","comparative"], visuals: ["🚌","⏰","👥","🌧️"] }
          ]
        }
      },
      ik_past: {
        office: {
          simple: [
            { nl: "Ik kwam aan en niemand was op kantoor.", en: "I arrived and nobody was at the office.", tags: ["niemand"], visuals: ["👨","🛬","🏢"] },
            { nl: "Ik kwam gisteren met hem aan in Brussel.", en: "I arrived in Brussels with him yesterday.", tags: ["hem"], visuals: ["👨","👨","🏙️"] }
          ],
          natural: [
            { nl: "Ik kwam gisteren later aan dan Lotte, omdat mijn trein in Mechelen stilstond.", en: "I arrived later than Lotte yesterday, because my train stood still in Mechelen.", tags: ["omdat","comparative"], visuals: ["👨","⏰","👩","🚆"] },
            { nl: "Ik kwam vroeger aan dan gepland, dus ik dronk eerst rustig een koffie.", en: "I arrived earlier than planned, so I first had a coffee in peace.", tags: ["dus","comparative"], visuals: ["👨","⏰","☕"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik kwam aan en ik zag haar meteen.", en: "I arrived and I saw her right away.", tags: ["haar"], visuals: ["👦","🛬","👀","👧"] },
            { nl: "Ik kwam gisteren met iets moois thuis aan.", en: "Yesterday I arrived home with something pretty.", tags: ["iets"], visuals: ["👦","🎁","🏠"] }
          ],
          natural: [
            { nl: "Ik kwam sneller aan dan Hanu, maar hij droeg wel de zwaarste tas.", en: "I arrived faster than Hanu, but he did carry the heaviest bag.", tags: ["maar","comparative"], visuals: ["👦","⚡","👦","🎒"] },
            { nl: "Ik kwam later aan dan Krish, omdat ik onderweg een kat wilde aaien.", en: "I arrived later than Krish, because I wanted to pet a cat on the way.", tags: ["omdat","comparative"], visuals: ["👧","⏰","👦","🐈"] }
          ]
        }
      },
      rest_past: {
        office: {
          simple: [
            { nl: "Wij kwamen aan en Lotte wachtte op ons.", en: "We arrived and Lotte was waiting for us.", tags: ["ons"], visuals: ["👥","🛬","👩","⏳"] },
            { nl: "Lars en Thomas kwamen samen met haar aan.", en: "Lars and Thomas arrived together with her.", tags: ["haar"], visuals: ["👨","👨","👩"] }
          ],
          natural: [
            { nl: "De klanten kwamen vroeger aan dan verwacht, dus Thomas zette snel extra koffie.", en: "The clients arrived earlier than expected, so Thomas quickly made extra coffee.", tags: ["dus","comparative"], visuals: ["👥","⏰","👨","☕"] },
            { nl: "Wij kwamen later aan dan Lars, omdat wij de trein van halfnegen misten.", en: "We arrived later than Lars, because we missed the half past eight train.", tags: ["omdat","comparative"], visuals: ["👥","⏰","👨","🚆"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij kwamen aan en oma knuffelde ons.", en: "We arrived and grandma hugged us.", tags: ["ons"], visuals: ["👥","🛬","👵","🤗"] },
            { nl: "Zij kwamen met iets lekkers aan bij oma.", en: "They arrived at grandma's with something tasty.", tags: ["iets"], visuals: ["👥","🍪","👵"] }
          ],
          natural: [
            { nl: "Krish en Hanu kwamen sneller aan dan Strea, want zij liep wat trager.", en: "Krish and Hanu arrived faster than Strea, because she walked a bit slower.", tags: ["want","comparative"], visuals: ["👦","👦","⚡","👧"] },
            { nl: "Wij kwamen later aan dan de juf, hoewel we heel vroeg vertrokken waren.", en: "We arrived later than the teacher, although we had left very early.", tags: ["hoewel","comparative"], visuals: ["👥","⏰","👩‍🏫","🌅"] }
          ]
        }
      },
      participle: {
        office: {
          simple: [
            { nl: "Is het pakket al bij hem aangekomen?", en: "Has the parcel already arrived at his place?", tags: ["hem"], visuals: ["📦","👨","❓"] },
            { nl: "Er is nog niemand op kantoor aangekomen.", en: "Nobody has arrived at the office yet.", tags: ["niemand"], visuals: ["🏢","🛬"] }
          ],
          natural: [
            { nl: "Thomas is later aangekomen dan Lars, omdat hij zijn laptop thuis was vergeten.", en: "Thomas arrived later than Lars, because he had forgotten his laptop at home.", tags: ["omdat","comparative"], visuals: ["👨","⏰","👨","💻","🏠"] },
            { nl: "De nieuwe server is sneller aangekomen dan verwacht, dus we installeren hem vandaag.", en: "The new server arrived faster than expected, so we are installing it today.", tags: ["dus","comparative","hem"], visuals: ["🖥️","⚡","👥","🔧"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Is de brief van oma al bij ons aangekomen?", en: "Has grandma's letter already arrived at our place?", tags: ["ons"], visuals: ["✉️","👵","🏠","❓"] },
            { nl: "Er is nog niemand op het feest aangekomen.", en: "Nobody has arrived at the party yet.", tags: ["niemand"], visuals: ["🎉","🛬"] }
          ],
          natural: [
            { nl: "Hanu is het eerst aangekomen, want hij is de snelste loper van de klas.", en: "Hanu arrived first, because he is the fastest runner in the class.", tags: ["want","comparative"], visuals: ["👦","🥇","🏃","🏫"] },
            { nl: "Strea is later aangekomen dan Krish, maar ze heeft wel taart meegebracht.", en: "Strea arrived later than Krish, but she did bring cake.", tags: ["maar","comparative"], visuals: ["👧","⏰","👦","🍰"] }
          ]
        }
      },
      perfect: {
        office: {
          simple: [
            { nl: "Lotte is aangekomen en wacht op ons.", en: "Lotte has arrived and is waiting for us.", tags: ["ons"], visuals: ["👩","🛬","⏳","👥"] },
            { nl: "Is iemand van het team al aangekomen?", en: "Has anyone from the team arrived yet?", tags: ["iemand"], visuals: ["🙋","👥","❓"] }
          ],
          natural: [
            { nl: "We zijn vroeger aangekomen dan de klant, dus we konden alles rustig voorbereiden.", en: "We arrived earlier than the client, so we could prepare everything calmly.", tags: ["dus","comparative"], visuals: ["👥","⏰","🤝","📋"] },
            { nl: "Lars is vandaag later aangekomen dan ooit, omdat zijn fiets een lekke band had.", en: "Lars arrived later than ever today, because his bike had a flat tyre.", tags: ["omdat","comparative"], visuals: ["👨","⏰","🚲","🛞"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Hanu is aangekomen en hij helpt ons.", en: "Hanu has arrived and he helps us.", tags: ["ons"], visuals: ["👦","🛬","🤝","👥"] },
            { nl: "Is iemand van de klas al aangekomen?", en: "Has anyone from the class arrived yet?", tags: ["iemand"], visuals: ["🙋","🏫","❓"] }
          ],
          natural: [
            { nl: "Wij zijn sneller aangekomen dan jullie, want papa kende een kortere weg.", en: "We arrived faster than you, because dad knew a shorter way.", tags: ["want","comparative"], visuals: ["👥","⚡","👨","🛤️"] },
            { nl: "Strea is later aangekomen dan haar vriendinnen, omdat ze haar fiets moest oppompen.", en: "Strea arrived later than her friends, because she had to pump up her bike tyres.", tags: ["omdat","comparative"], visuals: ["👧","⏰","👭","🚲"] }
          ]
        }
      },
      pluperfect: {
        office: {
          simple: [
            { nl: "Lotte was al aangekomen toen we haar belden.", en: "Lotte had already arrived when we called her.", tags: ["haar"], visuals: ["👩","🛬","👥","📞"] },
            { nl: "Niemand was om acht uur op kantoor aangekomen.", en: "Nobody had arrived at the office at eight o'clock.", tags: ["niemand"], visuals: ["🕗","🏢"] }
          ],
          natural: [
            { nl: "Thomas was vroeger aangekomen dan wij, dus hij had de beamer al klaargezet.", en: "Thomas had arrived earlier than us, so he had already set up the projector.", tags: ["dus","comparative"], visuals: ["👨","⏰","👥","📽️"] },
            { nl: "De klant was later aangekomen dan gepland, omdat zijn vlucht vertraging had gehad.", en: "The client had arrived later than planned, because his flight had been delayed.", tags: ["omdat","comparative"], visuals: ["🤝","⏰","✈️"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Oma was al aangekomen toen wij haar zagen.", en: "Grandma had already arrived when we saw her.", tags: ["haar"], visuals: ["👵","🛬","👥","👀"] },
            { nl: "Niemand was nog aangekomen op het schoolplein.", en: "Nobody had arrived at the playground yet.", tags: ["niemand"], visuals: ["🏫","🛬"] }
          ],
          natural: [
            { nl: "Krish was eerder aangekomen dan Strea, maar hij had zijn boterhammen vergeten.", en: "Krish had arrived earlier than Strea, but he had forgotten his sandwiches.", tags: ["maar","comparative"], visuals: ["👦","⏰","👧","🥪"] },
            { nl: "Hanu was het snelst aangekomen, omdat hij over de beek was gesprongen.", en: "Hanu had arrived the fastest, because he had jumped over the stream.", tags: ["omdat","comparative"], visuals: ["👦","⚡","🏞️","🦘"] }
          ]
        }
      },
      future: {
        office: {
          simple: [
            { nl: "Ik zal morgen samen met haar aankomen.", en: "I will arrive together with her tomorrow.", tags: ["haar"], visuals: ["👨","👩","🛬"] },
            { nl: "Wanneer zal het pakket bij hem aankomen?", en: "When will the parcel arrive at his place?", tags: ["hem"], visuals: ["❓","📦","👨"] }
          ],
          natural: [
            { nl: "De trein zal later aankomen dan gepland, dus de vergadering begint om tien uur.", en: "The train will arrive later than planned, so the meeting starts at ten o'clock.", tags: ["dus","comparative"], visuals: ["🚆","⏰","📅","🕙"] },
            { nl: "Lars zal vroeger aankomen dan Thomas, omdat hij met de auto komt.", en: "Lars will arrive earlier than Thomas, because he is coming by car.", tags: ["omdat","comparative"], visuals: ["👨","⏰","👨","🚗"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Oma zal morgen met iets lekkers aankomen.", en: "Grandma will arrive tomorrow with something tasty.", tags: ["iets"], visuals: ["👵","🍰","🛬"] },
            { nl: "Wanneer zal de brief bij ons aankomen?", en: "When will the letter arrive at our place?", tags: ["ons"], visuals: ["❓","✉️","🏠"] }
          ],
          natural: [
            { nl: "Wij zullen sneller aankomen dan de bus, want we nemen de kortste weg.", en: "We will arrive faster than the bus, because we take the shortest way.", tags: ["want","comparative"], visuals: ["👥","⚡","🚌","🛤️"] },
            { nl: "Strea zal later aankomen dan Krish, omdat ze eerst naar de bakker gaat.", en: "Strea will arrive later than Krish, because she is going to the baker's first.", tags: ["omdat","comparative"], visuals: ["👧","⏰","👦","🥖"] }
          ]
        }
      },
      conditional: {
        office: {
          simple: [
            { nl: "Ik zou graag op tijd bij hem aankomen.", en: "I would like to arrive at his place on time.", tags: ["hem"], visuals: ["👨","⏰","👨"] },
            { nl: "Zou iemand vandaag nog op kantoor aankomen?", en: "Would anyone still arrive at the office today?", tags: ["iemand"], visuals: ["🙋","🏢","❓"] }
          ],
          natural: [
            { nl: "Ik zou vroeger aankomen dan Lars, maar mijn trein heeft weer vertraging.", en: "I would arrive earlier than Lars, but my train is delayed again.", tags: ["maar","comparative"], visuals: ["👨","⏰","👨","🚆"] },
            { nl: "We zouden sneller aankomen met de trein, omdat de snelweg altijd vol staat.", en: "We would arrive faster by train, because the motorway is always packed.", tags: ["omdat","comparative"], visuals: ["👥","⚡","🚆","🛣️"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zou graag samen met haar aankomen.", en: "I would like to arrive together with her.", tags: ["haar"], visuals: ["👦","👧","🛬"] },
            { nl: "Zou iemand van de klas te laat aankomen?", en: "Would anyone from the class arrive too late?", tags: ["iemand"], visuals: ["🙋","🏫","⏰","❓"] }
          ],
          natural: [
            { nl: "Hanu zou sneller aankomen dan iedereen, want hij is de sterkste fietser.", en: "Hanu would arrive faster than everyone, because he is the strongest cyclist.", tags: ["want","comparative"], visuals: ["👦","⚡","👥","🚲"] },
            { nl: "We zouden later aankomen dan gepland, dus Krish belt de juf even op.", en: "We would arrive later than planned, so Krish quickly calls the teacher.", tags: ["dus","comparative"], visuals: ["👥","⏰","👦","📞"] }
          ]
        }
      },
      imperative: {
        office: {
          simple: [
            { nl: "Kom veilig aan en stuur me een bericht!", en: "Arrive safely and send me a message!", tags: ["me"], visuals: ["🛬","✅","📱"] },
            { nl: "Kom morgen op tijd aan, iemand wacht op je!", en: "Arrive on time tomorrow, someone is waiting for you!", tags: ["iemand"], visuals: ["⏰","🙋","⏳"] }
          ],
          natural: [
            { nl: "Kom liever vroeger aan dan Lotte, want zij begint de meeting altijd stipt.", en: "Better arrive earlier than Lotte, because she always starts the meeting on the dot.", tags: ["want","comparative"], visuals: ["⏰","👩","📅"] },
            { nl: "Kom morgen wat later aan, omdat de vergaderzaal pas om tien uur vrij is.", en: "Arrive a bit later tomorrow, because the meeting room is only free at ten.", tags: ["omdat","comparative"], visuals: ["⏰","🚪","🕙"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Kom veilig aan en geef haar een knuffel!", en: "Arrive safely and give her a hug!", tags: ["haar"], visuals: ["🛬","✅","🤗"] },
            { nl: "Kom op tijd aan, de juf wacht op ons!", en: "Arrive on time, the teacher is waiting for us!", tags: ["ons"], visuals: ["⏰","👩‍🏫","⏳"] }
          ],
          natural: [
            { nl: "Kom vroeger aan dan gisteren, want de schoolreis vertrekt om acht uur.", en: "Arrive earlier than yesterday, because the school trip leaves at eight o'clock.", tags: ["want","comparative"], visuals: ["⏰","🚌","🕗"] },
            { nl: "Kom maar wat later aan, omdat de taart nog niet helemaal klaar is.", en: "Just arrive a bit later, because the cake isn't completely ready yet.", tags: ["omdat","comparative"], visuals: ["⏰","🍰","👩‍🍳"] }
          ]
        }
      },
      passive_pres: { office: { simple: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }], natural: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }] }, kids: { simple: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }], natural: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }] } },
      passive_past: { office: { simple: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }], natural: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }] }, kids: { simple: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }], natural: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }] } }
    }
  },

  // ─── eten ───
  {
    cat: "Daily Life", en: "to eat", nl: "eten", emoji: "🍽️",
    ik: "eet", jij: "eet", hij: "eet", pastIk: "at", pastRest: "aten",
    participle: "gegeten", aux: "hebben", pp: "wordt gegeten", pp2: "werd gegeten",
    sentences: {
      infinitive: {
        office: {
          simple: [
            { nl: "Wij eten vanmiddag samen met hem in de kantine.", en: "We are eating together with him in the canteen this afternoon.", tags: ["hem"], visuals: ["👥","👨","🍽️"] },
            { nl: "Lotte wil iets lichts eten voor de vergadering.", en: "Lotte wants to eat something light before the meeting.", tags: ["iets"], visuals: ["👩","🥗","📅"] }
          ],
          natural: [
            { nl: "Wij eten liever vroeger dan Thomas, omdat de kantine om één uur vol zit.", en: "We prefer to eat earlier than Thomas, because the canteen is full at one o'clock.", tags: ["omdat","comparative"], visuals: ["👥","⏰","👨","🍽️"] },
            { nl: "Zij eten vandaag sneller dan normaal, want om twee uur begint de demo.", en: "They are eating faster than usual today, because the demo starts at two o'clock.", tags: ["want","comparative"], visuals: ["👥","⚡","🕑","💻"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij eten vanavond pannenkoeken met haar.", en: "We are eating pancakes with her tonight.", tags: ["haar"], visuals: ["👥","🥞","👵"] },
            { nl: "Krish wil iets zoets eten na school.", en: "Krish wants to eat something sweet after school.", tags: ["iets"], visuals: ["👦","🍬","🏫"] }
          ],
          natural: [
            { nl: "Wij eten liever frietjes dan spruitjes, maar mama zegt dat groenten gezonder zijn.", en: "We prefer eating fries to sprouts, but mum says vegetables are healthier.", tags: ["maar","comparative"], visuals: ["👥","🍟","🥬","👩"] },
            { nl: "Zij eten trager dan Hanu, want hij heeft na het voetbal de grootste honger.", en: "They eat slower than Hanu, because he is the hungriest after football.", tags: ["want","comparative"], visuals: ["👥","🐢","👦","⚽"] }
          ]
        }
      },
      ik_pres: {
        office: {
          simple: [
            { nl: "Ik eet vandaag niets voor de vergadering.", en: "I am eating nothing before the meeting today.", tags: ["niets"], visuals: ["👨","🍽️","📅"] },
            { nl: "Ik eet mijn boterham samen met haar.", en: "I eat my sandwich together with her.", tags: ["haar"], visuals: ["👨","🥪","👩"] }
          ],
          natural: [
            { nl: "Ik eet 's middags meestal later dan Lars, omdat ik eerst mijn mails beantwoord.", en: "I usually eat later than Lars at noon, because I answer my emails first.", tags: ["omdat","comparative"], visuals: ["👨","⏰","👨","📧"] },
            { nl: "Ik eet vandaag gezonder dan gisteren, want ik neem een salade in plaats van friet.", en: "I am eating healthier than yesterday, because I am having a salad instead of fries.", tags: ["want","comparative"], visuals: ["👨","🥗","🍟"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik eet mijn appel samen met hem.", en: "I eat my apple together with him.", tags: ["hem"], visuals: ["👧","🍎","👦"] },
            { nl: "Ik eet niets meer, mijn buik zit vol.", en: "I am not eating anything else, my tummy is full.", tags: ["niets"], visuals: ["👦","🍽️","🤰"] }
          ],
          natural: [
            { nl: "Ik eet sneller dan Strea, maar ik krijg daarna wel buikpijn.", en: "I eat faster than Strea, but I do get a tummy ache afterwards.", tags: ["maar","comparative"], visuals: ["👦","⚡","👧","🤢"] },
            { nl: "Ik eet het liefst spaghetti, omdat oma de lekkerste saus van het dorp maakt.", en: "I like eating spaghetti best, because grandma makes the tastiest sauce in the village.", tags: ["omdat","comparative"], visuals: ["👦","🍝","👵","🏘️"] }
          ]
        }
      },
      jij_pres: {
        office: {
          simple: [
            { nl: "Eet jij vandaag iets in de kantine?", en: "Are you eating something in the canteen today?", tags: ["iets"], visuals: ["👤","🍽️","❓"] },
            { nl: "Jij eet altijd met hem aan je bureau.", en: "You always eat with him at your desk.", tags: ["hem"], visuals: ["👤","👨","🖥️"] }
          ],
          natural: [
            { nl: "Eet jij vandaag later dan wij, want je hebt om twaalf uur een call?", en: "Are you eating later than us today, because you have a call at twelve?", tags: ["want","comparative"], visuals: ["👤","⏰","👥","📞"] },
            { nl: "Jij eet gezonder dan Thomas, omdat jij elke dag een lunchbox meebrengt.", en: "You eat healthier than Thomas, because you bring a lunchbox every day.", tags: ["omdat","comparative"], visuals: ["👤","🥗","👨","🍱"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Eet jij je boterham samen met haar?", en: "Do you eat your sandwich together with her?", tags: ["haar"], visuals: ["👤","🥪","👧","❓"] },
            { nl: "Jij eet nooit iets met spinazie.", en: "You never eat anything with spinach.", tags: ["iets"], visuals: ["👤","🥬"] }
          ],
          natural: [
            { nl: "Eet jij meer groenten dan Krish, want jij wilt sterker worden dan Hanu?", en: "Do you eat more vegetables than Krish, because you want to get stronger than Hanu?", tags: ["want","comparative"], visuals: ["👤","🥦","👦","💪"] },
            { nl: "Jij eet trager dan iedereen, maar je geniet wel het meest van je eten.", en: "You eat slower than everyone, but you enjoy your food the most.", tags: ["maar","comparative"], visuals: ["👤","🐢","👥","😋"] }
          ]
        }
      },
      hij_pres: {
        office: {
          simple: [
            { nl: "Lars eet elke vrijdag frietjes met hem.", en: "Lars eats fries with him every Friday.", tags: ["hem"], visuals: ["👨","📅","🍟","👨"] },
            { nl: "Thomas eet vandaag niets voor zijn presentatie.", en: "Thomas is eating nothing before his presentation today.", tags: ["niets"], visuals: ["👨","🍽️","📊"] }
          ],
          natural: [
            { nl: "Lotte eet meestal vroeger dan het team, omdat ze om één uur vergadert.", en: "Lotte usually eats earlier than the team, because she has a meeting at one.", tags: ["omdat","comparative"], visuals: ["👩","⏰","👥","📅"] },
            { nl: "Thomas eet meer dan Lars, maar hij blijft toch de slankste van het kantoor.", en: "Thomas eats more than Lars, but he still stays the slimmest in the office.", tags: ["maar","comparative"], visuals: ["👨","🍔","👨","🏢"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Hanu eet een banaan samen met haar.", en: "Hanu eats a banana together with her.", tags: ["haar"], visuals: ["👦","🍌","👧"] },
            { nl: "Strea eet niets als er champignons in zitten.", en: "Strea eats nothing if there are mushrooms in it.", tags: ["niets"], visuals: ["👧","🍄"] }
          ],
          natural: [
            { nl: "Hanu eet het meest van iedereen, want hij speelt de hele dag buiten.", en: "Hanu eats the most of everyone, because he plays outside all day.", tags: ["want","comparative"], visuals: ["👦","🍽️","👥","🌳"] },
            { nl: "Krish eet trager dan Strea, dus zij wacht op hem bij de schommel.", en: "Krish eats slower than Strea, so she waits for him at the swing.", tags: ["dus","comparative","hem"], visuals: ["👦","🐢","👧","🛝"] }
          ]
        }
      },
      ik_past: {
        office: {
          simple: [
            { nl: "Ik at gisteren met hem in Antwerpen.", en: "I ate with him in Antwerp yesterday.", tags: ["hem"], visuals: ["👨","👨","🍽️","🏙️"] },
            { nl: "Ik at vanmorgen niets voor mijn presentatie.", en: "I ate nothing this morning before my presentation.", tags: ["niets"], visuals: ["👨","🌅","📊"] }
          ],
          natural: [
            { nl: "Ik at gisteren later dan normaal, omdat de vergadering met de klant uitliep.", en: "I ate later than usual yesterday, because the meeting with the client ran over.", tags: ["omdat","comparative"], visuals: ["👨","⏰","📅","🤝"] },
            { nl: "Ik at vorige week de beste wafel ooit, maar die was ook de duurste.", en: "Last week I ate the best waffle ever, but it was also the most expensive.", tags: ["maar","comparative"], visuals: ["👨","🧇","💶"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik at een ijsje samen met haar.", en: "I ate an ice cream together with her.", tags: ["haar"], visuals: ["👦","🍦","👧"] },
            { nl: "Ik at gisteren niets van de spruitjes.", en: "Yesterday I ate none of the sprouts.", tags: ["niets"], visuals: ["👧","🥬"] }
          ],
          natural: [
            { nl: "Ik at gisteren meer pannenkoeken dan Hanu, maar daarna had ik buikpijn.", en: "Yesterday I ate more pancakes than Hanu, but afterwards I had a tummy ache.", tags: ["maar","comparative"], visuals: ["👦","🥞","👦","🤢"] },
            { nl: "Ik at sneller dan Krish, want ik wilde als eerste buiten spelen.", en: "I ate faster than Krish, because I wanted to be the first to play outside.", tags: ["want","comparative"], visuals: ["👧","⚡","👦","🌳"] }
          ]
        }
      },
      rest_past: {
        office: {
          simple: [
            { nl: "Wij aten gisteren sushi met haar in Gent.", en: "We ate sushi with her in Ghent yesterday.", tags: ["haar"], visuals: ["👥","🍣","👩","🏙️"] },
            { nl: "Zij aten niets tijdens de lange vergadering.", en: "They ate nothing during the long meeting.", tags: ["niets"], visuals: ["👥","📅","⏳"] }
          ],
          natural: [
            { nl: "Wij aten vroeger dan gisteren, omdat de klant om één uur langskwam.", en: "We ate earlier than yesterday, because the client came by at one o'clock.", tags: ["omdat","comparative"], visuals: ["👥","⏰","🤝","🕐"] },
            { nl: "Lars en Thomas aten meer dan Lotte, dus zij betaalde de kleinste rekening.", en: "Lars and Thomas ate more than Lotte, so she paid the smallest bill.", tags: ["dus","comparative"], visuals: ["👨","👨","🍔","👩","🧾"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij aten gisteren soep bij hem thuis.", en: "We ate soup at his house yesterday.", tags: ["hem"], visuals: ["👥","🍲","🏠"] },
            { nl: "Jullie aten niets van de taart.", en: "You all ate none of the cake.", tags: ["niets"], visuals: ["👥","🍰"] }
          ],
          natural: [
            { nl: "Krish en Strea aten trager dan Hanu, want zij praatten de hele tijd.", en: "Krish and Strea ate slower than Hanu, because they talked the whole time.", tags: ["want","comparative"], visuals: ["👦","👧","🐢","👦","💬"] },
            { nl: "Wij aten gisteren de lekkerste frietjes, hoewel het kraam het kleinste van de kermis was.", en: "Yesterday we ate the tastiest fries, although the stall was the smallest at the fair.", tags: ["hoewel","comparative"], visuals: ["👥","🍟","🎡"] }
          ]
        }
      },
      participle: {
        office: {
          simple: [
            { nl: "Heb jij al iets gegeten vandaag?", en: "Have you eaten anything yet today?", tags: ["iets"], visuals: ["👤","🍽️","❓"] },
            { nl: "Thomas heeft nog niets gegeten vandaag.", en: "Thomas hasn't eaten anything yet today.", tags: ["niets"], visuals: ["👨","🍽️"] }
          ],
          natural: [
            { nl: "Lotte heeft vandaag minder gegeten dan gisteren, omdat ze te veel stress heeft.", en: "Lotte has eaten less today than yesterday, because she has too much stress.", tags: ["omdat","comparative"], visuals: ["👩","🍽️","😰"] },
            { nl: "We hebben in Brussel beter gegeten dan in Gent, maar het was ook duurder.", en: "We ate better in Brussels than in Ghent, but it was also more expensive.", tags: ["maar","comparative"], visuals: ["👥","🏙️","😋","💶"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Heb jij al iets gegeten na school?", en: "Have you eaten anything yet after school?", tags: ["iets"], visuals: ["👤","🍽️","🏫","❓"] },
            { nl: "Hanu heeft niets van de soep gegeten.", en: "Hanu ate none of the soup.", tags: ["niets"], visuals: ["👦","🍲"] }
          ],
          natural: [
            { nl: "Krish heeft meer snoep gegeten dan Strea, dus hij heeft nu buikpijn.", en: "Krish has eaten more sweets than Strea, so now he has a tummy ache.", tags: ["dus","comparative"], visuals: ["👦","🍬","👧","🤢"] },
            { nl: "Wij hebben gezonder gegeten dan vorige week, want papa kookte elke dag groenten.", en: "We have eaten healthier than last week, because dad cooked vegetables every day.", tags: ["want","comparative"], visuals: ["👥","🥦","👨","🍳"] }
          ]
        }
      },
      perfect: {
        office: {
          simple: [
            { nl: "Ik heb gisteren met hem gegeten.", en: "I had a meal with him yesterday.", tags: ["hem"], visuals: ["👨","👨","🍽️"] },
            { nl: "Hebben jullie iets gegeten tijdens de training?", en: "Did you all eat anything during the training?", tags: ["iets"], visuals: ["👥","🍽️","🎓","❓"] }
          ],
          natural: [
            { nl: "Lars heeft vanmiddag sneller gegeten dan ooit, want hij had om één uur een call.", en: "Lars ate faster than ever this afternoon, because he had a call at one.", tags: ["want","comparative"], visuals: ["👨","⚡","🕐","📞"] },
            { nl: "Wij hebben in die nieuwe zaak beter gegeten dan verwacht, hoewel de bediening traag was.", en: "We ate better than expected at that new place, although the service was slow.", tags: ["hoewel","comparative"], visuals: ["👥","🍽️","😋","🐢"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik heb niets van de broccoli gegeten.", en: "I ate none of the broccoli.", tags: ["niets"], visuals: ["👦","🥦"] },
            { nl: "Hebben jullie iets lekkers gegeten bij oma?", en: "Did you all eat something tasty at grandma's?", tags: ["iets"], visuals: ["👥","😋","👵","❓"] }
          ],
          natural: [
            { nl: "Hanu heeft het meest gegeten van iedereen, omdat hij de hele dag gevoetbald heeft.", en: "Hanu ate the most of everyone, because he played football all day.", tags: ["omdat","comparative"], visuals: ["👦","🍽️","👥","⚽"] },
            { nl: "Wij hebben vandaag minder snoep gegeten dan gisteren, dus de juf is trots op ons.", en: "We ate fewer sweets today than yesterday, so the teacher is proud of us.", tags: ["dus","comparative","ons"], visuals: ["👥","🍬","👩‍🏫","🌟"] }
          ]
        }
      },
      pluperfect: {
        office: {
          simple: [
            { nl: "Ik had al iets gegeten voor de meeting.", en: "I had already eaten something before the meeting.", tags: ["iets"], visuals: ["👨","🍽️","📅"] },
            { nl: "Lotte had nog niets gegeten om drie uur.", en: "Lotte still hadn't eaten anything at three o'clock.", tags: ["niets"], visuals: ["👩","🍽️","🕒"] }
          ],
          natural: [
            { nl: "Thomas had te veel gegeten, dus hij was in de vergadering trager dan anders.", en: "Thomas had eaten too much, so he was slower than usual in the meeting.", tags: ["dus","comparative"], visuals: ["👨","🍔","📅","🐢"] },
            { nl: "We hadden beter gegeten dan verwacht, omdat Lars het restaurant had gekozen.", en: "We had eaten better than expected, because Lars had chosen the restaurant.", tags: ["omdat","comparative"], visuals: ["👥","😋","👨","🍽️"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Krish had al iets gegeten bij oma.", en: "Krish had already eaten something at grandma's.", tags: ["iets"], visuals: ["👦","🍽️","👵"] },
            { nl: "Niemand had nog gegeten toen de bel ging.", en: "Nobody had eaten yet when the bell rang.", tags: ["niemand"], visuals: ["🍽️","🔔"] }
          ],
          natural: [
            { nl: "Strea had minder gegeten dan Hanu, maar ze had toch geen honger meer.", en: "Strea had eaten less than Hanu, but she still wasn't hungry anymore.", tags: ["maar","comparative"], visuals: ["👧","🍽️","👦"] },
            { nl: "Wij hadden meer taart gegeten dan gepland, want het was de verjaardag van Krish.", en: "We had eaten more cake than planned, because it was Krish's birthday.", tags: ["want","comparative"], visuals: ["👥","🍰","👦","🎂"] }
          ]
        }
      },
      future: {
        office: {
          simple: [
            { nl: "Ik zal vanavond met hem iets eten.", en: "I will eat something with him tonight.", tags: ["hem","iets"], visuals: ["👨","🌙","👨","🍽️"] },
            { nl: "Lotte zal de taart samen met ons eten.", en: "Lotte will eat the cake together with us.", tags: ["ons"], visuals: ["👩","🍰","👥"] }
          ],
          natural: [
            { nl: "We zullen vandaag later eten dan normaal, omdat de demo tot één uur duurt.", en: "We will eat later than usual today, because the demo lasts until one.", tags: ["omdat","comparative"], visuals: ["👥","⏰","💻","🕐"] },
            { nl: "Thomas zal gezonder eten dan vorig jaar, want hij wil de marathon in Gent lopen.", en: "Thomas will eat healthier than last year, because he wants to run the marathon in Ghent.", tags: ["want","comparative"], visuals: ["👨","🥗","🏃","🏙️"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Hanu zal straks iets lekkers eten.", en: "Hanu will eat something tasty soon.", tags: ["iets"], visuals: ["👦","😋","🍽️"] },
            { nl: "Wij zullen vanavond frietjes eten met haar.", en: "We will eat fries with her tonight.", tags: ["haar"], visuals: ["👥","🌙","🍟","👧"] }
          ],
          natural: [
            { nl: "Krish zal meer groenten eten dan vroeger, want hij wil sterker worden dan Hanu.", en: "Krish will eat more vegetables than before, because he wants to get stronger than Hanu.", tags: ["want","comparative"], visuals: ["👦","🥦","💪","👦"] },
            { nl: "Wij zullen vroeger eten dan gisteren, omdat de film om zeven uur begint.", en: "We will eat earlier than yesterday, because the film starts at seven.", tags: ["omdat","comparative"], visuals: ["👥","⏰","🎬","🕖"] }
          ]
        }
      },
      conditional: {
        office: {
          simple: [
            { nl: "Ik zou graag iets eten met haar.", en: "I would like to eat something with her.", tags: ["iets","haar"], visuals: ["👨","🍽️","👩"] },
            { nl: "Zou jij vandaag niets eten voor de presentatie?", en: "Would you eat nothing today before the presentation?", tags: ["niets"], visuals: ["👤","🍽️","📊","❓"] }
          ],
          natural: [
            { nl: "Ik zou liever later eten dan nu, want ik heb nog een belangrijke call.", en: "I would rather eat later than now, because I still have an important call.", tags: ["want","comparative"], visuals: ["👨","⏰","📞"] },
            { nl: "Lars zou gezonder eten, maar de frituur naast het kantoor is te verleidelijk.", en: "Lars would eat healthier, but the chip shop next to the office is too tempting.", tags: ["maar","comparative"], visuals: ["👨","🥗","🍟","🏢"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zou graag iets zoets eten.", en: "I would like to eat something sweet.", tags: ["iets"], visuals: ["👦","🍬"] },
            { nl: "Strea zou nooit iets met olijven eten.", en: "Strea would never eat anything with olives.", tags: ["iets"], visuals: ["👧","🫒"] }
          ],
          natural: [
            { nl: "Hanu zou elke dag pannenkoeken eten, want hij vindt ze het lekkerste ontbijt.", en: "Hanu would eat pancakes every day, because he finds them the tastiest breakfast.", tags: ["want","comparative"], visuals: ["👦","📅","🥞","😋"] },
            { nl: "Krish zou meer fruit eten, maar snoep vindt hij nog lekkerder.", en: "Krish would eat more fruit, but he finds sweets even tastier.", tags: ["maar","comparative"], visuals: ["👦","🍎","🍬","😋"] }
          ]
        }
      },
      imperative: {
        office: {
          simple: [
            { nl: "Eet iets voordat je naar de klant gaat!", en: "Eat something before you go to the client!", tags: ["iets"], visuals: ["🍽️","🚶","🤝"] },
            { nl: "Eet je lunch eens samen met ons!", en: "Have your lunch with us for once!", tags: ["ons"], visuals: ["🥪","👥"] }
          ],
          natural: [
            { nl: "Eet vandaag wat rustiger dan gisteren, want je kreeg toen buikpijn tijdens de meeting.", en: "Eat a bit more calmly than yesterday, because you got a tummy ache during the meeting then.", tags: ["want","comparative"], visuals: ["🍽️","😌","🤢","📅"] },
            { nl: "Eet liever een salade, omdat de friet in de kantine het vetste is.", en: "Better eat a salad, because the fries in the canteen are the greasiest.", tags: ["omdat","comparative"], visuals: ["🥗","🍟","🏢"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Eet eerst iets voordat je gaat spelen!", en: "Eat something first before you go and play!", tags: ["iets"], visuals: ["🍽️","⚽"] },
            { nl: "Eet niets van de grond, Hanu!", en: "Don't eat anything off the floor, Hanu!", tags: ["niets"], visuals: ["🍪","⬇️","👦"] }
          ],
          natural: [
            { nl: "Eet wat trager, Krish, want zo krijg je minder vaak buikpijn.", en: "Eat a bit slower, Krish, because that way you get a tummy ache less often.", tags: ["want","comparative"], visuals: ["🐢","👦","🤢"] },
            { nl: "Eet meer fruit dan snoep, omdat fruit veel gezonder is voor je tanden.", en: "Eat more fruit than sweets, because fruit is much healthier for your teeth.", tags: ["omdat","comparative"], visuals: ["🍎","🍬","🦷"] }
          ]
        }
      },
      passive_pres: {
        office: {
          simple: [
            { nl: "De taart wordt vandaag door iedereen gegeten.", en: "The cake is being eaten by everyone today.", tags: ["iedereen"], visuals: ["🍰","👥"] },
            { nl: "Er wordt niets gegeten tijdens de vergadering.", en: "Nothing is eaten during the meeting.", tags: ["niets"], visuals: ["🍽️","📅"] }
          ],
          natural: [
            { nl: "Op vrijdag wordt meer friet gegeten dan op maandag, want dan trakteert Lotte.", en: "More fries are eaten on Friday than on Monday, because Lotte treats everyone then.", tags: ["want","comparative"], visuals: ["📅","🍟","👩","🎉"] },
            { nl: "De lunch wordt sneller gegeten dan normaal, omdat de demo om één uur begint.", en: "Lunch is eaten faster than usual, because the demo starts at one.", tags: ["omdat","comparative"], visuals: ["🥪","⚡","💻","🕐"] }
          ]
        },
        kids: {
          simple: [
            { nl: "De koekjes worden door hem gegeten.", en: "The biscuits are being eaten by him.", tags: ["hem"], visuals: ["🍪","👦"] },
            { nl: "Er wordt niets gegeten in de klas.", en: "Nothing is eaten in the classroom.", tags: ["niets"], visuals: ["🍽️","🏫"] }
          ],
          natural: [
            { nl: "Pannenkoeken worden sneller gegeten dan soep, want iedereen vindt ze lekkerder.", en: "Pancakes are eaten faster than soup, because everyone finds them tastier.", tags: ["want","comparative"], visuals: ["🥞","⚡","🍲","😋"] },
            { nl: "Het fruit wordt minder gegeten dan het snoep, hoewel het veel gezonder is.", en: "The fruit is eaten less than the sweets, although it is much healthier.", tags: ["hoewel","comparative"], visuals: ["🍎","🍬","💪"] }
          ]
        }
      },
      passive_past: {
        office: {
          simple: [
            { nl: "De pizza werd door iedereen gegeten.", en: "The pizza was eaten by everyone.", tags: ["iedereen"], visuals: ["🍕","👥"] },
            { nl: "Er werd niets gegeten tijdens de training.", en: "Nothing was eaten during the training.", tags: ["niets"], visuals: ["🍽️","🎓"] }
          ],
          natural: [
            { nl: "De taart werd sneller gegeten dan verwacht, want het hele team had honger.", en: "The cake was eaten faster than expected, because the whole team was hungry.", tags: ["want","comparative"], visuals: ["🍰","⚡","👥","😋"] },
            { nl: "In Antwerpen werd beter gegeten dan in Brussel, maar daar was het ook duurder.", en: "People ate better in Antwerp than in Brussels, but it was also more expensive there.", tags: ["maar","comparative"], visuals: ["🏙️","😋","🏙️","💶"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Het ijsje werd door haar gegeten.", en: "The ice cream was eaten by her.", tags: ["haar"], visuals: ["🍦","👧"] },
            { nl: "Er werd niets gegeten op de schoolbus.", en: "Nothing was eaten on the school bus.", tags: ["niets"], visuals: ["🍽️","🚌"] }
          ],
          natural: [
            { nl: "De taart werd sneller gegeten dan gisteren, omdat Hanu het grootste stuk nam.", en: "The cake was eaten faster than yesterday, because Hanu took the biggest piece.", tags: ["omdat","comparative"], visuals: ["🍰","⚡","👦"] },
            { nl: "De soep werd trager gegeten dan de frietjes, want niemand hield van spinazie.", en: "The soup was eaten more slowly than the fries, because nobody liked spinach.", tags: ["want","comparative","niemand"], visuals: ["🍲","🐢","🍟","🥬"] }
          ]
        }
      }
    }
  }
]);

// ─── Batch 2: drinken, slapen, wonen ───
window.NEW_VERBS = (window.NEW_VERBS || []).concat([
  // ─── drinken ───
  {
    cat: "Daily Life", en: "to drink", nl: "drinken", emoji: "🥤",
    ik: "drink", jij: "drinkt", hij: "drinkt", pastIk: "dronk", pastRest: "dronken",
    participle: "gedronken", aux: "hebben", pp: "wordt gedronken", pp2: "werd gedronken",
    sentences: {
      infinitive: {
        office: {
          simple: [
            { nl: "Wij drinken om tien uur koffie met haar.", en: "We drink coffee with her at ten o'clock.", tags: ["haar"], visuals: ["👥","🕙","☕","👩"] },
            { nl: "Thomas wil iets warms drinken na de meeting.", en: "Thomas wants to drink something warm after the meeting.", tags: ["iets"], visuals: ["👨","🍵","📅"] }
          ],
          natural: [
            { nl: "Wij drinken liever thee dan koffie, omdat de koffiemachine weer kapot is.", en: "We'd rather drink tea than coffee, because the coffee machine is broken again.", tags: ["omdat","comparative"], visuals: ["👥","🍵","☕","🔧"] },
            { nl: "Zij drinken meer water dan vroeger, want Lotte zette een waterfontein in de gang.", en: "They drink more water than before, because Lotte put a water fountain in the hallway.", tags: ["want","comparative"], visuals: ["👥","💧","👩","🚰"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij drinken chocomelk samen met hem.", en: "We drink chocolate milk together with him.", tags: ["hem"], visuals: ["👥","🥛","👦"] },
            { nl: "Strea wil iets fris drinken na het spelen.", en: "Strea wants to drink something cool after playing.", tags: ["iets"], visuals: ["👧","🧃","⚽"] }
          ],
          natural: [
            { nl: "Wij drinken meer water dan limonade, want de juf zegt dat het gezonder is.", en: "We drink more water than lemonade, because the teacher says it is healthier.", tags: ["want","comparative"], visuals: ["👥","💧","🍋","👩‍🏫"] },
            { nl: "Zij drinken sneller dan Krish, maar hij morst toch het minst van allemaal.", en: "They drink faster than Krish, but he still spills the least of all.", tags: ["maar","comparative"], visuals: ["👥","⚡","👦","💦"] }
          ]
        }
      },
      ik_pres: {
        office: {
          simple: [
            { nl: "Ik drink mijn koffie altijd met hem.", en: "I always drink my coffee with him.", tags: ["hem"], visuals: ["👨","☕","👨"] },
            { nl: "Ik drink vandaag niets met suiker.", en: "Today I'm drinking nothing with sugar.", tags: ["niets"], visuals: ["👨","🥤","🍬"] }
          ],
          natural: [
            { nl: "Ik drink meer koffie dan Lars, omdat ik elke ochtend vroeger begin.", en: "I drink more coffee than Lars, because I start earlier every morning.", tags: ["omdat","comparative"], visuals: ["👨","☕","👨","🌅"] },
            { nl: "Ik drink vandaag minder koffie dan gisteren, want ik sliep veel beter.", en: "I'm drinking less coffee today than yesterday, because I slept much better.", tags: ["want","comparative"], visuals: ["👨","☕","😴"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik drink mijn melk samen met haar.", en: "I drink my milk together with her.", tags: ["haar"], visuals: ["👦","🥛","👧"] },
            { nl: "Ik drink niets voor het slapengaan.", en: "I drink nothing before going to bed.", tags: ["niets"], visuals: ["👧","🥤","🛏️"] }
          ],
          natural: [
            { nl: "Ik drink het liefst appelsap, maar oma vindt water veel gezonder.", en: "I like apple juice best, but grandma thinks water is much healthier.", tags: ["maar","comparative"], visuals: ["👦","🧃","👵","💧"] },
            { nl: "Ik drink sneller dan Hanu, want ik heb meer dorst na het voetbal.", en: "I drink faster than Hanu, because I am thirstier after football.", tags: ["want","comparative"], visuals: ["👧","⚡","👦","⚽"] }
          ]
        }
      },
      jij_pres: {
        office: {
          simple: [
            { nl: "Drink jij iets mee na het werk?", en: "Are you joining for a drink after work?", tags: ["iets"], visuals: ["👤","🍺","🏢","❓"] },
            { nl: "Jij drinkt altijd thee met haar.", en: "You always drink tea with her.", tags: ["haar"], visuals: ["👤","🍵","👩"] }
          ],
          natural: [
            { nl: "Jij drinkt meer koffie dan iedereen, maar je bent toch nooit zenuwachtig.", en: "You drink more coffee than anyone, but you are never nervous anyway.", tags: ["maar","comparative"], visuals: ["👤","☕","👥","😌"] },
            { nl: "Drink jij liever thee dan koffie, omdat koffie je hoofdpijn geeft?", en: "Do you prefer tea to coffee, because coffee gives you a headache?", tags: ["omdat","comparative"], visuals: ["👤","🍵","☕","🤕"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Drink jij je chocomelk samen met hem?", en: "Do you drink your chocolate milk together with him?", tags: ["hem"], visuals: ["👤","🥛","👦","❓"] },
            { nl: "Jij drinkt nooit iets met bubbels.", en: "You never drink anything fizzy.", tags: ["iets"], visuals: ["👤","🫧"] }
          ],
          natural: [
            { nl: "Jij drinkt trager dan Strea, dus zij wacht nog even op jou.", en: "You drink slower than Strea, so she waits a bit for you.", tags: ["dus","comparative","jou"], visuals: ["👤","🐢","👧","⏳"] },
            { nl: "Drink jij meer water dan gisteren, want het is vandaag veel warmer?", en: "Are you drinking more water than yesterday, because it is much warmer today?", tags: ["want","comparative"], visuals: ["👤","💧","☀️","❓"] }
          ]
        }
      },
      hij_pres: {
        office: {
          simple: [
            { nl: "Lars drinkt een pintje met hem in Gent.", en: "Lars has a beer with him in Ghent.", tags: ["hem"], visuals: ["👨","🍺","👨","🏙️"] },
            { nl: "Lotte drinkt niets tijdens lange vergaderingen.", en: "Lotte drinks nothing during long meetings.", tags: ["niets"], visuals: ["👩","🥤","📅"] }
          ],
          natural: [
            { nl: "Thomas drinkt meer energiedrankjes dan vroeger, omdat zijn deadlines strenger zijn.", en: "Thomas drinks more energy drinks than before, because his deadlines are stricter.", tags: ["omdat","comparative"], visuals: ["👨","🥤","⚡","⏰"] },
            { nl: "Lotte drinkt de sterkste koffie van het team, maar ze slaapt toch goed.", en: "Lotte drinks the strongest coffee on the team, but she still sleeps well.", tags: ["maar","comparative"], visuals: ["👩","☕","💪","😴"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Hanu drinkt een glas melk met haar.", en: "Hanu drinks a glass of milk with her.", tags: ["haar"], visuals: ["👦","🥛","👧"] },
            { nl: "Krish drinkt niets van die rare thee.", en: "Krish drinks none of that strange tea.", tags: ["niets"], visuals: ["👦","🍵","🤨"] }
          ],
          natural: [
            { nl: "Hanu drinkt het snelst van iedereen, want hij heeft na het rennen veel dorst.", en: "Hanu drinks the fastest of everyone, because he is very thirsty after running.", tags: ["want","comparative"], visuals: ["👦","⚡","👥","🏃"] },
            { nl: "Strea drinkt minder limonade dan vroeger, omdat ze haar tanden gezond wil houden.", en: "Strea drinks less lemonade than before, because she wants to keep her teeth healthy.", tags: ["omdat","comparative"], visuals: ["👧","🍋","🦷"] }
          ]
        }
      },
      ik_past: {
        office: {
          simple: [
            { nl: "Ik dronk gisteren een koffie met haar.", en: "I had a coffee with her yesterday.", tags: ["haar"], visuals: ["👨","☕","👩"] },
            { nl: "Ik dronk niets op de receptie.", en: "I drank nothing at the reception.", tags: ["niets"], visuals: ["👨","🥂"] }
          ],
          natural: [
            { nl: "Ik dronk gisteren meer koffie dan normaal, omdat de release tot middernacht duurde.", en: "I drank more coffee than usual yesterday, because the release lasted until midnight.", tags: ["omdat","comparative"], visuals: ["👨","☕","🚀","🕛"] },
            { nl: "Ik dronk in Antwerpen het beste bier ooit, maar het was ook het duurste.", en: "I drank the best beer ever in Antwerp, but it was also the most expensive.", tags: ["maar","comparative"], visuals: ["👨","🏙️","🍺","💶"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik dronk chocomelk samen met hem.", en: "I drank chocolate milk together with him.", tags: ["hem"], visuals: ["👧","🥛","👦"] },
            { nl: "Ik dronk niets tijdens de lange wandeling.", en: "I drank nothing during the long walk.", tags: ["niets"], visuals: ["👦","🥾","🌳"] }
          ],
          natural: [
            { nl: "Ik dronk sneller dan Strea, maar zij had wel de grootste beker.", en: "I drank faster than Strea, but she did have the biggest cup.", tags: ["maar","comparative"], visuals: ["👦","⚡","👧","🥤"] },
            { nl: "Ik dronk meer water dan gisteren, want het was de warmste dag van de week.", en: "I drank more water than yesterday, because it was the warmest day of the week.", tags: ["want","comparative"], visuals: ["👧","💧","☀️","📅"] }
          ]
        }
      },
      rest_past: {
        office: {
          simple: [
            { nl: "Wij dronken gisteren een pintje met hem.", en: "We had a beer with him yesterday.", tags: ["hem"], visuals: ["👥","🍺","👨"] },
            { nl: "Zij dronken niets tijdens de presentatie.", en: "They drank nothing during the presentation.", tags: ["niets"], visuals: ["👥","🥤","📊"] }
          ],
          natural: [
            { nl: "Wij dronken minder koffie dan vorige week, omdat de machine kapot was.", en: "We drank less coffee than last week, because the machine was broken.", tags: ["omdat","comparative"], visuals: ["👥","☕","🔧"] },
            { nl: "Lars en Lotte dronken langer door dan Thomas, want hij moest de laatste trein halen.", en: "Lars and Lotte kept drinking longer than Thomas, because he had to catch the last train.", tags: ["want","comparative"], visuals: ["👨","👩","🍺","👨","🚆"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij dronken limonade samen met haar.", en: "We drank lemonade together with her.", tags: ["haar"], visuals: ["👥","🍋","👧"] },
            { nl: "Jullie dronken niets tijdens de pauze.", en: "You all drank nothing during the break.", tags: ["niets"], visuals: ["👥","🥤","🔔"] }
          ],
          natural: [
            { nl: "Krish en Hanu dronken meer limonade dan Strea, dus zij had geen buikpijn.", en: "Krish and Hanu drank more lemonade than Strea, so she had no tummy ache.", tags: ["dus","comparative"], visuals: ["👦","👦","🍋","👧"] },
            { nl: "Wij dronken warme chocomelk, omdat het buiten kouder was dan gisteren.", en: "We drank hot chocolate, because it was colder outside than yesterday.", tags: ["omdat","comparative"], visuals: ["👥","☕","🥶"] }
          ]
        }
      },
      participle: {
        office: {
          simple: [
            { nl: "Heb jij al iets gedronken vandaag?", en: "Have you had anything to drink yet today?", tags: ["iets"], visuals: ["👤","🥤","❓"] },
            { nl: "Lotte heeft nog niets gedronken sinds vanmorgen.", en: "Lotte hasn't drunk anything since this morning.", tags: ["niets"], visuals: ["👩","🥤","🌅"] }
          ],
          natural: [
            { nl: "Thomas heeft vandaag meer koffie gedronken dan water, dus hij heeft nu hoofdpijn.", en: "Thomas has drunk more coffee than water today, so now he has a headache.", tags: ["dus","comparative"], visuals: ["👨","☕","💧","🤕"] },
            { nl: "We hebben in Brussel lekkerder gedronken dan in Gent, hoewel de prijzen hoger waren.", en: "We had tastier drinks in Brussels than in Ghent, although the prices were higher.", tags: ["hoewel","comparative"], visuals: ["👥","🏙️","🍷","💶"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Heb jij al iets gedronken na het spelen?", en: "Have you had anything to drink yet after playing?", tags: ["iets"], visuals: ["👤","🥤","⚽","❓"] },
            { nl: "Krish heeft niets van de limonade gedronken.", en: "Krish drank none of the lemonade.", tags: ["niets"], visuals: ["👦","🍋"] }
          ],
          natural: [
            { nl: "Strea heeft meer water gedronken dan Krish, want zij liep de langste ronde.", en: "Strea has drunk more water than Krish, because she ran the longest lap.", tags: ["want","comparative"], visuals: ["👧","💧","👦","🏃"] },
            { nl: "Hanu heeft zijn chocomelk sneller gedronken dan iedereen, maar hij morste niets.", en: "Hanu drank his chocolate milk faster than everyone, but he spilled nothing.", tags: ["maar","comparative","niets"], visuals: ["👦","🥛","⚡","👥"] }
          ]
        }
      },
      perfect: {
        office: {
          simple: [
            { nl: "Ik heb gisteren een pintje met hem gedronken.", en: "I had a beer with him yesterday.", tags: ["hem"], visuals: ["👨","🍺","👨"] },
            { nl: "Hebben jullie iets gedronken op de receptie?", en: "Did you all have something to drink at the reception?", tags: ["iets"], visuals: ["👥","🥂","❓"] }
          ],
          natural: [
            { nl: "Lars heeft vandaag minder koffie gedronken dan ooit, omdat hij thuis kon werken.", en: "Lars has drunk less coffee than ever today, because he could work from home.", tags: ["omdat","comparative"], visuals: ["👨","☕","🏠","💻"] },
            { nl: "Wij hebben op het teamfeest meer gedronken dan gepland, dus we nemen de trein.", en: "We drank more than planned at the team party, so we are taking the train.", tags: ["dus","comparative"], visuals: ["👥","🎉","🍺","🚆"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik heb niets van die thee gedronken.", en: "I drank none of that tea.", tags: ["niets"], visuals: ["👦","🍵"] },
            { nl: "Heeft iemand van jullie mijn limonade gedronken?", en: "Has one of you drunk my lemonade?", tags: ["iemand"], visuals: ["🙋","🍋","❓"] }
          ],
          natural: [
            { nl: "Wij hebben vandaag meer water gedronken dan gisteren, want de juf herinnerde ons eraan.", en: "We drank more water today than yesterday, because the teacher reminded us.", tags: ["want","comparative","ons"], visuals: ["👥","💧","👩‍🏫"] },
            { nl: "Hanu heeft het meest gedronken, omdat hij de hele middag gevoetbald heeft.", en: "Hanu drank the most, because he played football all afternoon.", tags: ["omdat","comparative"], visuals: ["👦","🥤","⚽","☀️"] }
          ]
        }
      },
      pluperfect: {
        office: {
          simple: [
            { nl: "Ik had al iets gedronken voor de call.", en: "I had already had something to drink before the call.", tags: ["iets"], visuals: ["👨","🥤","📞"] },
            { nl: "Thomas had nog niets gedronken om twaalf uur.", en: "Thomas still hadn't drunk anything at twelve o'clock.", tags: ["niets"], visuals: ["👨","🥤","🕛"] }
          ],
          natural: [
            { nl: "Lotte had te veel koffie gedronken, dus ze was nerveuzer dan normaal.", en: "Lotte had drunk too much coffee, so she was more nervous than usual.", tags: ["dus","comparative"], visuals: ["👩","☕","😬"] },
            { nl: "We hadden beter bier gedronken dan verwacht, omdat Lars de brouwerij had gekozen.", en: "We had drunk better beer than expected, because Lars had chosen the brewery.", tags: ["omdat","comparative"], visuals: ["👥","🍺","👨","🏭"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Strea had al iets gedronken bij oma.", en: "Strea had already had something to drink at grandma's.", tags: ["iets"], visuals: ["👧","🥤","👵"] },
            { nl: "Niemand had nog gedronken na de turnles.", en: "Nobody had had a drink yet after gym class.", tags: ["niemand"], visuals: ["🥤","🤸"] }
          ],
          natural: [
            { nl: "Krish had minder gedronken dan Hanu, maar hij had toch meer dorst.", en: "Krish had drunk less than Hanu, but he was still thirstier.", tags: ["maar","comparative"], visuals: ["👦","🥤","👦","😮‍💨"] },
            { nl: "Wij hadden meer limonade gedronken dan gepland, want het feest duurde langer.", en: "We had drunk more lemonade than planned, because the party lasted longer.", tags: ["want","comparative"], visuals: ["👥","🍋","🎉","⏰"] }
          ]
        }
      },
      future: {
        office: {
          simple: [
            { nl: "Ik zal vanavond iets drinken met haar.", en: "I will have a drink with her tonight.", tags: ["iets","haar"], visuals: ["👨","🌙","🍷","👩"] },
            { nl: "Zullen we na het werk iets drinken?", en: "Shall we have a drink after work?", tags: ["iets"], visuals: ["👥","🏢","🍺","❓"] }
          ],
          natural: [
            { nl: "Wij zullen vanavond minder drinken dan vorig jaar, want morgen is de grote demo.", en: "We will drink less tonight than last year, because tomorrow is the big demo.", tags: ["want","comparative"], visuals: ["👥","🌙","🍺","💻"] },
            { nl: "Thomas zal meer water drinken, omdat hij zich dan veel fitter voelt.", en: "Thomas will drink more water, because he feels much fitter then.", tags: ["omdat","comparative"], visuals: ["👨","💧","💪"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Hanu zal straks iets fris drinken.", en: "Hanu will drink something cool soon.", tags: ["iets"], visuals: ["👦","🧃"] },
            { nl: "Wij zullen chocomelk drinken met haar.", en: "We will drink chocolate milk with her.", tags: ["haar"], visuals: ["👥","🥛","👧"] }
          ],
          natural: [
            { nl: "Krish zal meer water drinken dan vroeger, want de dokter zegt dat het beter is.", en: "Krish will drink more water than before, because the doctor says it is better.", tags: ["want","comparative"], visuals: ["👦","💧","👩‍⚕️"] },
            { nl: "Wij zullen warme thee drinken, omdat de winter kouder wordt dan vorig jaar.", en: "We will drink hot tea, because the winter is getting colder than last year.", tags: ["omdat","comparative"], visuals: ["👥","🍵","❄️"] }
          ]
        }
      },
      conditional: {
        office: {
          simple: [
            { nl: "Ik zou graag iets drinken met hem.", en: "I would like to have a drink with him.", tags: ["iets","hem"], visuals: ["👨","🍺","👨"] },
            { nl: "Zou iemand nog iets willen drinken?", en: "Would anyone like something else to drink?", tags: ["iemand","iets"], visuals: ["🙋","🥤","❓"] }
          ],
          natural: [
            { nl: "Ik zou liever thee drinken dan koffie, maar de theezakjes zijn op.", en: "I would rather drink tea than coffee, but the tea bags are finished.", tags: ["maar","comparative"], visuals: ["👨","🍵","☕","📦"] },
            { nl: "Lotte zou minder koffie drinken, want ze slaapt slechter dan vroeger.", en: "Lotte would drink less coffee, because she sleeps worse than before.", tags: ["want","comparative"], visuals: ["👩","☕","😴"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zou graag iets met bubbels drinken.", en: "I would like to drink something fizzy.", tags: ["iets"], visuals: ["👦","🫧","🥤"] },
            { nl: "Strea zou nooit iets heel zuurs drinken.", en: "Strea would never drink anything very sour.", tags: ["iets"], visuals: ["👧","🍋","😖"] }
          ],
          natural: [
            { nl: "Hanu zou elke dag chocomelk drinken, want hij vindt het lekkerder dan limonade.", en: "Hanu would drink chocolate milk every day, because he finds it tastier than lemonade.", tags: ["want","comparative"], visuals: ["👦","📅","🥛","🍋"] },
            { nl: "Krish zou meer water drinken, maar limonade vindt hij nog veel lekkerder.", en: "Krish would drink more water, but he finds lemonade much tastier still.", tags: ["maar","comparative"], visuals: ["👦","💧","🍋","😋"] }
          ]
        }
      },
      imperative: {
        office: {
          simple: [
            { nl: "Drink iets voordat je gaat presenteren!", en: "Drink something before you go and present!", tags: ["iets"], visuals: ["🥤","📊"] },
            { nl: "Drink een koffie met ons in de pauze!", en: "Have a coffee with us during the break!", tags: ["ons"], visuals: ["☕","👥","⏸️"] }
          ],
          natural: [
            { nl: "Drink vandaag meer water dan gisteren, want het wordt de warmste dag van het jaar.", en: "Drink more water today than yesterday, because it will be the warmest day of the year.", tags: ["want","comparative"], visuals: ["💧","☀️","📅"] },
            { nl: "Drink liever thee na vier uur, omdat koffie je slaap slechter maakt.", en: "Better drink tea after four, because coffee makes your sleep worse.", tags: ["omdat","comparative"], visuals: ["🍵","🕓","☕","😴"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Drink iets na het voetbal, Hanu!", en: "Drink something after football, Hanu!", tags: ["iets"], visuals: ["🥤","⚽","👦"] },
            { nl: "Drink niets uit die oude fles!", en: "Don't drink anything from that old bottle!", tags: ["niets"], visuals: ["🍾","⚠️"] }
          ],
          natural: [
            { nl: "Drink wat trager, Strea, want anders krijg je de hik nog erger.", en: "Drink a bit slower, Strea, because otherwise your hiccups get even worse.", tags: ["want","comparative"], visuals: ["🐢","👧","😣"] },
            { nl: "Drink meer water dan limonade, omdat water veel beter is voor je tanden.", en: "Drink more water than lemonade, because water is much better for your teeth.", tags: ["omdat","comparative"], visuals: ["💧","🍋","🦷"] }
          ]
        }
      },
      passive_pres: {
        office: {
          simple: [
            { nl: "De koffie wordt vooral door hem gedronken.", en: "The coffee is drunk mainly by him.", tags: ["hem"], visuals: ["☕","👨"] },
            { nl: "Er wordt niets gedronken in de serverruimte.", en: "Nothing is drunk in the server room.", tags: ["niets"], visuals: ["🥤","🖥️"] }
          ],
          natural: [
            { nl: "Op kantoor wordt meer koffie gedronken dan thee, want de machine is beter.", en: "More coffee than tea is drunk at the office, because the machine is better.", tags: ["want","comparative"], visuals: ["🏢","☕","🍵","👍"] },
            { nl: "Er wordt vandaag minder gedronken dan normaal, omdat iedereen met de auto is.", en: "Less is being drunk today than usual, because everyone came by car.", tags: ["omdat","comparative","iedereen"], visuals: ["🍺","👥","🚗"] }
          ]
        },
        kids: {
          simple: [
            { nl: "De limonade wordt door iedereen gedronken.", en: "The lemonade is drunk by everyone.", tags: ["iedereen"], visuals: ["🍋","👥"] },
            { nl: "Er wordt niets gedronken tijdens de les.", en: "Nothing is drunk during the lesson.", tags: ["niets"], visuals: ["🥤","🏫"] }
          ],
          natural: [
            { nl: "Chocomelk wordt sneller gedronken dan thee, want de kinderen vinden het lekkerder.", en: "Chocolate milk is drunk faster than tea, because the children find it tastier.", tags: ["want","comparative"], visuals: ["🥛","⚡","🍵","👥"] },
            { nl: "Water wordt minder gedronken dan limonade, hoewel het veel gezonder is.", en: "Water is drunk less than lemonade, although it is much healthier.", tags: ["hoewel","comparative"], visuals: ["💧","🍋","💪"] }
          ]
        }
      },
      passive_past: {
        office: {
          simple: [
            { nl: "De champagne werd door iedereen gedronken.", en: "The champagne was drunk by everyone.", tags: ["iedereen"], visuals: ["🍾","👥"] },
            { nl: "Er werd niets gedronken op de receptie.", en: "Nothing was drunk at the reception.", tags: ["niets"], visuals: ["🥂","🏢"] }
          ],
          natural: [
            { nl: "Op het feest werd meer gedronken dan vorig jaar, dus de taxi's waren druk.", en: "More was drunk at the party than last year, so the taxis were busy.", tags: ["dus","comparative"], visuals: ["🎉","🍺","🚕"] },
            { nl: "De koffie werd sneller gedronken dan gezet, omdat het team zo moe was.", en: "The coffee was drunk faster than it was made, because the team was so tired.", tags: ["omdat","comparative"], visuals: ["☕","⚡","👥","😴"] }
          ]
        },
        kids: {
          simple: [
            { nl: "De chocomelk werd door hem gedronken.", en: "The chocolate milk was drunk by him.", tags: ["hem"], visuals: ["🥛","👦"] },
            { nl: "Er werd niets gedronken op de schoolreis.", en: "Nothing was drunk on the school trip.", tags: ["niets"], visuals: ["🥤","🚌"] }
          ],
          natural: [
            { nl: "De limonade werd sneller gedronken dan het water, want het was heel warm.", en: "The lemonade was drunk faster than the water, because it was very warm.", tags: ["want","comparative"], visuals: ["🍋","⚡","💧","☀️"] },
            { nl: "De thee werd trager gedronken dan de chocomelk, omdat niemand hete thee lustte.", en: "The tea was drunk more slowly than the chocolate milk, because nobody liked hot tea.", tags: ["omdat","comparative","niemand"], visuals: ["🍵","🐢","🥛"] }
          ]
        }
      }
    }
  },

  // ─── slapen ───
  {
    cat: "Daily Life", en: "to sleep", nl: "slapen", emoji: "😴",
    ik: "slaap", jij: "slaapt", hij: "slaapt", pastIk: "sliep", pastRest: "sliepen",
    participle: "geslapen", aux: "hebben", pp: "—", pp2: "—",
    sentences: {
      infinitive: {
        office: {
          simple: [
            { nl: "Wij slapen vannacht bij hem in Antwerpen.", en: "We are sleeping at his place in Antwerp tonight.", tags: ["hem"], visuals: ["👥","🌙","👨","🏙️"] },
            { nl: "Na de deadline wil iedereen lang slapen.", en: "After the deadline everyone wants to sleep for a long time.", tags: ["iedereen"], visuals: ["⏰","👥","😴"] }
          ],
          natural: [
            { nl: "Wij slapen in het hotel beter dan thuis, omdat het bed groter is.", en: "We sleep better in the hotel than at home, because the bed is bigger.", tags: ["omdat","comparative"], visuals: ["👥","🏨","😴","🛏️"] },
            { nl: "Zij slapen vandaag langer dan normaal, want de vergadering begint pas om elf uur.", en: "They are sleeping longer than usual today, because the meeting only starts at eleven.", tags: ["want","comparative"], visuals: ["👥","😴","📅","🕚"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij slapen vannacht bij haar in de tent.", en: "We are sleeping with her in the tent tonight.", tags: ["haar"], visuals: ["👥","🌙","👧","⛺"] },
            { nl: "Krish wil niet slapen zonder iemand naast hem.", en: "Krish doesn't want to sleep without someone next to him.", tags: ["iemand","hem"], visuals: ["👦","😴","🙋"] }
          ],
          natural: [
            { nl: "Wij slapen in de zomer korter dan in de winter, want het blijft langer licht.", en: "We sleep less in summer than in winter, because it stays light longer.", tags: ["want","comparative"], visuals: ["👥","☀️","❄️","😴"] },
            { nl: "Zij slapen vannacht in de tent, hoewel het buiten kouder is dan gisteren.", en: "They are sleeping in the tent tonight, although it is colder outside than yesterday.", tags: ["hoewel","comparative"], visuals: ["👥","⛺","🌙","🥶"] }
          ]
        }
      },
      ik_pres: {
        office: {
          simple: [
            { nl: "Ik slaap vannacht bij hem in Brussel.", en: "I am sleeping at his place in Brussels tonight.", tags: ["hem"], visuals: ["👨","🌙","👨","🏙️"] },
            { nl: "Ik slaap slecht als iemand snurkt.", en: "I sleep badly when someone snores.", tags: ["iemand"], visuals: ["👨","😫","🙋","💤"] }
          ],
          natural: [
            { nl: "Ik slaap op hotel slechter dan thuis, omdat de airco te luid is.", en: "I sleep worse in a hotel than at home, because the air conditioning is too loud.", tags: ["omdat","comparative"], visuals: ["👨","🏨","😫","🔊"] },
            { nl: "Ik slaap deze week minder dan normaal, want de release is vrijdag.", en: "I am sleeping less than usual this week, because the release is on Friday.", tags: ["want","comparative"], visuals: ["👨","😴","🚀","📅"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik slaap vannacht bij haar thuis.", en: "I am sleeping at her house tonight.", tags: ["haar"], visuals: ["👦","🌙","👧","🏠"] },
            { nl: "Ik slaap nooit zonder iets om te knuffelen.", en: "I never sleep without something to cuddle.", tags: ["iets"], visuals: ["👧","😴","🧸"] }
          ],
          natural: [
            { nl: "Ik slaap langer dan Strea, maar ik ben toch nog moe.", en: "I sleep longer than Strea, but I am still tired.", tags: ["maar","comparative"], visuals: ["👦","😴","👧","🥱"] },
            { nl: "Ik slaap het best met mijn knuffel, omdat hij zachter is dan mijn kussen.", en: "I sleep best with my cuddly toy, because it is softer than my pillow.", tags: ["omdat","comparative"], visuals: ["👧","😴","🧸","🛏️"] }
          ]
        }
      },
      jij_pres: {
        office: {
          simple: [
            { nl: "Slaap jij vannacht bij hem in Gent?", en: "Are you sleeping at his place in Ghent tonight?", tags: ["hem"], visuals: ["👤","🌙","👨","❓"] },
            { nl: "Jij slaapt slecht als iemand naast je snurkt.", en: "You sleep badly when someone snores next to you.", tags: ["iemand"], visuals: ["👤","😫","🙋","💤"] }
          ],
          natural: [
            { nl: "Slaap jij beter dan vorige week, want je ziet er veel frisser uit?", en: "Are you sleeping better than last week, because you look much fresher?", tags: ["want","comparative"], visuals: ["👤","😴","😊","❓"] },
            { nl: "Jij slaapt minder dan Lars, omdat je 's avonds nog berichten leest.", en: "You sleep less than Lars, because you still read messages in the evening.", tags: ["omdat","comparative"], visuals: ["👤","😴","👨","📱"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Slaap jij vannacht bij haar thuis?", en: "Are you sleeping at her house tonight?", tags: ["haar"], visuals: ["👤","🌙","👧","❓"] },
            { nl: "Jij slaapt nooit zonder iets naast je.", en: "You never sleep without something next to you.", tags: ["iets"], visuals: ["👤","😴","🧸"] }
          ],
          natural: [
            { nl: "Jij slaapt langer dan Hanu, dus hij wekt je elke ochtend.", en: "You sleep longer than Hanu, so he wakes you every morning.", tags: ["dus","comparative","je"], visuals: ["👤","😴","👦","⏰"] },
            { nl: "Slaap jij beter in je eigen bed, want het logeerbed is harder?", en: "Do you sleep better in your own bed, because the guest bed is harder?", tags: ["want","comparative"], visuals: ["👤","😴","🛏️","❓"] }
          ]
        }
      },
      hij_pres: {
        office: {
          simple: [
            { nl: "Lars slaapt vannacht bij haar in Antwerpen.", en: "Lars is sleeping at her place in Antwerp tonight.", tags: ["haar"], visuals: ["👨","🌙","👩","🏙️"] },
            { nl: "Thomas slaapt nooit als iemand nog werkt.", en: "Thomas never sleeps while someone is still working.", tags: ["iemand"], visuals: ["👨","😴","🙋","💻"] }
          ],
          natural: [
            { nl: "Lotte slaapt slechter dan vroeger, omdat ze aan de nieuwe deadline denkt.", en: "Lotte sleeps worse than before, because she keeps thinking about the new deadline.", tags: ["omdat","comparative"], visuals: ["👩","😫","⏰","💭"] },
            { nl: "Thomas slaapt het langst van het team, maar hij werkt 's avonds ook het langst.", en: "Thomas sleeps the longest on the team, but he also works the longest in the evening.", tags: ["maar","comparative"], visuals: ["👨","😴","👥","🌙","💻"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Hanu slaapt in de tent naast hem.", en: "Hanu sleeps in the tent next to him.", tags: ["hem"], visuals: ["👦","⛺","👦"] },
            { nl: "Strea slaapt niet als iemand fluistert.", en: "Strea doesn't sleep when someone whispers.", tags: ["iemand"], visuals: ["👧","😴","🙋","🤫"] }
          ],
          natural: [
            { nl: "Krish slaapt dieper dan Strea, want hij speelt de hele dag buiten.", en: "Krish sleeps more deeply than Strea, because he plays outside all day.", tags: ["want","comparative"], visuals: ["👦","😴","👧","🌳"] },
            { nl: "Hanu slaapt het langst van iedereen, omdat hij gisteren het hardst heeft gelopen.", en: "Hanu sleeps the longest of everyone, because he ran the hardest yesterday.", tags: ["omdat","comparative"], visuals: ["👦","😴","👥","🏃"] }
          ]
        }
      },
      ik_past: {
        office: {
          simple: [
            { nl: "Ik sliep gisteren bij hem in Brussel.", en: "I slept at his place in Brussels yesterday.", tags: ["hem"], visuals: ["👨","😴","👨","🏙️"] },
            { nl: "Ik sliep vannacht slecht door iemand die snurkte.", en: "I slept badly last night because of someone who snored.", tags: ["iemand"], visuals: ["👨","😫","🙋","💤"] }
          ],
          natural: [
            { nl: "Ik sliep vannacht beter dan in het hotel, omdat mijn eigen bed zachter is.", en: "I slept better last night than in the hotel, because my own bed is softer.", tags: ["omdat","comparative"], visuals: ["👨","😴","🏨","🛏️"] },
            { nl: "Ik sliep gisteren korter dan normaal, want de server crashte om drie uur.", en: "I slept less than usual yesterday, because the server crashed at three o'clock.", tags: ["want","comparative"], visuals: ["👨","😴","🖥️","🕒"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik sliep vannacht bij haar thuis.", en: "I slept at her house last night.", tags: ["haar"], visuals: ["👦","😴","👧","🏠"] },
            { nl: "Ik sliep vannacht met iets zachts in mijn armen.", en: "Last night I slept with something soft in my arms.", tags: ["iets"], visuals: ["👧","😴","🧸"] }
          ],
          natural: [
            { nl: "Ik sliep langer dan Krish, maar ik was toch als eerste aangekleed.", en: "I slept longer than Krish, but I was still the first one dressed.", tags: ["maar","comparative"], visuals: ["👧","😴","👦","👕"] },
            { nl: "Ik sliep in de tent slechter dan thuis, omdat de grond harder was.", en: "I slept worse in the tent than at home, because the ground was harder.", tags: ["omdat","comparative"], visuals: ["👦","⛺","😫","🪨"] }
          ]
        }
      },
      rest_past: {
        office: {
          simple: [
            { nl: "Wij sliepen in een hotel naast haar.", en: "We slept in a hotel next to her.", tags: ["haar"], visuals: ["👥","🏨","👩"] },
            { nl: "Zij sliepen bij iemand van het team.", en: "They slept at the place of someone from the team.", tags: ["iemand"], visuals: ["👥","😴","🙋"] }
          ],
          natural: [
            { nl: "Wij sliepen in Brussel slechter dan thuis, omdat de straat erg luid was.", en: "We slept worse in Brussels than at home, because the street was very loud.", tags: ["omdat","comparative"], visuals: ["👥","🏙️","😫","🔊"] },
            { nl: "Lars en Thomas sliepen langer dan Lotte, dus zij kwam het eerst op kantoor.", en: "Lars and Thomas slept longer than Lotte, so she got to the office first.", tags: ["dus","comparative"], visuals: ["👨","👨","😴","👩","🏢"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij sliepen vannacht bij hem in de tuin.", en: "We slept in his garden last night.", tags: ["hem"], visuals: ["👥","😴","👦","🌳"] },
            { nl: "Zij sliepen gisteren bij iemand van de klas.", en: "They slept at a classmate's house yesterday.", tags: ["iemand"], visuals: ["👥","😴","🙋","🏫"] }
          ],
          natural: [
            { nl: "Krish en Hanu sliepen langer dan Strea, want zij wilde de zonsopgang zien.", en: "Krish and Hanu slept longer than Strea, because she wanted to see the sunrise.", tags: ["want","comparative"], visuals: ["👦","👦","😴","👧","🌅"] },
            { nl: "Wij sliepen in de tent, hoewel het de koudste nacht van de week was.", en: "We slept in the tent, although it was the coldest night of the week.", tags: ["hoewel","comparative"], visuals: ["👥","⛺","🌙","🥶"] }
          ]
        }
      },
      participle: {
        office: {
          simple: [
            { nl: "Heb jij goed geslapen bij hem?", en: "Did you sleep well at his place?", tags: ["hem"], visuals: ["👤","😴","👨","❓"] },
            { nl: "Niemand heeft goed geslapen voor de demo.", en: "Nobody slept well before the demo.", tags: ["niemand"], visuals: ["😫","💻"] }
          ],
          natural: [
            { nl: "Lotte heeft vannacht beter geslapen dan gisteren, omdat de deadline eindelijk voorbij is.", en: "Lotte slept better last night than yesterday, because the deadline is finally over.", tags: ["omdat","comparative"], visuals: ["👩","😴","⏰","✅"] },
            { nl: "Ik heb in het hotel slechter geslapen dan thuis, want de buren waren luid.", en: "I slept worse in the hotel than at home, because the neighbours were loud.", tags: ["want","comparative"], visuals: ["👨","🏨","😫","🔊"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Heb jij goed geslapen bij haar?", en: "Did you sleep well at her place?", tags: ["haar"], visuals: ["👤","😴","👧","❓"] },
            { nl: "Niemand heeft geslapen tijdens het onweer.", en: "Nobody slept during the thunderstorm.", tags: ["niemand"], visuals: ["😳","⛈️"] }
          ],
          natural: [
            { nl: "Krish heeft langer geslapen dan Hanu, dus hij miste het ontbijt bijna.", en: "Krish slept longer than Hanu, so he almost missed breakfast.", tags: ["dus","comparative"], visuals: ["👦","😴","👦","🥣"] },
            { nl: "Strea heeft het best geslapen, want zij had de zachtste slaapzak van iedereen.", en: "Strea slept best, because she had the softest sleeping bag of all.", tags: ["want","comparative"], visuals: ["👧","😴","🛌","👥"] }
          ]
        }
      },
      perfect: {
        office: {
          simple: [
            { nl: "Ik heb vannacht bij hem geslapen.", en: "I slept at his place last night.", tags: ["hem"], visuals: ["👨","🌙","👨","😴"] },
            { nl: "Heeft iemand van jullie goed geslapen?", en: "Did any of you sleep well?", tags: ["iemand"], visuals: ["🙋","😴","❓"] }
          ],
          natural: [
            { nl: "Thomas heeft deze week minder geslapen dan ooit, omdat hij voor zijn examen studeerde.", en: "Thomas has slept less than ever this week, because he was studying for his exam.", tags: ["omdat","comparative"], visuals: ["👨","😴","📚","📝"] },
            { nl: "Wij hebben op de teamreis beter geslapen dan verwacht, hoewel de bedden klein waren.", en: "We slept better than expected on the team trip, although the beds were small.", tags: ["hoewel","comparative"], visuals: ["👥","🧳","😴","🛏️"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik heb vannacht bij haar geslapen.", en: "I slept at her place last night.", tags: ["haar"], visuals: ["👦","🌙","👧","😴"] },
            { nl: "Heeft iemand in de tent geslapen?", en: "Did anyone sleep in the tent?", tags: ["iemand"], visuals: ["🙋","⛺","❓"] }
          ],
          natural: [
            { nl: "Hanu heeft het langst geslapen, omdat hij gisteren het verst had gewandeld.", en: "Hanu slept the longest, because he had walked the furthest yesterday.", tags: ["omdat","comparative"], visuals: ["👦","😴","🥾"] },
            { nl: "Wij hebben in de tent slechter geslapen dan thuis, dus we zijn vandaag moe.", en: "We slept worse in the tent than at home, so we are tired today.", tags: ["dus","comparative"], visuals: ["👥","⛺","😫","🥱"] }
          ]
        }
      },
      pluperfect: {
        office: {
          simple: [
            { nl: "Ik had nauwelijks geslapen voor die vergadering met hem.", en: "I had hardly slept before that meeting with him.", tags: ["hem"], visuals: ["👨","😫","📅","👨"] },
            { nl: "Niemand had goed geslapen na het teamfeest.", en: "Nobody had slept well after the team party.", tags: ["niemand"], visuals: ["😫","🎉"] }
          ],
          natural: [
            { nl: "Lars had langer geslapen dan gepland, dus hij miste de eerste trein.", en: "Lars had slept longer than planned, so he missed the first train.", tags: ["dus","comparative"], visuals: ["👨","😴","⏰","🚆"] },
            { nl: "Lotte had slechter geslapen dan normaal, omdat haar dochtertje ziek was.", en: "Lotte had slept worse than usual, because her little daughter was ill.", tags: ["omdat","comparative"], visuals: ["👩","😫","👧","🤒"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Krish had die nacht bij haar geslapen.", en: "Krish had slept at her place that night.", tags: ["haar"], visuals: ["👦","🌙","👧","😴"] },
            { nl: "Niemand had geslapen voor de schoolreis.", en: "Nobody had slept before the school trip.", tags: ["niemand"], visuals: ["😳","🚌"] }
          ],
          natural: [
            { nl: "Strea had beter geslapen dan Krish, maar zij was toch eerder wakker.", en: "Strea had slept better than Krish, but she was still awake earlier.", tags: ["maar","comparative"], visuals: ["👧","😴","👦","⏰"] },
            { nl: "Hanu had langer geslapen dan iedereen, want hij had de vorige dag hard gevoetbald.", en: "Hanu had slept longer than everyone, because he had played football hard the day before.", tags: ["want","comparative"], visuals: ["👦","😴","👥","⚽"] }
          ]
        }
      },
      future: {
        office: {
          simple: [
            { nl: "Ik zal vannacht bij hem slapen.", en: "I will sleep at his place tonight.", tags: ["hem"], visuals: ["👨","🌙","👨","😴"] },
            { nl: "Zal iemand vannacht op kantoor slapen?", en: "Will anyone sleep at the office tonight?", tags: ["iemand"], visuals: ["🙋","🌙","🏢","❓"] }
          ],
          natural: [
            { nl: "Wij zullen in het hotel beter slapen, omdat het rustiger is dan thuis.", en: "We will sleep better in the hotel, because it is quieter than at home.", tags: ["omdat","comparative"], visuals: ["👥","🏨","😴","🤫"] },
            { nl: "Thomas zal langer slapen dan normaal, want morgen heeft hij een vrije dag.", en: "Thomas will sleep longer than usual, because tomorrow he has a day off.", tags: ["want","comparative"], visuals: ["👨","😴","📅","🏖️"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zal vannacht bij haar slapen.", en: "I will sleep at her place tonight.", tags: ["haar"], visuals: ["👦","🌙","👧","😴"] },
            { nl: "Zal iemand in de tent slapen?", en: "Will anyone sleep in the tent?", tags: ["iemand"], visuals: ["🙋","⛺","❓"] }
          ],
          natural: [
            { nl: "Wij zullen langer slapen dan vandaag, want morgen is het eindelijk zaterdag.", en: "We will sleep longer than today, because tomorrow it is finally Saturday.", tags: ["want","comparative"], visuals: ["👥","😴","📅","🎉"] },
            { nl: "Krish zal in de tent slapen, hoewel het buiten kouder wordt dan gisteren.", en: "Krish will sleep in the tent, although it is getting colder outside than yesterday.", tags: ["hoewel","comparative"], visuals: ["👦","⛺","🌙","🥶"] }
          ]
        }
      },
      conditional: {
        office: {
          simple: [
            { nl: "Ik zou niet kunnen slapen zonder iets te lezen.", en: "I wouldn't be able to sleep without reading something.", tags: ["iets"], visuals: ["👨","😴","📖"] },
            { nl: "Zou iemand in de trein kunnen slapen?", en: "Would anyone be able to sleep on the train?", tags: ["iemand"], visuals: ["🙋","🚆","😴","❓"] }
          ],
          natural: [
            { nl: "Lotte zou langer slapen, maar haar wekker gaat elke dag om zes uur.", en: "Lotte would sleep longer, but her alarm goes off at six every day.", tags: ["maar","comparative"], visuals: ["👩","😴","⏰","🕕"] },
            { nl: "Ik zou beter slapen in Gent, omdat mijn appartement daar rustiger is.", en: "I would sleep better in Ghent, because my flat there is quieter.", tags: ["omdat","comparative"], visuals: ["👨","😴","🏙️","🤫"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zou graag bij haar slapen.", en: "I would like to sleep at her place.", tags: ["haar"], visuals: ["👦","😴","👧"] },
            { nl: "Hanu zou nooit slapen zonder iets te knuffelen.", en: "Hanu would never sleep without something to cuddle.", tags: ["iets"], visuals: ["👦","😴","🧸"] }
          ],
          natural: [
            { nl: "Krish zou het liefst in de tent slapen, want dat is spannender dan zijn bed.", en: "Krish would most like to sleep in the tent, because that is more exciting than his bed.", tags: ["want","comparative"], visuals: ["👦","⛺","😴","🛏️"] },
            { nl: "Strea zou langer slapen, maar de haan van de buren kraait te vroeg.", en: "Strea would sleep longer, but the neighbours' rooster crows too early.", tags: ["maar","comparative"], visuals: ["👧","😴","🐓","🌅"] }
          ]
        }
      },
      imperative: {
        office: {
          simple: [
            { nl: "Slaap goed en bel me morgen!", en: "Sleep well and call me tomorrow!", tags: ["me"], visuals: ["😴","📞","📅"] },
            { nl: "Slaap vannacht bij ons in Gent!", en: "Sleep at our place in Ghent tonight!", tags: ["ons"], visuals: ["😴","🌙","👥","🏙️"] }
          ],
          natural: [
            { nl: "Slaap vannacht langer dan vorige week, want morgen heb je de belangrijkste presentatie.", en: "Sleep longer tonight than last week, because tomorrow you have the most important presentation.", tags: ["want","comparative"], visuals: ["😴","🌙","📊"] },
            { nl: "Slaap liever wat vroeger, omdat de trein naar Brussel om zes uur vertrekt.", en: "Better go to sleep a bit earlier, because the train to Brussels leaves at six.", tags: ["omdat","comparative"], visuals: ["😴","⏰","🚆","🕕"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Slaap lekker en droom van iets moois!", en: "Sleep tight and dream of something lovely!", tags: ["iets"], visuals: ["😴","💭","✨"] },
            { nl: "Slaap vannacht maar bij ons in de tent!", en: "Just sleep with us in the tent tonight!", tags: ["ons"], visuals: ["😴","🌙","👥","⛺"] }
          ],
          natural: [
            { nl: "Slaap wat langer, Hanu, want morgen wordt de drukste dag van de week.", en: "Sleep a bit longer, Hanu, because tomorrow will be the busiest day of the week.", tags: ["want","comparative"], visuals: ["😴","👦","📅"] },
            { nl: "Slaap nu maar, Krish, omdat je morgen vroeger op moet dan gewoonlijk.", en: "Go to sleep now, Krish, because you have to get up earlier than usual tomorrow.", tags: ["omdat","comparative"], visuals: ["😴","👦","⏰"] }
          ]
        }
      },
      passive_pres: { office: { simple: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }], natural: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }] }, kids: { simple: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }], natural: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }] } },
      passive_past: { office: { simple: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }], natural: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }] }, kids: { simple: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }], natural: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }] } }
    }
  },

  // ─── wonen ───
  {
    cat: "Daily Life", en: "to live (reside)", nl: "wonen", emoji: "🏠",
    ik: "woon", jij: "woont", hij: "woont", pastIk: "woonde", pastRest: "woonden",
    participle: "gewoond", aux: "hebben", pp: "—", pp2: "—",
    sentences: {
      infinitive: {
        office: {
          simple: [
            { nl: "Wij wonen vlak bij hem in Gent.", en: "We live right near him in Ghent.", tags: ["hem"], visuals: ["👥","🏠","👨","🏙️"] },
            { nl: "Thomas wil dichter bij iemand van het team wonen.", en: "Thomas wants to live closer to someone from the team.", tags: ["iemand"], visuals: ["👨","🏠","🙋","👥"] }
          ],
          natural: [
            { nl: "Wij wonen liever in Gent dan in Brussel, omdat de stad gezelliger is.", en: "We prefer living in Ghent to Brussels, because the city is cosier.", tags: ["omdat","comparative"], visuals: ["👥","🏙️","🏙️","😊"] },
            { nl: "Zij wonen verder van kantoor dan Lars, maar ze fietsen toch elke dag.", en: "They live further from the office than Lars, but they still cycle every day.", tags: ["maar","comparative"], visuals: ["👥","🏠","🏢","🚲"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij wonen naast haar in het dorp.", en: "We live next to her in the village.", tags: ["haar"], visuals: ["👥","🏠","👧","🏘️"] },
            { nl: "Zij wonen vlak bij iemand van de klas.", en: "They live right near someone from the class.", tags: ["iemand"], visuals: ["👥","🏠","🙋","🏫"] }
          ],
          natural: [
            { nl: "Wij wonen dichter bij school dan Hanu, dus wij kunnen langer slapen.", en: "We live closer to school than Hanu, so we can sleep longer.", tags: ["dus","comparative"], visuals: ["👥","🏠","🏫","😴"] },
            { nl: "Zij wonen in het grootste huis van het dorp, hoewel ze maar met drie zijn.", en: "They live in the biggest house in the village, although there are only three of them.", tags: ["hoewel","comparative"], visuals: ["👥","🏡","🏘️"] }
          ]
        }
      },
      ik_pres: {
        office: {
          simple: [
            { nl: "Ik woon in Gent, vlak bij hem.", en: "I live in Ghent, right near him.", tags: ["hem"], visuals: ["👨","🏙️","👨"] },
            { nl: "Ik woon in Antwerpen, ver van iedereen.", en: "I live in Antwerp, far from everyone.", tags: ["iedereen"], visuals: ["👨","🏙️","👥"] }
          ],
          natural: [
            { nl: "Ik woon nu dichter bij kantoor, dus ik ben veel sneller op het werk.", en: "I now live closer to the office, so I get to work much faster.", tags: ["dus","comparative"], visuals: ["👨","🏠","🏢","⚡"] },
            { nl: "Ik woon liever in Gent dan in Antwerpen, want de sfeer is er rustiger.", en: "I prefer living in Ghent to Antwerp, because the atmosphere is calmer there.", tags: ["want","comparative"], visuals: ["👨","🏙️","😌"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik woon in het huis naast haar.", en: "I live in the house next to her.", tags: ["haar"], visuals: ["👦","🏠","👧"] },
            { nl: "Ik woon vlak bij iemand met een paard.", en: "I live right near someone with a horse.", tags: ["iemand"], visuals: ["👧","🏠","🙋","🐴"] }
          ],
          natural: [
            { nl: "Ik woon verder van school dan Strea, maar ik fiets wel sneller.", en: "I live further from school than Strea, but I do cycle faster.", tags: ["maar","comparative"], visuals: ["👦","🏠","🏫","🚲"] },
            { nl: "Ik woon het dichtst bij het bos, omdat ons huis aan de rand staat.", en: "I live the closest to the woods, because our house is on the edge.", tags: ["omdat","comparative"], visuals: ["👧","🏠","🌲"] }
          ]
        }
      },
      jij_pres: {
        office: {
          simple: [
            { nl: "Woon jij nog altijd bij hem?", en: "Do you still live with him?", tags: ["hem"], visuals: ["👤","🏠","👨","❓"] },
            { nl: "Jij woont vlak bij iemand van ons team.", en: "You live right near someone from our team.", tags: ["iemand"], visuals: ["👤","🏠","🙋","👥"] }
          ],
          natural: [
            { nl: "Woon jij verder van kantoor dan Thomas, want je bent altijd later?", en: "Do you live further from the office than Thomas, because you are always later?", tags: ["want","comparative"], visuals: ["👤","🏠","🏢","⏰","❓"] },
            { nl: "Jij woont mooier dan wij, omdat je appartement uitkijkt op de Leie.", en: "You live in a nicer place than us, because your flat looks out on the Leie.", tags: ["omdat","comparative"], visuals: ["👤","🏢","🌊"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Woon jij in de straat naast haar?", en: "Do you live in the street next to her?", tags: ["haar"], visuals: ["👤","🏘️","👧","❓"] },
            { nl: "Jij woont vlak bij iemand met kippen.", en: "You live right near someone with chickens.", tags: ["iemand"], visuals: ["👤","🏠","🙋","🐔"] }
          ],
          natural: [
            { nl: "Jij woont dichter bij het park dan ik, dus jij speelt er vaker.", en: "You live closer to the park than me, so you play there more often.", tags: ["dus","comparative"], visuals: ["👤","🏠","🌳","⚽"] },
            { nl: "Woon jij in het oudste huis van het dorp, want het heeft een toren?", en: "Do you live in the oldest house in the village, because it has a tower?", tags: ["want","comparative"], visuals: ["👤","🏰","🏘️","❓"] }
          ]
        }
      },
      hij_pres: {
        office: {
          simple: [
            { nl: "Lars woont vlak bij haar in Gent.", en: "Lars lives right near her in Ghent.", tags: ["haar"], visuals: ["👨","🏠","👩","🏙️"] },
            { nl: "Thomas woont nog bij iemand van zijn familie.", en: "Thomas still lives with someone from his family.", tags: ["iemand"], visuals: ["👨","🏠","👪"] }
          ],
          natural: [
            { nl: "Lotte woont verder van kantoor dan Lars, maar ze is er altijd vroeger.", en: "Lotte lives further from the office than Lars, but she is always there earlier.", tags: ["maar","comparative"], visuals: ["👩","🏠","🏢","👨","⏰"] },
            { nl: "Thomas woont goedkoper dan vroeger, omdat hij een appartement deelt met twee vrienden.", en: "Thomas lives more cheaply than before, because he shares a flat with two friends.", tags: ["omdat","comparative"], visuals: ["👨","💶","🏢","👥"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Hanu woont naast hem in de Kerkstraat.", en: "Hanu lives next to him in Church Street.", tags: ["hem"], visuals: ["👦","🏠","👦","⛪"] },
            { nl: "Strea woont vlak bij iemand met een grote hond.", en: "Strea lives right near someone with a big dog.", tags: ["iemand"], visuals: ["👧","🏠","🙋","🐕"] }
          ],
          natural: [
            { nl: "Krish woont het dichtst bij school, dus hij komt altijd als eerste aan.", en: "Krish lives the closest to school, so he always arrives first.", tags: ["dus","comparative"], visuals: ["👦","🏠","🏫","🥇"] },
            { nl: "Hanu woont verder weg dan Strea, want zijn huis ligt achter de molen.", en: "Hanu lives further away than Strea, because his house is behind the mill.", tags: ["want","comparative"], visuals: ["👦","🏠","👧","🌬️"] }
          ]
        }
      },
      ik_past: {
        office: {
          simple: [
            { nl: "Ik woonde vroeger vlak bij hem.", en: "I used to live right near him.", tags: ["hem"], visuals: ["👨","🏠","👨"] },
            { nl: "Ik woonde in Brussel bij iemand van het werk.", en: "In Brussels I lived with someone from work.", tags: ["iemand"], visuals: ["👨","🏙️","🙋","🏢"] }
          ],
          natural: [
            { nl: "Ik woonde vroeger verder van kantoor, dus ik nam elke dag de trein.", en: "I used to live further from the office, so I took the train every day.", tags: ["dus","comparative"], visuals: ["👨","🏠","🏢","🚆"] },
            { nl: "Ik woonde in Antwerpen goedkoper dan nu, maar het appartement was veel kleiner.", en: "I lived more cheaply in Antwerp than now, but the flat was much smaller.", tags: ["maar","comparative"], visuals: ["👨","🏙️","💶","🏢"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik woonde vroeger naast haar in het dorp.", en: "I used to live next to her in the village.", tags: ["haar"], visuals: ["👦","🏠","👧","🏘️"] },
            { nl: "Ik woonde vroeger bij iemand met een boerderij.", en: "I used to live with someone who had a farm.", tags: ["iemand"], visuals: ["👧","🏠","🙋","🚜"] }
          ],
          natural: [
            { nl: "Ik woonde vroeger dichter bij het bos, omdat oma daar een huisje had.", en: "I used to live closer to the woods, because grandma had a little house there.", tags: ["omdat","comparative"], visuals: ["👦","🌲","👵","🏡"] },
            { nl: "Ik woonde vroeger in een kleiner huis, maar ik had wel een grotere tuin.", en: "I used to live in a smaller house, but I did have a bigger garden.", tags: ["maar","comparative"], visuals: ["👧","🏠","🌳"] }
          ]
        }
      },
      rest_past: {
        office: {
          simple: [
            { nl: "Wij woonden vroeger naast hem in Gent.", en: "We used to live next to him in Ghent.", tags: ["hem"], visuals: ["👥","🏠","👨","🏙️"] },
            { nl: "Zij woonden bij iemand in Leuven tijdens hun studie.", en: "They lived with someone in Leuven during their studies.", tags: ["iemand"], visuals: ["👥","🏠","🙋","🎓"] }
          ],
          natural: [
            { nl: "Lars en Lotte woonden vroeger dichter bij elkaar, dus ze fietsten samen.", en: "Lars and Lotte used to live closer to each other, so they cycled together.", tags: ["dus","comparative"], visuals: ["👨","👩","🏠","🚲"] },
            { nl: "Wij woonden in Brussel duurder dan nu, omdat de huurprijzen daar hoger zijn.", en: "We lived more expensively in Brussels than now, because rents are higher there.", tags: ["omdat","comparative"], visuals: ["👥","🏙️","💶","📈"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij woonden vroeger vlak bij haar.", en: "We used to live right near her.", tags: ["haar"], visuals: ["👥","🏠","👧"] },
            { nl: "Zij woonden vroeger bij iemand op de boerderij.", en: "They used to live with someone on the farm.", tags: ["iemand"], visuals: ["👥","🏠","🙋","🚜"] }
          ],
          natural: [
            { nl: "Krish en Strea woonden vroeger verder uit elkaar, maar nu zijn ze buren.", en: "Krish and Strea used to live further apart, but now they are neighbours.", tags: ["maar","comparative"], visuals: ["👦","👧","🏠","🏠"] },
            { nl: "Wij woonden vroeger in de kleinste straat van het dorp, want papa hield van rust.", en: "We used to live in the smallest street in the village, because dad liked peace and quiet.", tags: ["want","comparative"], visuals: ["👥","🏘️","👨","😌"] }
          ]
        }
      },
      participle: {
        office: {
          simple: [
            { nl: "Heb jij ooit bij hem gewoond?", en: "Have you ever lived with him?", tags: ["hem"], visuals: ["👤","🏠","👨","❓"] },
            { nl: "Lotte heeft nooit bij iemand anders gewoond.", en: "Lotte has never lived with anyone else.", tags: ["iemand"], visuals: ["👩","🏠","🙋"] }
          ],
          natural: [
            { nl: "Thomas heeft langer in Brussel gewoond dan in Gent, maar Gent voelt meer als thuis.", en: "Thomas has lived longer in Brussels than in Ghent, but Ghent feels more like home.", tags: ["maar","comparative"], visuals: ["👨","🏙️","🏙️","❤️"] },
            { nl: "Lars heeft in Antwerpen goedkoper gewoond, omdat hij een kamer huurde bij zijn tante.", en: "Lars lived more cheaply in Antwerp, because he rented a room from his aunt.", tags: ["omdat","comparative"], visuals: ["👨","🏙️","💶","👩"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Heb jij ooit naast haar gewoond?", en: "Have you ever lived next to her?", tags: ["haar"], visuals: ["👤","🏠","👧","❓"] },
            { nl: "Niemand heeft ooit in die oude molen gewoond.", en: "Nobody has ever lived in that old mill.", tags: ["niemand"], visuals: ["🌬️","🏚️"] }
          ],
          natural: [
            { nl: "Hanu heeft het langst in het dorp gewoond, dus hij kent iedereen.", en: "Hanu has lived in the village the longest, so he knows everyone.", tags: ["dus","comparative","iedereen"], visuals: ["👦","🏘️","👥"] },
            { nl: "Strea heeft vroeger in een grotere stad gewoond, want haar papa werkte daar.", en: "Strea used to live in a bigger city, because her dad worked there.", tags: ["want","comparative"], visuals: ["👧","🏙️","👨","💼"] }
          ]
        }
      },
      perfect: {
        office: {
          simple: [
            { nl: "Ik heb twee jaar bij hem gewoond.", en: "I lived with him for two years.", tags: ["hem"], visuals: ["👨","2️⃣","🏠","👨"] },
            { nl: "Heeft iemand van jullie in Brussel gewoond?", en: "Has any of you lived in Brussels?", tags: ["iemand"], visuals: ["🙋","🏙️","❓"] }
          ],
          natural: [
            { nl: "Lotte heeft vroeger dichter bij de zee gewoond, omdat ze graag surfte in Oostende.", en: "Lotte used to live closer to the sea, because she liked surfing in Ostend.", tags: ["omdat","comparative"], visuals: ["👩","🌊","🏄","🏖️"] },
            { nl: "Wij hebben in Gent gezelliger gewoond dan in Brussel, maar de huur was hoger.", en: "We lived more cosily in Ghent than in Brussels, but the rent was higher.", tags: ["maar","comparative"], visuals: ["👥","🏙️","😊","💶"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik heb een jaar bij haar gewoond.", en: "I lived with her for a year.", tags: ["haar"], visuals: ["👦","📅","🏠","👧"] },
            { nl: "Heeft iemand ooit in die boomhut gewoond?", en: "Has anyone ever lived in that tree house?", tags: ["iemand"], visuals: ["🙋","🌳","🛖","❓"] }
          ],
          natural: [
            { nl: "Krish heeft vroeger verder van school gewoond, dus hij nam elke dag de bus.", en: "Krish used to live further from school, so he took the bus every day.", tags: ["dus","comparative"], visuals: ["👦","🏠","🏫","🚌"] },
            { nl: "Wij hebben in het kleinste huis van de straat gewoond, hoewel we met vijf waren.", en: "We lived in the smallest house on the street, although there were five of us.", tags: ["hoewel","comparative"], visuals: ["👥","🏠","🏘️","5️⃣"] }
          ]
        }
      },
      pluperfect: {
        office: {
          simple: [
            { nl: "Ik had al eens bij hem gewoond.", en: "I had lived with him once before.", tags: ["hem"], visuals: ["👨","🏠","👨"] },
            { nl: "Niemand had ooit in dat appartement gewoond.", en: "Nobody had ever lived in that flat.", tags: ["niemand"], visuals: ["🏢","🆕"] }
          ],
          natural: [
            { nl: "Lars had vroeger langer in Leuven gewoond, dus hij kende de stad beter.", en: "Lars had lived longer in Leuven before, so he knew the city better.", tags: ["dus","comparative"], visuals: ["👨","🏙️","🗺️"] },
            { nl: "Thomas had goedkoper gewoond in Brussel, maar hij miste zijn vrienden uit Gent.", en: "Thomas had lived more cheaply in Brussels, but he missed his friends from Ghent.", tags: ["maar","comparative"], visuals: ["👨","🏙️","💶","👥"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Oma had vroeger naast haar gewoond.", en: "Grandma had once lived next to her.", tags: ["haar"], visuals: ["👵","🏠","👧"] },
            { nl: "Niemand had ooit in de oude toren gewoond.", en: "Nobody had ever lived in the old tower.", tags: ["niemand"], visuals: ["🏰","🏚️"] }
          ],
          natural: [
            { nl: "Hanu had langer in het dorp gewoond dan Krish, want hij was er geboren.", en: "Hanu had lived in the village longer than Krish, because he was born there.", tags: ["want","comparative"], visuals: ["👦","🏘️","👦","👶"] },
            { nl: "Strea had vroeger in een groter huis gewoond, omdat haar familie toen groter was.", en: "Strea had lived in a bigger house before, because her family was bigger then.", tags: ["omdat","comparative"], visuals: ["👧","🏡","👪"] }
          ]
        }
      },
      future: {
        office: {
          simple: [
            { nl: "Ik zal volgend jaar dichter bij hem wonen.", en: "Next year I will live closer to him.", tags: ["hem"], visuals: ["👨","📅","🏠","👨"] },
            { nl: "Zal iemand van het team in Antwerpen wonen?", en: "Will anyone from the team live in Antwerp?", tags: ["iemand"], visuals: ["🙋","👥","🏙️","❓"] }
          ],
          natural: [
            { nl: "Thomas zal dichter bij kantoor wonen, omdat hij de lange treinritten beu is.", en: "Thomas will live closer to the office, because he is fed up with the long train rides.", tags: ["omdat","comparative"], visuals: ["👨","🏠","🏢","🚆"] },
            { nl: "Wij zullen goedkoper wonen dan nu, want we verhuizen naar een kleiner appartement.", en: "We will live more cheaply than now, because we are moving to a smaller flat.", tags: ["want","comparative"], visuals: ["👥","💶","📦","🏢"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zal later naast haar wonen.", en: "Later I will live next to her.", tags: ["haar"], visuals: ["👦","🏠","👧"] },
            { nl: "Zal iemand ooit in de boomhut wonen?", en: "Will anyone ever live in the tree house?", tags: ["iemand"], visuals: ["🙋","🌳","🛖","❓"] }
          ],
          natural: [
            { nl: "Krish zal later in een groter huis wonen, want hij wil drie honden.", en: "Krish will live in a bigger house later, because he wants three dogs.", tags: ["want","comparative"], visuals: ["👦","🏡","🐕","3️⃣"] },
            { nl: "Wij zullen dichter bij oma wonen, dus we kunnen haar vaker bezoeken.", en: "We will live closer to grandma, so we can visit her more often.", tags: ["dus","comparative","haar"], visuals: ["👥","🏠","👵","🤗"] }
          ]
        }
      },
      conditional: {
        office: {
          simple: [
            { nl: "Ik zou graag dichter bij hem wonen.", en: "I would like to live closer to him.", tags: ["hem"], visuals: ["👨","🏠","👨"] },
            { nl: "Zou iemand van jullie in Brussel willen wonen?", en: "Would any of you want to live in Brussels?", tags: ["iemand"], visuals: ["🙋","🏙️","❓"] }
          ],
          natural: [
            { nl: "Lotte zou liever in Gent wonen, maar haar werk ligt dichter bij Antwerpen.", en: "Lotte would rather live in Ghent, but her work is closer to Antwerp.", tags: ["maar","comparative"], visuals: ["👩","🏙️","💼","🏙️"] },
            { nl: "Ik zou goedkoper wonen in een dorp, omdat de huurprijzen daar lager zijn.", en: "I would live more cheaply in a village, because rents are lower there.", tags: ["omdat","comparative"], visuals: ["👨","💶","🏘️","📉"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zou graag naast haar wonen.", en: "I would like to live next to her.", tags: ["haar"], visuals: ["👦","🏠","👧"] },
            { nl: "Zou iemand in een boomhut willen wonen?", en: "Would anyone want to live in a tree house?", tags: ["iemand"], visuals: ["🙋","🌳","🛖","❓"] }
          ],
          natural: [
            { nl: "Strea zou liever aan zee wonen, want het strand is mooier dan het bos.", en: "Strea would rather live by the sea, because the beach is prettier than the woods.", tags: ["want","comparative"], visuals: ["👧","🌊","🏖️","🌲"] },
            { nl: "Krish zou dichter bij Hanu wonen, omdat ze dan elke dag samen spelen.", en: "Krish would live closer to Hanu, because then they would play together every day.", tags: ["omdat","comparative"], visuals: ["👦","🏠","👦","⚽"] }
          ]
        }
      },
      imperative: {
        office: {
          simple: [
            { nl: "Woon eerst een jaar bij ons in Gent!", en: "Live with us in Ghent for a year first!", tags: ["ons"], visuals: ["🏠","📅","👥","🏙️"] },
            { nl: "Woon dicht bij iemand van het team!", en: "Live close to someone from the team!", tags: ["iemand"], visuals: ["🏠","🙋","👥"] }
          ],
          natural: [
            { nl: "Woon liever dichter bij kantoor, want de trein uit Antwerpen is vaak te laat.", en: "Better live closer to the office, because the train from Antwerp is often late.", tags: ["want","comparative"], visuals: ["🏠","🏢","🚆","⏰"] },
            { nl: "Woon eerst in een kleiner appartement, omdat de huurprijzen in Gent hoog zijn.", en: "Live in a smaller flat first, because rents in Ghent are high.", tags: ["omdat","comparative"], visuals: ["🏢","💶","🏙️"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Woon later maar naast ons, Krish!", en: "Just live next to us later, Krish!", tags: ["ons"], visuals: ["🏠","👥","👦"] },
            { nl: "Woon nooit in iets zonder tuin!", en: "Never live in anything without a garden!", tags: ["iets"], visuals: ["🏠","🌳"] }
          ],
          natural: [
            { nl: "Woon later dichter bij oma, want zij wordt elk jaar wat ouder.", en: "Live closer to grandma later, because she gets a bit older every year.", tags: ["want","comparative"], visuals: ["🏠","👵","🎂"] },
            { nl: "Woon later in het grootste huis, dus we kunnen er allemaal komen spelen!", en: "Live in the biggest house later, so we can all come and play there!", tags: ["dus","comparative"], visuals: ["🏡","👥","⚽"] }
          ]
        }
      },
      passive_pres: { office: { simple: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }], natural: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }] }, kids: { simple: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }], natural: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }] } },
      passive_past: { office: { simple: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }], natural: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }] }, kids: { simple: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }], natural: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }] } }
    }
  }
]);

// ─── Batch 3: koken, wassen, opstaan ───
window.NEW_VERBS = (window.NEW_VERBS || []).concat([
  // ─── koken ───
  {
    cat: "Daily Life", en: "to cook", nl: "koken", emoji: "🍳",
    ik: "kook", jij: "kookt", hij: "kookt", pastIk: "kookte", pastRest: "kookten",
    participle: "gekookt", aux: "hebben", pp: "wordt gekookt", pp2: "werd gekookt",
    sentences: {
      infinitive: {
        office: {
          simple: [
            { nl: "Wij koken vanavond samen met haar.", en: "We are cooking together with her tonight.", tags: ["haar"], visuals: ["👥","🌙","🍳","👩"] },
            { nl: "Thomas wil iets Indisch koken voor het team.", en: "Thomas wants to cook something Indian for the team.", tags: ["iets"], visuals: ["👨","🍛","👥"] }
          ],
          natural: [
            { nl: "Wij koken liever zelf dan te bestellen, omdat het goedkoper en gezonder is.", en: "We prefer cooking ourselves to ordering, because it is cheaper and healthier.", tags: ["omdat","comparative"], visuals: ["👥","🍳","📱","💶"] },
            { nl: "Zij koken vanavond sneller dan normaal, want de teambuilding begint om zeven uur.", en: "They are cooking faster than usual tonight, because the team building starts at seven.", tags: ["want","comparative"], visuals: ["👥","⚡","🍳","🕖"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij koken vandaag pasta met hem.", en: "We are cooking pasta with him today.", tags: ["hem"], visuals: ["👥","🍝","👦"] },
            { nl: "Strea wil iets lekkers koken voor mama.", en: "Strea wants to cook something tasty for mum.", tags: ["iets"], visuals: ["👧","🍳","👩"] }
          ],
          natural: [
            { nl: "Wij koken de lekkerste soep van het dorp, want oma geeft ons haar recept.", en: "We cook the tastiest soup in the village, because grandma gives us her recipe.", tags: ["want","comparative","ons"], visuals: ["👥","🍲","🏘️","👵","📜"] },
            { nl: "Zij koken trager dan papa, maar hun pannenkoeken zijn toch het mooiste.", en: "They cook slower than dad, but their pancakes are still the prettiest.", tags: ["maar","comparative"], visuals: ["👥","🐢","👨","🥞"] }
          ]
        }
      },
      ik_pres: {
        office: {
          simple: [
            { nl: "Ik kook vanavond voor hem en Lotte.", en: "I am cooking for him and Lotte tonight.", tags: ["hem"], visuals: ["👨","🍳","👨","👩"] },
            { nl: "Ik kook nooit iets met vis.", en: "I never cook anything with fish.", tags: ["iets"], visuals: ["👨","🍳","🐟"] }
          ],
          natural: [
            { nl: "Ik kook 's avonds liever dan 's middags, omdat ik dan meer tijd heb.", en: "I prefer cooking in the evening to lunchtime, because I have more time then.", tags: ["omdat","comparative"], visuals: ["👨","🌙","🍳","⏰"] },
            { nl: "Ik kook gezonder dan vroeger, want ik neem mijn lunch mee naar kantoor.", en: "I cook healthier than before, because I take my lunch to the office.", tags: ["want","comparative"], visuals: ["👨","🥗","🍱","🏢"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik kook een ei voor haar.", en: "I am boiling an egg for her.", tags: ["haar"], visuals: ["👦","🥚","👧"] },
            { nl: "Ik kook iets lekkers met papa.", en: "I am cooking something tasty with dad.", tags: ["iets"], visuals: ["👧","🍳","👨"] }
          ],
          natural: [
            { nl: "Ik kook sneller dan Hanu, maar zijn pannenkoeken zijn wel ronder.", en: "I cook faster than Hanu, but his pancakes are rounder.", tags: ["maar","comparative"], visuals: ["👦","⚡","👦","🥞"] },
            { nl: "Ik kook het liefst spaghetti, omdat dat het makkelijkste recept is.", en: "I like cooking spaghetti best, because that is the easiest recipe.", tags: ["omdat","comparative"], visuals: ["👧","🍝","📜"] }
          ]
        }
      },
      jij_pres: {
        office: {
          simple: [
            { nl: "Kook jij vanavond iets voor ons?", en: "Are you cooking something for us tonight?", tags: ["iets","ons"], visuals: ["👤","🍳","👥","❓"] },
            { nl: "Jij kookt altijd veel te veel voor iedereen.", en: "You always cook far too much for everyone.", tags: ["iedereen"], visuals: ["👤","🍲","👥"] }
          ],
          natural: [
            { nl: "Jij kookt beter dan Lars, dus jij maakt het eten voor het teamfeest.", en: "You cook better than Lars, so you are making the food for the team party.", tags: ["dus","comparative"], visuals: ["👤","👨‍🍳","👨","🎉"] },
            { nl: "Kook jij vandaag lichter dan gisteren, omdat Thomas geen vlees meer eet?", en: "Are you cooking lighter than yesterday, because Thomas doesn't eat meat anymore?", tags: ["omdat","comparative"], visuals: ["👤","🥗","👨","🥩"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Kook jij vanavond soep voor haar?", en: "Are you cooking soup for her tonight?", tags: ["haar"], visuals: ["👤","🍲","👧","❓"] },
            { nl: "Jij kookt nooit iets zonder hulp.", en: "You never cook anything without help.", tags: ["iets"], visuals: ["👤","🍳","🤝"] }
          ],
          natural: [
            { nl: "Jij kookt lekkerder dan ik, want jij gebruikt de verse kruiden van oma.", en: "You cook tastier food than me, because you use grandma's fresh herbs.", tags: ["want","comparative"], visuals: ["👤","😋","🌿","👵"] },
            { nl: "Kook jij meer rijst dan gisteren, omdat Hanu vandaag komt eten?", en: "Are you cooking more rice than yesterday, because Hanu is coming to eat today?", tags: ["omdat","comparative"], visuals: ["👤","🍚","👦","❓"] }
          ]
        }
      },
      hij_pres: {
        office: {
          simple: [
            { nl: "Lars kookt vanavond voor haar in Gent.", en: "Lars is cooking for her in Ghent tonight.", tags: ["haar"], visuals: ["👨","🍳","👩","🏙️"] },
            { nl: "Lotte kookt iets speciaals voor de klant.", en: "Lotte is cooking something special for the client.", tags: ["iets"], visuals: ["👩","🍳","✨","🤝"] }
          ],
          natural: [
            { nl: "Thomas kookt de lekkerste curry van het team, omdat zijn moeder hem alles leerde.", en: "Thomas cooks the tastiest curry on the team, because his mother taught him everything.", tags: ["omdat","comparative","hem"], visuals: ["👨","🍛","👥","👩"] },
            { nl: "Lotte kookt sneller dan Lars, maar zijn gerechten zijn wel creatiever.", en: "Lotte cooks faster than Lars, but his dishes are more creative.", tags: ["maar","comparative"], visuals: ["👩","⚡","👨","🎨"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Papa kookt vanavond pannenkoeken voor hem.", en: "Dad is cooking pancakes for him tonight.", tags: ["hem"], visuals: ["👨","🌙","🥞","👦"] },
            { nl: "Hanu kookt niets zonder de hulp van oma.", en: "Hanu cooks nothing without grandma's help.", tags: ["niets"], visuals: ["👦","🍳","👵"] }
          ],
          natural: [
            { nl: "Oma kookt beter dan iedereen in het dorp, want ze kookt al vijftig jaar.", en: "Grandma cooks better than anyone in the village, because she has been cooking for fifty years.", tags: ["want","comparative"], visuals: ["👵","👨‍🍳","🏘️","5️⃣"] },
            { nl: "Krish kookt trager dan Strea, dus zij helpt hem met de groenten.", en: "Krish cooks slower than Strea, so she helps him with the vegetables.", tags: ["dus","comparative","hem"], visuals: ["👦","🐢","👧","🥕"] }
          ]
        }
      },
      ik_past: {
        office: {
          simple: [
            { nl: "Ik kookte gisteren pasta voor hem.", en: "I cooked pasta for him yesterday.", tags: ["hem"], visuals: ["👨","🍝","👨"] },
            { nl: "Ik kookte iets nieuws voor het teamfeest.", en: "I cooked something new for the team party.", tags: ["iets"], visuals: ["👨","🍳","🆕","🎉"] }
          ],
          natural: [
            { nl: "Ik kookte gisteren meer dan nodig, omdat ik dacht dat Thomas ook kwam.", en: "I cooked more than necessary yesterday, because I thought Thomas was coming too.", tags: ["omdat","comparative"], visuals: ["👨","🍲","💭","👨"] },
            { nl: "Ik kookte vroeger vaker dan nu, maar nu werk ik veel langer.", en: "I used to cook more often than now, but now I work much longer.", tags: ["maar","comparative"], visuals: ["👨","🍳","💻","⏰"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik kookte een eitje voor haar.", en: "I boiled a little egg for her.", tags: ["haar"], visuals: ["👦","🥚","👧"] },
            { nl: "Ik kookte niets alleen, papa hielp mij.", en: "I cooked nothing alone, dad helped me.", tags: ["niets"], visuals: ["👧","🍳","👨","🤝"] }
          ],
          natural: [
            { nl: "Ik kookte de soep langer dan oma, dus hij was een beetje te dik.", en: "I cooked the soup longer than grandma, so it was a bit too thick.", tags: ["dus","comparative"], visuals: ["👦","🍲","⏰","👵"] },
            { nl: "Ik kookte gisteren sneller dan Krish, want ik had alles al gesneden.", en: "I cooked faster than Krish yesterday, because I had already chopped everything.", tags: ["want","comparative"], visuals: ["👧","⚡","👦","🔪"] }
          ]
        }
      },
      rest_past: {
        office: {
          simple: [
            { nl: "Wij kookten gisteren samen met haar.", en: "We cooked together with her yesterday.", tags: ["haar"], visuals: ["👥","🍳","👩"] },
            { nl: "Zij kookten iets Vlaams voor de klanten.", en: "They cooked something Flemish for the clients.", tags: ["iets"], visuals: ["👥","🍲","🦁","🤝"] }
          ],
          natural: [
            { nl: "Wij kookten op de teamdag langer dan gepland, want niemand kon goed snijden.", en: "We cooked longer than planned on the team day, because nobody could chop well.", tags: ["want","comparative","niemand"], visuals: ["👥","🍳","⏰","🔪"] },
            { nl: "Lars en Thomas kookten het beste stoofvlees, hoewel ze het nooit eerder hadden gemaakt.", en: "Lars and Thomas cooked the best Flemish stew, although they had never made it before.", tags: ["hoewel","comparative"], visuals: ["👨","👨","🍲","🏆"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij kookten soep samen met hem.", en: "We cooked soup together with him.", tags: ["hem"], visuals: ["👥","🍲","👦"] },
            { nl: "Jullie kookten iets lekkers voor oma.", en: "You all cooked something tasty for grandma.", tags: ["iets"], visuals: ["👥","🍳","👵"] }
          ],
          natural: [
            { nl: "Krish en Strea kookten sneller dan Hanu, omdat zij het recept al kenden.", en: "Krish and Strea cooked faster than Hanu, because they already knew the recipe.", tags: ["omdat","comparative"], visuals: ["👦","👧","⚡","👦","📜"] },
            { nl: "Wij kookten meer pasta dan nodig, dus de buren kregen ook een bord.", en: "We cooked more pasta than necessary, so the neighbours got a plate too.", tags: ["dus","comparative"], visuals: ["👥","🍝","🏠","🍽️"] }
          ]
        }
      },
      participle: {
        office: {
          simple: [
            { nl: "Heb jij al iets gekookt vanavond?", en: "Have you cooked anything yet tonight?", tags: ["iets"], visuals: ["👤","🍳","🌙","❓"] },
            { nl: "Lars heeft nog nooit voor haar gekookt.", en: "Lars has never cooked for her.", tags: ["haar"], visuals: ["👨","🍳","👩"] }
          ],
          natural: [
            { nl: "Thomas heeft vandaag beter gekookt dan ooit, want hij volgde een kookcursus in Antwerpen.", en: "Thomas cooked better than ever today, because he took a cooking course in Antwerp.", tags: ["want","comparative"], visuals: ["👨","👨‍🍳","🎓","🏙️"] },
            { nl: "Lotte heeft meer soep gekookt dan nodig, dus iedereen krijgt een potje mee.", en: "Lotte has cooked more soup than necessary, so everyone gets a jar to take home.", tags: ["dus","comparative","iedereen"], visuals: ["👩","🍲","👥","🫙"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Heb jij al iets gekookt met papa?", en: "Have you cooked anything with dad yet?", tags: ["iets"], visuals: ["👤","🍳","👨","❓"] },
            { nl: "Oma heeft vandaag nog niets gekookt.", en: "Grandma hasn't cooked anything yet today.", tags: ["niets"], visuals: ["👵","🍳"] }
          ],
          natural: [
            { nl: "Strea heeft de lekkerste soep gekookt, omdat ze verse groenten uit de tuin gebruikte.", en: "Strea cooked the tastiest soup, because she used fresh vegetables from the garden.", tags: ["omdat","comparative"], visuals: ["👧","🍲","🥕","🌱"] },
            { nl: "Krish heeft langer gekookt dan Hanu, maar zijn rijst is toch nog hard.", en: "Krish has cooked longer than Hanu, but his rice is still hard.", tags: ["maar","comparative"], visuals: ["👦","⏰","👦","🍚"] }
          ]
        }
      },
      perfect: {
        office: {
          simple: [
            { nl: "Ik heb gisteren voor hem gekookt.", en: "I cooked for him yesterday.", tags: ["hem"], visuals: ["👨","🍳","👨"] },
            { nl: "Heeft iemand van jullie ooit mosselen gekookt?", en: "Has any of you ever cooked mussels?", tags: ["iemand"], visuals: ["🙋","🦪","❓"] }
          ],
          natural: [
            { nl: "Wij hebben op de teamdag gezonder gekookt dan vorig jaar, want Lotte koos de recepten.", en: "We cooked healthier on the team day than last year, because Lotte chose the recipes.", tags: ["want","comparative"], visuals: ["👥","🥗","👩","📜"] },
            { nl: "Lars heeft de mosselen langer gekookt dan nodig, hoewel Lotte hem waarschuwde.", en: "Lars cooked the mussels longer than necessary, although Lotte warned him.", tags: ["hoewel","comparative","hem"], visuals: ["👨","🦪","⏰","👩","⚠️"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik heb een eitje voor haar gekookt.", en: "I boiled a little egg for her.", tags: ["haar"], visuals: ["👦","🥚","👧"] },
            { nl: "Heeft iemand de aardappelen al gekookt?", en: "Has anyone boiled the potatoes yet?", tags: ["iemand"], visuals: ["🙋","🥔","❓"] }
          ],
          natural: [
            { nl: "Hanu heeft het meest gekookt van iedereen, omdat hij de grootste honger had.", en: "Hanu cooked the most of everyone, because he was the hungriest.", tags: ["omdat","comparative"], visuals: ["👦","🍳","👥","😋"] },
            { nl: "Wij hebben vandaag sneller gekookt dan gisteren, dus we kunnen nog buiten spelen.", en: "We cooked faster today than yesterday, so we can still play outside.", tags: ["dus","comparative"], visuals: ["👥","⚡","🍳","⚽"] }
          ]
        }
      },
      pluperfect: {
        office: {
          simple: [
            { nl: "Ik had al iets gekookt voor haar.", en: "I had already cooked something for her.", tags: ["iets","haar"], visuals: ["👨","🍳","👩"] },
            { nl: "Niemand had ooit voor het hele team gekookt.", en: "Nobody had ever cooked for the whole team.", tags: ["niemand"], visuals: ["🍳","👥"] }
          ],
          natural: [
            { nl: "Thomas had meer gekookt dan nodig, dus hij nam de rest mee naar kantoor.", en: "Thomas had cooked more than necessary, so he took the rest to the office.", tags: ["dus","comparative"], visuals: ["👨","🍲","🍱","🏢"] },
            { nl: "Lotte had beter gekookt dan verwacht, omdat Lars haar een goed recept had gegeven.", en: "Lotte had cooked better than expected, because Lars had given her a good recipe.", tags: ["omdat","comparative","haar"], visuals: ["👩","😋","👨","📜"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Papa had al iets lekkers gekookt.", en: "Dad had already cooked something tasty.", tags: ["iets"], visuals: ["👨","🍳","😋"] },
            { nl: "Niemand had de pasta nog gekookt.", en: "Nobody had cooked the pasta yet.", tags: ["niemand"], visuals: ["🍝","⏳"] }
          ],
          natural: [
            { nl: "Strea had langer gekookt dan Krish, maar haar soep was wel het lekkerst.", en: "Strea had cooked longer than Krish, but her soup was the tastiest.", tags: ["maar","comparative"], visuals: ["👧","⏰","👦","🍲"] },
            { nl: "Oma had meer soep gekookt dan ooit, want het hele dorp kwam op bezoek.", en: "Grandma had cooked more soup than ever, because the whole village came to visit.", tags: ["want","comparative"], visuals: ["👵","🍲","🏘️","👥"] }
          ]
        }
      },
      future: {
        office: {
          simple: [
            { nl: "Ik zal vanavond iets voor haar koken.", en: "I will cook something for her tonight.", tags: ["iets","haar"], visuals: ["👨","🌙","🍳","👩"] },
            { nl: "Wie zal morgen voor ons koken?", en: "Who will cook for us tomorrow?", tags: ["ons"], visuals: ["❓","🍳","👥"] }
          ],
          natural: [
            { nl: "Lars zal vanavond lekkerder koken dan vorige keer, want hij heeft een nieuw recept.", en: "Lars will cook tastier food tonight than last time, because he has a new recipe.", tags: ["want","comparative"], visuals: ["👨","🌙","😋","📜"] },
            { nl: "Wij zullen minder vlees koken, omdat de helft van het team vegetarisch is.", en: "We will cook less meat, because half the team is vegetarian.", tags: ["omdat","comparative"], visuals: ["👥","🥩","🥦","👥"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zal morgen soep voor hem koken.", en: "I will cook soup for him tomorrow.", tags: ["hem"], visuals: ["👧","🍲","👦"] },
            { nl: "Oma zal iets heel lekkers koken.", en: "Grandma will cook something really tasty.", tags: ["iets"], visuals: ["👵","🍳","😋"] }
          ],
          natural: [
            { nl: "Krish zal de soep langer koken dan gisteren, omdat de wortels nog hard waren.", en: "Krish will cook the soup longer than yesterday, because the carrots were still hard.", tags: ["omdat","comparative"], visuals: ["👦","🍲","⏰","🥕"] },
            { nl: "Wij zullen meer pasta koken dan vorige keer, want Hanu eet altijd twee borden.", en: "We will cook more pasta than last time, because Hanu always eats two plates.", tags: ["want","comparative"], visuals: ["👥","🍝","👦","🍽️"] }
          ]
        }
      },
      conditional: {
        office: {
          simple: [
            { nl: "Ik zou graag eens voor hem koken.", en: "I would like to cook for him sometime.", tags: ["hem"], visuals: ["👨","🍳","👨"] },
            { nl: "Zou iemand vandaag voor het team koken?", en: "Would anyone cook for the team today?", tags: ["iemand"], visuals: ["🙋","🍳","👥","❓"] }
          ],
          natural: [
            { nl: "Ik zou vaker koken, maar na een lange werkdag ben ik te moe.", en: "I would cook more often, but after a long working day I am too tired.", tags: ["maar","comparative"], visuals: ["👨","🍳","💻","🥱"] },
            { nl: "Thomas zou gezonder koken, want hij wil fitter worden dan vorig jaar.", en: "Thomas would cook healthier, because he wants to get fitter than last year.", tags: ["want","comparative"], visuals: ["👨","🥗","💪"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zou graag pannenkoeken voor haar koken.", en: "I would like to cook pancakes for her.", tags: ["haar"], visuals: ["👦","🥞","👧"] },
            { nl: "Hanu zou nooit iets met spruitjes koken.", en: "Hanu would never cook anything with sprouts.", tags: ["iets"], visuals: ["👦","🥬"] }
          ],
          natural: [
            { nl: "Strea zou elke dag koken, want ze vindt koken leuker dan tekenen.", en: "Strea would cook every day, because she finds cooking more fun than drawing.", tags: ["want","comparative"], visuals: ["👧","📅","🍳","🖍️"] },
            { nl: "Krish zou langer koken dan nodig, omdat hij de pan graag ziet borrelen.", en: "Krish would cook longer than necessary, because he likes watching the pan bubble.", tags: ["omdat","comparative"], visuals: ["👦","⏰","🍲","🫧"] }
          ]
        }
      },
      imperative: {
        office: {
          simple: [
            { nl: "Kook eens iets Belgisch voor ons!", en: "Cook something Belgian for us sometime!", tags: ["iets","ons"], visuals: ["🍳","🇧🇪","👥"] },
            { nl: "Kook vanavond iets eenvoudigs voor hem!", en: "Cook something simple for him tonight!", tags: ["iets","hem"], visuals: ["🌙","🍳","👨"] }
          ],
          natural: [
            { nl: "Kook de pasta korter dan op de verpakking staat, want dan is ze lekkerder.", en: "Cook the pasta for less time than the packet says, because then it is tastier.", tags: ["want","comparative"], visuals: ["🍝","⏰","📦","😋"] },
            { nl: "Kook liever met verse groenten, omdat ze veel gezonder zijn dan diepvries.", en: "Better cook with fresh vegetables, because they are much healthier than frozen ones.", tags: ["omdat","comparative"], visuals: ["🍳","🥕","❄️"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Kook een eitje voor haar, Krish!", en: "Boil a little egg for her, Krish!", tags: ["haar"], visuals: ["🥚","👧","👦"] },
            { nl: "Kook niets zonder papa of mama erbij!", en: "Don't cook anything without dad or mum there!", tags: ["niets"], visuals: ["🍳","👨","👩"] }
          ],
          natural: [
            { nl: "Kook de soep wat langer, want de wortels zijn nog te hard.", en: "Cook the soup a bit longer, because the carrots are still too hard.", tags: ["want","comparative"], visuals: ["🍲","⏰","🥕"] },
            { nl: "Kook meer rijst dan gisteren, omdat Hanu vanavond ook komt eten.", en: "Cook more rice than yesterday, because Hanu is coming to eat tonight too.", tags: ["omdat","comparative"], visuals: ["🍚","👦","🌙"] }
          ]
        }
      },
      passive_pres: {
        office: {
          simple: [
            { nl: "Het eten wordt vandaag door hem gekookt.", en: "The food is being cooked by him today.", tags: ["hem"], visuals: ["🍲","👨"] },
            { nl: "Er wordt niets gekookt in de kantine vandaag.", en: "Nothing is being cooked in the canteen today.", tags: ["niets"], visuals: ["🍳","🏢"] }
          ],
          natural: [
            { nl: "Op vrijdag wordt lekkerder gekookt dan op maandag, want dan is de chef er.", en: "On Friday the cooking is tastier than on Monday, because the chef is there then.", tags: ["want","comparative"], visuals: ["📅","😋","👨‍🍳"] },
            { nl: "De soep wordt langer gekookt dan normaal, omdat de groenten harder zijn.", en: "The soup is cooked longer than usual, because the vegetables are harder.", tags: ["omdat","comparative"], visuals: ["🍲","⏰","🥕"] }
          ]
        },
        kids: {
          simple: [
            { nl: "De pasta wordt door haar gekookt.", en: "The pasta is being cooked by her.", tags: ["haar"], visuals: ["🍝","👧"] },
            { nl: "Er wordt iets lekkers gekookt in de keuken.", en: "Something tasty is being cooked in the kitchen.", tags: ["iets"], visuals: ["😋","🍳","🏠"] }
          ],
          natural: [
            { nl: "De soep wordt langer gekookt dan de pasta, want de bonen moeten zacht worden.", en: "The soup is cooked longer than the pasta, because the beans have to get soft.", tags: ["want","comparative"], visuals: ["🍲","⏰","🍝","🫘"] },
            { nl: "Bij oma wordt beter gekookt dan op school, hoewel de schoolkok ook goed is.", en: "The cooking at grandma's is better than at school, although the school cook is good too.", tags: ["hoewel","comparative"], visuals: ["👵","😋","🏫","👨‍🍳"] }
          ]
        }
      },
      passive_past: {
        office: {
          simple: [
            { nl: "Het diner werd door haar gekookt.", en: "The dinner was cooked by her.", tags: ["haar"], visuals: ["🍽️","👩"] },
            { nl: "Er werd niets gekookt tijdens de verbouwing.", en: "Nothing was cooked during the renovation.", tags: ["niets"], visuals: ["🍳","🔨"] }
          ],
          natural: [
            { nl: "Op het teamfeest werd beter gekookt dan vorig jaar, want Thomas hielp de cateraar.", en: "The cooking at the team party was better than last year, because Thomas helped the caterer.", tags: ["want","comparative"], visuals: ["🎉","😋","👨","👨‍🍳"] },
            { nl: "De mosselen werden sneller gekookt dan gedacht, dus iedereen kon vroeger eten.", en: "The mussels were cooked faster than expected, so everyone could eat earlier.", tags: ["dus","comparative","iedereen"], visuals: ["🦪","⚡","👥","🍽️"] }
          ]
        },
        kids: {
          simple: [
            { nl: "De soep werd door hem gekookt.", en: "The soup was cooked by him.", tags: ["hem"], visuals: ["🍲","👦"] },
            { nl: "Er werd iets lekkers gekookt voor het feest.", en: "Something tasty was cooked for the party.", tags: ["iets"], visuals: ["😋","🍳","🎉"] }
          ],
          natural: [
            { nl: "De eieren werden langer gekookt dan nodig, dus ze waren heel hard.", en: "The eggs were boiled longer than necessary, so they were very hard.", tags: ["dus","comparative"], visuals: ["🥚","⏰","🪨"] },
            { nl: "Het eten werd gisteren lekkerder gekookt, omdat oma de kok hielp.", en: "The food was cooked tastier yesterday, because grandma helped the cook.", tags: ["omdat","comparative"], visuals: ["🍲","😋","👵","👨‍🍳"] }
          ]
        }
      }
    }
  },

  // ─── wassen ───
  {
    cat: "Daily Life", en: "to wash", nl: "wassen", emoji: "🧼",
    ik: "was", jij: "wast", hij: "wast", pastIk: "waste", pastRest: "wasten",
    participle: "gewassen", aux: "hebben", pp: "wordt gewassen", pp2: "werd gewassen",
    sentences: {
      infinitive: {
        office: {
          simple: [
            { nl: "Wij wassen onze handen voordat we iets eten.", en: "We wash our hands before we eat anything.", tags: ["iets"], visuals: ["👥","🧼","🙌","🍽️"] },
            { nl: "Zij wassen de bedrijfswagen samen met hem.", en: "They wash the company car together with him.", tags: ["hem"], visuals: ["👥","🚗","🧽","👨"] }
          ],
          natural: [
            { nl: "Wij wassen onze handen vaker dan vroeger, omdat er griep op kantoor is.", en: "We wash our hands more often than before, because there is flu at the office.", tags: ["omdat","comparative"], visuals: ["👥","🧼","🤧","🏢"] },
            { nl: "Zij wassen de auto liever zelf, want de carwash is duurder dan vroeger.", en: "They prefer washing the car themselves, because the car wash is more expensive than before.", tags: ["want","comparative"], visuals: ["👥","🚗","🧽","💶"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij wassen de hond samen met haar.", en: "We wash the dog together with her.", tags: ["haar"], visuals: ["👥","🐕","🛁","👧"] },
            { nl: "Krish wil niets wassen na het eten.", en: "Krish doesn't want to wash anything after dinner.", tags: ["niets"], visuals: ["👦","🧽","🍽️"] }
          ],
          natural: [
            { nl: "Wij wassen de hond sneller dan papa, want hij vindt het water koud.", en: "We wash the dog faster than dad, because he finds the water cold.", tags: ["want","comparative"], visuals: ["👥","🐕","⚡","👨","🥶"] },
            { nl: "Zij wassen hun handen langer dan Hanu, maar hij heeft de vuilste handen.", en: "They wash their hands longer than Hanu, but he has the dirtiest hands.", tags: ["maar","comparative"], visuals: ["👥","🧼","👦","🙌"] }
          ]
        }
      },
      ik_pres: {
        office: {
          simple: [
            { nl: "Ik was mijn auto samen met hem.", en: "I wash my car together with him.", tags: ["hem"], visuals: ["👨","🚗","🧽","👨"] },
            { nl: "Ik was niets met de hand.", en: "I wash nothing by hand.", tags: ["niets"], visuals: ["👨","✋","🧺"] }
          ],
          natural: [
            { nl: "Ik was mijn kleren vaker dan vroeger, omdat ik elke dag naar de fitness ga.", en: "I wash my clothes more often than before, because I go to the gym every day.", tags: ["omdat","comparative"], visuals: ["👨","👕","🧺","🏋️"] },
            { nl: "Ik was mijn handen langer dan normaal, want er is griep op kantoor.", en: "I wash my hands longer than usual, because there is flu at the office.", tags: ["want","comparative"], visuals: ["👨","🧼","⏰","🤧"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik was de hond samen met haar.", en: "I wash the dog together with her.", tags: ["haar"], visuals: ["👦","🐕","🛁","👧"] },
            { nl: "Ik was mijn handen voordat ik iets eet.", en: "I wash my hands before I eat anything.", tags: ["iets"], visuals: ["👧","🧼","🙌","🍎"] }
          ],
          natural: [
            { nl: "Ik was mijn handen sneller dan Strea, maar zij doet het grondiger.", en: "I wash my hands faster than Strea, but she does it more thoroughly.", tags: ["maar","comparative"], visuals: ["👦","🧼","⚡","👧"] },
            { nl: "Ik was mijn laarzen, omdat ze vuiler zijn dan ooit na de wandeling.", en: "I am washing my boots, because they are dirtier than ever after the walk.", tags: ["omdat","comparative"], visuals: ["👧","🥾","🧽","🌳"] }
          ]
        }
      },
      jij_pres: {
        office: {
          simple: [
            { nl: "Was jij de auto samen met hem?", en: "Are you washing the car together with him?", tags: ["hem"], visuals: ["👤","🚗","🧽","👨","❓"] },
            { nl: "Jij wast altijd alles op zestig graden.", en: "You always wash everything at sixty degrees.", tags: ["alles"], visuals: ["👤","🧺","🌡️"] }
          ],
          natural: [
            { nl: "Jij wast je handen vaker dan Thomas, dus jij wordt minder vaak ziek.", en: "You wash your hands more often than Thomas, so you get ill less often.", tags: ["dus","comparative"], visuals: ["👤","🧼","👨","🤒"] },
            { nl: "Was jij je auto liever zelf, omdat de carwash in Gent duurder is?", en: "Do you prefer washing your car yourself, because the car wash in Ghent is more expensive?", tags: ["omdat","comparative"], visuals: ["👤","🚗","🧽","💶","❓"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Was jij de hond samen met haar?", en: "Are you washing the dog together with her?", tags: ["haar"], visuals: ["👤","🐕","🛁","👧","❓"] },
            { nl: "Jij wast nooit iets zonder zeep.", en: "You never wash anything without soap.", tags: ["iets"], visuals: ["👤","🧼"] }
          ],
          natural: [
            { nl: "Jij wast je handen sneller dan ik, maar zijn ze wel echt proper?", en: "You wash your hands faster than me, but are they really clean?", tags: ["maar","comparative"], visuals: ["👤","🧼","⚡","🤔"] },
            { nl: "Was jij je laarzen, want ze zijn vuiler dan die van Hanu?", en: "Are you washing your boots, because they are dirtier than Hanu's?", tags: ["want","comparative"], visuals: ["👤","🥾","🧽","👦","❓"] }
          ]
        }
      },
      hij_pres: {
        office: {
          simple: [
            { nl: "Lars wast zijn auto samen met haar.", en: "Lars washes his car together with her.", tags: ["haar"], visuals: ["👨","🚗","🧽","👩"] },
            { nl: "Thomas wast zijn sportkleren bij iemand van zijn familie.", en: "Thomas washes his sports clothes at a family member's place.", tags: ["iemand"], visuals: ["👨","👕","🧺","👪"] }
          ],
          natural: [
            { nl: "Lotte wast haar handen vaker dan iedereen, omdat ze geen griep wil krijgen.", en: "Lotte washes her hands more often than anyone, because she doesn't want to get the flu.", tags: ["omdat","comparative"], visuals: ["👩","🧼","👥","🤧"] },
            { nl: "Lars wast zijn fiets elke week, want hij wil de properste fiets van Gent.", en: "Lars washes his bike every week, because he wants the cleanest bike in Ghent.", tags: ["want","comparative"], visuals: ["👨","🚲","🧽","✨","🏙️"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Hanu wast de hond samen met hem.", en: "Hanu washes the dog together with him.", tags: ["hem"], visuals: ["👦","🐕","🛁","👦"] },
            { nl: "Strea wast iets in de beek.", en: "Strea washes something in the stream.", tags: ["iets"], visuals: ["👧","🧽","🏞️"] }
          ],
          natural: [
            { nl: "Krish wast zijn handen langer dan Hanu, dus zijn handen zijn veel properder.", en: "Krish washes his hands longer than Hanu, so his hands are much cleaner.", tags: ["dus","comparative"], visuals: ["👦","🧼","⏰","👦","✨"] },
            { nl: "Oma wast de groenten grondiger dan mama, want zij wil geen zand in de soep.", en: "Grandma washes the vegetables more thoroughly than mum, because she wants no sand in the soup.", tags: ["want","comparative"], visuals: ["👵","🥬","💧","👩","🍲"] }
          ]
        }
      },
      ik_past: {
        office: {
          simple: [
            { nl: "Ik waste gisteren de auto met hem.", en: "I washed the car with him yesterday.", tags: ["hem"], visuals: ["👨","🚗","🧽","👨"] },
            { nl: "Ik waste gisteren niets, de machine was kapot.", en: "I washed nothing yesterday, the machine was broken.", tags: ["niets"], visuals: ["👨","🧺","🔧"] }
          ],
          natural: [
            { nl: "Ik waste mijn handen vaker dan normaal, omdat ik verkouden was.", en: "I washed my hands more often than usual, because I had a cold.", tags: ["omdat","comparative"], visuals: ["👨","🧼","🤧"] },
            { nl: "Ik waste de bekers sneller dan Thomas, maar hij droogde ze beter af.", en: "I washed the mugs faster than Thomas, but he dried them better.", tags: ["maar","comparative"], visuals: ["👨","☕","⚡","👨","🧻"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik waste de hond samen met haar.", en: "I washed the dog together with her.", tags: ["haar"], visuals: ["👦","🐕","🛁","👧"] },
            { nl: "Ik waste iets vies van mijn broek.", en: "I washed something dirty off my trousers.", tags: ["iets"], visuals: ["👧","🧽","👖"] }
          ],
          natural: [
            { nl: "Ik waste mijn laarzen langer dan Krish, want ze waren het vuilst van allemaal.", en: "I washed my boots longer than Krish, because they were the dirtiest of all.", tags: ["want","comparative"], visuals: ["👧","🥾","⏰","👦"] },
            { nl: "Ik waste de fiets, hoewel hij morgen weer vuiler wordt dan vandaag.", en: "I washed the bike, although tomorrow it will get dirtier again than today.", tags: ["hoewel","comparative"], visuals: ["👦","🚲","🧽","📅"] }
          ]
        }
      },
      rest_past: {
        office: {
          simple: [
            { nl: "Wij wasten de bedrijfswagen samen met hem.", en: "We washed the company car together with him.", tags: ["hem"], visuals: ["👥","🚗","🧽","👨"] },
            { nl: "Zij wasten niets met de hand.", en: "They washed nothing by hand.", tags: ["niets"], visuals: ["👥","✋","🧺"] }
          ],
          natural: [
            { nl: "Wij wasten onze handen vaker dan vroeger, omdat er griep rondging op kantoor.", en: "We washed our hands more often than before, because flu was going round the office.", tags: ["omdat","comparative"], visuals: ["👥","🧼","🤧","🏢"] },
            { nl: "Lars en Lotte wasten de auto sneller dan Thomas, want hij praatte de hele tijd.", en: "Lars and Lotte washed the car faster than Thomas, because he talked the whole time.", tags: ["want","comparative"], visuals: ["👨","👩","🚗","⚡","💬"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij wasten de fietsen samen met haar.", en: "We washed the bikes together with her.", tags: ["haar"], visuals: ["👥","🚲","🧽","👧"] },
            { nl: "Jullie wasten iets in de beek.", en: "You all washed something in the stream.", tags: ["iets"], visuals: ["👥","🧽","🏞️"] }
          ],
          natural: [
            { nl: "Krish en Strea wasten de hond sneller dan papa, want de hond bleef rustig.", en: "Krish and Strea washed the dog faster than dad, because the dog stayed calm.", tags: ["want","comparative"], visuals: ["👦","👧","🐕","⚡","👨"] },
            { nl: "Wij wasten onze handen grondiger dan gisteren, omdat de juf het controleerde.", en: "We washed our hands more thoroughly than yesterday, because the teacher checked.", tags: ["omdat","comparative"], visuals: ["👥","🧼","👩‍🏫","✅"] }
          ]
        }
      },
      participle: {
        office: {
          simple: [
            { nl: "Heeft iemand de koffiebekers al gewassen?", en: "Has anyone washed the coffee mugs yet?", tags: ["iemand"], visuals: ["🙋","☕","🧽","❓"] },
            { nl: "Lars heeft zijn auto met hem gewassen.", en: "Lars washed his car with him.", tags: ["hem"], visuals: ["👨","🚗","🧽","👨"] }
          ],
          natural: [
            { nl: "Thomas heeft zijn handen vaker gewassen dan gisteren, want er is griep op kantoor.", en: "Thomas has washed his hands more often than yesterday, because there is flu at the office.", tags: ["want","comparative"], visuals: ["👨","🧼","🤧","🏢"] },
            { nl: "Lotte heeft de auto grondiger gewassen dan Lars, dus hij glanst nu als nieuw.", en: "Lotte washed the car more thoroughly than Lars, so it now shines like new.", tags: ["dus","comparative"], visuals: ["👩","🚗","🧽","👨","✨"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Heb jij de hond al gewassen met haar?", en: "Have you washed the dog with her yet?", tags: ["haar"], visuals: ["👤","🐕","🛁","👧","❓"] },
            { nl: "Niemand heeft de borden nog gewassen.", en: "Nobody has washed the plates yet.", tags: ["niemand"], visuals: ["🍽️","🧽"] }
          ],
          natural: [
            { nl: "Hanu heeft zijn handen het langst gewassen, omdat ze het vuilst waren.", en: "Hanu washed his hands the longest, because they were the dirtiest.", tags: ["omdat","comparative"], visuals: ["👦","🧼","⏰","🙌"] },
            { nl: "Strea heeft de fiets beter gewassen dan Krish, maar zij deed er ook langer over.", en: "Strea washed the bike better than Krish, but she also took longer.", tags: ["maar","comparative"], visuals: ["👧","🚲","🧽","👦","⏰"] }
          ]
        }
      },
      perfect: {
        office: {
          simple: [
            { nl: "Ik heb de auto met hem gewassen.", en: "I washed the car with him.", tags: ["hem"], visuals: ["👨","🚗","🧽","👨"] },
            { nl: "Heeft iemand mijn beker al gewassen?", en: "Has anyone washed my mug yet?", tags: ["iemand"], visuals: ["🙋","☕","🧽","❓"] }
          ],
          natural: [
            { nl: "Wij hebben onze handen vaker gewassen dan ooit, omdat de griep rondgaat in Gent.", en: "We have washed our hands more often than ever, because the flu is going round Ghent.", tags: ["omdat","comparative"], visuals: ["👥","🧼","🤧","🏙️"] },
            { nl: "Lars heeft zijn fiets sneller gewassen dan Lotte, maar hij vergat het zadel.", en: "Lars washed his bike faster than Lotte, but he forgot the saddle.", tags: ["maar","comparative"], visuals: ["👨","🚲","⚡","👩"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik heb de hond met haar gewassen.", en: "I washed the dog with her.", tags: ["haar"], visuals: ["👦","🐕","🛁","👧"] },
            { nl: "Heeft iemand de modder van mijn laarzen gewassen?", en: "Has someone washed the mud off my boots?", tags: ["iemand"], visuals: ["🙋","🟤","🥾","❓"] }
          ],
          natural: [
            { nl: "Krish heeft zijn handen langer gewassen dan Hanu, dus de juf geeft hem een sticker.", en: "Krish washed his hands longer than Hanu, so the teacher gives him a sticker.", tags: ["dus","comparative","hem"], visuals: ["👦","🧼","⏰","👩‍🏫","⭐"] },
            { nl: "Wij hebben de fietsen gewassen, hoewel ze morgen weer vuiler zullen zijn.", en: "We washed the bikes, although they will be dirtier again tomorrow.", tags: ["hoewel","comparative"], visuals: ["👥","🚲","🧽","📅"] }
          ]
        }
      },
      pluperfect: {
        office: {
          simple: [
            { nl: "Ik had de auto al met hem gewassen.", en: "I had already washed the car with him.", tags: ["hem"], visuals: ["👨","🚗","🧽","👨"] },
            { nl: "Niemand had de bekers nog gewassen na de vergadering.", en: "Nobody had washed the mugs yet after the meeting.", tags: ["niemand"], visuals: ["☕","🧽","📅"] }
          ],
          natural: [
            { nl: "Lotte had haar handen langer gewassen dan normaal, omdat ze ziek was geweest.", en: "Lotte had washed her hands longer than usual, because she had been ill.", tags: ["omdat","comparative"], visuals: ["👩","🧼","⏰","🤒"] },
            { nl: "Thomas had de auto beter gewassen dan Lars, dus Lotte koos hem voor de klant.", en: "Thomas had washed the car better than Lars, so Lotte chose it for the client.", tags: ["dus","comparative","hem"], visuals: ["👨","🚗","✨","👩","🤝"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Papa had de hond al met haar gewassen.", en: "Dad had already washed the dog with her.", tags: ["haar"], visuals: ["👨","🐕","🛁","👧"] },
            { nl: "Niemand had de borden gewassen na het feest.", en: "Nobody had washed the plates after the party.", tags: ["niemand"], visuals: ["🍽️","🧽","🎉"] }
          ],
          natural: [
            { nl: "Hanu had zijn laarzen beter gewassen dan Krish, maar ze waren toch nog vuil.", en: "Hanu had washed his boots better than Krish, but they were still dirty.", tags: ["maar","comparative"], visuals: ["👦","🥾","🧽","👦"] },
            { nl: "Strea had haar handen langer gewassen dan iedereen, want ze had in de modder gespeeld.", en: "Strea had washed her hands longer than everyone, because she had played in the mud.", tags: ["want","comparative"], visuals: ["👧","🧼","⏰","👥","🟤"] }
          ]
        }
      },
      future: {
        office: {
          simple: [
            { nl: "Ik zal morgen de auto met hem wassen.", en: "I will wash the car with him tomorrow.", tags: ["hem"], visuals: ["👨","🚗","🧽","👨"] },
            { nl: "Zal iemand vandaag de koffiebekers wassen?", en: "Will anyone wash the coffee mugs today?", tags: ["iemand"], visuals: ["🙋","☕","🧽","❓"] }
          ],
          natural: [
            { nl: "Lars zal zijn fiets vaker wassen, omdat de straten in de winter vuiler zijn.", en: "Lars will wash his bike more often, because the streets are dirtier in winter.", tags: ["omdat","comparative"], visuals: ["👨","🚲","🧽","❄️"] },
            { nl: "Wij zullen onze handen langer wassen, want de griep is erger dan vorig jaar.", en: "We will wash our hands longer, because the flu is worse than last year.", tags: ["want","comparative"], visuals: ["👥","🧼","⏰","🤧"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zal de hond met haar wassen.", en: "I will wash the dog with her.", tags: ["haar"], visuals: ["👦","🐕","🛁","👧"] },
            { nl: "Zal iemand de modder van de fiets wassen?", en: "Will someone wash the mud off the bike?", tags: ["iemand"], visuals: ["🙋","🟤","🚲","❓"] }
          ],
          natural: [
            { nl: "Krish zal zijn handen langer wassen dan vroeger, omdat de juf het belangrijk vindt.", en: "Krish will wash his hands longer than before, because the teacher thinks it is important.", tags: ["omdat","comparative"], visuals: ["👦","🧼","⏰","👩‍🏫"] },
            { nl: "Wij zullen de hond sneller wassen dan vorige keer, want hij haat water.", en: "We will wash the dog faster than last time, because he hates water.", tags: ["want","comparative"], visuals: ["👥","🐕","⚡","💧"] }
          ]
        }
      },
      conditional: {
        office: {
          simple: [
            { nl: "Ik zou de auto graag met hem wassen.", en: "I would like to wash the car with him.", tags: ["hem"], visuals: ["👨","🚗","🧽","👨"] },
            { nl: "Zou iemand de bekers kunnen wassen?", en: "Could someone wash the mugs?", tags: ["iemand"], visuals: ["🙋","☕","🧽","❓"] }
          ],
          natural: [
            { nl: "Ik zou mijn auto vaker wassen, maar de carwash in Antwerpen is te duur.", en: "I would wash my car more often, but the car wash in Antwerp is too expensive.", tags: ["maar","comparative"], visuals: ["👨","🚗","🧽","💶"] },
            { nl: "Lotte zou de bekers beter wassen, want de vaatwasser doet het slechter.", en: "Lotte would wash the mugs better, because the dishwasher does it worse.", tags: ["want","comparative"], visuals: ["👩","☕","🧽","🤖"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zou graag de hond met haar wassen.", en: "I would like to wash the dog with her.", tags: ["haar"], visuals: ["👦","🐕","🛁","👧"] },
            { nl: "Hanu zou nooit iets in de vijver wassen.", en: "Hanu would never wash anything in the pond.", tags: ["iets"], visuals: ["👦","🧽","🦆"] }
          ],
          natural: [
            { nl: "Strea zou de hond liever wassen dan Krish, want zij is veel geduldiger.", en: "Strea would rather wash the dog than Krish, because she is much more patient.", tags: ["want","comparative"], visuals: ["👧","🐕","🛁","👦","😌"] },
            { nl: "Krish zou zijn laarzen vaker wassen, maar ze worden altijd sneller vuil.", en: "Krish would wash his boots more often, but they always get dirty faster.", tags: ["maar","comparative"], visuals: ["👦","🥾","🧽","🟤"] }
          ]
        }
      },
      imperative: {
        office: {
          simple: [
            { nl: "Was je handen voordat je iets eet!", en: "Wash your hands before you eat anything!", tags: ["iets"], visuals: ["🧼","🙌","🍽️"] },
            { nl: "Was de auto samen met hem!", en: "Wash the car together with him!", tags: ["hem"], visuals: ["🚗","🧽","👨"] }
          ],
          natural: [
            { nl: "Was je handen langer dan twintig seconden, want er is griep op kantoor.", en: "Wash your hands for longer than twenty seconds, because there is flu at the office.", tags: ["want","comparative"], visuals: ["🧼","⏱️","🤧","🏢"] },
            { nl: "Was je beker liever meteen, omdat koffievlekken later moeilijker weggaan.", en: "Better wash your mug right away, because coffee stains are harder to remove later.", tags: ["omdat","comparative"], visuals: ["☕","🧽","⏰"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Was de hond samen met haar, Krish!", en: "Wash the dog together with her, Krish!", tags: ["haar"], visuals: ["🐕","🛁","👧","👦"] },
            { nl: "Was niets in de vijver, Hanu!", en: "Don't wash anything in the pond, Hanu!", tags: ["niets"], visuals: ["🧽","🦆","👦"] }
          ],
          natural: [
            { nl: "Was je handen grondiger dan gisteren, want je hebt in de modder gespeeld.", en: "Wash your hands more thoroughly than yesterday, because you played in the mud.", tags: ["want","comparative"], visuals: ["🧼","🙌","🟤"] },
            { nl: "Was je laarzen buiten, omdat de keukenvloer anders viezer wordt dan ooit.", en: "Wash your boots outside, because otherwise the kitchen floor gets dirtier than ever.", tags: ["omdat","comparative"], visuals: ["🥾","🧽","🏠","🟤"] }
          ]
        }
      },
      passive_pres: {
        office: {
          simple: [
            { nl: "De bedrijfswagen wordt elke week door hem gewassen.", en: "The company car is washed by him every week.", tags: ["hem"], visuals: ["🚗","📅","👨","🧽"] },
            { nl: "Er wordt niets gewassen in de kantine.", en: "Nothing gets washed in the canteen.", tags: ["niets"], visuals: ["🧽","🏢"] }
          ],
          natural: [
            { nl: "De bekers worden beter gewassen dan vroeger, want er is een nieuwe vaatwasser.", en: "The mugs are washed better than before, because there is a new dishwasher.", tags: ["want","comparative"], visuals: ["☕","✨","🆕","🤖"] },
            { nl: "De auto wordt vaker gewassen dan normaal, omdat de klant morgen langskomt.", en: "The car is washed more often than usual, because the client is coming by tomorrow.", tags: ["omdat","comparative"], visuals: ["🚗","🧽","🤝","📅"] }
          ]
        },
        kids: {
          simple: [
            { nl: "De hond wordt door haar gewassen.", en: "The dog is being washed by her.", tags: ["haar"], visuals: ["🐕","🛁","👧"] },
            { nl: "Er wordt iets gewassen in de beek.", en: "Something is being washed in the stream.", tags: ["iets"], visuals: ["🧽","🏞️"] }
          ],
          natural: [
            { nl: "De hond wordt sneller gewassen dan de kat, want de kat krabt iedereen.", en: "The dog gets washed faster than the cat, because the cat scratches everyone.", tags: ["want","comparative","iedereen"], visuals: ["🐕","⚡","🐈","😾"] },
            { nl: "De borden worden beter gewassen door oma, hoewel de vaatwasser sneller is.", en: "The plates are washed better by grandma, although the dishwasher is faster.", tags: ["hoewel","comparative"], visuals: ["🍽️","✨","👵","🤖"] }
          ]
        }
      },
      passive_past: {
        office: {
          simple: [
            { nl: "De auto werd gisteren door hem gewassen.", en: "The car was washed by him yesterday.", tags: ["hem"], visuals: ["🚗","🧽","👨"] },
            { nl: "Er werd niets gewassen tijdens de verhuis.", en: "Nothing was washed during the move.", tags: ["niets"], visuals: ["🧺","📦"] }
          ],
          natural: [
            { nl: "De bekers werden sneller gewassen dan gedacht, omdat Thomas de vaatwasser vulde.", en: "The mugs were washed faster than expected, because Thomas loaded the dishwasher.", tags: ["omdat","comparative"], visuals: ["☕","⚡","👨","🤖"] },
            { nl: "De bedrijfswagen werd beter gewassen dan vorige keer, maar het kostte ook meer.", en: "The company car was washed better than last time, but it also cost more.", tags: ["maar","comparative"], visuals: ["🚗","✨","💶"] }
          ]
        },
        kids: {
          simple: [
            { nl: "De hond werd door haar gewassen.", en: "The dog was washed by her.", tags: ["haar"], visuals: ["🐕","🛁","👧"] },
            { nl: "Er werd niets gewassen na het kampvuur.", en: "Nothing was washed after the campfire.", tags: ["niets"], visuals: ["🧽","🔥"] }
          ],
          natural: [
            { nl: "De laarzen werden langer gewassen dan de fietsen, want ze waren veel vuiler.", en: "The boots were washed longer than the bikes, because they were much dirtier.", tags: ["want","comparative"], visuals: ["🥾","⏰","🚲","🟤"] },
            { nl: "De hond werd gisteren sneller gewassen, omdat Hanu hem stevig vasthield.", en: "The dog was washed faster yesterday, because Hanu held him tight.", tags: ["omdat","comparative","hem"], visuals: ["🐕","⚡","👦","💪"] }
          ]
        }
      }
    }
  },

  // ─── opstaan ───
  {
    cat: "Daily Life", en: "to get up", nl: "opstaan", emoji: "⏰",
    ik: "sta op", jij: "staat op", hij: "staat op", pastIk: "stond op", pastRest: "stonden op",
    participle: "opgestaan", aux: "zijn", pp: "—", pp2: "—",
    sentences: {
      infinitive: {
        office: {
          simple: [
            { nl: "Wij staan op voor iemand in de tram.", en: "We stand up for someone on the tram.", tags: ["iemand"], visuals: ["👥","🧍","🙋","🚋"] },
            { nl: "Lotte wil morgen vóór iedereen opstaan.", en: "Lotte wants to get up before everyone tomorrow.", tags: ["iedereen"], visuals: ["👩","⏰","👥"] }
          ],
          natural: [
            { nl: "Wij staan vroeger op dan normaal, omdat onze trein om zes uur vertrekt.", en: "We get up earlier than usual, because our train leaves at six.", tags: ["omdat","comparative"], visuals: ["👥","⏰","🚆","🕕"] },
            { nl: "Zij staan later op dan Lars, want ze werken vandaag van thuis.", en: "They get up later than Lars, because they are working from home today.", tags: ["want","comparative"], visuals: ["👥","😴","👨","🏠"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij staan op en geven haar een knuffel.", en: "We get up and give her a hug.", tags: ["haar"], visuals: ["👥","🧍","🤗","👧"] },
            { nl: "Niemand wil op zaterdag vroeg opstaan.", en: "Nobody wants to get up early on Saturday.", tags: ["niemand"], visuals: ["📅","⏰","😴"] }
          ],
          natural: [
            { nl: "Wij staan in de zomer vroeger op, want de zon schijnt dan langer.", en: "We get up earlier in summer, because the sun shines longer then.", tags: ["want","comparative"], visuals: ["👥","☀️","⏰"] },
            { nl: "Zij staan later op dan Hanu, maar ze zijn toch op tijd op school.", en: "They get up later than Hanu, but they are still at school on time.", tags: ["maar","comparative"], visuals: ["👥","⏰","👦","🏫"] }
          ]
        }
      },
      ik_pres: {
        office: {
          simple: [
            { nl: "Ik sta op en ik bel hem meteen.", en: "I get up and I call him right away.", tags: ["hem"], visuals: ["👨","⏰","📞","👨"] },
            { nl: "Ik sta op voor iemand in de tram.", en: "I stand up for someone on the tram.", tags: ["iemand"], visuals: ["👨","🧍","🙋","🚋"] }
          ],
          natural: [
            { nl: "Ik sta vroeger op dan Lotte, omdat ik eerst ga lopen in het park.", en: "I get up earlier than Lotte, because I go running in the park first.", tags: ["omdat","comparative"], visuals: ["👨","⏰","👩","🏃","🌳"] },
            { nl: "Ik sta vandaag later op, want mijn eerste meeting is pas om tien uur.", en: "I am getting up later today, because my first meeting is only at ten.", tags: ["want","comparative"], visuals: ["👨","😴","📅","🕙"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik sta op en ik wek haar.", en: "I get up and I wake her.", tags: ["haar"], visuals: ["👦","⏰","👧"] },
            { nl: "Ik sta nooit op zonder iets te drinken.", en: "I never get up without drinking something.", tags: ["iets"], visuals: ["👧","⏰","🥛"] }
          ],
          natural: [
            { nl: "Ik sta vroeger op dan Strea, dus ik mag als eerste in de badkamer.", en: "I get up earlier than Strea, so I get to go in the bathroom first.", tags: ["dus","comparative"], visuals: ["👦","⏰","👧","🛁"] },
            { nl: "Ik sta het vroegst op van iedereen, omdat de haan mij altijd wekt.", en: "I get up the earliest of everyone, because the rooster always wakes me.", tags: ["omdat","comparative"], visuals: ["👧","⏰","👥","🐓"] }
          ]
        }
      },
      jij_pres: {
        office: {
          simple: [
            { nl: "Sta jij op voor iemand in de bus?", en: "Do you stand up for someone on the bus?", tags: ["iemand"], visuals: ["👤","🧍","🙋","🚌","❓"] },
            { nl: "Jij staat op en niemand merkt het.", en: "You get up and nobody notices.", tags: ["niemand"], visuals: ["👤","🧍","🙈"] }
          ],
          natural: [
            { nl: "Sta jij vroeger op dan Lars, want je bent altijd als eerste op kantoor?", en: "Do you get up earlier than Lars, because you are always the first at the office?", tags: ["want","comparative"], visuals: ["👤","⏰","👨","🏢","❓"] },
            { nl: "Jij staat later op dan wij, omdat jij in Gent woont, dichter bij kantoor.", en: "You get up later than us, because you live in Ghent, closer to the office.", tags: ["omdat","comparative"], visuals: ["👤","😴","👥","🏙️"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Sta jij op en help je haar?", en: "Will you get up and help her?", tags: ["haar"], visuals: ["👤","🧍","🤝","👧","❓"] },
            { nl: "Jij staat elke ochtend op zonder iemand te wekken.", en: "You get up every morning without waking anyone.", tags: ["iemand"], visuals: ["👤","🌅","🤫"] }
          ],
          natural: [
            { nl: "Jij staat later op dan Krish, maar je bent toch sneller klaar.", en: "You get up later than Krish, but you are still ready faster.", tags: ["maar","comparative"], visuals: ["👤","⏰","👦","⚡"] },
            { nl: "Sta jij het vroegst op, want jij moet de kippen eten geven?", en: "Do you get up the earliest, because you have to feed the chickens?", tags: ["want","comparative"], visuals: ["👤","⏰","🐔","❓"] }
          ]
        }
      },
      hij_pres: {
        office: {
          simple: [
            { nl: "Lars staat op en groet haar.", en: "Lars stands up and greets her.", tags: ["haar"], visuals: ["👨","🧍","👋","👩"] },
            { nl: "Thomas staat op voor iemand in de tram.", en: "Thomas stands up for someone on the tram.", tags: ["iemand"], visuals: ["👨","🧍","🙋","🚋"] }
          ],
          natural: [
            { nl: "Lotte staat vroeger op dan haar man, omdat ze graag rustig ontbijt.", en: "Lotte gets up earlier than her husband, because she likes a quiet breakfast.", tags: ["omdat","comparative"], visuals: ["👩","⏰","👨","🥐"] },
            { nl: "Thomas staat het laatst op van iedereen, maar hij is nooit te laat.", en: "Thomas gets up the latest of everyone, but he is never late.", tags: ["maar","comparative"], visuals: ["👨","😴","👥","⏰"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Hanu staat op en wekt hem.", en: "Hanu gets up and wakes him.", tags: ["hem"], visuals: ["👦","⏰","👦"] },
            { nl: "Strea staat nooit op zonder iets te zingen.", en: "Strea never gets up without singing something.", tags: ["iets"], visuals: ["👧","⏰","🎵"] }
          ],
          natural: [
            { nl: "Krish staat vroeger op dan Hanu, want hij wil de zonsopgang zien.", en: "Krish gets up earlier than Hanu, because he wants to see the sunrise.", tags: ["want","comparative"], visuals: ["👦","⏰","👦","🌅"] },
            { nl: "Hanu staat later op dan gisteren, omdat hij heel laat naar bed ging.", en: "Hanu gets up later than yesterday, because he went to bed very late.", tags: ["omdat","comparative"], visuals: ["👦","😴","🛏️","🌙"] }
          ]
        }
      },
      ik_past: {
        office: {
          simple: [
            { nl: "Ik stond op en ik belde haar.", en: "I got up and I called her.", tags: ["haar"], visuals: ["👨","⏰","📞","👩"] },
            { nl: "Ik stond in de trein op voor iemand.", en: "I stood up for someone on the train.", tags: ["iemand"], visuals: ["👨","🚆","🧍","🙋"] }
          ],
          natural: [
            { nl: "Ik stond gisteren vroeger op dan normaal, omdat ik naar Antwerpen moest.", en: "I got up earlier than usual yesterday, because I had to go to Antwerp.", tags: ["omdat","comparative"], visuals: ["👨","⏰","🚆","🏙️"] },
            { nl: "Ik stond later op dan gepland, dus ik miste de eerste trein.", en: "I got up later than planned, so I missed the first train.", tags: ["dus","comparative"], visuals: ["👨","😴","⏰","🚆"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik stond op en ik zag hem al.", en: "I got up and I already saw him.", tags: ["hem"], visuals: ["👦","⏰","👀","👦"] },
            { nl: "Ik stond op zonder iets te zeggen.", en: "I got up without saying anything.", tags: ["iets"], visuals: ["👧","🧍","🤐"] }
          ],
          natural: [
            { nl: "Ik stond vroeger op dan Krish, maar hij was toch eerder klaar.", en: "I got up earlier than Krish, but he was still ready sooner.", tags: ["maar","comparative"], visuals: ["👧","⏰","👦","✅"] },
            { nl: "Ik stond het laatst op, want ik had de langste droom ooit.", en: "I got up last, because I had the longest dream ever.", tags: ["want","comparative"], visuals: ["👦","😴","💭"] }
          ]
        }
      },
      rest_past: {
        office: {
          simple: [
            { nl: "Wij stonden op en begroetten haar.", en: "We stood up and greeted her.", tags: ["haar"], visuals: ["👥","🧍","👋","👩"] },
            { nl: "Zij stonden op voor iemand in de bus.", en: "They stood up for someone on the bus.", tags: ["iemand"], visuals: ["👥","🧍","🙋","🚌"] }
          ],
          natural: [
            { nl: "Wij stonden vroeger op dan gisteren, omdat de klant om acht uur kwam.", en: "We got up earlier than yesterday, because the client came at eight.", tags: ["omdat","comparative"], visuals: ["👥","⏰","🤝","🕗"] },
            { nl: "Lars en Thomas stonden later op dan Lotte, dus zij zette de koffie.", en: "Lars and Thomas got up later than Lotte, so she made the coffee.", tags: ["dus","comparative"], visuals: ["👨","👨","😴","👩","☕"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij stonden op en zongen voor hem.", en: "We stood up and sang for him.", tags: ["hem"], visuals: ["👥","🧍","🎵","👦"] },
            { nl: "Jullie stonden op zonder iemand te wekken.", en: "You all got up without waking anyone.", tags: ["iemand"], visuals: ["👥","🌅","🤫"] }
          ],
          natural: [
            { nl: "Krish en Strea stonden vroeger op dan Hanu, want ze wilden pannenkoeken bakken.", en: "Krish and Strea got up earlier than Hanu, because they wanted to make pancakes.", tags: ["want","comparative"], visuals: ["👦","👧","⏰","👦","🥞"] },
            { nl: "Wij stonden op, hoewel het de koudste ochtend van het jaar was.", en: "We got up, although it was the coldest morning of the year.", tags: ["hoewel","comparative"], visuals: ["👥","⏰","🥶","❄️"] }
          ]
        }
      },
      participle: {
        office: {
          simple: [
            { nl: "Is iemand al opgestaan in het hotel?", en: "Has anyone got up yet in the hotel?", tags: ["iemand"], visuals: ["🙋","⏰","🏨","❓"] },
            { nl: "Lars is opgestaan en heeft haar gebeld.", en: "Lars has got up and called her.", tags: ["haar"], visuals: ["👨","⏰","📞","👩"] }
          ],
          natural: [
            { nl: "Thomas is vandaag later opgestaan dan normaal, want zijn wekker deed het niet.", en: "Thomas got up later than usual today, because his alarm clock didn't work.", tags: ["want","comparative"], visuals: ["👨","😴","⏰","🔇"] },
            { nl: "Lotte is vroeger opgestaan dan iedereen, omdat ze de presentatie wilde oefenen.", en: "Lotte got up earlier than everyone, because she wanted to practise the presentation.", tags: ["omdat","comparative"], visuals: ["👩","⏰","👥","📊"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Is iemand al opgestaan in de tent?", en: "Has anyone got up yet in the tent?", tags: ["iemand"], visuals: ["🙋","⏰","⛺","❓"] },
            { nl: "Hanu is opgestaan en heeft hem gewekt.", en: "Hanu has got up and woken him.", tags: ["hem"], visuals: ["👦","⏰","👦"] }
          ],
          natural: [
            { nl: "Strea is het vroegst opgestaan, want zij wilde de konijnen eten geven.", en: "Strea got up the earliest, because she wanted to feed the rabbits.", tags: ["want","comparative"], visuals: ["👧","⏰","🐇","🥕"] },
            { nl: "Krish is later opgestaan dan Hanu, maar hij heeft toch eerst ontbeten.", en: "Krish got up later than Hanu, but he still had breakfast first.", tags: ["maar","comparative"], visuals: ["👦","😴","👦","🥣"] }
          ]
        }
      },
      perfect: {
        office: {
          simple: [
            { nl: "Ik ben opgestaan en heb hem gebeld.", en: "I got up and called him.", tags: ["hem"], visuals: ["👨","⏰","📞","👨"] },
            { nl: "Niemand is vandaag vroeg opgestaan na het feest.", en: "Nobody got up early today after the party.", tags: ["niemand"], visuals: ["⏰","😴","🎉"] }
          ],
          natural: [
            { nl: "Wij zijn vroeger opgestaan dan gisteren, omdat de trein naar Brussel vroeger vertrok.", en: "We got up earlier than yesterday, because the train to Brussels left earlier.", tags: ["omdat","comparative"], visuals: ["👥","⏰","🚆","🏙️"] },
            { nl: "Lars is het laatst opgestaan, maar hij was toch het eerst op kantoor.", en: "Lars got up last, but he was still first at the office.", tags: ["maar","comparative"], visuals: ["👨","😴","🥇","🏢"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik ben opgestaan en heb haar gewekt.", en: "I got up and woke her.", tags: ["haar"], visuals: ["👦","⏰","👧"] },
            { nl: "Is iemand al opgestaan om te spelen?", en: "Has anyone got up yet to play?", tags: ["iemand"], visuals: ["🙋","⏰","⚽","❓"] }
          ],
          natural: [
            { nl: "Hanu is later opgestaan dan Krish, want hij was moe van de wandeling.", en: "Hanu got up later than Krish, because he was tired from the walk.", tags: ["want","comparative"], visuals: ["👦","😴","👦","🥾"] },
            { nl: "Wij zijn vroeger opgestaan dan papa, dus wij hebben het ontbijt gemaakt.", en: "We got up earlier than dad, so we made breakfast.", tags: ["dus","comparative"], visuals: ["👥","⏰","👨","🥞"] }
          ]
        }
      },
      pluperfect: {
        office: {
          simple: [
            { nl: "Ik was al opgestaan toen Lotte me belde.", en: "I had already got up when Lotte called me.", tags: ["me"], visuals: ["👨","⏰","👩","📞"] },
            { nl: "Niemand was nog opgestaan om zes uur.", en: "Nobody had got up yet at six o'clock.", tags: ["niemand"], visuals: ["🕕","😴"] }
          ],
          natural: [
            { nl: "Thomas was later opgestaan dan gepland, dus hij miste de vergadering bijna.", en: "Thomas had got up later than planned, so he almost missed the meeting.", tags: ["dus","comparative"], visuals: ["👨","😴","⏰","📅"] },
            { nl: "Lotte was vroeger opgestaan dan Lars, omdat haar dochtertje om vijf uur wakker werd.", en: "Lotte had got up earlier than Lars, because her little daughter woke up at five.", tags: ["omdat","comparative"], visuals: ["👩","⏰","👨","👧","🕔"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Strea was al opgestaan toen we haar riepen.", en: "Strea had already got up when we called her.", tags: ["haar"], visuals: ["👧","⏰","👥","📣"] },
            { nl: "Niemand was nog opgestaan in de tent.", en: "Nobody had got up yet in the tent.", tags: ["niemand"], visuals: ["⛺","😴"] }
          ],
          natural: [
            { nl: "Krish was vroeger opgestaan dan Strea, maar hij was toch het laatst klaar.", en: "Krish had got up earlier than Strea, but he was still the last one ready.", tags: ["maar","comparative"], visuals: ["👦","⏰","👧","🐢"] },
            { nl: "Hanu was later opgestaan dan iedereen, want hij had slecht geslapen.", en: "Hanu had got up later than everyone, because he had slept badly.", tags: ["want","comparative"], visuals: ["👦","😴","👥","😫"] }
          ]
        }
      },
      future: {
        office: {
          simple: [
            { nl: "Ik zal morgen vroeg opstaan voor hem.", en: "I will get up early for him tomorrow.", tags: ["hem"], visuals: ["👨","⏰","👨"] },
            { nl: "Zal iemand om vijf uur opstaan?", en: "Will anyone get up at five o'clock?", tags: ["iemand"], visuals: ["🙋","🕔","⏰","❓"] }
          ],
          natural: [
            { nl: "Wij zullen vroeger opstaan dan normaal, omdat de klant in Antwerpen om acht uur wacht.", en: "We will get up earlier than usual, because the client in Antwerp is waiting at eight.", tags: ["omdat","comparative"], visuals: ["👥","⏰","🤝","🏙️","🕗"] },
            { nl: "Lars zal later opstaan, want morgen is zijn eerste vakantiedag.", en: "Lars will get up later, because tomorrow is his first day of holiday.", tags: ["want","comparative"], visuals: ["👨","😴","🏖️"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zal morgen vroeg opstaan met haar.", en: "I will get up early with her tomorrow.", tags: ["haar"], visuals: ["👦","⏰","👧"] },
            { nl: "Zal iemand vroeg opstaan voor de schoolreis?", en: "Will anyone get up early for the school trip?", tags: ["iemand"], visuals: ["🙋","⏰","🚌","❓"] }
          ],
          natural: [
            { nl: "Krish zal vroeger opstaan dan Hanu, want hij wil de eerste in de rij zijn.", en: "Krish will get up earlier than Hanu, because he wants to be first in line.", tags: ["want","comparative"], visuals: ["👦","⏰","👦","🥇"] },
            { nl: "Wij zullen later opstaan dan vandaag, omdat het morgen eindelijk zondag is.", en: "We will get up later than today, because tomorrow it is finally Sunday.", tags: ["omdat","comparative"], visuals: ["👥","😴","📅","🎉"] }
          ]
        }
      },
      conditional: {
        office: {
          simple: [
            { nl: "Ik zou vroeger opstaan voor iets belangrijks.", en: "I would get up earlier for something important.", tags: ["iets","comparative"], visuals: ["👨","⏰","❗"] },
            { nl: "Zou iemand om zes uur willen opstaan?", en: "Would anyone want to get up at six?", tags: ["iemand"], visuals: ["🙋","🕕","⏰","❓"] }
          ],
          natural: [
            { nl: "Ik zou vroeger opstaan, maar ik werk 's avonds altijd langer dan gepland.", en: "I would get up earlier, but in the evening I always work longer than planned.", tags: ["maar","comparative"], visuals: ["👨","⏰","🌙","💻"] },
            { nl: "Thomas zou later opstaan, omdat zijn eerste meeting pas om tien uur is.", en: "Thomas would get up later, because his first meeting is only at ten.", tags: ["omdat","comparative"], visuals: ["👨","😴","📅","🕙"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zou graag samen met haar opstaan.", en: "I would like to get up together with her.", tags: ["haar"], visuals: ["👦","⏰","👧"] },
            { nl: "Hanu zou nooit opstaan zonder iets te eten.", en: "Hanu would never get up without eating something.", tags: ["iets"], visuals: ["👦","⏰","🍞"] }
          ],
          natural: [
            { nl: "Strea zou later opstaan, maar de haan van de buren is luider dan haar wekker.", en: "Strea would get up later, but the neighbours' rooster is louder than her alarm.", tags: ["maar","comparative"], visuals: ["👧","😴","🐓","⏰"] },
            { nl: "Krish zou vroeger opstaan dan iedereen, want hij wil de zon zien opkomen.", en: "Krish would get up earlier than everyone, because he wants to see the sun rise.", tags: ["want","comparative"], visuals: ["👦","⏰","👥","🌅"] }
          ]
        }
      },
      imperative: {
        office: {
          simple: [
            { nl: "Sta op en bel hem meteen terug!", en: "Get up and call him back right away!", tags: ["hem"], visuals: ["⏰","📞","👨"] },
            { nl: "Sta op voor iemand in de tram!", en: "Stand up for someone on the tram!", tags: ["iemand"], visuals: ["🧍","🙋","🚋"] }
          ],
          natural: [
            { nl: "Sta morgen vroeger op dan vandaag, want de trein naar Brussel vertrekt om zes uur.", en: "Get up earlier tomorrow than today, because the train to Brussels leaves at six.", tags: ["want","comparative"], visuals: ["⏰","🚆","🏙️","🕕"] },
            { nl: "Sta wat later op, omdat de vergadering pas om elf uur begint.", en: "Get up a bit later, because the meeting only starts at eleven.", tags: ["omdat","comparative"], visuals: ["😴","📅","🕚"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Sta op en geef haar een knuffel!", en: "Get up and give her a hug!", tags: ["haar"], visuals: ["🧍","🤗","👧"] },
            { nl: "Sta op, Krish, iemand belt aan!", en: "Get up, Krish, someone is ringing the doorbell!", tags: ["iemand"], visuals: ["⏰","👦","🔔","🚪"] }
          ],
          natural: [
            { nl: "Sta wat vroeger op, Hanu, want vandaag is de schoolreis naar zee.", en: "Get up a bit earlier, Hanu, because today is the school trip to the sea.", tags: ["want","comparative"], visuals: ["⏰","👦","🚌","🌊"] },
            { nl: "Sta nu op, omdat je anders later bent dan iedereen.", en: "Get up now, because otherwise you'll be later than everyone.", tags: ["omdat","comparative"], visuals: ["⏰","🏃","👥"] }
          ]
        }
      },
      passive_pres: { office: { simple: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }], natural: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }] }, kids: { simple: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }], natural: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }] } },
      passive_past: { office: { simple: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }], natural: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }] }, kids: { simple: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }], natural: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }] } }
    }
  }
]);

// ─── Batch 4: zitten, staan, liggen ───
window.NEW_VERBS = (window.NEW_VERBS || []).concat([
  // ─── zitten ───
  {
    cat: "Position & Staying", en: "to sit", nl: "zitten", emoji: "🪑",
    ik: "zit", jij: "zit", hij: "zit", pastIk: "zat", pastRest: "zaten",
    participle: "gezeten", aux: "hebben", pp: "—", pp2: "—",
    sentences: {
      infinitive: {
        office: {
          simple: [
            { nl: "Wij zitten in de vergadering naast hem.", en: "We sit next to him in the meeting.", tags: ["hem"], visuals: ["👥","🪑","📅","👨"] },
            { nl: "Lotte wil bij iemand van IT zitten.", en: "Lotte wants to sit with someone from IT.", tags: ["iemand"], visuals: ["👩","🪑","🙋","💻"] }
          ],
          natural: [
            { nl: "Wij zitten liever aan het raam, omdat het licht daar beter is.", en: "We prefer sitting by the window, because the light is better there.", tags: ["omdat","comparative"], visuals: ["👥","🪑","🪟","☀️"] },
            { nl: "Zij zitten langer in de file dan Lars, want hij neemt de trein.", en: "They sit in traffic longer than Lars, because he takes the train.", tags: ["want","comparative"], visuals: ["👥","🚗","⏰","👨","🚆"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij zitten in de klas naast haar.", en: "We sit next to her in class.", tags: ["haar"], visuals: ["👥","🪑","🏫","👧"] },
            { nl: "Krish wil bij iemand op de bus zitten.", en: "Krish wants to sit with someone on the bus.", tags: ["iemand"], visuals: ["👦","🪑","🙋","🚌"] }
          ],
          natural: [
            { nl: "Wij zitten het liefst vooraan, want daar zien we het bord beter.", en: "We like sitting at the front best, because we can see the board better there.", tags: ["want","comparative"], visuals: ["👥","🪑","👀","🧑‍🏫"] },
            { nl: "Zij zitten stiller dan gisteren, maar de juf vertelt ook een spannender verhaal.", en: "They sit more quietly than yesterday, but the teacher is also telling a more exciting story.", tags: ["maar","comparative"], visuals: ["👥","🤫","👩‍🏫","📖"] }
          ]
        }
      },
      ik_pres: {
        office: {
          simple: [
            { nl: "Ik zit op kantoor naast haar.", en: "I sit next to her at the office.", tags: ["haar"], visuals: ["👨","🪑","🏢","👩"] },
            { nl: "Ik zit vandaag bij niemand in de kantine.", en: "Today I'm sitting with nobody in the canteen.", tags: ["niemand"], visuals: ["👨","🪑","🍽️"] }
          ],
          natural: [
            { nl: "Ik zit vandaag langer achter mijn laptop dan gisteren, omdat de deadline nadert.", en: "I'm sitting at my laptop longer today than yesterday, because the deadline is approaching.", tags: ["omdat","comparative"], visuals: ["👨","💻","⏰","📅"] },
            { nl: "Ik zit liever in Gent dan in Brussel, want de treinrit is korter.", en: "I'd rather be based in Ghent than Brussels, because the train ride is shorter.", tags: ["want","comparative"], visuals: ["👨","🏙️","🚆","⏱️"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zit op de bank naast hem.", en: "I sit on the bench next to him.", tags: ["hem"], visuals: ["👧","🪑","👦"] },
            { nl: "Ik zit nooit stil, zegt iedereen.", en: "I never sit still, everyone says.", tags: ["iedereen"], visuals: ["👦","🪑","🌀","👥"] }
          ],
          natural: [
            { nl: "Ik zit dichter bij het bord dan Strea, dus ik zie alles beter.", en: "I sit closer to the board than Strea, so I see everything better.", tags: ["dus","comparative"], visuals: ["👦","🪑","🧑‍🏫","👧","👀"] },
            { nl: "Ik zit het liefst in de boom, omdat ik daar het verst kan kijken.", en: "I like sitting in the tree best, because I can see the furthest from there.", tags: ["omdat","comparative"], visuals: ["👧","🌳","🔭"] }
          ]
        }
      },
      jij_pres: {
        office: {
          simple: [
            { nl: "Zit jij vandaag naast hem in de vergadering?", en: "Are you sitting next to him in the meeting today?", tags: ["hem"], visuals: ["👤","🪑","👨","📅","❓"] },
            { nl: "Jij zit altijd bij iemand van marketing.", en: "You always sit with someone from marketing.", tags: ["iemand"], visuals: ["👤","🪑","🙋","📣"] }
          ],
          natural: [
            { nl: "Zit jij liever aan het raam, want daar is het rustiger dan bij de deur?", en: "Do you prefer sitting by the window, because it is quieter there than by the door?", tags: ["want","comparative"], visuals: ["👤","🪑","🪟","🚪","❓"] },
            { nl: "Jij zit langer op kantoor dan Thomas, maar jij begint ook later.", en: "You stay at the office longer than Thomas, but you also start later.", tags: ["maar","comparative"], visuals: ["👤","🏢","⏰","👨"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Zit jij in de bus naast haar?", en: "Do you sit next to her on the bus?", tags: ["haar"], visuals: ["👤","🚌","👧","❓"] },
            { nl: "Jij zit altijd naast iemand van de klas.", en: "You always sit next to someone from the class.", tags: ["iemand"], visuals: ["👤","🪑","🙋","🏫"] }
          ],
          natural: [
            { nl: "Jij zit verder van het bord dan ik, dus jij ziet minder goed.", en: "You sit further from the board than me, so you see less well.", tags: ["dus","comparative"], visuals: ["👤","🪑","🧑‍🏫","👀"] },
            { nl: "Zit jij het liefst bij Hanu, omdat hij de grappigste van de klas is?", en: "Do you like sitting with Hanu best, because he is the funniest in the class?", tags: ["omdat","comparative"], visuals: ["👤","🪑","👦","😂","❓"] }
          ]
        }
      },
      hij_pres: {
        office: {
          simple: [
            { nl: "Lars zit in de vergadering naast haar.", en: "Lars sits next to her in the meeting.", tags: ["haar"], visuals: ["👨","🪑","📅","👩"] },
            { nl: "Thomas zit vandaag bij niemand aan tafel.", en: "Thomas is sitting at nobody's table today.", tags: ["niemand"], visuals: ["👨","🪑","🍽️"] }
          ],
          natural: [
            { nl: "Lotte zit langer in vergaderingen dan vroeger, omdat ze nu het team leidt.", en: "Lotte sits in meetings longer than before, because she now leads the team.", tags: ["omdat","comparative"], visuals: ["👩","📅","⏰","👥"] },
            { nl: "Thomas zit het dichtst bij de koffiemachine, dus hij drinkt het meest.", en: "Thomas sits closest to the coffee machine, so he drinks the most.", tags: ["dus","comparative"], visuals: ["👨","🪑","☕"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Hanu zit in de boom naast hem.", en: "Hanu sits in the tree next to him.", tags: ["hem"], visuals: ["👦","🌳","👦"] },
            { nl: "Strea zit stil en zegt niets.", en: "Strea sits still and says nothing.", tags: ["niets"], visuals: ["👧","🪑","🤐"] }
          ],
          natural: [
            { nl: "Krish zit stiller dan gisteren, want hij leest het spannendste boek van de klas.", en: "Krish sits more quietly than yesterday, because he is reading the most exciting book in the class.", tags: ["want","comparative"], visuals: ["👦","🤫","📖","🏫"] },
            { nl: "Hanu zit hoger in de boom dan Krish, maar hij is toch niet bang.", en: "Hanu sits higher in the tree than Krish, but he still isn't scared.", tags: ["maar","comparative"], visuals: ["👦","🌳","⬆️","👦","💪"] }
          ]
        }
      },
      ik_past: {
        office: {
          simple: [
            { nl: "Ik zat gisteren in de trein naast hem.", en: "I sat next to him on the train yesterday.", tags: ["hem"], visuals: ["👨","🚆","🪑","👨"] },
            { nl: "Ik zat de hele dag naast niemand.", en: "I sat next to nobody all day.", tags: ["niemand"], visuals: ["👨","🪑","📅"] }
          ],
          natural: [
            { nl: "Ik zat gisteren langer in de file dan ooit, omdat de E17 dicht was.", en: "I sat in traffic longer than ever yesterday, because the E17 was closed.", tags: ["omdat","comparative"], visuals: ["👨","🚗","⏰","🛣️","⛔"] },
            { nl: "Ik zat in de vergadering naast Lotte, maar zij sprak meer dan ik.", en: "I sat next to Lotte in the meeting, but she spoke more than me.", tags: ["maar","comparative"], visuals: ["👨","🪑","👩","💬"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zat in de bus naast haar.", en: "I sat next to her on the bus.", tags: ["haar"], visuals: ["👦","🚌","👧"] },
            { nl: "Ik zat stil en zei niets.", en: "I sat still and said nothing.", tags: ["niets"], visuals: ["👧","🪑","🤐"] }
          ],
          natural: [
            { nl: "Ik zat dichter bij de juf dan Hanu, dus ik hoorde het verhaal beter.", en: "I sat closer to the teacher than Hanu, so I heard the story better.", tags: ["dus","comparative"], visuals: ["👦","🪑","👩‍🏫","👦","👂"] },
            { nl: "Ik zat het hoogst in de boom, want ik ben de beste klimmer.", en: "I sat highest in the tree, because I am the best climber.", tags: ["want","comparative"], visuals: ["👧","🌳","⬆️","🧗"] }
          ]
        }
      },
      rest_past: {
        office: {
          simple: [
            { nl: "Wij zaten in de kantine naast haar.", en: "We sat next to her in the canteen.", tags: ["haar"], visuals: ["👥","🍽️","🪑","👩"] },
            { nl: "Zij zaten bij iemand van de klant aan tafel.", en: "They sat at the table with someone from the client.", tags: ["iemand"], visuals: ["👥","🪑","🙋","🤝"] }
          ],
          natural: [
            { nl: "Wij zaten langer in de vergadering dan gepland, dus de lunch was koud.", en: "We sat in the meeting longer than planned, so lunch was cold.", tags: ["dus","comparative"], visuals: ["👥","📅","⏰","🥶","🍽️"] },
            { nl: "Lars en Thomas zaten dichter bij het podium, omdat ze vroeger aankwamen.", en: "Lars and Thomas sat closer to the stage, because they arrived earlier.", tags: ["omdat","comparative"], visuals: ["👨","👨","🪑","🎤","⏰"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij zaten op het gras met hem.", en: "We sat on the grass with him.", tags: ["hem"], visuals: ["👥","🌱","👦"] },
            { nl: "Jullie zaten stil en zeiden niets.", en: "You all sat still and said nothing.", tags: ["niets"], visuals: ["👥","🪑","🤐"] }
          ],
          natural: [
            { nl: "Krish en Strea zaten vooraan, want zij waren het vroegst op school.", en: "Krish and Strea sat at the front, because they were the earliest at school.", tags: ["want","comparative"], visuals: ["👦","👧","🪑","⏰","🏫"] },
            { nl: "Wij zaten langer buiten dan gisteren, omdat het warmer was dan verwacht.", en: "We sat outside longer than yesterday, because it was warmer than expected.", tags: ["omdat","comparative"], visuals: ["👥","🌳","⏰","☀️"] }
          ]
        }
      },
      participle: {
        office: {
          simple: [
            { nl: "Heb jij al naast hem gezeten?", en: "Have you sat next to him yet?", tags: ["hem"], visuals: ["👤","🪑","👨","❓"] },
            { nl: "Niemand heeft vandaag op mijn stoel gezeten.", en: "Nobody has sat on my chair today.", tags: ["niemand"], visuals: ["🪑","📅"] }
          ],
          natural: [
            { nl: "Thomas heeft langer in de file gezeten dan Lars, want hij nam de auto.", en: "Thomas sat in traffic longer than Lars, because he took the car.", tags: ["want","comparative"], visuals: ["👨","🚗","⏰","👨"] },
            { nl: "Lotte heeft vandaag minder achter haar bureau gezeten, omdat ze veel klanten bezocht.", en: "Lotte has sat at her desk less today, because she visited many clients.", tags: ["omdat","comparative"], visuals: ["👩","🖥️","🚶","🤝"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Heb jij al naast haar gezeten?", en: "Have you sat next to her yet?", tags: ["haar"], visuals: ["👤","🪑","👧","❓"] },
            { nl: "Niemand heeft op de nieuwe bank gezeten.", en: "Nobody has sat on the new bench.", tags: ["niemand"], visuals: ["🪑","🆕"] }
          ],
          natural: [
            { nl: "Hanu heeft het langst in de boom gezeten, dus hij heeft alles gezien.", en: "Hanu sat in the tree the longest, so he saw everything.", tags: ["dus","comparative"], visuals: ["👦","🌳","⏰","👀"] },
            { nl: "Strea heeft dichter bij de juf gezeten, maar ze heeft toch niets gehoord.", en: "Strea sat closer to the teacher, but she still heard nothing.", tags: ["maar","comparative","niets"], visuals: ["👧","🪑","👩‍🏫","🙉"] }
          ]
        }
      },
      perfect: {
        office: {
          simple: [
            { nl: "Ik heb de hele dag naast hem gezeten.", en: "I sat next to him all day.", tags: ["hem"], visuals: ["👨","📅","🪑","👨"] },
            { nl: "Heeft iemand op mijn stoel gezeten?", en: "Has someone been sitting on my chair?", tags: ["iemand"], visuals: ["🙋","🪑","❓"] }
          ],
          natural: [
            { nl: "Wij hebben langer in de vergaderzaal gezeten, want de klant had veel vragen.", en: "We sat in the meeting room longer, because the client had lots of questions.", tags: ["want","comparative"], visuals: ["👥","🚪","⏰","🤝","❓"] },
            { nl: "Lars heeft in de trein beter gezeten dan gisteren, omdat hij een zitplaats vond.", en: "Lars sat more comfortably on the train than yesterday, because he found a seat.", tags: ["omdat","comparative"], visuals: ["👨","🚆","🪑","😌"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik heb op de bus naast haar gezeten.", en: "I sat next to her on the bus.", tags: ["haar"], visuals: ["👦","🚌","👧"] },
            { nl: "Heeft iemand in mijn boomhut gezeten?", en: "Has someone been sitting in my tree house?", tags: ["iemand"], visuals: ["🙋","🌳","🛖","❓"] }
          ],
          natural: [
            { nl: "Krish heeft stiller gezeten dan Hanu, dus de juf geeft hem een sticker.", en: "Krish sat more quietly than Hanu, so the teacher gives him a sticker.", tags: ["dus","comparative","hem"], visuals: ["👦","🤫","👦","👩‍🏫","⭐"] },
            { nl: "Wij hebben in de zon gezeten, hoewel het buiten kouder was dan gisteren.", en: "We sat in the sun, although it was colder outside than yesterday.", tags: ["hoewel","comparative"], visuals: ["👥","☀️","🥶"] }
          ]
        }
      },
      pluperfect: {
        office: {
          simple: [
            { nl: "Ik had al eens naast haar gezeten.", en: "I had sat next to her once before.", tags: ["haar"], visuals: ["👨","🪑","👩"] },
            { nl: "Niemand had ooit in die nieuwe stoel gezeten.", en: "Nobody had ever sat in that new chair.", tags: ["niemand"], visuals: ["🪑","🆕"] }
          ],
          natural: [
            { nl: "Thomas had langer in de trein gezeten dan gepland, omdat er een staking was.", en: "Thomas had sat on the train longer than planned, because there was a strike.", tags: ["omdat","comparative"], visuals: ["👨","🚆","⏰","✊"] },
            { nl: "Lotte had het hele uur stil gezeten, maar haar idee was het beste.", en: "Lotte had sat quietly the whole hour, but her idea was the best.", tags: ["maar","comparative"], visuals: ["👩","🤫","⏰","💡"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Krish had in de bus naast hem gezeten.", en: "Krish had sat next to him on the bus.", tags: ["hem"], visuals: ["👦","🚌","👦"] },
            { nl: "Niemand had nog op de nieuwe schommel gezeten.", en: "Nobody had sat on the new swing yet.", tags: ["niemand"], visuals: ["🛝","🆕"] }
          ],
          natural: [
            { nl: "Strea had langer in de zandbak gezeten dan Hanu, dus haar schoenen zaten vol zand.", en: "Strea had sat in the sandpit longer than Hanu, so her shoes were full of sand.", tags: ["dus","comparative"], visuals: ["👧","🏖️","⏰","👦","👟"] },
            { nl: "Hanu had het hoogst in de boom gezeten, want hij was niet bang.", en: "Hanu had sat the highest in the tree, because he wasn't scared.", tags: ["want","comparative"], visuals: ["👦","🌳","⬆️","💪"] }
          ]
        }
      },
      future: {
        office: {
          simple: [
            { nl: "Ik zal in de vergadering naast haar zitten.", en: "I will sit next to her in the meeting.", tags: ["haar"], visuals: ["👨","📅","🪑","👩"] },
            { nl: "Zal iemand vandaag op deze plaats zitten?", en: "Will anyone sit in this seat today?", tags: ["iemand"], visuals: ["🙋","🪑","❓"] }
          ],
          natural: [
            { nl: "Wij zullen dichter bij het scherm zitten, omdat de letters kleiner zijn dan gisteren.", en: "We will sit closer to the screen, because the letters are smaller than yesterday.", tags: ["omdat","comparative"], visuals: ["👥","🪑","🖥️","🔤"] },
            { nl: "Lars zal langer in de trein zitten, want de verbinding met Brussel is trager.", en: "Lars will sit on the train longer, because the connection to Brussels is slower.", tags: ["want","comparative"], visuals: ["👨","🚆","⏰","🏙️"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zal in de bus naast hem zitten.", en: "I will sit next to him on the bus.", tags: ["hem"], visuals: ["👧","🚌","👦"] },
            { nl: "Zal iemand op de voorste rij zitten?", en: "Will anyone sit in the front row?", tags: ["iemand"], visuals: ["🙋","🪑","❓"] }
          ],
          natural: [
            { nl: "Krish zal vooraan zitten, want daar hoort hij de juf het best.", en: "Krish will sit at the front, because he hears the teacher best there.", tags: ["want","comparative"], visuals: ["👦","🪑","👂","👩‍🏫"] },
            { nl: "Wij zullen langer buiten zitten, omdat de avond warmer is dan gisteren.", en: "We will sit outside longer, because the evening is warmer than yesterday.", tags: ["omdat","comparative"], visuals: ["👥","🌳","🌙","☀️"] }
          ]
        }
      },
      conditional: {
        office: {
          simple: [
            { nl: "Ik zou graag naast hem zitten.", en: "I would like to sit next to him.", tags: ["hem"], visuals: ["👨","🪑","👨"] },
            { nl: "Zou iemand liever aan het raam zitten?", en: "Would anyone rather sit by the window?", tags: ["iemand"], visuals: ["🙋","🪑","🪟","❓"] }
          ],
          natural: [
            { nl: "Ik zou liever aan het raam zitten, maar die plaats is al bezet.", en: "I would rather sit by the window, but that seat is already taken.", tags: ["maar","comparative"], visuals: ["👨","🪑","🪟","⛔"] },
            { nl: "Thomas zou dichter bij Lotte zitten, omdat hij haar dan sneller iets kan vragen.", en: "Thomas would sit closer to Lotte, because then he can ask her something more quickly.", tags: ["omdat","comparative","haar","iets"], visuals: ["👨","🪑","👩","❓"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zou graag naast haar zitten.", en: "I would like to sit next to her.", tags: ["haar"], visuals: ["👦","🪑","👧"] },
            { nl: "Hanu zou nooit stil zitten zonder iets te doen.", en: "Hanu would never sit still without doing something.", tags: ["iets"], visuals: ["👦","🪑","🌀"] }
          ],
          natural: [
            { nl: "Strea zou liever vooraan zitten, want daar ziet ze het bord beter.", en: "Strea would rather sit at the front, because she sees the board better there.", tags: ["want","comparative"], visuals: ["👧","🪑","👀","🧑‍🏫"] },
            { nl: "Krish zou hoger in de boom zitten, maar mama vindt het te gevaarlijk.", en: "Krish would sit higher in the tree, but mum thinks it is too dangerous.", tags: ["maar","comparative"], visuals: ["👦","🌳","⬆️","👩","⚠️"] }
          ]
        }
      },
      imperative: {
        office: {
          simple: [
            { nl: "Zit vandaag eens naast hem in de vergadering!", en: "Sit next to him in the meeting today for once!", tags: ["hem"], visuals: ["🪑","👨","📅"] },
            { nl: "Zit niet zo dicht bij iemand die verkouden is!", en: "Don't sit so close to someone who has a cold!", tags: ["iemand"], visuals: ["🪑","🙋","🤧"] }
          ],
          natural: [
            { nl: "Zit liever dichter bij het scherm, want de cijfers zijn heel klein.", en: "Better sit closer to the screen, because the numbers are very small.", tags: ["want","comparative"], visuals: ["🪑","🖥️","🔢"] },
            { nl: "Zit wat rechter op je stoel, omdat je rug anders meer pijn doet.", en: "Sit up a bit straighter on your chair, because otherwise your back hurts more.", tags: ["omdat","comparative"], visuals: ["🪑","🧍","🤕"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Zit stil en luister naar haar!", en: "Sit still and listen to her!", tags: ["haar"], visuals: ["🪑","🤫","👂","👧"] },
            { nl: "Zit niet op iets nats, Krish!", en: "Don't sit on anything wet, Krish!", tags: ["iets"], visuals: ["🪑","💧","👦"] }
          ],
          natural: [
            { nl: "Zit wat stiller, Hanu, want de baby van de buren slaapt.", en: "Sit a bit more quietly, Hanu, because the neighbours' baby is sleeping.", tags: ["want","comparative"], visuals: ["🤫","👦","👶","😴"] },
            { nl: "Zit dichter bij het vuur, omdat het buiten kouder wordt.", en: "Sit closer to the fire, because it is getting colder outside.", tags: ["omdat","comparative"], visuals: ["🪑","🔥","🥶"] }
          ]
        }
      },
      passive_pres: { office: { simple: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }], natural: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }] }, kids: { simple: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }], natural: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }] } },
      passive_past: { office: { simple: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }], natural: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }] }, kids: { simple: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }], natural: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }] } }
    }
  },

  // ─── staan ───
  {
    cat: "Position & Staying", en: "to stand", nl: "staan", emoji: "🧍",
    ik: "sta", jij: "staat", hij: "staat", pastIk: "stond", pastRest: "stonden",
    participle: "gestaan", aux: "hebben", pp: "—", pp2: "—",
    sentences: {
      infinitive: {
        office: {
          simple: [
            { nl: "Wij staan in de rij achter hem.", en: "We are standing in the queue behind him.", tags: ["hem"], visuals: ["👥","🧍","👨"] },
            { nl: "Lotte wil niet naast iemand met griep staan.", en: "Lotte doesn't want to stand next to someone with the flu.", tags: ["iemand"], visuals: ["👩","🧍","🙋","🤧"] }
          ],
          natural: [
            { nl: "Wij staan liever aan een sta-bureau, omdat het gezonder is dan zitten.", en: "We prefer standing at a standing desk, because it is healthier than sitting.", tags: ["omdat","comparative"], visuals: ["👥","🧍","🖥️","💪"] },
            { nl: "Zij staan langer in de file dan Lars, want hij fietst naar kantoor.", en: "They stand in traffic longer than Lars, because he cycles to the office.", tags: ["want","comparative"], visuals: ["👥","🚗","⏰","👨","🚲"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij staan in de rij naast haar.", en: "We stand in line next to her.", tags: ["haar"], visuals: ["👥","🧍","👧"] },
            { nl: "Zij staan op het podium met hem.", en: "They are standing on the stage with him.", tags: ["hem"], visuals: ["👥","🎤","👦"] }
          ],
          natural: [
            { nl: "Wij staan vooraan in de rij, want wij zijn de kleinste kinderen.", en: "We stand at the front of the line, because we are the smallest children.", tags: ["want","comparative"], visuals: ["👥","🧍","🥇","👶"] },
            { nl: "Zij staan langer in de rij dan gisteren, maar het ijsje is het wachten waard.", en: "They stand in line longer than yesterday, but the ice cream is worth the wait.", tags: ["maar","comparative"], visuals: ["👥","🧍","⏰","🍦"] }
          ]
        }
      },
      ik_pres: {
        office: {
          simple: [
            { nl: "Ik sta in de trein naast hem.", en: "I am standing next to him on the train.", tags: ["hem"], visuals: ["👨","🚆","🧍","👨"] },
            { nl: "Ik sta hier en ik zie niemand.", en: "I am standing here and I see nobody.", tags: ["niemand"], visuals: ["👨","🧍","👀"] }
          ],
          natural: [
            { nl: "Ik sta liever dan ik zit, omdat mijn rug dan minder pijn doet.", en: "I'd rather stand than sit, because then my back hurts less.", tags: ["omdat","comparative"], visuals: ["👨","🧍","🪑","🤕"] },
            { nl: "Ik sta vandaag langer in de file dan normaal, want er is een ongeval.", en: "I am stuck in traffic longer than usual today, because there is an accident.", tags: ["want","comparative"], visuals: ["👨","🚗","⏰","💥"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik sta op het schoolplein naast haar.", en: "I am standing next to her in the playground.", tags: ["haar"], visuals: ["👦","🏫","🧍","👧"] },
            { nl: "Ik sta hier en ik hoor iets.", en: "I am standing here and I hear something.", tags: ["iets"], visuals: ["👧","🧍","👂"] }
          ],
          natural: [
            { nl: "Ik sta dichter bij het podium dan Strea, dus ik zie de clown beter.", en: "I stand closer to the stage than Strea, so I see the clown better.", tags: ["dus","comparative"], visuals: ["👦","🧍","🎤","👧","🤡"] },
            { nl: "Ik sta het langst op één been, want ik oefen elke dag.", en: "I stand on one leg the longest, because I practise every day.", tags: ["want","comparative"], visuals: ["👧","🦩","⏰","📅"] }
          ]
        }
      },
      jij_pres: {
        office: {
          simple: [
            { nl: "Sta jij in de rij achter hem?", en: "Are you standing in the queue behind him?", tags: ["hem"], visuals: ["👤","🧍","👨","❓"] },
            { nl: "Jij staat altijd naast iemand van sales.", en: "You always stand next to someone from sales.", tags: ["iemand"], visuals: ["👤","🧍","🙋","💼"] }
          ],
          natural: [
            { nl: "Sta jij liever dan te zitten, want jouw bureau is hoger dan het mijne?", en: "Do you prefer standing to sitting, because your desk is higher than mine?", tags: ["want","comparative"], visuals: ["👤","🧍","🖥️","⬆️","❓"] },
            { nl: "Jij staat langer bij de koffiemachine dan Thomas, maar jij praat ook meer.", en: "You stand at the coffee machine longer than Thomas, but you also talk more.", tags: ["maar","comparative"], visuals: ["👤","☕","⏰","👨","💬"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Sta jij op het podium naast haar?", en: "Are you standing on the stage next to her?", tags: ["haar"], visuals: ["👤","🎤","👧","❓"] },
            { nl: "Jij staat daar en zegt niets.", en: "You stand there and say nothing.", tags: ["niets"], visuals: ["👤","🧍","🤐"] }
          ],
          natural: [
            { nl: "Jij staat verder van de juf dan ik, dus jij hoort het verhaal minder goed.", en: "You stand further from the teacher than me, so you hear the story less well.", tags: ["dus","comparative"], visuals: ["👤","🧍","👩‍🏫","👂"] },
            { nl: "Sta jij het langst op je handen, omdat jij de sterkste armen hebt?", en: "Do you stand on your hands the longest, because you have the strongest arms?", tags: ["omdat","comparative"], visuals: ["👤","🤸","💪","❓"] }
          ]
        }
      },
      hij_pres: {
        office: {
          simple: [
            { nl: "Lars staat in de lift naast haar.", en: "Lars is standing next to her in the lift.", tags: ["haar"], visuals: ["👨","🛗","👩"] },
            { nl: "Thomas staat bij de deur en wacht op iemand.", en: "Thomas is standing by the door, waiting for someone.", tags: ["iemand"], visuals: ["👨","🚪","⏳","🙋"] }
          ],
          natural: [
            { nl: "Lotte staat vaker voor een groep dan vroeger, omdat ze nu trainingen geeft.", en: "Lotte stands in front of a group more often than before, because she gives trainings now.", tags: ["omdat","comparative"], visuals: ["👩","🧍","👥","🎓"] },
            { nl: "De server staat in Gent, maar de back-up staat veiliger in Brussel.", en: "The server is in Ghent, but the backup is safer in Brussels.", tags: ["maar","comparative"], visuals: ["🖥️","🏙️","💾","🔒","🏙️"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Hanu staat in de rij achter hem.", en: "Hanu is standing in line behind him.", tags: ["hem"], visuals: ["👦","🧍","👦"] },
            { nl: "Strea staat stil en zegt niets.", en: "Strea stands still and says nothing.", tags: ["niets"], visuals: ["👧","🧍","🤐"] }
          ],
          natural: [
            { nl: "Krish staat vooraan in de rij, want hij is de kleinste van de klas.", en: "Krish stands at the front of the line, because he is the smallest in the class.", tags: ["want","comparative"], visuals: ["👦","🧍","🥇","🏫"] },
            { nl: "Hanu staat langer op één been dan Strea, maar hij wiebelt wel meer.", en: "Hanu stands on one leg longer than Strea, but he does wobble more.", tags: ["maar","comparative"], visuals: ["👦","🦩","⏰","👧"] }
          ]
        }
      },
      ik_past: {
        office: {
          simple: [
            { nl: "Ik stond gisteren in de rij achter haar.", en: "Yesterday I stood in the queue behind her.", tags: ["haar"], visuals: ["👨","🧍","👩"] },
            { nl: "Ik stond aan het station en zag niemand.", en: "I stood at the station and saw nobody.", tags: ["niemand"], visuals: ["👨","🚉","👀"] }
          ],
          natural: [
            { nl: "Ik stond gisteren langer in de file dan ooit, omdat de Kennedytunnel dicht was.", en: "I was stuck in traffic longer than ever yesterday, because the Kennedy tunnel was closed.", tags: ["omdat","comparative"], visuals: ["👨","🚗","⏰","🚇","⛔"] },
            { nl: "Ik stond vooraan bij de presentatie, maar Thomas stond nog dichter bij het scherm.", en: "I stood at the front during the presentation, but Thomas stood even closer to the screen.", tags: ["maar","comparative"], visuals: ["👨","🧍","📊","👨","🖥️"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik stond op het podium naast hem.", en: "I stood on the stage next to him.", tags: ["hem"], visuals: ["👧","🎤","👦"] },
            { nl: "Ik stond stil en hoorde iets ritselen.", en: "I stood still and heard something rustling.", tags: ["iets"], visuals: ["👦","🧍","👂","🍂"] }
          ],
          natural: [
            { nl: "Ik stond dichter bij de clown dan Krish, dus ik kreeg de grootste ballon.", en: "I stood closer to the clown than Krish, so I got the biggest balloon.", tags: ["dus","comparative"], visuals: ["👧","🧍","🤡","👦","🎈"] },
            { nl: "Ik stond het langst in de rij, want ik wilde het grootste ijsje.", en: "I stood in line the longest, because I wanted the biggest ice cream.", tags: ["want","comparative"], visuals: ["👦","🧍","⏰","🍦"] }
          ]
        }
      },
      rest_past: {
        office: {
          simple: [
            { nl: "Wij stonden bij de koffiemachine met haar.", en: "We stood at the coffee machine with her.", tags: ["haar"], visuals: ["👥","☕","👩"] },
            { nl: "Zij stonden in de regen te wachten op iemand.", en: "They stood in the rain waiting for someone.", tags: ["iemand"], visuals: ["👥","🌧️","⏳","🙋"] }
          ],
          natural: [
            { nl: "Wij stonden langer in de rij dan verwacht, dus we kwamen te laat binnen.", en: "We stood in line longer than expected, so we got in late.", tags: ["dus","comparative"], visuals: ["👥","🧍","⏰","🚪"] },
            { nl: "Lars en Lotte stonden achteraan, omdat ze later aankwamen dan de rest.", en: "Lars and Lotte stood at the back, because they arrived later than the rest.", tags: ["omdat","comparative"], visuals: ["👨","👩","🧍","⏰","👥"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij stonden in de rij naast hem.", en: "We stood in line next to him.", tags: ["hem"], visuals: ["👥","🧍","👦"] },
            { nl: "Jullie stonden stil en zeiden niets.", en: "You all stood still and said nothing.", tags: ["niets"], visuals: ["👥","🧍","🤐"] }
          ],
          natural: [
            { nl: "Krish en Hanu stonden vooraan, want ze waren het vroegst op het schoolplein.", en: "Krish and Hanu stood at the front, because they were the earliest in the playground.", tags: ["want","comparative"], visuals: ["👦","👦","🧍","⏰","🏫"] },
            { nl: "Wij stonden langer buiten dan gisteren, hoewel het veel kouder was.", en: "We stood outside longer than yesterday, although it was much colder.", tags: ["hoewel","comparative"], visuals: ["👥","🧍","⏰","🥶"] }
          ]
        }
      },
      participle: {
        office: {
          simple: [
            { nl: "Heb jij al lang naast hem gestaan?", en: "Have you been standing next to him long?", tags: ["hem"], visuals: ["👤","🧍","👨","❓"] },
            { nl: "Niemand heeft vandaag aan de balie gestaan.", en: "Nobody has stood at the front desk today.", tags: ["niemand"], visuals: ["🛎️","📅"] }
          ],
          natural: [
            { nl: "Thomas heeft langer in de rij gestaan dan Lotte, want hij koos de verkeerde kassa.", en: "Thomas stood in the queue longer than Lotte, because he chose the wrong checkout.", tags: ["want","comparative"], visuals: ["👨","🧍","⏰","👩","🛒"] },
            { nl: "Lars heeft de hele dag gestaan, omdat zijn sta-bureau beter is voor zijn rug.", en: "Lars stood all day, because his standing desk is better for his back.", tags: ["omdat","comparative"], visuals: ["👨","🧍","🖥️","💪"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Heb jij al naast haar gestaan op het podium?", en: "Have you stood next to her on the stage yet?", tags: ["haar"], visuals: ["👤","🧍","👧","🎤","❓"] },
            { nl: "Niemand heeft op de tafel gestaan.", en: "Nobody stood on the table.", tags: ["niemand"], visuals: ["🧍","🪵"] }
          ],
          natural: [
            { nl: "Hanu heeft het langst op één been gestaan, dus hij wint de wedstrijd.", en: "Hanu stood on one leg the longest, so he wins the contest.", tags: ["dus","comparative"], visuals: ["👦","🦩","⏰","🏆"] },
            { nl: "Strea heeft dichter bij het podium gestaan, maar ze heeft toch niets gezien.", en: "Strea stood closer to the stage, but she still saw nothing.", tags: ["maar","comparative","niets"], visuals: ["👧","🧍","🎤","🙈"] }
          ]
        }
      },
      perfect: {
        office: {
          simple: [
            { nl: "Ik heb een uur naast hem gestaan.", en: "I stood next to him for an hour.", tags: ["hem"], visuals: ["👨","⏰","🧍","👨"] },
            { nl: "Heeft iemand hier al lang gestaan?", en: "Has anyone been standing here long?", tags: ["iemand"], visuals: ["🙋","🧍","⏰","❓"] }
          ],
          natural: [
            { nl: "Wij hebben langer in de file gestaan dan ooit, omdat er wegenwerken waren.", en: "We were stuck in traffic longer than ever, because there were roadworks.", tags: ["omdat","comparative"], visuals: ["👥","🚗","⏰","🚧"] },
            { nl: "Lotte heeft vooraan gestaan bij de demo, maar Lars stond nog dichter bij het scherm.", en: "Lotte stood at the front for the demo, but Lars stood even closer to the screen.", tags: ["maar","comparative"], visuals: ["👩","🧍","💻","👨","🖥️"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik heb in de rij naast haar gestaan.", en: "I stood in line next to her.", tags: ["haar"], visuals: ["👦","🧍","👧"] },
            { nl: "Heeft iemand op mijn zandkasteel gestaan?", en: "Has someone stood on my sandcastle?", tags: ["iemand"], visuals: ["🙋","🏰","🏖️","❓"] }
          ],
          natural: [
            { nl: "Krish heeft langer op zijn handen gestaan dan Hanu, dus hij krijgt een medaille.", en: "Krish stood on his hands longer than Hanu, so he gets a medal.", tags: ["dus","comparative"], visuals: ["👦","🤸","⏰","👦","🏅"] },
            { nl: "Wij hebben buiten gestaan, hoewel het de koudste dag van de week was.", en: "We stood outside, although it was the coldest day of the week.", tags: ["hoewel","comparative"], visuals: ["👥","🧍","🥶","📅"] }
          ]
        }
      },
      pluperfect: {
        office: {
          simple: [
            { nl: "Ik had al een uur naast hem gestaan.", en: "I had already stood next to him for an hour.", tags: ["hem"], visuals: ["👨","⏰","🧍","👨"] },
            { nl: "Niemand had ooit op dat podium gestaan.", en: "Nobody had ever stood on that stage.", tags: ["niemand"], visuals: ["🎤","🆕"] }
          ],
          natural: [
            { nl: "Thomas had langer in de rij gestaan dan gepland, dus hij miste de start.", en: "Thomas had stood in line longer than planned, so he missed the start.", tags: ["dus","comparative"], visuals: ["👨","🧍","⏰","🏁"] },
            { nl: "Lotte had dichter bij de deur gestaan, omdat ze vroeger weg moest.", en: "Lotte had stood closer to the door, because she had to leave earlier.", tags: ["omdat","comparative"], visuals: ["👩","🧍","🚪","⏰"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Strea had op het podium naast hem gestaan.", en: "Strea had stood next to him on the stage.", tags: ["hem"], visuals: ["👧","🎤","👦"] },
            { nl: "Niemand had ooit op dat dak gestaan.", en: "Nobody had ever stood on that roof.", tags: ["niemand"], visuals: ["🏠","⬆️"] }
          ],
          natural: [
            { nl: "Hanu had langer in de regen gestaan dan Krish, maar hij was niet ziek.", en: "Hanu had stood in the rain longer than Krish, but he wasn't ill.", tags: ["maar","comparative"], visuals: ["👦","🌧️","⏰","👦","💪"] },
            { nl: "Krish had het dichtst bij de clown gestaan, want hij wilde een ballon.", en: "Krish had stood closest to the clown, because he wanted a balloon.", tags: ["want","comparative"], visuals: ["👦","🧍","🤡","🎈"] }
          ]
        }
      },
      future: {
        office: {
          simple: [
            { nl: "Ik zal op de foto naast haar staan.", en: "I will stand next to her in the photo.", tags: ["haar"], visuals: ["👨","📸","🧍","👩"] },
            { nl: "Zal iemand vandaag aan de balie staan?", en: "Will anyone stand at the front desk today?", tags: ["iemand"], visuals: ["🙋","🛎️","❓"] }
          ],
          natural: [
            { nl: "Wij zullen langer in de file staan, want de ring rond Antwerpen is dicht.", en: "We will be stuck in traffic longer, because the ring road around Antwerp is closed.", tags: ["want","comparative"], visuals: ["👥","🚗","⏰","🏙️","⛔"] },
            { nl: "Lars zal vooraan staan bij de demo, omdat hij het meest weet over de app.", en: "Lars will stand at the front for the demo, because he knows the most about the app.", tags: ["omdat","comparative"], visuals: ["👨","🧍","💻","📱"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zal op de foto naast hem staan.", en: "I will stand next to him in the photo.", tags: ["hem"], visuals: ["👧","📸","🧍","👦"] },
            { nl: "Zal iemand vooraan in de rij staan?", en: "Will anyone stand at the front of the line?", tags: ["iemand"], visuals: ["🙋","🧍","🥇","❓"] }
          ],
          natural: [
            { nl: "Krish zal vooraan staan, want hij is kleiner dan de andere kinderen.", en: "Krish will stand at the front, because he is smaller than the other children.", tags: ["want","comparative"], visuals: ["👦","🧍","🥇","👥"] },
            { nl: "Wij zullen langer in de rij staan, omdat de kermis drukker is dan vorig jaar.", en: "We will stand in line longer, because the fair is busier than last year.", tags: ["omdat","comparative"], visuals: ["👥","🧍","⏰","🎡"] }
          ]
        }
      },
      conditional: {
        office: {
          simple: [
            { nl: "Ik zou liever naast hem staan.", en: "I would rather stand next to him.", tags: ["hem"], visuals: ["👨","🧍","👨"] },
            { nl: "Zou iemand een uur in de rij willen staan?", en: "Would anyone want to stand in a queue for an hour?", tags: ["iemand"], visuals: ["🙋","🧍","⏰","❓"] }
          ],
          natural: [
            { nl: "Ik zou vaker aan mijn sta-bureau staan, maar mijn benen worden snel moe.", en: "I would stand at my standing desk more often, but my legs get tired quickly.", tags: ["maar","comparative"], visuals: ["👨","🧍","🖥️","🦵","🥱"] },
            { nl: "Thomas zou dichter bij het scherm staan, omdat de letters kleiner zijn dan normaal.", en: "Thomas would stand closer to the screen, because the letters are smaller than usual.", tags: ["omdat","comparative"], visuals: ["👨","🧍","🖥️","🔤"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zou graag naast haar staan.", en: "I would like to stand next to her.", tags: ["haar"], visuals: ["👦","🧍","👧"] },
            { nl: "Hanu zou nooit op iets wiebeligs staan.", en: "Hanu would never stand on anything wobbly.", tags: ["iets"], visuals: ["👦","🧍","〰️"] }
          ],
          natural: [
            { nl: "Strea zou liever vooraan staan, want daar ziet ze het meest van de show.", en: "Strea would rather stand at the front, because she sees the most of the show there.", tags: ["want","comparative"], visuals: ["👧","🧍","👀","🎪"] },
            { nl: "Krish zou langer op één been staan, maar hij valt altijd sneller om.", en: "Krish would stand on one leg longer, but he always falls over faster.", tags: ["maar","comparative"], visuals: ["👦","🦩","⏰","💥"] }
          ]
        }
      },
      imperative: {
        office: {
          simple: [
            { nl: "Sta even naast hem voor de foto!", en: "Stand next to him for the photo for a moment!", tags: ["hem"], visuals: ["🧍","👨","📸"] },
            { nl: "Sta niet zo dicht bij iemand met griep!", en: "Don't stand so close to someone with the flu!", tags: ["iemand"], visuals: ["🧍","🙋","🤧"] }
          ],
          natural: [
            { nl: "Sta liever wat verder van het scherm, want dan zie je het beter.", en: "Better stand a bit further from the screen, because then you see it better.", tags: ["want","comparative"], visuals: ["🧍","🖥️","👀"] },
            { nl: "Sta vaker recht tijdens het werk, omdat lang zitten slechter is voor je rug.", en: "Stand up more often during work, because sitting long is worse for your back.", tags: ["omdat","comparative"], visuals: ["🧍","💻","🪑","🤕"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Sta stil en wacht op haar!", en: "Stand still and wait for her!", tags: ["haar"], visuals: ["🧍","⏳","👧"] },
            { nl: "Sta niet op iets wiebeligs, Krish!", en: "Don't stand on anything wobbly, Krish!", tags: ["iets"], visuals: ["🧍","〰️","👦"] }
          ],
          natural: [
            { nl: "Sta wat dichter bij elkaar, want zo past iedereen beter op de foto.", en: "Stand a bit closer together, because that way everyone fits better in the photo.", tags: ["want","comparative","iedereen"], visuals: ["🧍","👥","📸"] },
            { nl: "Sta achteraan in de rij, omdat jij groter bent dan de anderen.", en: "Stand at the back of the line, because you are taller than the others.", tags: ["omdat","comparative"], visuals: ["🧍","🔚","📏","👥"] }
          ]
        }
      },
      passive_pres: { office: { simple: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }], natural: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }] }, kids: { simple: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }], natural: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }] } },
      passive_past: { office: { simple: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }], natural: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }] }, kids: { simple: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }], natural: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }] } }
    }
  },

  // ─── liggen ───
  {
    cat: "Position & Staying", en: "to lie (be lying)", nl: "liggen", emoji: "🛌",
    ik: "lig", jij: "ligt", hij: "ligt", pastIk: "lag", pastRest: "lagen",
    participle: "gelegen", aux: "hebben", pp: "—", pp2: "—",
    sentences: {
      infinitive: {
        office: {
          simple: [
            { nl: "Wij liggen op het strand naast haar.", en: "We are lying on the beach next to her.", tags: ["haar"], visuals: ["👥","🏖️","👩"] },
            { nl: "De sleutels moeten ergens bij hem liggen.", en: "The keys must be lying somewhere at his place.", tags: ["ergens","hem"], visuals: ["🔑","❓","👨"] }
          ],
          natural: [
            { nl: "Wij liggen liever in de zon dan binnen, want het kantoor is te koud.", en: "We'd rather lie in the sun than be inside, because the office is too cold.", tags: ["want","comparative"], visuals: ["👥","☀️","🏢","🥶"] },
            { nl: "Zij liggen langer in bed dan Lars, omdat ze vandaag niet werken.", en: "They lie in bed longer than Lars, because they aren't working today.", tags: ["omdat","comparative"], visuals: ["👥","🛌","⏰","👨"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij liggen in het gras naast hem.", en: "We are lying in the grass next to him.", tags: ["hem"], visuals: ["👥","🌱","👦"] },
            { nl: "De poes wil bij iemand op schoot liggen.", en: "The cat wants to lie on someone's lap.", tags: ["iemand"], visuals: ["🐈","🙋","🛋️"] }
          ],
          natural: [
            { nl: "Wij liggen in de tent, want het is daar warmer dan buiten.", en: "We are lying in the tent, because it is warmer there than outside.", tags: ["want","comparative"], visuals: ["👥","⛺","🔥","🥶"] },
            { nl: "Zij liggen langer in het zwembad dan Hanu, maar hij zwemt wel sneller.", en: "They lie in the pool longer than Hanu, but he does swim faster.", tags: ["maar","comparative"], visuals: ["👥","🏊","⏰","👦","⚡"] }
          ]
        }
      },
      ik_pres: {
        office: {
          simple: [
            { nl: "Ik lig ziek in bed, bel haar even.", en: "I'm ill in bed, give her a quick call.", tags: ["haar"], visuals: ["👨","🤒","🛌","📞","👩"] },
            { nl: "Ik lig op de bank en doe niets.", en: "I am lying on the sofa doing nothing.", tags: ["niets"], visuals: ["👨","🛋️","😌"] }
          ],
          natural: [
            { nl: "Ik lig vandaag langer in bed dan normaal, want ik heb een vrije dag.", en: "I am lying in bed longer than usual today, because I have a day off.", tags: ["want","comparative"], visuals: ["👨","🛌","⏰","🏖️"] },
            { nl: "Ik lig liever op de bank dan in bed, omdat het daar gezelliger is.", en: "I'd rather lie on the sofa than in bed, because it is cosier there.", tags: ["omdat","comparative"], visuals: ["👨","🛋️","🛏️","😊"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik lig in het gras naast haar.", en: "I am lying in the grass next to her.", tags: ["haar"], visuals: ["👦","🌱","👧"] },
            { nl: "Ik lig in bed en hoor iets.", en: "I am lying in bed and I hear something.", tags: ["iets"], visuals: ["👧","🛌","👂"] }
          ],
          natural: [
            { nl: "Ik lig dichter bij het raam dan Strea, dus ik zie de sterren beter.", en: "I lie closer to the window than Strea, so I see the stars better.", tags: ["dus","comparative"], visuals: ["👦","🛌","🪟","👧","⭐"] },
            { nl: "Ik lig het liefst in de hangmat, want die is zachter dan het gras.", en: "I like lying in the hammock best, because it is softer than the grass.", tags: ["want","comparative"], visuals: ["👧","🌴","☁️","🌱"] }
          ]
        }
      },
      jij_pres: {
        office: {
          simple: [
            { nl: "Lig jij op het strand naast hem?", en: "Are you lying on the beach next to him?", tags: ["hem"], visuals: ["👤","🏖️","👨","❓"] },
            { nl: "Jij ligt in bed en doet niets.", en: "You are lying in bed doing nothing.", tags: ["niets"], visuals: ["👤","🛌","😌"] }
          ],
          natural: [
            { nl: "Lig jij al langer ziek dan Thomas, want je bent al een week thuis?", en: "Have you been ill longer than Thomas, because you've been home for a week already?", tags: ["want","comparative"], visuals: ["👤","🤒","👨","🏠","❓"] },
            { nl: "Jij ligt vroeger in bed dan wij, omdat jij morgen de vroegste trein neemt.", en: "You are in bed earlier than us, because tomorrow you take the earliest train.", tags: ["omdat","comparative"], visuals: ["👤","🛌","👥","🚆"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Lig jij in de tent naast haar?", en: "Are you lying in the tent next to her?", tags: ["haar"], visuals: ["👤","⛺","👧","❓"] },
            { nl: "Jij ligt in het gras en zegt niets.", en: "You lie in the grass and say nothing.", tags: ["niets"], visuals: ["👤","🌱","🤐"] }
          ],
          natural: [
            { nl: "Jij ligt dichter bij de deur dan ik, dus jij hoort mama het eerst.", en: "You lie closer to the door than me, so you hear mum first.", tags: ["dus","comparative"], visuals: ["👤","🛌","🚪","👩"] },
            { nl: "Lig jij het liefst in de hangmat, want die is zachter dan je bed?", en: "Do you like lying in the hammock best, because it is softer than your bed?", tags: ["want","comparative"], visuals: ["👤","🌴","☁️","🛏️","❓"] }
          ]
        }
      },
      hij_pres: {
        office: {
          simple: [
            { nl: "Lars ligt op het strand naast haar.", en: "Lars is lying on the beach next to her.", tags: ["haar"], visuals: ["👨","🏖️","👩"] },
            { nl: "Het rapport ligt bij iemand op het bureau.", en: "The report is lying on someone's desk.", tags: ["iemand"], visuals: ["📄","🙋","🖥️"] }
          ],
          natural: [
            { nl: "Thomas ligt ziek in bed, dus Lotte geeft zijn presentatie, hoewel ze minder voorbereid is.", en: "Thomas is ill in bed, so Lotte gives his presentation, although she is less prepared.", tags: ["dus","hoewel","comparative"], visuals: ["👨","🤒","👩","📊"] },
            { nl: "Ons kantoor ligt dichter bij het station dan vroeger, want we zijn verhuisd.", en: "Our office is closer to the station than before, because we have moved.", tags: ["want","comparative"], visuals: ["🏢","🚉","📦"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Hanu ligt in de hangmat naast hem.", en: "Hanu is lying in the hammock next to him.", tags: ["hem"], visuals: ["👦","🌴","👦"] },
            { nl: "Strea ligt in bed en leest iets.", en: "Strea is lying in bed reading something.", tags: ["iets"], visuals: ["👧","🛌","📖"] }
          ],
          natural: [
            { nl: "De poes ligt het liefst bij Krish, want hij aait haar het zachtst.", en: "The cat likes lying with Krish best, because he strokes her the most gently.", tags: ["want","comparative","haar"], visuals: ["🐈","👦","🤚","❤️"] },
            { nl: "Hanu ligt langer in bed dan Strea, omdat hij gisteren laat sliep.", en: "Hanu lies in bed longer than Strea, because he went to sleep late yesterday.", tags: ["omdat","comparative"], visuals: ["👦","🛌","⏰","👧","🌙"] }
          ]
        }
      },
      ik_past: {
        office: {
          simple: [
            { nl: "Ik lag gisteren op het strand met haar.", en: "Yesterday I lay on the beach with her.", tags: ["haar"], visuals: ["👨","🏖️","👩"] },
            { nl: "Ik lag ziek in bed en deed niets.", en: "I lay ill in bed and did nothing.", tags: ["niets"], visuals: ["👨","🤒","🛌"] }
          ],
          natural: [
            { nl: "Ik lag vorige week langer ziek dan verwacht, dus ik miste de deadline.", en: "Last week I was ill longer than expected, so I missed the deadline.", tags: ["dus","comparative"], visuals: ["👨","🤒","⏰","📅"] },
            { nl: "Ik lag in het hotel in een groter bed, maar ik sliep toch slecht.", en: "In the hotel I lay in a bigger bed, but I still slept badly.", tags: ["maar","comparative"], visuals: ["👨","🏨","🛏️","😫"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik lag in het gras naast hem.", en: "I lay in the grass next to him.", tags: ["hem"], visuals: ["👧","🌱","👦"] },
            { nl: "Ik lag in bed en hoorde iets.", en: "I lay in bed and heard something.", tags: ["iets"], visuals: ["👦","🛌","👂"] }
          ],
          natural: [
            { nl: "Ik lag dichter bij het kampvuur dan Krish, want ik had het het koudst.", en: "I lay closer to the campfire than Krish, because I was the coldest.", tags: ["want","comparative"], visuals: ["👧","🔥","👦","🥶"] },
            { nl: "Ik lag langer in het zwembad dan Hanu, omdat het water warmer was dan gisteren.", en: "I lay in the pool longer than Hanu, because the water was warmer than yesterday.", tags: ["omdat","comparative"], visuals: ["👦","🏊","⏰","👦","🌡️"] }
          ]
        }
      },
      rest_past: {
        office: {
          simple: [
            { nl: "Wij lagen op het strand naast hem.", en: "We lay on the beach next to him.", tags: ["hem"], visuals: ["👥","🏖️","👨"] },
            { nl: "De papieren lagen bij iemand anders op tafel.", en: "The papers were lying on someone else's table.", tags: ["iemand"], visuals: ["📄","🙋","🪵"] }
          ],
          natural: [
            { nl: "Wij lagen in Oostende langer op het strand dan gepland, want het was zonniger.", en: "In Ostend we lay on the beach longer than planned, because it was sunnier.", tags: ["want","comparative"], visuals: ["👥","🏖️","⏰","☀️"] },
            { nl: "De laptops lagen in de kast, omdat het veiliger was dan op de bureaus.", en: "The laptops were in the cupboard, because it was safer than on the desks.", tags: ["omdat","comparative"], visuals: ["💻","🗄️","🔒","🖥️"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij lagen in de tent naast haar.", en: "We lay in the tent next to her.", tags: ["haar"], visuals: ["👥","⛺","👧"] },
            { nl: "Jullie lagen in het gras en zeiden niets.", en: "You all lay in the grass and said nothing.", tags: ["niets"], visuals: ["👥","🌱","🤐"] }
          ],
          natural: [
            { nl: "Krish en Strea lagen langer in bed dan Hanu, dus hij at alle pannenkoeken.", en: "Krish and Strea lay in bed longer than Hanu, so he ate all the pancakes.", tags: ["dus","comparative"], visuals: ["👦","👧","🛌","👦","🥞"] },
            { nl: "Wij lagen buiten naar de sterren te kijken, hoewel het kouder was dan gisteren.", en: "We lay outside looking at the stars, although it was colder than yesterday.", tags: ["hoewel","comparative"], visuals: ["👥","🌙","⭐","🥶"] }
          ]
        }
      },
      participle: {
        office: {
          simple: [
            { nl: "Heeft iemand op de bank in de lounge gelegen?", en: "Has someone been lying on the sofa in the lounge?", tags: ["iemand"], visuals: ["🙋","🛋️","❓"] },
            { nl: "Mijn sleutels hebben de hele dag bij hem gelegen.", en: "My keys were at his place all day.", tags: ["hem"], visuals: ["🔑","📅","👨"] }
          ],
          natural: [
            { nl: "Thomas heeft langer ziek gelegen dan Lars, want hij had een zware griep.", en: "Thomas was ill in bed longer than Lars, because he had a bad flu.", tags: ["want","comparative"], visuals: ["👨","🤒","⏰","👨"] },
            { nl: "Het rapport heeft een week op mijn bureau gelegen, omdat ik drukker was dan ooit.", en: "The report lay on my desk for a week, because I was busier than ever.", tags: ["omdat","comparative"], visuals: ["📄","🖥️","📅","😰"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Heb jij al in de hangmat naast haar gelegen?", en: "Have you lain in the hammock next to her yet?", tags: ["haar"], visuals: ["👤","🌴","👧","❓"] },
            { nl: "Niemand heeft in mijn bed gelegen.", en: "Nobody has lain in my bed.", tags: ["niemand"], visuals: ["🛏️","🐻"] }
          ],
          natural: [
            { nl: "Hanu heeft het langst in de zon gelegen, dus hij is nu het bruinst.", en: "Hanu lay in the sun the longest, so now he is the most tanned.", tags: ["dus","comparative"], visuals: ["👦","☀️","⏰","🟤"] },
            { nl: "Strea heeft dichter bij het vuur gelegen, maar ze had het toch koud.", en: "Strea lay closer to the fire, but she was still cold.", tags: ["maar","comparative"], visuals: ["👧","🔥","🥶"] }
          ]
        }
      },
      perfect: {
        office: {
          simple: [
            { nl: "Ik heb op het strand naast haar gelegen.", en: "I lay on the beach next to her.", tags: ["haar"], visuals: ["👨","🏖️","👩"] },
            { nl: "Heeft iemand op mijn handdoek gelegen?", en: "Has someone been lying on my towel?", tags: ["iemand"], visuals: ["🙋","🏖️","❓"] }
          ],
          natural: [
            { nl: "Lars heeft deze week langer ziek gelegen dan ooit, omdat hij longontsteking had.", en: "Lars was ill in bed longer than ever this week, because he had pneumonia.", tags: ["omdat","comparative"], visuals: ["👨","🤒","⏰","🫁"] },
            { nl: "Wij hebben op het strand in Knokke gelegen, maar het was winderiger dan verwacht.", en: "We lay on the beach in Knokke, but it was windier than expected.", tags: ["maar","comparative"], visuals: ["👥","🏖️","💨"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik heb in de tent naast hem gelegen.", en: "I lay in the tent next to him.", tags: ["hem"], visuals: ["👧","⛺","👦"] },
            { nl: "Heeft iemand in mijn hangmat gelegen?", en: "Has someone been lying in my hammock?", tags: ["iemand"], visuals: ["🙋","🌴","❓"] }
          ],
          natural: [
            { nl: "Krish heeft langer in bed gelegen dan Strea, want hij was nog moe.", en: "Krish lay in bed longer than Strea, because he was still tired.", tags: ["want","comparative"], visuals: ["👦","🛌","⏰","👧","🥱"] },
            { nl: "Wij hebben in het gras gelegen, hoewel het natter was dan we dachten.", en: "We lay in the grass, although it was wetter than we thought.", tags: ["hoewel","comparative"], visuals: ["👥","🌱","💧"] }
          ]
        }
      },
      pluperfect: {
        office: {
          simple: [
            { nl: "Het pakje had al dagen bij haar gelegen.", en: "The parcel had already been at her place for days.", tags: ["haar"], visuals: ["📦","📅","👩"] },
            { nl: "Niemand had ooit op die nieuwe bank gelegen.", en: "Nobody had ever lain on that new sofa.", tags: ["niemand"], visuals: ["🛋️","🆕"] }
          ],
          natural: [
            { nl: "Thomas had langer ziek gelegen dan gedacht, dus hij had veel mails gemist.", en: "Thomas had been ill longer than expected, so he had missed many emails.", tags: ["dus","comparative"], visuals: ["👨","🤒","⏰","📧"] },
            { nl: "Het contract had op het bureau van Lotte gelegen, omdat zij later tekende dan Lars.", en: "The contract had lain on Lotte's desk, because she signed later than Lars.", tags: ["omdat","comparative"], visuals: ["📄","🖥️","👩","✍️","👨"] }
          ]
        },
        kids: {
          simple: [
            { nl: "De bal had de hele nacht bij hem gelegen.", en: "The ball had been at his place all night.", tags: ["hem"], visuals: ["⚽","🌙","👦"] },
            { nl: "Niemand had nog in de nieuwe tent gelegen.", en: "Nobody had lain in the new tent yet.", tags: ["niemand"], visuals: ["⛺","🆕"] }
          ],
          natural: [
            { nl: "Hanu had langer in de zon gelegen dan Krish, maar hij was niet verbrand.", en: "Hanu had lain in the sun longer than Krish, but he wasn't sunburnt.", tags: ["maar","comparative"], visuals: ["👦","☀️","⏰","👦"] },
            { nl: "Strea had het dichtst bij het vuur gelegen, want zij had het het koudst.", en: "Strea had lain closest to the fire, because she was the coldest.", tags: ["want","comparative"], visuals: ["👧","🔥","🥶"] }
          ]
        }
      },
      future: {
        office: {
          simple: [
            { nl: "Ik zal morgen op het strand naast hem liggen.", en: "Tomorrow I will lie on the beach next to him.", tags: ["hem"], visuals: ["👨","🏖️","👨"] },
            { nl: "Zal iemand vannacht in de logeerkamer liggen?", en: "Will anyone sleep in the guest room tonight?", tags: ["iemand"], visuals: ["🙋","🌙","🛏️","❓"] }
          ],
          natural: [
            { nl: "Thomas zal langer ziek liggen dan gepland, dus Lars neemt zijn klanten over.", en: "Thomas will be ill longer than planned, so Lars is taking over his clients.", tags: ["dus","comparative"], visuals: ["👨","🤒","⏰","👨","🤝"] },
            { nl: "Ons nieuwe kantoor zal dichter bij het station liggen, want we verhuizen naar Gent-Sint-Pieters.", en: "Our new office will be closer to the station, because we are moving to Gent-Sint-Pieters.", tags: ["want","comparative"], visuals: ["🏢","🆕","🚉","📦"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zal in de tent naast haar liggen.", en: "I will lie in the tent next to her.", tags: ["haar"], visuals: ["👦","⛺","👧"] },
            { nl: "Zal iemand in de hangmat liggen?", en: "Will anyone lie in the hammock?", tags: ["iemand"], visuals: ["🙋","🌴","❓"] }
          ],
          natural: [
            { nl: "Krish zal in de hangmat liggen, omdat die zachter is dan het gras.", en: "Krish will lie in the hammock, because it is softer than the grass.", tags: ["omdat","comparative"], visuals: ["👦","🌴","☁️","🌱"] },
            { nl: "Wij zullen langer in het zwembad liggen, want morgen wordt het nog warmer.", en: "We will lie in the pool longer, because tomorrow it will be even warmer.", tags: ["want","comparative"], visuals: ["👥","🏊","⏰","☀️"] }
          ]
        }
      },
      conditional: {
        office: {
          simple: [
            { nl: "Ik zou graag naast haar op het strand liggen.", en: "I would like to lie on the beach next to her.", tags: ["haar"], visuals: ["👨","👩","🏖️"] },
            { nl: "Zou iemand liever in de schaduw liggen?", en: "Would anyone rather lie in the shade?", tags: ["iemand"], visuals: ["🙋","⛱️","❓"] }
          ],
          natural: [
            { nl: "Ik zou langer in bed liggen, maar mijn eerste meeting is om acht uur.", en: "I would lie in bed longer, but my first meeting is at eight.", tags: ["maar","comparative"], visuals: ["👨","🛌","⏰","📅","🕗"] },
            { nl: "Lotte zou liever op het strand liggen, omdat het daar rustiger is dan op kantoor.", en: "Lotte would rather lie on the beach, because it is quieter there than at the office.", tags: ["omdat","comparative"], visuals: ["👩","🏖️","😌","🏢"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zou graag naast hem in de tent liggen.", en: "I would like to lie in the tent next to him.", tags: ["hem"], visuals: ["👧","👦","⛺"] },
            { nl: "Hanu zou nooit stil liggen zonder iets te zeggen.", en: "Hanu would never lie still without saying something.", tags: ["iets"], visuals: ["👦","🛌","💬"] }
          ],
          natural: [
            { nl: "Strea zou liever in de hangmat liggen, want die is zachter dan haar bed.", en: "Strea would rather lie in the hammock, because it is softer than her bed.", tags: ["want","comparative"], visuals: ["👧","🌴","☁️","🛏️"] },
            { nl: "Krish zou langer in de zon liggen, maar mama vindt het te warm.", en: "Krish would lie in the sun longer, but mum thinks it is too hot.", tags: ["maar","comparative"], visuals: ["👦","☀️","⏰","👩","🥵"] }
          ]
        }
      },
      imperative: {
        office: {
          simple: [
            { nl: "Lig even rustig en bel me later!", en: "Lie down quietly for a while and call me later!", tags: ["me"], visuals: ["🛌","😌","📞"] },
            { nl: "Lig niet de hele dag zonder iets te drinken!", en: "Don't lie there all day without drinking something!", tags: ["iets"], visuals: ["🛌","📅","🥤"] }
          ],
          natural: [
            { nl: "Lig vandaag wat langer in bed, want je ziet er zieker uit dan gisteren.", en: "Lie in bed a bit longer today, because you look iller than yesterday.", tags: ["want","comparative"], visuals: ["🛌","⏰","🤒"] },
            { nl: "Lig liever wat hoger met dat kussen, omdat je dan beter ademt.", en: "Better lie a bit higher with that pillow, because then you breathe better.", tags: ["omdat","comparative"], visuals: ["🛌","⬆️","🫁"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Lig stil en luister naar hem!", en: "Lie still and listen to him!", tags: ["hem"], visuals: ["🛌","🤫","👂","👦"] },
            { nl: "Lig niet op iets nats, Strea!", en: "Don't lie on anything wet, Strea!", tags: ["iets"], visuals: ["🛌","💧","👧"] }
          ],
          natural: [
            { nl: "Lig wat dichter bij het vuur, want het wordt kouder vannacht.", en: "Lie a bit closer to the fire, because it is getting colder tonight.", tags: ["want","comparative"], visuals: ["🛌","🔥","🌙","🥶"] },
            { nl: "Lig nu stil, Hanu, omdat je broertje veel lichter slaapt dan jij.", en: "Lie still now, Hanu, because your little brother sleeps much more lightly than you.", tags: ["omdat","comparative"], visuals: ["🤫","👦","👶","😴"] }
          ]
        }
      },
      passive_pres: { office: { simple: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }], natural: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }] }, kids: { simple: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }], natural: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }] } },
      passive_past: { office: { simple: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }], natural: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }] }, kids: { simple: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }], natural: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }] } }
    }
  }
]);

// ─── Batch 5: blijven, wachten ───
window.NEW_VERBS = (window.NEW_VERBS || []).concat([
  // ─── blijven ───
  {
    cat: "Position & Staying", en: "to stay / remain", nl: "blijven", emoji: "⚓",
    ik: "blijf", jij: "blijft", hij: "blijft", pastIk: "bleef", pastRest: "bleven",
    participle: "gebleven", aux: "zijn", pp: "—", pp2: "—",
    sentences: {
      infinitive: {
        office: {
          simple: [
            { nl: "Wij blijven vandaag bij hem in Antwerpen.", en: "We are staying with him in Antwerp today.", tags: ["hem"], visuals: ["👥","⚓","👨","🏙️"] },
            { nl: "Lotte wil niet zonder iemand op kantoor blijven.", en: "Lotte doesn't want to stay at the office without anyone.", tags: ["iemand"], visuals: ["👩","🏢","🙋"] }
          ],
          natural: [
            { nl: "Wij blijven vandaag langer op kantoor, omdat de release om acht uur is.", en: "We are staying at the office longer today, because the release is at eight.", tags: ["omdat","comparative"], visuals: ["👥","🏢","⏰","🚀","🕗"] },
            { nl: "Zij blijven liever thuis dan naar Brussel te gaan, want de treinen staken.", en: "They'd rather stay home than go to Brussels, because the trains are on strike.", tags: ["want","comparative"], visuals: ["👥","🏠","🏙️","🚆","✊"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij blijven vannacht bij haar slapen.", en: "We are staying over at her place tonight.", tags: ["haar"], visuals: ["👥","🌙","👧","😴"] },
            { nl: "Krish wil bij iemand van de klas blijven.", en: "Krish wants to stay with someone from the class.", tags: ["iemand"], visuals: ["👦","⚓","🙋","🏫"] }
          ],
          natural: [
            { nl: "Wij blijven langer in de speeltuin, want het is warmer dan gisteren.", en: "We are staying in the playground longer, because it is warmer than yesterday.", tags: ["want","comparative"], visuals: ["👥","🛝","⏰","☀️"] },
            { nl: "Zij blijven liever binnen, omdat de regen harder valt dan vanmorgen.", en: "They'd rather stay inside, because the rain is falling harder than this morning.", tags: ["omdat","comparative"], visuals: ["👥","🏠","🌧️"] }
          ]
        }
      },
      ik_pres: {
        office: {
          simple: [
            { nl: "Ik blijf vanavond bij haar in Gent.", en: "I am staying with her in Ghent tonight.", tags: ["haar"], visuals: ["👨","🌙","👩","🏙️"] },
            { nl: "Ik blijf op kantoor tot iemand de sleutel brengt.", en: "I am staying at the office until someone brings the key.", tags: ["iemand"], visuals: ["👨","🏢","🙋","🔑"] }
          ],
          natural: [
            { nl: "Ik blijf vandaag langer dan Lotte, omdat ik de bug nog moet oplossen.", en: "I am staying longer than Lotte today, because I still have to fix the bug.", tags: ["omdat","comparative"], visuals: ["👨","⏰","👩","🐛"] },
            { nl: "Ik blijf liever in Gent wonen, want Antwerpen is drukker dan ik dacht.", en: "I'd rather keep living in Ghent, because Antwerp is busier than I thought.", tags: ["want","comparative"], visuals: ["👨","🏠","🏙️","🚦"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik blijf vannacht bij hem logeren.", en: "I am staying over at his place tonight.", tags: ["hem"], visuals: ["👧","🌙","👦","🛏️"] },
            { nl: "Ik blijf hier en ik zeg niets.", en: "I am staying here and I'm saying nothing.", tags: ["niets"], visuals: ["👦","⚓","🤐"] }
          ],
          natural: [
            { nl: "Ik blijf langer buiten dan Strea, maar ik moet om zes uur binnen zijn.", en: "I stay outside longer than Strea, but I have to be inside at six.", tags: ["maar","comparative"], visuals: ["👦","🌳","⏰","👧","🕕"] },
            { nl: "Ik blijf het liefst bij oma, omdat zij de leukste verhalen vertelt.", en: "I like staying with grandma best, because she tells the best stories.", tags: ["omdat","comparative"], visuals: ["👧","👵","📖","😊"] }
          ]
        }
      },
      jij_pres: {
        office: {
          simple: [
            { nl: "Blijf jij vanavond bij hem eten?", en: "Are you staying at his place for dinner tonight?", tags: ["hem"], visuals: ["👤","🌙","👨","🍽️","❓"] },
            { nl: "Jij blijft altijd tot iemand je komt halen.", en: "You always stay until someone comes to pick you up.", tags: ["iemand"], visuals: ["👤","⏳","🙋","🚗"] }
          ],
          natural: [
            { nl: "Blijf jij langer dan Thomas, want hij moet zijn dochter ophalen?", en: "Are you staying longer than Thomas, because he has to pick up his daughter?", tags: ["want","comparative"], visuals: ["👤","⏰","👨","👧","❓"] },
            { nl: "Jij blijft rustiger dan wij, hoewel de klant steeds bozer wordt.", en: "You stay calmer than us, although the client is getting angrier and angrier.", tags: ["hoewel","comparative"], visuals: ["👤","😌","👥","😠"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Blijf jij vannacht bij haar slapen?", en: "Are you staying over at her place tonight?", tags: ["haar"], visuals: ["👤","🌙","👧","😴","❓"] },
            { nl: "Jij blijft altijd bij iemand in de buurt.", en: "You always stay close to someone.", tags: ["iemand"], visuals: ["👤","⚓","🙋"] }
          ],
          natural: [
            { nl: "Jij blijft langer in het water dan ik, dus jij zwemt beter.", en: "You stay in the water longer than me, so you swim better.", tags: ["dus","comparative"], visuals: ["👤","🏊","⏰","👍"] },
            { nl: "Blijf jij het langst bij de juf, omdat jij haar wil helpen?", en: "Do you stay with the teacher the longest, because you want to help her?", tags: ["omdat","comparative","haar"], visuals: ["👤","👩‍🏫","⏰","🤝","❓"] }
          ]
        }
      },
      hij_pres: {
        office: {
          simple: [
            { nl: "Lars blijft vanavond bij haar in Antwerpen.", en: "Lars is staying with her in Antwerp tonight.", tags: ["haar"], visuals: ["👨","🌙","👩","🏙️"] },
            { nl: "Thomas blijft wachten tot iemand hem belt.", en: "Thomas keeps waiting until someone calls him.", tags: ["iemand","hem"], visuals: ["👨","⏳","🙋","📞"] }
          ],
          natural: [
            { nl: "Lotte blijft kalmer dan iedereen, hoewel de deadline steeds dichterbij komt.", en: "Lotte stays calmer than anyone, although the deadline keeps getting closer.", tags: ["hoewel","comparative"], visuals: ["👩","😌","👥","⏰"] },
            { nl: "Thomas blijft langer op kantoor dan vroeger, want hij wil promotie maken.", en: "Thomas stays at the office longer than before, because he wants to get promoted.", tags: ["want","comparative"], visuals: ["👨","🏢","⏰","📈"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Hanu blijft vandaag bij hem spelen.", en: "Hanu is staying to play at his place today.", tags: ["hem"], visuals: ["👦","⚓","👦","⚽"] },
            { nl: "Strea blijft thuis en mist niets.", en: "Strea stays home and misses nothing.", tags: ["niets"], visuals: ["👧","🏠","👀"] }
          ],
          natural: [
            { nl: "Krish blijft langer in bad dan Hanu, want hij speelt graag met zijn bootje.", en: "Krish stays in the bath longer than Hanu, because he likes playing with his little boat.", tags: ["want","comparative"], visuals: ["👦","🛁","⏰","👦","⛵"] },
            { nl: "Hanu blijft de sterkste van de klas, omdat hij elke dag oefent.", en: "Hanu stays the strongest in the class, because he practises every day.", tags: ["omdat","comparative"], visuals: ["👦","💪","🏫","📅"] }
          ]
        }
      },
      ik_past: {
        office: {
          simple: [
            { nl: "Ik bleef gisteren bij hem tot middernacht.", en: "Yesterday I stayed at his place until midnight.", tags: ["hem"], visuals: ["👨","👨","🕛"] },
            { nl: "Ik bleef thuis en zag niemand.", en: "I stayed home and saw nobody.", tags: ["niemand"], visuals: ["👨","🏠","👀"] }
          ],
          natural: [
            { nl: "Ik bleef gisteren langer op kantoor dan gepland, omdat de server crashte.", en: "I stayed at the office longer than planned yesterday, because the server crashed.", tags: ["omdat","comparative"], visuals: ["👨","🏢","⏰","🖥️","💥"] },
            { nl: "Ik bleef rustiger dan Lars, maar binnenin was ik toch heel zenuwachtig.", en: "I stayed calmer than Lars, but inside I was still very nervous.", tags: ["maar","comparative"], visuals: ["👨","😌","👨","😬"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik bleef de hele dag bij haar.", en: "I stayed with her all day.", tags: ["haar"], visuals: ["👦","📅","👧"] },
            { nl: "Ik bleef binnen en deed niets.", en: "I stayed inside and did nothing.", tags: ["niets"], visuals: ["👧","🏠","😐"] }
          ],
          natural: [
            { nl: "Ik bleef langer op het feest dan Krish, want ik wilde de taart zien.", en: "I stayed at the party longer than Krish, because I wanted to see the cake.", tags: ["want","comparative"], visuals: ["👧","🎉","⏰","👦","🎂"] },
            { nl: "Ik bleef het langst wakker, omdat ik de vuurwerkshow wilde zien.", en: "I stayed awake the longest, because I wanted to see the fireworks show.", tags: ["omdat","comparative"], visuals: ["👦","👀","🌙","🎆"] }
          ]
        }
      },
      rest_past: {
        office: {
          simple: [
            { nl: "Wij bleven na het werk bij haar.", en: "We stayed at her place after work.", tags: ["haar"], visuals: ["👥","🏢","👩"] },
            { nl: "Zij bleven wachten op iemand van de klant.", en: "They kept waiting for someone from the client.", tags: ["iemand"], visuals: ["👥","⏳","🙋","🤝"] }
          ],
          natural: [
            { nl: "Wij bleven langer in Brussel dan gepland, want de klant wilde nog praten.", en: "We stayed in Brussels longer than planned, because the client wanted to keep talking.", tags: ["want","comparative"], visuals: ["👥","🏙️","⏰","🤝","💬"] },
            { nl: "Lars en Thomas bleven kalmer dan Lotte, hoewel zij de meeste ervaring heeft.", en: "Lars and Thomas stayed calmer than Lotte, although she has the most experience.", tags: ["hoewel","comparative"], visuals: ["👨","👨","😌","👩","🎓"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij bleven de hele middag bij hem.", en: "We stayed with him all afternoon.", tags: ["hem"], visuals: ["👥","☀️","👦"] },
            { nl: "Jullie bleven binnen en zagen niemand.", en: "You all stayed inside and saw nobody.", tags: ["niemand"], visuals: ["👥","🏠","👀"] }
          ],
          natural: [
            { nl: "Krish en Strea bleven langer buiten dan Hanu, omdat zij hun jas aanhadden.", en: "Krish and Strea stayed outside longer than Hanu, because they had their coats on.", tags: ["omdat","comparative"], visuals: ["👦","👧","🌳","⏰","🧥"] },
            { nl: "Wij bleven toch droog, hoewel het harder regende dan ooit tevoren.", en: "We still stayed dry, although it rained harder than ever before.", tags: ["hoewel","comparative"], visuals: ["👥","☂️","🌧️"] }
          ]
        }
      },
      participle: {
        office: {
          simple: [
            { nl: "Is iemand na de vergadering gebleven?", en: "Did anyone stay after the meeting?", tags: ["iemand"], visuals: ["🙋","📅","⚓","❓"] },
            { nl: "Lotte is de hele avond bij hem gebleven.", en: "Lotte stayed with him all evening.", tags: ["hem"], visuals: ["👩","🌙","👨"] }
          ],
          natural: [
            { nl: "Thomas is langer gebleven dan Lars, want hij wilde de demo afwerken.", en: "Thomas stayed longer than Lars, because he wanted to finish the demo.", tags: ["want","comparative"], visuals: ["👨","⏰","👨","💻"] },
            { nl: "Wij zijn rustiger gebleven dan verwacht, hoewel de klant heel boos was.", en: "We stayed calmer than expected, although the client was very angry.", tags: ["hoewel","comparative"], visuals: ["👥","😌","🤝","😠"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Is iemand na school op het plein gebleven?", en: "Did anyone stay in the playground after school?", tags: ["iemand"], visuals: ["🙋","🏫","⚓","❓"] },
            { nl: "Hanu is de hele dag bij haar gebleven.", en: "Hanu stayed with her all day.", tags: ["haar"], visuals: ["👦","📅","👧"] }
          ],
          natural: [
            { nl: "Strea is het langst in het water gebleven, want zij zwemt het best.", en: "Strea stayed in the water the longest, because she swims best.", tags: ["want","comparative"], visuals: ["👧","🏊","⏰","🥇"] },
            { nl: "Krish is langer bij oma gebleven, omdat zij pannenkoeken aan het bakken was.", en: "Krish stayed at grandma's longer, because she was making pancakes.", tags: ["omdat","comparative"], visuals: ["👦","👵","⏰","🥞"] }
          ]
        }
      },
      perfect: {
        office: {
          simple: [
            { nl: "Ik ben gisteren bij hem gebleven.", en: "I stayed at his place yesterday.", tags: ["hem"], visuals: ["👨","👨","🏠"] },
            { nl: "Is er nog iemand op kantoor gebleven?", en: "Has anyone stayed at the office?", tags: ["iemand"], visuals: ["🙋","🏢","❓"] }
          ],
          natural: [
            { nl: "Lars is vandaag langer gebleven dan iedereen, omdat de klant uit Japan belde.", en: "Lars stayed longer than everyone today, because the client from Japan called.", tags: ["omdat","comparative"], visuals: ["👨","⏰","👥","🇯🇵","📞"] },
            { nl: "Wij zijn in Gent gebleven, want het hotel was goedkoper dan in Brussel.", en: "We stayed in Ghent, because the hotel was cheaper than in Brussels.", tags: ["want","comparative"], visuals: ["👥","🏙️","🏨","💶"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik ben bij haar gebleven tot mama kwam.", en: "I stayed with her until mum came.", tags: ["haar"], visuals: ["👦","👧","⏳","👩"] },
            { nl: "Is er nog iemand in de klas gebleven?", en: "Has anyone stayed in the classroom?", tags: ["iemand"], visuals: ["🙋","🏫","❓"] }
          ],
          natural: [
            { nl: "Hanu is langer op het feest gebleven dan Krish, maar hij was niet moe.", en: "Hanu stayed at the party longer than Krish, but he wasn't tired.", tags: ["maar","comparative"], visuals: ["👦","🎉","⏰","👦","💪"] },
            { nl: "Wij zijn binnen gebleven, omdat het buiten kouder was dan gisteren.", en: "We stayed inside, because it was colder outside than yesterday.", tags: ["omdat","comparative"], visuals: ["👥","🏠","🥶"] }
          ]
        }
      },
      pluperfect: {
        office: {
          simple: [
            { nl: "Ik was de hele avond bij haar gebleven.", en: "I had stayed with her all evening.", tags: ["haar"], visuals: ["👨","🌙","👩"] },
            { nl: "Niemand was na de training gebleven.", en: "Nobody had stayed after the training.", tags: ["niemand"], visuals: ["🎓","🚪"] }
          ],
          natural: [
            { nl: "Thomas was langer gebleven dan nodig, dus hij miste de laatste trein.", en: "Thomas had stayed longer than necessary, so he missed the last train.", tags: ["dus","comparative"], visuals: ["👨","⏰","🚆","🌙"] },
            { nl: "Lotte was rustiger gebleven dan Lars, omdat zij de klant al langer kende.", en: "Lotte had stayed calmer than Lars, because she had known the client longer.", tags: ["omdat","comparative"], visuals: ["👩","😌","👨","🤝"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Krish was de hele dag bij hem gebleven.", en: "Krish had stayed with him all day.", tags: ["hem"], visuals: ["👦","📅","👦"] },
            { nl: "Niemand was op het schoolplein gebleven.", en: "Nobody had stayed in the playground.", tags: ["niemand"], visuals: ["🏫","🚪"] }
          ],
          natural: [
            { nl: "Strea was langer in de tuin gebleven dan Hanu, want ze zocht vlinders.", en: "Strea had stayed in the garden longer than Hanu, because she was looking for butterflies.", tags: ["want","comparative"], visuals: ["👧","🌷","⏰","👦","🦋"] },
            { nl: "Hanu was het langst wakker gebleven, hoewel hij morgen vroeg op moest.", en: "Hanu had stayed awake the longest, although he had to get up early the next day.", tags: ["hoewel","comparative"], visuals: ["👦","👀","🌙","⏰"] }
          ]
        }
      },
      future: {
        office: {
          simple: [
            { nl: "Ik zal vanavond bij hem blijven.", en: "I will stay with him tonight.", tags: ["hem"], visuals: ["👨","🌙","👨"] },
            { nl: "Zal iemand na de vergadering blijven?", en: "Will anyone stay after the meeting?", tags: ["iemand"], visuals: ["🙋","📅","⚓","❓"] }
          ],
          natural: [
            { nl: "Wij zullen langer in Antwerpen blijven, omdat de klant nog een tweede meeting wil.", en: "We will stay in Antwerp longer, because the client wants a second meeting.", tags: ["omdat","comparative"], visuals: ["👥","🏙️","⏰","🤝","2️⃣"] },
            { nl: "Lotte zal rustiger blijven dan vorige keer, want ze heeft zich goed voorbereid.", en: "Lotte will stay calmer than last time, because she has prepared well.", tags: ["want","comparative"], visuals: ["👩","😌","📋","✅"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zal vannacht bij haar blijven.", en: "I will stay with her tonight.", tags: ["haar"], visuals: ["👦","🌙","👧"] },
            { nl: "Zal iemand bij de hond blijven?", en: "Will anyone stay with the dog?", tags: ["iemand"], visuals: ["🙋","🐕","❓"] }
          ],
          natural: [
            { nl: "Krish zal langer bij oma blijven, want zijn ouders gaan een week weg.", en: "Krish will stay at grandma's longer, because his parents are going away for a week.", tags: ["want","comparative"], visuals: ["👦","👵","⏰","👫","🧳"] },
            { nl: "Wij zullen binnen blijven, omdat de storm erger wordt dan voorspeld.", en: "We will stay inside, because the storm is getting worse than forecast.", tags: ["omdat","comparative"], visuals: ["👥","🏠","🌪️"] }
          ]
        }
      },
      conditional: {
        office: {
          simple: [
            { nl: "Ik zou graag langer bij haar blijven.", en: "I would like to stay with her longer.", tags: ["haar","comparative"], visuals: ["👨","⏰","👩"] },
            { nl: "Zou iemand vanavond op kantoor willen blijven?", en: "Would anyone want to stay at the office tonight?", tags: ["iemand"], visuals: ["🙋","🌙","🏢","❓"] }
          ],
          natural: [
            { nl: "Ik zou langer blijven, maar mijn laatste trein vertrekt om tien uur.", en: "I would stay longer, but my last train leaves at ten.", tags: ["maar","comparative"], visuals: ["👨","⏰","🚆","🕙"] },
            { nl: "Thomas zou liever in Gent blijven, omdat het daar gezelliger is dan in Brussel.", en: "Thomas would rather stay in Ghent, because it is cosier there than in Brussels.", tags: ["omdat","comparative"], visuals: ["👨","🏙️","😊","🏙️"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zou graag bij hem blijven spelen.", en: "I would like to stay and play at his place.", tags: ["hem"], visuals: ["👧","👦","⚽"] },
            { nl: "Hanu zou nooit binnen blijven zonder iets te doen.", en: "Hanu would never stay inside without doing something.", tags: ["iets"], visuals: ["👦","🏠","🌀"] }
          ],
          natural: [
            { nl: "Strea zou langer op het strand blijven, want ze wil het grootste zandkasteel bouwen.", en: "Strea would stay on the beach longer, because she wants to build the biggest sandcastle.", tags: ["want","comparative"], visuals: ["👧","🏖️","⏰","🏰"] },
            { nl: "Krish zou liever bij Hanu blijven, maar mama roept hem naar huis.", en: "Krish would rather stay with Hanu, but mum is calling him home.", tags: ["maar","comparative","hem"], visuals: ["👦","👦","👩","📣","🏠"] }
          ]
        }
      },
      imperative: {
        office: {
          simple: [
            { nl: "Blijf even bij hem tot de dokter komt!", en: "Stay with him until the doctor comes!", tags: ["hem"], visuals: ["⚓","👨","⏳","👩‍⚕️"] },
            { nl: "Blijf niet wachten op iemand die niet antwoordt!", en: "Don't keep waiting for someone who doesn't answer!", tags: ["iemand"], visuals: ["⏳","🙋","📵"] }
          ],
          natural: [
            { nl: "Blijf vandaag langer thuis, want je hoest nog erger dan gisteren.", en: "Stay home longer today, because you're coughing even worse than yesterday.", tags: ["want","comparative"], visuals: ["🏠","⏰","😷"] },
            { nl: "Blijf rustiger dan de klant, omdat boos worden niets oplost.", en: "Stay calmer than the client, because getting angry solves nothing.", tags: ["omdat","comparative","niets"], visuals: ["😌","🤝","😠"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Blijf bij haar, Krish, en help haar!", en: "Stay with her, Krish, and help her!", tags: ["haar"], visuals: ["⚓","👧","👦","🤝"] },
            { nl: "Blijf hier en zeg niets tegen mama!", en: "Stay here and say nothing to mum!", tags: ["niets"], visuals: ["⚓","🤐","👩"] }
          ],
          natural: [
            { nl: "Blijf dichter bij elkaar, want het bos is groter dan je denkt.", en: "Stay closer together, because the woods are bigger than you think.", tags: ["want","comparative"], visuals: ["👥","🌲","🌲","🌲"] },
            { nl: "Blijf nog wat langer, omdat de taart bijna klaar is.", en: "Stay a bit longer, because the cake is almost ready.", tags: ["omdat","comparative"], visuals: ["⏰","🍰","✅"] }
          ]
        }
      },
      passive_pres: { office: { simple: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }], natural: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }] }, kids: { simple: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }], natural: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }] } },
      passive_past: { office: { simple: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }], natural: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }] }, kids: { simple: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }], natural: [{ nl:"—", en:"Not applicable", tags:[], visuals:[] },{ nl:"—", en:"Not applicable", tags:[], visuals:[] }] } }
    }
  },

  // ─── wachten ───
  {
    cat: "Position & Staying", en: "to wait", nl: "wachten", emoji: "⏳",
    ik: "wacht", jij: "wacht", hij: "wacht", pastIk: "wachtte", pastRest: "wachtten",
    participle: "gewacht", aux: "hebben", pp: "wordt gewacht", pp2: "werd gewacht",
    sentences: {
      infinitive: {
        office: {
          simple: [
            { nl: "Wij wachten in de lobby op hem.", en: "We are waiting for him in the lobby.", tags: ["hem"], visuals: ["👥","⏳","🏢","👨"] },
            { nl: "Lotte wil niet op iemand wachten.", en: "Lotte doesn't want to wait for anyone.", tags: ["iemand"], visuals: ["👩","⏳","🙋"] }
          ],
          natural: [
            { nl: "Wij wachten liever hier dan buiten, omdat het in de lobby warmer is.", en: "We'd rather wait here than outside, because it is warmer in the lobby.", tags: ["omdat","comparative"], visuals: ["👥","⏳","🏢","🔥"] },
            { nl: "Zij wachten al langer dan een uur, want de klant zit in de file.", en: "They have been waiting for more than an hour, because the client is stuck in traffic.", tags: ["want","comparative"], visuals: ["👥","⏳","⏰","🤝","🚗"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij wachten aan de schoolpoort op haar.", en: "We are waiting for her at the school gate.", tags: ["haar"], visuals: ["👥","⏳","🚪","👧"] },
            { nl: "Krish wil vandaag op niemand wachten.", en: "Krish doesn't want to wait for anyone today.", tags: ["niemand"], visuals: ["👦","⏳","🏃"] }
          ],
          natural: [
            { nl: "Wij wachten op de bus, maar hij komt later dan gisteren.", en: "We are waiting for the bus, but it is coming later than yesterday.", tags: ["maar","comparative"], visuals: ["👥","⏳","🚌","⏰"] },
            { nl: "Zij wachten geduldiger dan Hanu, want hij wil meteen de cadeautjes openen.", en: "They wait more patiently than Hanu, because he wants to open the presents right away.", tags: ["want","comparative"], visuals: ["👥","😌","👦","🎁"] }
          ]
        }
      },
      ik_pres: {
        office: {
          simple: [
            { nl: "Ik wacht in de kantine op haar.", en: "I am waiting for her in the canteen.", tags: ["haar"], visuals: ["👨","⏳","🍽️","👩"] },
            { nl: "Ik wacht nog op iets van de klant.", en: "I am still waiting for something from the client.", tags: ["iets"], visuals: ["👨","⏳","📩","🤝"] }
          ],
          natural: [
            { nl: "Ik wacht al langer dan tien minuten, maar Thomas is er nog niet.", en: "I have been waiting for more than ten minutes, but Thomas isn't here yet.", tags: ["maar","comparative"], visuals: ["👨","⏳","🔟","👨"] },
            { nl: "Ik wacht liever op de volgende trein, omdat die minder vol is.", en: "I'd rather wait for the next train, because it is less crowded.", tags: ["omdat","comparative"], visuals: ["👨","⏳","🚆","👥"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik wacht bij de poort op hem.", en: "I am waiting for him at the gate.", tags: ["hem"], visuals: ["👧","⏳","🚪","👦"] },
            { nl: "Ik wacht op iets lekkers van oma.", en: "I am waiting for something tasty from grandma.", tags: ["iets"], visuals: ["👦","⏳","🍪","👵"] }
          ],
          natural: [
            { nl: "Ik wacht geduldiger dan Krish, want ik weet dat de taart nog warm is.", en: "I wait more patiently than Krish, because I know the cake is still warm.", tags: ["want","comparative"], visuals: ["👧","😌","👦","🍰","🔥"] },
            { nl: "Ik wacht het liefst bij het raam, omdat ik papa dan het eerst zie.", en: "I like waiting by the window best, because then I see dad first.", tags: ["omdat","comparative"], visuals: ["👦","⏳","🪟","👨"] }
          ]
        }
      },
      jij_pres: {
        office: {
          simple: [
            { nl: "Wacht jij in de lobby op hem?", en: "Are you waiting for him in the lobby?", tags: ["hem"], visuals: ["👤","⏳","🏢","👨","❓"] },
            { nl: "Jij wacht altijd op iemand anders.", en: "You are always waiting for someone else.", tags: ["iemand"], visuals: ["👤","⏳","🙋"] }
          ],
          natural: [
            { nl: "Wacht jij langer dan ik, want jouw trein heeft meer vertraging?", en: "Are you waiting longer than me, because your train is more delayed?", tags: ["want","comparative"], visuals: ["👤","⏳","🚆","⏰","❓"] },
            { nl: "Jij wacht geduldiger dan Lars, hoewel jouw klant later is dan de zijne.", en: "You wait more patiently than Lars, although your client is later than his.", tags: ["hoewel","comparative"], visuals: ["👤","😌","👨","🤝","⏰"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wacht jij bij de poort op haar?", en: "Are you waiting for her at the gate?", tags: ["haar"], visuals: ["👤","⏳","🚪","👧","❓"] },
            { nl: "Jij wacht op niemand, jij rent meteen weg.", en: "You wait for nobody, you run off straight away.", tags: ["niemand"], visuals: ["👤","🏃","💨"] }
          ],
          natural: [
            { nl: "Jij wacht minder lang dan ik, dus jij mag als eerste op de schommel.", en: "You wait less long than me, so you get to go on the swing first.", tags: ["dus","comparative"], visuals: ["👤","⏳","🛝","🥇"] },
            { nl: "Wacht jij het langst op de bus, omdat jij het verst woont?", en: "Do you wait for the bus the longest, because you live the furthest away?", tags: ["omdat","comparative"], visuals: ["👤","⏳","🚌","🏠","❓"] }
          ]
        }
      },
      hij_pres: {
        office: {
          simple: [
            { nl: "Lars wacht aan het station op haar.", en: "Lars is waiting for her at the station.", tags: ["haar"], visuals: ["👨","⏳","🚉","👩"] },
            { nl: "Thomas wacht nog op iets van IT.", en: "Thomas is still waiting for something from IT.", tags: ["iets"], visuals: ["👨","⏳","💻"] }
          ],
          natural: [
            { nl: "Lotte wacht langer op een antwoord dan normaal, omdat de klant op vakantie is.", en: "Lotte is waiting longer than usual for an answer, because the client is on holiday.", tags: ["omdat","comparative"], visuals: ["👩","⏳","📧","🏖️"] },
            { nl: "Thomas wacht het geduldigst van iedereen, maar vandaag duurt het echt te lang.", en: "Thomas waits the most patiently of everyone, but today it really takes too long.", tags: ["maar","comparative"], visuals: ["👨","😌","👥","⏰"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Hanu wacht aan de beek op hem.", en: "Hanu is waiting for him by the stream.", tags: ["hem"], visuals: ["👦","⏳","🏞️","👦"] },
            { nl: "Strea wacht op iemand met een ballon.", en: "Strea is waiting for someone with a balloon.", tags: ["iemand"], visuals: ["👧","⏳","🙋","🎈"] }
          ],
          natural: [
            { nl: "Krish wacht ongeduldiger dan Strea, want hij wil de verrassing nu al zien.", en: "Krish waits more impatiently than Strea, because he wants to see the surprise right now.", tags: ["want","comparative"], visuals: ["👦","😤","👧","🎁"] },
            { nl: "Hanu wacht langer dan gepland, omdat de bus naar het dorp vertraging heeft.", en: "Hanu waits longer than planned, because the bus to the village is delayed.", tags: ["omdat","comparative"], visuals: ["👦","⏳","🚌","🏘️"] }
          ]
        }
      },
      ik_past: {
        office: {
          simple: [
            { nl: "Ik wachtte een uur op hem.", en: "I waited an hour for him.", tags: ["hem"], visuals: ["👨","⏳","⏰","👨"] },
            { nl: "Ik wachtte op iemand die nooit kwam.", en: "I waited for someone who never came.", tags: ["iemand"], visuals: ["👨","⏳","🙋"] }
          ],
          natural: [
            { nl: "Ik wachtte langer op de trein dan gisteren, omdat er een storing was.", en: "I waited longer for the train than yesterday, because there was a breakdown.", tags: ["omdat","comparative"], visuals: ["👨","⏳","🚆","⚠️"] },
            { nl: "Ik wachtte geduldig op Lotte, maar zij kwam later dan afgesproken.", en: "I waited patiently for Lotte, but she came later than agreed.", tags: ["maar","comparative"], visuals: ["👨","⏳","👩","⏰"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik wachtte bij de schommel op haar.", en: "I waited for her by the swing.", tags: ["haar"], visuals: ["👦","⏳","🛝","👧"] },
            { nl: "Ik wachtte de hele dag op iets spannends.", en: "I waited all day for something exciting.", tags: ["iets"], visuals: ["👧","⏳","📅","✨"] }
          ],
          natural: [
            { nl: "Ik wachtte langer dan Hanu, want ik stond achteraan in de rij.", en: "I waited longer than Hanu, because I was standing at the back of the line.", tags: ["want","comparative"], visuals: ["👦","⏳","👦","🧍"] },
            { nl: "Ik wachtte het langst op de Sint, hoewel ik het eerst was opgestaan.", en: "I waited the longest for Saint Nicholas, although I had got up first.", tags: ["hoewel","comparative"], visuals: ["👧","⏳","🎅","⏰"] }
          ]
        }
      },
      rest_past: {
        office: {
          simple: [
            { nl: "Wij wachtten in de lobby op haar.", en: "We waited for her in the lobby.", tags: ["haar"], visuals: ["👥","⏳","🏢","👩"] },
            { nl: "Zij wachtten op iemand van de directie.", en: "They waited for someone from management.", tags: ["iemand"], visuals: ["👥","⏳","🙋","👔"] }
          ],
          natural: [
            { nl: "Wij wachtten langer op de klant dan gepland, dus de lunch werd koud.", en: "We waited longer for the client than planned, so lunch went cold.", tags: ["dus","comparative"], visuals: ["👥","⏳","🤝","🍽️","🥶"] },
            { nl: "Lars en Thomas wachtten geduldiger dan Lotte, omdat zij een andere afspraak had.", en: "Lars and Thomas waited more patiently than Lotte, because she had another appointment.", tags: ["omdat","comparative"], visuals: ["👨","👨","😌","👩","📅"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij wachtten aan de poort op hem.", en: "We waited for him at the gate.", tags: ["hem"], visuals: ["👥","⏳","🚪","👦"] },
            { nl: "Jullie wachtten op niemand en vertrokken.", en: "You all waited for nobody and left.", tags: ["niemand"], visuals: ["👥","🏃","💨"] }
          ],
          natural: [
            { nl: "Krish en Strea wachtten langer dan Hanu, want hij kreeg het eerst een ijsje.", en: "Krish and Strea waited longer than Hanu, because he got an ice cream first.", tags: ["want","comparative"], visuals: ["👦","👧","⏳","👦","🍦"] },
            { nl: "Wij wachtten op de bus, hoewel lopen veel sneller was geweest.", en: "We waited for the bus, although walking would have been much faster.", tags: ["hoewel","comparative"], visuals: ["👥","⏳","🚌","🚶"] }
          ]
        }
      },
      participle: {
        office: {
          simple: [
            { nl: "Heb jij lang op hem gewacht?", en: "Did you wait long for him?", tags: ["hem"], visuals: ["👤","⏳","👨","❓"] },
            { nl: "Niemand heeft op de klant gewacht.", en: "Nobody waited for the client.", tags: ["niemand"], visuals: ["⏳","🤝"] }
          ],
          natural: [
            { nl: "Lotte heeft langer gewacht dan nodig, want Thomas had de meeting verplaatst.", en: "Lotte waited longer than necessary, because Thomas had moved the meeting.", tags: ["want","comparative"], visuals: ["👩","⏳","👨","📅"] },
            { nl: "Wij hebben het langst gewacht, omdat ons pakket als laatste werd geleverd.", en: "We waited the longest, because our parcel was delivered last.", tags: ["omdat","comparative"], visuals: ["👥","⏳","📦","🚚"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Heb jij lang op haar gewacht?", en: "Did you wait long for her?", tags: ["haar"], visuals: ["👤","⏳","👧","❓"] },
            { nl: "Niemand heeft op de bus gewacht.", en: "Nobody waited for the bus.", tags: ["niemand"], visuals: ["⏳","🚌"] }
          ],
          natural: [
            { nl: "Hanu heeft het geduldigst gewacht, dus hij krijgt het grootste stuk taart.", en: "Hanu waited the most patiently, so he gets the biggest piece of cake.", tags: ["dus","comparative"], visuals: ["👦","😌","🍰"] },
            { nl: "Strea heeft langer gewacht dan Krish, maar ze is toch niet boos.", en: "Strea waited longer than Krish, but she isn't angry anyway.", tags: ["maar","comparative"], visuals: ["👧","⏳","👦","😊"] }
          ]
        }
      },
      perfect: {
        office: {
          simple: [
            { nl: "Ik heb een half uur op hem gewacht.", en: "I waited half an hour for him.", tags: ["hem"], visuals: ["👨","⏳","🕧","👨"] },
            { nl: "Heeft iemand op mij gewacht in de lobby?", en: "Has someone been waiting for me in the lobby?", tags: ["iemand","mij"], visuals: ["🙋","⏳","🏢","❓"] }
          ],
          natural: [
            { nl: "Wij hebben langer op de trein gewacht dan ooit, omdat er een staking was.", en: "We waited longer for the train than ever, because there was a strike.", tags: ["omdat","comparative"], visuals: ["👥","⏳","🚆","✊"] },
            { nl: "Lars heeft geduldig op de klant gewacht, maar die kwam later dan beloofd.", en: "Lars waited patiently for the client, but he came later than promised.", tags: ["maar","comparative"], visuals: ["👨","⏳","🤝","⏰"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik heb aan de poort op haar gewacht.", en: "I waited for her at the gate.", tags: ["haar"], visuals: ["👦","⏳","🚪","👧"] },
            { nl: "Heeft iemand op de Sint gewacht?", en: "Did anyone wait for Saint Nicholas?", tags: ["iemand"], visuals: ["🙋","⏳","🎅","❓"] }
          ],
          natural: [
            { nl: "Krish heeft langer gewacht dan Hanu, want hij stond achteraan in de rij.", en: "Krish waited longer than Hanu, because he was standing at the back of the line.", tags: ["want","comparative"], visuals: ["👦","⏳","👦","🧍"] },
            { nl: "Wij hebben op de regenboog gewacht, hoewel de zon later kwam dan gehoopt.", en: "We waited for the rainbow, although the sun came out later than hoped.", tags: ["hoewel","comparative"], visuals: ["👥","⏳","🌈","☀️"] }
          ]
        }
      },
      pluperfect: {
        office: {
          simple: [
            { nl: "Ik had al een uur op haar gewacht.", en: "I had already waited an hour for her.", tags: ["haar"], visuals: ["👨","⏳","⏰","👩"] },
            { nl: "Niemand had op de laatste trein gewacht.", en: "Nobody had waited for the last train.", tags: ["niemand"], visuals: ["⏳","🚆","🌙"] }
          ],
          natural: [
            { nl: "Thomas had langer gewacht dan Lotte, dus hij was bozer dan zij.", en: "Thomas had waited longer than Lotte, so he was angrier than her.", tags: ["dus","comparative"], visuals: ["👨","⏳","👩","😠"] },
            { nl: "Lars had geduldiger gewacht dan gewoonlijk, omdat hij goed nieuws verwachtte.", en: "Lars had waited more patiently than usual, because he was expecting good news.", tags: ["omdat","comparative"], visuals: ["👨","😌","📰","😊"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Strea had aan de beek op hem gewacht.", en: "Strea had waited for him by the stream.", tags: ["hem"], visuals: ["👧","⏳","🏞️","👦"] },
            { nl: "Niemand had op de juf gewacht.", en: "Nobody had waited for the teacher.", tags: ["niemand"], visuals: ["⏳","👩‍🏫"] }
          ],
          natural: [
            { nl: "Hanu had langer gewacht dan iedereen, maar hij kreeg het kleinste ijsje.", en: "Hanu had waited longer than everyone, but he got the smallest ice cream.", tags: ["maar","comparative"], visuals: ["👦","⏳","👥","🍦"] },
            { nl: "Krish had het langst gewacht, want hij wilde de eerste in de achtbaan zijn.", en: "Krish had waited the longest, because he wanted to be the first on the roller coaster.", tags: ["want","comparative"], visuals: ["👦","⏳","🥇","🎢"] }
          ]
        }
      },
      future: {
        office: {
          simple: [
            { nl: "Ik zal aan het station op haar wachten.", en: "I will wait for her at the station.", tags: ["haar"], visuals: ["👨","🚉","⏳","👩"] },
            { nl: "Zal iemand op de klant wachten?", en: "Will anyone wait for the client?", tags: ["iemand"], visuals: ["🙋","⏳","🤝","❓"] }
          ],
          natural: [
            { nl: "Wij zullen langer wachten dan gepland, want de klant zit vast in Brussel.", en: "We will wait longer than planned, because the client is stuck in Brussels.", tags: ["want","comparative"], visuals: ["👥","⏳","🤝","🏙️"] },
            { nl: "Lotte zal geduldiger wachten, omdat ze weet dat Thomas zijn best doet.", en: "Lotte will wait more patiently, because she knows Thomas is doing his best.", tags: ["omdat","comparative"], visuals: ["👩","😌","👨","💪"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zal aan de poort op hem wachten.", en: "I will wait for him at the gate.", tags: ["hem"], visuals: ["👧","🚪","⏳","👦"] },
            { nl: "Zal iemand op de kleine Strea wachten?", en: "Will anyone wait for little Strea?", tags: ["iemand"], visuals: ["🙋","⏳","👧","❓"] }
          ],
          natural: [
            { nl: "Krish zal langer wachten dan Hanu, want hij wil het grootste ijsje.", en: "Krish will wait longer than Hanu, because he wants the biggest ice cream.", tags: ["want","comparative"], visuals: ["👦","⏳","👦","🍦"] },
            { nl: "Wij zullen binnen wachten, omdat het buiten kouder is dan gisteren.", en: "We will wait inside, because it is colder outside than yesterday.", tags: ["omdat","comparative"], visuals: ["👥","🏠","⏳","🥶"] }
          ]
        }
      },
      conditional: {
        office: {
          simple: [
            { nl: "Ik zou graag op hem wachten.", en: "I would gladly wait for him.", tags: ["hem"], visuals: ["👨","⏳","👨"] },
            { nl: "Zou iemand op mij willen wachten?", en: "Would anyone be willing to wait for me?", tags: ["iemand","mij"], visuals: ["🙋","⏳","❓"] }
          ],
          natural: [
            { nl: "Ik zou langer wachten, maar mijn volgende afspraak begint over tien minuten.", en: "I would wait longer, but my next appointment starts in ten minutes.", tags: ["maar","comparative"], visuals: ["👨","⏳","📅","🔟"] },
            { nl: "Thomas zou liever binnen wachten, omdat het in de lobby warmer is.", en: "Thomas would rather wait inside, because it is warmer in the lobby.", tags: ["omdat","comparative"], visuals: ["👨","⏳","🏢","🔥"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zou graag bij haar wachten.", en: "I would like to wait with her.", tags: ["haar"], visuals: ["👦","⏳","👧"] },
            { nl: "Hanu zou nooit op iemand wachten.", en: "Hanu would never wait for anyone.", tags: ["iemand"], visuals: ["👦","🏃","💨"] }
          ],
          natural: [
            { nl: "Strea zou langer wachten, want ze wil het mooiste vuurwerk zien.", en: "Strea would wait longer, because she wants to see the most beautiful fireworks.", tags: ["want","comparative"], visuals: ["👧","⏳","🎆"] },
            { nl: "Krish zou liever niet wachten, maar de rij is langer dan gisteren.", en: "Krish would rather not wait, but the line is longer than yesterday.", tags: ["maar","comparative"], visuals: ["👦","😤","🧍","🧍"] }
          ]
        }
      },
      imperative: {
        office: {
          simple: [
            { nl: "Wacht even op hem in de lobby!", en: "Wait for him in the lobby for a moment!", tags: ["hem"], visuals: ["⏳","👨","🏢"] },
            { nl: "Wacht niet op iemand die altijd te laat is!", en: "Don't wait for someone who is always late!", tags: ["iemand"], visuals: ["⏳","🙋","⏰"] }
          ],
          natural: [
            { nl: "Wacht liever binnen, want het is buiten kouder dan je denkt.", en: "Better wait inside, because it is colder outside than you think.", tags: ["want","comparative"], visuals: ["⏳","🏢","🥶"] },
            { nl: "Wacht nog wat langer, omdat de klant net heeft gebeld.", en: "Wait a bit longer, because the client has just called.", tags: ["omdat","comparative"], visuals: ["⏳","🤝","📞"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wacht op haar aan de poort!", en: "Wait for her at the gate!", tags: ["haar"], visuals: ["⏳","👧","🚪"] },
            { nl: "Wacht hier, Krish, en zeg niets!", en: "Wait here, Krish, and say nothing!", tags: ["niets"], visuals: ["⏳","👦","🤐"] }
          ],
          natural: [
            { nl: "Wacht wat geduldiger, Hanu, want de taart is nog veel te warm.", en: "Wait a bit more patiently, Hanu, because the cake is still much too warm.", tags: ["want","comparative"], visuals: ["⏳","👦","🍰","🔥"] },
            { nl: "Wacht hier op de bus, omdat de weg vandaag gevaarlijker is.", en: "Wait here for the bus, because the road is more dangerous today.", tags: ["omdat","comparative"], visuals: ["⏳","🚌","🛣️","⚠️"] }
          ]
        }
      },
      passive_pres: {
        office: {
          simple: [
            { nl: "Er wordt in de lobby op hem gewacht.", en: "Someone is waiting for him in the lobby.", tags: ["hem"], visuals: ["⏳","🏢","👨"] },
            { nl: "Er wordt nog op iemand van IT gewacht.", en: "We are still waiting for someone from IT.", tags: ["iemand"], visuals: ["⏳","🙋","💻"] }
          ],
          natural: [
            { nl: "Er wordt langer op de klant gewacht dan gepland, want zijn trein heeft vertraging.", en: "The client is being waited for longer than planned, because his train is delayed.", tags: ["want","comparative"], visuals: ["⏳","🤝","⏰","🚆"] },
            { nl: "Er wordt geduldiger gewacht dan vroeger, omdat iedereen de app nu kan volgen.", en: "People wait more patiently than before, because everyone can now follow the app.", tags: ["omdat","comparative","iedereen"], visuals: ["⏳","😌","👥","📱"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Er wordt aan de poort op haar gewacht.", en: "Someone is waiting for her at the gate.", tags: ["haar"], visuals: ["⏳","🚪","👧"] },
            { nl: "Er wordt op niemand gewacht, de bus vertrekt!", en: "Nobody is being waited for, the bus is leaving!", tags: ["niemand"], visuals: ["⏳","🚌","💨"] }
          ],
          natural: [
            { nl: "Er wordt langer op de Sint gewacht dan vorig jaar, want hij komt per boot.", en: "Saint Nicholas is being waited for longer than last year, because he is coming by boat.", tags: ["want","comparative"], visuals: ["⏳","🎅","⛵"] },
            { nl: "Er wordt ongeduldiger gewacht dan gisteren, omdat de kinderen honger hebben.", en: "The waiting is more impatient than yesterday, because the children are hungry.", tags: ["omdat","comparative"], visuals: ["⏳","😤","👥","🍽️"] }
          ]
        }
      },
      passive_past: {
        office: {
          simple: [
            { nl: "Er werd een uur op hem gewacht.", en: "He was waited for for an hour.", tags: ["hem"], visuals: ["⏳","⏰","👨"] },
            { nl: "Er werd op niemand gewacht na de vergadering.", en: "Nobody was waited for after the meeting.", tags: ["niemand"], visuals: ["⏳","📅","🚪"] }
          ],
          natural: [
            { nl: "Er werd langer op Lotte gewacht dan normaal, omdat ze vastzat in de file.", en: "Lotte was waited for longer than usual, because she was stuck in traffic.", tags: ["omdat","comparative"], visuals: ["⏳","👩","🚗"] },
            { nl: "Er werd geduldig gewacht op de demo, maar de server was trager dan verwacht.", en: "People waited patiently for the demo, but the server was slower than expected.", tags: ["maar","comparative"], visuals: ["⏳","💻","🖥️","🐢"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Er werd aan de poort op haar gewacht.", en: "She was waited for at the gate.", tags: ["haar"], visuals: ["⏳","🚪","👧"] },
            { nl: "Er werd op iemand met de sleutel gewacht.", en: "Someone with the key was being waited for.", tags: ["iemand"], visuals: ["⏳","🙋","🔑"] }
          ],
          natural: [
            { nl: "Er werd langer op de bus gewacht dan gisteren, dus de kinderen speelden tikkertje.", en: "The bus was waited for longer than yesterday, so the children played tag.", tags: ["dus","comparative"], visuals: ["⏳","🚌","👥","🏃"] },
            { nl: "Er werd het langst op Hanu gewacht, want hij was zijn schoen kwijt.", en: "Hanu was waited for the longest, because he had lost his shoe.", tags: ["want","comparative"], visuals: ["⏳","👦","👟","❓"] }
          ]
        }
      }
    }
  }
]);

// ─── Batch 6: kijken, luisteren ───
window.NEW_VERBS = (window.NEW_VERBS || []).concat([
  // ─── kijken ───
  {
    cat: "Perception & Thinking", en: "to look / watch", nl: "kijken", emoji: "👀",
    ik: "kijk", jij: "kijkt", hij: "kijkt", pastIk: "keek", pastRest: "keken",
    participle: "gekeken", aux: "hebben", pp: "wordt gekeken", pp2: "werd gekeken",
    sentences: {
      infinitive: {
        office: {
          simple: [
            { nl: "Wij kijken samen met hem naar de demo.", en: "We are watching the demo together with him.", tags: ["hem"], visuals: ["👥","👀","👨","💻"] },
            { nl: "Lotte wil even naar iets kijken.", en: "Lotte wants to take a quick look at something.", tags: ["iets"], visuals: ["👩","👀","📄"] }
          ],
          natural: [
            { nl: "Wij kijken liever naar de cijfers dan naar de slides, want die zijn duidelijker.", en: "We'd rather look at the figures than the slides, because they are clearer.", tags: ["want","comparative"], visuals: ["👥","👀","📊","🖼️"] },
            { nl: "Zij kijken vaker op hun gsm dan vroeger, omdat de klant constant berichten stuurt.", en: "They look at their phones more often than before, because the client keeps sending messages.", tags: ["omdat","comparative"], visuals: ["👥","📱","🤝","💬"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij kijken samen met haar naar de sterren.", en: "We are looking at the stars together with her.", tags: ["haar"], visuals: ["👥","👀","👧","⭐"] },
            { nl: "Krish wil naar iets grappigs kijken.", en: "Krish wants to watch something funny.", tags: ["iets"], visuals: ["👦","👀","😂"] }
          ],
          natural: [
            { nl: "Wij kijken liever naar de eenden dan naar tv, want ze zijn grappiger.", en: "We'd rather watch the ducks than TV, because they are funnier.", tags: ["want","comparative"], visuals: ["👥","👀","🦆","📺"] },
            { nl: "Zij kijken langer naar de regenboog dan Hanu, maar hij heeft hem het eerst gezien.", en: "They look at the rainbow longer than Hanu, but he saw it first.", tags: ["maar","comparative","hem"], visuals: ["👥","👀","🌈","👦"] }
          ]
        }
      },
      ik_pres: {
        office: {
          simple: [
            { nl: "Ik kijk samen met hem naar de code.", en: "I am looking at the code together with him.", tags: ["hem"], visuals: ["👨","👀","👨","💻"] },
            { nl: "Ik kijk even of iemand de mail heeft gelezen.", en: "I'll just check whether anyone has read the email.", tags: ["iemand"], visuals: ["👨","👀","🙋","📧"] }
          ],
          natural: [
            { nl: "Ik kijk vaker naar mijn agenda dan vroeger, omdat ik meer vergaderingen heb.", en: "I look at my calendar more often than before, because I have more meetings.", tags: ["omdat","comparative"], visuals: ["👨","👀","📅","👥"] },
            { nl: "Ik kijk liever naar voetbal dan naar het nieuws, want dat is minder deprimerend.", en: "I'd rather watch football than the news, because that is less depressing.", tags: ["want","comparative"], visuals: ["👨","📺","⚽","📰"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik kijk samen met haar naar de vogels.", en: "I am watching the birds together with her.", tags: ["haar"], visuals: ["👦","👀","👧","🐦"] },
            { nl: "Ik kijk onder het bed en zie niets.", en: "I look under the bed and see nothing.", tags: ["niets"], visuals: ["👧","👀","🛏️"] }
          ],
          natural: [
            { nl: "Ik kijk beter dan Krish, dus ik vind het paaseitje als eerste.", en: "I look more carefully than Krish, so I find the Easter egg first.", tags: ["dus","comparative"], visuals: ["👧","👀","👦","🥚"] },
            { nl: "Ik kijk het liefst naar tekenfilms, omdat ze grappiger zijn dan het nieuws.", en: "I like watching cartoons best, because they are funnier than the news.", tags: ["omdat","comparative"], visuals: ["👦","📺","😂","📰"] }
          ]
        }
      },
      jij_pres: {
        office: {
          simple: [
            { nl: "Kijk jij straks samen met hem naar de bug?", en: "Will you look at the bug together with him later?", tags: ["hem"], visuals: ["👤","👀","👨","🐛","❓"] },
            { nl: "Jij kijkt altijd of iemand je mail heeft gelezen.", en: "You always check whether someone has read your email.", tags: ["iemand"], visuals: ["👤","👀","🙋","📧"] }
          ],
          natural: [
            { nl: "Kijk jij vaker op je gsm dan Lars, want je wacht op een belangrijk bericht?", en: "Are you checking your phone more often than Lars, because you are waiting for an important message?", tags: ["want","comparative"], visuals: ["👤","📱","👨","💬","❓"] },
            { nl: "Jij kijkt kritischer naar de code dan Thomas, maar jij vindt ook meer fouten.", en: "You look at the code more critically than Thomas, but you also find more bugs.", tags: ["maar","comparative"], visuals: ["👤","🧐","💻","👨","🐛"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Kijk jij samen met haar naar de film?", en: "Are you watching the film together with her?", tags: ["haar"], visuals: ["👤","👀","👧","🎬","❓"] },
            { nl: "Jij kijkt in de doos en ziet niets.", en: "You look in the box and see nothing.", tags: ["niets"], visuals: ["👤","👀","📦"] }
          ],
          natural: [
            { nl: "Jij kijkt langer naar de vissen dan ik, dus jij ziet de grootste.", en: "You watch the fish longer than me, so you see the biggest one.", tags: ["dus","comparative"], visuals: ["👤","👀","🐟","🐋"] },
            { nl: "Kijk jij liever naar de sterren, omdat ze mooier zijn dan de maan?", en: "Do you prefer looking at the stars, because they are prettier than the moon?", tags: ["omdat","comparative"], visuals: ["👤","👀","⭐","🌙","❓"] }
          ]
        }
      },
      hij_pres: {
        office: {
          simple: [
            { nl: "Lars kijkt samen met haar naar het plan.", en: "Lars is looking at the plan together with her.", tags: ["haar"], visuals: ["👨","👀","👩","📋"] },
            { nl: "Thomas kijkt of iemand de deur heeft gesloten.", en: "Thomas checks whether someone has closed the door.", tags: ["iemand"], visuals: ["👨","👀","🙋","🚪"] }
          ],
          natural: [
            { nl: "Lotte kijkt grondiger naar het budget dan vroeger, omdat de klant minder betaalt.", en: "Lotte looks at the budget more thoroughly than before, because the client pays less.", tags: ["omdat","comparative"], visuals: ["👩","🧐","💶","🤝"] },
            { nl: "Thomas kijkt het vaakst op de klok, want hij wil om vijf uur naar huis.", en: "Thomas looks at the clock most often, because he wants to go home at five.", tags: ["want","comparative"], visuals: ["👨","👀","🕔","🏠"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Hanu kijkt naar de wolken met hem.", en: "Hanu watches the clouds with him.", tags: ["hem"], visuals: ["👦","👀","☁️","👦"] },
            { nl: "Strea kijkt door het raam naar iets.", en: "Strea is looking at something through the window.", tags: ["iets"], visuals: ["👧","🪟","👀"] }
          ],
          natural: [
            { nl: "Krish kijkt beter dan iedereen, want hij ziet de kleinste vogel in de boom.", en: "Krish looks more carefully than anyone, because he spots the smallest bird in the tree.", tags: ["want","comparative"], visuals: ["👦","👀","🐦","🌳"] },
            { nl: "Hanu kijkt langer naar de clown dan Strea, omdat hij de grapjes leuker vindt.", en: "Hanu watches the clown longer than Strea, because he finds the jokes funnier.", tags: ["omdat","comparative"], visuals: ["👦","👀","🤡","👧","😂"] }
          ]
        }
      },
      ik_past: {
        office: {
          simple: [
            { nl: "Ik keek gisteren met haar naar de match.", en: "Yesterday I watched the match with her.", tags: ["haar"], visuals: ["👨","👀","👩","⚽"] },
            { nl: "Ik keek rond en zag niemand.", en: "I looked around and saw nobody.", tags: ["niemand"], visuals: ["👨","👀","🔄"] }
          ],
          natural: [
            { nl: "Ik keek gisteren langer naar de code dan gepland, omdat de bug moeilijk was.", en: "Yesterday I looked at the code longer than planned, because the bug was hard.", tags: ["omdat","comparative"], visuals: ["👨","👀","💻","⏰","🐛"] },
            { nl: "Ik keek naar de presentatie van Lotte, maar die van Lars was duidelijker.", en: "I watched Lotte's presentation, but Lars's was clearer.", tags: ["maar","comparative"], visuals: ["👨","👀","👩","📊","👨"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik keek met hem naar de vuurwerkshow.", en: "I watched the fireworks show with him.", tags: ["hem"], visuals: ["👧","👀","👦","🎆"] },
            { nl: "Ik keek in de doos en zag iets.", en: "I looked in the box and saw something.", tags: ["iets"], visuals: ["👦","👀","📦","✨"] }
          ],
          natural: [
            { nl: "Ik keek langer naar de giraf dan Strea, want hij was het grootst.", en: "I looked at the giraffe longer than Strea, because it was the biggest.", tags: ["want","comparative"], visuals: ["👦","👀","🦒","👧"] },
            { nl: "Ik keek het hele uur naar de vissen, hoewel de leeuwen spannender waren.", en: "I watched the fish the whole hour, although the lions were more exciting.", tags: ["hoewel","comparative"], visuals: ["👧","👀","🐟","🦁"] }
          ]
        }
      },
      rest_past: {
        office: {
          simple: [
            { nl: "Wij keken gisteren naar de match met hem.", en: "We watched the match with him yesterday.", tags: ["hem"], visuals: ["👥","👀","⚽","👨"] },
            { nl: "Zij keken naar iets op het scherm.", en: "They were looking at something on the screen.", tags: ["iets"], visuals: ["👥","👀","🖥️"] }
          ],
          natural: [
            { nl: "Wij keken vaker naar de klok dan naar de slides, want de meeting was saai.", en: "We looked at the clock more often than at the slides, because the meeting was boring.", tags: ["want","comparative"], visuals: ["👥","👀","🕐","🖼️","🥱"] },
            { nl: "Lars en Lotte keken kritischer naar het budget, omdat de cijfers slechter waren dan verwacht.", en: "Lars and Lotte looked at the budget more critically, because the figures were worse than expected.", tags: ["omdat","comparative"], visuals: ["👨","👩","🧐","💶","📉"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij keken samen met haar naar de film.", en: "We watched the film together with her.", tags: ["haar"], visuals: ["👥","👀","👧","🎬"] },
            { nl: "Jullie keken overal en vonden niets.", en: "You all looked everywhere and found nothing.", tags: ["niets"], visuals: ["👥","👀","🔍"] }
          ],
          natural: [
            { nl: "Krish en Hanu keken langer naar de brandweer dan Strea, want zij wilde paarden zien.", en: "Krish and Hanu watched the fire brigade longer than Strea, because she wanted to see horses.", tags: ["want","comparative"], visuals: ["👦","👦","🚒","👧","🐴"] },
            { nl: "Wij keken naar de sterren, hoewel het kouder was dan gisteren.", en: "We looked at the stars, although it was colder than yesterday.", tags: ["hoewel","comparative"], visuals: ["👥","👀","⭐","🥶"] }
          ]
        }
      },
      participle: {
        office: {
          simple: [
            { nl: "Heeft iemand al naar de nieuwe versie gekeken?", en: "Has anyone looked at the new version yet?", tags: ["iemand"], visuals: ["🙋","👀","🆕","❓"] },
            { nl: "Lars heeft samen met hem naar de bug gekeken.", en: "Lars looked at the bug together with him.", tags: ["hem"], visuals: ["👨","👀","👨","🐛"] }
          ],
          natural: [
            { nl: "Thomas heeft grondiger naar de code gekeken dan Lars, dus hij vond de fout.", en: "Thomas looked at the code more thoroughly than Lars, so he found the bug.", tags: ["dus","comparative"], visuals: ["👨","🧐","💻","👨","🐛"] },
            { nl: "Lotte heeft vaker op haar gsm gekeken dan normaal, want ze wacht op de klant.", en: "Lotte has checked her phone more often than usual, because she is waiting for the client.", tags: ["want","comparative"], visuals: ["👩","📱","⏳","🤝"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Heb jij al met haar naar de konijnen gekeken?", en: "Have you looked at the rabbits with her yet?", tags: ["haar"], visuals: ["👤","👀","👧","🐇","❓"] },
            { nl: "Niemand heeft naar de klok gekeken.", en: "Nobody looked at the clock.", tags: ["niemand"], visuals: ["👀","🕐"] }
          ],
          natural: [
            { nl: "Hanu heeft het langst naar de sterren gekeken, want hij wil astronaut worden.", en: "Hanu looked at the stars the longest, because he wants to become an astronaut.", tags: ["want","comparative"], visuals: ["👦","👀","⭐","🚀"] },
            { nl: "Strea heeft beter gekeken dan Krish, maar ze heeft de schat toch niet gevonden.", en: "Strea looked more carefully than Krish, but she still didn't find the treasure.", tags: ["maar","comparative"], visuals: ["👧","👀","👦","💎"] }
          ]
        }
      },
      perfect: {
        office: {
          simple: [
            { nl: "Ik heb gisteren met hem naar de match gekeken.", en: "I watched the match with him yesterday.", tags: ["hem"], visuals: ["👨","👀","👨","⚽"] },
            { nl: "Heeft iemand naar mijn presentatie gekeken?", en: "Has anyone looked at my presentation?", tags: ["iemand"], visuals: ["🙋","👀","📊","❓"] }
          ],
          natural: [
            { nl: "Wij hebben langer naar de demo gekeken dan gepland, omdat de klant veel vragen had.", en: "We watched the demo longer than planned, because the client had lots of questions.", tags: ["omdat","comparative"], visuals: ["👥","👀","💻","⏰","❓"] },
            { nl: "Lars heeft vandaag minder naar zijn scherm gekeken, want zijn ogen deden pijn.", en: "Lars looked at his screen less today, because his eyes hurt.", tags: ["want","comparative"], visuals: ["👨","🖥️","👁️","🤕"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik heb met haar naar de vogels gekeken.", en: "I watched the birds with her.", tags: ["haar"], visuals: ["👦","👀","👧","🐦"] },
            { nl: "Heeft iemand onder het bed gekeken?", en: "Has anyone looked under the bed?", tags: ["iemand"], visuals: ["🙋","👀","🛏️","❓"] }
          ],
          natural: [
            { nl: "Krish heeft beter gekeken dan Hanu, dus hij vond de meeste paaseieren.", en: "Krish looked more carefully than Hanu, so he found the most Easter eggs.", tags: ["dus","comparative"], visuals: ["👦","👀","👦","🥚"] },
            { nl: "Wij hebben naar de optocht gekeken, hoewel het harder regende dan gisteren.", en: "We watched the parade, although it was raining harder than yesterday.", tags: ["hoewel","comparative"], visuals: ["👥","👀","🎉","🌧️"] }
          ]
        }
      },
      pluperfect: {
        office: {
          simple: [
            { nl: "Ik had al met haar naar het plan gekeken.", en: "I had already looked at the plan with her.", tags: ["haar"], visuals: ["👨","👀","👩","📋"] },
            { nl: "Niemand had naar de cijfers gekeken voor de meeting.", en: "Nobody had looked at the figures before the meeting.", tags: ["niemand"], visuals: ["👀","📊","📅"] }
          ],
          natural: [
            { nl: "Thomas had beter naar het contract gekeken dan Lars, dus hij zag het probleem.", en: "Thomas had looked at the contract more carefully than Lars, so he saw the problem.", tags: ["dus","comparative"], visuals: ["👨","🧐","📄","👨","⚠️"] },
            { nl: "Lotte had vaker naar de klok gekeken, omdat de vergadering langer duurde dan gepland.", en: "Lotte had looked at the clock more often, because the meeting lasted longer than planned.", tags: ["omdat","comparative"], visuals: ["👩","👀","🕐","📅","⏰"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Strea had al met hem naar de film gekeken.", en: "Strea had already watched the film with him.", tags: ["hem"], visuals: ["👧","👀","👦","🎬"] },
            { nl: "Niemand had in de kast gekeken.", en: "Nobody had looked in the cupboard.", tags: ["niemand"], visuals: ["👀","🗄️"] }
          ],
          natural: [
            { nl: "Hanu had langer naar de vissen gekeken dan Krish, maar hij kende hun namen niet.", en: "Hanu had watched the fish longer than Krish, but he didn't know their names.", tags: ["maar","comparative"], visuals: ["👦","👀","🐟","👦","❓"] },
            { nl: "Krish had het best gekeken, want hij vond de kleinste schelp op het strand.", en: "Krish had looked most carefully, because he found the smallest shell on the beach.", tags: ["want","comparative"], visuals: ["👦","👀","🐚","🏖️"] }
          ]
        }
      },
      future: {
        office: {
          simple: [
            { nl: "Ik zal morgen met hem naar je code kijken.", en: "I will look at your code with him tomorrow.", tags: ["hem"], visuals: ["👨","👀","👨","💻"] },
            { nl: "Zal iemand naar mijn presentatie kijken?", en: "Will anyone look at my presentation?", tags: ["iemand"], visuals: ["🙋","👀","📊","❓"] }
          ],
          natural: [
            { nl: "Lotte zal kritischer naar het budget kijken, omdat de klant minder wil betalen.", en: "Lotte will look at the budget more critically, because the client wants to pay less.", tags: ["omdat","comparative"], visuals: ["👩","🧐","💶","🤝"] },
            { nl: "Wij zullen vaker naar de planning kijken, want de deadline komt sneller dan gedacht.", en: "We will look at the planning more often, because the deadline is coming faster than expected.", tags: ["want","comparative"], visuals: ["👥","👀","📅","⏰"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zal vanavond met haar naar de sterren kijken.", en: "Tonight I will look at the stars with her.", tags: ["haar"], visuals: ["👦","🌙","👧","⭐"] },
            { nl: "Zal iemand naar mijn tekening kijken?", en: "Will anyone look at my drawing?", tags: ["iemand"], visuals: ["🙋","👀","🖍️","❓"] }
          ],
          natural: [
            { nl: "Krish zal beter kijken dan gisteren, want hij wil de schat vinden.", en: "Krish will look more carefully than yesterday, because he wants to find the treasure.", tags: ["want","comparative"], visuals: ["👦","👀","💎"] },
            { nl: "Wij zullen langer naar de optocht kijken, omdat het mooier is dan vorig jaar.", en: "We will watch the parade longer, because it is prettier than last year.", tags: ["omdat","comparative"], visuals: ["👥","👀","🎉","✨"] }
          ]
        }
      },
      conditional: {
        office: {
          simple: [
            { nl: "Ik zou graag met hem naar de match kijken.", en: "I would like to watch the match with him.", tags: ["hem"], visuals: ["👨","👀","👨","⚽"] },
            { nl: "Zou iemand even naar mijn laptop kunnen kijken?", en: "Could someone take a quick look at my laptop?", tags: ["iemand"], visuals: ["🙋","👀","💻","❓"] }
          ],
          natural: [
            { nl: "Ik zou vaker naar het nieuws kijken, maar het maakt me somberder dan vroeger.", en: "I would watch the news more often, but it makes me gloomier than before.", tags: ["maar","comparative","me"], visuals: ["👨","📺","📰","😔"] },
            { nl: "Thomas zou liever naar de demo kijken, omdat die interessanter is dan de cijfers.", en: "Thomas would rather watch the demo, because it is more interesting than the figures.", tags: ["omdat","comparative"], visuals: ["👨","👀","💻","📊"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zou graag met haar naar de film kijken.", en: "I would like to watch the film with her.", tags: ["haar"], visuals: ["👦","👀","👧","🎬"] },
            { nl: "Hanu zou nooit naar iets engs kijken.", en: "Hanu would never watch anything scary.", tags: ["iets"], visuals: ["👦","🙈","👻"] }
          ],
          natural: [
            { nl: "Strea zou langer naar de vlinders kijken, want ze vindt ze mooier dan bloemen.", en: "Strea would watch the butterflies longer, because she finds them prettier than flowers.", tags: ["want","comparative"], visuals: ["👧","👀","🦋","🌸"] },
            { nl: "Krish zou liever naar tekenfilms kijken, maar papa wil het nieuws zien.", en: "Krish would rather watch cartoons, but dad wants to see the news.", tags: ["maar","comparative"], visuals: ["👦","📺","👨","📰"] }
          ]
        }
      },
      imperative: {
        office: {
          simple: [
            { nl: "Kijk even samen met hem naar de bug!", en: "Take a look at the bug together with him!", tags: ["hem"], visuals: ["👀","👨","🐛"] },
            { nl: "Kijk of iemand de koffie heeft gezet!", en: "Check whether someone has made the coffee!", tags: ["iemand"], visuals: ["👀","🙋","☕"] }
          ],
          natural: [
            { nl: "Kijk beter naar de cijfers, want de vorige versie had meer fouten.", en: "Look more carefully at the figures, because the previous version had more errors.", tags: ["want","comparative"], visuals: ["🧐","📊","⚠️"] },
            { nl: "Kijk minder op je gsm, omdat de klant het onbeleefd vindt.", en: "Look at your phone less, because the client finds it rude.", tags: ["omdat","comparative"], visuals: ["📱","🤝","😠"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Kijk naar haar, ze kan al fietsen!", en: "Look at her, she can already ride a bike!", tags: ["haar"], visuals: ["👀","👧","🚲"] },
            { nl: "Kijk eerst of er niemand aankomt!", en: "First check that nobody is coming!", tags: ["niemand"], visuals: ["👀","🚗","🛑"] }
          ],
          natural: [
            { nl: "Kijk beter rond, Krish, want de schat ligt dichter dan je denkt.", en: "Look around more carefully, Krish, because the treasure is closer than you think.", tags: ["want","comparative"], visuals: ["👀","👦","💎"] },
            { nl: "Kijk eerst links en rechts, omdat de straat hier drukker is.", en: "Look left and right first, because the street is busier here.", tags: ["omdat","comparative"], visuals: ["👀","⬅️","➡️","🚗"] }
          ]
        }
      },
      passive_pres: {
        office: {
          simple: [
            { nl: "Er wordt met hem naar de planning gekeken.", en: "The planning is being looked at with him.", tags: ["hem"], visuals: ["👀","👨","📅"] },
            { nl: "Er wordt nog naar iets anders gekeken.", en: "Something else is still being looked at.", tags: ["iets"], visuals: ["👀","📄"] }
          ],
          natural: [
            { nl: "Er wordt kritischer naar het budget gekeken dan vorig jaar, want de winst daalt.", en: "The budget is being looked at more critically than last year, because profits are falling.", tags: ["want","comparative"], visuals: ["🧐","💶","📉"] },
            { nl: "Er wordt vaker naar de cijfers gekeken, omdat Lotte elke week een rapport wil.", en: "The figures are looked at more often, because Lotte wants a report every week.", tags: ["omdat","comparative"], visuals: ["👀","📊","👩","📄"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Er wordt samen met hem naar de film gekeken.", en: "The film is being watched together with him.", tags: ["hem"], visuals: ["👀","👦","🎬"] },
            { nl: "Er wordt naar iets in de lucht gekeken.", en: "Something in the sky is being looked at.", tags: ["iets"], visuals: ["👀","☁️","✈️"] }
          ],
          natural: [
            { nl: "Er wordt langer naar de clown gekeken dan naar de goochelaar, want hij is grappiger.", en: "The clown is watched longer than the magician, because he is funnier.", tags: ["want","comparative"], visuals: ["👀","🤡","🎩","😂"] },
            { nl: "Er wordt minder tv gekeken dan vroeger, omdat de kinderen liever buiten spelen.", en: "Less TV is watched than before, because the children prefer playing outside.", tags: ["omdat","comparative"], visuals: ["📺","👥","🌳","⚽"] }
          ]
        }
      },
      passive_past: {
        office: {
          simple: [
            { nl: "Er werd met haar naar het contract gekeken.", en: "The contract was looked at with her.", tags: ["haar"], visuals: ["👀","👩","📄"] },
            { nl: "Er werd naar niets anders gekeken.", en: "Nothing else was looked at.", tags: ["niets"], visuals: ["👀","🎯"] }
          ],
          natural: [
            { nl: "Er werd langer naar de demo gekeken dan gepland, omdat de klant enthousiast was.", en: "The demo was watched longer than planned, because the client was enthusiastic.", tags: ["omdat","comparative"], visuals: ["👀","💻","⏰","🤩"] },
            { nl: "Er werd grondiger naar de code gekeken, maar de bug bleef moeilijker dan verwacht.", en: "The code was looked at more thoroughly, but the bug remained harder than expected.", tags: ["maar","comparative"], visuals: ["🧐","💻","🐛"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Er werd met hem naar de optocht gekeken.", en: "The parade was watched with him.", tags: ["hem"], visuals: ["👀","👦","🎉"] },
            { nl: "Er werd naar iets in de vijver gekeken.", en: "Something in the pond was being looked at.", tags: ["iets"], visuals: ["👀","🦆","💧"] }
          ],
          natural: [
            { nl: "Er werd het langst naar de olifant gekeken, want hij was het grappigste dier.", en: "The elephant was watched the longest, because it was the funniest animal.", tags: ["want","comparative"], visuals: ["👀","🐘","😂"] },
            { nl: "Er werd minder naar de film gekeken, omdat de popcorn spannender was.", en: "The film was watched less, because the popcorn was more exciting.", tags: ["omdat","comparative"], visuals: ["👀","🎬","🍿"] }
          ]
        }
      }
    }
  },

  // ─── luisteren ───
  {
    cat: "Perception & Thinking", en: "to listen", nl: "luisteren", emoji: "👂",
    ik: "luister", jij: "luistert", hij: "luistert", pastIk: "luisterde", pastRest: "luisterden",
    participle: "geluisterd", aux: "hebben", pp: "wordt geluisterd", pp2: "werd geluisterd",
    sentences: {
      infinitive: {
        office: {
          simple: [
            { nl: "Wij luisteren samen met haar naar de podcast.", en: "We listen to the podcast together with her.", tags: ["haar"], visuals: ["👥","👂","👩","🎧"] },
            { nl: "Lotte wil naar iemand van de klant luisteren.", en: "Lotte wants to listen to someone from the client.", tags: ["iemand"], visuals: ["👩","👂","🙋","🤝"] }
          ],
          natural: [
            { nl: "Wij luisteren liever naar Lotte dan naar de directeur, want zij spreekt duidelijker.", en: "We'd rather listen to Lotte than the director, because she speaks more clearly.", tags: ["want","comparative"], visuals: ["👥","👂","👩","👔"] },
            { nl: "Zij luisteren aandachtiger dan vroeger, omdat de nieuwe trainer heel boeiend is.", en: "They listen more attentively than before, because the new trainer is very engaging.", tags: ["omdat","comparative"], visuals: ["👥","👂","🎓","🤩"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij luisteren samen met hem naar het verhaal.", en: "We listen to the story together with him.", tags: ["hem"], visuals: ["👥","👂","👦","📖"] },
            { nl: "Krish wil naar iets spannends luisteren.", en: "Krish wants to listen to something exciting.", tags: ["iets"], visuals: ["👦","👂","✨"] }
          ],
          natural: [
            { nl: "Wij luisteren beter naar de juf dan gisteren, want het verhaal is spannender.", en: "We listen to the teacher better than yesterday, because the story is more exciting.", tags: ["want","comparative"], visuals: ["👥","👂","👩‍🏫","📖"] },
            { nl: "Zij luisteren langer naar de vogels dan Hanu, maar hij hoort ze het eerst.", en: "They listen to the birds longer than Hanu, but he hears them first.", tags: ["maar","comparative"], visuals: ["👥","👂","🐦","👦"] }
          ]
        }
      },
      ik_pres: {
        office: {
          simple: [
            { nl: "Ik luister in de trein naar iets rustigs.", en: "I listen to something calm on the train.", tags: ["iets"], visuals: ["👨","🚆","🎧","😌"] },
            { nl: "Ik luister altijd goed naar hem.", en: "I always listen to him carefully.", tags: ["hem"], visuals: ["👨","👂","👨"] }
          ],
          natural: [
            { nl: "Ik luister liever naar muziek dan naar het nieuws, omdat ik dan beter werk.", en: "I'd rather listen to music than the news, because I work better then.", tags: ["omdat","comparative"], visuals: ["👨","🎵","📰","💻"] },
            { nl: "Ik luister aandachtiger naar klanten dan vroeger, want ik leer er veel van.", en: "I listen to clients more attentively than before, because I learn a lot from it.", tags: ["want","comparative"], visuals: ["👨","👂","🤝","🎓"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik luister naar haar als ze zingt.", en: "I listen to her when she sings.", tags: ["haar"], visuals: ["👦","👂","👧","🎵"] },
            { nl: "Ik luister in bed naar iets moois.", en: "In bed I listen to something lovely.", tags: ["iets"], visuals: ["👧","🛏️","👂","🎶"] }
          ],
          natural: [
            { nl: "Ik luister beter dan Krish, dus ik weet altijd wat de juf zei.", en: "I listen better than Krish, so I always know what the teacher said.", tags: ["dus","comparative"], visuals: ["👧","👂","👦","👩‍🏫"] },
            { nl: "Ik luister het liefst naar oma, omdat zij de mooiste sprookjes kent.", en: "I like listening to grandma best, because she knows the most beautiful fairy tales.", tags: ["omdat","comparative"], visuals: ["👦","👂","👵","🏰"] }
          ]
        }
      },
      jij_pres: {
        office: {
          simple: [
            { nl: "Luister jij in de meeting ook naar hem?", en: "Do you listen to him in the meeting too?", tags: ["hem"], visuals: ["👤","👂","📅","👨","❓"] },
            { nl: "Jij luistert altijd naar iemand anders.", en: "You always listen to someone else.", tags: ["iemand"], visuals: ["👤","👂","🙋"] }
          ],
          natural: [
            { nl: "Luister jij beter met een koptelefoon, want het kantoor is luider dan vroeger?", en: "Do you listen better with headphones, because the office is louder than before?", tags: ["want","comparative"], visuals: ["👤","🎧","🏢","🔊","❓"] },
            { nl: "Jij luistert geduldiger dan Thomas, hoewel de klant langer praat dan nodig.", en: "You listen more patiently than Thomas, although the client talks longer than necessary.", tags: ["hoewel","comparative"], visuals: ["👤","😌","👨","🤝","💬"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Luister jij vanavond samen met haar naar muziek?", en: "Are you listening to music together with her tonight?", tags: ["haar"], visuals: ["👤","🌙","👧","🎵","❓"] },
            { nl: "Jij luistert naar niemand als je speelt.", en: "You listen to nobody when you are playing.", tags: ["niemand"], visuals: ["👤","🙉","⚽"] }
          ],
          natural: [
            { nl: "Jij luistert beter dan Hanu, dus jij mag het volgende spel kiezen.", en: "You listen better than Hanu, so you get to choose the next game.", tags: ["dus","comparative"], visuals: ["👤","👂","👦","🎲"] },
            { nl: "Luister jij liever naar dierengeluiden, omdat ze grappiger zijn dan liedjes?", en: "Do you prefer listening to animal sounds, because they are funnier than songs?", tags: ["omdat","comparative"], visuals: ["👤","👂","🐮","🎵","❓"] }
          ]
        }
      },
      hij_pres: {
        office: {
          simple: [
            { nl: "Lars luistert in de vergadering aandachtig naar haar.", en: "Lars listens to her attentively in the meeting.", tags: ["haar"], visuals: ["👨","👂","📅","👩"] },
            { nl: "Thomas luistert naar niemand als hij codeert.", en: "Thomas listens to nobody when he is coding.", tags: ["niemand"], visuals: ["👨","🙉","💻"] }
          ],
          natural: [
            { nl: "Lotte luistert beter dan iedereen, want ze stelt altijd de slimste vragen.", en: "Lotte listens better than anyone, because she always asks the smartest questions.", tags: ["want","comparative"], visuals: ["👩","👂","👥","❓"] },
            { nl: "Thomas luistert vaker naar podcasts dan vroeger, omdat hij langer met de trein reist.", en: "Thomas listens to podcasts more often than before, because he travels longer by train.", tags: ["omdat","comparative"], visuals: ["👨","🎧","🚆","⏰"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Hanu luistert naar hem en knikt.", en: "Hanu listens to him and nods.", tags: ["hem"], visuals: ["👦","👂","👦","👍"] },
            { nl: "Strea luistert of ze iets hoort.", en: "Strea listens to see if she hears something.", tags: ["iets"], visuals: ["👧","👂","❓"] }
          ],
          natural: [
            { nl: "Krish luistert beter dan gisteren, want de juf vertelt over dinosaurussen.", en: "Krish listens better than yesterday, because the teacher is talking about dinosaurs.", tags: ["want","comparative"], visuals: ["👦","👂","👩‍🏫","🦖"] },
            { nl: "Hanu luistert het aandachtigst, omdat hij de grootste fan van sprookjes is.", en: "Hanu listens most attentively, because he is the biggest fan of fairy tales.", tags: ["omdat","comparative"], visuals: ["👦","👂","🏰","❤️"] }
          ]
        }
      },
      ik_past: {
        office: {
          simple: [
            { nl: "Ik luisterde gisteren de hele dag naar hem.", en: "Yesterday I listened to him all day.", tags: ["hem"], visuals: ["👨","👂","📅","👨"] },
            { nl: "Ik luisterde aan de deur en hoorde niets.", en: "I listened at the door and heard nothing.", tags: ["niets"], visuals: ["👨","👂","🚪"] }
          ],
          natural: [
            { nl: "Ik luisterde beter naar Lotte dan naar Lars, want zij sprak trager.", en: "I listened to Lotte better than to Lars, because she spoke more slowly.", tags: ["want","comparative"], visuals: ["👨","👂","👩","👨","🐢"] },
            { nl: "Ik luisterde langer naar de klant dan gepland, omdat hij veel problemen had.", en: "I listened to the client longer than planned, because he had many problems.", tags: ["omdat","comparative"], visuals: ["👨","👂","🤝","⏰","⚠️"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik luisterde in bed naar haar.", en: "I listened to her in bed.", tags: ["haar"], visuals: ["👦","🛏️","👂","👧"] },
            { nl: "Ik luisterde naar iets in de kast.", en: "I listened to something in the cupboard.", tags: ["iets"], visuals: ["👧","👂","🗄️"] }
          ],
          natural: [
            { nl: "Ik luisterde beter dan Hanu, dus ik wist het antwoord als eerste.", en: "I listened better than Hanu, so I knew the answer first.", tags: ["dus","comparative"], visuals: ["👧","👂","👦","💡"] },
            { nl: "Ik luisterde het langst naar de zee, want het geluid was het mooiste.", en: "I listened to the sea the longest, because the sound was the most beautiful.", tags: ["want","comparative"], visuals: ["👦","👂","🌊","🎶"] }
          ]
        }
      },
      rest_past: {
        office: {
          simple: [
            { nl: "Wij luisterden in de vergadering aandachtig naar hem.", en: "We listened to him attentively in the meeting.", tags: ["hem"], visuals: ["👥","👂","📅","👨"] },
            { nl: "Zij luisterden naar niemand en gingen door.", en: "They listened to nobody and carried on.", tags: ["niemand"], visuals: ["👥","🙉","➡️"] }
          ],
          natural: [
            { nl: "Wij luisterden langer naar de klant dan gepland, dus de lunch was koud.", en: "We listened to the client longer than planned, so lunch was cold.", tags: ["dus","comparative"], visuals: ["👥","👂","🤝","🍽️","🥶"] },
            { nl: "Lars en Thomas luisterden beter dan vroeger, omdat Lotte hen een duidelijker plan gaf.", en: "Lars and Thomas listened better than before, because Lotte gave them a clearer plan.", tags: ["omdat","comparative","hen"], visuals: ["👨","👨","👂","👩","📋"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij luisterden samen met haar naar de radio.", en: "We listened to the radio together with her.", tags: ["haar"], visuals: ["👥","👂","👧","📻"] },
            { nl: "Jullie luisterden naar niemand en renden weg.", en: "You all listened to nobody and ran away.", tags: ["niemand"], visuals: ["👥","🙉","🏃"] }
          ],
          natural: [
            { nl: "Krish en Strea luisterden beter dan Hanu, want hij keek uit het raam.", en: "Krish and Strea listened better than Hanu, because he was looking out of the window.", tags: ["want","comparative"], visuals: ["👦","👧","👂","👦","🪟"] },
            { nl: "Wij luisterden naar het verhaal, hoewel het later was dan bedtijd.", en: "We listened to the story, although it was later than bedtime.", tags: ["hoewel","comparative"], visuals: ["👥","👂","📖","🌙"] }
          ]
        }
      },
      participle: {
        office: {
          simple: [
            { nl: "Heb jij al naar hem geluisterd?", en: "Have you listened to him yet?", tags: ["hem"], visuals: ["👤","👂","👨","❓"] },
            { nl: "Niemand heeft naar mijn voorstel geluisterd.", en: "Nobody listened to my proposal.", tags: ["niemand"], visuals: ["🙉","📄"] }
          ],
          natural: [
            { nl: "Thomas heeft beter geluisterd dan Lars, dus hij begreep de opdracht meteen.", en: "Thomas listened better than Lars, so he understood the task right away.", tags: ["dus","comparative"], visuals: ["👨","👂","👨","💡"] },
            { nl: "Lotte heeft langer naar de klant geluisterd, want hij had de meeste vragen.", en: "Lotte listened to the client longer, because he had the most questions.", tags: ["want","comparative"], visuals: ["👩","👂","🤝","❓"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Heb jij goed naar haar geluisterd?", en: "Did you listen to her carefully?", tags: ["haar"], visuals: ["👤","👂","👧","❓"] },
            { nl: "Niemand heeft naar de juf geluisterd.", en: "Nobody listened to the teacher.", tags: ["niemand"], visuals: ["🙉","👩‍🏫"] }
          ],
          natural: [
            { nl: "Hanu heeft het best geluisterd, want hij wist alle antwoorden van de quiz.", en: "Hanu listened best, because he knew all the answers in the quiz.", tags: ["want","comparative"], visuals: ["👦","👂","✅","❓"] },
            { nl: "Strea heeft langer naar de vogels geluisterd, omdat ze de merel wilde herkennen.", en: "Strea listened to the birds longer, because she wanted to recognise the blackbird.", tags: ["omdat","comparative"], visuals: ["👧","👂","🐦","🔍"] }
          ]
        }
      },
      perfect: {
        office: {
          simple: [
            { nl: "Ik heb de hele vergadering naar hem geluisterd.", en: "I listened to him the whole meeting.", tags: ["hem"], visuals: ["👨","📅","👂","👨"] },
            { nl: "Heeft iemand naar mijn voicemail geluisterd?", en: "Has anyone listened to my voicemail?", tags: ["iemand"], visuals: ["🙋","👂","📞","❓"] }
          ],
          natural: [
            { nl: "Wij hebben aandachtiger geluisterd dan vorige keer, omdat de spreker veel grappiger was.", en: "We listened more attentively than last time, because the speaker was much funnier.", tags: ["omdat","comparative"], visuals: ["👥","👂","🎤","😂"] },
            { nl: "Lars heeft vandaag minder naar muziek geluisterd, want het kantoor was rustiger.", en: "Lars listened to less music today, because the office was quieter.", tags: ["want","comparative"], visuals: ["👨","🎧","🏢","🤫"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik heb lang naar haar geluisterd.", en: "I listened to her for a long time.", tags: ["haar"], visuals: ["👦","👂","⏰","👧"] },
            { nl: "Heeft iemand naar mijn liedje geluisterd?", en: "Has anyone listened to my song?", tags: ["iemand"], visuals: ["🙋","👂","🎵","❓"] }
          ],
          natural: [
            { nl: "Krish heeft beter geluisterd dan Hanu, dus hij mag de bel luiden.", en: "Krish listened better than Hanu, so he gets to ring the bell.", tags: ["dus","comparative"], visuals: ["👦","👂","👦","🔔"] },
            { nl: "Wij hebben naar de regen geluisterd, hoewel het onweer luider was dan verwacht.", en: "We listened to the rain, although the thunder was louder than expected.", tags: ["hoewel","comparative"], visuals: ["👥","👂","🌧️","⛈️"] }
          ]
        }
      },
      pluperfect: {
        office: {
          simple: [
            { nl: "Ik had al eens naar hem geluisterd.", en: "I had listened to him once before.", tags: ["hem"], visuals: ["👨","👂","👨"] },
            { nl: "Niemand had naar de waarschuwing geluisterd.", en: "Nobody had listened to the warning.", tags: ["niemand"], visuals: ["🙉","⚠️"] }
          ],
          natural: [
            { nl: "Thomas had beter geluisterd dan Lars, dus hij wist precies wat de klant wilde.", en: "Thomas had listened better than Lars, so he knew exactly what the client wanted.", tags: ["dus","comparative"], visuals: ["👨","👂","👨","🤝","🎯"] },
            { nl: "Lotte had langer geluisterd dan gepland, omdat het verhaal van de klant boeiender was.", en: "Lotte had listened longer than planned, because the client's story was more engaging.", tags: ["omdat","comparative"], visuals: ["👩","👂","⏰","🤝","📖"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Strea had goed naar hem geluisterd.", en: "Strea had listened to him carefully.", tags: ["hem"], visuals: ["👧","👂","👦"] },
            { nl: "Niemand had naar de raad van oma geluisterd.", en: "Nobody had listened to grandma's advice.", tags: ["niemand"], visuals: ["🙉","👵","💬"] }
          ],
          natural: [
            { nl: "Hanu had langer geluisterd dan Krish, maar hij was het verhaal toch vergeten.", en: "Hanu had listened longer than Krish, but he had still forgotten the story.", tags: ["maar","comparative"], visuals: ["👦","👂","👦","📖","❓"] },
            { nl: "Krish had het best geluisterd, want hij kon het hele liedje meezingen.", en: "Krish had listened best, because he could sing along to the whole song.", tags: ["want","comparative"], visuals: ["👦","👂","🎵","🎤"] }
          ]
        }
      },
      future: {
        office: {
          simple: [
            { nl: "Ik zal morgen goed naar haar luisteren.", en: "I will listen to her carefully tomorrow.", tags: ["haar"], visuals: ["👨","📅","👂","👩"] },
            { nl: "Zal iemand naar mijn idee luisteren?", en: "Will anyone listen to my idea?", tags: ["iemand"], visuals: ["🙋","👂","💡","❓"] }
          ],
          natural: [
            { nl: "Wij zullen beter naar de klant luisteren, omdat de vorige demo slechter ging dan gehoopt.", en: "We will listen to the client better, because the previous demo went worse than hoped.", tags: ["omdat","comparative"], visuals: ["👥","👂","🤝","💻","📉"] },
            { nl: "Thomas zal vaker naar Lotte luisteren, want zij heeft meer ervaring dan hij.", en: "Thomas will listen to Lotte more often, because she has more experience than him.", tags: ["want","comparative"], visuals: ["👨","👂","👩","🎓"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zal vanavond naar hem luisteren.", en: "I will listen to him tonight.", tags: ["hem"], visuals: ["👧","🌙","👂","👦"] },
            { nl: "Zal iemand naar mijn liedje luisteren?", en: "Will anyone listen to my song?", tags: ["iemand"], visuals: ["🙋","👂","🎵","❓"] }
          ],
          natural: [
            { nl: "Krish zal beter luisteren dan gisteren, want hij wil een sticker van de juf.", en: "Krish will listen better than yesterday, because he wants a sticker from the teacher.", tags: ["want","comparative"], visuals: ["👦","👂","⭐","👩‍🏫"] },
            { nl: "Wij zullen langer naar het verhaal luisteren, omdat het spannender wordt dan ooit.", en: "We will listen to the story longer, because it is getting more exciting than ever.", tags: ["omdat","comparative"], visuals: ["👥","👂","📖","✨"] }
          ]
        }
      },
      conditional: {
        office: {
          simple: [
            { nl: "Ik zou graag naar hem luisteren.", en: "I would like to listen to him.", tags: ["hem"], visuals: ["👨","👂","👨"] },
            { nl: "Zou iemand naar mijn presentatie willen luisteren?", en: "Would anyone want to listen to my presentation?", tags: ["iemand"], visuals: ["🙋","👂","📊","❓"] }
          ],
          natural: [
            { nl: "Ik zou vaker naar podcasts luisteren, maar mijn treinrit is korter dan vroeger.", en: "I would listen to podcasts more often, but my train ride is shorter than before.", tags: ["maar","comparative"], visuals: ["👨","🎧","🚆","⏱️"] },
            { nl: "Lars zou beter luisteren, omdat de klant belangrijker is dan zijn mails.", en: "Lars would listen better, because the client is more important than his emails.", tags: ["omdat","comparative"], visuals: ["👨","👂","🤝","📧"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zou graag naar haar luisteren.", en: "I would like to listen to her.", tags: ["haar"], visuals: ["👦","👂","👧"] },
            { nl: "Hanu zou nooit naar iemand luisteren tijdens het voetbal.", en: "Hanu would never listen to anyone during football.", tags: ["iemand"], visuals: ["👦","🙉","⚽"] }
          ],
          natural: [
            { nl: "Strea zou langer naar de zee luisteren, want ze vindt het rustiger dan muziek.", en: "Strea would listen to the sea longer, because she finds it calmer than music.", tags: ["want","comparative"], visuals: ["👧","👂","🌊","🎵"] },
            { nl: "Krish zou beter luisteren, maar Hanu maakt altijd de grappigste geluiden.", en: "Krish would listen better, but Hanu always makes the funniest noises.", tags: ["maar","comparative"], visuals: ["👦","👂","👦","😂"] }
          ]
        }
      },
      imperative: {
        office: {
          simple: [
            { nl: "Luister even naar hem, hij heeft een idee!", en: "Listen to him for a moment, he has an idea!", tags: ["hem"], visuals: ["👂","👨","💡"] },
            { nl: "Luister niet naar iemand die alles beter weet!", en: "Don't listen to someone who always knows better!", tags: ["iemand"], visuals: ["🙉","🙋","🤓"] }
          ],
          natural: [
            { nl: "Luister beter naar de klant, want hij weet meer dan je denkt.", en: "Listen to the client more carefully, because he knows more than you think.", tags: ["want","comparative"], visuals: ["👂","🤝","🧠"] },
            { nl: "Luister liever naar rustige muziek, omdat je dan sneller kunt werken.", en: "Better listen to calm music, because then you can work faster.", tags: ["omdat","comparative"], visuals: ["🎧","🎵","💻","⚡"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Luister naar haar, Krish, ze vertelt iets!", en: "Listen to her, Krish, she is telling something!", tags: ["haar"], visuals: ["👂","👧","👦","💬"] },
            { nl: "Luister, ik hoor iets in de tuin!", en: "Listen, I hear something in the garden!", tags: ["iets"], visuals: ["👂","❓","🌷"] }
          ],
          natural: [
            { nl: "Luister beter naar de juf, Hanu, want het verhaal is bijna voorbij.", en: "Listen to the teacher more carefully, Hanu, because the story is almost over.", tags: ["want","comparative"], visuals: ["👂","👩‍🏫","👦","📖"] },
            { nl: "Luister stiller naar de vogels, omdat ze anders sneller wegvliegen.", en: "Listen to the birds more quietly, because otherwise they fly away faster.", tags: ["omdat","comparative"], visuals: ["🤫","👂","🐦","💨"] }
          ]
        }
      },
      passive_pres: {
        office: {
          simple: [
            { nl: "Er wordt in de vergadering eindelijk naar hem geluisterd.", en: "In the meeting people finally listen to him.", tags: ["hem"], visuals: ["📅","👂","👨"] },
            { nl: "Er wordt naar niemand anders geluisterd.", en: "Nobody else is listened to.", tags: ["niemand"], visuals: ["🙉","👥"] }
          ],
          natural: [
            { nl: "Er wordt beter naar Lotte geluisterd dan vroeger, want zij leidt nu het team.", en: "People listen to Lotte better than before, because she leads the team now.", tags: ["want","comparative"], visuals: ["👂","👩","👥"] },
            { nl: "Er wordt minder naar de radio geluisterd, omdat iedereen liever podcasts kiest.", en: "Less radio is listened to, because everyone prefers podcasts.", tags: ["omdat","comparative","iedereen"], visuals: ["📻","👥","🎧"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Er wordt aandachtig naar haar geluisterd.", en: "She is being listened to attentively.", tags: ["haar"], visuals: ["👂","👧"] },
            { nl: "Er wordt naar iets in de tuin geluisterd.", en: "Something in the garden is being listened to.", tags: ["iets"], visuals: ["👂","🌷","❓"] }
          ],
          natural: [
            { nl: "Er wordt beter naar de juf geluisterd dan gisteren, want ze vertelt over piraten.", en: "The teacher is listened to better than yesterday, because she is talking about pirates.", tags: ["want","comparative"], visuals: ["👂","👩‍🏫","🏴‍☠️"] },
            { nl: "Er wordt langer naar oma geluisterd, omdat zij de grappigste verhalen kent.", en: "Grandma is listened to longer, because she knows the funniest stories.", tags: ["omdat","comparative"], visuals: ["👂","👵","😂","📖"] }
          ]
        }
      },
      passive_past: {
        office: {
          simple: [
            { nl: "Er werd lang naar hem geluisterd.", en: "He was listened to for a long time.", tags: ["hem"], visuals: ["👂","⏰","👨"] },
            { nl: "Er werd naar niemand geluisterd tijdens de crisis.", en: "Nobody was listened to during the crisis.", tags: ["niemand"], visuals: ["🙉","🚨"] }
          ],
          natural: [
            { nl: "Er werd aandachtiger geluisterd dan vorige keer, omdat de spreker uit Silicon Valley kwam.", en: "People listened more attentively than last time, because the speaker came from Silicon Valley.", tags: ["omdat","comparative"], visuals: ["👂","🎤","🇺🇸"] },
            { nl: "Er werd langer naar de klant geluisterd, maar zijn probleem bleef moeilijker dan gedacht.", en: "The client was listened to longer, but his problem remained harder than expected.", tags: ["maar","comparative"], visuals: ["👂","🤝","⏰","🧩"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Er werd stil naar haar geluisterd.", en: "She was listened to in silence.", tags: ["haar"], visuals: ["🤫","👂","👧"] },
            { nl: "Er werd naar iets op het dak geluisterd.", en: "Something on the roof was being listened to.", tags: ["iets"], visuals: ["👂","🏠","❓"] }
          ],
          natural: [
            { nl: "Er werd het langst naar Hanu geluisterd, want zijn verhaal was het spannendst.", en: "Hanu was listened to the longest, because his story was the most exciting.", tags: ["want","comparative"], visuals: ["👂","👦","📖","✨"] },
            { nl: "Er werd beter geluisterd dan gisteren, omdat de juf een nieuw boek had.", en: "People listened better than yesterday, because the teacher had a new book.", tags: ["omdat","comparative"], visuals: ["👂","👩‍🏫","📕","🆕"] }
          ]
        }
      }
    }
  }
]);
