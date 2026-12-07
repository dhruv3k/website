// newverbs_2.js: NEW verbs for categories "Giving & Getting" and "Learning & Doing".
// Shape identical to existing verbs in index.html (+ 5 new columns).
window.NEW_VERBS = (window.NEW_VERBS || []).concat([
  // ============================== KOPEN ==============================
  {
    cat: "Giving & Getting", en: "to buy", nl: "kopen", emoji: "🛍️",
    ik: "koop", jij: "koopt", hij: "koopt", pastIk: "kocht", pastRest: "kochten",
    participle: "gekocht", aux: "hebben", pp: "wordt gekocht", pp2: "werd gekocht",
    sentences: {
      infinitive: {
        office: {
          simple: [
            { nl: "Wij kopen vandaag iets voor Lottes verjaardag.", en: "We are buying something for Lotte's birthday today.", tags: ["iets"], visuals: ["👥","📅","🎁","👩"] },
            { nl: "Zij kopen nooit iets in de kantine.", en: "They never buy anything in the canteen.", tags: ["iets"], visuals: ["👥","🛒","🍽️"] }
          ],
          natural: [
            { nl: "Wij kopen liever goedkopere stoelen, maar Lotte wil de beste voor haar team.", en: "We prefer to buy cheaper chairs, but Lotte wants the best for her team.", tags: ["maar","comparative"], visuals: ["👥","🪑","💶","👩"] },
            { nl: "Zij kopen de laptops in Antwerpen, omdat ze daar goedkoper zijn dan in Brussel.", en: "They buy the laptops in Antwerp, because they are cheaper there than in Brussels.", tags: ["omdat","comparative"], visuals: ["👥","💻","🏙️","💶"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij kopen iets lekkers bij de bakker.", en: "We buy something tasty at the baker's.", tags: ["iets"], visuals: ["👥","🥐","🏪"] },
            { nl: "Krish en Strea kopen niets in de winkel.", en: "Krish and Strea buy nothing in the shop.", tags: ["niets"], visuals: ["👦","👧","🏪"] }
          ],
          natural: [
            { nl: "Krish en Hanu kopen een grotere bal, want de oude is helemaal plat.", en: "Krish and Hanu buy a bigger ball, because the old one is completely flat.", tags: ["want","comparative"], visuals: ["👦","👦","⚽","😕"] },
            { nl: "Wij kopen de snoepjes bij de bakker, omdat ze daar het lekkerst zijn.", en: "We buy the sweets at the baker's, because they are tastiest there.", tags: ["omdat","comparative"], visuals: ["👥","🍬","🏪","😋"] }
          ]
        }
      },
      ik_pres: {
        office: {
          simple: [
            { nl: "Ik koop iets te eten voor de vergadering.", en: "I am buying something to eat for the meeting.", tags: ["iets"], visuals: ["🧑","🥪","📊"] },
            { nl: "Ik koop hem een koffie in de kantine.", en: "I buy him a coffee in the canteen.", tags: ["hem"], visuals: ["🧑","👨","☕","🍽️"] }
          ],
          natural: [
            { nl: "Ik koop mijn treinticket online, want dat is sneller dan aan het loket.", en: "I buy my train ticket online, because that is faster than at the counter.", tags: ["want","comparative"], visuals: ["🧑","🎫","💻","⚡"] },
            { nl: "Ik koop een nieuwe muis, omdat de oude veel trager reageert dan vroeger.", en: "I am buying a new mouse, because the old one reacts much slower than before.", tags: ["omdat","comparative"], visuals: ["🧑","🖱️","🐢"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik koop iets voor mama op de markt.", en: "I buy something for mum at the market.", tags: ["iets"], visuals: ["👦","🎁","👩","🧺"] },
            { nl: "Ik koop haar een ijsje met aardbeien.", en: "I buy her an ice cream with strawberries.", tags: ["haar"], visuals: ["👦","👧","🍦","🍓"] }
          ],
          natural: [
            { nl: "Ik koop het grootste ijsje, maar ik deel het met Strea en Hanu.", en: "I buy the biggest ice cream, but I share it with Strea and Hanu.", tags: ["maar","comparative"], visuals: ["👦","🍦","👧","👦"] },
            { nl: "Ik koop een dikker schrift, want in het oude is geen plaats meer.", en: "I am buying a thicker notebook, because there is no room left in the old one.", tags: ["want","comparative"], visuals: ["👦","📓","📝"] }
          ]
        }
      },
      jij_pres: {
        office: {
          simple: [
            { nl: "Koop jij iets voor de lunch vandaag?", en: "Are you buying something for lunch today?", tags: ["iets"], visuals: ["👤","🥪","📅","❓"] },
            { nl: "Jij koopt hem toch een verjaardagskaart?", en: "You are buying him a birthday card, right?", tags: ["hem","toch"], visuals: ["👤","👨","💌","❓"] }
          ],
          natural: [
            { nl: "Jij koopt de tickets, want jij vindt altijd de goedkoopste vluchten.", en: "You buy the tickets, because you always find the cheapest flights.", tags: ["want","comparative"], visuals: ["👤","🎫","💶","✈️"] },
            { nl: "Koop jij je lunch in de stad, hoewel de kantine veel goedkoper is?", en: "Do you buy your lunch in town, although the canteen is much cheaper?", tags: ["hoewel","comparative"], visuals: ["👤","🥪","🏙️","🍽️","💶"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Koop jij iets bij de ijskar?", en: "Are you buying something at the ice cream cart?", tags: ["iets"], visuals: ["👤","🍦","❓"] },
            { nl: "Jij koopt haar een mooi boek.", en: "You buy her a nice book.", tags: ["haar"], visuals: ["👤","👧","📖"] }
          ],
          natural: [
            { nl: "Jij koopt de blauwe ballon, want die is groter dan de rode.", en: "You buy the blue balloon, because it is bigger than the red one.", tags: ["want","comparative"], visuals: ["👤","🎈","🔵","🔴"] },
            { nl: "Koop jij snoep, hoewel fruit veel gezonder is volgens de juf?", en: "Do you buy sweets, although fruit is much healthier according to the teacher?", tags: ["hoewel","comparative"], visuals: ["👤","🍬","🍎","👩‍🏫","❓"] }
          ]
        }
      },
      hij_pres: {
        office: {
          simple: [
            { nl: "Lars koopt iets lekkers voor het hele team.", en: "Lars buys something tasty for the whole team.", tags: ["iets"], visuals: ["👨","🍰","👥"] },
            { nl: "Lotte koopt hem een nieuw toetsenbord.", en: "Lotte buys him a new keyboard.", tags: ["hem"], visuals: ["👩","👨","⌨️"] }
          ],
          natural: [
            { nl: "Thomas koopt een kleinere laptop, omdat hij elke dag met de trein reist.", en: "Thomas buys a smaller laptop, because he travels by train every day.", tags: ["omdat","comparative"], visuals: ["👨","💻","🚆"] },
            { nl: "Lotte koopt de duurste koffiemachine, maar het team drinkt toch liever thee.", en: "Lotte buys the most expensive coffee machine, but the team still prefers tea.", tags: ["maar","toch","comparative"], visuals: ["👩","☕","👥","🍵"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Hanu koopt iets voor zijn vriendjes.", en: "Hanu buys something for his friends.", tags: ["iets"], visuals: ["👦","🎁","👥"] },
            { nl: "Strea koopt hem een stripboek op de markt.", en: "Strea buys him a comic book at the market.", tags: ["hem"], visuals: ["👧","👦","📚","🧺"] }
          ],
          natural: [
            { nl: "Krish koopt een grotere vlieger, want de wind is vandaag sterker dan gisteren.", en: "Krish buys a bigger kite, because the wind is stronger today than yesterday.", tags: ["want","comparative"], visuals: ["👦","🪁","💨"] },
            { nl: "Strea koopt appels bij de boer, omdat ze daar verser zijn dan in de winkel.", en: "Strea buys apples from the farmer, because they are fresher there than in the shop.", tags: ["omdat","comparative"], visuals: ["👧","🍎","👨‍🌾","🏪"] }
          ]
        }
      },
      ik_past: {
        office: {
          simple: [
            { nl: "Ik kocht gisteren iets voor de nieuwe collega.", en: "Yesterday I bought something for the new colleague.", tags: ["iets"], visuals: ["🧑","📅","🎁","👤"] },
            { nl: "Ik kocht hem een broodje in de kantine.", en: "I bought him a sandwich in the canteen.", tags: ["hem"], visuals: ["🧑","👨","🥪","🍽️"] }
          ],
          natural: [
            { nl: "Ik kocht een goedkopere monitor, maar de kwaliteit was slechter dan verwacht.", en: "I bought a cheaper monitor, but the quality was worse than expected.", tags: ["maar","comparative"], visuals: ["🧑","🖥️","💶","👎"] },
            { nl: "Ik kocht mijn abonnement online, omdat het daar veel sneller ging.", en: "I bought my subscription online, because it went much faster there.", tags: ["omdat","comparative"], visuals: ["🧑","🎫","💻","⚡"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik kocht iets lekkers bij de bakker.", en: "I bought something tasty at the baker's.", tags: ["iets"], visuals: ["👦","🥐","🏪"] },
            { nl: "Ik kocht haar een roze haarspeld.", en: "I bought her a pink hair clip.", tags: ["haar"], visuals: ["👦","👧","🎀"] }
          ],
          natural: [
            { nl: "Ik kocht de grootste watermeloen, want Hanu had heel veel dorst.", en: "I bought the biggest watermelon, because Hanu was very thirsty.", tags: ["want","comparative"], visuals: ["👦","🍉","👦","💧"] },
            { nl: "Ik kocht een nieuwe fietsbel, omdat de oude veel stiller klonk.", en: "I bought a new bicycle bell, because the old one sounded much quieter.", tags: ["omdat","comparative"], visuals: ["👦","🚲","🔔"] }
          ]
        }
      },
      rest_past: {
        office: {
          simple: [
            { nl: "Wij kochten iets voor Lottes afscheidsfeest.", en: "We bought something for Lotte's farewell party.", tags: ["iets"], visuals: ["👥","🎁","👩","🎉"] },
            { nl: "Zij kochten niets op de beurs in Brussel.", en: "They bought nothing at the trade fair in Brussels.", tags: ["niets"], visuals: ["👥","🏢","🏙️"] }
          ],
          natural: [
            { nl: "Wij kochten de nieuwste software, hoewel de oude versie veel goedkoper was.", en: "We bought the newest software, although the old version was much cheaper.", tags: ["hoewel","comparative"], visuals: ["👥","💿","💶"] },
            { nl: "Lars en Thomas kochten meer koffie, want de vergadering duurde langer dan gepland.", en: "Lars and Thomas bought more coffee, because the meeting lasted longer than planned.", tags: ["want","comparative"], visuals: ["👨","👨","☕","📊","⏰"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij kochten iets voor de juf.", en: "We bought something for the teacher.", tags: ["iets"], visuals: ["👥","🎁","👩‍🏫"] },
            { nl: "Krish en Strea kochten hem een ballon.", en: "Krish and Strea bought him a balloon.", tags: ["hem"], visuals: ["👦","👧","👦","🎈"] }
          ],
          natural: [
            { nl: "Zij kochten de dikste wafels op de kermis, maar Hanu at er het meest.", en: "They bought the thickest waffles at the fair, but Hanu ate the most of them.", tags: ["maar","comparative"], visuals: ["👥","🧇","🎡","👦"] },
            { nl: "Jullie kochten zaadjes voor de tuin, omdat de tomaten vorig jaar kleiner waren.", en: "You all bought seeds for the garden, because the tomatoes were smaller last year.", tags: ["omdat","comparative"], visuals: ["👥","🌱","🍅"] }
          ]
        }
      },
      participle: {
        office: {
          simple: [
            { nl: "Wij hebben iets nieuws gekocht voor het kantoor.", en: "We have bought something new for the office.", tags: ["iets"], visuals: ["👥","🆕","🏢"] },
            { nl: "Zij hebben hem een nieuwe stoel gekocht.", en: "They have bought him a new chair.", tags: ["hem"], visuals: ["👥","👨","🪑"] }
          ],
          natural: [
            { nl: "De gekochte laptops zijn sneller dan de oude, dus Thomas is heel tevreden.", en: "The purchased laptops are faster than the old ones, so Thomas is very satisfied.", tags: ["dus","comparative"], visuals: ["💻","⚡","👨","😊"] },
            { nl: "Lars en Lotte hebben een groter scherm gekocht, want zij werken veel met grafieken.", en: "Lars and Lotte have bought a bigger screen, because they work a lot with charts.", tags: ["want","comparative"], visuals: ["👨","👩","🖥️","📈"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Jullie hebben iets moois gekocht voor oma.", en: "You all have bought something pretty for grandma.", tags: ["iets"], visuals: ["👥","🎁","👵"] },
            { nl: "Wij hebben haar een kleurboek gekocht.", en: "We have bought her a colouring book.", tags: ["haar"], visuals: ["👥","👧","📒"] }
          ],
          natural: [
            { nl: "Het gekochte zwembadje is groter dan het oude, dus Hanu past er nu in.", en: "The paddling pool we bought is bigger than the old one, so Hanu fits in it now.", tags: ["dus","comparative"], visuals: ["💦","👦","😊"] },
            { nl: "Krish en Strea hebben het mooiste kaartje gekocht, omdat oma morgen jarig is.", en: "Krish and Strea have bought the prettiest card, because grandma has her birthday tomorrow.", tags: ["omdat","comparative"], visuals: ["👦","👧","💌","👵","🎂"] }
          ]
        }
      },
      perfect: {
        office: {
          simple: [
            { nl: "Ik heb iets gekocht voor de koffiehoek.", en: "I have bought something for the coffee corner.", tags: ["iets"], visuals: ["🧑","🛒","☕"] },
            { nl: "Lotte heeft hem een bureauplant gekocht.", en: "Lotte has bought him a desk plant.", tags: ["hem"], visuals: ["👩","👨","🪴"] }
          ],
          natural: [
            { nl: "Thomas heeft een duurdere bureaustoel gekocht, omdat zijn rug steeds meer pijn deed.", en: "Thomas has bought a more expensive desk chair, because his back hurt more and more.", tags: ["omdat","comparative"], visuals: ["👨","🪑","💶","😣"] },
            { nl: "Heb jij de tickets al gekocht, want morgen worden ze nog duurder?", en: "Have you already bought the tickets, because tomorrow they get even more expensive?", tags: ["want","comparative"], visuals: ["👤","🎫","📅","💶","❓"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik heb niets gekocht op de rommelmarkt.", en: "I have bought nothing at the flea market.", tags: ["niets"], visuals: ["👦","🧺"] },
            { nl: "Strea heeft hem een speelgoedauto gekocht.", en: "Strea has bought him a toy car.", tags: ["hem"], visuals: ["👧","👦","🚗"] }
          ],
          natural: [
            { nl: "Hanu heeft de grootste pompoen gekocht, want hij wil een lantaarn maken.", en: "Hanu has bought the biggest pumpkin, because he wants to make a lantern.", tags: ["want","comparative"], visuals: ["👦","🎃","🏮"] },
            { nl: "Heb jij nieuwe laarzen gekocht, omdat de oude kleiner zijn dan je voeten?", en: "Have you bought new boots, because the old ones are smaller than your feet?", tags: ["omdat","comparative"], visuals: ["👤","👢","🦶","❓"] }
          ]
        }
      },
      pluperfect: {
        office: {
          simple: [
            { nl: "Ik had al iets gekocht voor Lars.", en: "I had already bought something for Lars.", tags: ["iets"], visuals: ["🧑","🎁","👨"] },
            { nl: "Lotte had hem die laptop al gekocht.", en: "Lotte had already bought him that laptop.", tags: ["hem"], visuals: ["👩","👨","💻"] }
          ],
          natural: [
            { nl: "Wij hadden de tickets eerder gekocht, dus wij betaalden veel minder dan Thomas.", en: "We had bought the tickets earlier, so we paid much less than Thomas.", tags: ["dus","comparative"], visuals: ["👥","🎫","💶","👨"] },
            { nl: "Lars had de goedkoopste printer gekocht, maar die ging al na een week kapot.", en: "Lars had bought the cheapest printer, but it broke after just one week.", tags: ["maar","comparative"], visuals: ["👨","🖨️","📅","💥"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Strea had iets lekkers gekocht voor ons.", en: "Strea had bought something tasty for us.", tags: ["iets","ons"], visuals: ["👧","🍪","👥"] },
            { nl: "Ik had niets gekocht op de kermis.", en: "I had bought nothing at the fair.", tags: ["niets"], visuals: ["👦","🎡"] }
          ],
          natural: [
            { nl: "Krish had de grootste suikerspin gekocht, maar Hanu at hem sneller op.", en: "Krish had bought the biggest candyfloss, but Hanu ate it up faster.", tags: ["maar","comparative","hem"], visuals: ["👦","🍭","👦","⚡"] },
            { nl: "Wij hadden extra brood gekocht, omdat er meer eendjes in de vijver zwommen.", en: "We had bought extra bread, because there were more ducklings swimming in the pond.", tags: ["omdat","comparative"], visuals: ["👥","🍞","🦆"] }
          ]
        }
      },
      future: {
        office: {
          simple: [
            { nl: "Ik zal morgen iets kopen voor de lunch.", en: "I will buy something for lunch tomorrow.", tags: ["iets"], visuals: ["🧑","📅","🥪"] },
            { nl: "Lotte zal hem een nieuwe telefoon kopen.", en: "Lotte will buy him a new phone.", tags: ["hem"], visuals: ["👩","👨","📱"] }
          ],
          natural: [
            { nl: "Wij zullen een groter kantoor kopen, want het team groeit sneller dan verwacht.", en: "We will buy a bigger office, because the team is growing faster than expected.", tags: ["want","comparative"], visuals: ["👥","🏢","📈"] },
            { nl: "Thomas zal de goedkoopste kabels kopen, hoewel Lars betere kwaliteit wil.", en: "Thomas will buy the cheapest cables, although Lars wants better quality.", tags: ["hoewel","comparative"], visuals: ["👨","🔌","💶","👨"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zal iets kopen voor jouw verjaardag.", en: "I will buy something for your birthday.", tags: ["iets"], visuals: ["👦","🎁","🎂"] },
            { nl: "Mama zal haar een nieuwe fiets kopen.", en: "Mum will buy her a new bike.", tags: ["haar"], visuals: ["👩","👧","🚲"] }
          ],
          natural: [
            { nl: "Hanu zal de sterkste vlieger kopen, omdat het op het strand harder waait.", en: "Hanu will buy the strongest kite, because the wind blows harder on the beach.", tags: ["omdat","comparative"], visuals: ["👦","🪁","🏖️","💨"] },
            { nl: "Wij zullen meer snoep kopen, maar de juf wil liever fruit in de klas.", en: "We will buy more sweets, but the teacher prefers fruit in the classroom.", tags: ["maar","comparative"], visuals: ["👥","🍬","👩‍🏫","🍎"] }
          ]
        }
      },
      conditional: {
        office: {
          simple: [
            { nl: "Ik zou iets anders kopen voor het team.", en: "I would buy something else for the team.", tags: ["iets"], visuals: ["🧑","🛒","👥"] },
            { nl: "Lars zou haar nooit zo'n duur cadeau kopen.", en: "Lars would never buy her such an expensive present.", tags: ["haar"], visuals: ["👨","👩","🎁","💶"] }
          ],
          natural: [
            { nl: "Ik zou een snellere laptop kopen, maar het budget is dit jaar kleiner.", en: "I would buy a faster laptop, but the budget is smaller this year.", tags: ["maar","comparative"], visuals: ["🧑","💻","⚡","💶"] },
            { nl: "Lotte zou de tickets nu kopen, omdat ze later altijd duurder worden.", en: "Lotte would buy the tickets now, because they always get more expensive later.", tags: ["omdat","comparative"], visuals: ["👩","🎫","⏰","💶"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zou iets kopen voor de hond.", en: "I would buy something for the dog.", tags: ["iets"], visuals: ["👦","🦴","🐶"] },
            { nl: "Strea zou hem een grappige muts kopen.", en: "Strea would buy him a funny hat.", tags: ["hem"], visuals: ["👧","👦","🧢"] }
          ],
          natural: [
            { nl: "Krish zou de grootste taart kopen, want hij wil iedereen uitnodigen.", en: "Krish would buy the biggest cake, because he wants to invite everyone.", tags: ["want","comparative"], visuals: ["👦","🎂","👥"] },
            { nl: "Wij zouden een kleinere tent kopen, omdat die makkelijker op te zetten is.", en: "We would buy a smaller tent, because it is easier to put up.", tags: ["omdat","comparative"], visuals: ["👥","⛺","👍"] }
          ]
        }
      },
      imperative: {
        office: {
          simple: [
            { nl: "Koop iets lekkers voor de vergadering!", en: "Buy something tasty for the meeting!", tags: ["iets"], visuals: ["🛒","🍪","📊"] },
            { nl: "Koop hem een kaartje voor zijn verjaardag.", en: "Buy him a card for his birthday.", tags: ["hem"], visuals: ["🛒","👨","💌","🎂"] }
          ],
          natural: [
            { nl: "Koop het goedkoopste ticket, want de trein naar Brussel is toch even snel.", en: "Buy the cheapest ticket, because the train to Brussels is just as fast anyway.", tags: ["want","toch","comparative"], visuals: ["🎫","💶","🚆","🏙️"] },
            { nl: "Koop de koffie in Gent, omdat die daar veel lekkerder is dan hier.", en: "Buy the coffee in Ghent, because it is much tastier there than here.", tags: ["omdat","comparative"], visuals: ["☕","🏙️","😋"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Koop niets zonder het aan mama te vragen!", en: "Don't buy anything without asking mum!", tags: ["niets"], visuals: ["🛒","👩","❓"] },
            { nl: "Koop haar een mooi bosje bloemen!", en: "Buy her a nice bunch of flowers!", tags: ["haar"], visuals: ["🛒","👧","💐"] }
          ],
          natural: [
            { nl: "Koop de grootste zak chips, want Hanu komt straks ook mee picknicken.", en: "Buy the biggest bag of crisps, because Hanu is coming to the picnic later too.", tags: ["want","comparative"], visuals: ["🛒","🥔","👦","🧺"] },
            { nl: "Koop de rijpste bananen, omdat die het zoetst smaken in de pannenkoeken.", en: "Buy the ripest bananas, because they taste sweetest in the pancakes.", tags: ["omdat","comparative"], visuals: ["🛒","🍌","🥞"] }
          ]
        }
      },
      passive_pres: {
        office: {
          simple: [
            { nl: "Er wordt iets nieuws gekocht voor het kantoor.", en: "Something new is being bought for the office.", tags: ["iets"], visuals: ["🛒","🆕","🏢"] },
            { nl: "Het nieuwe meubilair wordt voor ons gekocht.", en: "The new furniture is being bought for us.", tags: ["ons"], visuals: ["🪑","🛒","👥"] }
          ],
          natural: [
            { nl: "Er worden meer schermen gekocht, omdat het team in Antwerpen groter wordt.", en: "More screens are being bought, because the team in Antwerp is getting bigger.", tags: ["omdat","comparative"], visuals: ["🖥️","🛒","👥","🏙️"] },
            { nl: "De koffie wordt nu online gekocht, want dat is goedkoper dan in de winkel.", en: "The coffee is now bought online, because that is cheaper than in the shop.", tags: ["want","comparative"], visuals: ["☕","💻","💶","🏪"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Er wordt iets lekkers gekocht voor het feest.", en: "Something tasty is being bought for the party.", tags: ["iets"], visuals: ["🛒","🍰","🎉"] },
            { nl: "Het cadeau wordt door hem gekocht.", en: "The present is being bought by him.", tags: ["hem"], visuals: ["🎁","🛒","👦"] }
          ],
          natural: [
            { nl: "Er worden meer ballen gekocht, want de speelplaats is groter dan vorig jaar.", en: "More balls are being bought, because the playground is bigger than last year.", tags: ["want","comparative"], visuals: ["⚽","🛒","🏫"] },
            { nl: "De taart wordt bij de bakker gekocht, omdat die het lekkerst bakt.", en: "The cake is bought at the baker's, because he bakes the tastiest.", tags: ["omdat","comparative"], visuals: ["🎂","🛒","🏪","😋"] }
          ]
        }
      },
      passive_past: {
        office: {
          simple: [
            { nl: "Er werd gisteren iets duurs gekocht.", en: "Something expensive was bought yesterday.", tags: ["iets"], visuals: ["🛒","📅","💶"] },
            { nl: "Die printer werd door niemand gekocht.", en: "That printer was bought by nobody.", tags: ["niemand"], visuals: ["🖨️","🛒"] }
          ],
          natural: [
            { nl: "De software werd vorig jaar gekocht, maar nu is er al een betere versie.", en: "The software was bought last year, but now there is already a better version.", tags: ["maar","comparative"], visuals: ["💿","📅","🆕"] },
            { nl: "Er werden meer stoelen gekocht, omdat het team in Gent sneller groeide.", en: "More chairs were bought, because the team in Ghent was growing faster.", tags: ["omdat","comparative"], visuals: ["🪑","🛒","👥","📈"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Er werd iets moois gekocht voor de juf.", en: "Something pretty was bought for the teacher.", tags: ["iets"], visuals: ["🛒","🎁","👩‍🏫"] },
            { nl: "Het snoep werd door niemand gekocht.", en: "The sweets were bought by nobody.", tags: ["niemand"], visuals: ["🍬","🛒"] }
          ],
          natural: [
            { nl: "De fiets werd op de markt gekocht, want daar was hij het goedkoopst.", en: "The bike was bought at the market, because it was cheapest there.", tags: ["want","comparative"], visuals: ["🚲","🧺","💶"] },
            { nl: "Er werden meer potloden gekocht, omdat de klas groter was dan vorig jaar.", en: "More pencils were bought, because the class was bigger than last year.", tags: ["omdat","comparative"], visuals: ["✏️","🛒","🏫"] }
          ]
        }
      }
    }
  },
  // ============================== BETALEN ==============================
  {
    cat: "Giving & Getting", en: "to pay", nl: "betalen", emoji: "💳",
    ik: "betaal", jij: "betaalt", hij: "betaalt", pastIk: "betaalde", pastRest: "betaalden",
    participle: "betaald", aux: "hebben", pp: "wordt betaald", pp2: "werd betaald",
    sentences: {
      infinitive: {
        office: {
          simple: [
            { nl: "Wij betalen iets extra voor de snelle levering.", en: "We pay something extra for the fast delivery.", tags: ["iets"], visuals: ["👥","💶","🚚"] },
            { nl: "Jullie betalen hem morgen voor het werk.", en: "You all pay him tomorrow for the work.", tags: ["hem"], visuals: ["👥","👨","📅","💼"] }
          ],
          natural: [
            { nl: "Wij betalen liever met de kaart, want dat gaat sneller dan met cash.", en: "We prefer to pay by card, because that is faster than with cash.", tags: ["want","comparative"], visuals: ["👥","💳","⚡","💶"] },
            { nl: "Zij betalen meer huur in Brussel, maar hun kantoor is ook veel groter.", en: "They pay more rent in Brussels, but their office is also much bigger.", tags: ["maar","comparative"], visuals: ["👥","💶","🏙️","🏢"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij betalen niets voor de speeltuin.", en: "We pay nothing for the playground.", tags: ["niets"], visuals: ["👥","🛝"] },
            { nl: "Krish en Strea betalen iets voor de schoolreis.", en: "Krish and Strea pay something for the school trip.", tags: ["iets"], visuals: ["👦","👧","💶","🚌"] }
          ],
          natural: [
            { nl: "Zij betalen met muntjes, want dat is leuker dan met papiergeld.", en: "They pay with coins, because that is more fun than with paper money.", tags: ["want","comparative"], visuals: ["👥","🪙","😄"] },
            { nl: "Wij betalen minder voor de zwemles, omdat we met drie kinderen komen.", en: "We pay less for the swimming lesson, because we come with three children.", tags: ["omdat","comparative"], visuals: ["👥","💶","🏊","👦","👧"] }
          ]
        }
      },
      ik_pres: {
        office: {
          simple: [
            { nl: "Ik betaal iets voor de lunch van vandaag.", en: "I pay something for today's lunch.", tags: ["iets"], visuals: ["🧑","💶","🥪"] },
            { nl: "Ik betaal hem de koffie van vanochtend.", en: "I pay him for this morning's coffee.", tags: ["hem"], visuals: ["🧑","👨","☕"] }
          ],
          natural: [
            { nl: "Ik betaal mijn rekeningen online, omdat dat makkelijker is dan via de bank.", en: "I pay my bills online, because that is easier than through the bank.", tags: ["omdat","comparative"], visuals: ["🧑","💻","🏦"] },
            { nl: "Ik betaal de lunch vandaag, want jij betaalde vorige week al meer.", en: "I'll pay for lunch today, because you already paid more last week.", tags: ["want","comparative"], visuals: ["🧑","🥪","👤","💶"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik betaal haar met mijn zakgeld.", en: "I pay her with my pocket money.", tags: ["haar"], visuals: ["👦","👧","🪙"] },
            { nl: "Ik betaal iets voor een zakje snoep.", en: "I pay something for a bag of sweets.", tags: ["iets"], visuals: ["👦","💶","🍬"] }
          ],
          natural: [
            { nl: "Ik betaal het ijsje zelf, want ik heb meer zakgeld dan Hanu.", en: "I pay for the ice cream myself, because I have more pocket money than Hanu.", tags: ["want","comparative"], visuals: ["👦","🍦","🪙","👦"] },
            { nl: "Ik betaal met mijn spaarpot, hoewel papa liever met de kaart betaalt.", en: "I pay with my piggy bank, although dad prefers to pay by card.", tags: ["hoewel","comparative"], visuals: ["👦","🐷","👨","💳"] }
          ]
        }
      },
      jij_pres: {
        office: {
          simple: [
            { nl: "Betaal jij iets voor het cadeau van Lotte?", en: "Are you paying something towards Lotte's present?", tags: ["iets"], visuals: ["👤","💶","🎁","👩","❓"] },
            { nl: "Jij betaalt hem toch vandaag nog?", en: "You are paying him today, right?", tags: ["hem","toch"], visuals: ["👤","👨","📅","❓"] }
          ],
          natural: [
            { nl: "Betaal jij de parking, want jij parkeert altijd dichter bij het kantoor?", en: "Are you paying for parking, since you always park closer to the office?", tags: ["want","comparative"], visuals: ["👤","🅿️","🏢","❓"] },
            { nl: "Jij betaalt minder voor je trein, omdat je een jaarabonnement hebt.", en: "You pay less for your train, because you have a yearly pass.", tags: ["omdat","comparative"], visuals: ["👤","💶","🚆","🎫"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Betaal jij iets voor de cinema?", en: "Are you paying something for the cinema?", tags: ["iets"], visuals: ["👤","💶","🎬","❓"] },
            { nl: "Jij betaalt haar voor de limonade.", en: "You pay her for the lemonade.", tags: ["haar"], visuals: ["👤","👧","🍋"] }
          ],
          natural: [
            { nl: "Jij betaalt meer voor dat boek, maar het is ook veel dikker.", en: "You pay more for that book, but it is also much thicker.", tags: ["maar","comparative"], visuals: ["👤","💶","📖"] },
            { nl: "Betaal jij de frietjes, omdat je vandaag het meeste zakgeld hebt?", en: "Are you paying for the fries, because you have the most pocket money today?", tags: ["omdat","comparative"], visuals: ["👤","🍟","🪙","❓"] }
          ]
        }
      },
      hij_pres: {
        office: {
          simple: [
            { nl: "Lotte betaalt iets extra voor de catering.", en: "Lotte pays something extra for the catering.", tags: ["iets"], visuals: ["👩","💶","🍽️"] },
            { nl: "Lars betaalt haar de taxi naar het station.", en: "Lars pays for her taxi to the station.", tags: ["haar"], visuals: ["👨","👩","🚕","🚉"] }
          ],
          natural: [
            { nl: "Thomas betaalt minder huur in Gent, hoewel zijn appartement groter is dan het mijne.", en: "Thomas pays less rent in Ghent, although his flat is bigger than mine.", tags: ["hoewel","comparative"], visuals: ["👨","💶","🏙️","🏠"] },
            { nl: "Het bedrijf betaalt de treinkaart, want dat is goedkoper dan een bedrijfswagen.", en: "The company pays for the train pass, because that is cheaper than a company car.", tags: ["want","comparative"], visuals: ["🏢","🎫","💶","🚗"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Hanu betaalt niets voor de bus.", en: "Hanu pays nothing for the bus.", tags: ["niets"], visuals: ["👦","🚌"] },
            { nl: "Strea betaalt hem met twee muntjes.", en: "Strea pays him with two coins.", tags: ["hem"], visuals: ["👧","👦","🪙"] }
          ],
          natural: [
            { nl: "Krish betaalt de bakker, terwijl Strea het grootste brood uitkiest.", en: "Krish pays the baker, while Strea picks out the biggest loaf.", tags: ["terwijl","comparative"], visuals: ["👦","💶","👨‍🍳","👧","🍞"] },
            { nl: "Oma betaalt de draaimolen, want ze vindt ons lachen het allermooiste.", en: "Grandma pays for the merry-go-round, because she finds our laughter the most beautiful thing of all.", tags: ["want","comparative"], visuals: ["👵","🎠","😄"] }
          ]
        }
      },
      ik_past: {
        office: {
          simple: [
            { nl: "Ik betaalde iets te veel voor die kabel.", en: "I paid a bit too much for that cable.", tags: ["iets"], visuals: ["🧑","💶","🔌"] },
            { nl: "Ik betaalde hem gisteren voor de taxi.", en: "I paid him for the taxi yesterday.", tags: ["hem"], visuals: ["🧑","👨","📅","🚕"] }
          ],
          natural: [
            { nl: "Ik betaalde de rekening, maar Lars at veel meer dan ik.", en: "I paid the bill, but Lars ate much more than me.", tags: ["maar","comparative"], visuals: ["🧑","🧾","👨","🍽️"] },
            { nl: "Ik betaalde met de app, omdat het sneller ging dan met mijn kaart.", en: "I paid with the app, because it was faster than with my card.", tags: ["omdat","comparative"], visuals: ["🧑","📱","⚡","💳"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik betaalde iets voor een glanzende sticker.", en: "I paid something for a shiny sticker.", tags: ["iets"], visuals: ["👦","💶","⭐"] },
            { nl: "Ik betaalde haar voor het ijsje.", en: "I paid her for the ice cream.", tags: ["haar"], visuals: ["👦","👧","🍦"] }
          ],
          natural: [
            { nl: "Ik betaalde de grootste wafel, want Hanu had zijn portemonnee vergeten.", en: "I paid for the biggest waffle, because Hanu had forgotten his wallet.", tags: ["want","comparative"], visuals: ["👦","🧇","👦","👛"] },
            { nl: "Ik betaalde minder voor de strip, omdat de bladzijden een beetje gescheurd waren.", en: "I paid less for the comic, because the pages were a bit torn.", tags: ["omdat","comparative"], visuals: ["👦","💶","📚"] }
          ]
        }
      },
      rest_past: {
        office: {
          simple: [
            { nl: "Wij betaalden niets voor de parking.", en: "We paid nothing for parking.", tags: ["niets"], visuals: ["👥","🅿️"] },
            { nl: "Zij betaalden hem pas na drie maanden.", en: "They only paid him after three months.", tags: ["hem"], visuals: ["👥","👨","📅"] }
          ],
          natural: [
            { nl: "De klanten betaalden later dan beloofd, dus Lotte stuurde een herinnering.", en: "The clients paid later than promised, so Lotte sent a reminder.", tags: ["dus","comparative"], visuals: ["👥","⏰","👩","📧"] },
            { nl: "Jullie betaalden meer voor het hotel, hoewel het verder van Brussel lag.", en: "You all paid more for the hotel, although it was further from Brussels.", tags: ["hoewel","comparative"], visuals: ["👥","💶","🏨","🏙️"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij betaalden iets voor de draaimolen.", en: "We paid something for the merry-go-round.", tags: ["iets"], visuals: ["👥","💶","🎠"] },
            { nl: "Krish en Hanu betaalden haar met snoepjes.", en: "Krish and Hanu paid her with sweets.", tags: ["haar"], visuals: ["👦","👦","👧","🍬"] }
          ],
          natural: [
            { nl: "Zij betaalden meer voor de grote ballon, maar die vloog ook hoger.", en: "They paid more for the big balloon, but it also flew higher.", tags: ["maar","comparative"], visuals: ["👥","💶","🎈","⬆️"] },
            { nl: "Wij betaalden met muntjes, want de verkoper had geen kleiner geld.", en: "We paid with coins, because the seller had no smaller change.", tags: ["want","comparative"], visuals: ["👥","🪙","👨"] }
          ]
        }
      },
      participle: {
        office: {
          simple: [
            { nl: "Wij hebben iets te veel betaald.", en: "We have paid a bit too much.", tags: ["iets"], visuals: ["👥","💶","😬"] },
            { nl: "Zij hebben hem nog steeds niet betaald.", en: "They still haven't paid him.", tags: ["hem"], visuals: ["👥","👨"] }
          ],
          natural: [
            { nl: "Jullie hebben de factuur te laat betaald, dus nu is ze duurder geworden.", en: "You all paid the invoice too late, so now it has become more expensive.", tags: ["dus","comparative"], visuals: ["👥","🧾","⏰","💶"] },
            { nl: "Lars en Thomas hebben de lunch betaald, omdat Lotte vorige keer meer betaalde.", en: "Lars and Thomas have paid for lunch, because Lotte paid more last time.", tags: ["omdat","comparative"], visuals: ["👨","👨","🥪","👩"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij hebben haar het geld betaald.", en: "We have paid her the money.", tags: ["haar"], visuals: ["👥","👧","💶"] },
            { nl: "Jullie hebben niets betaald voor de les.", en: "You all have paid nothing for the lesson.", tags: ["niets"], visuals: ["👥","📖"] }
          ],
          natural: [
            { nl: "De betaalde tickets liggen op tafel, dus we kunnen sneller naar binnen.", en: "The paid tickets are on the table, so we can go in faster.", tags: ["dus","comparative"], visuals: ["🎫","🪑","🚪"] },
            { nl: "Krish en Strea hebben de frietjes betaald, want zij hadden meer muntjes dan Hanu.", en: "Krish and Strea have paid for the fries, because they had more coins than Hanu.", tags: ["want","comparative"], visuals: ["👦","👧","🍟","🪙","👦"] }
          ]
        }
      },
      perfect: {
        office: {
          simple: [
            { nl: "Ik heb hem gisteren al betaald.", en: "I already paid him yesterday.", tags: ["hem"], visuals: ["🧑","👨","📅","💶"] },
            { nl: "Heb jij iets betaald voor die cursus?", en: "Have you paid anything for that course?", tags: ["iets"], visuals: ["👤","💶","📚","❓"] }
          ],
          natural: [
            { nl: "Lotte heeft de rekening betaald, omdat zij het meest verdient van ons drieën.", en: "Lotte has paid the bill, because she earns the most of the three of us.", tags: ["omdat","comparative","ons"], visuals: ["👩","🧾","💶","👥"] },
            { nl: "Thomas heeft meer betaald voor zijn laptop, maar die is ook veel sneller.", en: "Thomas has paid more for his laptop, but it is also much faster.", tags: ["maar","comparative"], visuals: ["👨","💶","💻","⚡"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik heb niets betaald voor die knikkers.", en: "I have paid nothing for those marbles.", tags: ["niets"], visuals: ["👦","🟢"] },
            { nl: "Strea heeft hem twee euro betaald.", en: "Strea has paid him two euros.", tags: ["hem"], visuals: ["👧","👦","💶"] }
          ],
          natural: [
            { nl: "Hanu heeft het meeste betaald, want hij wilde de grootste taart.", en: "Hanu has paid the most, because he wanted the biggest cake.", tags: ["want","comparative"], visuals: ["👦","💶","🎂"] },
            { nl: "Heb jij een boete betaald, omdat je boek later terugkwam dan gepland?", en: "Have you paid a fine, because your book came back later than planned?", tags: ["omdat","comparative"], visuals: ["👤","💶","📚","⏰","❓"] }
          ]
        }
      },
      pluperfect: {
        office: {
          simple: [
            { nl: "Ik had hem de week ervoor betaald.", en: "I had paid him the week before.", tags: ["hem"], visuals: ["🧑","👨","📅","💶"] },
            { nl: "Lars had iets te veel betaald.", en: "Lars had paid a bit too much.", tags: ["iets"], visuals: ["👨","💶","😬"] }
          ],
          natural: [
            { nl: "Wij hadden het hotel al betaald, maar de kamer was kleiner dan op de foto's.", en: "We had already paid for the hotel, but the room was smaller than in the photos.", tags: ["maar","comparative"], visuals: ["👥","🏨","📸"] },
            { nl: "Thomas had de factuur niet betaald, dus de boete werd steeds hoger.", en: "Thomas had not paid the invoice, so the fine kept getting higher.", tags: ["dus","comparative"], visuals: ["👨","🧾","📈"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik had iets betaald voor een lolly.", en: "I had paid something for a lollipop.", tags: ["iets"], visuals: ["👦","💶","🍭"] },
            { nl: "Strea had haar de muntjes al betaald.", en: "Strea had already paid her the coins.", tags: ["haar"], visuals: ["👧","👧","🪙"] }
          ],
          natural: [
            { nl: "Wij hadden al betaald, maar de rij voor de achtbaan werd nog langer.", en: "We had already paid, but the queue for the roller coaster got even longer.", tags: ["maar","comparative"], visuals: ["👥","💶","🎢"] },
            { nl: "Hanu had het ijsje betaald, omdat hij het meeste zakgeld gespaard had.", en: "Hanu had paid for the ice cream, because he had saved the most pocket money.", tags: ["omdat","comparative"], visuals: ["👦","🍦","🐷"] }
          ]
        }
      },
      future: {
        office: {
          simple: [
            { nl: "Ik zal hem morgen zeker betalen.", en: "I will definitely pay him tomorrow.", tags: ["hem"], visuals: ["🧑","👨","📅","💶"] },
            { nl: "De klant zal niets meer betalen.", en: "The client will not pay anything more.", tags: ["niets"], visuals: ["👤","💶"] }
          ],
          natural: [
            { nl: "Wij zullen de factuur later betalen, omdat het budget pas volgende maand komt.", en: "We will pay the invoice later, because the budget only arrives next month.", tags: ["omdat","comparative"], visuals: ["👥","🧾","⏰","📅"] },
            { nl: "Lotte zal meer betalen voor de vlucht, want ze wil sneller in Lissabon zijn.", en: "Lotte will pay more for the flight, because she wants to be in Lisbon sooner.", tags: ["want","comparative"], visuals: ["👩","💶","✈️","⚡"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zal haar morgen met muntjes betalen.", en: "I will pay her with coins tomorrow.", tags: ["haar"], visuals: ["👦","👧","📅","🪙"] },
            { nl: "Papa zal iets betalen voor de schoolreis.", en: "Dad will pay something for the school trip.", tags: ["iets"], visuals: ["👨","💶","🚌"] }
          ],
          natural: [
            { nl: "Krish zal de frietjes betalen, want hij heeft deze week het meest gespaard.", en: "Krish will pay for the fries, because he has saved the most this week.", tags: ["want","comparative"], visuals: ["👦","🍟","🐷"] },
            { nl: "Wij zullen minder betalen, omdat kinderen goedkoper binnen mogen in de zoo.", en: "We will pay less, because children get into the zoo cheaper.", tags: ["omdat","comparative"], visuals: ["👥","💶","🦁"] }
          ]
        }
      },
      conditional: {
        office: {
          simple: [
            { nl: "Ik zou hem graag wat meer betalen.", en: "I would like to pay him a bit more.", tags: ["hem","comparative"], visuals: ["🧑","👨","💶"] },
            { nl: "Lotte zou nooit iets extra betalen.", en: "Lotte would never pay anything extra.", tags: ["iets"], visuals: ["👩","💶"] }
          ],
          natural: [
            { nl: "Wij zouden meer betalen voor een kantoor in Antwerpen, maar het budget is beperkt.", en: "We would pay more for an office in Antwerp, but the budget is limited.", tags: ["maar","comparative"], visuals: ["👥","💶","🏢","🏙️"] },
            { nl: "Thomas zou liever met cash betalen, omdat hij dan beter zijn uitgaven ziet.", en: "Thomas would rather pay cash, because then he sees his spending better.", tags: ["omdat","comparative"], visuals: ["👨","💶","👀"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zou haar met snoepjes betalen.", en: "I would pay her with sweets.", tags: ["haar"], visuals: ["👦","👧","🍬"] },
            { nl: "Hanu zou iets betalen voor die knuffel.", en: "Hanu would pay something for that cuddly toy.", tags: ["iets"], visuals: ["👦","💶","🧸"] }
          ],
          natural: [
            { nl: "Strea zou de grootste ijscoupe betalen, maar ze heeft maar twee euro.", en: "Strea would pay for the biggest sundae, but she only has two euros.", tags: ["maar","comparative"], visuals: ["👧","🍨","💶"] },
            { nl: "Wij zouden meer betalen voor de pony, want dat ritje duurt langer.", en: "We would pay more for the pony, because that ride lasts longer.", tags: ["want","comparative"], visuals: ["👥","💶","🐴","⏰"] }
          ]
        }
      },
      imperative: {
        office: {
          simple: [
            { nl: "Betaal hem vandaag nog voor het werk.", en: "Pay him for the work today.", tags: ["hem"], visuals: ["💶","👨","📅","💼"] },
            { nl: "Betaal niets voordat de factuur klopt!", en: "Don't pay anything before the invoice is correct!", tags: ["niets","voordat"], visuals: ["💶","🧾","✅"] }
          ],
          natural: [
            { nl: "Betaal de factuur vandaag, want morgen wordt de boete nog hoger.", en: "Pay the invoice today, because tomorrow the fine gets even higher.", tags: ["want","comparative"], visuals: ["💶","🧾","📅","📈"] },
            { nl: "Betaal met de bedrijfskaart, omdat dat makkelijker is voor de boekhouding.", en: "Pay with the company card, because that is easier for the accounting.", tags: ["omdat","comparative"], visuals: ["💳","🏢","📊"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Betaal haar met deze twee muntjes!", en: "Pay her with these two coins!", tags: ["haar"], visuals: ["💶","👧","🪙"] },
            { nl: "Betaal iets voor het snoepje, Krish!", en: "Pay something for the sweet, Krish!", tags: ["iets"], visuals: ["💶","🍬","👦"] }
          ],
          natural: [
            { nl: "Betaal met de kleinste muntjes, want de verkoper heeft geen wisselgeld.", en: "Pay with the smallest coins, because the seller has no change.", tags: ["want","comparative"], visuals: ["🪙","👨"] },
            { nl: "Betaal eerst de tickets, omdat de rij straks veel langer is.", en: "Pay for the tickets first, because the queue will be much longer later.", tags: ["omdat","comparative"], visuals: ["💶","🎫","👥"] }
          ]
        }
      },
      passive_pres: {
        office: {
          simple: [
            { nl: "Er wordt niets betaald voor overuren.", en: "Nothing is paid for overtime.", tags: ["niets"], visuals: ["💶","⏰"] },
            { nl: "De taxi wordt door hem betaald.", en: "The taxi is paid for by him.", tags: ["hem"], visuals: ["🚕","💶","👨"] }
          ],
          natural: [
            { nl: "De facturen worden nu sneller betaald, omdat Lotte een nieuw systeem gebruikt.", en: "The invoices are now paid faster, because Lotte uses a new system.", tags: ["omdat","comparative"], visuals: ["🧾","⚡","👩","💻"] },
            { nl: "De lunch wordt door het bedrijf betaald, maar het diner is duurder.", en: "Lunch is paid for by the company, but dinner is more expensive.", tags: ["maar","comparative"], visuals: ["🥪","🏢","💶","🍽️"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Het ijsje wordt door haar betaald.", en: "The ice cream is paid for by her.", tags: ["haar"], visuals: ["🍦","💶","👧"] },
            { nl: "Er wordt niets betaald voor de speeltuin.", en: "Nothing is paid for the playground.", tags: ["niets"], visuals: ["💶","🛝"] }
          ],
          natural: [
            { nl: "De schoolreis wordt door de school betaald, dus ouders betalen minder dan vroeger.", en: "The school trip is paid for by the school, so parents pay less than before.", tags: ["dus","comparative"], visuals: ["🚌","🏫","💶"] },
            { nl: "Het snoep wordt met muntjes betaald, want dat vindt Hanu het leukst.", en: "The sweets are paid for with coins, because Hanu likes that best.", tags: ["want","comparative"], visuals: ["🍬","🪙","👦","😄"] }
          ]
        }
      },
      passive_past: {
        office: {
          simple: [
            { nl: "De factuur werd door niemand betaald.", en: "The invoice was paid by nobody.", tags: ["niemand"], visuals: ["🧾"] },
            { nl: "Hij werd voor iets anders betaald.", en: "He was paid for something else.", tags: ["iets"], visuals: ["👨","💶"] }
          ],
          natural: [
            { nl: "De consultants werden beter betaald, maar ze werkten ook veel langer dan wij.", en: "The consultants were paid better, but they also worked much longer than us.", tags: ["maar","comparative"], visuals: ["👥","💶","⏰"] },
            { nl: "De rekening werd later betaald, omdat Thomas zijn kaart in Gent vergeten was.", en: "The bill was paid later, because Thomas had forgotten his card in Ghent.", tags: ["omdat","comparative"], visuals: ["🧾","⏰","👨","💳","🏙️"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Het ijsje werd door hem betaald.", en: "The ice cream was paid for by him.", tags: ["hem"], visuals: ["🍦","💶","👦"] },
            { nl: "Er werd niets betaald voor de ritjes.", en: "Nothing was paid for the rides.", tags: ["niets"], visuals: ["💶","🎠"] }
          ],
          natural: [
            { nl: "De pizza werd door oma betaald, want zij wilde het grootste feest geven.", en: "The pizza was paid for by grandma, because she wanted to throw the biggest party.", tags: ["want","comparative"], visuals: ["🍕","👵","🎉"] },
            { nl: "De tickets werden vooraf betaald, dus we stonden korter in de rij.", en: "The tickets were paid in advance, so we stood in the queue for less time.", tags: ["dus","comparative"], visuals: ["🎫","💶","👥"] }
          ]
        }
      }
    }
  },
  // ============================== GEVEN ==============================
  {
    cat: "Giving & Getting", en: "to give", nl: "geven", emoji: "🎁",
    ik: "geef", jij: "geeft", hij: "geeft", pastIk: "gaf", pastRest: "gaven",
    participle: "gegeven", aux: "hebben", pp: "wordt gegeven", pp2: "werd gegeven",
    sentences: {
      infinitive: {
        office: {
          simple: [
            { nl: "Wij geven hem morgen een korte demo.", en: "We are giving him a short demo tomorrow.", tags: ["hem"], visuals: ["👥","👨","📅","💻"] },
            { nl: "Zij geven niemand toegang tot de server.", en: "They give nobody access to the server.", tags: ["niemand"], visuals: ["👥","🔒","🖥️"] }
          ],
          natural: [
            { nl: "Wij geven de klant liever een kortere presentatie, want hij heeft weinig tijd.", en: "We prefer to give the client a shorter presentation, because he has little time.", tags: ["want","comparative"], visuals: ["👥","👤","📊","⏰"] },
            { nl: "Jullie geven meer feedback dan vroeger, dus Thomas leert veel sneller.", en: "You all give more feedback than before, so Thomas learns much faster.", tags: ["dus","comparative"], visuals: ["👥","💬","👨","⚡"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij geven haar een mooie tekening.", en: "We give her a nice drawing.", tags: ["haar"], visuals: ["👥","👧","🎨"] },
            { nl: "Krish en Hanu geven iets aan de eendjes.", en: "Krish and Hanu give something to the ducklings.", tags: ["iets"], visuals: ["👦","👦","🍞","🦆"] }
          ],
          natural: [
            { nl: "Zij geven de hond meer water, omdat het vandaag warmer is dan gisteren.", en: "They give the dog more water, because it is warmer today than yesterday.", tags: ["omdat","comparative"], visuals: ["👥","🐶","💧","☀️"] },
            { nl: "Wij geven de juf een bloem, maar Strea geeft de mooiste van allemaal.", en: "We give the teacher a flower, but Strea gives the prettiest one of all.", tags: ["maar","comparative"], visuals: ["👥","👩‍🏫","🌸","👧"] }
          ]
        }
      },
      ik_pres: {
        office: {
          simple: [
            { nl: "Ik geef hem straks mijn laptop.", en: "I'll give him my laptop in a moment.", tags: ["hem"], visuals: ["🧑","👨","💻"] },
            { nl: "Ik geef iemand anders deze taak.", en: "I am giving this task to someone else.", tags: ["iemand"], visuals: ["🧑","👤","📋"] }
          ],
          natural: [
            { nl: "Ik geef Thomas de makkelijkste taak, omdat hij pas een week bij ons werkt.", en: "I give Thomas the easiest task, because he has only been working with us for a week.", tags: ["omdat","comparative","ons"], visuals: ["🧑","👨","📋","📅"] },
            { nl: "Ik geef liever korte antwoorden, want lange mails leest niemand helemaal.", en: "I prefer to give short answers, because nobody reads long emails completely.", tags: ["want","comparative","niemand"], visuals: ["🧑","💬","📧"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik geef haar een stukje van mijn koek.", en: "I give her a piece of my biscuit.", tags: ["haar"], visuals: ["👦","👧","🍪"] },
            { nl: "Ik geef iets lekkers aan de konijnen.", en: "I give something tasty to the rabbits.", tags: ["iets"], visuals: ["👦","🥕","🐰"] }
          ],
          natural: [
            { nl: "Ik geef Hanu de grootste appel, want hij heeft het meest geholpen.", en: "I give Hanu the biggest apple, because he helped the most.", tags: ["want","comparative"], visuals: ["👦","👦","🍎","💪"] },
            { nl: "Ik geef de plantjes water, terwijl Strea het hoogste plantje meet.", en: "I water the little plants, while Strea measures the tallest one.", tags: ["terwijl","comparative"], visuals: ["👦","🌱","💧","👧","📏"] }
          ]
        }
      },
      jij_pres: {
        office: {
          simple: [
            { nl: "Geef jij hem straks de sleutel?", en: "Will you give him the key later?", tags: ["hem"], visuals: ["👤","👨","🔑","❓"] },
            { nl: "Jij geeft iemand altijd een tweede kans.", en: "You always give someone a second chance.", tags: ["iemand"], visuals: ["👤","👤","2️⃣"] }
          ],
          natural: [
            { nl: "Geef jij de presentatie, want jij spreekt beter Frans dan Lars?", en: "Are you giving the presentation, since you speak better French than Lars?", tags: ["want","comparative"], visuals: ["👤","📊","🇫🇷","👨","❓"] },
            { nl: "Jij geeft duidelijkere uitleg dan de handleiding, dus iedereen vraagt het aan jou.", en: "You give clearer explanations than the manual, so everyone asks you.", tags: ["dus","comparative"], visuals: ["👤","💬","📘","👥"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Geef jij haar je rode potlood?", en: "Are you giving her your red pencil?", tags: ["haar"], visuals: ["👤","👧","✏️","❓"] },
            { nl: "Jij geeft niemand van je chips.", en: "You don't give anybody any of your crisps.", tags: ["niemand"], visuals: ["👤","🥔"] }
          ],
          natural: [
            { nl: "Jij geeft de kat meer eten, hoewel ze al dikker is dan de hond.", en: "You give the cat more food, although she is already fatter than the dog.", tags: ["hoewel","comparative"], visuals: ["👤","🐱","🍽️","🐶"] },
            { nl: "Geef jij het kleinste stuk aan Hanu, omdat hij al genoeg gegeten heeft?", en: "Are you giving the smallest piece to Hanu, because he has already eaten enough?", tags: ["omdat","comparative"], visuals: ["👤","🍰","👦","❓"] }
          ]
        }
      },
      hij_pres: {
        office: {
          simple: [
            { nl: "Lotte geeft hem vandaag goede feedback.", en: "Lotte gives him good feedback today.", tags: ["hem"], visuals: ["👩","👨","📅","👍"] },
            { nl: "Lars geeft niemand ooit zijn wachtwoord.", en: "Lars never gives anyone his password.", tags: ["niemand"], visuals: ["👨","🔑"] }
          ],
          natural: [
            { nl: "Lotte geeft Thomas meer verantwoordelijkheid, omdat hij sneller werkt dan vorig jaar.", en: "Lotte gives Thomas more responsibility, because he works faster than last year.", tags: ["omdat","comparative"], visuals: ["👩","👨","📈","⚡"] },
            { nl: "Lars geeft een workshop in Antwerpen, maar de zaal is kleiner dan verwacht.", en: "Lars gives a workshop in Antwerp, but the room is smaller than expected.", tags: ["maar","comparative"], visuals: ["👨","🧑‍🏫","🏙️","🏢"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Strea geeft hem een dikke knuffel.", en: "Strea gives him a big hug.", tags: ["hem"], visuals: ["👧","👦","🤗"] },
            { nl: "Hanu geeft iets aan de oude buurvrouw.", en: "Hanu gives something to the old neighbour.", tags: ["iets"], visuals: ["👦","🎁","👵"] }
          ],
          natural: [
            { nl: "De juf geeft Krish een sticker, want zijn tekening is de mooiste van de klas.", en: "The teacher gives Krish a sticker, because his drawing is the nicest in the class.", tags: ["want","comparative"], visuals: ["👩‍🏫","👦","⭐","🎨"] },
            { nl: "Hanu geeft de schommel een duw, dus Strea vliegt hoger dan ooit.", en: "Hanu gives the swing a push, so Strea flies higher than ever.", tags: ["dus","comparative"], visuals: ["👦","💪","👧","⬆️"] }
          ]
        }
      },
      ik_past: {
        office: {
          simple: [
            { nl: "Ik gaf hem gisteren de nieuwe planning.", en: "I gave him the new schedule yesterday.", tags: ["hem"], visuals: ["🧑","👨","📅","📋"] },
            { nl: "Ik gaf niemand de schuld van de fout.", en: "I blamed nobody for the mistake.", tags: ["niemand"], visuals: ["🧑","❗"] }
          ],
          natural: [
            { nl: "Ik gaf de klant een betere prijs, want hij bestelde meer dan vorig jaar.", en: "I gave the client a better price, because he ordered more than last year.", tags: ["want","comparative"], visuals: ["🧑","👤","💶","📦"] },
            { nl: "Ik gaf de presentatie in Brussel, hoewel Lotte er meer van wist.", en: "I gave the presentation in Brussels, although Lotte knew more about it.", tags: ["hoewel","comparative"], visuals: ["🧑","📊","🏙️","👩"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik gaf haar mijn mooiste knikker.", en: "I gave her my most beautiful marble.", tags: ["haar","comparative"], visuals: ["👦","👧","🟢"] },
            { nl: "Ik gaf iets aan de hongerige vogeltjes.", en: "I gave something to the hungry little birds.", tags: ["iets"], visuals: ["👦","🍞","🐦"] }
          ],
          natural: [
            { nl: "Ik gaf Strea het grootste stuk taart, omdat ze jarig was.", en: "I gave Strea the biggest piece of cake, because it was her birthday.", tags: ["omdat","comparative"], visuals: ["👦","👧","🍰","🎂"] },
            { nl: "Ik gaf de bal aan Hanu, want hij kan veel verder schoppen.", en: "I gave the ball to Hanu, because he can kick much further.", tags: ["want","comparative"], visuals: ["👦","⚽","👦","🦵"] }
          ]
        }
      },
      rest_past: {
        office: {
          simple: [
            { nl: "Wij gaven haar een groot afscheidscadeau.", en: "We gave her a big farewell present.", tags: ["haar"], visuals: ["👥","👩","🎁"] },
            { nl: "Zij gaven niemand een antwoord op de vraag.", en: "They gave nobody an answer to the question.", tags: ["niemand"], visuals: ["👥","❓"] }
          ],
          natural: [
            { nl: "De klanten gaven betere scores, omdat de nieuwe app veel sneller werkt.", en: "The clients gave better scores, because the new app works much faster.", tags: ["omdat","comparative"], visuals: ["👥","⭐","📱","⚡"] },
            { nl: "Lars en Thomas gaven de demo samen, maar Lotte beantwoordde de moeilijkste vragen.", en: "Lars and Thomas gave the demo together, but Lotte answered the hardest questions.", tags: ["maar","comparative"], visuals: ["👨","👨","💻","👩","❓"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij gaven hem een zelfgemaakte kaart.", en: "We gave him a homemade card.", tags: ["hem"], visuals: ["👥","👦","💌"] },
            { nl: "Zij gaven iets te eten aan de geit.", en: "They gave something to eat to the goat.", tags: ["iets"], visuals: ["👥","🥕","🐐"] }
          ],
          natural: [
            { nl: "Krish en Strea gaven de juf bloemen, want zij was de liefste juf ooit.", en: "Krish and Strea gave the teacher flowers, because she was the sweetest teacher ever.", tags: ["want","comparative"], visuals: ["👦","👧","👩‍🏫","💐"] },
            { nl: "Jullie gaven de hond een bot, dus hij blafte minder luid dan gisteren.", en: "You all gave the dog a bone, so he barked less loudly than yesterday.", tags: ["dus","comparative"], visuals: ["👥","🐶","🦴","🔉"] }
          ]
        }
      },
      participle: {
        office: {
          simple: [
            { nl: "Wij hebben hem de sleutels gegeven.", en: "We have given him the keys.", tags: ["hem"], visuals: ["👥","👨","🔑"] },
            { nl: "Zij hebben iemand anders de taak gegeven.", en: "They have given the task to someone else.", tags: ["iemand"], visuals: ["👥","👤","📋"] }
          ],
          natural: [
            { nl: "De gegeven deadline is korter dan vorig jaar, dus het team werkt harder.", en: "The given deadline is shorter than last year, so the team works harder.", tags: ["dus","comparative"], visuals: ["📅","⏰","👥","💪"] },
            { nl: "Lars en Lotte hebben de beste presentatie gegeven, want ze hadden lang geoefend.", en: "Lars and Lotte gave the best presentation, because they had practised for a long time.", tags: ["want","comparative"], visuals: ["👨","👩","📊","🏆"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Jullie hebben haar een mooie bloem gegeven.", en: "You all have given her a pretty flower.", tags: ["haar"], visuals: ["👥","👧","🌸"] },
            { nl: "Wij hebben iets aan de buurman gegeven.", en: "We have given something to the neighbour.", tags: ["iets"], visuals: ["👥","🎁","👨"] }
          ],
          natural: [
            { nl: "Het gegeven cadeau was groter dan verwacht, dus Hanu moest helpen dragen.", en: "The present that was given was bigger than expected, so Hanu had to help carry it.", tags: ["dus","comparative"], visuals: ["🎁","📦","👦","💪"] },
            { nl: "Krish en Hanu hebben de kippen meer graan gegeven, omdat ze honger hadden.", en: "Krish and Hanu have given the chickens more grain, because they were hungry.", tags: ["omdat","comparative"], visuals: ["👦","👦","🐔","🌾"] }
          ]
        }
      },
      perfect: {
        office: {
          simple: [
            { nl: "Ik heb hem het rapport al gegeven.", en: "I have already given him the report.", tags: ["hem"], visuals: ["🧑","👨","📄"] },
            { nl: "Heeft Lotte iemand een promotie gegeven?", en: "Has Lotte given someone a promotion?", tags: ["iemand"], visuals: ["👩","👤","📈","❓"] }
          ],
          natural: [
            { nl: "Thomas heeft een duidelijkere uitleg gegeven, omdat de klant het niet begreep.", en: "Thomas has given a clearer explanation, because the client didn't understand it.", tags: ["omdat","comparative"], visuals: ["👨","💬","👤","🤔"] },
            { nl: "Heb jij de klant korting gegeven, want hij betaalt nu veel minder?", en: "Have you given the client a discount, because he pays much less now?", tags: ["want","comparative"], visuals: ["👤","👤","💶","❓"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik heb haar mijn stripboek gegeven.", en: "I have given her my comic book.", tags: ["haar"], visuals: ["👦","👧","📚"] },
            { nl: "Strea heeft niets aan de hond gegeven.", en: "Strea has given nothing to the dog.", tags: ["niets"], visuals: ["👧","🐶"] }
          ],
          natural: [
            { nl: "Hanu heeft Krish een zetje gegeven, dus hij klom hoger in de boom.", en: "Hanu gave Krish a little push, so he climbed higher in the tree.", tags: ["dus","comparative"], visuals: ["👦","💪","👦","🌳"] },
            { nl: "Heb jij de vissen eten gegeven, want ze zwemmen sneller dan gewoonlijk?", en: "Have you fed the fish, because they are swimming faster than usual?", tags: ["want","comparative"], visuals: ["👤","🐟","🍽️","❓"] }
          ]
        }
      },
      pluperfect: {
        office: {
          simple: [
            { nl: "Ik had hem de code al gegeven.", en: "I had already given him the code.", tags: ["hem"], visuals: ["🧑","👨","💻"] },
            { nl: "Lotte had niemand een vrije dag gegeven.", en: "Lotte had given nobody a day off.", tags: ["niemand"], visuals: ["👩","📅"] }
          ],
          natural: [
            { nl: "Lars had de klant een snellere oplossing gegeven, maar die wilde toch wachten.", en: "Lars had given the client a faster solution, but he wanted to wait anyway.", tags: ["maar","toch","comparative"], visuals: ["👨","👤","⚡","⏳"] },
            { nl: "Wij hadden Thomas meer tijd gegeven, omdat zijn eerste project moeilijker was.", en: "We had given Thomas more time, because his first project was harder.", tags: ["omdat","comparative"], visuals: ["👥","👨","⏰","📚"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Strea had hem haar boterham gegeven.", en: "Strea had given him her sandwich.", tags: ["hem"], visuals: ["👧","👦","🥪"] },
            { nl: "Ik had iets aan de poes gegeven.", en: "I had given something to the cat.", tags: ["iets"], visuals: ["👦","🐟","🐱"] }
          ],
          natural: [
            { nl: "Krish had de plant te veel water gegeven, dus ze werd slapper dan eerst.", en: "Krish had given the plant too much water, so it became droopier than before.", tags: ["dus","comparative"], visuals: ["👦","🌱","💧"] },
            { nl: "Wij hadden de ezel een wortel gegeven, maar Hanu gaf hem de grootste.", en: "We had given the donkey a carrot, but Hanu gave him the biggest one.", tags: ["maar","comparative","hem"], visuals: ["👥","🫏","🥕","👦"] }
          ]
        }
      },
      future: {
        office: {
          simple: [
            { nl: "Ik zal hem morgen een antwoord geven.", en: "I will give him an answer tomorrow.", tags: ["hem"], visuals: ["🧑","👨","📅","💬"] },
            { nl: "Lotte zal iemand de leiding geven.", en: "Lotte will put someone in charge.", tags: ["iemand"], visuals: ["👩","👤","👑"] }
          ],
          natural: [
            { nl: "Wij zullen de klant meer korting geven, want hij is onze grootste klant.", en: "We will give the client more discount, because he is our biggest client.", tags: ["want","comparative"], visuals: ["👥","👤","💶","🏆"] },
            { nl: "Thomas zal de demo geven, hoewel Lars het product beter kent.", en: "Thomas will give the demo, although Lars knows the product better.", tags: ["hoewel","comparative"], visuals: ["👨","💻","👨"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zal haar morgen een cadeautje geven.", en: "I will give her a little present tomorrow.", tags: ["haar"], visuals: ["👦","👧","📅","🎁"] },
            { nl: "Hanu zal niemand zijn knuffel geven.", en: "Hanu will give nobody his cuddly toy.", tags: ["niemand"], visuals: ["👦","🧸"] }
          ],
          natural: [
            { nl: "Wij zullen de juf een kaart geven, omdat ze morgen haar laatste dag heeft.", en: "We will give the teacher a card, because tomorrow is her last day.", tags: ["omdat","comparative"], visuals: ["👥","👩‍🏫","💌","📅"] },
            { nl: "Strea zal de kleinste puppy een naam geven, want zij heeft hem gevonden.", en: "Strea will give the smallest puppy a name, because she found him.", tags: ["want","comparative","hem"], visuals: ["👧","🐶","🏷️"] }
          ]
        }
      },
      conditional: {
        office: {
          simple: [
            { nl: "Ik zou hem graag meer tijd geven.", en: "I would like to give him more time.", tags: ["hem","comparative"], visuals: ["🧑","👨","⏰"] },
            { nl: "Lars zou niemand zijn laptop geven.", en: "Lars would give nobody his laptop.", tags: ["niemand"], visuals: ["👨","💻"] }
          ],
          natural: [
            { nl: "Lotte zou Thomas een hoger loon geven, maar het budget is te klein.", en: "Lotte would give Thomas a higher salary, but the budget is too small.", tags: ["maar","comparative"], visuals: ["👩","👨","💶"] },
            { nl: "Wij zouden de training liever online geven, omdat dat goedkoper is.", en: "We would rather give the training online, because that is cheaper.", tags: ["omdat","comparative"], visuals: ["👥","🧑‍🏫","💻","💶"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zou haar mijn oude fiets geven.", en: "I would give her my old bike.", tags: ["haar"], visuals: ["👦","👧","🚲"] },
            { nl: "Hanu zou iets geven aan elk kind.", en: "Hanu would give something to every child.", tags: ["iets"], visuals: ["👦","🎁","👥"] }
          ],
          natural: [
            { nl: "Krish zou de grootste ballon aan Strea geven, want zij is vandaag jarig.", en: "Krish would give the biggest balloon to Strea, because it is her birthday today.", tags: ["want","comparative"], visuals: ["👦","🎈","👧","🎂"] },
            { nl: "Wij zouden de vogels meer zaadjes geven, maar de zak is bijna leeg.", en: "We would give the birds more seeds, but the bag is almost empty.", tags: ["maar","comparative"], visuals: ["👥","🐦","🌻"] }
          ]
        }
      },
      imperative: {
        office: {
          simple: [
            { nl: "Geef hem straks even je telefoonnummer.", en: "Give him your phone number later.", tags: ["hem"], visuals: ["🤲","👨","📱"] },
            { nl: "Geef niemand je wachtwoord, ook Lars niet!", en: "Don't give anyone your password, not even Lars!", tags: ["niemand"], visuals: ["🤲","🔑","👨"] }
          ],
          natural: [
            { nl: "Geef de klant een duidelijker antwoord, want hij begreep je eerste mail niet.", en: "Give the client a clearer answer, because he didn't understand your first email.", tags: ["want","comparative"], visuals: ["🤲","👤","💬","📧"] },
            { nl: "Geef Thomas de makkelijkste bug, omdat hij pas begonnen is.", en: "Give Thomas the easiest bug, because he has only just started.", tags: ["omdat","comparative"], visuals: ["🤲","👨","🐞"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Geef haar ook een stukje chocolade!", en: "Give her a piece of chocolate too!", tags: ["haar"], visuals: ["🤲","👧","🍫"] },
            { nl: "Geef iets te drinken aan de hond.", en: "Give the dog something to drink.", tags: ["iets"], visuals: ["🤲","💧","🐶"] }
          ],
          natural: [
            { nl: "Geef de plantjes meer water, want het is warmer dan vorige week.", en: "Give the little plants more water, because it is warmer than last week.", tags: ["want","comparative"], visuals: ["🤲","🌱","💧","☀️"] },
            { nl: "Geef Hanu de zwaarste tas, omdat hij de sterkste van ons is.", en: "Give Hanu the heaviest bag, because he is the strongest of us.", tags: ["omdat","comparative","ons"], visuals: ["🤲","👦","🎒","💪"] }
          ]
        }
      },
      passive_pres: {
        office: {
          simple: [
            { nl: "Het project wordt aan hem gegeven.", en: "The project is given to him.", tags: ["hem"], visuals: ["📚","🤲","👨"] },
            { nl: "Er wordt niets gegeven zonder handtekening.", en: "Nothing is given without a signature.", tags: ["niets"], visuals: ["🤲","✍️"] }
          ],
          natural: [
            { nl: "De training wordt in Gent gegeven, omdat het kantoor daar groter is.", en: "The training is given in Ghent, because the office there is bigger.", tags: ["omdat","comparative"], visuals: ["🧑‍🏫","🏙️","🏢"] },
            { nl: "Er wordt meer feedback gegeven dan vroeger, dus de teams werken beter samen.", en: "More feedback is given than before, so the teams work together better.", tags: ["dus","comparative"], visuals: ["💬","📈","👥","🤝"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Het cadeautje wordt aan haar gegeven.", en: "The little present is given to her.", tags: ["haar"], visuals: ["🎁","🤲","👧"] },
            { nl: "Er wordt iets lekkers gegeven na de les.", en: "Something tasty is given after the lesson.", tags: ["iets"], visuals: ["🤲","🍪","📖"] }
          ],
          natural: [
            { nl: "Het eten wordt aan de dieren gegeven, terwijl de kinderen het grootste dier tekenen.", en: "The food is given to the animals, while the children draw the biggest animal.", tags: ["terwijl","comparative"], visuals: ["🍽️","🐮","👥","🎨"] },
            { nl: "De medaille wordt aan Strea gegeven, want zij liep het snelst.", en: "The medal is given to Strea, because she ran the fastest.", tags: ["want","comparative"], visuals: ["🏅","👧","🏃‍♀️"] }
          ]
        }
      },
      passive_past: {
        office: {
          simple: [
            { nl: "De opdracht werd aan iemand anders gegeven.", en: "The assignment was given to someone else.", tags: ["iemand"], visuals: ["📋","🤲","👤"] },
            { nl: "Het rapport werd gisteren aan hem gegeven.", en: "The report was given to him yesterday.", tags: ["hem"], visuals: ["📄","📅","👨"] }
          ],
          natural: [
            { nl: "De prijs werd aan Lotte gegeven, omdat haar team het beste resultaat had.", en: "The prize was given to Lotte, because her team had the best result.", tags: ["omdat","comparative"], visuals: ["🏆","👩","👥","📈"] },
            { nl: "De presentatie werd door Lars gegeven, maar Thomas maakte de mooiste slides.", en: "The presentation was given by Lars, but Thomas made the nicest slides.", tags: ["maar","comparative"], visuals: ["📊","👨","👨","🖼️"] }
          ]
        },
        kids: {
          simple: [
            { nl: "De bal werd snel aan hem gegeven.", en: "The ball was quickly given to him.", tags: ["hem"], visuals: ["⚽","🤲","👦"] },
            { nl: "Er werd niets gegeven aan de stoute kat.", en: "Nothing was given to the naughty cat.", tags: ["niets"], visuals: ["🐱"] }
          ],
          natural: [
            { nl: "Het diploma werd aan Krish gegeven, want hij zwom het verst van iedereen.", en: "The certificate was given to Krish, because he swam the furthest of everyone.", tags: ["want","comparative"], visuals: ["📜","👦","🏊"] },
            { nl: "Er werden meer stickers gegeven, omdat de klas beter luisterde dan gisteren.", en: "More stickers were given, because the class listened better than yesterday.", tags: ["omdat","comparative"], visuals: ["⭐","🏫","👂"] }
          ]
        }
      }
    }
  },
  // ============================== KRIJGEN ==============================
  // No normal passive and no normal imperative ("krijg!" only in fixed rude idioms) -> "—".
  {
    cat: "Giving & Getting", en: "to get / receive", nl: "krijgen", emoji: "📬",
    ik: "krijg", jij: "krijgt", hij: "krijgt", pastIk: "kreeg", pastRest: "kregen",
    participle: "gekregen", aux: "hebben", pp: "—", pp2: "—",
    forms: { imperative: "—" },
    sentences: {
      infinitive: {
        office: {
          simple: [
            { nl: "Wij krijgen vandaag iets lekkers van de klant.", en: "We are getting something tasty from the client today.", tags: ["iets"], visuals: ["👥","📅","🍫","👤"] },
            { nl: "Zij krijgen niets van het budget dit jaar.", en: "They get nothing from the budget this year.", tags: ["niets"], visuals: ["👥","💶","📅"] }
          ],
          natural: [
            { nl: "Wij krijgen meer mails dan vroeger, want het nieuwe product is populair.", en: "We get more emails than before, because the new product is popular.", tags: ["want","comparative"], visuals: ["👥","📧","📈"] },
            { nl: "Jullie krijgen een groter bureau, maar het kantoor in Brussel blijft even klein.", en: "You all get a bigger desk, but the office in Brussels stays just as small.", tags: ["maar","comparative"], visuals: ["👥","🗄️","🏢","🏙️"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij krijgen iets lekkers van oma.", en: "We get something tasty from grandma.", tags: ["iets"], visuals: ["👥","🍪","👵"] },
            { nl: "Krish en Strea krijgen niets van de bakker.", en: "Krish and Strea get nothing from the baker.", tags: ["niets"], visuals: ["👦","👧","🏪"] }
          ],
          natural: [
            { nl: "Zij krijgen meer speeltijd, omdat ze vandaag het rustigst waren in de klas.", en: "They get more playtime, because they were the calmest in class today.", tags: ["omdat","comparative"], visuals: ["👥","⏰","🤫","🏫"] },
            { nl: "Wij krijgen een groter klaslokaal, want er komen nieuwe kinderen bij.", en: "We are getting a bigger classroom, because new children are joining.", tags: ["want","comparative"], visuals: ["👥","🏫","👦","👧"] }
          ]
        }
      },
      ik_pres: {
        office: {
          simple: [
            { nl: "Ik krijg nooit een antwoord van hem.", en: "I never get an answer from him.", tags: ["hem"], visuals: ["🧑","💬","👨"] },
            { nl: "Ik krijg iets meer tijd voor het rapport.", en: "I get a bit more time for the report.", tags: ["iets","comparative"], visuals: ["🧑","⏰","📄"] }
          ],
          natural: [
            { nl: "Ik krijg meer verantwoordelijkheid, want Lotte vertrouwt me beter dan vorig jaar.", en: "I get more responsibility, because Lotte trusts me more than last year.", tags: ["want","comparative"], visuals: ["🧑","📈","👩"] },
            { nl: "Ik krijg de laptop pas morgen, hoewel ik hem sneller nodig heb.", en: "I only get the laptop tomorrow, although I need it sooner.", tags: ["hoewel","comparative","hem"], visuals: ["🧑","💻","📅","⚡"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik krijg iets van de tandenfee.", en: "I get something from the tooth fairy.", tags: ["iets"], visuals: ["👦","🧚","🦷"] },
            { nl: "Ik krijg een lange brief van haar.", en: "I get a long letter from her.", tags: ["haar"], visuals: ["👦","💌","👧"] }
          ],
          natural: [
            { nl: "Ik krijg de grootste pannenkoek, want ik zit als eerste aan tafel.", en: "I get the biggest pancake, because I'm the first one at the table.", tags: ["want","comparative"], visuals: ["👦","🥞","🪑"] },
            { nl: "Ik krijg minder zakgeld dan Krish, maar ik spaar het allemaal op.", en: "I get less pocket money than Krish, but I save it all up.", tags: ["maar","comparative"], visuals: ["👧","🪙","👦","🐷"] }
          ]
        }
      },
      jij_pres: {
        office: {
          simple: [
            { nl: "Krijg jij ook iets van de bonus?", en: "Do you also get something from the bonus?", tags: ["iets"], visuals: ["👤","💶","❓"] },
            { nl: "Jij krijgt hem vandaag wel aan de telefoon.", en: "You will get him on the phone today.", tags: ["hem"], visuals: ["👤","👨","📞"] }
          ],
          natural: [
            { nl: "Krijg jij een nieuwe laptop, omdat de jouwe trager is dan de mijne?", en: "Are you getting a new laptop, because yours is slower than mine?", tags: ["omdat","comparative"], visuals: ["👤","💻","🐢","❓"] },
            { nl: "Jij krijgt het grootste kantoor, maar je deelt het met Thomas.", en: "You get the biggest office, but you share it with Thomas.", tags: ["maar","comparative"], visuals: ["👤","🏢","👨"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Krijg jij iets voor je verjaardag?", en: "Are you getting something for your birthday?", tags: ["iets"], visuals: ["👤","🎁","🎂","❓"] },
            { nl: "Jij krijgt haar knuffel voor één nachtje.", en: "You get her cuddly toy for one night.", tags: ["haar"], visuals: ["👤","👧","🧸","🌙"] }
          ],
          natural: [
            { nl: "Jij krijgt het laatste koekje, want jij hebt het hardst gewerkt.", en: "You get the last biscuit, because you worked the hardest.", tags: ["want","comparative"], visuals: ["👤","🍪","💪"] },
            { nl: "Krijg jij altijd meer frietjes dan ik, hoewel ik groter ben?", en: "Do you always get more fries than me, although I'm bigger?", tags: ["hoewel","comparative"], visuals: ["👤","🍟","📏","❓"] }
          ]
        }
      },
      hij_pres: {
        office: {
          simple: [
            { nl: "Thomas krijgt iets nieuws te doen.", en: "Thomas gets something new to do.", tags: ["iets"], visuals: ["👨","🆕","📋"] },
            { nl: "Lotte krijgt hem eindelijk aan de lijn.", en: "Lotte finally gets him on the line.", tags: ["hem"], visuals: ["👩","👨","📞"] }
          ],
          natural: [
            { nl: "Lars krijgt een hoger loon, omdat hij het meest heeft bijgedragen.", en: "Lars gets a higher salary, because he contributed the most.", tags: ["omdat","comparative"], visuals: ["👨","💶","📈"] },
            { nl: "Het team krijgt een nieuwe koffiemachine, want de oude maakte slechtere koffie.", en: "The team gets a new coffee machine, because the old one made worse coffee.", tags: ["want","comparative"], visuals: ["👥","☕","👎"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Strea krijgt iets moois van haar oma.", en: "Strea gets something pretty from her grandma.", tags: ["iets"], visuals: ["👧","🎁","👵"] },
            { nl: "Krish krijgt hem niet te pakken.", en: "Krish can't catch him.", tags: ["hem"], visuals: ["👦","🏃","👦"] }
          ],
          natural: [
            { nl: "Hanu krijgt de zwaarste doos, want hij is de sterkste van de klas.", en: "Hanu gets the heaviest box, because he is the strongest in the class.", tags: ["want","comparative"], visuals: ["👦","📦","💪","🏫"] },
            { nl: "Strea krijgt een sticker, omdat haar handschrift netter is dan vorige week.", en: "Strea gets a sticker, because her handwriting is neater than last week.", tags: ["omdat","comparative"], visuals: ["👧","⭐","✍️"] }
          ]
        }
      },
      ik_past: {
        office: {
          simple: [
            { nl: "Ik kreeg gisteren iets van de klant.", en: "I got something from the client yesterday.", tags: ["iets"], visuals: ["🧑","📅","🎁","👤"] },
            { nl: "Ik kreeg geen antwoord van hem.", en: "I got no answer from him.", tags: ["hem","geen"], visuals: ["🧑","💬","👨"] }
          ],
          natural: [
            { nl: "Ik kreeg een betere plek, want ik kwam vroeger aan dan de anderen.", en: "I got a better spot, because I arrived earlier than the others.", tags: ["want","comparative"], visuals: ["🧑","🪑","⏰","👥"] },
            { nl: "Ik kreeg de opdracht, hoewel Thomas er meer ervaring mee had.", en: "I got the assignment, although Thomas had more experience with it.", tags: ["hoewel","comparative"], visuals: ["🧑","📋","👨"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik kreeg iets lekkers van de juf.", en: "I got something tasty from the teacher.", tags: ["iets"], visuals: ["👦","🍬","👩‍🏫"] },
            { nl: "Ik kreeg een kusje van haar.", en: "I got a little kiss from her.", tags: ["haar"], visuals: ["👦","😘","👧"] }
          ],
          natural: [
            { nl: "Ik kreeg de grootste rol in het toneel, omdat ik het luidst kon zingen.", en: "I got the biggest role in the play, because I could sing the loudest.", tags: ["omdat","comparative"], visuals: ["👦","🎭","🎤"] },
            { nl: "Ik kreeg een puppy, maar Strea kreeg een nog kleiner katje.", en: "I got a puppy, but Strea got an even smaller kitten.", tags: ["maar","comparative"], visuals: ["👦","🐶","👧","🐱"] }
          ]
        }
      },
      rest_past: {
        office: {
          simple: [
            { nl: "Wij kregen niets van de nieuwe klant.", en: "We got nothing from the new client.", tags: ["niets"], visuals: ["👥","👤"] },
            { nl: "Zij kregen hem niet aan de telefoon.", en: "They couldn't get him on the phone.", tags: ["hem"], visuals: ["👥","👨","📞"] }
          ],
          natural: [
            { nl: "Wij kregen meer klanten in Antwerpen, omdat onze reclame beter was dan vorig jaar.", en: "We got more clients in Antwerp, because our advertising was better than last year.", tags: ["omdat","comparative"], visuals: ["👥","👤","🏙️","📢"] },
            { nl: "Lars en Thomas kregen een bonus, maar Lotte kreeg de grootste.", en: "Lars and Thomas got a bonus, but Lotte got the biggest one.", tags: ["maar","comparative"], visuals: ["👨","👨","💶","👩"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij kregen allemaal iets van Sinterklaas.", en: "We all got something from Saint Nicholas.", tags: ["iets"], visuals: ["👥","🎁","🎅"] },
            { nl: "Krish en Hanu kregen haar uitnodiging.", en: "Krish and Hanu got her invitation.", tags: ["haar"], visuals: ["👦","👦","👧","💌"] }
          ],
          natural: [
            { nl: "Zij kregen een diploma, want ze zwommen langer dan tien minuten.", en: "They got a certificate, because they swam for longer than ten minutes.", tags: ["want","comparative"], visuals: ["👥","📜","🏊","⏰"] },
            { nl: "Jullie kregen meer huiswerk, omdat de klas luider was dan gisteren.", en: "You all got more homework, because the class was louder than yesterday.", tags: ["omdat","comparative"], visuals: ["👥","📝","🏫","🔊"] }
          ]
        }
      },
      participle: {
        office: {
          simple: [
            { nl: "Wij hebben iets nieuws gekregen van Lotte.", en: "We have got something new from Lotte.", tags: ["iets"], visuals: ["👥","🆕","👩"] },
            { nl: "Zij hebben hem nog niet gekregen.", en: "They haven't received it yet.", tags: ["hem"], visuals: ["👥","📦"] }
          ],
          natural: [
            { nl: "De gekregen feedback was nuttiger dan verwacht, dus Thomas past zijn code aan.", en: "The feedback received was more useful than expected, so Thomas is adjusting his code.", tags: ["dus","comparative"], visuals: ["💬","👍","👨","💻"] },
            { nl: "Lars en Lotte hebben de grootste klant gekregen, want hun offerte was het goedkoopst.", en: "Lars and Lotte have landed the biggest client, because their quote was the cheapest.", tags: ["want","comparative"], visuals: ["👨","👩","👤","💶"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Jullie hebben gisteren haar brief gekregen.", en: "You all received her letter yesterday.", tags: ["haar"], visuals: ["👥","📅","👧","💌"] },
            { nl: "Wij hebben niets gekregen voor Pasen.", en: "We got nothing for Easter.", tags: ["niets"], visuals: ["👥","🐣"] }
          ],
          natural: [
            { nl: "Het gekregen konijntje is kleiner dan onze kat, dus het blijft binnen.", en: "The bunny we were given is smaller than our cat, so it stays inside.", tags: ["dus","comparative"], visuals: ["🐰","🐱","🏠"] },
            { nl: "Krish en Strea hebben de mooiste prijs gekregen, omdat hun tekening heel origineel was.", en: "Krish and Strea got the nicest prize, because their drawing was very original.", tags: ["omdat","comparative"], visuals: ["👦","👧","🏆","🎨"] }
          ]
        }
      },
      perfect: {
        office: {
          simple: [
            { nl: "Ik heb een rare mail van hem gekregen.", en: "I have received a strange email from him.", tags: ["hem"], visuals: ["🧑","📧","👨"] },
            { nl: "Heeft Lotte iets gekregen van de directie?", en: "Has Lotte received something from management?", tags: ["iets"], visuals: ["👩","🎁","🏢","❓"] }
          ],
          natural: [
            { nl: "Thomas heeft een groter scherm gekregen, omdat hij de hele dag met code werkt.", en: "Thomas has got a bigger screen, because he works with code all day.", tags: ["omdat","comparative"], visuals: ["👨","🖥️","💻"] },
            { nl: "Heb jij mijn mail gekregen, want ik verstuurde hem later dan gepland?", en: "Did you get my email, because I sent it later than planned?", tags: ["want","comparative","hem"], visuals: ["👤","📧","⏰","❓"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik heb iets gekregen van mijn nonkel.", en: "I have got something from my uncle.", tags: ["iets"], visuals: ["👦","🎁","👨"] },
            { nl: "Hanu heeft vandaag haar tekening gekregen.", en: "Hanu got her drawing today.", tags: ["haar"], visuals: ["👦","📅","👧","🎨"] }
          ],
          natural: [
            { nl: "Krish heeft een grotere fiets gekregen, want hij is deze zomer gegroeid.", en: "Krish has got a bigger bike, because he grew this summer.", tags: ["want","comparative"], visuals: ["👦","🚲","📏","☀️"] },
            { nl: "Heb jij een sticker gekregen, omdat je het snelst klaar was?", en: "Did you get a sticker, because you finished the fastest?", tags: ["omdat","comparative"], visuals: ["👤","⭐","⚡","❓"] }
          ]
        }
      },
      pluperfect: {
        office: {
          simple: [
            { nl: "Ik had niets gekregen van de verzekering.", en: "I had received nothing from the insurance.", tags: ["niets"], visuals: ["🧑","📄"] },
            { nl: "Lotte had hem eerder al aan de lijn gekregen.", en: "Lotte had already got him on the line earlier.", tags: ["hem","comparative"], visuals: ["👩","👨","📞"] }
          ],
          natural: [
            { nl: "Wij hadden de nieuwe laptops gekregen, maar ze waren trager dan de oude.", en: "We had got the new laptops, but they were slower than the old ones.", tags: ["maar","comparative"], visuals: ["👥","💻","🐢"] },
            { nl: "Lars had de beste plek gekregen, omdat hij als eerste op kantoor was.", en: "Lars had got the best spot, because he was the first one at the office.", tags: ["omdat","comparative"], visuals: ["👨","🪑","🏢"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik had iets gekregen van de buurvrouw.", en: "I had got something from the neighbour.", tags: ["iets"], visuals: ["👦","🎁","👵"] },
            { nl: "Krish had haar kaartje nog niet gekregen.", en: "Krish had not received her card yet.", tags: ["haar"], visuals: ["👦","👧","💌"] }
          ],
          natural: [
            { nl: "Hanu had de grootste beker gekregen, dus hij dronk langer dan de anderen.", en: "Hanu had got the biggest cup, so he drank longer than the others.", tags: ["dus","comparative"], visuals: ["👦","🥤","⏰"] },
            { nl: "Wij hadden een hond gekregen, want ons nieuwe huis was groter dan het oude.", en: "We had got a dog, because our new house was bigger than the old one.", tags: ["want","comparative"], visuals: ["👥","🐶","🏠"] }
          ]
        }
      },
      future: {
        office: {
          simple: [
            { nl: "Je zult morgen iets van ons krijgen.", en: "You will get something from us tomorrow.", tags: ["iets","ons"], visuals: ["👤","📅","🎁","👥"] },
            { nl: "Thomas zal niemand aan de lijn krijgen.", en: "Thomas will not get anyone on the line.", tags: ["niemand"], visuals: ["👨","📞"] }
          ],
          natural: [
            { nl: "Wij zullen meer klanten krijgen, omdat onze app sneller is dan die van de concurrent.", en: "We will get more clients, because our app is faster than the competitor's.", tags: ["omdat","comparative"], visuals: ["👥","👤","📱","⚡"] },
            { nl: "Lotte zal een groter team krijgen, maar ze moet zelf nieuwe mensen zoeken.", en: "Lotte will get a bigger team, but she has to find new people herself.", tags: ["maar","comparative"], visuals: ["👩","👥","🔍"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Je zult iets krijgen van Sinterklaas.", en: "You will get something from Saint Nicholas.", tags: ["iets"], visuals: ["👤","🎁","🎅"] },
            { nl: "Krish zal haar kaartje morgen krijgen.", en: "Krish will get her card tomorrow.", tags: ["haar"], visuals: ["👦","👧","💌","📅"] }
          ],
          natural: [
            { nl: "Hanu zal de zwaarste taak krijgen, want hij is de sterkste van iedereen.", en: "Hanu will get the heaviest job, because he is the strongest of everyone.", tags: ["want","comparative"], visuals: ["👦","📦","💪"] },
            { nl: "Wij zullen meer sneeuw krijgen, omdat het deze week kouder wordt dan vorig jaar.", en: "We will get more snow, because this week it will get colder than last year.", tags: ["omdat","comparative"], visuals: ["👥","❄️","🥶"] }
          ]
        }
      },
      conditional: {
        office: {
          simple: [
            { nl: "Ik zou graag iets meer uitleg krijgen.", en: "I would like to get a bit more explanation.", tags: ["iets","comparative"], visuals: ["🧑","💬"] },
            { nl: "Thomas zou niets krijgen zonder dat contract.", en: "Thomas would get nothing without that contract.", tags: ["niets"], visuals: ["👨","📄"] }
          ],
          natural: [
            { nl: "Wij zouden meer klanten krijgen, maar onze website is trager dan die van hen.", en: "We would get more clients, but our website is slower than theirs.", tags: ["maar","comparative"], visuals: ["👥","👤","💻","🐢"] },
            { nl: "Lotte zou een betere prijs krijgen, omdat ze de grootste bestelling plaatst.", en: "Lotte would get a better price, because she places the biggest order.", tags: ["omdat","comparative"], visuals: ["👩","💶","📦"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zou graag iets van Hanu krijgen.", en: "I would like to get something from Hanu.", tags: ["iets"], visuals: ["👦","🎁","👦"] },
            { nl: "Wij zouden niets krijgen zonder te vragen.", en: "We would get nothing without asking.", tags: ["niets"], visuals: ["👥","❓"] }
          ],
          natural: [
            { nl: "Hanu zou meer taart krijgen, maar hij deelt altijd met de kleinste kinderen.", en: "Hanu would get more cake, but he always shares with the smallest children.", tags: ["maar","comparative"], visuals: ["👦","🍰","👥"] },
            { nl: "Strea zou een puppy krijgen, want haar tuin is groter dan die van ons.", en: "Strea would get a puppy, because her garden is bigger than ours.", tags: ["want","comparative","ons"], visuals: ["👧","🐶","🌳"] }
          ]
        }
      },
      imperative: {
        office: {
          simple: [
            { nl: "—", en: "Not applicable", tags: [], visuals: [] },
            { nl: "—", en: "Not applicable", tags: [], visuals: [] }
          ],
          natural: [
            { nl: "—", en: "Not applicable", tags: [], visuals: [] },
            { nl: "—", en: "Not applicable", tags: [], visuals: [] }
          ]
        },
        kids: {
          simple: [
            { nl: "—", en: "Not applicable", tags: [], visuals: [] },
            { nl: "—", en: "Not applicable", tags: [], visuals: [] }
          ],
          natural: [
            { nl: "—", en: "Not applicable", tags: [], visuals: [] },
            { nl: "—", en: "Not applicable", tags: [], visuals: [] }
          ]
        }
      },
      passive_pres: {
        office: {
          simple: [
            { nl: "—", en: "Not applicable", tags: [], visuals: [] },
            { nl: "—", en: "Not applicable", tags: [], visuals: [] }
          ],
          natural: [
            { nl: "—", en: "Not applicable", tags: [], visuals: [] },
            { nl: "—", en: "Not applicable", tags: [], visuals: [] }
          ]
        },
        kids: {
          simple: [
            { nl: "—", en: "Not applicable", tags: [], visuals: [] },
            { nl: "—", en: "Not applicable", tags: [], visuals: [] }
          ],
          natural: [
            { nl: "—", en: "Not applicable", tags: [], visuals: [] },
            { nl: "—", en: "Not applicable", tags: [], visuals: [] }
          ]
        }
      },
      passive_past: {
        office: {
          simple: [
            { nl: "—", en: "Not applicable", tags: [], visuals: [] },
            { nl: "—", en: "Not applicable", tags: [], visuals: [] }
          ],
          natural: [
            { nl: "—", en: "Not applicable", tags: [], visuals: [] },
            { nl: "—", en: "Not applicable", tags: [], visuals: [] }
          ]
        },
        kids: {
          simple: [
            { nl: "—", en: "Not applicable", tags: [], visuals: [] },
            { nl: "—", en: "Not applicable", tags: [], visuals: [] }
          ],
          natural: [
            { nl: "—", en: "Not applicable", tags: [], visuals: [] },
            { nl: "—", en: "Not applicable", tags: [], visuals: [] }
          ]
        }
      }
    }
  },
  // ============================== NEMEN ==============================
  {
    cat: "Giving & Getting", en: "to take", nl: "nemen", emoji: "✋",
    ik: "neem", jij: "neemt", hij: "neemt", pastIk: "nam", pastRest: "namen",
    participle: "genomen", aux: "hebben", pp: "wordt genomen", pp2: "werd genomen",
    sentences: {
      infinitive: {
        office: {
          simple: [
            { nl: "Zij nemen iets te drinken in de kantine.", en: "They have something to drink in the canteen.", tags: ["iets"], visuals: ["👥","🥤","🍽️"] },
            { nl: "Lars en Thomas nemen niets van de taart.", en: "Lars and Thomas take none of the cake.", tags: ["niets"], visuals: ["👨","👨","🍰"] }
          ],
          natural: [
            { nl: "Wij nemen liever de trein naar Brussel, want die is sneller dan de auto.", en: "We prefer to take the train to Brussels, because it is faster than the car.", tags: ["want","comparative"], visuals: ["👥","🚆","🏙️","🚗"] },
            { nl: "Zij nemen een kortere pauze, omdat de deadline vandaag om vijf uur is.", en: "They take a shorter break, because the deadline is at five o'clock today.", tags: ["omdat","comparative"], visuals: ["👥","☕","⏰"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij nemen iets lekkers uit de koektrommel.", en: "We take something tasty from the biscuit tin.", tags: ["iets"], visuals: ["👥","🍪","🫙"] },
            { nl: "Krish en Hanu nemen niets van de taart.", en: "Krish and Hanu take none of the cake.", tags: ["niets"], visuals: ["👦","👦","🍰"] }
          ],
          natural: [
            { nl: "Zij nemen de bus naar school, want het regent harder dan gisteren.", en: "They take the bus to school, because it is raining harder than yesterday.", tags: ["want","comparative"], visuals: ["👥","🚌","🏫","🌧️"] },
            { nl: "Wij nemen de kleinste stoelen, omdat de grote voor de juf zijn.", en: "We take the smallest chairs, because the big ones are for the teacher.", tags: ["omdat","comparative"], visuals: ["👥","🪑","👩‍🏫"] }
          ]
        }
      },
      ik_pres: {
        office: {
          simple: [
            { nl: "Ik neem iets warms in de kantine.", en: "I have something warm in the canteen.", tags: ["iets"], visuals: ["🧑","☕","🍽️"] },
            { nl: "Ik neem hem vandaag als voorbeeld.", en: "Today I take him as an example.", tags: ["hem"], visuals: ["🧑","👨","⭐"] }
          ],
          natural: [
            { nl: "Ik neem de fiets naar kantoor, omdat dat sneller is dan de tram.", en: "I take the bike to the office, because that is faster than the tram.", tags: ["omdat","comparative"], visuals: ["🧑","🚲","🏢","🚋"] },
            { nl: "Ik neem vandaag een grotere koffie, want de vergadering duurt de hele middag.", en: "Today I'm having a bigger coffee, because the meeting lasts all afternoon.", tags: ["want","comparative"], visuals: ["🧑","☕","📊","⏰"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik neem iets uit de snoeppot.", en: "I take something from the sweet jar.", tags: ["iets"], visuals: ["👦","🍬","🫙"] },
            { nl: "Ik neem haar bij de hand.", en: "I take her by the hand.", tags: ["haar"], visuals: ["👦","👧","🤝"] }
          ],
          natural: [
            { nl: "Ik neem het grootste stuk pizza, maar ik deel het met Hanu.", en: "I take the biggest slice of pizza, but I share it with Hanu.", tags: ["maar","comparative"], visuals: ["👦","🍕","👦"] },
            { nl: "Ik neem de trap, want dat is gezonder dan de lift.", en: "I take the stairs, because that is healthier than the lift.", tags: ["want","comparative"], visuals: ["👦","🪜","💪","🛗"] }
          ]
        }
      },
      jij_pres: {
        office: {
          simple: [
            { nl: "Neem jij iets van het buffet?", en: "Are you having something from the buffet?", tags: ["iets"], visuals: ["👤","🍽️","❓"] },
            { nl: "Jij neemt hem toch niet serieus?", en: "You don't take him seriously, do you?", tags: ["hem","toch"], visuals: ["👤","👨","❓"] }
          ],
          natural: [
            { nl: "Neem jij de vroegste trein, want de vergadering in Antwerpen begint om acht uur?", en: "Are you taking the earliest train, since the meeting in Antwerp starts at eight?", tags: ["want","comparative"], visuals: ["👤","🚆","🏙️","⏰","❓"] },
            { nl: "Jij neemt meer vakantie dan Lars, hoewel je minder lang bij ons werkt.", en: "You take more holiday than Lars, although you haven't worked with us as long.", tags: ["hoewel","comparative","ons"], visuals: ["👤","🏖️","👨"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Neem jij iets uit de doos?", en: "Are you taking something from the box?", tags: ["iets"], visuals: ["👤","📦","❓"] },
            { nl: "Jij neemt niets zonder te vragen.", en: "You take nothing without asking.", tags: ["niets"], visuals: ["👤","❓"] }
          ],
          natural: [
            { nl: "Neem jij de rode fiets, omdat die kleiner is dan de blauwe?", en: "Are you taking the red bike, because it is smaller than the blue one?", tags: ["omdat","comparative"], visuals: ["👤","🚲","🔴","🔵","❓"] },
            { nl: "Jij neemt altijd het grootste koekje, maar vandaag is het de beurt van Strea.", en: "You always take the biggest biscuit, but today it is Strea's turn.", tags: ["maar","comparative"], visuals: ["👤","🍪","👧"] }
          ]
        }
      },
      hij_pres: {
        office: {
          simple: [
            { nl: "Lars neemt vandaag iets anders als lunch.", en: "Lars is having something different for lunch today.", tags: ["iets"], visuals: ["👨","📅","🍽️"] },
            { nl: "Lotte neemt hem apart na de vergadering.", en: "Lotte takes him aside after the meeting.", tags: ["hem"], visuals: ["👩","👨","📊"] }
          ],
          natural: [
            { nl: "Thomas neemt de tram, omdat hij in Gent dichter bij de halte woont.", en: "Thomas takes the tram, because in Ghent he lives closer to the stop.", tags: ["omdat","comparative"], visuals: ["👨","🚋","🏙️"] },
            { nl: "Lotte neemt de moeilijkste beslissingen, maar ze vraagt altijd eerst ons advies.", en: "Lotte takes the hardest decisions, but she always asks our advice first.", tags: ["maar","comparative"], visuals: ["👩","🤔","👥"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Hanu neemt iets van de picknickdeken.", en: "Hanu takes something from the picnic blanket.", tags: ["iets"], visuals: ["👦","🧺"] },
            { nl: "Strea neemt hem bij de hand.", en: "Strea takes him by the hand.", tags: ["hem"], visuals: ["👧","👦","🤝"] }
          ],
          natural: [
            { nl: "Krish neemt de langste glijbaan, want die is het spannendst.", en: "Krish takes the longest slide, because it is the most exciting.", tags: ["want","comparative"], visuals: ["👦","🛝","😆"] },
            { nl: "Hanu neemt de zwaarste tas, terwijl Strea de lichtste draagt.", en: "Hanu takes the heaviest bag, while Strea carries the lightest.", tags: ["terwijl","comparative"], visuals: ["👦","🎒","👧"] }
          ]
        }
      },
      ik_past: {
        office: {
          simple: [
            { nl: "Ik nam gisteren niets van de taart.", en: "Yesterday I took none of the cake.", tags: ["niets"], visuals: ["🧑","📅","🍰"] },
            { nl: "Ik nam iets te drinken in de kantine.", en: "I had something to drink in the canteen.", tags: ["iets"], visuals: ["🧑","🥤","🍽️"] }
          ],
          natural: [
            { nl: "Ik nam de trein naar Brussel, want met de auto duurt het langer.", en: "I took the train to Brussels, because by car it takes longer.", tags: ["want","comparative"], visuals: ["🧑","🚆","🏙️","🚗"] },
            { nl: "Ik nam een kortere route, omdat er een grote file was op de ring.", en: "I took a shorter route, because there was a big traffic jam on the ring road.", tags: ["omdat","comparative"], visuals: ["🧑","🗺️","🚗"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik nam iets uit de koekjesdoos.", en: "I took something from the biscuit box.", tags: ["iets"], visuals: ["👦","🍪"] },
            { nl: "Ik nam haar knuffel per ongeluk.", en: "I took her cuddly toy by accident.", tags: ["haar"], visuals: ["👦","👧","🧸"] }
          ],
          natural: [
            { nl: "Ik nam de kortste weg naar school, maar ik kwam toch te laat.", en: "I took the shortest way to school, but I was still late.", tags: ["maar","toch","comparative"], visuals: ["👦","🛤️","🏫","⏰"] },
            { nl: "Ik nam de grootste schop, want ik wilde het diepste gat graven.", en: "I took the biggest spade, because I wanted to dig the deepest hole.", tags: ["want","comparative"], visuals: ["👦","⛏️","🕳️"] }
          ]
        }
      },
      rest_past: {
        office: {
          simple: [
            { nl: "Wij namen iets te eten in Antwerpen.", en: "We had something to eat in Antwerp.", tags: ["iets"], visuals: ["👥","🍽️","🏙️"] },
            { nl: "Zij namen hem gisteren in vertrouwen.", en: "Yesterday they took him into their confidence.", tags: ["hem"], visuals: ["👥","👨","🤫"] }
          ],
          natural: [
            { nl: "Wij namen de lift, hoewel de trap eigenlijk sneller was.", en: "We took the lift, although the stairs were actually faster.", tags: ["hoewel","comparative"], visuals: ["👥","🛗","🪜"] },
            { nl: "Lars en Lotte namen een betere beslissing, want ze luisterden eerst naar het team.", en: "Lars and Lotte made a better decision, because they listened to the team first.", tags: ["want","comparative"], visuals: ["👨","👩","✅","👥"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij namen iets lekkers uit de tuin.", en: "We took something tasty from the garden.", tags: ["iets"], visuals: ["👥","🍓","🌳"] },
            { nl: "Krish en Strea namen hem bij de arm.", en: "Krish and Strea took him by the arm.", tags: ["hem"], visuals: ["👦","👧","👦","💪"] }
          ],
          natural: [
            { nl: "Zij namen de grootste boot, omdat Hanu ook mee wilde roeien.", en: "They took the biggest boat, because Hanu wanted to row along too.", tags: ["omdat","comparative"], visuals: ["👥","🚣","👦"] },
            { nl: "Jullie namen de bus, maar wij waren sneller met de fiets.", en: "You all took the bus, but we were faster by bike.", tags: ["maar","comparative"], visuals: ["👥","🚌","👥","🚲"] }
          ]
        }
      },
      participle: {
        office: {
          simple: [
            { nl: "Wij hebben iets genomen van het buffet.", en: "We have taken something from the buffet.", tags: ["iets"], visuals: ["👥","🍽️"] },
            { nl: "Zij hebben hem niet serieus genomen.", en: "They have not taken him seriously.", tags: ["hem"], visuals: ["👥","👨"] }
          ],
          natural: [
            { nl: "De genomen beslissing is beter dan de vorige, dus het team is tevreden.", en: "The decision taken is better than the previous one, so the team is satisfied.", tags: ["dus","comparative"], visuals: ["✅","👍","👥","😊"] },
            { nl: "Lars en Thomas hebben de laatste trein genomen, want de vergadering duurde langer.", en: "Lars and Thomas took the last train, because the meeting lasted longer.", tags: ["want","comparative"], visuals: ["👨","👨","🚆","⏰"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Jullie hebben niets genomen van de taart.", en: "You all have taken none of the cake.", tags: ["niets"], visuals: ["👥","🍰"] },
            { nl: "Wij hebben iets genomen uit de fruitschaal.", en: "We have taken something from the fruit bowl.", tags: ["iets"], visuals: ["👥","🍎"] }
          ],
          natural: [
            { nl: "De genomen foto is mooier dan de vorige, want Strea lacht er nu op.", en: "The photo we took is nicer than the previous one, because Strea is smiling in it now.", tags: ["want","comparative"], visuals: ["📸","😍","👧","😄"] },
            { nl: "Krish en Hanu hebben de langste weg genomen, dus ze kwamen later thuis.", en: "Krish and Hanu took the longest way, so they came home later.", tags: ["dus","comparative"], visuals: ["👦","👦","🛤️","🏠"] }
          ]
        }
      },
      perfect: {
        office: {
          simple: [
            { nl: "Ik heb iets genomen tegen de hoofdpijn.", en: "I have taken something for the headache.", tags: ["iets"], visuals: ["🧑","💊","🤕"] },
            { nl: "Lotte heeft hem in dienst genomen.", en: "Lotte has hired him.", tags: ["hem"], visuals: ["👩","👨","🤝"] }
          ],
          natural: [
            { nl: "Thomas heeft een langere pauze genomen, omdat hij gisteren tot middernacht werkte.", en: "Thomas has taken a longer break, because he worked until midnight yesterday.", tags: ["omdat","comparative"], visuals: ["👨","☕","🌙"] },
            { nl: "Heb jij de snelste route genomen, want je bent al in Brussel?", en: "Did you take the fastest route, because you are already in Brussels?", tags: ["want","comparative"], visuals: ["👤","🗺️","🏙️","❓"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik heb niets uit de kast genomen.", en: "I have taken nothing from the cupboard.", tags: ["niets"], visuals: ["👦","🗄️"] },
            { nl: "Strea heeft hem bij de hand genomen.", en: "Strea has taken him by the hand.", tags: ["hem"], visuals: ["👧","👦","🤝"] }
          ],
          natural: [
            { nl: "Hanu heeft de zwaarste steen genomen, want hij wil de sterkste zijn.", en: "Hanu has taken the heaviest stone, because he wants to be the strongest.", tags: ["want","comparative"], visuals: ["👦","🪨","💪"] },
            { nl: "Heb jij een kleiner bord genomen, omdat je minder honger hebt?", en: "Did you take a smaller plate, because you are less hungry?", tags: ["omdat","comparative"], visuals: ["👤","🍽️","❓"] }
          ]
        }
      },
      pluperfect: {
        office: {
          simple: [
            { nl: "Ik had iets genomen tegen de griep.", en: "I had taken something for the flu.", tags: ["iets"], visuals: ["🧑","💊","🤧"] },
            { nl: "Lotte had hem al in dienst genomen.", en: "Lotte had already hired him.", tags: ["hem"], visuals: ["👩","👨","🤝"] }
          ],
          natural: [
            { nl: "Wij hadden de auto genomen, maar de trein was veel sneller geweest.", en: "We had taken the car, but the train would have been much faster.", tags: ["maar","comparative"], visuals: ["👥","🚗","🚆","⚡"] },
            { nl: "Lars had een grotere kamer genomen, omdat hij met zijn gezin naar Gent kwam.", en: "Lars had taken a bigger room, because he came to Ghent with his family.", tags: ["omdat","comparative"], visuals: ["👨","🏨","👪","🏙️"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik had iets uit de koelkast genomen.", en: "I had taken something from the fridge.", tags: ["iets"], visuals: ["👦","🥛"] },
            { nl: "Hanu had niets van de chips genomen.", en: "Hanu had taken none of the crisps.", tags: ["niets"], visuals: ["👦","🥔"] }
          ],
          natural: [
            { nl: "Strea had de kortste weg genomen, dus ze was eerder thuis dan wij.", en: "Strea had taken the shortest way, so she was home earlier than us.", tags: ["dus","comparative"], visuals: ["👧","🛤️","🏠"] },
            { nl: "Wij hadden de grootste emmer genomen, want het zandkasteel moest enorm worden.", en: "We had taken the biggest bucket, because the sandcastle had to be enormous.", tags: ["want","comparative"], visuals: ["👥","🪣","🏰"] }
          ]
        }
      },
      future: {
        office: {
          simple: [
            { nl: "Ik zal iets nemen van de koffiekar.", en: "I will have something from the coffee cart.", tags: ["iets"], visuals: ["🧑","☕"] },
            { nl: "Lotte zal hem niet in dienst nemen.", en: "Lotte will not hire him.", tags: ["hem"], visuals: ["👩","👨"] }
          ],
          natural: [
            { nl: "Wij zullen de vroegste trein nemen, want de klant in Antwerpen wacht niet graag.", en: "We will take the earliest train, because the client in Antwerp doesn't like to wait.", tags: ["want","comparative"], visuals: ["👥","🚆","👤","🏙️"] },
            { nl: "Thomas zal een langere vakantie nemen, omdat hij dit jaar het meest werkte.", en: "Thomas will take a longer holiday, because he worked the most this year.", tags: ["omdat","comparative"], visuals: ["👨","🏖️","💪"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zal iets nemen uit de fruitmand.", en: "I will take something from the fruit basket.", tags: ["iets"], visuals: ["👦","🍌","🧺"] },
            { nl: "Strea zal hem bij de hand nemen.", en: "Strea will take him by the hand.", tags: ["hem"], visuals: ["👧","👦","🤝"] }
          ],
          natural: [
            { nl: "Hanu zal de grootste emmer nemen, want hij kan het meeste water dragen.", en: "Hanu will take the biggest bucket, because he can carry the most water.", tags: ["want","comparative"], visuals: ["👦","🪣","💧"] },
            { nl: "Wij zullen de bus nemen, omdat de weg naar het bos langer is.", en: "We will take the bus, because the road to the forest is longer.", tags: ["omdat","comparative"], visuals: ["👥","🚌","🌲"] }
          ]
        }
      },
      conditional: {
        office: {
          simple: [
            { nl: "Ik zou iets lichters nemen als lunch.", en: "I would have something lighter for lunch.", tags: ["iets","comparative"], visuals: ["🧑","🥗"] },
            { nl: "Lotte zou hem meteen in dienst nemen.", en: "Lotte would hire him right away.", tags: ["hem"], visuals: ["👩","👨","🤝"] }
          ],
          natural: [
            { nl: "Ik zou de trein nemen, want de auto is in de spits veel trager.", en: "I would take the train, because the car is much slower in rush hour.", tags: ["want","comparative"], visuals: ["🧑","🚆","🚗","🐢"] },
            { nl: "Lars zou liever een pauze nemen, maar de deadline is vandaag.", en: "Lars would rather take a break, but the deadline is today.", tags: ["maar","comparative"], visuals: ["👨","☕","⏰"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zou niets nemen zonder te vragen.", en: "I would take nothing without asking.", tags: ["niets"], visuals: ["👦","❓"] },
            { nl: "Krish zou haar bij de hand nemen.", en: "Krish would take her by the hand.", tags: ["haar"], visuals: ["👦","👧","🤝"] }
          ],
          natural: [
            { nl: "Strea zou de kleinste pup nemen, omdat die het schattigst is.", en: "Strea would take the smallest puppy, because it is the cutest.", tags: ["omdat","comparative"], visuals: ["👧","🐶","🥰"] },
            { nl: "Wij zouden een grotere tent nemen, maar die past niet in de auto.", en: "We would take a bigger tent, but it doesn't fit in the car.", tags: ["maar","comparative"], visuals: ["👥","⛺","🚗"] }
          ]
        }
      },
      imperative: {
        office: {
          simple: [
            { nl: "Neem iets lekkers van het buffet!", en: "Take something tasty from the buffet!", tags: ["iets"], visuals: ["✋","🍰","🍽️"] },
            { nl: "Neem hem als voorbeeld voor je presentatie.", en: "Take him as an example for your presentation.", tags: ["hem"], visuals: ["✋","👨","📊"] }
          ],
          natural: [
            { nl: "Neem de trein naar Brussel, want met de auto ben je veel langer onderweg.", en: "Take the train to Brussels, because by car you are on the road much longer.", tags: ["want","comparative"], visuals: ["✋","🚆","🏙️","🚗"] },
            { nl: "Neem een kortere pauze, omdat de klant om twee uur belt.", en: "Take a shorter break, because the client is calling at two o'clock.", tags: ["omdat","comparative"], visuals: ["✋","☕","👤","📞"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Neem niets zonder het eerst te vragen!", en: "Don't take anything without asking first!", tags: ["niets"], visuals: ["✋","❓"] },
            { nl: "Neem haar bij de hand, Krish!", en: "Take her by the hand, Krish!", tags: ["haar"], visuals: ["✋","👧","🤝","👦"] }
          ],
          natural: [
            { nl: "Neem de kleinste schep, want de grote is te zwaar voor jou.", en: "Take the smallest scoop, because the big one is too heavy for you.", tags: ["want","comparative"], visuals: ["✋","🥄","💪"] },
            { nl: "Neem een warmere jas, omdat het buiten kouder is dan gisteren.", en: "Take a warmer coat, because it is colder outside than yesterday.", tags: ["omdat","comparative"], visuals: ["✋","🧥","🥶"] }
          ]
        }
      },
      passive_pres: {
        office: {
          simple: [
            { nl: "Er wordt hier niets genomen zonder toestemming.", en: "Nothing is taken here without permission.", tags: ["niets"], visuals: ["✋","✅"] },
            { nl: "De beslissing wordt door hem genomen.", en: "The decision is taken by him.", tags: ["hem"], visuals: ["✅","👨"] }
          ],
          natural: [
            { nl: "De beslissingen worden nu sneller genomen, omdat het team kleiner is.", en: "Decisions are now taken faster, because the team is smaller.", tags: ["omdat","comparative"], visuals: ["✅","⚡","👥"] },
            { nl: "De trein wordt vaker genomen dan de auto, want parkeren in Gent is duur.", en: "The train is taken more often than the car, because parking in Ghent is expensive.", tags: ["want","comparative"], visuals: ["🚆","🚗","🅿️","💶"] }
          ]
        },
        kids: {
          simple: [
            { nl: "De foto wordt door haar genomen.", en: "The photo is taken by her.", tags: ["haar"], visuals: ["📸","👧"] },
            { nl: "Er wordt niets uit de snoeppot genomen.", en: "Nothing is taken from the sweet jar.", tags: ["niets"], visuals: ["🍬","🫙"] }
          ],
          natural: [
            { nl: "De bus wordt vaker genomen in de winter, want dan is het kouder.", en: "The bus is taken more often in winter, because then it is colder.", tags: ["want","comparative"], visuals: ["🚌","❄️","🥶"] },
            { nl: "De mooiste foto wordt door Strea genomen, omdat zij de beste camera heeft.", en: "The nicest photo is taken by Strea, because she has the best camera.", tags: ["omdat","comparative"], visuals: ["📸","👧"] }
          ]
        }
      },
      passive_past: {
        office: {
          simple: [
            { nl: "De beslissing werd door niemand genomen.", en: "The decision was taken by nobody.", tags: ["niemand"], visuals: ["✅"] },
            { nl: "Er werd iets genomen uit de kassa.", en: "Something was taken from the till.", tags: ["iets"], visuals: ["💶","🗃️"] }
          ],
          natural: [
            { nl: "Het besluit werd sneller genomen, omdat Lotte de cijfers duidelijk uitlegde.", en: "The decision was taken faster, because Lotte explained the figures clearly.", tags: ["omdat","comparative"], visuals: ["📋","⚡","👩","📊"] },
            { nl: "De trein werd genomen, maar de auto was eigenlijk goedkoper geweest.", en: "The train was taken, but the car would actually have been cheaper.", tags: ["maar","comparative"], visuals: ["🚆","🚗","💶"] }
          ]
        },
        kids: {
          simple: [
            { nl: "De foto werd door hem genomen.", en: "The photo was taken by him.", tags: ["hem"], visuals: ["📸","👦"] },
            { nl: "Er werd niets van de taart genomen.", en: "None of the cake was taken.", tags: ["niets"], visuals: ["🍰"] }
          ],
          natural: [
            { nl: "De klasfoto werd buiten genomen, want daar was het licht veel mooier.", en: "The class photo was taken outside, because the light was much nicer there.", tags: ["want","comparative"], visuals: ["📸","🌳","☀️"] },
            { nl: "De langste weg werd genomen, omdat Hanu de eendjes wilde zien.", en: "The longest way was taken, because Hanu wanted to see the ducklings.", tags: ["omdat","comparative"], visuals: ["🛤️","👦","🦆"] }
          ]
        }
      }
    }
  },
  // ============================== BRENGEN ==============================
  {
    cat: "Giving & Getting", en: "to bring", nl: "brengen", emoji: "🚚",
    ik: "breng", jij: "brengt", hij: "brengt", pastIk: "bracht", pastRest: "brachten",
    participle: "gebracht", aux: "hebben", pp: "wordt gebracht", pp2: "werd gebracht",
    sentences: {
      infinitive: {
        office: {
          simple: [
            { nl: "Wij brengen hem straks naar het station.", en: "We'll take him to the station later.", tags: ["hem"], visuals: ["👥","👨","🚉"] },
            { nl: "Jullie brengen iets lekkers naar de vergadering.", en: "You all bring something tasty to the meeting.", tags: ["iets"], visuals: ["👥","🍰","📊"] }
          ],
          natural: [
            { nl: "Wij brengen de klant liever naar Gent, want ons kantoor daar is mooier.", en: "We prefer to bring the client to Ghent, because our office there is nicer.", tags: ["want","comparative"], visuals: ["👥","👤","🏙️","🏢"] },
            { nl: "Zij brengen de pakjes sneller dan vroeger, omdat de koerier een elektrische bestelwagen heeft.", en: "They deliver the parcels faster than before, because the courier has an electric van.", tags: ["omdat","comparative"], visuals: ["👥","📦","⚡","🚐"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij brengen haar naar de muziekschool.", en: "We take her to music school.", tags: ["haar"], visuals: ["👥","👧","🎵","🏫"] },
            { nl: "Krish en Hanu brengen iets naar oma.", en: "Krish and Hanu bring something to grandma.", tags: ["iets"], visuals: ["👦","👦","🎁","👵"] }
          ],
          natural: [
            { nl: "Zij brengen de hond naar de dierenarts, omdat hij trager loopt dan gewoonlijk.", en: "They take the dog to the vet, because he is walking slower than usual.", tags: ["omdat","comparative"], visuals: ["👥","🐶","👩‍⚕️","🐢"] },
            { nl: "Wij brengen de grootste pompoen naar school, maar Hanu moet hem dragen.", en: "We bring the biggest pumpkin to school, but Hanu has to carry it.", tags: ["maar","comparative","hem"], visuals: ["👥","🎃","🏫","👦"] }
          ]
        }
      },
      ik_pres: {
        office: {
          simple: [
            { nl: "Ik breng hem morgen naar de luchthaven.", en: "I'm taking him to the airport tomorrow.", tags: ["hem"], visuals: ["🧑","👨","📅","✈️"] },
            { nl: "Ik breng iets naar de postkamer.", en: "I'm bringing something to the mail room.", tags: ["iets"], visuals: ["🧑","📦","📮"] }
          ],
          natural: [
            { nl: "Ik breng de documenten zelf naar Brussel, want dat is sneller dan de post.", en: "I bring the documents to Brussels myself, because that is faster than the post.", tags: ["want","comparative"], visuals: ["🧑","📄","🏙️","⚡","📮"] },
            { nl: "Ik breng de kinderen naar school, terwijl Lars de vroegste vergadering leidt.", en: "I take the children to school, while Lars leads the earliest meeting.", tags: ["terwijl","comparative"], visuals: ["🧑","👦","🏫","👨","📊"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik breng haar een glas water.", en: "I bring her a glass of water.", tags: ["haar"], visuals: ["👦","👧","🥛"] },
            { nl: "Ik breng iets moois naar de juf.", en: "I bring something pretty to the teacher.", tags: ["iets"], visuals: ["👦","🎁","👩‍🏫"] }
          ],
          natural: [
            { nl: "Ik breng de kleinste kip naar binnen, want het is buiten kouder geworden.", en: "I bring the smallest chicken inside, because it has got colder outside.", tags: ["want","comparative"], visuals: ["👦","🐔","🏠","🥶"] },
            { nl: "Ik breng de bal naar Hanu, omdat hij het verst kan gooien.", en: "I bring the ball to Hanu, because he can throw the furthest.", tags: ["omdat","comparative"], visuals: ["👦","⚽","👦"] }
          ]
        }
      },
      jij_pres: {
        office: {
          simple: [
            { nl: "Breng jij hem straks naar huis?", en: "Will you take him home later?", tags: ["hem"], visuals: ["👤","👨","🏠","❓"] },
            { nl: "Jij brengt iets te drinken voor iedereen.", en: "You bring something to drink for everyone.", tags: ["iets"], visuals: ["👤","🥤","👥"] }
          ],
          natural: [
            { nl: "Breng jij de laptop naar IT, want de mijne is nog trager geworden?", en: "Will you take the laptop to IT, because mine has got even slower?", tags: ["want","comparative"], visuals: ["👤","💻","🔧","🐢","❓"] },
            { nl: "Jij brengt altijd de beste koffie, omdat je bij de duurste bar stopt.", en: "You always bring the best coffee, because you stop at the most expensive bar.", tags: ["omdat","comparative"], visuals: ["👤","☕","🏪"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Breng jij haar naar de turnles?", en: "Are you taking her to gym class?", tags: ["haar"], visuals: ["👤","👧","🤸","❓"] },
            { nl: "Jij brengt niets voor de picknick.", en: "You bring nothing for the picnic.", tags: ["niets"], visuals: ["👤","🧺"] }
          ],
          natural: [
            { nl: "Breng jij de kleinste vlieger, want de grote is vandaag te zwaar?", en: "Will you bring the smallest kite, because the big one is too heavy today?", tags: ["want","comparative"], visuals: ["👤","🪁","❓"] },
            { nl: "Jij brengt de bal, terwijl Hanu de grootste doelpalen klaarzet.", en: "You bring the ball, while Hanu sets up the biggest goalposts.", tags: ["terwijl","comparative"], visuals: ["👤","⚽","👦","🥅"] }
          ]
        }
      },
      hij_pres: {
        office: {
          simple: [
            { nl: "Lars brengt haar naar het station.", en: "Lars takes her to the station.", tags: ["haar"], visuals: ["👨","👩","🚉"] },
            { nl: "Thomas brengt iets lekkers voor het team.", en: "Thomas brings something tasty for the team.", tags: ["iets"], visuals: ["👨","🍰","👥"] }
          ],
          natural: [
            { nl: "De koerier brengt het pakket later, omdat de file in Antwerpen langer is.", en: "The courier brings the parcel later, because the traffic jam in Antwerp is longer.", tags: ["omdat","comparative"], visuals: ["🚚","📦","🏙️","🚗"] },
            { nl: "Lotte brengt de klant naar het beste restaurant, want het contract is belangrijk.", en: "Lotte takes the client to the best restaurant, because the contract is important.", tags: ["want","comparative"], visuals: ["👩","👤","🍽️","📄"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Hanu brengt hem een kop warme chocomelk.", en: "Hanu brings him a cup of hot chocolate.", tags: ["hem"], visuals: ["👦","👦","☕"] },
            { nl: "Strea brengt iets naar de buurvrouw.", en: "Strea brings something to the neighbour.", tags: ["iets"], visuals: ["👧","🎁","👵"] }
          ],
          natural: [
            { nl: "Papa brengt Krish naar school, want het regent harder dan gisteren.", en: "Dad takes Krish to school, because it is raining harder than yesterday.", tags: ["want","comparative"], visuals: ["👨","👦","🏫","🌧️"] },
            { nl: "Hanu brengt de zwaarste stoelen naar buiten, terwijl Strea de tafel dekt.", en: "Hanu carries the heaviest chairs outside, while Strea sets the table.", tags: ["terwijl","comparative"], visuals: ["👦","🪑","👧","🍽️"] }
          ]
        }
      },
      ik_past: {
        office: {
          simple: [
            { nl: "Ik bracht hem gisteren naar de dokter.", en: "Yesterday I took him to the doctor.", tags: ["hem"], visuals: ["🧑","👨","📅","👨‍⚕️"] },
            { nl: "Ik bracht iets lekkers voor de collega's.", en: "I brought something tasty for the colleagues.", tags: ["iets"], visuals: ["🧑","🍰","👥"] }
          ],
          natural: [
            { nl: "Ik bracht de klant naar Antwerpen, want de trein was trager dan de auto.", en: "I took the client to Antwerp, because the train was slower than the car.", tags: ["want","comparative"], visuals: ["🧑","👤","🏙️","🚆","🚗"] },
            { nl: "Ik bracht het pakket zelf, omdat de koerier steeds later kwam.", en: "I brought the parcel myself, because the courier kept coming later.", tags: ["omdat","comparative"], visuals: ["🧑","📦","🚚","⏰"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik bracht haar een tekening van een draak.", en: "I brought her a drawing of a dragon.", tags: ["haar"], visuals: ["👦","👧","🎨","🐉"] },
            { nl: "Ik bracht iets naar de nieuwe buren.", en: "I brought something to the new neighbours.", tags: ["iets"], visuals: ["👦","🎁","🏠"] }
          ],
          natural: [
            { nl: "Ik bracht de grootste schelp naar huis, maar Strea vond een mooiere.", en: "I brought the biggest shell home, but Strea found a prettier one.", tags: ["maar","comparative"], visuals: ["👦","🐚","🏠","👧"] },
            { nl: "Ik bracht de kat binnen, want het werd buiten steeds kouder.", en: "I brought the cat inside, because it was getting colder and colder outside.", tags: ["want","comparative"], visuals: ["👦","🐱","🏠","🥶"] }
          ]
        }
      },
      rest_past: {
        office: {
          simple: [
            { nl: "Wij brachten haar bloemen in het ziekenhuis.", en: "We brought her flowers in hospital.", tags: ["haar"], visuals: ["👥","👩","💐","🏥"] },
            { nl: "Zij brachten niets naar de vergadering.", en: "They brought nothing to the meeting.", tags: ["niets"], visuals: ["👥","📊"] }
          ],
          natural: [
            { nl: "Lars en Thomas brachten de servers naar Brussel, omdat het datacenter daar groter is.", en: "Lars and Thomas took the servers to Brussels, because the data centre there is bigger.", tags: ["omdat","comparative"], visuals: ["👨","👨","🖥️","🏙️"] },
            { nl: "Jullie brachten de offerte vroeger dan gepland, dus de klant was zeer tevreden.", en: "You all delivered the quote earlier than planned, so the client was very satisfied.", tags: ["dus","comparative"], visuals: ["👥","📄","⏰","😊"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij brachten hem een stukje taart.", en: "We brought him a piece of cake.", tags: ["hem"], visuals: ["👥","👦","🍰"] },
            { nl: "Zij brachten iets lekkers naar de klas.", en: "They brought something tasty to class.", tags: ["iets"], visuals: ["👥","🍪","🏫"] }
          ],
          natural: [
            { nl: "Krish en Strea brachten de hond naar huis, want hij liep verder dan normaal.", en: "Krish and Strea brought the dog home, because he had wandered further than usual.", tags: ["want","comparative"], visuals: ["👦","👧","🐶","🏠"] },
            { nl: "Wij brachten de kleinste kuikentjes naar binnen, omdat het buiten hard waaide.", en: "We brought the smallest chicks inside, because it was very windy outside.", tags: ["omdat","comparative"], visuals: ["👥","🐥","🏠","💨"] }
          ]
        }
      },
      participle: {
        office: {
          simple: [
            { nl: "Wij hebben hem naar het station gebracht.", en: "We have taken him to the station.", tags: ["hem"], visuals: ["👥","👨","🚉"] },
            { nl: "Zij hebben iets naar de klant gebracht.", en: "They have brought something to the client.", tags: ["iets"], visuals: ["👥","📦","👤"] }
          ],
          natural: [
            { nl: "De gebrachte pakketten zijn groter dan verwacht, dus Thomas helpt met dragen.", en: "The delivered parcels are bigger than expected, so Thomas helps carry them.", tags: ["dus","comparative"], visuals: ["📦","📏","👨","💪"] },
            { nl: "Lars en Lotte hebben de klant naar Gent gebracht, want daar is de beste demoruimte.", en: "Lars and Lotte have taken the client to Ghent, because the best demo room is there.", tags: ["want","comparative"], visuals: ["👨","👩","👤","🏙️"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Jullie hebben haar naar huis gebracht.", en: "You all have taken her home.", tags: ["haar"], visuals: ["👥","👧","🏠"] },
            { nl: "Wij hebben niets naar de juf gebracht.", en: "We have brought nothing to the teacher.", tags: ["niets"], visuals: ["👥","👩‍🏫"] }
          ],
          natural: [
            { nl: "Het gebrachte hooi is droger dan gisteren, dus de konijnen eten het graag.", en: "The hay that was brought is drier than yesterday, so the rabbits like eating it.", tags: ["dus","comparative"], visuals: ["🌾","☀️","🐰"] },
            { nl: "Krish en Hanu hebben de grootste tak gebracht, omdat ze een hut bouwen.", en: "Krish and Hanu have brought the biggest branch, because they are building a hut.", tags: ["omdat","comparative"], visuals: ["👦","👦","🌿","🛖"] }
          ]
        }
      },
      perfect: {
        office: {
          simple: [
            { nl: "Ik heb hem naar de luchthaven gebracht.", en: "I have taken him to the airport.", tags: ["hem"], visuals: ["🧑","👨","✈️"] },
            { nl: "Heeft Thomas iets naar de postkamer gebracht?", en: "Has Thomas brought something to the mail room?", tags: ["iets"], visuals: ["👨","📦","📮","❓"] }
          ],
          natural: [
            { nl: "Lotte heeft het contract zelf gebracht, omdat de klant het sneller wilde tekenen.", en: "Lotte has delivered the contract herself, because the client wanted to sign it sooner.", tags: ["omdat","comparative"], visuals: ["👩","📄","👤","✍️"] },
            { nl: "Heb jij de laptop naar IT gebracht, want hij werkt nu veel beter?", en: "Did you take the laptop to IT, because it works much better now?", tags: ["want","comparative"], visuals: ["👤","💻","🔧","👍","❓"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik heb haar een glas melk gebracht.", en: "I have brought her a glass of milk.", tags: ["haar"], visuals: ["👦","👧","🥛"] },
            { nl: "Strea heeft iets naar de klas gebracht.", en: "Strea has brought something to class.", tags: ["iets"], visuals: ["👧","🎁","🏫"] }
          ],
          natural: [
            { nl: "Hanu heeft de zwaarste doos gebracht, want hij is het sterkst.", en: "Hanu has brought the heaviest box, because he is the strongest.", tags: ["want","comparative"], visuals: ["👦","📦","💪"] },
            { nl: "Heb jij de bal naar het veld gebracht, omdat de match vroeger begint?", en: "Did you bring the ball to the pitch, because the match starts earlier?", tags: ["omdat","comparative"], visuals: ["👤","⚽","🏟️","❓"] }
          ]
        }
      },
      pluperfect: {
        office: {
          simple: [
            { nl: "Ik had hem al naar huis gebracht.", en: "I had already taken him home.", tags: ["hem"], visuals: ["🧑","👨","🏠"] },
            { nl: "Lotte had iets lekkers gebracht voor iedereen.", en: "Lotte had brought something tasty for everyone.", tags: ["iets"], visuals: ["👩","🍰","👥"] }
          ],
          natural: [
            { nl: "Wij hadden de klant naar het hotel gebracht, maar zijn kamer was kleiner dan gereserveerd.", en: "We had taken the client to the hotel, but his room was smaller than booked.", tags: ["maar","comparative"], visuals: ["👥","👤","🏨"] },
            { nl: "Thomas had de printer naar Brussel gebracht, omdat ze daar een betere technieker hebben.", en: "Thomas had taken the printer to Brussels, because they have a better technician there.", tags: ["omdat","comparative"], visuals: ["👨","🖨️","🏙️","🔧"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik had haar een bosje bloemen gebracht.", en: "I had brought her a bunch of flowers.", tags: ["haar"], visuals: ["👦","👧","💐"] },
            { nl: "Krish had niets naar de picknick gebracht.", en: "Krish had brought nothing to the picnic.", tags: ["niets"], visuals: ["👦","🧺"] }
          ],
          natural: [
            { nl: "Strea had de kleinste poes naar binnen gebracht, want buiten was het kouder.", en: "Strea had brought the smallest cat inside, because it was colder outside.", tags: ["want","comparative"], visuals: ["👧","🐱","🏠","🥶"] },
            { nl: "Wij hadden de vlieger naar het strand gebracht, maar daar waaide het minder.", en: "We had brought the kite to the beach, but there was less wind there.", tags: ["maar","comparative"], visuals: ["👥","🪁","🏖️"] }
          ]
        }
      },
      future: {
        office: {
          simple: [
            { nl: "Ik zal hem morgen naar Brussel brengen.", en: "I will take him to Brussels tomorrow.", tags: ["hem"], visuals: ["🧑","👨","📅","🏙️"] },
            { nl: "Thomas zal iets lekkers naar het feest brengen.", en: "Thomas will bring something tasty to the party.", tags: ["iets"], visuals: ["👨","🍰","🎉"] }
          ],
          natural: [
            { nl: "Wij zullen het pakket zelf brengen, want de koerier is trager dan beloofd.", en: "We will deliver the parcel ourselves, because the courier is slower than promised.", tags: ["want","comparative"], visuals: ["👥","📦","🚚","🐢"] },
            { nl: "Lotte zal de klant naar Gent brengen, omdat de demo daar het beste werkt.", en: "Lotte will take the client to Ghent, because the demo works best there.", tags: ["omdat","comparative"], visuals: ["👩","👤","🏙️","💻"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zal haar morgen naar school brengen.", en: "I will take her to school tomorrow.", tags: ["haar"], visuals: ["👦","👧","📅","🏫"] },
            { nl: "Hanu zal iets naar de juf brengen.", en: "Hanu will bring something to the teacher.", tags: ["iets"], visuals: ["👦","🎁","👩‍🏫"] }
          ],
          natural: [
            { nl: "Papa zal ons naar het zwembad brengen, want het ligt verder dan het park.", en: "Dad will take us to the swimming pool, because it is further than the park.", tags: ["want","comparative","ons"], visuals: ["👨","👥","🏊","🌳"] },
            { nl: "Strea zal de grootste taart brengen, maar Krish brengt de kaarsjes.", en: "Strea will bring the biggest cake, but Krish is bringing the candles.", tags: ["maar","comparative"], visuals: ["👧","🎂","👦","🕯️"] }
          ]
        }
      },
      conditional: {
        office: {
          simple: [
            { nl: "Ik zou hem graag naar huis brengen.", en: "I would gladly take him home.", tags: ["hem"], visuals: ["🧑","👨","🏠"] },
            { nl: "Lars zou niets naar die vergadering brengen.", en: "Lars would bring nothing to that meeting.", tags: ["niets"], visuals: ["👨","📊"] }
          ],
          natural: [
            { nl: "Ik zou de documenten zelf brengen, maar de trein naar Antwerpen is trager vandaag.", en: "I would bring the documents myself, but the train to Antwerp is slower today.", tags: ["maar","comparative"], visuals: ["🧑","📄","🚆","🏙️","🐢"] },
            { nl: "Lotte zou de klant liever naar Gent brengen, omdat het kantoor daar mooier is.", en: "Lotte would rather take the client to Ghent, because the office there is nicer.", tags: ["omdat","comparative"], visuals: ["👩","👤","🏙️","🏢"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zou haar een warme deken brengen.", en: "I would bring her a warm blanket.", tags: ["haar"], visuals: ["👦","👧","🛏️"] },
            { nl: "Hanu zou iets lekkers naar oma brengen.", en: "Hanu would bring something tasty to grandma.", tags: ["iets"], visuals: ["👦","🍪","👵"] }
          ],
          natural: [
            { nl: "Krish zou de hond naar het park brengen, want daar kan hij sneller rennen.", en: "Krish would take the dog to the park, because he can run faster there.", tags: ["want","comparative"], visuals: ["👦","🐶","🌳","🏃"] },
            { nl: "Wij zouden meer appels naar de markt brengen, maar de mand is al vol.", en: "We would bring more apples to the market, but the basket is already full.", tags: ["maar","comparative"], visuals: ["👥","🍎","🧺"] }
          ]
        }
      },
      imperative: {
        office: {
          simple: [
            { nl: "Breng hem straks even naar het station.", en: "Take him to the station later.", tags: ["hem"], visuals: ["🚚","👨","🚉"] },
            { nl: "Breng iets te drinken naar de vergaderzaal.", en: "Bring something to drink to the meeting room.", tags: ["iets"], visuals: ["🚚","🥤","📊"] }
          ],
          natural: [
            { nl: "Breng het pakket vandaag, want morgen is de klant in Antwerpen minder bereikbaar.", en: "Deliver the parcel today, because tomorrow the client in Antwerp is harder to reach.", tags: ["want","comparative"], visuals: ["📦","📅","👤","🏙️"] },
            { nl: "Breng de laptop naar IT, omdat hij steeds trager wordt.", en: "Take the laptop to IT, because it keeps getting slower.", tags: ["omdat","comparative"], visuals: ["💻","🔧","🐢"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Breng haar een glaasje water, Hanu!", en: "Bring her a glass of water, Hanu!", tags: ["haar"], visuals: ["👧","🥛","👦"] },
            { nl: "Breng niets vies naar binnen, Krish!", en: "Don't bring anything dirty inside, Krish!", tags: ["niets"], visuals: ["🏠","👦"] }
          ],
          natural: [
            { nl: "Breng de hoogste stoel naar de klas, want Strea kan niet bij de tafel.", en: "Bring the highest chair to the classroom, because Strea can't reach the table.", tags: ["want","comparative"], visuals: ["🪑","🏫","👧"] },
            { nl: "Breng de hond naar binnen, omdat het buiten kouder wordt.", en: "Bring the dog inside, because it is getting colder outside.", tags: ["omdat","comparative"], visuals: ["🐶","🏠","🥶"] }
          ]
        }
      },
      passive_pres: {
        office: {
          simple: [
            { nl: "Het pakket wordt vandaag door hem gebracht.", en: "The parcel is being delivered by him today.", tags: ["hem"], visuals: ["📦","📅","👨"] },
            { nl: "Er wordt iets lekkers gebracht voor de lunch.", en: "Something tasty is being brought for lunch.", tags: ["iets"], visuals: ["🍰","🥪"] }
          ],
          natural: [
            { nl: "De pakketten worden nu sneller gebracht, omdat de koerier een kortere route rijdt.", en: "The parcels are now delivered faster, because the courier drives a shorter route.", tags: ["omdat","comparative"], visuals: ["📦","⚡","🚚","🗺️"] },
            { nl: "De koffie wordt naar de zaal gebracht, want de vergadering duurt langer dan gepland.", en: "The coffee is brought to the room, because the meeting is lasting longer than planned.", tags: ["want","comparative"], visuals: ["☕","📊","⏰"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Het ontbijt wordt naar haar gebracht.", en: "Breakfast is brought to her.", tags: ["haar"], visuals: ["🥐","👧"] },
            { nl: "Er wordt iets lekkers naar de klas gebracht.", en: "Something tasty is brought to the classroom.", tags: ["iets"], visuals: ["🍪","🏫"] }
          ],
          natural: [
            { nl: "De kinderen worden met de bus gebracht, want de school is verder dan vroeger.", en: "The children are taken by bus, because the school is further away than before.", tags: ["want","comparative"], visuals: ["👥","🚌","🏫"] },
            { nl: "Het grootste cadeau wordt door Hanu gebracht, omdat hij het sterkst is.", en: "The biggest present is brought by Hanu, because he is the strongest.", tags: ["omdat","comparative"], visuals: ["🎁","👦","💪"] }
          ]
        }
      },
      passive_past: {
        office: {
          simple: [
            { nl: "De brief werd door niemand gebracht.", en: "The letter was delivered by nobody.", tags: ["niemand"], visuals: ["✉️"] },
            { nl: "Er werd iets naar zijn bureau gebracht.", en: "Something was brought to his desk.", tags: ["iets"], visuals: ["📦","🗄️"] }
          ],
          natural: [
            { nl: "De servers werden naar Gent gebracht, omdat het datacenter daar veiliger is.", en: "The servers were taken to Ghent, because the data centre there is safer.", tags: ["omdat","comparative"], visuals: ["🖥️","🏙️","🔒"] },
            { nl: "Het contract werd later gebracht, maar de klant tekende sneller dan verwacht.", en: "The contract was delivered later, but the client signed faster than expected.", tags: ["maar","comparative"], visuals: ["📄","⏰","👤","✍️"] }
          ]
        },
        kids: {
          simple: [
            { nl: "De taart werd door haar gebracht.", en: "The cake was brought by her.", tags: ["haar"], visuals: ["🎂","👧"] },
            { nl: "Er werd niets naar de klas gebracht.", en: "Nothing was brought to the classroom.", tags: ["niets"], visuals: ["🏫"] }
          ],
          natural: [
            { nl: "De kuikentjes werden naar binnen gebracht, want de nacht was kouder dan gisteren.", en: "The chicks were brought inside, because the night was colder than yesterday.", tags: ["want","comparative"], visuals: ["🐥","🏠","🌙","🥶"] },
            { nl: "De zwaarste dozen werden door Hanu gebracht, dus de anderen waren sneller klaar.", en: "The heaviest boxes were carried by Hanu, so the others were done faster.", tags: ["dus","comparative"], visuals: ["📦","👦","⚡"] }
          ]
        }
      }
    }
  },
  // ============================== HALEN ==============================
  {
    cat: "Giving & Getting", en: "to fetch / pick up", nl: "halen", emoji: "🏃",
    ik: "haal", jij: "haalt", hij: "haalt", pastIk: "haalde", pastRest: "haalden",
    participle: "gehaald", aux: "hebben", pp: "wordt gehaald", pp2: "werd gehaald",
    sentences: {
      infinitive: {
        office: {
          simple: [
            { nl: "Wij halen iets te eten bij de bakker.", en: "We get something to eat at the baker's.", tags: ["iets"], visuals: ["👥","🥪","🏪"] },
            { nl: "Jullie halen hem om tien uur van het station.", en: "You all pick him up from the station at ten.", tags: ["hem"], visuals: ["👥","👨","⏰","🚉"] }
          ],
          natural: [
            { nl: "Wij halen de deadline makkelijker, want het team is groter dan vorig jaar.", en: "We meet the deadline more easily, because the team is bigger than last year.", tags: ["want","comparative"], visuals: ["👥","📅","📈"] },
            { nl: "Zij halen koffie in de stad, omdat die lekkerder is dan op kantoor.", en: "They get coffee in town, because it is tastier than at the office.", tags: ["omdat","comparative"], visuals: ["👥","☕","🏙️","🏢"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij halen haar straks van school.", en: "We pick her up from school later.", tags: ["haar"], visuals: ["👥","👧","🏫"] },
            { nl: "Krish en Strea halen iets bij de bakker.", en: "Krish and Strea get something at the baker's.", tags: ["iets"], visuals: ["👦","👧","🥐","🏪"] }
          ],
          natural: [
            { nl: "Zij halen de bal uit de vijver, maar Hanu wordt het natst.", en: "They get the ball out of the pond, but Hanu gets the wettest.", tags: ["maar","comparative"], visuals: ["👥","⚽","🌊","👦","💦"] },
            { nl: "Wij halen hout voor het kampvuur, want vanavond wordt het kouder.", en: "We fetch wood for the campfire, because it will get colder tonight.", tags: ["want","comparative"], visuals: ["👥","🪵","🔥","🥶"] }
          ]
        }
      },
      ik_pres: {
        office: {
          simple: [
            { nl: "Ik haal iets te drinken voor iedereen.", en: "I'm getting something to drink for everyone.", tags: ["iets"], visuals: ["🧑","🥤","👥"] },
            { nl: "Ik haal hem straks van de luchthaven.", en: "I'm picking him up from the airport later.", tags: ["hem"], visuals: ["🧑","👨","✈️"] }
          ],
          natural: [
            { nl: "Ik haal de trein van acht uur, want die is sneller dan de bus.", en: "I catch the eight o'clock train, because it is faster than the bus.", tags: ["want","comparative"], visuals: ["🧑","🚆","⏰","🚌"] },
            { nl: "Ik haal de deadline niet, hoewel ik langer werk dan iedereen.", en: "I'm not making the deadline, although I work longer than everyone.", tags: ["hoewel","comparative"], visuals: ["🧑","📅","⏰","👥"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik haal haar van de turnles.", en: "I pick her up from gym class.", tags: ["haar"], visuals: ["👦","👧","🤸"] },
            { nl: "Ik haal iets lekkers uit de keuken.", en: "I get something tasty from the kitchen.", tags: ["iets"], visuals: ["👦","🍪","🍳"] }
          ],
          natural: [
            { nl: "Ik haal de grootste emmer, want we bouwen een enorm zandkasteel.", en: "I fetch the biggest bucket, because we are building an enormous sandcastle.", tags: ["want","comparative"], visuals: ["👦","🪣","🏰"] },
            { nl: "Ik haal water uit de put, terwijl Hanu de zwaarste stenen draagt.", en: "I fetch water from the well, while Hanu carries the heaviest stones.", tags: ["terwijl","comparative"], visuals: ["👦","💧","🪣","👦","🪨"] }
          ]
        }
      },
      jij_pres: {
        office: {
          simple: [
            { nl: "Haal jij iets voor de lunch?", en: "Are you getting something for lunch?", tags: ["iets"], visuals: ["👤","🥪","❓"] },
            { nl: "Jij haalt hem toch om vijf uur?", en: "You're picking him up at five, right?", tags: ["hem","toch"], visuals: ["👤","👨","⏰","❓"] }
          ],
          natural: [
            { nl: "Haal jij de koffie, want jij bent sneller bij de machine dan ik?", en: "Will you get the coffee, since you get to the machine faster than me?", tags: ["want","comparative"], visuals: ["👤","☕","⚡","❓"] },
            { nl: "Jij haalt betere resultaten dan vorig jaar, dus Lotte is heel tevreden.", en: "You are getting better results than last year, so Lotte is very satisfied.", tags: ["dus","comparative"], visuals: ["👤","📈","👩","😊"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Haal jij haar uit de klas?", en: "Are you fetching her from the classroom?", tags: ["haar"], visuals: ["👤","👧","🏫","❓"] },
            { nl: "Jij haalt niets uit de snoepkast!", en: "You're not taking anything out of the sweet cupboard!", tags: ["niets"], visuals: ["👤","🍬"] }
          ],
          natural: [
            { nl: "Haal jij de grootste ladder, want de kat zit hoog in de boom?", en: "Will you fetch the biggest ladder, because the cat is high up in the tree?", tags: ["want","comparative"], visuals: ["👤","🪜","🐱","🌳","❓"] },
            { nl: "Jij haalt hogere punten dan ik, hoewel ik meer oefen.", en: "You get higher marks than me, although I practise more.", tags: ["hoewel","comparative"], visuals: ["👤","💯","📝"] }
          ]
        }
      },
      hij_pres: {
        office: {
          simple: [
            { nl: "Lars haalt iets lekkers bij de bakker.", en: "Lars gets something tasty at the baker's.", tags: ["iets"], visuals: ["👨","🥐","🏪"] },
            { nl: "Lotte haalt hem aan het station.", en: "Lotte picks him up at the station.", tags: ["hem"], visuals: ["👩","👨","🚉"] }
          ],
          natural: [
            { nl: "Thomas haalt de trein bijna nooit, omdat hij later vertrekt dan gepland.", en: "Thomas almost never catches the train, because he leaves later than planned.", tags: ["omdat","comparative"], visuals: ["👨","🚆","⏰"] },
            { nl: "Lotte haalt de beste cijfers van het team, maar ze werkt ook het hardst.", en: "Lotte gets the best figures in the team, but she also works the hardest.", tags: ["maar","comparative"], visuals: ["👩","📈","👥","💪"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Papa haalt haar elke dag van school.", en: "Dad picks her up from school every day.", tags: ["haar"], visuals: ["👨","👧","📅","🏫"] },
            { nl: "Hanu haalt iets uit de hoge kast.", en: "Hanu gets something out of the high cupboard.", tags: ["iets"], visuals: ["👦","📦","🗄️"] }
          ],
          natural: [
            { nl: "Hanu haalt de vlieger uit de boom, want hij klimt het hoogst.", en: "Hanu gets the kite out of the tree, because he climbs the highest.", tags: ["want","comparative"], visuals: ["👦","🪁","🌳","⬆️"] },
            { nl: "Strea haalt een tien voor rekenen, omdat ze harder oefende dan vorige week.", en: "Strea gets a ten for maths, because she practised harder than last week.", tags: ["omdat","comparative"], visuals: ["👧","💯","🔢"] }
          ]
        }
      },
      ik_past: {
        office: {
          simple: [
            { nl: "Ik haalde iets te eten in de stad.", en: "I got something to eat in town.", tags: ["iets"], visuals: ["🧑","🍽️","🏙️"] },
            { nl: "Ik haalde hem gisteren van de trein.", en: "Yesterday I picked him up from the train.", tags: ["hem"], visuals: ["🧑","👨","📅","🚆"] }
          ],
          natural: [
            { nl: "Ik haalde de deadline net, maar het rapport was korter dan gewenst.", en: "I just made the deadline, but the report was shorter than desired.", tags: ["maar","comparative"], visuals: ["🧑","📅","📄"] },
            { nl: "Ik haalde de laatste trein, want de vergadering duurde langer dan gepland.", en: "I caught the last train, because the meeting lasted longer than planned.", tags: ["want","comparative"], visuals: ["🧑","🚆","📊","⏰"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik haalde haar van de speelplaats.", en: "I fetched her from the playground.", tags: ["haar"], visuals: ["👦","👧","🏫"] },
            { nl: "Ik haalde niets uit de brievenbus.", en: "I got nothing out of the letterbox.", tags: ["niets"], visuals: ["👦","📬"] }
          ],
          natural: [
            { nl: "Ik haalde de bal uit de sloot, maar mijn schoenen werden natter dan ooit.", en: "I got the ball out of the ditch, but my shoes got wetter than ever.", tags: ["maar","comparative"], visuals: ["👦","⚽","🌊","👟","💦"] },
            { nl: "Ik haalde een gouden ster, omdat mijn tekening de mooiste was.", en: "I got a gold star, because my drawing was the nicest.", tags: ["omdat","comparative"], visuals: ["👦","⭐","🎨"] }
          ]
        }
      },
      rest_past: {
        office: {
          simple: [
            { nl: "Wij haalden iets lekkers voor de vergadering.", en: "We got something tasty for the meeting.", tags: ["iets"], visuals: ["👥","🍰","📊"] },
            { nl: "Zij haalden hem met de auto in Brussel.", en: "They picked him up by car in Brussels.", tags: ["hem"], visuals: ["👥","👨","🚗","🏙️"] }
          ],
          natural: [
            { nl: "Wij haalden de deadline, hoewel het project groter was dan verwacht.", en: "We made the deadline, although the project was bigger than expected.", tags: ["hoewel","comparative"], visuals: ["👥","📅","📚","📏"] },
            { nl: "Lars en Thomas haalden de trein, want ze liepen sneller dan ooit.", en: "Lars and Thomas caught the train, because they ran faster than ever.", tags: ["want","comparative"], visuals: ["👨","👨","🚆","🏃"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij haalden haar met de fiets.", en: "We picked her up by bike.", tags: ["haar"], visuals: ["👥","👧","🚲"] },
            { nl: "Zij haalden iets uit de moestuin.", en: "They got something from the vegetable garden.", tags: ["iets"], visuals: ["👥","🥕","🌱"] }
          ],
          natural: [
            { nl: "Krish en Strea haalden de mooiste appels, want Hanu tilde ze omhoog.", en: "Krish and Strea got the nicest apples, because Hanu lifted them up.", tags: ["want","comparative"], visuals: ["👦","👧","🍎","👦","⬆️"] },
            { nl: "Jullie haalden meer water dan nodig, dus de bloemen kregen een extra beurt.", en: "You all fetched more water than needed, so the flowers got an extra turn.", tags: ["dus","comparative"], visuals: ["👥","💧","🌸"] }
          ]
        }
      },
      participle: {
        office: {
          simple: [
            { nl: "Wij hebben iets gehaald bij de broodjeszaak.", en: "We have got something from the sandwich shop.", tags: ["iets"], visuals: ["👥","🥪","🏪"] },
            { nl: "Zij hebben hem van het station gehaald.", en: "They have picked him up from the station.", tags: ["hem"], visuals: ["👥","👨","🚉"] }
          ],
          natural: [
            { nl: "De gehaalde resultaten zijn beter dan vorig jaar, dus Lotte trakteert het team.", en: "The results achieved are better than last year, so Lotte treats the team.", tags: ["dus","comparative"], visuals: ["📈","👍","👩","🍰"] },
            { nl: "Lars en Lotte hebben de deadline gehaald, omdat ze langer bleven dan iedereen.", en: "Lars and Lotte have met the deadline, because they stayed longer than everyone.", tags: ["omdat","comparative"], visuals: ["👨","👩","📅","⏰"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Jullie hebben haar van school gehaald.", en: "You all have picked her up from school.", tags: ["haar"], visuals: ["👥","👧","🏫"] },
            { nl: "Wij hebben niets uit de winkel gehaald.", en: "We have got nothing from the shop.", tags: ["niets"], visuals: ["👥","🏪"] }
          ],
          natural: [
            { nl: "De gehaalde schelpen zijn mooier dan vorig jaar, want het strand is schoner.", en: "The shells we collected are prettier than last year, because the beach is cleaner.", tags: ["want","comparative"], visuals: ["🐚","😍","🏖️"] },
            { nl: "Krish en Hanu hebben de bal gehaald, maar Hanu rende het snelst.", en: "Krish and Hanu have fetched the ball, but Hanu ran the fastest.", tags: ["maar","comparative"], visuals: ["👦","👦","⚽","🏃"] }
          ]
        }
      },
      perfect: {
        office: {
          simple: [
            { nl: "Ik heb iets voor je gehaald.", en: "I have got something for you.", tags: ["iets"], visuals: ["🧑","🎁","👤"] },
            { nl: "Lotte heeft hem van de trein gehaald.", en: "Lotte has picked him up from the train.", tags: ["hem"], visuals: ["👩","👨","🚆"] }
          ],
          natural: [
            { nl: "Thomas heeft de deadline gehaald, hoewel zijn project moeilijker was dan het mijne.", en: "Thomas has met the deadline, although his project was harder than mine.", tags: ["hoewel","comparative"], visuals: ["👨","📅","📚"] },
            { nl: "Heb jij de koffie gehaald, want de machine hier is trager dan beneden?", en: "Did you get the coffee, because the machine here is slower than downstairs?", tags: ["want","comparative"], visuals: ["👤","☕","🐢","❓"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik heb haar van de crèche gehaald.", en: "I have picked her up from nursery.", tags: ["haar"], visuals: ["👦","👧","🏫"] },
            { nl: "Strea heeft iets uit de tuin gehaald.", en: "Strea has got something from the garden.", tags: ["iets"], visuals: ["👧","🌷","🌳"] }
          ],
          natural: [
            { nl: "Hanu heeft de vlieger uit de boom gehaald, want hij klimt het best.", en: "Hanu has got the kite out of the tree, because he climbs the best.", tags: ["want","comparative"], visuals: ["👦","🪁","🌳"] },
            { nl: "Heb jij een betere score gehaald, omdat je elke avond oefende?", en: "Did you get a better score, because you practised every evening?", tags: ["omdat","comparative"], visuals: ["👤","💯","🌙","❓"] }
          ]
        }
      },
      pluperfect: {
        office: {
          simple: [
            { nl: "Ik had hem al van het station gehaald.", en: "I had already picked him up from the station.", tags: ["hem"], visuals: ["🧑","👨","🚉"] },
            { nl: "Lars had niets te eten gehaald.", en: "Lars had got nothing to eat.", tags: ["niets"], visuals: ["👨","🍽️"] }
          ],
          natural: [
            { nl: "Wij hadden de trein net gehaald, maar hij vertrok later dan gepland.", en: "We had just caught the train, but it left later than planned.", tags: ["maar","comparative"], visuals: ["👥","🚆","⏰"] },
            { nl: "Lotte had de beste cijfers gehaald, dus zij kreeg de grootste bonus.", en: "Lotte had achieved the best figures, so she got the biggest bonus.", tags: ["dus","comparative"], visuals: ["👩","📈","💶"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Mama had haar al van school gehaald.", en: "Mum had already picked her up from school.", tags: ["haar"], visuals: ["👩","👧","🏫"] },
            { nl: "Ik had iets uit de kelder gehaald.", en: "I had fetched something from the cellar.", tags: ["iets"], visuals: ["👦","📦","🏚️"] }
          ],
          natural: [
            { nl: "Strea had de hoogste score gehaald, maar ze bleef heel bescheiden.", en: "Strea had got the highest score, but she stayed very modest.", tags: ["maar","comparative"], visuals: ["👧","💯","😊"] },
            { nl: "Wij hadden meer hout gehaald, omdat de nacht kouder werd dan verwacht.", en: "We had fetched more wood, because the night got colder than expected.", tags: ["omdat","comparative"], visuals: ["👥","🪵","🌙","🥶"] }
          ]
        }
      },
      future: {
        office: {
          simple: [
            { nl: "Ik zal iets halen bij de bakker.", en: "I will get something at the baker's.", tags: ["iets"], visuals: ["🧑","🥐","🏪"] },
            { nl: "Lotte zal hem morgen in Brussel halen.", en: "Lotte will pick him up in Brussels tomorrow.", tags: ["hem"], visuals: ["👩","👨","📅","🏙️"] }
          ],
          natural: [
            { nl: "Wij zullen de deadline halen, want het team werkt sneller dan vorige maand.", en: "We will meet the deadline, because the team is working faster than last month.", tags: ["want","comparative"], visuals: ["👥","📅","⚡"] },
            { nl: "Thomas zal de trein niet halen, omdat de tram later rijdt dan normaal.", en: "Thomas will not catch the train, because the tram is running later than normal.", tags: ["omdat","comparative"], visuals: ["👨","🚆","🚋","⏰"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Papa zal haar straks van school halen.", en: "Dad will pick her up from school later.", tags: ["haar"], visuals: ["👨","👧","🏫"] },
            { nl: "Ik zal iets uit de keuken halen.", en: "I will get something from the kitchen.", tags: ["iets"], visuals: ["👦","🍪","🍳"] }
          ],
          natural: [
            { nl: "Hanu zal de zwaarste stenen halen, want hij is de sterkste van ons.", en: "Hanu will fetch the heaviest stones, because he is the strongest of us.", tags: ["want","comparative","ons"], visuals: ["👦","🪨","💪"] },
            { nl: "Wij zullen meer zand halen, omdat het kasteel groter moet worden.", en: "We will fetch more sand, because the castle has to get bigger.", tags: ["omdat","comparative"], visuals: ["👥","🏖️","🏰"] }
          ]
        }
      },
      conditional: {
        office: {
          simple: [
            { nl: "Ik zou iets warms voor je halen.", en: "I would get something warm for you.", tags: ["iets"], visuals: ["🧑","☕","👤"] },
            { nl: "Lars zou hem graag zelf gaan halen.", en: "Lars would gladly go and pick him up himself.", tags: ["hem"], visuals: ["👨","🚗","👨"] }
          ],
          natural: [
            { nl: "Wij zouden de deadline halen, maar de klant vraagt steeds meer wijzigingen.", en: "We would meet the deadline, but the client keeps asking for more changes.", tags: ["maar","comparative"], visuals: ["👥","📅","👤","📝"] },
            { nl: "Lotte zou liever koffie in de stad halen, want die is veel lekkerder.", en: "Lotte would rather get coffee in town, because it is much tastier.", tags: ["want","comparative"], visuals: ["👩","☕","🏙️","😋"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zou haar graag van school halen.", en: "I would gladly pick her up from school.", tags: ["haar"], visuals: ["👦","👧","🏫"] },
            { nl: "Krish zou niets uit de kast halen.", en: "Krish would take nothing out of the cupboard.", tags: ["niets"], visuals: ["👦","🗄️"] }
          ],
          natural: [
            { nl: "Hanu zou de hoogste appels halen, omdat hij de langste armen heeft.", en: "Hanu would get the highest apples, because he has the longest arms.", tags: ["omdat","comparative"], visuals: ["👦","🍎","💪"] },
            { nl: "Wij zouden meer water halen, maar de emmer is te zwaar.", en: "We would fetch more water, but the bucket is too heavy.", tags: ["maar","comparative"], visuals: ["👥","💧","🪣"] }
          ]
        }
      },
      imperative: {
        office: {
          simple: [
            { nl: "Haal iets te eten voor het team!", en: "Get something to eat for the team!", tags: ["iets"], visuals: ["🏃","🥪","👥"] },
            { nl: "Haal hem straks even van het station.", en: "Pick him up from the station later.", tags: ["hem"], visuals: ["🏃","👨","🚉"] }
          ],
          natural: [
            { nl: "Haal de koffie beneden, want die machine is sneller dan de onze.", en: "Get the coffee downstairs, because that machine is faster than ours.", tags: ["want","comparative"], visuals: ["🏃","☕","⚡"] },
            { nl: "Haal de deadline, hoewel het project groter is dan gepland.", en: "Meet the deadline, even though the project is bigger than planned.", tags: ["hoewel","comparative"], visuals: ["🏃","📅","📚"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Haal haar even uit de zandbak!", en: "Get her out of the sandpit!", tags: ["haar"], visuals: ["🏃","👧","🏖️"] },
            { nl: "Haal niets uit de vuilbak, Hanu!", en: "Don't take anything out of the bin, Hanu!", tags: ["niets"], visuals: ["🏃","🗑️","👦"] }
          ],
          natural: [
            { nl: "Haal de grootste schop, want we graven een diep gat.", en: "Fetch the biggest spade, because we are digging a deep hole.", tags: ["want","comparative"], visuals: ["🏃","⛏️","🕳️"] },
            { nl: "Haal snel een warmere trui, omdat het buiten kouder wordt.", en: "Quickly get a warmer jumper, because it is getting colder outside.", tags: ["omdat","comparative"], visuals: ["🏃","🧶","🥶"] }
          ]
        }
      },
      passive_pres: {
        office: {
          simple: [
            { nl: "De pakjes worden door hem gehaald.", en: "The parcels are collected by him.", tags: ["hem"], visuals: ["📦","👨"] },
            { nl: "Er wordt iets lekkers gehaald voor de vergadering.", en: "Something tasty is being fetched for the meeting.", tags: ["iets"], visuals: ["🍰","📊"] }
          ],
          natural: [
            { nl: "De deadline wordt nu vaker gehaald, omdat de planning duidelijker is.", en: "The deadline is now met more often, because the planning is clearer.", tags: ["omdat","comparative"], visuals: ["📅","✅","📋"] },
            { nl: "De klant wordt in Brussel gehaald, want de trein is trager dan de auto.", en: "The client is picked up in Brussels, because the train is slower than the car.", tags: ["want","comparative"], visuals: ["👤","🏙️","🚆","🚗"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ze wordt door hem van school gehaald.", en: "She is picked up from school by him.", tags: ["hem"], visuals: ["👧","👦","🏫"] },
            { nl: "Er wordt iets uit de oven gehaald.", en: "Something is being taken out of the oven.", tags: ["iets"], visuals: ["🍪","🔥"] }
          ],
          natural: [
            { nl: "De kinderen worden vroeger gehaald, want het sneeuwt harder dan gisteren.", en: "The children are picked up earlier, because it is snowing harder than yesterday.", tags: ["want","comparative"], visuals: ["👥","⏰","❄️"] },
            { nl: "Het water wordt uit de put gehaald, terwijl Hanu de grootste emmer draagt.", en: "The water is fetched from the well, while Hanu carries the biggest bucket.", tags: ["terwijl","comparative"], visuals: ["💧","🪣","👦"] }
          ]
        }
      },
      passive_past: {
        office: {
          simple: [
            { nl: "De deadline werd door niemand gehaald.", en: "The deadline was met by nobody.", tags: ["niemand"], visuals: ["📅"] },
            { nl: "Er werd iets gehaald uit het magazijn.", en: "Something was fetched from the warehouse.", tags: ["iets"], visuals: ["📦","🏭"] }
          ],
          natural: [
            { nl: "Het doel werd sneller gehaald, omdat Lars en Thomas goed samenwerkten.", en: "The target was reached faster, because Lars and Thomas worked well together.", tags: ["omdat","comparative"], visuals: ["🎯","⚡","👨","👨","🤝"] },
            { nl: "De klant werd van de luchthaven gehaald, maar zijn koffer kwam later aan.", en: "The client was picked up from the airport, but his suitcase arrived later.", tags: ["maar","comparative"], visuals: ["👤","✈️","🧳"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ze werd door hem van school gehaald.", en: "She was picked up from school by him.", tags: ["hem"], visuals: ["👧","👦","🏫"] },
            { nl: "Er werd niets uit de tuin gehaald.", en: "Nothing was taken from the garden.", tags: ["niets"], visuals: ["🌳"] }
          ],
          natural: [
            { nl: "De kat werd uit de boom gehaald, want Hanu klom het hoogst.", en: "The cat was got down from the tree, because Hanu climbed the highest.", tags: ["want","comparative"], visuals: ["🐱","🌳","👦"] },
            { nl: "Er werden meer appels gehaald, omdat oma de grootste taart wilde bakken.", en: "More apples were fetched, because grandma wanted to bake the biggest pie.", tags: ["omdat","comparative"], visuals: ["🍎","👵","🥧"] }
          ]
        }
      }
    }
  },
  // ============================== ZOEKEN ==============================
  {
    cat: "Giving & Getting", en: "to look for / search", nl: "zoeken", emoji: "🔍",
    ik: "zoek", jij: "zoekt", hij: "zoekt", pastIk: "zocht", pastRest: "zochten",
    participle: "gezocht", aux: "hebben", pp: "wordt gezocht", pp2: "werd gezocht",
    sentences: {
      infinitive: {
        office: {
          simple: [
            { nl: "Wij zoeken iemand voor het nieuwe project.", en: "We are looking for someone for the new project.", tags: ["iemand"], visuals: ["👥","🔍","👤","📚"] },
            { nl: "Zij zoeken hem al de hele ochtend.", en: "They have been looking for him all morning.", tags: ["hem"], visuals: ["👥","🔍","👨","🌅"] }
          ],
          natural: [
            { nl: "Wij zoeken een groter kantoor, want het team in Gent groeit snel.", en: "We are looking for a bigger office, because the team in Ghent is growing fast.", tags: ["want","comparative"], visuals: ["👥","🔍","🏢","🏙️"] },
            { nl: "Jullie zoeken de fout in de code, maar Lotte vindt hem sneller.", en: "You all search for the bug in the code, but Lotte finds it faster.", tags: ["maar","comparative","hem"], visuals: ["👥","🔍","🐞","👩","⚡"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij zoeken iets in de zandbak.", en: "We are looking for something in the sandpit.", tags: ["iets"], visuals: ["👥","🔍","🏖️"] },
            { nl: "Krish en Hanu zoeken haar overal.", en: "Krish and Hanu look for her everywhere.", tags: ["haar"], visuals: ["👦","👦","🔍","👧"] }
          ],
          natural: [
            { nl: "Zij zoeken paaseieren in de tuin, maar Strea vindt de meeste.", en: "They look for Easter eggs in the garden, but Strea finds the most.", tags: ["maar","comparative"], visuals: ["👥","🥚","🌳","👧"] },
            { nl: "Wij zoeken de grootste kastanjes, omdat we er mannetjes van maken.", en: "We look for the biggest chestnuts, because we make little figures out of them.", tags: ["omdat","comparative"], visuals: ["👥","🔍","🌰","🧑‍🎨"] }
          ]
        }
      },
      ik_pres: {
        office: {
          simple: [
            { nl: "Ik zoek iemand die Frans spreekt.", en: "I'm looking for someone who speaks French.", tags: ["iemand"], visuals: ["🧑","🔍","👤","🇫🇷"] },
            { nl: "Ik zoek hem al tien minuten.", en: "I've been looking for him for ten minutes.", tags: ["hem"], visuals: ["🧑","🔍","👨","⏰"] }
          ],
          natural: [
            { nl: "Ik zoek een kleinere laptop, omdat ik elke dag naar Brussel pendel.", en: "I'm looking for a smaller laptop, because I commute to Brussels every day.", tags: ["omdat","comparative"], visuals: ["🧑","🔍","💻","🏙️"] },
            { nl: "Ik zoek de oude mail, want daar staat de beste uitleg in.", en: "I'm looking for the old email, because it has the best explanation in it.", tags: ["want","comparative"], visuals: ["🧑","🔍","📧","💡"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zoek iets in mijn boekentas.", en: "I'm looking for something in my school bag.", tags: ["iets"], visuals: ["👦","🔍","🎒"] },
            { nl: "Ik zoek haar achter de grote boom.", en: "I look for her behind the big tree.", tags: ["haar"], visuals: ["👦","🔍","👧","🌳"] }
          ],
          natural: [
            { nl: "Ik zoek de mooiste schelp, maar Strea heeft al een prachtige gevonden.", en: "I'm looking for the prettiest shell, but Strea has already found a beautiful one.", tags: ["maar","comparative"], visuals: ["👦","🔍","🐚","👧"] },
            { nl: "Ik zoek mijn sjaal, want het is vandaag kouder dan gisteren.", en: "I'm looking for my scarf, because it is colder today than yesterday.", tags: ["want","comparative"], visuals: ["👦","🔍","🧣","🥶"] }
          ]
        }
      },
      jij_pres: {
        office: {
          simple: [
            { nl: "Zoek jij iets in de archiefkast?", en: "Are you looking for something in the filing cabinet?", tags: ["iets"], visuals: ["👤","🔍","🗄️","❓"] },
            { nl: "Jij zoekt hem toch in de kantine?", en: "You're looking for him in the canteen, right?", tags: ["hem","toch"], visuals: ["👤","🔍","👨","🍽️","❓"] }
          ],
          natural: [
            { nl: "Zoek jij een nieuwe job, omdat het hier drukker is dan vroeger?", en: "Are you looking for a new job, because it is busier here than before?", tags: ["omdat","comparative"], visuals: ["👤","🔍","💼","❓"] },
            { nl: "Jij zoekt altijd de snelste oplossing, maar soms is de eenvoudigste beter.", en: "You always look for the fastest solution, but sometimes the simplest is better.", tags: ["maar","comparative"], visuals: ["👤","🔍","⚡","💡"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Zoek jij iets onder het bed?", en: "Are you looking for something under the bed?", tags: ["iets"], visuals: ["👤","🔍","🛏️","❓"] },
            { nl: "Jij zoekt haar in de verkeerde kamer.", en: "You are looking for her in the wrong room.", tags: ["haar"], visuals: ["👤","🔍","👧","🚪"] }
          ],
          natural: [
            { nl: "Zoek jij de kat, want ze verstopt zich beter dan ooit?", en: "Are you looking for the cat, because she is hiding better than ever?", tags: ["want","comparative"], visuals: ["👤","🔍","🐱","❓"] },
            { nl: "Jij zoekt de bal, terwijl Hanu in het hoogste gras kijkt.", en: "You look for the ball, while Hanu looks in the tallest grass.", tags: ["terwijl","comparative"], visuals: ["👤","🔍","⚽","👦","🌾"] }
          ]
        }
      },
      hij_pres: {
        office: {
          simple: [
            { nl: "Lotte zoekt iemand voor de vacature.", en: "Lotte is looking for someone for the vacancy.", tags: ["iemand"], visuals: ["👩","🔍","👤"] },
            { nl: "Lars zoekt hem in het hele gebouw.", en: "Lars is looking for him in the whole building.", tags: ["hem"], visuals: ["👨","🔍","👨","🏢"] }
          ],
          natural: [
            { nl: "Thomas zoekt een goedkoper appartement, omdat de huur in Gent hoger wordt.", en: "Thomas is looking for a cheaper flat, because the rent in Ghent is going up.", tags: ["omdat","comparative"], visuals: ["👨","🔍","🏠","🏙️"] },
            { nl: "Lotte zoekt de beste kandidaat, maar het duurt langer dan gepland.", en: "Lotte is looking for the best candidate, but it is taking longer than planned.", tags: ["maar","comparative"], visuals: ["👩","🔍","👤","⏰"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Hanu zoekt iets lekkers in de kast.", en: "Hanu looks for something tasty in the cupboard.", tags: ["iets"], visuals: ["👦","🔍","🍪","🗄️"] },
            { nl: "Strea zoekt hem in de speeltuin.", en: "Strea looks for him in the playground.", tags: ["hem"], visuals: ["👧","🔍","👦","🛝"] }
          ],
          natural: [
            { nl: "Krish zoekt de dikste tak, want hij bouwt de stevigste hut.", en: "Krish looks for the thickest branch, because he is building the sturdiest hut.", tags: ["want","comparative"], visuals: ["👦","🔍","🌿","🛖"] },
            { nl: "Strea zoekt haar knuffel, terwijl Hanu onder het grootste kussen kijkt.", en: "Strea looks for her cuddly toy, while Hanu looks under the biggest cushion.", tags: ["terwijl","comparative"], visuals: ["👧","🔍","🧸","👦","🛋️"] }
          ]
        }
      },
      ik_past: {
        office: {
          simple: [
            { nl: "Ik zocht gisteren iets in het archief.", en: "Yesterday I was looking for something in the archive.", tags: ["iets"], visuals: ["🧑","🔍","📅","🗄️"] },
            { nl: "Ik zocht hem, maar hij was al weg.", en: "I looked for him, but he had already left.", tags: ["hem","maar"], visuals: ["🧑","🔍","👨","🚪"] }
          ],
          natural: [
            { nl: "Ik zocht een snellere route naar Antwerpen, want de ring stond vol.", en: "I looked for a faster route to Antwerp, because the ring road was jammed.", tags: ["want","comparative"], visuals: ["🧑","🔍","🗺️","🏙️","🚗"] },
            { nl: "Ik zocht de fout urenlang, hoewel Lars hem veel sneller vond.", en: "I searched for the bug for hours, although Lars found it much faster.", tags: ["hoewel","comparative","hem"], visuals: ["🧑","🔍","🐞","👨","⚡"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zocht iets in de zandbak.", en: "I was looking for something in the sandpit.", tags: ["iets"], visuals: ["👦","🔍","🏖️"] },
            { nl: "Ik zocht haar bij het klimrek.", en: "I looked for her at the climbing frame.", tags: ["haar"], visuals: ["👦","🔍","👧","🧗"] }
          ],
          natural: [
            { nl: "Ik zocht de grootste paddenstoel, maar Strea vond een nog grotere.", en: "I looked for the biggest mushroom, but Strea found an even bigger one.", tags: ["maar","comparative"], visuals: ["👦","🔍","🍄","👧"] },
            { nl: "Ik zocht mijn muts, omdat het buiten kouder was dan gedacht.", en: "I looked for my hat, because it was colder outside than I thought.", tags: ["omdat","comparative"], visuals: ["👦","🔍","🧢","🥶"] }
          ]
        }
      },
      rest_past: {
        office: {
          simple: [
            { nl: "Wij zochten iemand met meer ervaring.", en: "We were looking for someone with more experience.", tags: ["iemand","comparative"], visuals: ["👥","🔍","👤"] },
            { nl: "Zij zochten hem in de vergaderzaal.", en: "They looked for him in the meeting room.", tags: ["hem"], visuals: ["👥","🔍","👨","📊"] }
          ],
          natural: [
            { nl: "Wij zochten een groter kantoor, omdat er drie nieuwe collega's kwamen.", en: "We looked for a bigger office, because three new colleagues were coming.", tags: ["omdat","comparative"], visuals: ["👥","🔍","🏢","👥"] },
            { nl: "Lars en Thomas zochten de bug, maar Lotte vond hem het snelst.", en: "Lars and Thomas searched for the bug, but Lotte found it the fastest.", tags: ["maar","comparative","hem"], visuals: ["👨","👨","🔍","🐞","👩"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij zochten iets in de klas.", en: "We were looking for something in the classroom.", tags: ["iets"], visuals: ["👥","🔍","🏫"] },
            { nl: "Krish en Strea zochten hem overal.", en: "Krish and Strea looked for him everywhere.", tags: ["hem"], visuals: ["👦","👧","🔍","👦"] }
          ],
          natural: [
            { nl: "Zij zochten de kat, want ze was verder weggelopen dan ooit.", en: "They looked for the cat, because she had wandered further than ever.", tags: ["want","comparative"], visuals: ["👥","🔍","🐱"] },
            { nl: "Jullie zochten de mooiste bladeren, dus jullie tekening werd het kleurrijkst.", en: "You all looked for the prettiest leaves, so your drawing became the most colourful.", tags: ["dus","comparative"], visuals: ["👥","🔍","🍂","🎨"] }
          ]
        }
      },
      participle: {
        office: {
          simple: [
            { nl: "Wij hebben iemand gezocht voor de job.", en: "We have looked for someone for the job.", tags: ["iemand"], visuals: ["👥","🔍","👤","💼"] },
            { nl: "Zij hebben hem overal in Gent gezocht.", en: "They have looked for him all over Ghent.", tags: ["hem"], visuals: ["👥","🔍","👨","🏙️"] }
          ],
          natural: [
            { nl: "De gezochte kandidaat is beter dan verwacht, dus Lotte belt hem vandaag.", en: "The candidate we searched for is better than expected, so Lotte is calling him today.", tags: ["dus","comparative","hem"], visuals: ["👤","👍","👩","📞"] },
            { nl: "Lars en Lotte hebben langer gezocht, want het oude contract was goed verstopt.", en: "Lars and Lotte searched longer, because the old contract was well hidden.", tags: ["want","comparative"], visuals: ["👨","👩","🔍","📄"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Jullie hebben haar in de tuin gezocht.", en: "You all have looked for her in the garden.", tags: ["haar"], visuals: ["👥","🔍","👧","🌳"] },
            { nl: "Wij hebben iets in het bos gezocht.", en: "We have looked for something in the forest.", tags: ["iets"], visuals: ["👥","🔍","🌲"] }
          ],
          natural: [
            { nl: "De gezochte schat was kleiner dan verwacht, maar iedereen was toch blij.", en: "The treasure we searched for was smaller than expected, but everyone was happy anyway.", tags: ["maar","toch","comparative"], visuals: ["💰","📏","👥","😊"] },
            { nl: "Krish en Hanu hebben de bal gezocht, omdat hij verder rolde dan gedacht.", en: "Krish and Hanu have looked for the ball, because it rolled further than they thought.", tags: ["omdat","comparative"], visuals: ["👦","👦","🔍","⚽"] }
          ]
        }
      },
      perfect: {
        office: {
          simple: [
            { nl: "Ik heb iets gezocht in de oude mappen.", en: "I have looked for something in the old folders.", tags: ["iets"], visuals: ["🧑","🔍","📁"] },
            { nl: "Heeft Lotte hem gezocht in de kantine?", en: "Has Lotte looked for him in the canteen?", tags: ["hem"], visuals: ["👩","🔍","👨","🍽️","❓"] }
          ],
          natural: [
            { nl: "Thomas heeft een betere oplossing gezocht, omdat de eerste te traag was.", en: "Thomas has looked for a better solution, because the first one was too slow.", tags: ["omdat","comparative"], visuals: ["👨","🔍","💡","🐢"] },
            { nl: "Heb jij de factuur al gezocht, want de klant wil hem zo snel mogelijk?", en: "Have you looked for the invoice yet, because the client wants it as soon as possible?", tags: ["want","comparative","hem"], visuals: ["👤","🔍","🧾","👤","⚡"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik heb haar in de tuin gezocht.", en: "I have looked for her in the garden.", tags: ["haar"], visuals: ["👦","🔍","👧","🌳"] },
            { nl: "Strea heeft iets in de bibliotheek gezocht.", en: "Strea has looked for something in the library.", tags: ["iets"], visuals: ["👧","🔍","📚"] }
          ],
          natural: [
            { nl: "Hanu heeft de grootste steen gezocht, want hij wil een brug bouwen.", en: "Hanu has looked for the biggest stone, because he wants to build a bridge.", tags: ["want","comparative"], visuals: ["👦","🔍","🪨","🌉"] },
            { nl: "Heb jij je jas gezocht, omdat het buiten kouder is geworden?", en: "Have you looked for your coat, because it has got colder outside?", tags: ["omdat","comparative"], visuals: ["👤","🔍","🧥","🥶","❓"] }
          ]
        }
      },
      pluperfect: {
        office: {
          simple: [
            { nl: "Ik had hem overal in het gebouw gezocht.", en: "I had looked for him all over the building.", tags: ["hem"], visuals: ["🧑","🔍","👨","🏢"] },
            { nl: "Lars had iemand gezocht voor de vertaling.", en: "Lars had looked for someone for the translation.", tags: ["iemand"], visuals: ["👨","🔍","👤","🌐"] }
          ],
          natural: [
            { nl: "Wij hadden een goedkoper hotel gezocht, maar alles in Brussel was volgeboekt.", en: "We had looked for a cheaper hotel, but everything in Brussels was fully booked.", tags: ["maar","comparative"], visuals: ["👥","🔍","🏨","🏙️"] },
            { nl: "Lotte had langer gezocht dan gepland, omdat de oude bestanden nergens stonden.", en: "Lotte had searched longer than planned, because the old files were nowhere to be found.", tags: ["omdat","comparative"], visuals: ["👩","🔍","⏰","📁"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik had iets in de zandbak gezocht.", en: "I had looked for something in the sandpit.", tags: ["iets"], visuals: ["👦","🔍","🏖️"] },
            { nl: "Krish had haar overal op school gezocht.", en: "Krish had looked for her all over the school.", tags: ["haar"], visuals: ["👦","🔍","👧","🏫"] }
          ],
          natural: [
            { nl: "Strea had de mooiste bloemen gezocht, want oma was jarig.", en: "Strea had looked for the prettiest flowers, because it was grandma's birthday.", tags: ["want","comparative"], visuals: ["👧","🔍","💐","👵"] },
            { nl: "Wij hadden de bal lang gezocht, maar Hanu vond hem het snelst.", en: "We had looked for the ball for a long time, but Hanu found it the fastest.", tags: ["maar","comparative","hem"], visuals: ["👥","🔍","⚽","👦"] }
          ]
        }
      },
      future: {
        office: {
          simple: [
            { nl: "Ik zal iemand zoeken voor die taak.", en: "I will look for someone for that task.", tags: ["iemand"], visuals: ["🧑","🔍","👤","📋"] },
            { nl: "Lotte zal hem morgen in Antwerpen zoeken.", en: "Lotte will look for him in Antwerp tomorrow.", tags: ["hem"], visuals: ["👩","🔍","👨","🏙️"] }
          ],
          natural: [
            { nl: "Wij zullen een groter kantoor zoeken, want er komen vijf nieuwe collega's.", en: "We will look for a bigger office, because five new colleagues are coming.", tags: ["want","comparative"], visuals: ["👥","🔍","🏢","👥"] },
            { nl: "Thomas zal de fout zoeken, hoewel Lars de code beter kent.", en: "Thomas will look for the bug, although Lars knows the code better.", tags: ["hoewel","comparative"], visuals: ["👨","🔍","🐞","👨"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zal haar in de speeltuin zoeken.", en: "I will look for her in the playground.", tags: ["haar"], visuals: ["👦","🔍","👧","🛝"] },
            { nl: "Hanu zal iets lekkers in de kast zoeken.", en: "Hanu will look for something tasty in the cupboard.", tags: ["iets"], visuals: ["👦","🔍","🍪","🗄️"] }
          ],
          natural: [
            { nl: "Wij zullen de grootste schelpen zoeken, omdat we een ketting willen maken.", en: "We will look for the biggest shells, because we want to make a necklace.", tags: ["omdat","comparative"], visuals: ["👥","🔍","🐚","📿"] },
            { nl: "Krish zal de kat zoeken, maar Strea kent de beste verstopplaatsen.", en: "Krish will look for the cat, but Strea knows the best hiding places.", tags: ["maar","comparative"], visuals: ["👦","🔍","🐱","👧"] }
          ]
        }
      },
      conditional: {
        office: {
          simple: [
            { nl: "Ik zou iemand anders zoeken voor die job.", en: "I would look for someone else for that job.", tags: ["iemand"], visuals: ["🧑","🔍","👤","💼"] },
            { nl: "Lars zou hem nooit in de kantine zoeken.", en: "Lars would never look for him in the canteen.", tags: ["hem"], visuals: ["👨","🔍","👨","🍽️"] }
          ],
          natural: [
            { nl: "Ik zou een rustiger kantoor zoeken, want het is hier lawaaieriger dan vroeger.", en: "I would look for a quieter office, because it is noisier here than before.", tags: ["want","comparative"], visuals: ["🧑","🔍","🏢","🔊"] },
            { nl: "Lotte zou een betere kandidaat zoeken, maar de deadline is volgende week.", en: "Lotte would look for a better candidate, but the deadline is next week.", tags: ["maar","comparative"], visuals: ["👩","🔍","👤","📅"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zou haar achter de schuur zoeken.", en: "I would look for her behind the shed.", tags: ["haar"], visuals: ["👦","🔍","👧","🏚️"] },
            { nl: "Strea zou iets moois zoeken voor de juf.", en: "Strea would look for something pretty for the teacher.", tags: ["iets"], visuals: ["👧","🔍","🎁","👩‍🏫"] }
          ],
          natural: [
            { nl: "Hanu zou de hoogste boom zoeken, omdat hij graag klimt.", en: "Hanu would look for the tallest tree, because he likes climbing.", tags: ["omdat","comparative"], visuals: ["👦","🔍","🌳","🧗"] },
            { nl: "Wij zouden langer zoeken, maar het wordt al donkerder buiten.", en: "We would search longer, but it is already getting darker outside.", tags: ["maar","comparative"], visuals: ["👥","🔍","🌙"] }
          ]
        }
      },
      imperative: {
        office: {
          simple: [
            { nl: "Zoek iemand die ons kan helpen!", en: "Find someone who can help us!", tags: ["iemand","ons"], visuals: ["🔍","👤","👥","🤝"] },
            { nl: "Zoek hem even in de vergaderzaal.", en: "Look for him in the meeting room.", tags: ["hem"], visuals: ["🔍","👨","📊"] }
          ],
          natural: [
            { nl: "Zoek een goedkoper hotel, want het budget voor Brussel is beperkt.", en: "Look for a cheaper hotel, because the budget for Brussels is limited.", tags: ["want","comparative"], visuals: ["🔍","🏨","💶","🏙️"] },
            { nl: "Zoek de fout in de nieuwste versie, omdat de oude nog goed werkte.", en: "Look for the bug in the newest version, because the old one still worked fine.", tags: ["omdat","comparative"], visuals: ["🔍","🐞","🆕","✅"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Zoek haar achter de grote boom!", en: "Look for her behind the big tree!", tags: ["haar"], visuals: ["🔍","👧","🌳"] },
            { nl: "Zoek iets warms om aan te trekken.", en: "Find something warm to put on.", tags: ["iets"], visuals: ["🔍","🧥"] }
          ],
          natural: [
            { nl: "Zoek de grootste kastanjes, want daar maken we de mooiste mannetjes van.", en: "Look for the biggest chestnuts, because we make the nicest little figures out of them.", tags: ["want","comparative"], visuals: ["🔍","🌰","🧑‍🎨"] },
            { nl: "Zoek je laarzen, omdat het pad natter is dan gisteren.", en: "Find your boots, because the path is wetter than yesterday.", tags: ["omdat","comparative"], visuals: ["🔍","👢","💦"] }
          ]
        }
      },
      passive_pres: {
        office: {
          simple: [
            { nl: "Er wordt iemand gezocht voor de vacature.", en: "Someone is being sought for the vacancy.", tags: ["iemand"], visuals: ["🔍","👤","💼"] },
            { nl: "Het pakket wordt door hem gezocht.", en: "The parcel is being looked for by him.", tags: ["hem"], visuals: ["📦","🔍","👨"] }
          ],
          natural: [
            { nl: "Er worden meer developers gezocht, omdat het team in Gent groter wordt.", en: "More developers are being sought, because the team in Ghent is getting bigger.", tags: ["omdat","comparative"], visuals: ["🔍","👥","🏙️","📈"] },
            { nl: "De fout wordt nog gezocht, maar het systeem werkt al beter dan gisteren.", en: "The bug is still being searched for, but the system already works better than yesterday.", tags: ["maar","comparative"], visuals: ["🐞","🔍","💻","👍"] }
          ]
        },
        kids: {
          simple: [
            { nl: "De poes wordt door haar gezocht.", en: "The cat is being looked for by her.", tags: ["haar"], visuals: ["🐱","🔍","👧"] },
            { nl: "Er wordt iets lekkers gezocht in de kast.", en: "Something tasty is being looked for in the cupboard.", tags: ["iets"], visuals: ["🔍","🍪","🗄️"] }
          ],
          natural: [
            { nl: "De paaseieren worden gezocht, terwijl de jongste kinderen de grootste mand dragen.", en: "The Easter eggs are being searched for, while the youngest children carry the biggest basket.", tags: ["terwijl","comparative"], visuals: ["🥚","🔍","👶","🧺"] },
            { nl: "De kat wordt overal gezocht, want ze is kleiner dan een schoenendoos.", en: "The cat is being searched for everywhere, because she is smaller than a shoebox.", tags: ["want","comparative"], visuals: ["🐱","🔍","📦"] }
          ]
        }
      },
      passive_past: {
        office: {
          simple: [
            { nl: "Er werd iemand gezocht voor het project.", en: "Someone was sought for the project.", tags: ["iemand"], visuals: ["🔍","👤","📚"] },
            { nl: "De sleutel werd door niemand gezocht.", en: "The key was looked for by nobody.", tags: ["niemand"], visuals: ["🔑","🔍"] }
          ],
          natural: [
            { nl: "Het contract werd lang gezocht, omdat het in een oudere map stond.", en: "The contract was searched for a long time, because it was in an older folder.", tags: ["omdat","comparative"], visuals: ["📄","🔍","📁"] },
            { nl: "Er werd een groter kantoor gezocht, maar de huur in Antwerpen was te hoog.", en: "A bigger office was sought, but the rent in Antwerp was too high.", tags: ["maar","comparative"], visuals: ["🔍","🏢","🏙️","💶"] }
          ]
        },
        kids: {
          simple: [
            { nl: "De bal werd door hem gezocht.", en: "The ball was looked for by him.", tags: ["hem"], visuals: ["⚽","🔍","👦"] },
            { nl: "Er werd iets glanzends gezocht in het zand.", en: "Something shiny was searched for in the sand.", tags: ["iets"], visuals: ["🔍","✨","🏖️"] }
          ],
          natural: [
            { nl: "De hond werd urenlang gezocht, want hij was verder gelopen dan ooit.", en: "The dog was searched for for hours, because he had wandered further than ever.", tags: ["want","comparative"], visuals: ["🐶","🔍","⏰"] },
            { nl: "De mooiste stenen werden gezocht, dus de tuin werd prachtiger dan vorig jaar.", en: "The prettiest stones were sought, so the garden became more beautiful than last year.", tags: ["dus","comparative"], visuals: ["🪨","🔍","🌳","😍"] }
          ]
        }
      }
    }
  },
  // ============================== LEREN ==============================
  {
    cat: "Learning & Doing", en: "to learn / teach", nl: "leren", emoji: "📚",
    ik: "leer", jij: "leert", hij: "leert", pastIk: "leerde", pastRest: "leerden",
    participle: "geleerd", aux: "hebben", pp: "wordt geleerd", pp2: "werd geleerd",
    sentences: {
      infinitive: {
        office: {
          simple: [
            { nl: "Wij leren iets nieuws in de training.", en: "We learn something new in the training.", tags: ["iets"], visuals: ["👥","🆕","🧑‍🏫"] },
            { nl: "Jullie leren hem de nieuwe software.", en: "You all teach him the new software.", tags: ["hem"], visuals: ["👥","👨","💻"] }
          ],
          natural: [
            { nl: "Wij leren Nederlands, want dan praten we makkelijker met de collega's in Gent.", en: "We are learning Dutch, because then we talk more easily with the colleagues in Ghent.", tags: ["want","comparative"], visuals: ["👥","🇧🇪","💬","🏙️"] },
            { nl: "Zij leren Python, omdat het eenvoudiger is dan de oude programmeertaal.", en: "They are learning Python, because it is simpler than the old programming language.", tags: ["omdat","comparative"], visuals: ["👥","🐍","💻"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij leren vandaag iets over dinosaurussen.", en: "Today we are learning something about dinosaurs.", tags: ["iets"], visuals: ["👥","📅","🦕"] },
            { nl: "Krish en Strea leren haar een liedje.", en: "Krish and Strea teach her a little song.", tags: ["haar"], visuals: ["👦","👧","👧","🎵"] }
          ],
          natural: [
            { nl: "Zij leren fietsen zonder zijwieltjes, maar Hanu leert het snelst.", en: "They are learning to ride without stabilisers, but Hanu learns the fastest.", tags: ["maar","comparative"], visuals: ["👥","🚲","👦","⚡"] },
            { nl: "Wij leren de maaltafels, omdat de toets morgen moeilijker is.", en: "We are learning the times tables, because tomorrow's test is harder.", tags: ["omdat","comparative"], visuals: ["👥","✖️","📝"] }
          ]
        }
      },
      ik_pres: {
        office: {
          simple: [
            { nl: "Ik leer elke dag iets van Lotte.", en: "I learn something from Lotte every day.", tags: ["iets"], visuals: ["🧑","📅","💡","👩"] },
            { nl: "Ik leer hem hoe de server werkt.", en: "I teach him how the server works.", tags: ["hem"], visuals: ["🧑","👨","🖥️"] }
          ],
          natural: [
            { nl: "Ik leer Frans, want in Brussel spreken de klanten liever Frans dan Engels.", en: "I'm learning French, because in Brussels the clients prefer French to English.", tags: ["want","comparative"], visuals: ["🧑","🇫🇷","🏙️","👥"] },
            { nl: "Ik leer sneller met video's, hoewel Lars boeken veel beter vindt.", en: "I learn faster with videos, although Lars finds books much better.", tags: ["hoewel","comparative"], visuals: ["🧑","📹","⚡","👨","📚"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik leer iets nieuws op school.", en: "I learn something new at school.", tags: ["iets"], visuals: ["👦","🆕","🏫"] },
            { nl: "Ik leer haar hoe je een vlieger maakt.", en: "I teach her how to make a kite.", tags: ["haar"], visuals: ["👦","👧","🪁"] }
          ],
          natural: [
            { nl: "Ik leer zwemmen, maar Strea zwemt al veel verder dan ik.", en: "I'm learning to swim, but Strea already swims much further than me.", tags: ["maar","comparative"], visuals: ["👦","🏊","👧"] },
            { nl: "Ik leer mijn woordjes, omdat de juf morgen een moeilijkere toets geeft.", en: "I'm learning my words, because the teacher is giving a harder test tomorrow.", tags: ["omdat","comparative"], visuals: ["👦","📖","👩‍🏫","📝"] }
          ]
        }
      },
      jij_pres: {
        office: {
          simple: [
            { nl: "Leer jij iets van deze cursus?", en: "Are you learning anything from this course?", tags: ["iets"], visuals: ["👤","💡","📚","❓"] },
            { nl: "Jij leert hem toch de basis?", en: "You're teaching him the basics, right?", tags: ["hem","toch"], visuals: ["👤","👨","📘","❓"] }
          ],
          natural: [
            { nl: "Leer jij Nederlands, omdat het makkelijker is voor je werk in Antwerpen?", en: "Are you learning Dutch, because it is easier for your work in Antwerp?", tags: ["omdat","comparative"], visuals: ["👤","🇧🇪","💼","🏙️","❓"] },
            { nl: "Jij leert sneller dan Thomas, dus jij krijgt het moeilijkste project.", en: "You learn faster than Thomas, so you get the hardest project.", tags: ["dus","comparative"], visuals: ["👤","⚡","👨","📚"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Leer jij iets over de planeten?", en: "Are you learning something about the planets?", tags: ["iets"], visuals: ["👤","🪐","❓"] },
            { nl: "Jij leert haar elke woensdag schaken.", en: "You teach her chess every Wednesday.", tags: ["haar"], visuals: ["👤","👧","📅","♟️"] }
          ],
          natural: [
            { nl: "Leer jij gitaar spelen, want dat is moeilijker dan piano?", en: "Are you learning to play guitar, since that is harder than piano?", tags: ["want","comparative"], visuals: ["👤","🎸","🎹","❓"] },
            { nl: "Jij leert het lied, terwijl Hanu de hoogste noten oefent.", en: "You learn the song, while Hanu practises the highest notes.", tags: ["terwijl","comparative"], visuals: ["👤","🎵","👦","🎶"] }
          ]
        }
      },
      hij_pres: {
        office: {
          simple: [
            { nl: "Thomas leert iets nieuws van Lars.", en: "Thomas learns something new from Lars.", tags: ["iets"], visuals: ["👨","🆕","👨"] },
            { nl: "Lotte leert hem presenteren voor klanten.", en: "Lotte teaches him to present to clients.", tags: ["hem"], visuals: ["👩","👨","📊","👥"] }
          ],
          natural: [
            { nl: "Thomas leert snel, maar hij maakt nog meer fouten dan Lars.", en: "Thomas learns fast, but he still makes more mistakes than Lars.", tags: ["maar","comparative"], visuals: ["👨","⚡","🐞","👨"] },
            { nl: "Lars leert de cloudsoftware, omdat het nieuwe project groter is dan het vorige.", en: "Lars is learning the cloud software, because the new project is bigger than the previous one.", tags: ["omdat","comparative"], visuals: ["👨","☁️","📚"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Hanu leert iets over de sterren.", en: "Hanu learns something about the stars.", tags: ["iets"], visuals: ["👦","⭐","🌙"] },
            { nl: "Strea leert hem een grappige kaarttruc.", en: "Strea teaches him a funny card trick.", tags: ["hem"], visuals: ["👧","👦","🃏"] }
          ],
          natural: [
            { nl: "Krish leert lezen, want hij wil de langste boeken zelf lezen.", en: "Krish is learning to read, because he wants to read the longest books himself.", tags: ["want","comparative"], visuals: ["👦","📖","📚"] },
            { nl: "Strea leert rolschaatsen op het plein, hoewel ze vaker valt dan Hanu.", en: "Strea is learning to roller-skate on the square, although she falls more often than Hanu.", tags: ["hoewel","comparative"], visuals: ["👧","🛼","👦"] }
          ]
        }
      },
      ik_past: {
        office: {
          simple: [
            { nl: "Ik leerde iets belangrijks op de conferentie.", en: "I learned something important at the conference.", tags: ["iets"], visuals: ["🧑","💡","🎤"] },
            { nl: "Ik leerde hem kennen in Antwerpen.", en: "I got to know him in Antwerp.", tags: ["hem"], visuals: ["🧑","👨","🤝","🏙️"] }
          ],
          natural: [
            { nl: "Ik leerde Nederlands op avondschool, maar op kantoor leerde ik het snelst.", en: "I learned Dutch at evening school, but at the office I learned it the fastest.", tags: ["maar","comparative"], visuals: ["🧑","🌙","🏫","🏢","⚡"] },
            { nl: "Ik leerde de nieuwe tool, omdat de oude veel trager werkte.", en: "I learned the new tool, because the old one worked much slower.", tags: ["omdat","comparative"], visuals: ["🧑","🛠️","🐢"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik leerde gisteren iets over vulkanen.", en: "Yesterday I learned something about volcanoes.", tags: ["iets"], visuals: ["👦","📅","🌋"] },
            { nl: "Ik leerde haar een nieuw spelletje.", en: "I taught her a new game.", tags: ["haar"], visuals: ["👦","👧","🎲"] }
          ],
          natural: [
            { nl: "Ik leerde fietsen in het park, want daar was het rustiger dan op straat.", en: "I learned to ride a bike in the park, because it was quieter there than on the street.", tags: ["want","comparative"], visuals: ["👦","🚲","🌳","🚗"] },
            { nl: "Ik leerde het gedicht, maar Strea kende het sneller vanbuiten.", en: "I learned the poem, but Strea knew it by heart faster.", tags: ["maar","comparative"], visuals: ["👦","📜","👧","⚡"] }
          ]
        }
      },
      rest_past: {
        office: {
          simple: [
            { nl: "Wij leerden iets van onze fouten.", en: "We learned something from our mistakes.", tags: ["iets"], visuals: ["👥","💡","🐞"] },
            { nl: "Zij leerden hem programmeren in Java.", en: "They taught him to program in Java.", tags: ["hem"], visuals: ["👥","👨","💻"] }
          ],
          natural: [
            { nl: "Wij leerden meer in die workshop, want de trainer was beter dan vorig jaar.", en: "We learned more in that workshop, because the trainer was better than last year.", tags: ["want","comparative"], visuals: ["👥","🧑‍🏫","👍"] },
            { nl: "Lars en Thomas leerden samen, dus ze begrepen de code beter dan voordien.", en: "Lars and Thomas studied together, so they understood the code better than before.", tags: ["dus","comparative"], visuals: ["👨","👨","💻","💡"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij leerden iets over de bijen.", en: "We learned something about the bees.", tags: ["iets"], visuals: ["👥","🐝"] },
            { nl: "Krish en Hanu leerden haar knikkeren op de speelplaats.", en: "Krish and Hanu taught her to play marbles in the playground.", tags: ["haar"], visuals: ["👦","👦","👧","🟢","🏫"] }
          ],
          natural: [
            { nl: "Zij leerden zwemmen in de zomer, omdat het water toen warmer was.", en: "They learned to swim in the summer, because the water was warmer then.", tags: ["omdat","comparative"], visuals: ["👥","🏊","☀️"] },
            { nl: "Jullie leerden het lied, maar Hanu zong het luidst van iedereen.", en: "You all learned the song, but Hanu sang it the loudest of everyone.", tags: ["maar","comparative"], visuals: ["👥","🎵","👦","🔊"] }
          ]
        }
      },
      participle: {
        office: {
          simple: [
            { nl: "Wij hebben iets nieuws geleerd van de klant.", en: "We have learned something new from the client.", tags: ["iets"], visuals: ["👥","🆕","👤"] },
            { nl: "Zij hebben hem de procedure geleerd.", en: "They have taught him the procedure.", tags: ["hem"], visuals: ["👥","👨","📋"] }
          ],
          natural: [
            { nl: "De geleerde lessen zijn nuttiger dan verwacht, dus het team werkt efficiënter.", en: "The lessons learned are more useful than expected, so the team works more efficiently.", tags: ["dus","comparative"], visuals: ["📚","👍","👥","⚡"] },
            { nl: "Lars en Lotte hebben veel geleerd, want het project was moeilijker dan het vorige.", en: "Lars and Lotte have learned a lot, because the project was harder than the previous one.", tags: ["want","comparative"], visuals: ["👨","👩","💡","📚"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Jullie hebben haar een nieuw woord geleerd.", en: "You all have taught her a new word.", tags: ["haar"], visuals: ["👥","👧","🔤"] },
            { nl: "Wij hebben iets geleerd over de maan.", en: "We have learned something about the moon.", tags: ["iets"], visuals: ["👥","🌙"] }
          ],
          natural: [
            { nl: "Het geleerde lied is langer dan het vorige, maar de klas kent het al.", en: "The song we learned is longer than the previous one, but the class already knows it.", tags: ["maar","comparative"], visuals: ["🎵","📏","🏫"] },
            { nl: "Krish en Strea hebben een nieuw lied geleerd, omdat het schoolfeest dichterbij komt.", en: "Krish and Strea have learned a new song, because the school party is getting closer.", tags: ["omdat","comparative"], visuals: ["👦","👧","🎵","🎉"] }
          ]
        }
      },
      perfect: {
        office: {
          simple: [
            { nl: "Ik heb vandaag iets nieuws geleerd.", en: "I have learned something new today.", tags: ["iets"], visuals: ["🧑","📅","🆕"] },
            { nl: "Lotte heeft hem de basis geleerd.", en: "Lotte has taught him the basics.", tags: ["hem"], visuals: ["👩","👨","📘"] }
          ],
          natural: [
            { nl: "Thomas heeft meer geleerd in een maand, omdat Lars hem elke dag helpt.", en: "Thomas has learned more in one month, because Lars helps him every day.", tags: ["omdat","comparative","hem"], visuals: ["👨","📈","👨","🤝"] },
            { nl: "Heb jij Nederlands geleerd, want je spreekt het veel beter dan vorig jaar?", en: "Have you learned Dutch, because you speak it much better than last year?", tags: ["want","comparative"], visuals: ["👤","🇧🇪","💬","❓"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik heb haar een liedje geleerd.", en: "I have taught her a little song.", tags: ["haar"], visuals: ["👦","👧","🎵"] },
            { nl: "Strea heeft iets over de zee geleerd.", en: "Strea has learned something about the sea.", tags: ["iets"], visuals: ["👧","🌊"] }
          ],
          natural: [
            { nl: "Hanu heeft een jongleertruc geleerd, maar Krish kan hem nog langer volhouden.", en: "Hanu has learned a juggling trick, but Krish can keep it up even longer.", tags: ["maar","comparative","hem"], visuals: ["👦","🤹","👦","⏰"] },
            { nl: "Heb jij het gedicht geleerd, omdat je het mooiste wilde voordragen?", en: "Did you learn the poem, because you wanted to recite the most beautiful one?", tags: ["omdat","comparative"], visuals: ["👤","📜","🎤","❓"] }
          ]
        }
      },
      pluperfect: {
        office: {
          simple: [
            { nl: "Ik had iets geleerd van mijn vorige baas.", en: "I had learned something from my previous boss.", tags: ["iets"], visuals: ["🧑","💡","👔"] },
            { nl: "Lars had hem de tool al geleerd.", en: "Lars had already taught him the tool.", tags: ["hem"], visuals: ["👨","👨","🛠️"] }
          ],
          natural: [
            { nl: "Wij hadden de nieuwe software geleerd, maar de update was nog ingewikkelder.", en: "We had learned the new software, but the update was even more complicated.", tags: ["maar","comparative"], visuals: ["👥","💻","🔄","🤯"] },
            { nl: "Lotte had Frans geleerd, dus zij sprak vlotter met de klant in Brussel.", en: "Lotte had learned French, so she spoke more fluently with the client in Brussels.", tags: ["dus","comparative"], visuals: ["👩","🇫🇷","👤","🏙️"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik had iets geleerd over de vogels.", en: "I had learned something about the birds.", tags: ["iets"], visuals: ["👦","🐦"] },
            { nl: "Strea had hem een kaartspel geleerd.", en: "Strea had taught him a card game.", tags: ["hem"], visuals: ["👧","👦","🃏"] }
          ],
          natural: [
            { nl: "Krish had de maaltafels geleerd, dus hij rekende sneller dan de anderen.", en: "Krish had learned the times tables, so he calculated faster than the others.", tags: ["dus","comparative"], visuals: ["👦","✖️","⚡"] },
            { nl: "Wij hadden het dansje geleerd, want het schoolfeest was dichterbij dan gedacht.", en: "We had learned the little dance, because the school party was closer than we thought.", tags: ["want","comparative"], visuals: ["👥","💃","🎉"] }
          ]
        }
      },
      future: {
        office: {
          simple: [
            { nl: "Ik zal iets nieuws leren in Antwerpen.", en: "I will learn something new in Antwerp.", tags: ["iets"], visuals: ["🧑","🆕","🏙️"] },
            { nl: "Lotte zal hem de procedure leren.", en: "Lotte will teach him the procedure.", tags: ["hem"], visuals: ["👩","👨","📋"] }
          ],
          natural: [
            { nl: "Wij zullen Nederlands leren, want dan begrijpen we de vergaderingen beter.", en: "We will learn Dutch, because then we will understand the meetings better.", tags: ["want","comparative"], visuals: ["👥","🇧🇪","📊","💡"] },
            { nl: "Thomas zal de code leren, hoewel die moeilijker is dan hij dacht.", en: "Thomas will learn the code, although it is harder than he thought.", tags: ["hoewel","comparative"], visuals: ["👨","💻","🤯"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zal haar een nieuw spelletje leren.", en: "I will teach her a new game.", tags: ["haar"], visuals: ["👦","👧","🎲"] },
            { nl: "Hanu zal iets over de dieren leren.", en: "Hanu will learn something about the animals.", tags: ["iets"], visuals: ["👦","🐘"] }
          ],
          natural: [
            { nl: "Wij zullen leren zwemmen, omdat de zomer warmer wordt dan vorig jaar.", en: "We will learn to swim, because the summer will be warmer than last year.", tags: ["omdat","comparative"], visuals: ["👥","🏊","☀️"] },
            { nl: "Strea zal de moeilijkste woorden leren, want ze wil winnen bij het dictee.", en: "Strea will learn the hardest words, because she wants to win the spelling test.", tags: ["want","comparative"], visuals: ["👧","🔤","🏆","📝"] }
          ]
        }
      },
      conditional: {
        office: {
          simple: [
            { nl: "Ik zou graag iets meer over AI leren.", en: "I would like to learn a bit more about AI.", tags: ["iets","comparative"], visuals: ["🧑","💡","🤖"] },
            { nl: "Lars zou hem de beste trucjes leren.", en: "Lars would teach him the best tricks.", tags: ["hem","comparative"], visuals: ["👨","👨","💡"] }
          ],
          natural: [
            { nl: "Ik zou Frans leren, maar Nederlands is voor mij belangrijker in Gent.", en: "I would learn French, but Dutch is more important for me in Ghent.", tags: ["maar","comparative"], visuals: ["🧑","🇫🇷","🇧🇪","🏙️"] },
            { nl: "Thomas zou meer leren in Brussel, omdat het team daar groter is.", en: "Thomas would learn more in Brussels, because the team there is bigger.", tags: ["omdat","comparative"], visuals: ["👨","💡","🏙️","👥"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zou haar graag leren zwemmen.", en: "I would love to teach her to swim.", tags: ["haar"], visuals: ["👦","👧","🏊"] },
            { nl: "Krish zou iets over raketten leren.", en: "Krish would learn something about rockets.", tags: ["iets"], visuals: ["👦","🚀"] }
          ],
          natural: [
            { nl: "Hanu zou karate leren, want hij wil nog sterker worden.", en: "Hanu would learn karate, because he wants to become even stronger.", tags: ["want","comparative"], visuals: ["👦","🥋","💪"] },
            { nl: "Wij zouden meer leren, maar de les is vandaag korter dan gewoonlijk.", en: "We would learn more, but the lesson is shorter than usual today.", tags: ["maar","comparative"], visuals: ["👥","📖","⏰"] }
          ]
        }
      },
      imperative: {
        office: {
          simple: [
            { nl: "Leer iets van je fouten, Thomas!", en: "Learn something from your mistakes, Thomas!", tags: ["iets"], visuals: ["📚","🐞","👨"] },
            { nl: "Leer hem vandaag de nieuwe procedure.", en: "Teach him the new procedure today.", tags: ["hem"], visuals: ["📚","👨","📅","📋"] }
          ],
          natural: [
            { nl: "Leer de belangrijkste woorden eerst, want dan praat je sneller met collega's.", en: "Learn the most important words first, because then you'll talk with colleagues sooner.", tags: ["want","comparative"], visuals: ["📚","🔤","💬","👥"] },
            { nl: "Leer de nieuwe tool, omdat hij veel sneller is dan de oude.", en: "Learn the new tool, because it is much faster than the old one.", tags: ["omdat","comparative"], visuals: ["📚","🛠️","⚡"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Leer haar hoe je een knoop legt.", en: "Teach her how to tie a knot.", tags: ["haar"], visuals: ["📚","👧","🪢"] },
            { nl: "Leer elke dag iets nieuws, Krish!", en: "Learn something new every day, Krish!", tags: ["iets"], visuals: ["📚","📅","🆕","👦"] }
          ],
          natural: [
            { nl: "Leer je woordjes nu, want morgen heb je minder tijd.", en: "Learn your words now, because tomorrow you'll have less time.", tags: ["want","comparative"], visuals: ["📚","🔤","⏰"] },
            { nl: "Leer eerst de kortste maaltafels, omdat die het makkelijkst zijn.", en: "Learn the shortest times tables first, because they are the easiest.", tags: ["omdat","comparative"], visuals: ["📚","✖️","👍"] }
          ]
        }
      },
      passive_pres: {
        office: {
          simple: [
            { nl: "Er wordt iets nieuws geleerd in de training.", en: "Something new is learned in the training.", tags: ["iets"], visuals: ["💡","🧑‍🏫"] },
            { nl: "De procedure wordt door hem geleerd.", en: "The procedure is being learned by him.", tags: ["hem"], visuals: ["📋","👨"] }
          ],
          natural: [
            { nl: "Nederlands wordt sneller geleerd op kantoor, omdat de collega's het elke dag spreken.", en: "Dutch is learned faster at the office, because the colleagues speak it every day.", tags: ["omdat","comparative"], visuals: ["🇧🇪","⚡","🏢","💬"] },
            { nl: "De software wordt makkelijker geleerd met video's, maar de handleiding blijft nodig.", en: "The software is learned more easily with videos, but the manual is still needed.", tags: ["maar","comparative"], visuals: ["💻","📹","📘"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Het lied wordt door haar geleerd.", en: "The song is being learned by her.", tags: ["haar"], visuals: ["🎵","👧"] },
            { nl: "Er wordt iets over planten geleerd.", en: "Something about plants is being learned.", tags: ["iets"], visuals: ["🌱","📖"] }
          ],
          natural: [
            { nl: "Het alfabet wordt geleerd met liedjes, want zo onthouden kinderen het beter.", en: "The alphabet is learned with songs, because that way children remember it better.", tags: ["want","comparative"], visuals: ["🔤","🎵","🧠"] },
            { nl: "Lezen wordt op school geleerd, terwijl thuis de langste verhalen worden voorgelezen.", en: "Reading is learned at school, while at home the longest stories are read aloud.", tags: ["terwijl","comparative"], visuals: ["📖","🏫","🏠","📚"] }
          ]
        }
      },
      passive_past: {
        office: {
          simple: [
            { nl: "Er werd iets belangrijks geleerd uit het project.", en: "Something important was learned from the project.", tags: ["iets"], visuals: ["💡","📚"] },
            { nl: "De les werd door niemand echt geleerd.", en: "The lesson was not really learned by anyone.", tags: ["niemand"], visuals: ["📖"] }
          ],
          natural: [
            { nl: "De nieuwe methode werd snel geleerd, want ze was eenvoudiger dan de oude.", en: "The new method was learned quickly, because it was simpler than the old one.", tags: ["want","comparative"], visuals: ["🆕","⚡","👍"] },
            { nl: "Er werd veel geleerd in Brussel, maar de training in Gent was beter.", en: "A lot was learned in Brussels, but the training in Ghent was better.", tags: ["maar","comparative"], visuals: ["💡","🏙️","🧑‍🏫","👍"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Het gedicht werd door hem geleerd.", en: "The poem was learned by him.", tags: ["hem"], visuals: ["📜","👦"] },
            { nl: "Er werd iets nieuws geleerd in de klas.", en: "Something new was learned in class.", tags: ["iets"], visuals: ["🆕","🏫"] }
          ],
          natural: [
            { nl: "Het dansje werd snel geleerd, omdat de muziek vrolijker was dan vorig jaar.", en: "The little dance was learned quickly, because the music was jollier than last year.", tags: ["omdat","comparative"], visuals: ["💃","⚡","🎵"] },
            { nl: "De maaltafels werden goed geleerd, dus de toets ging beter dan verwacht.", en: "The times tables were learned well, so the test went better than expected.", tags: ["dus","comparative"], visuals: ["✖️","📝","👍"] }
          ]
        }
      }
    }
  },
  // ============================== PROBEREN ==============================
  {
    cat: "Learning & Doing", en: "to try", nl: "proberen", emoji: "🎯",
    ik: "probeer", jij: "probeert", hij: "probeert", pastIk: "probeerde", pastRest: "probeerden",
    participle: "geprobeerd", aux: "hebben", pp: "wordt geprobeerd", pp2: "werd geprobeerd",
    sentences: {
      infinitive: {
        office: {
          simple: [
            { nl: "Wij proberen iets nieuws in de vergadering.", en: "We are trying something new in the meeting.", tags: ["iets"], visuals: ["👥","🆕","📊"] },
            { nl: "Jullie proberen hem al de hele dag te bellen.", en: "You all have been trying to call him all day.", tags: ["hem"], visuals: ["👥","👨","📞"] }
          ],
          natural: [
            { nl: "Wij proberen de app sneller te maken, want de klanten klagen steeds meer.", en: "We are trying to make the app faster, because the clients complain more and more.", tags: ["want","comparative"], visuals: ["👥","📱","⚡","👥"] },
            { nl: "Zij proberen de nieuwe koffiebar, maar de oude was eigenlijk lekkerder.", en: "They are trying the new coffee bar, but the old one was actually tastier.", tags: ["maar","comparative"], visuals: ["👥","☕","😋"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij proberen iets nieuws te bakken.", en: "We are trying to bake something new.", tags: ["iets"], visuals: ["👥","🆕","🧁"] },
            { nl: "Krish en Hanu proberen haar te vinden.", en: "Krish and Hanu are trying to find her.", tags: ["haar"], visuals: ["👦","👦","🔍","👧"] }
          ],
          natural: [
            { nl: "Zij proberen de hoogste boom te beklimmen, maar Hanu komt het verst.", en: "They try to climb the tallest tree, but Hanu gets the furthest.", tags: ["maar","comparative"], visuals: ["👥","🌳","🧗","👦"] },
            { nl: "Wij proberen stiller te zijn, omdat de baby boven slaapt.", en: "We try to be quieter, because the baby is sleeping upstairs.", tags: ["omdat","comparative"], visuals: ["👥","🤫","👶","😴"] }
          ]
        }
      },
      ik_pres: {
        office: {
          simple: [
            { nl: "Ik probeer iets anders voor de lunch.", en: "I'm trying something different for lunch.", tags: ["iets"], visuals: ["🧑","🔄","🥪"] },
            { nl: "Ik probeer hem nog eens te bellen.", en: "I'll try to call him once more.", tags: ["hem"], visuals: ["🧑","👨","📞"] }
          ],
          natural: [
            { nl: "Ik probeer vroeger te vertrekken, want de trein naar Brussel is vaak vol.", en: "I try to leave earlier, because the train to Brussels is often full.", tags: ["want","comparative"], visuals: ["🧑","⏰","🚆","🏙️"] },
            { nl: "Ik probeer de code korter te maken, omdat Lars het zo makkelijker leest.", en: "I try to make the code shorter, because that way Lars reads it more easily.", tags: ["omdat","comparative"], visuals: ["🧑","💻","✂️","👨"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik probeer iets te tekenen voor oma.", en: "I'm trying to draw something for grandma.", tags: ["iets"], visuals: ["👦","✏️","👵"] },
            { nl: "Ik probeer haar aan het lachen te maken.", en: "I'm trying to make her laugh.", tags: ["haar"], visuals: ["👦","👧","😂"] }
          ],
          natural: [
            { nl: "Ik probeer hoger te springen, maar Hanu springt nog altijd het hoogst.", en: "I try to jump higher, but Hanu still jumps the highest.", tags: ["maar","comparative"], visuals: ["👦","⬆️","👦","🏆"] },
            { nl: "Ik probeer de spinazie, hoewel ik frietjes veel lekkerder vind.", en: "I try the spinach, although I find fries much tastier.", tags: ["hoewel","comparative"], visuals: ["👦","🥬","🍟","😋"] }
          ]
        }
      },
      jij_pres: {
        office: {
          simple: [
            { nl: "Probeer jij iets anders dan Lars?", en: "Are you trying something different from Lars?", tags: ["iets"], visuals: ["👤","🔄","👨","❓"] },
            { nl: "Jij probeert hem toch te overtuigen?", en: "You are trying to convince him, right?", tags: ["hem","toch"], visuals: ["👤","👨","💬","❓"] }
          ],
          natural: [
            { nl: "Probeer jij de nieuwe laptop, want hij is lichter dan de oude?", en: "Are you trying the new laptop, since it is lighter than the old one?", tags: ["want","comparative"], visuals: ["👤","💻","🪶","❓"] },
            { nl: "Jij probeert altijd de snelste weg, maar die is niet altijd de beste.", en: "You always try the fastest way, but it is not always the best.", tags: ["maar","comparative"], visuals: ["👤","🛤️","⚡"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Probeer jij iets van mijn soep?", en: "Will you try some of my soup?", tags: ["iets"], visuals: ["👤","🥣","❓"] },
            { nl: "Jij probeert haar vlieger op te laten.", en: "You are trying to fly her kite.", tags: ["haar"], visuals: ["👤","👧","🪁"] }
          ],
          natural: [
            { nl: "Probeer jij de grote glijbaan, omdat de kleine te saai is?", en: "Are you trying the big slide, because the small one is too boring?", tags: ["omdat","comparative"], visuals: ["👤","🛝","❓"] },
            { nl: "Jij probeert sneller te lopen, terwijl Strea de langste afstand kiest.", en: "You try to run faster, while Strea chooses the longest distance.", tags: ["terwijl","comparative"], visuals: ["👤","🏃","👧","📏"] }
          ]
        }
      },
      hij_pres: {
        office: {
          simple: [
            { nl: "Lars probeert iets nieuws met de server.", en: "Lars is trying something new with the server.", tags: ["iets"], visuals: ["👨","🆕","🖥️"] },
            { nl: "Lotte probeert hem te helpen met het rapport.", en: "Lotte tries to help him with the report.", tags: ["hem"], visuals: ["👩","👨","🤝","📄"] }
          ],
          natural: [
            { nl: "Thomas probeert harder te werken, omdat hij de beste stagiair wil zijn.", en: "Thomas tries to work harder, because he wants to be the best intern.", tags: ["omdat","comparative"], visuals: ["👨","💪","🏆"] },
            { nl: "Lotte probeert de vergadering korter te houden, want iedereen heeft het druk.", en: "Lotte tries to keep the meeting shorter, because everyone is busy.", tags: ["want","comparative"], visuals: ["👩","📊","⏰","👥"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Hanu probeert iets zwaars op te tillen.", en: "Hanu tries to lift something heavy.", tags: ["iets"], visuals: ["👦","💪","🏋️"] },
            { nl: "Strea probeert hem na de val te troosten.", en: "Strea tries to comfort him after the fall.", tags: ["hem"], visuals: ["👧","👦","🤕","🤗"] }
          ],
          natural: [
            { nl: "Krish probeert de grootste vis te vangen, maar hij vangt alleen een schoen.", en: "Krish tries to catch the biggest fish, but he only catches a shoe.", tags: ["maar","comparative"], visuals: ["👦","🐟","🎣","👟"] },
            { nl: "Strea probeert netter te schrijven, want de juf vond het vorige blad slordig.", en: "Strea tries to write more neatly, because the teacher found the last page messy.", tags: ["want","comparative"], visuals: ["👧","✍️","👩‍🏫"] }
          ]
        }
      },
      ik_past: {
        office: {
          simple: [
            { nl: "Ik probeerde iets nieuws in Excel.", en: "I tried something new in Excel.", tags: ["iets"], visuals: ["🧑","🆕","📊"] },
            { nl: "Ik probeerde hem gisteren te bereiken.", en: "I tried to reach him yesterday.", tags: ["hem"], visuals: ["🧑","👨","📅","📞"] }
          ],
          natural: [
            { nl: "Ik probeerde vroeger te komen, maar de file in Antwerpen was langer dan ooit.", en: "I tried to come earlier, but the traffic jam in Antwerp was longer than ever.", tags: ["maar","comparative"], visuals: ["🧑","⏰","🏙️","🚗"] },
            { nl: "Ik probeerde de bug op te lossen, hoewel Lars er meer van weet.", en: "I tried to fix the bug, although Lars knows more about it.", tags: ["hoewel","comparative"], visuals: ["🧑","🐞","🔧","👨"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik probeerde iets te bouwen met blokken.", en: "I tried to build something with blocks.", tags: ["iets"], visuals: ["👦","🧱"] },
            { nl: "Ik probeerde haar te tikken bij tikkertje.", en: "I tried to tag her during a game of tag.", tags: ["haar"], visuals: ["👦","👧","🏃"] }
          ],
          natural: [
            { nl: "Ik probeerde de grootste golf te nemen, maar ik viel in het water.", en: "I tried to ride the biggest wave, but I fell into the water.", tags: ["maar","comparative"], visuals: ["👦","🌊","💦"] },
            { nl: "Ik probeerde stiller te zijn, omdat Strea haar boek las.", en: "I tried to be quieter, because Strea was reading her book.", tags: ["omdat","comparative"], visuals: ["👦","🤫","👧","📖"] }
          ]
        }
      },
      rest_past: {
        office: {
          simple: [
            { nl: "Wij probeerden iets anders in Brussel.", en: "We tried something different in Brussels.", tags: ["iets"], visuals: ["👥","🔄","🏙️"] },
            { nl: "Zij probeerden hem urenlang te overtuigen.", en: "They tried to convince him for hours.", tags: ["hem"], visuals: ["👥","👨","⏰","💬"] }
          ],
          natural: [
            { nl: "Wij probeerden een goedkopere leverancier, maar de kwaliteit was slechter dan verwacht.", en: "We tried a cheaper supplier, but the quality was worse than expected.", tags: ["maar","comparative"], visuals: ["👥","📦","💶","👎"] },
            { nl: "Lars en Thomas probeerden de demo, want de klant wilde de nieuwste versie zien.", en: "Lars and Thomas tried the demo, because the client wanted to see the newest version.", tags: ["want","comparative"], visuals: ["👨","👨","💻","👤","🆕"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij probeerden iets nieuws in de keuken.", en: "We tried something new in the kitchen.", tags: ["iets"], visuals: ["👥","🆕","🍳"] },
            { nl: "Krish en Strea probeerden hem wakker te maken.", en: "Krish and Strea tried to wake him up.", tags: ["hem"], visuals: ["👦","👧","👦","😴"] }
          ],
          natural: [
            { nl: "Zij probeerden de vlieger op te laten, maar de wind was zwakker dan gisteren.", en: "They tried to fly the kite, but the wind was weaker than yesterday.", tags: ["maar","comparative"], visuals: ["👥","🪁","💨"] },
            { nl: "Jullie probeerden het snelst te fietsen, dus jullie waren als eerste thuis.", en: "You all tried to cycle the fastest, so you were home first.", tags: ["dus","comparative"], visuals: ["👥","🚲","⚡","🏠"] }
          ]
        }
      },
      participle: {
        office: {
          simple: [
            { nl: "Wij hebben iets nieuws geprobeerd met de klant.", en: "We have tried something new with the client.", tags: ["iets"], visuals: ["👥","🆕","👤"] },
            { nl: "Zij hebben het met hem geprobeerd.", en: "They have given it a try with him.", tags: ["hem"], visuals: ["👥","👨","🤝"] }
          ],
          natural: [
            { nl: "De geprobeerde aanpak is sneller dan de oude, dus Lotte wil hem houden.", en: "The approach we tried is faster than the old one, so Lotte wants to keep it.", tags: ["dus","comparative","hem"], visuals: ["🔄","⚡","👩","✅"] },
            { nl: "Lars en Lotte hebben alles geprobeerd, maar de server blijft trager dan normaal.", en: "Lars and Lotte have tried everything, but the server stays slower than normal.", tags: ["maar","comparative"], visuals: ["👨","👩","🖥️","🐢"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Jullie hebben iets lekkers geprobeerd op de markt.", en: "You all have tried something tasty at the market.", tags: ["iets"], visuals: ["👥","😋","🧺"] },
            { nl: "Wij hebben niets geprobeerd van de spruitjes.", en: "We have tried none of the Brussels sprouts.", tags: ["niets"], visuals: ["👥","🥬"] }
          ],
          natural: [
            { nl: "Krish en Hanu hebben de hoogste duikplank geprobeerd, omdat ze dapperder zijn geworden.", en: "Krish and Hanu have tried the highest diving board, because they have become braver.", tags: ["omdat","comparative"], visuals: ["👦","👦","🏊","💪"] },
            { nl: "De geprobeerde taart was lekkerder dan de vorige, want oma deed er meer chocolade in.", en: "The cake we tried was tastier than the last one, because grandma put more chocolate in it.", tags: ["want","comparative"], visuals: ["🍰","😋","👵","🍫"] }
          ]
        }
      },
      perfect: {
        office: {
          simple: [
            { nl: "Ik heb iets nieuws geprobeerd in Python.", en: "I have tried something new in Python.", tags: ["iets"], visuals: ["🧑","🆕","🐍"] },
            { nl: "Lotte heeft het met hem geprobeerd.", en: "Lotte has given it a try with him.", tags: ["hem"], visuals: ["👩","👨","🤝"] }
          ],
          natural: [
            { nl: "Thomas heeft de snelste trein geprobeerd, maar hij kwam toch te laat aan.", en: "Thomas tried the fastest train, but he still arrived late.", tags: ["maar","toch","comparative"], visuals: ["👨","🚆","⏰"] },
            { nl: "Heb jij de nieuwe koffiemachine geprobeerd, want de koffie is veel sterker?", en: "Have you tried the new coffee machine, because the coffee is much stronger?", tags: ["want","comparative"], visuals: ["👤","☕","💪","❓"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik heb iets nieuws geprobeerd op de kermis.", en: "I have tried something new at the fair.", tags: ["iets"], visuals: ["👦","🆕","🎡"] },
            { nl: "Strea heeft het met haar geprobeerd.", en: "Strea has given it a try with her.", tags: ["haar"], visuals: ["👧","👧","🤝"] }
          ],
          natural: [
            { nl: "Hanu heeft de wildste achtbaan geprobeerd, want hij is het dapperst.", en: "Hanu has tried the wildest roller coaster, because he is the bravest.", tags: ["want","comparative"], visuals: ["👦","🎢","💪"] },
            { nl: "Heb jij het zuurste snoepje geprobeerd, omdat Krish je uitdaagde?", en: "Did you try the sourest sweet, because Krish dared you?", tags: ["omdat","comparative"], visuals: ["👤","🍬","😖","👦","❓"] }
          ]
        }
      },
      pluperfect: {
        office: {
          simple: [
            { nl: "Ik had iets anders geprobeerd, maar zonder succes.", en: "I had tried something different, but without success.", tags: ["iets","maar"], visuals: ["🧑","🔄"] },
            { nl: "Lars had het al met hem geprobeerd.", en: "Lars had already tried it with him.", tags: ["hem"], visuals: ["👨","👨","🤝"] }
          ],
          natural: [
            { nl: "Wij hadden een kortere route geprobeerd, maar de ring was helemaal vol.", en: "We had tried a shorter route, but the ring road was completely jammed.", tags: ["maar","comparative"], visuals: ["👥","🗺️","🚗"] },
            { nl: "Lotte had de nieuwe planning geprobeerd, omdat de oude veel trager werkte.", en: "Lotte had tried the new schedule, because the old one worked much slower.", tags: ["omdat","comparative"], visuals: ["👩","📋","🐢"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik had iets lekkers geprobeerd bij oma.", en: "I had tried something tasty at grandma's.", tags: ["iets"], visuals: ["👦","😋","👵"] },
            { nl: "Krish had niets van de soep geprobeerd.", en: "Krish had tried none of the soup.", tags: ["niets"], visuals: ["👦","🥣"] }
          ],
          natural: [
            { nl: "Strea had de grootste glijbaan geprobeerd, dus ze was de dapperste van allemaal.", en: "Strea had tried the biggest slide, so she was the bravest of all.", tags: ["dus","comparative"], visuals: ["👧","🛝","💪"] },
            { nl: "Wij hadden het eerder geprobeerd, maar toen waren we nog kleiner.", en: "We had tried it before, but back then we were still smaller.", tags: ["maar","comparative"], visuals: ["👥","⏰","📏"] }
          ]
        }
      },
      future: {
        office: {
          simple: [
            { nl: "Ik zal morgen iets anders proberen.", en: "I will try something different tomorrow.", tags: ["iets"], visuals: ["🧑","📅","🔄"] },
            { nl: "Lotte zal het nog eens met hem proberen.", en: "Lotte will try it with him once more.", tags: ["hem"], visuals: ["👩","🔄","👨"] }
          ],
          natural: [
            { nl: "Wij zullen een nieuwe tool proberen, want de oude is trager dan nodig.", en: "We will try a new tool, because the old one is slower than necessary.", tags: ["want","comparative"], visuals: ["👥","🛠️","🐢"] },
            { nl: "Thomas zal de presentatie proberen, hoewel Lotte het beter kan.", en: "Thomas will try the presentation, although Lotte does it better.", tags: ["hoewel","comparative"], visuals: ["👨","📊","👩"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zal op school iets nieuws proberen.", en: "I will try something new at school.", tags: ["iets"], visuals: ["👦","🏫","🆕"] },
            { nl: "Strea zal het met haar proberen.", en: "Strea will give it a try with her.", tags: ["haar"], visuals: ["👧","👧","🤝"] }
          ],
          natural: [
            { nl: "Hanu zal de hoogste klimmuur proberen, want hij is sterker dan vorig jaar.", en: "Hanu will try the highest climbing wall, because he is stronger than last year.", tags: ["want","comparative"], visuals: ["👦","🧗","💪"] },
            { nl: "Wij zullen de nieuwe ijssmaak proberen, omdat die volgens Krish het lekkerst is.", en: "We will try the new ice cream flavour, because according to Krish it is the tastiest.", tags: ["omdat","comparative"], visuals: ["👥","🍦","👦","😋"] }
          ]
        }
      },
      conditional: {
        office: {
          simple: [
            { nl: "Ik zou iets anders proberen met die klant.", en: "I would try something different with that client.", tags: ["iets"], visuals: ["🧑","🔄","👤"] },
            { nl: "Lars zou het nooit met hem proberen.", en: "Lars would never try it with him.", tags: ["hem"], visuals: ["👨","👨"] }
          ],
          natural: [
            { nl: "Ik zou een kortere vergadering proberen, want lange vergaderingen zijn minder productief.", en: "I would try a shorter meeting, because long meetings are less productive.", tags: ["want","comparative"], visuals: ["🧑","📊","⏰"] },
            { nl: "Lotte zou de nieuwe methode proberen, maar het team werkt liever op de oude manier.", en: "Lotte would try the new method, but the team prefers working the old way.", tags: ["maar","comparative"], visuals: ["👩","🆕","👥"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zou iets nieuws proberen op de kermis.", en: "I would try something new at the fair.", tags: ["iets"], visuals: ["👦","🆕","🎡"] },
            { nl: "Krish zou het met haar proberen.", en: "Krish would give it a try with her.", tags: ["haar"], visuals: ["👦","👧","🤝"] }
          ],
          natural: [
            { nl: "Hanu zou de grootste achtbaan proberen, maar hij is nog te klein.", en: "Hanu would try the biggest roller coaster, but he is still too small.", tags: ["maar","comparative"], visuals: ["👦","🎢","📏"] },
            { nl: "Wij zouden de andere taart proberen, omdat die er lekkerder uitziet.", en: "We would try the other cake, because it looks tastier.", tags: ["omdat","comparative"], visuals: ["👥","🍰","😋"] }
          ]
        }
      },
      imperative: {
        office: {
          simple: [
            { nl: "Probeer iets nieuws in je presentatie!", en: "Try something new in your presentation!", tags: ["iets"], visuals: ["🎯","🆕","📊"] },
            { nl: "Probeer hem morgen nog eens te bellen.", en: "Try calling him again tomorrow.", tags: ["hem"], visuals: ["🎯","👨","📅","📞"] }
          ],
          natural: [
            { nl: "Probeer de nieuwe tool, want hij werkt veel sneller dan de oude.", en: "Try the new tool, because it works much faster than the old one.", tags: ["want","comparative"], visuals: ["🎯","🛠️","⚡"] },
            { nl: "Probeer vroeger te vertrekken, omdat de file naar Antwerpen steeds langer wordt.", en: "Try to leave earlier, because the traffic jam to Antwerp keeps getting longer.", tags: ["omdat","comparative"], visuals: ["🎯","⏰","🚗","🏙️"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Probeer iets van de groentesoep, Krish!", en: "Try some of the vegetable soup, Krish!", tags: ["iets"], visuals: ["🎯","🥣","👦"] },
            { nl: "Probeer haar niet wakker te maken!", en: "Try not to wake her up!", tags: ["haar"], visuals: ["🎯","👧","😴"] }
          ],
          natural: [
            { nl: "Probeer de bal hoger te gooien, want de ring hangt boven je hoofd.", en: "Try to throw the ball higher, because the hoop hangs above your head.", tags: ["want","comparative"], visuals: ["🎯","🏀","⬆️"] },
            { nl: "Probeer stiller te zijn, omdat de juf het verhaal voorleest.", en: "Try to be quieter, because the teacher is reading the story aloud.", tags: ["omdat","comparative"], visuals: ["🎯","🤫","👩‍🏫","📖"] }
          ]
        }
      },
      passive_pres: {
        office: {
          simple: [
            { nl: "Er wordt iets nieuws geprobeerd in het team.", en: "Something new is being tried in the team.", tags: ["iets"], visuals: ["🆕","👥"] },
            { nl: "De nieuwe software wordt door hem geprobeerd.", en: "The new software is being tried out by him.", tags: ["hem"], visuals: ["💻","👨"] }
          ],
          natural: [
            { nl: "Er worden kortere vergaderingen geprobeerd, omdat de lange te veel tijd kosten.", en: "Shorter meetings are being tried, because the long ones cost too much time.", tags: ["omdat","comparative"], visuals: ["📊","⏰"] },
            { nl: "De app wordt eerst in Gent geprobeerd, want daar zijn de testers het snelst.", en: "The app is tried out in Ghent first, because the testers there are the fastest.", tags: ["want","comparative"], visuals: ["📱","🏙️","⚡"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Het nieuwe spel wordt door haar geprobeerd.", en: "The new game is being tried by her.", tags: ["haar"], visuals: ["🎲","👧"] },
            { nl: "Er wordt iets lekkers geprobeerd in de klas.", en: "Something tasty is being tried in class.", tags: ["iets"], visuals: ["😋","🏫"] }
          ],
          natural: [
            { nl: "Het recept wordt geprobeerd, terwijl oma de grootste pan klaarzet.", en: "The recipe is being tried, while grandma gets the biggest pan ready.", tags: ["terwijl","comparative"], visuals: ["📜","👵","🍳"] },
            { nl: "De nieuwe glijbaan wordt geprobeerd, maar de oude is nog altijd populairder.", en: "The new slide is being tried, but the old one is still more popular.", tags: ["maar","comparative"], visuals: ["🛝","🆕","😄"] }
          ]
        }
      },
      passive_past: {
        office: {
          simple: [
            { nl: "Er werd iets nieuws geprobeerd in Antwerpen.", en: "Something new was tried in Antwerp.", tags: ["iets"], visuals: ["🆕","🏙️"] },
            { nl: "Die methode werd door niemand geprobeerd.", en: "That method was tried by nobody.", tags: ["niemand"], visuals: ["📋"] }
          ],
          natural: [
            { nl: "De nieuwe planning werd geprobeerd, maar de oude bleek toch beter te werken.", en: "The new schedule was tried, but the old one turned out to work better after all.", tags: ["maar","toch","comparative"], visuals: ["📋","🔄","👍"] },
            { nl: "Een goedkopere leverancier werd geprobeerd, omdat het budget kleiner was geworden.", en: "A cheaper supplier was tried, because the budget had become smaller.", tags: ["omdat","comparative"], visuals: ["📦","💶","📉"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Het nieuwe recept werd door hem geprobeerd.", en: "The new recipe was tried by him.", tags: ["hem"], visuals: ["📜","👦"] },
            { nl: "Er werd niets geprobeerd van de broccoli.", en: "None of the broccoli was tried.", tags: ["niets"], visuals: ["🥦"] }
          ],
          natural: [
            { nl: "De hoogste duikplank werd geprobeerd, want Hanu was dapperder dan ooit.", en: "The highest diving board was tried, because Hanu was braver than ever.", tags: ["want","comparative"], visuals: ["🏊","👦","💪"] },
            { nl: "Er werden nieuwe spelletjes geprobeerd, dus de pauze leek korter dan normaal.", en: "New games were tried, so the break seemed shorter than normal.", tags: ["dus","comparative"], visuals: ["🎲","⏰"] }
          ]
        }
      }
    }
  },
  // ============================== BEGINNEN ==============================
  // aux "zijn" (ik ben begonnen). Passive only impersonal: "Er wordt begonnen" / "Met X wordt begonnen".
  {
    cat: "Learning & Doing", en: "to begin / start", nl: "beginnen", emoji: "▶️",
    ik: "begin", jij: "begint", hij: "begint", pastIk: "begon", pastRest: "begonnen",
    participle: "begonnen", aux: "zijn", pp: "wordt begonnen", pp2: "werd begonnen",
    sentences: {
      infinitive: {
        office: {
          simple: [
            { nl: "Wij beginnen morgen aan iets nieuws.", en: "Tomorrow we start on something new.", tags: ["iets"], visuals: ["👥","📅","🆕"] },
            { nl: "Zij beginnen niets zonder akkoord van Lotte.", en: "They start nothing without Lotte's approval.", tags: ["niets"], visuals: ["👥","✅","👩"] }
          ],
          natural: [
            { nl: "Wij beginnen vroeger dan gewoonlijk, want de klant uit Antwerpen komt om negen uur.", en: "We start earlier than usual, because the client from Antwerp is coming at nine.", tags: ["want","comparative"], visuals: ["👥","⏰","👤","🏙️"] },
            { nl: "Zij beginnen het project in Gent, omdat het kantoor daar groter is.", en: "They start the project in Ghent, because the office there is bigger.", tags: ["omdat","comparative"], visuals: ["👥","▶️","🏙️","🏢"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij beginnen vandaag met iets leuks.", en: "Today we start with something fun.", tags: ["iets"], visuals: ["👥","▶️","🎉"] },
            { nl: "Krish en Strea beginnen zonder hem.", en: "Krish and Strea start without him.", tags: ["hem"], visuals: ["👦","👧","▶️"] }
          ],
          natural: [
            { nl: "Zij beginnen de les met een liedje, want dat is leuker dan rekenen.", en: "They start the lesson with a song, because that is more fun than maths.", tags: ["want","comparative"], visuals: ["👥","🎵","🔢"] },
            { nl: "Wij beginnen vroeger aan het huiswerk, omdat we straks gaan zwemmen.", en: "We start our homework earlier, because we are going swimming later.", tags: ["omdat","comparative"], visuals: ["👥","📝","🏊"] }
          ]
        }
      },
      ik_pres: {
        office: {
          simple: [
            { nl: "Ik begin straks aan iets nieuws.", en: "I'm starting on something new in a moment.", tags: ["iets"], visuals: ["🧑","▶️","🆕"] },
            { nl: "Ik begin zonder hem aan de vergadering.", en: "I start the meeting without him.", tags: ["hem"], visuals: ["🧑","📊"] }
          ],
          natural: [
            { nl: "Ik begin vandaag vroeger, want ik wil om vier uur in Brussel zijn.", en: "I'm starting earlier today, because I want to be in Brussels at four.", tags: ["want","comparative"], visuals: ["🧑","⏰","🏙️"] },
            { nl: "Ik begin met de moeilijkste taak, terwijl ik nog fris ben.", en: "I start with the hardest task, while I'm still fresh.", tags: ["terwijl","comparative"], visuals: ["🧑","📋","☀️"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik begin vandaag met iets makkelijks.", en: "Today I start with something easy.", tags: ["iets"], visuals: ["👦","📅","👍"] },
            { nl: "Ik begin het spel zonder haar.", en: "I start the game without her.", tags: ["haar"], visuals: ["👦","🎲","👧"] }
          ],
          natural: [
            { nl: "Ik begin met de grootste puzzel, maar Hanu helpt me met de randen.", en: "I start with the biggest puzzle, but Hanu helps me with the edges.", tags: ["maar","comparative"], visuals: ["👦","🧩","👦"] },
            { nl: "Ik begin vroeger aan mijn tekening, omdat ik de mooiste wil maken.", en: "I start my drawing earlier, because I want to make the nicest one.", tags: ["omdat","comparative"], visuals: ["👦","⏰","🎨"] }
          ]
        }
      },
      jij_pres: {
        office: {
          simple: [
            { nl: "Begin jij vandaag met iets anders?", en: "Are you starting with something else today?", tags: ["iets"], visuals: ["👤","▶️","🔄","❓"] },
            { nl: "Jij begint toch niet zonder hem?", en: "You're not starting without him, are you?", tags: ["hem","toch"], visuals: ["👤","👨","❓"] }
          ],
          natural: [
            { nl: "Begin jij later, omdat de trein uit Gent weer vertraging heeft?", en: "Are you starting later, because the train from Ghent is delayed again?", tags: ["omdat","comparative"], visuals: ["👤","⏰","🚆","🏙️","❓"] },
            { nl: "Jij begint altijd met de makkelijkste taken, maar Lotte doet het andersom.", en: "You always start with the easiest tasks, but Lotte does it the other way round.", tags: ["maar","comparative"], visuals: ["👤","📋","👩","🔄"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Begin jij met iets te tekenen?", en: "Are you starting to draw something?", tags: ["iets"], visuals: ["👤","✏️","❓"] },
            { nl: "Jij begint het verhaal zonder haar.", en: "You start the story without her.", tags: ["haar"], visuals: ["👤","📖","👧"] }
          ],
          natural: [
            { nl: "Begin jij de wedstrijd, want jij bent de snelste van de klas?", en: "Will you start the race, since you are the fastest in the class?", tags: ["want","comparative"], visuals: ["👤","🏁","⚡","❓"] },
            { nl: "Jij begint te zingen, terwijl Hanu het hardst op de trommel slaat.", en: "You start singing, while Hanu bangs the drum the hardest.", tags: ["terwijl","comparative"], visuals: ["👤","🎤","👦","🥁"] }
          ]
        }
      },
      hij_pres: {
        office: {
          simple: [
            { nl: "Lotte begint de vergadering zonder hem.", en: "Lotte starts the meeting without him.", tags: ["hem"], visuals: ["👩","📊"] },
            { nl: "Thomas begint morgen aan iets groots.", en: "Tomorrow Thomas starts on something big.", tags: ["iets"], visuals: ["👨","📅","🚀"] }
          ],
          natural: [
            { nl: "Lars begint om zeven uur, want dan is het kantoor rustiger dan om negen.", en: "Lars starts at seven, because then the office is quieter than at nine.", tags: ["want","comparative"], visuals: ["👨","⏰","🏢","🤫"] },
            { nl: "Het project begint later, omdat de klant het contract nog niet tekende.", en: "The project starts later, because the client hasn't signed the contract yet.", tags: ["omdat","comparative"], visuals: ["📚","⏰","👤","📄"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Strea begint iets moois te knutselen.", en: "Strea starts making something pretty.", tags: ["iets"], visuals: ["👧","✂️","🎨"] },
            { nl: "Hanu begint het spel zonder hem.", en: "Hanu starts the game without him.", tags: ["hem"], visuals: ["👦","🎲"] }
          ],
          natural: [
            { nl: "De les begint vroeger, want de juf wil met de klas naar het bos.", en: "The lesson starts earlier, because the teacher wants to go to the forest with the class.", tags: ["want","comparative"], visuals: ["🏫","⏰","👩‍🏫","🌲"] },
            { nl: "Krish begint te lachen, omdat Hanu de grappigste bekken trekt.", en: "Krish starts laughing, because Hanu pulls the funniest faces.", tags: ["omdat","comparative"], visuals: ["👦","😂","👦","🤪"] }
          ]
        }
      },
      ik_past: {
        office: {
          simple: [
            { nl: "Ik begon gisteren aan iets nieuws.", en: "Yesterday I started on something new.", tags: ["iets"], visuals: ["🧑","📅","🆕"] },
            { nl: "Ik begon zonder hem aan de demo.", en: "I started the demo without him.", tags: ["hem"], visuals: ["🧑","💻"] }
          ],
          natural: [
            { nl: "Ik begon vroeger dan Lars, maar hij was toch eerst klaar.", en: "I started earlier than Lars, but he was still done first.", tags: ["maar","toch","comparative"], visuals: ["🧑","⏰","👨","🏁"] },
            { nl: "Ik begon bij een groter bedrijf in Antwerpen, want ik wilde meer leren.", en: "I started at a bigger company in Antwerp, because I wanted to learn more.", tags: ["want","comparative"], visuals: ["🧑","🏢","🏙️","💡"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik begon iets te bouwen met zand.", en: "I started building something with sand.", tags: ["iets"], visuals: ["👦","🏖️"] },
            { nl: "Ik begon het spel zonder haar.", en: "I started the game without her.", tags: ["haar"], visuals: ["👦","🎲","👧"] }
          ],
          natural: [
            { nl: "Ik begon aan de grootste puzzel, maar ik vond het laatste stukje niet.", en: "I started the biggest puzzle, but I couldn't find the last piece.", tags: ["maar","comparative"], visuals: ["👦","🧩","🔍"] },
            { nl: "Ik begon te huilen, omdat mijn ijsje sneller smolt dan ik kon eten.", en: "I started crying, because my ice cream melted faster than I could eat it.", tags: ["omdat","comparative"], visuals: ["👦","😢","🍦","☀️"] }
          ]
        }
      },
      rest_past: {
        office: {
          simple: [
            { nl: "Wij begonnen zonder haar aan de vergadering.", en: "We started the meeting without her.", tags: ["haar"], visuals: ["👥","📊"] },
            { nl: "Zij begonnen niets zonder het akkoord.", en: "They started nothing without the approval.", tags: ["niets"], visuals: ["👥","✅"] }
          ],
          natural: [
            { nl: "Wij begonnen het project later, maar we waren sneller klaar dan gepland.", en: "We started the project later, but we finished faster than planned.", tags: ["maar","comparative"], visuals: ["👥","📚","⏰","🏁"] },
            { nl: "Lars en Thomas begonnen vroeger, omdat de server in Brussel uitviel.", en: "Lars and Thomas started earlier, because the server in Brussels went down.", tags: ["omdat","comparative"], visuals: ["👨","👨","⏰","🖥️","🏙️"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij begonnen iets te zingen voor oma.", en: "We started singing something for grandma.", tags: ["iets"], visuals: ["👥","🎵","👵"] },
            { nl: "Krish en Hanu begonnen het spel zonder haar.", en: "Krish and Hanu started the game without her.", tags: ["haar"], visuals: ["👦","👦","🎲"] }
          ],
          natural: [
            { nl: "Zij begonnen te rennen, want de regen viel harder dan verwacht.", en: "They started running, because the rain fell harder than expected.", tags: ["want","comparative"], visuals: ["👥","🏃","🌧️"] },
            { nl: "Jullie begonnen met de kleinste kinderen, dus de oudsten moesten even wachten.", en: "You all started with the youngest children, so the oldest had to wait a bit.", tags: ["dus","comparative"], visuals: ["👥","👶","⏳"] }
          ]
        }
      },
      participle: {
        office: {
          simple: [
            { nl: "Wij zijn aan iets nieuws begonnen.", en: "We have started on something new.", tags: ["iets"], visuals: ["👥","▶️","🆕"] },
            { nl: "Zij zijn gisteren zonder hem begonnen.", en: "They started without him yesterday.", tags: ["hem"], visuals: ["👥","📅","▶️"] }
          ],
          natural: [
            { nl: "Het begonnen project is groter dan verwacht, dus Lotte zoekt extra hulp.", en: "The project that was started is bigger than expected, so Lotte is looking for extra help.", tags: ["dus","comparative"], visuals: ["📚","📏","👩","🔍"] },
            { nl: "Lars en Lotte zijn eerder begonnen, want de klant wilde de demo sneller zien.", en: "Lars and Lotte started earlier, because the client wanted to see the demo sooner.", tags: ["want","comparative"], visuals: ["👨","👩","⏰","👤","💻"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Jullie zijn met iets moois begonnen.", en: "You all have started something pretty.", tags: ["iets"], visuals: ["👥","▶️","🎨"] },
            { nl: "Wij zijn vandaag zonder haar begonnen.", en: "We started without her today.", tags: ["haar"], visuals: ["👥","📅","▶️"] }
          ],
          natural: [
            { nl: "De begonnen tekening is mooier dan de vorige, maar ze is nog niet af.", en: "The drawing that was started is nicer than the previous one, but it isn't finished yet.", tags: ["maar","comparative"], visuals: ["🎨","😍"] },
            { nl: "Krish en Strea zijn vroeger begonnen, omdat ze de mooiste hut willen bouwen.", en: "Krish and Strea started earlier, because they want to build the nicest hut.", tags: ["omdat","comparative"], visuals: ["👦","👧","⏰","🛖"] }
          ]
        }
      },
      perfect: {
        office: {
          simple: [
            { nl: "Ik ben aan iets groots begonnen.", en: "I have started on something big.", tags: ["iets"], visuals: ["🧑","▶️","🚀"] },
            { nl: "Is Lotte al zonder hem begonnen?", en: "Has Lotte already started without him?", tags: ["hem"], visuals: ["👩","▶️","❓"] }
          ],
          natural: [
            { nl: "Thomas is vroeger begonnen, omdat hij om drie uur naar de tandarts moet.", en: "Thomas started earlier, because he has to go to the dentist at three.", tags: ["omdat","comparative"], visuals: ["👨","⏰","🦷"] },
            { nl: "Ben jij al aan het rapport begonnen, want de deadline komt dichterbij?", en: "Have you started the report yet, because the deadline is getting closer?", tags: ["want","comparative"], visuals: ["👤","📄","📅","❓"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik ben met iets nieuws begonnen.", en: "I have started something new.", tags: ["iets"], visuals: ["👦","▶️","🆕"] },
            { nl: "Strea is al zonder hem begonnen.", en: "Strea has already started without him.", tags: ["hem"], visuals: ["👧","▶️"] }
          ],
          natural: [
            { nl: "Hanu is met de zwaarste oefening begonnen, want hij wil sterker worden.", en: "Hanu has started with the hardest exercise, because he wants to get stronger.", tags: ["want","comparative"], visuals: ["👦","🏋️","💪"] },
            { nl: "Ben jij al begonnen, omdat je de snelste wilt zijn?", en: "Have you already started, because you want to be the fastest?", tags: ["omdat","comparative"], visuals: ["👤","▶️","⚡","❓"] }
          ]
        }
      },
      pluperfect: {
        office: {
          simple: [
            { nl: "Ik was al aan iets anders begonnen.", en: "I had already started on something else.", tags: ["iets"], visuals: ["🧑","▶️","🔄"] },
            { nl: "Lotte was al zonder hem begonnen.", en: "Lotte had already started without him.", tags: ["hem"], visuals: ["👩","▶️"] }
          ],
          natural: [
            { nl: "Wij waren vroeger begonnen, maar de vergadering duurde toch langer dan gepland.", en: "We had started earlier, but the meeting still lasted longer than planned.", tags: ["maar","toch","comparative"], visuals: ["👥","⏰","📊"] },
            { nl: "Lars was in een kleiner team begonnen, dus hij kende iedereen goed.", en: "Lars had started in a smaller team, so he knew everyone well.", tags: ["dus","comparative"], visuals: ["👨","👥","🤝"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik was al met iets begonnen.", en: "I had already started something.", tags: ["iets"], visuals: ["👦","▶️"] },
            { nl: "Krish was al zonder haar begonnen.", en: "Krish had already started without her.", tags: ["haar"], visuals: ["👦","▶️"] }
          ],
          natural: [
            { nl: "Strea was eerder begonnen, dus ze was sneller klaar dan wij.", en: "Strea had started earlier, so she was done faster than us.", tags: ["dus","comparative"], visuals: ["👧","⏰","🏁"] },
            { nl: "Wij waren aan de grootste puzzel begonnen, maar er ontbrak een stukje.", en: "We had started the biggest puzzle, but one piece was missing.", tags: ["maar","comparative"], visuals: ["👥","🧩","❓"] }
          ]
        }
      },
      future: {
        office: {
          simple: [
            { nl: "Ik zal morgen aan iets nieuws beginnen.", en: "I will start on something new tomorrow.", tags: ["iets"], visuals: ["🧑","📅","🆕"] },
            { nl: "Lotte zal om negen uur zonder hem beginnen.", en: "Lotte will start without him at nine.", tags: ["hem"], visuals: ["👩","⏰"] }
          ],
          natural: [
            { nl: "Wij zullen vroeger beginnen, want de klant in Brussel wil de demo om negen.", en: "We will start earlier, because the client in Brussels wants the demo at nine.", tags: ["want","comparative"], visuals: ["👥","⏰","👤","🏙️"] },
            { nl: "Thomas zal met de makkelijkste taak beginnen, omdat hij nog nieuw is.", en: "Thomas will start with the easiest task, because he is still new.", tags: ["omdat","comparative"], visuals: ["👨","📋","🆕"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zal met iets leuks beginnen.", en: "I will start with something fun.", tags: ["iets"], visuals: ["👦","🎉"] },
            { nl: "Strea zal het spel zonder hem beginnen.", en: "Strea will start the game without him.", tags: ["hem"], visuals: ["👧","🎲"] }
          ],
          natural: [
            { nl: "De zomervakantie zal vroeger beginnen, want de school moet verbouwd worden.", en: "The summer holiday will start earlier, because the school has to be renovated.", tags: ["want","comparative"], visuals: ["☀️","⏰","🏫","🔨"] },
            { nl: "Wij zullen met het kleinste dier beginnen, omdat de kuikentjes het eerst eten.", en: "We will start with the smallest animal, because the chicks eat first.", tags: ["omdat","comparative"], visuals: ["👥","🐥","🍽️"] }
          ]
        }
      },
      conditional: {
        office: {
          simple: [
            { nl: "Ik zou met iets makkelijkers beginnen.", en: "I would start with something easier.", tags: ["iets","comparative"], visuals: ["🧑","▶️","👍"] },
            { nl: "Lars zou nooit zonder haar beginnen.", en: "Lars would never start without her.", tags: ["haar"], visuals: ["👨","👩"] }
          ],
          natural: [
            { nl: "Ik zou vroeger beginnen, maar de trein uit Gent rijdt pas om acht.", en: "I would start earlier, but the train from Ghent only runs at eight.", tags: ["maar","comparative"], visuals: ["🧑","⏰","🚆","🏙️"] },
            { nl: "Lotte zou met het grootste project beginnen, want dat brengt het meeste op.", en: "Lotte would start with the biggest project, because it brings in the most.", tags: ["want","comparative"], visuals: ["👩","📚","💶"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zou met iets anders beginnen.", en: "I would start with something else.", tags: ["iets"], visuals: ["👦","🔄"] },
            { nl: "Hanu zou nooit zonder hem beginnen.", en: "Hanu would never start without him.", tags: ["hem"], visuals: ["👦","👦"] }
          ],
          natural: [
            { nl: "Krish zou met de moeilijkste som beginnen, omdat hij graag puzzelt.", en: "Krish would start with the hardest sum, because he likes puzzling.", tags: ["omdat","comparative"], visuals: ["👦","🔢","🧩"] },
            { nl: "Wij zouden later beginnen, maar de juf wil om acht uur starten.", en: "We would start later, but the teacher wants to begin at eight.", tags: ["maar","comparative"], visuals: ["👥","⏰","👩‍🏫"] }
          ]
        }
      },
      imperative: {
        office: {
          simple: [
            { nl: "Begin vandaag maar met iets kleins.", en: "Just start with something small today.", tags: ["iets"], visuals: ["▶️","📅","🔹"] },
            { nl: "Begin de vergadering niet zonder hem, Thomas!", en: "Don't start the meeting without him, Thomas!", tags: ["hem"], visuals: ["▶️","📊","👨"] }
          ],
          natural: [
            { nl: "Begin met de belangrijkste mail, want de klant wacht al langer dan een dag.", en: "Start with the most important email, because the client has been waiting for more than a day.", tags: ["want","comparative"], visuals: ["▶️","📧","👤","⏰"] },
            { nl: "Begin vroeger aan je presentatie, omdat de vergadering in Antwerpen morgen is.", en: "Start your presentation earlier, because the meeting in Antwerp is tomorrow.", tags: ["omdat","comparative"], visuals: ["▶️","📊","🏙️","📅"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Begin eerst met iets makkelijks, Krish!", en: "Start with something easy first, Krish!", tags: ["iets"], visuals: ["▶️","👍","👦"] },
            { nl: "Begin het spel niet zonder haar!", en: "Don't start the game without her!", tags: ["haar"], visuals: ["▶️","🎲","👧"] }
          ],
          natural: [
            { nl: "Begin met de kleinste stukjes, want die zijn het moeilijkst te vinden.", en: "Start with the smallest pieces, because they are the hardest to find.", tags: ["want","comparative"], visuals: ["▶️","🧩","🔍"] },
            { nl: "Begin nu aan je huiswerk, omdat je straks minder tijd hebt.", en: "Start your homework now, because you'll have less time later.", tags: ["omdat","comparative"], visuals: ["▶️","📝","⏰"] }
          ]
        }
      },
      passive_pres: {
        office: {
          simple: [
            { nl: "Er wordt met iets nieuws begonnen.", en: "Something new is being started.", tags: ["iets"], visuals: ["▶️","🆕"] },
            { nl: "Er wordt niet zonder hem begonnen.", en: "Nobody starts without him.", tags: ["hem"], visuals: ["▶️","👨"] }
          ],
          natural: [
            { nl: "Er wordt vroeger begonnen, omdat de klant uit Brussel om negen uur komt.", en: "Things start earlier, because the client from Brussels is coming at nine.", tags: ["omdat","comparative"], visuals: ["▶️","⏰","👤","🏙️"] },
            { nl: "Met het grootste project wordt eerst begonnen, want dat brengt het meeste op.", en: "The biggest project is started first, because it brings in the most.", tags: ["want","comparative"], visuals: ["📚","▶️","💶"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Er wordt met iets leuks begonnen.", en: "We start with something fun.", tags: ["iets"], visuals: ["▶️","🎉"] },
            { nl: "Er wordt niet zonder haar begonnen.", en: "Nobody starts without her.", tags: ["haar"], visuals: ["▶️","👧"] }
          ],
          natural: [
            { nl: "Er wordt vroeger begonnen, want de schoolreis naar zee duurt langer.", en: "Things start earlier, because the school trip to the seaside takes longer.", tags: ["want","comparative"], visuals: ["▶️","⏰","🚌","🏖️"] },
            { nl: "Met de kleinste kinderen wordt begonnen, terwijl de groteren buiten spelen.", en: "They start with the youngest children, while the older ones play outside.", tags: ["terwijl","comparative"], visuals: ["👶","▶️","👥","🌳"] }
          ]
        }
      },
      passive_past: {
        office: {
          simple: [
            { nl: "Er werd met iets anders begonnen.", en: "Something else was started.", tags: ["iets"], visuals: ["▶️","🔄"] },
            { nl: "Er werd niet zonder hem begonnen.", en: "Nobody started without him.", tags: ["hem"], visuals: ["▶️","👨"] }
          ],
          natural: [
            { nl: "Er werd later begonnen, omdat de projector in de grote zaal niet werkte.", en: "Things started later, because the projector in the big room didn't work.", tags: ["omdat","comparative"], visuals: ["▶️","⏰","📽️"] },
            { nl: "Met de bouw werd vroeger begonnen, maar het kantoor was toch niet op tijd klaar.", en: "Construction was started earlier, but the office still wasn't ready on time.", tags: ["maar","toch","comparative"], visuals: ["🏗️","▶️","🏢","⏰"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Er werd met iets moois begonnen.", en: "Something pretty was started.", tags: ["iets"], visuals: ["▶️","🎨"] },
            { nl: "Er werd niet zonder haar begonnen.", en: "Nobody started without her.", tags: ["haar"], visuals: ["▶️","👧"] }
          ],
          natural: [
            { nl: "Er werd vroeger begonnen, want de juf wilde het langste verhaal voorlezen.", en: "Things started earlier, because the teacher wanted to read the longest story aloud.", tags: ["want","comparative"], visuals: ["▶️","⏰","👩‍🏫","📖"] },
            { nl: "Met de grootste zandburcht werd begonnen, dus iedereen moest meehelpen.", en: "The biggest sandcastle was started, so everyone had to help.", tags: ["dus","comparative"], visuals: ["🏰","▶️","👥"] }
          ]
        }
      }
    }
  },
  // ============================== STOPPEN ==============================
  // aux "zijn" for intransitive "stoppen (met)" (ik ben gestopt); transitive "iemand stoppen" uses hebben (shown in some sentences).
  {
    cat: "Learning & Doing", en: "to stop", nl: "stoppen", emoji: "🛑",
    ik: "stop", jij: "stopt", hij: "stopt", pastIk: "stopte", pastRest: "stopten",
    participle: "gestopt", aux: "zijn", pp: "wordt gestopt", pp2: "werd gestopt",
    sentences: {
      infinitive: {
        office: {
          simple: [
            { nl: "Wij stoppen nu, want niemand heeft nog energie.", en: "We are stopping now, because nobody has any energy left.", tags: ["want","niemand"], visuals: ["👥","🛑","😴"] },
            { nl: "Zij stoppen de vergadering zonder hem.", en: "They stop the meeting without him.", tags: ["hem"], visuals: ["👥","🛑","📊"] }
          ],
          natural: [
            { nl: "Wij stoppen vroeger vandaag, want morgen begint de vergadering in Antwerpen om acht.", en: "We are stopping earlier today, because tomorrow the meeting in Antwerp starts at eight.", tags: ["want","comparative"], visuals: ["👥","🛑","⏰","🏙️"] },
            { nl: "Zij stoppen met het oude project, omdat het nieuwe veel meer oplevert.", en: "They are stopping the old project, because the new one brings in much more.", tags: ["omdat","comparative"], visuals: ["👥","🛑","📚","💶"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij stoppen even, want iemand roept ons.", en: "We stop for a moment, because someone is calling us.", tags: ["want","iemand","ons"], visuals: ["👥","🛑","📣"] },
            { nl: "Krish en Strea stoppen hem bij de deur.", en: "Krish and Strea stop him at the door.", tags: ["hem"], visuals: ["👦","👧","🛑","🚪"] }
          ],
          natural: [
            { nl: "Zij stoppen met voetballen, want het regent harder dan daarnet.", en: "They stop playing football, because it is raining harder than just now.", tags: ["want","comparative"], visuals: ["👥","🛑","⚽","🌧️"] },
            { nl: "Wij stoppen bij de grootste speeltuin, omdat Hanu nog wil klimmen.", en: "We stop at the biggest playground, because Hanu still wants to climb.", tags: ["omdat","comparative"], visuals: ["👥","🛑","🛝","👦"] }
          ]
        }
      },
      ik_pres: {
        office: {
          simple: [
            { nl: "Ik stop even, want iemand belt mij.", en: "I'm stopping for a moment, because someone is calling me.", tags: ["want","iemand","mij"], visuals: ["🧑","🛑","📞"] },
            { nl: "Ik stop hem voordat hij te veel zegt.", en: "I stop him before he says too much.", tags: ["hem","voordat"], visuals: ["🧑","🛑","👨","💬"] }
          ],
          natural: [
            { nl: "Ik stop vroeger met werken, want mijn trein naar Gent vertrekt om vijf uur.", en: "I stop working earlier, because my train to Ghent leaves at five.", tags: ["want","comparative"], visuals: ["🧑","🛑","🚆","🏙️"] },
            { nl: "Ik stop met koffie, omdat ik dan beter slaap dan vroeger.", en: "I'm giving up coffee, because then I sleep better than before.", tags: ["omdat","comparative"], visuals: ["🧑","🛑","☕","😴"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik stop hem bij het zebrapad.", en: "I stop him at the zebra crossing.", tags: ["hem"], visuals: ["👦","🛑","👦","🦓"] },
            { nl: "Ik stop als iemand pijn heeft.", en: "I stop when someone is hurt.", tags: ["als","iemand"], visuals: ["👦","🛑","🤕"] }
          ],
          natural: [
            { nl: "Ik stop met fietsen, want de heuvel is steiler dan ik dacht.", en: "I stop cycling, because the hill is steeper than I thought.", tags: ["want","comparative"], visuals: ["👦","🛑","🚲","⛰️"] },
            { nl: "Ik stop met snoepen, omdat fruit gezonder is voor mijn tanden.", en: "I stop eating sweets, because fruit is healthier for my teeth.", tags: ["omdat","comparative"], visuals: ["👦","🛑","🍬","🍎","🦷"] }
          ]
        }
      },
      jij_pres: {
        office: {
          simple: [
            { nl: "Stop jij hem als hij te lang praat?", en: "Will you stop him if he talks too long?", tags: ["hem","als"], visuals: ["👤","🛑","👨","💬","❓"] },
            { nl: "Jij stopt toch niet zonder iets te zeggen?", en: "You're not stopping without saying something, are you?", tags: ["toch","iets"], visuals: ["👤","🛑","💬","❓"] }
          ],
          natural: [
            { nl: "Stop jij vroeger vandaag, omdat je morgen naar Brussel moet?", en: "Are you stopping earlier today, because you have to go to Brussels tomorrow?", tags: ["omdat","comparative"], visuals: ["👤","🛑","⏰","🏙️","❓"] },
            { nl: "Jij stopt altijd later dan Lotte, maar je begint ook later.", en: "You always stop later than Lotte, but you also start later.", tags: ["maar","comparative"], visuals: ["👤","🛑","⏰","👩"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Stop jij hem als hij te snel rent?", en: "Will you stop him if he runs too fast?", tags: ["hem","als"], visuals: ["👤","🛑","👦","🏃","❓"] },
            { nl: "Jij stopt zonder iets te zeggen.", en: "You stop without saying anything.", tags: ["iets"], visuals: ["👤","🛑","🤐"] }
          ],
          natural: [
            { nl: "Stop jij met zwemmen, want het water is kouder dan gisteren?", en: "Are you stopping swimming, because the water is colder than yesterday?", tags: ["want","comparative"], visuals: ["👤","🛑","🏊","🥶","❓"] },
            { nl: "Jij stopt met tekenen, terwijl Strea haar mooiste tekening afmaakt.", en: "You stop drawing, while Strea finishes her nicest drawing.", tags: ["terwijl","comparative"], visuals: ["👤","🛑","✏️","👧","🎨"] }
          ]
        }
      },
      hij_pres: {
        office: {
          simple: [
            { nl: "Lotte stopt hem midden in zijn presentatie.", en: "Lotte stops him in the middle of his presentation.", tags: ["hem"], visuals: ["👩","🛑","👨","📊"] },
            { nl: "Thomas stopt pas als niemand meer vragen heeft.", en: "Thomas only stops when nobody has any more questions.", tags: ["als","niemand"], visuals: ["👨","🛑","❓"] }
          ],
          natural: [
            { nl: "Lars stopt vroeger op vrijdag, want hij rijdt dan naar zijn ouders in Antwerpen.", en: "Lars stops earlier on Fridays, because then he drives to his parents in Antwerp.", tags: ["want","comparative"], visuals: ["👨","🛑","🚗","🏙️"] },
            { nl: "De bus stopt niet meer in onze straat, dus Thomas loopt nu langer.", en: "The bus no longer stops in our street, so Thomas walks further now.", tags: ["dus","comparative"], visuals: ["🚌","🛑","👨","🚶"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Hanu stopt hem met zijn sterke armen.", en: "Hanu stops him with his strong arms.", tags: ["hem"], visuals: ["👦","🛑","💪"] },
            { nl: "Strea stopt meteen als iemand valt.", en: "Strea stops right away when someone falls.", tags: ["als","iemand"], visuals: ["👧","🛑","🤕"] }
          ],
          natural: [
            { nl: "Krish stopt met rennen, want Hanu is veel sneller dan hij.", en: "Krish stops running, because Hanu is much faster than him.", tags: ["want","comparative"], visuals: ["👦","🛑","🏃","👦","⚡"] },
            { nl: "De muziek stopt, dus iedereen zoekt snel de dichtstbijzijnde stoel.", en: "The music stops, so everyone quickly looks for the nearest chair.", tags: ["dus","comparative"], visuals: ["🎵","🛑","👥","🪑"] }
          ]
        }
      },
      ik_past: {
        office: {
          simple: [
            { nl: "Ik stopte hem net op tijd.", en: "I stopped him just in time.", tags: ["hem"], visuals: ["🧑","🛑","👨","⏰"] },
            { nl: "Ik stopte omdat iemand mij nodig had.", en: "I stopped because someone needed me.", tags: ["omdat","iemand","mij"], visuals: ["🧑","🛑","🙋"] }
          ],
          natural: [
            { nl: "Ik stopte vroeger met werken, want de vergadering in Brussel begon om zes uur.", en: "I stopped working earlier, because the meeting in Brussels started at six.", tags: ["want","comparative"], visuals: ["🧑","🛑","📊","🏙️"] },
            { nl: "Ik stopte met roken, omdat ik me gezonder wilde voelen.", en: "I stopped smoking, because I wanted to feel healthier.", tags: ["omdat","comparative"], visuals: ["🧑","🛑","🚭","💪"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik stopte haar voor het rode licht.", en: "I stopped her at the red light.", tags: ["haar"], visuals: ["👦","🛑","👧","🚦"] },
            { nl: "Ik stopte omdat iemand mij riep.", en: "I stopped because someone called me.", tags: ["omdat","iemand","mij"], visuals: ["👦","🛑","📣"] }
          ],
          natural: [
            { nl: "Ik stopte met lezen, want het boek was saaier dan ik dacht.", en: "I stopped reading, because the book was more boring than I thought.", tags: ["want","comparative"], visuals: ["👦","🛑","📖","😴"] },
            { nl: "Ik stopte bij de grootste plas, omdat ik erin wilde springen.", en: "I stopped at the biggest puddle, because I wanted to jump in it.", tags: ["omdat","comparative"], visuals: ["👦","🛑","💦"] }
          ]
        }
      },
      rest_past: {
        office: {
          simple: [
            { nl: "Wij stopten hem voor de klantenvergadering.", en: "We stopped him before the client meeting.", tags: ["hem"], visuals: ["👥","🛑","👨","📊"] },
            { nl: "Zij stopten gisteren met iets belangrijks.", en: "Yesterday they stopped something important.", tags: ["iets"], visuals: ["👥","🛑","❗"] }
          ],
          natural: [
            { nl: "Wij stopten het project, omdat de kosten hoger waren dan het budget.", en: "We stopped the project, because the costs were higher than the budget.", tags: ["omdat","comparative"], visuals: ["👥","🛑","📚","💶"] },
            { nl: "Lars en Thomas stopten later, maar ze hadden ook het meeste werk.", en: "Lars and Thomas stopped later, but they also had the most work.", tags: ["maar","comparative"], visuals: ["👨","👨","🛑","⏰"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij stopten haar voor de drukke straat.", en: "We stopped her before the busy street.", tags: ["haar"], visuals: ["👥","🛑","👧","🚗"] },
            { nl: "Zij stopten met spelen omdat iemand huilde.", en: "They stopped playing because someone was crying.", tags: ["omdat","iemand"], visuals: ["👥","🛑","😢"] }
          ],
          natural: [
            { nl: "Zij stopten met zingen, want Hanu zong veel luider dan de rest.", en: "They stopped singing, because Hanu sang much louder than the rest.", tags: ["want","comparative"], visuals: ["👥","🛑","🎤","👦","🔊"] },
            { nl: "Jullie stopten bij de ijskar, dus de wandeling duurde langer dan gepland.", en: "You all stopped at the ice cream cart, so the walk took longer than planned.", tags: ["dus","comparative"], visuals: ["👥","🛑","🍦","🚶"] }
          ]
        }
      },
      participle: {
        office: {
          simple: [
            { nl: "Wij zijn met iets anders gestopt.", en: "We have stopped doing something else.", tags: ["iets"], visuals: ["👥","🛑","🔄"] },
            { nl: "Zij hebben hem op tijd gestopt.", en: "They stopped him in time.", tags: ["hem"], visuals: ["👥","🛑","👨","⏰"] }
          ],
          natural: [
            { nl: "Het gestopte project was duurder dan gepland, dus Lotte zoekt een nieuw idee.", en: "The stopped project was more expensive than planned, so Lotte is looking for a new idea.", tags: ["dus","comparative"], visuals: ["📚","🛑","💶","👩","💡"] },
            { nl: "Lars en Lotte zijn vroeger gestopt, want ze hadden een etentje in Gent.", en: "Lars and Lotte stopped earlier, because they had a dinner in Ghent.", tags: ["want","comparative"], visuals: ["👨","👩","🛑","🍽️","🏙️"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Jullie hebben hem net op tijd gestopt.", en: "You all stopped him just in time.", tags: ["hem"], visuals: ["👥","🛑","👦","⏰"] },
            { nl: "Wij zijn gestopt omdat iemand riep.", en: "We stopped because someone called.", tags: ["omdat","iemand"], visuals: ["👥","🛑","📣"] }
          ],
          natural: [
            { nl: "De gestopte trein stond langer stil dan verwacht, maar Krish vond het spannend.", en: "The stopped train stood still longer than expected, but Krish found it exciting.", tags: ["maar","comparative"], visuals: ["🚆","🛑","⏰","👦","😮"] },
            { nl: "Krish en Strea zijn gestopt met ruziemaken, omdat samen spelen veel leuker is.", en: "Krish and Strea have stopped arguing, because playing together is much more fun.", tags: ["omdat","comparative"], visuals: ["👦","👧","🛑","🤝"] }
          ]
        }
      },
      perfect: {
        office: {
          simple: [
            { nl: "Ik ben gestopt met iets dat niet werkte.", en: "I have stopped doing something that didn't work.", tags: ["iets"], visuals: ["🧑","🛑","👎"] },
            { nl: "Lotte heeft hem halverwege de presentatie gestopt.", en: "Lotte stopped him halfway through the presentation.", tags: ["hem"], visuals: ["👩","🛑","👨","📊"] }
          ],
          natural: [
            { nl: "Thomas is vroeger gestopt, omdat hij zich niet goed voelde.", en: "Thomas stopped earlier, because he didn't feel well.", tags: ["omdat","comparative"], visuals: ["👨","🛑","🤒"] },
            { nl: "Ben jij gestopt met koffie, want je ziet er rustiger uit?", en: "Have you given up coffee, because you look calmer?", tags: ["want","comparative"], visuals: ["👤","🛑","☕","😌","❓"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik ben gestopt omdat iemand viel.", en: "I stopped because someone fell.", tags: ["omdat","iemand"], visuals: ["👦","🛑","🤕"] },
            { nl: "Strea heeft hem gestopt bij de stoep.", en: "Strea stopped him at the kerb.", tags: ["hem"], visuals: ["👧","🛑","👦"] }
          ],
          natural: [
            { nl: "Hanu is gestopt met klimmen, want de boom was hoger dan hij dacht.", en: "Hanu stopped climbing, because the tree was higher than he thought.", tags: ["want","comparative"], visuals: ["👦","🛑","🌳","⬆️"] },
            { nl: "Ben jij gestopt met duimzuigen, omdat je nu groter bent?", en: "Have you stopped sucking your thumb, because you are bigger now?", tags: ["omdat","comparative"], visuals: ["👤","🛑","👍","📏","❓"] }
          ]
        }
      },
      pluperfect: {
        office: {
          simple: [
            { nl: "Ik was gestopt omdat niemand nog luisterde.", en: "I had stopped because nobody was listening anymore.", tags: ["omdat","niemand"], visuals: ["🧑","🛑","👂"] },
            { nl: "Lotte had hem al eerder gestopt.", en: "Lotte had already stopped him earlier.", tags: ["hem","comparative"], visuals: ["👩","🛑","👨"] }
          ],
          natural: [
            { nl: "Wij waren vroeger gestopt, maar de server draaide toch de hele nacht door.", en: "We had stopped earlier, but the server still kept running all night.", tags: ["maar","toch","comparative"], visuals: ["👥","🛑","🖥️","🌙"] },
            { nl: "Lars was met het oude project gestopt, omdat het nieuwe interessanter leek.", en: "Lars had stopped the old project, because the new one seemed more interesting.", tags: ["omdat","comparative"], visuals: ["👨","🛑","📚","🆕"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik was gestopt omdat iemand riep.", en: "I had stopped because someone called.", tags: ["omdat","iemand"], visuals: ["👦","🛑","📣"] },
            { nl: "Krish had haar gestopt voor de plas.", en: "Krish had stopped her before the puddle.", tags: ["haar"], visuals: ["👦","🛑","👧","💦"] }
          ],
          natural: [
            { nl: "Strea was gestopt met rennen, dus Hanu won de langste race.", en: "Strea had stopped running, so Hanu won the longest race.", tags: ["dus","comparative"], visuals: ["👧","🛑","👦","🏆"] },
            { nl: "Wij waren gestopt met spelen, want het werd donkerder buiten.", en: "We had stopped playing, because it was getting darker outside.", tags: ["want","comparative"], visuals: ["👥","🛑","🌙"] }
          ]
        }
      },
      future: {
        office: {
          simple: [
            { nl: "Ik zal stoppen als iemand klaagt.", en: "I will stop if someone complains.", tags: ["als","iemand"], visuals: ["🧑","🛑","😠"] },
            { nl: "Lotte zal hem op tijd stoppen.", en: "Lotte will stop him in time.", tags: ["hem"], visuals: ["👩","🛑","👨","⏰"] }
          ],
          natural: [
            { nl: "Wij zullen vroeger stoppen, want morgen moeten we om zes uur naar Brussel.", en: "We will stop earlier, because tomorrow we have to go to Brussels at six.", tags: ["want","comparative"], visuals: ["👥","🛑","⏰","🏙️"] },
            { nl: "Thomas zal met de oude software stoppen, omdat de nieuwe sneller werkt.", en: "Thomas will stop using the old software, because the new one works faster.", tags: ["omdat","comparative"], visuals: ["👨","🛑","💻","⚡"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zal stoppen als iemand moe is.", en: "I will stop if someone is tired.", tags: ["als","iemand"], visuals: ["👦","🛑","😴"] },
            { nl: "Hanu zal hem met één hand stoppen.", en: "Hanu will stop him with one hand.", tags: ["hem"], visuals: ["👦","🛑","✋"] }
          ],
          natural: [
            { nl: "De regen zal straks stoppen, maar de wind wordt nog sterker.", en: "The rain will stop soon, but the wind will get even stronger.", tags: ["maar","comparative"], visuals: ["🌧️","🛑","💨"] },
            { nl: "Wij zullen bij de grootste boom stoppen, omdat we daar picknicken.", en: "We will stop at the biggest tree, because we are having a picnic there.", tags: ["omdat","comparative"], visuals: ["👥","🛑","🌳","🧺"] }
          ]
        }
      },
      conditional: {
        office: {
          simple: [
            { nl: "Ik zou stoppen als niemand luistert.", en: "I would stop if nobody listens.", tags: ["als","niemand"], visuals: ["🧑","🛑","👂"] },
            { nl: "Lars zou hem nooit midden in een zin stoppen.", en: "Lars would never stop him in the middle of a sentence.", tags: ["hem"], visuals: ["👨","🛑","👨","💬"] }
          ],
          natural: [
            { nl: "Ik zou vroeger stoppen, maar de deadline in Antwerpen is morgen.", en: "I would stop earlier, but the deadline in Antwerp is tomorrow.", tags: ["maar","comparative"], visuals: ["🧑","🛑","📅","🏙️"] },
            { nl: "Lotte zou met het project stoppen, want de kosten zijn hoger dan de winst.", en: "Lotte would stop the project, because the costs are higher than the profit.", tags: ["want","comparative"], visuals: ["👩","🛑","📚","💶"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zou haar stoppen voor de straat.", en: "I would stop her before the street.", tags: ["haar"], visuals: ["👦","🛑","👧","🚗"] },
            { nl: "Strea zou stoppen als iemand huilt.", en: "Strea would stop if someone cries.", tags: ["als","iemand"], visuals: ["👧","🛑","😢"] }
          ],
          natural: [
            { nl: "Krish zou met snoepen stoppen, omdat zijn tanden gezonder moeten blijven.", en: "Krish would stop eating sweets, because his teeth have to stay healthier.", tags: ["omdat","comparative"], visuals: ["👦","🛑","🍬","🦷"] },
            { nl: "Wij zouden later stoppen, maar mama roept ons voor het eten.", en: "We would stop later, but mum is calling us for dinner.", tags: ["maar","comparative","ons"], visuals: ["👥","🛑","👩","🍽️"] }
          ]
        }
      },
      imperative: {
        office: {
          simple: [
            { nl: "Stop hem voordat hij de klant belt!", en: "Stop him before he calls the client!", tags: ["hem","voordat"], visuals: ["🛑","👨","👤","📞"] },
            { nl: "Stop als iemand een vraag heeft.", en: "Stop when someone has a question.", tags: ["als","iemand"], visuals: ["🛑","🙋","❓"] }
          ],
          natural: [
            { nl: "Stop vroeger vandaag, want je hebt deze week langer gewerkt dan iedereen.", en: "Stop earlier today, because you have worked longer than everyone this week.", tags: ["want","comparative"], visuals: ["🛑","⏰","💪","👥"] },
            { nl: "Stop met die oude methode, omdat de nieuwe veel sneller werkt.", en: "Stop using that old method, because the new one works much faster.", tags: ["omdat","comparative"], visuals: ["🛑","📋","🆕","⚡"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Stop hem, hij rent naar de straat!", en: "Stop him, he's running towards the street!", tags: ["hem"], visuals: ["🛑","👦","🏃","🚗"] },
            { nl: "Stop even, iemand heeft zich bezeerd!", en: "Stop for a moment, someone has hurt themselves!", tags: ["iemand"], visuals: ["🛑","🤕"] }
          ],
          natural: [
            { nl: "Stop met springen in de plassen, want je broek wordt steeds natter.", en: "Stop jumping in the puddles, because your trousers are getting wetter and wetter.", tags: ["want","comparative"], visuals: ["🛑","💦","👖"] },
            { nl: "Stop bij de laatste boom, omdat de weg daarna gevaarlijker wordt.", en: "Stop at the last tree, because the road gets more dangerous after that.", tags: ["omdat","comparative"], visuals: ["🛑","🌳","⚠️"] }
          ]
        }
      },
      passive_pres: {
        office: {
          simple: [
            { nl: "Het project wordt door hem gestopt.", en: "The project is being stopped by him.", tags: ["hem"], visuals: ["📚","🛑","👨"] },
            { nl: "Er wordt niets gestopt zonder overleg.", en: "Nothing is stopped without consultation.", tags: ["niets"], visuals: ["🛑","💬"] }
          ],
          natural: [
            { nl: "Het oude systeem wordt gestopt, omdat het nieuwe goedkoper en sneller is.", en: "The old system is being stopped, because the new one is cheaper and faster.", tags: ["omdat","comparative"], visuals: ["💻","🛑","💶","⚡"] },
            { nl: "De vergadering wordt vroeger gestopt, want Lotte moet naar Brussel.", en: "The meeting is being stopped earlier, because Lotte has to go to Brussels.", tags: ["want","comparative"], visuals: ["📊","🛑","👩","🏙️"] }
          ]
        },
        kids: {
          simple: [
            { nl: "De bal wordt door haar gestopt.", en: "The ball is stopped by her.", tags: ["haar"], visuals: ["⚽","🛑","👧"] },
            { nl: "Het spel wordt gestopt als iemand valt.", en: "The game is stopped when someone falls.", tags: ["als","iemand"], visuals: ["🎲","🛑","🤕"] }
          ],
          natural: [
            { nl: "De wedstrijd wordt even gestopt, want het onweer komt dichterbij.", en: "The match is stopped for a while, because the thunderstorm is coming closer.", tags: ["want","comparative"], visuals: ["⚽","🛑","⛈️"] },
            { nl: "De muziek wordt gestopt, terwijl de kinderen de dichtstbijzijnde stoel zoeken.", en: "The music is stopped, while the children look for the nearest chair.", tags: ["terwijl","comparative"], visuals: ["🎵","🛑","👥","🪑"] }
          ]
        }
      },
      passive_past: {
        office: {
          simple: [
            { nl: "De vergadering werd door niemand gestopt.", en: "The meeting was stopped by nobody.", tags: ["niemand"], visuals: ["📊","🛑"] },
            { nl: "Hij werd bij de ingang gestopt door iemand.", en: "He was stopped at the entrance by someone.", tags: ["iemand"], visuals: ["👨","🛑","🚪","👤"] }
          ],
          natural: [
            { nl: "Het project werd gestopt, omdat de kosten hoger waren dan verwacht.", en: "The project was stopped, because the costs were higher than expected.", tags: ["omdat","comparative"], visuals: ["📚","🛑","💶"] },
            { nl: "De server werd 's nachts gestopt, maar de update duurde langer dan gepland.", en: "The server was stopped at night, but the update took longer than planned.", tags: ["maar","comparative"], visuals: ["🖥️","🛑","🌙","⏰"] }
          ]
        },
        kids: {
          simple: [
            { nl: "De bal werd door hem gestopt.", en: "The ball was stopped by him.", tags: ["hem"], visuals: ["⚽","🛑","👦"] },
            { nl: "Het spel werd gestopt omdat iemand huilde.", en: "The game was stopped because someone was crying.", tags: ["omdat","iemand"], visuals: ["🎲","🛑","😢"] }
          ],
          natural: [
            { nl: "De match werd gestopt, want het regende harder dan ooit.", en: "The match was stopped, because it was raining harder than ever.", tags: ["want","comparative"], visuals: ["⚽","🛑","🌧️"] },
            { nl: "De bus werd gestopt, dus de kinderen kwamen later op school.", en: "The bus was stopped, so the children arrived at school later.", tags: ["dus","comparative"], visuals: ["🚌","🛑","👥","🏫"] }
          ]
        }
      }
    }
  },
  // ============================== VERGETEN ==============================
  // aux "zijn" (ik ben het vergeten = it slipped my mind). "hebben vergeten" = left something behind (Belgian usage) - shown once in the participle column.
  {
    cat: "Learning & Doing", en: "to forget", nl: "vergeten", emoji: "🤦",
    ik: "vergeet", jij: "vergeet", hij: "vergeet", pastIk: "vergat", pastRest: "vergaten",
    participle: "vergeten", aux: "zijn", pp: "wordt vergeten", pp2: "werd vergeten",
    sentences: {
      infinitive: {
        office: {
          simple: [
            { nl: "Wij vergeten hem niet in de planning.", en: "We don't forget him in the schedule.", tags: ["hem"], visuals: ["👥","👨","📋"] },
            { nl: "Zij vergeten altijd iets mee te nemen.", en: "They always forget to bring something.", tags: ["iets"], visuals: ["👥","🤦","🎒"] }
          ],
          natural: [
            { nl: "Wij vergeten de deadline niet, want Lotte stuurt elke dag een strengere herinnering.", en: "We don't forget the deadline, because Lotte sends a stricter reminder every day.", tags: ["want","comparative"], visuals: ["👥","📅","👩","📧"] },
            { nl: "Zij vergeten de wachtwoorden sneller, omdat ze elke maand moeten veranderen.", en: "They forget the passwords faster, because they have to change every month.", tags: ["omdat","comparative"], visuals: ["👥","🔑","⚡","📅"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Krish en Hanu vergeten haar niet.", en: "Krish and Hanu don't forget her.", tags: ["haar"], visuals: ["👦","👦","👧","💭"] },
            { nl: "Wij vergeten niets voor de schoolreis.", en: "We forget nothing for the school trip.", tags: ["niets"], visuals: ["👥","🎒","🚌"] }
          ],
          natural: [
            { nl: "Zij vergeten hun boterhammen vaker dan vroeger, dus mama legt een briefje.", en: "They forget their sandwiches more often than before, so mum leaves a note.", tags: ["dus","comparative"], visuals: ["👥","🥪","👩","📝"] },
            { nl: "Wij vergeten de tijd, omdat de speeltuin leuker is dan ooit.", en: "We forget the time, because the playground is more fun than ever.", tags: ["omdat","comparative"], visuals: ["👥","⏰","🛝","😄"] }
          ]
        }
      },
      ik_pres: {
        office: {
          simple: [
            { nl: "Ik vergeet altijd iets in de vergaderzaal.", en: "I always forget something in the meeting room.", tags: ["iets"], visuals: ["🧑","🤦","📊"] },
            { nl: "Ik vergeet hem niet te bellen.", en: "I won't forget to call him.", tags: ["hem"], visuals: ["🧑","👨","📞"] }
          ],
          natural: [
            { nl: "Ik vergeet namen heel snel, maar gezichten onthoud ik veel beter.", en: "I forget names very quickly, but I remember faces much better.", tags: ["maar","comparative"], visuals: ["🧑","🤦","🙂","🧠"] },
            { nl: "Ik vergeet mijn badge vaker dan Lars, hoewel ik dichter bij het kantoor woon.", en: "I forget my badge more often than Lars, although I live closer to the office.", tags: ["hoewel","comparative"], visuals: ["🧑","🪪","👨","🏢"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik vergeet iets in de klas.", en: "I forget something in the classroom.", tags: ["iets"], visuals: ["👦","🤦","🏫"] },
            { nl: "Ik vergeet haar nooit, ze is mijn beste vriendin.", en: "I never forget her, she is my best friend.", tags: ["haar","comparative"], visuals: ["👦","👧","❤️"] }
          ],
          natural: [
            { nl: "Ik vergeet mijn turnzak, want ik ben vandaag vroeger vertrokken dan gewoonlijk.", en: "I forget my gym bag, because I left earlier than usual today.", tags: ["want","comparative"], visuals: ["👦","🎒","⏰"] },
            { nl: "Ik vergeet de moeilijkste woorden, terwijl Strea ze allemaal onthoudt.", en: "I forget the hardest words, while Strea remembers them all.", tags: ["terwijl","comparative"], visuals: ["👦","🔤","👧","🧠"] }
          ]
        }
      },
      jij_pres: {
        office: {
          simple: [
            { nl: "Vergeet jij iets voor de presentatie?", en: "Are you forgetting something for the presentation?", tags: ["iets"], visuals: ["👤","🤦","📊","❓"] },
            { nl: "Jij vergeet hem toch niet in de mail?", en: "You're not forgetting him in the email, are you?", tags: ["hem","toch"], visuals: ["👤","👨","📧","❓"] }
          ],
          natural: [
            { nl: "Vergeet jij vaker je laptop, omdat je nu met de fiets komt?", en: "Do you forget your laptop more often, because you come by bike now?", tags: ["omdat","comparative"], visuals: ["👤","💻","🚲","❓"] },
            { nl: "Jij vergeet minder dan Thomas, want jij schrijft alles in je agenda.", en: "You forget less than Thomas, because you write everything in your diary.", tags: ["want","comparative"], visuals: ["👤","🧠","👨","📒"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Vergeet jij iets in je kastje?", en: "Are you forgetting something in your locker?", tags: ["iets"], visuals: ["👤","🗄️","❓"] },
            { nl: "Jij vergeet haar nooit uit te nodigen.", en: "You never forget to invite her.", tags: ["haar"], visuals: ["👤","👧","💌"] }
          ],
          natural: [
            { nl: "Jij vergeet je muts, maar het is buiten kouder dan gisteren.", en: "You forget your hat, but it is colder outside than yesterday.", tags: ["maar","comparative"], visuals: ["👤","🧢","🥶"] },
            { nl: "Vergeet jij de regels, omdat het spel moeilijker is dan vorige week?", en: "Do you forget the rules, because the game is harder than last week?", tags: ["omdat","comparative"], visuals: ["👤","🎲","🤔","❓"] }
          ]
        }
      },
      hij_pres: {
        office: {
          simple: [
            { nl: "Thomas vergeet iets belangrijks in zijn mail.", en: "Thomas forgets something important in his email.", tags: ["iets"], visuals: ["👨","❗","📧"] },
            { nl: "Lotte vergeet hem nooit te bedanken.", en: "Lotte never forgets to thank him.", tags: ["hem"], visuals: ["👩","👨","🙏"] }
          ],
          natural: [
            { nl: "Lars vergeet de vergadering bijna nooit, want hij gebruikt de beste agenda-app.", en: "Lars almost never forgets the meeting, because he uses the best calendar app.", tags: ["want","comparative"], visuals: ["👨","📊","📱"] },
            { nl: "Thomas vergeet zijn lunch vaker dan wij, dus hij eet vaak in de kantine.", en: "Thomas forgets his lunch more often than us, so he often eats in the canteen.", tags: ["dus","comparative"], visuals: ["👨","🥪","👥","🍽️"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Hanu vergeet iets op de speelplaats.", en: "Hanu forgets something in the playground.", tags: ["iets"], visuals: ["👦","🤦","🏫"] },
            { nl: "Strea vergeet hem nooit te helpen.", en: "Strea never forgets to help him.", tags: ["hem"], visuals: ["👧","👦","🤝"] }
          ],
          natural: [
            { nl: "Krish vergeet zijn huiswerk, maar de juf is vandaag liever dan gewoonlijk.", en: "Krish forgets his homework, but the teacher is kinder than usual today.", tags: ["maar","comparative"], visuals: ["👦","📝","👩‍🏫","😊"] },
            { nl: "Hanu vergeet nooit iets, omdat hij het beste geheugen van de klas heeft.", en: "Hanu never forgets anything, because he has the best memory in the class.", tags: ["omdat","comparative","iets"], visuals: ["👦","🧠","🏫"] }
          ]
        }
      },
      ik_past: {
        office: {
          simple: [
            { nl: "Ik vergat gisteren iets in de trein.", en: "Yesterday I forgot something on the train.", tags: ["iets"], visuals: ["🧑","📅","🚆"] },
            { nl: "Ik vergat hem uit te nodigen.", en: "I forgot to invite him.", tags: ["hem"], visuals: ["🧑","👨","💌"] }
          ],
          natural: [
            { nl: "Ik vergat de deadline, want de agenda in Outlook toonde een latere datum.", en: "I forgot the deadline, because the calendar in Outlook showed a later date.", tags: ["want","comparative"], visuals: ["🧑","📅","💻"] },
            { nl: "Ik vergat mijn paraplu, hoewel het in Gent harder regende dan voorspeld.", en: "I forgot my umbrella, although it rained harder in Ghent than forecast.", tags: ["hoewel","comparative"], visuals: ["🧑","☂️","🏙️","🌧️"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik vergat iets bij oma thuis.", en: "I forgot something at grandma's house.", tags: ["iets"], visuals: ["👦","🤦","👵","🏠"] },
            { nl: "Ik vergat haar een kaartje te geven.", en: "I forgot to give her a card.", tags: ["haar"], visuals: ["👦","👧","💌"] }
          ],
          natural: [
            { nl: "Ik vergat mijn zwembroek, maar Hanu had een grotere bij.", en: "I forgot my swimming trunks, but Hanu had a bigger pair with him.", tags: ["maar","comparative"], visuals: ["👦","🩳","👦"] },
            { nl: "Ik vergat de tijd, omdat het spel spannender was dan ooit.", en: "I forgot the time, because the game was more exciting than ever.", tags: ["omdat","comparative"], visuals: ["👦","⏰","🎲","😮"] }
          ]
        }
      },
      rest_past: {
        office: {
          simple: [
            { nl: "Wij vergaten iets op het kantoor in Antwerpen.", en: "We forgot something at the office in Antwerp.", tags: ["iets"], visuals: ["👥","🤦","🏢","🏙️"] },
            { nl: "Zij vergaten hem in de vergadering.", en: "They forgot him in the meeting.", tags: ["hem"], visuals: ["👥","👨","📊"] }
          ],
          natural: [
            { nl: "Wij vergaten de oplader, dus de laptop was sneller leeg dan verwacht.", en: "We forgot the charger, so the laptop was flat sooner than expected.", tags: ["dus","comparative"], visuals: ["👥","🔌","💻","🪫"] },
            { nl: "Lars en Thomas vergaten de klant, maar Lotte belde hem nog sneller terug.", en: "Lars and Thomas forgot the client, but Lotte called him back even faster.", tags: ["maar","comparative","hem"], visuals: ["👨","👨","👤","👩","📞"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij vergaten iets in de bus.", en: "We forgot something on the bus.", tags: ["iets"], visuals: ["👥","🤦","🚌"] },
            { nl: "Krish en Hanu vergaten haar te roepen.", en: "Krish and Hanu forgot to call her.", tags: ["haar"], visuals: ["👦","👦","👧","📣"] }
          ],
          natural: [
            { nl: "Zij vergaten de picknickmand, want ze vertrokken vroeger dan gepland.", en: "They forgot the picnic basket, because they left earlier than planned.", tags: ["want","comparative"], visuals: ["👥","🧺","⏰"] },
            { nl: "Jullie vergaten de bloemen water te geven, dus ze zijn droger dan ooit.", en: "You all forgot to water the flowers, so they are drier than ever.", tags: ["dus","comparative"], visuals: ["👥","🌸","💧","🥀"] }
          ]
        }
      },
      participle: {
        office: {
          simple: [
            { nl: "Wij zijn iets heel belangrijks vergeten.", en: "We have forgotten something very important.", tags: ["iets"], visuals: ["👥","❗","🤦"] },
            { nl: "Zij zijn hem in de mail vergeten.", en: "They forgot him in the email.", tags: ["hem"], visuals: ["👥","👨","📧"] }
          ],
          natural: [
            { nl: "Het vergeten wachtwoord was langer dan nodig, dus Thomas koos een eenvoudiger wachtwoord.", en: "The forgotten password was longer than necessary, so Thomas chose a simpler one.", tags: ["dus","comparative"], visuals: ["🔑","📏","👨"] },
            { nl: "Lars en Lotte hebben hun laptop op de trein vergeten, maar Thomas reageerde het snelst.", en: "Lars and Lotte left their laptop on the train (hebben vergeten = left behind), but Thomas reacted the fastest.", tags: ["maar","comparative"], visuals: ["👨","👩","💻","🚆","👨"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Jullie zijn haar bij het spel vergeten.", en: "You all forgot her in the game.", tags: ["haar"], visuals: ["👥","👧","🎲"] },
            { nl: "Wij zijn niets vergeten voor de uitstap.", en: "We haven't forgotten anything for the outing.", tags: ["niets"], visuals: ["👥","🎒","🚌"] }
          ],
          natural: [
            { nl: "Het vergeten boek lag onder de grootste stapel, want Hanu had het verstopt.", en: "The forgotten book was under the biggest pile, because Hanu had hidden it.", tags: ["want","comparative"], visuals: ["📖","📚","👦"] },
            { nl: "Krish en Strea hebben hun brooddoos thuis vergeten, dus ze hebben meer honger dan wij.", en: "Krish and Strea left their lunch box at home, so they are hungrier than us.", tags: ["dus","comparative"], visuals: ["👦","👧","🍱","🏠","😋"] }
          ]
        }
      },
      perfect: {
        office: {
          simple: [
            { nl: "Ik ben iets vergeten in de kantine.", en: "I have forgotten something in the canteen.", tags: ["iets"], visuals: ["🧑","🤦","🍽️"] },
            { nl: "Lotte is hem gelukkig niet vergeten.", en: "Luckily Lotte hasn't forgotten him.", tags: ["hem"], visuals: ["👩","👨","😅"] }
          ],
          natural: [
            { nl: "Thomas is de vergadering vergeten, omdat zijn agenda een uur later stond.", en: "Thomas forgot the meeting, because his calendar was set an hour later.", tags: ["omdat","comparative"], visuals: ["👨","📊","📒","⏰"] },
            { nl: "Ben jij de nieuwe code vergeten, want de oude was makkelijker?", en: "Have you forgotten the new code, because the old one was easier?", tags: ["want","comparative"], visuals: ["👤","🔢","🚪","❓"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik ben iets vergeten op school.", en: "I have forgotten something at school.", tags: ["iets"], visuals: ["👦","🤦","🏫"] },
            { nl: "Strea is hem op het feest niet vergeten.", en: "Strea didn't forget him at the party.", tags: ["hem"], visuals: ["👧","👦","🎉"] }
          ],
          natural: [
            { nl: "Hanu is zijn boterhammen vergeten, maar Krish heeft er meer dan genoeg.", en: "Hanu has forgotten his sandwiches, but Krish has more than enough.", tags: ["maar","comparative"], visuals: ["👦","🥪","👦"] },
            { nl: "Ben jij je jas vergeten, omdat het vanochtend warmer was?", en: "Did you forget your coat, because it was warmer this morning?", tags: ["omdat","comparative"], visuals: ["👤","🧥","☀️","❓"] }
          ]
        }
      },
      pluperfect: {
        office: {
          simple: [
            { nl: "Ik was iets belangrijks vergeten voor de klant.", en: "I had forgotten something important for the client.", tags: ["iets"], visuals: ["🧑","❗","👤"] },
            { nl: "Lotte was hem in de planning vergeten.", en: "Lotte had forgotten him in the schedule.", tags: ["hem"], visuals: ["👩","👨","📋"] }
          ],
          natural: [
            { nl: "Wij waren de oplader vergeten, dus de presentatie in Brussel werd korter.", en: "We had forgotten the charger, so the presentation in Brussels became shorter.", tags: ["dus","comparative"], visuals: ["👥","🔌","📊","🏙️"] },
            { nl: "Lars was het wachtwoord vergeten, omdat het nieuwe veel ingewikkelder was.", en: "Lars had forgotten the password, because the new one was much more complicated.", tags: ["omdat","comparative"], visuals: ["👨","🔑","🤯"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik was iets vergeten in de turnzaal.", en: "I had forgotten something in the gym.", tags: ["iets"], visuals: ["👦","🤦","🤸"] },
            { nl: "Krish was haar helemaal vergeten bij tikkertje.", en: "Krish had completely forgotten her during tag.", tags: ["haar"], visuals: ["👦","👧","🏃"] }
          ],
          natural: [
            { nl: "Strea was haar regenjas vergeten, maar de bui was korter dan gedacht.", en: "Strea had forgotten her raincoat, but the shower was shorter than expected.", tags: ["maar","comparative"], visuals: ["👧","🧥","🌧️"] },
            { nl: "Wij waren de tijd vergeten, want het kampvuur was gezelliger dan ooit.", en: "We had forgotten the time, because the campfire was cosier than ever.", tags: ["want","comparative"], visuals: ["👥","⏰","🔥"] }
          ]
        }
      },
      future: {
        office: {
          simple: [
            { nl: "Ik zal niets vergeten voor de demo.", en: "I will forget nothing for the demo.", tags: ["niets"], visuals: ["🧑","💻"] },
            { nl: "Lotte zal hem als collega nooit vergeten.", en: "Lotte will never forget him as a colleague.", tags: ["hem"], visuals: ["👩","👨","❤️"] }
          ],
          natural: [
            { nl: "Wij zullen de deadline niet vergeten, want Lars zet hem in de grootste letters.", en: "We won't forget the deadline, because Lars puts it in the biggest letters.", tags: ["want","comparative","hem"], visuals: ["👥","📅","👨","🔠"] },
            { nl: "Thomas zal de details vergeten, omdat de vergadering langer duurt dan gepland.", en: "Thomas will forget the details, because the meeting is lasting longer than planned.", tags: ["omdat","comparative"], visuals: ["👨","📋","⏰"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zal haar echt nooit vergeten.", en: "I will truly never forget her.", tags: ["haar"], visuals: ["👦","👧","❤️"] },
            { nl: "Hanu zal iets vergeten in de bus.", en: "Hanu will forget something on the bus.", tags: ["iets"], visuals: ["👦","🤦","🚌"] }
          ],
          natural: [
            { nl: "Wij zullen deze dag niet vergeten, omdat het de leukste uitstap ooit was.", en: "We won't forget this day, because it was the most fun outing ever.", tags: ["omdat","comparative"], visuals: ["👥","📅","🚌","😄"] },
            { nl: "Krish zal zijn sleutel vergeten, maar Strea let beter op dan hij.", en: "Krish will forget his key, but Strea pays better attention than him.", tags: ["maar","comparative"], visuals: ["👦","🔑","👧","👀"] }
          ]
        }
      },
      conditional: {
        office: {
          simple: [
            { nl: "Ik zou iets vergeten zonder mijn agenda.", en: "I would forget something without my diary.", tags: ["iets"], visuals: ["🧑","🤦","📒"] },
            { nl: "Lars zou hem nooit in een mail vergeten.", en: "Lars would never forget him in an email.", tags: ["hem"], visuals: ["👨","👨","📧"] }
          ],
          natural: [
            { nl: "Ik zou de vergadering vergeten, maar Lotte stuurt altijd een vroegere herinnering.", en: "I would forget the meeting, but Lotte always sends an earlier reminder.", tags: ["maar","comparative"], visuals: ["🧑","📊","👩","⏰"] },
            { nl: "Thomas zou zijn hoofd vergeten, want hij is de chaotischste van het team.", en: "Thomas would forget his own head, because he is the most chaotic in the team.", tags: ["want","comparative"], visuals: ["👨","🤯","👥"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zou haar op mijn feest nooit vergeten.", en: "I would never forget her at my party.", tags: ["haar"], visuals: ["👦","👧","🎉"] },
            { nl: "Hanu zou niets vergeten, hij is slim.", en: "Hanu would forget nothing, he is clever.", tags: ["niets"], visuals: ["👦","🧠"] }
          ],
          natural: [
            { nl: "Krish zou de regels vergeten, omdat het spel ingewikkelder is dan verstoppertje.", en: "Krish would forget the rules, because the game is more complicated than hide-and-seek.", tags: ["omdat","comparative"], visuals: ["👦","🎲","🤔"] },
            { nl: "Wij zouden onze ruzie vergeten, want vriendschap is belangrijker dan winnen.", en: "We would forget our quarrel, because friendship is more important than winning.", tags: ["want","comparative"], visuals: ["👥","🤝","🏆"] }
          ]
        }
      },
      imperative: {
        office: {
          simple: [
            { nl: "Vergeet hem niet te bellen, Lars!", en: "Don't forget to call him, Lars!", tags: ["hem"], visuals: ["🤦","👨","📞"] },
            { nl: "Vergeet niets voor de klant in Brussel.", en: "Don't forget anything for the client in Brussels.", tags: ["niets"], visuals: ["🤦","👤","🏙️"] }
          ],
          natural: [
            { nl: "Vergeet je badge niet, want de bewaking in Brussel is strenger dan hier.", en: "Don't forget your badge, because security in Brussels is stricter than here.", tags: ["want","comparative"], visuals: ["🪪","👮","🏙️"] },
            { nl: "Vergeet de oude versie, omdat de nieuwe veel stabieler werkt.", en: "Forget the old version, because the new one works much more stably.", tags: ["omdat","comparative"], visuals: ["🤦","💻","🆕"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Vergeet haar niet uit te nodigen!", en: "Don't forget to invite her!", tags: ["haar"], visuals: ["🤦","👧","💌"] },
            { nl: "Vergeet niets in de klas, Hanu!", en: "Don't forget anything in the classroom, Hanu!", tags: ["niets"], visuals: ["🤦","🏫","👦"] }
          ],
          natural: [
            { nl: "Vergeet je sjaal niet, want het is buiten kouder dan gisteren.", en: "Don't forget your scarf, because it is colder outside than yesterday.", tags: ["want","comparative"], visuals: ["🧣","🥶"] },
            { nl: "Vergeet die domme ruzie, omdat samen spelen veel leuker is.", en: "Forget that silly quarrel, because playing together is much more fun.", tags: ["omdat","comparative"], visuals: ["🤦","🤝","😄"] }
          ]
        }
      },
      passive_pres: {
        office: {
          simple: [
            { nl: "Er wordt vaak iets vergeten in de vergaderzaal.", en: "Something is often forgotten in the meeting room.", tags: ["iets"], visuals: ["🤦","📊"] },
            { nl: "Hij wordt nooit vergeten door ons.", en: "He is never forgotten by us.", tags: ["ons"], visuals: ["👨","👥"] }
          ],
          natural: [
            { nl: "Kleine taken worden sneller vergeten, omdat de grote projecten meer aandacht krijgen.", en: "Small tasks are forgotten faster, because the big projects get more attention.", tags: ["omdat","comparative"], visuals: ["📋","⚡","📚"] },
            { nl: "Het wachtwoord wordt vaak vergeten, want het is langer dan twaalf tekens.", en: "The password is often forgotten, because it is longer than twelve characters.", tags: ["want","comparative"], visuals: ["🔑","🤦","📏"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ze wordt door hem nooit vergeten.", en: "She is never forgotten by him.", tags: ["hem"], visuals: ["👧","👦","❤️"] },
            { nl: "Er wordt altijd iets vergeten op uitstap.", en: "Something always gets forgotten on an outing.", tags: ["iets"], visuals: ["🤦","🚌"] }
          ],
          natural: [
            { nl: "De turnzak wordt vaak vergeten, maar de boekentas wordt nog vaker vergeten.", en: "The gym bag is often forgotten, but the school bag is forgotten even more often.", tags: ["maar","comparative"], visuals: ["🎒","🤦"] },
            { nl: "Het liedje wordt niet vergeten, omdat het het vrolijkste lied van de klas is.", en: "The little song isn't forgotten, because it is the happiest song in the class.", tags: ["omdat","comparative"], visuals: ["🎵","🏫","😄"] }
          ]
        }
      },
      passive_past: {
        office: {
          simple: [
            { nl: "Er werd iets vergeten in de taxi.", en: "Something was forgotten in the taxi.", tags: ["iets"], visuals: ["🤦","🚕"] },
            { nl: "Hij werd door niemand op het feest vergeten.", en: "He was forgotten by nobody at the party.", tags: ["niemand"], visuals: ["👨","🎉"] }
          ],
          natural: [
            { nl: "De afspraak werd vergeten, omdat de agenda ouder was dan de nieuwe planning.", en: "The appointment was forgotten, because the calendar was older than the new schedule.", tags: ["omdat","comparative"], visuals: ["📅","🤦","📋"] },
            { nl: "De laptop werd in de trein vergeten, maar hij werd sneller teruggevonden dan verwacht.", en: "The laptop was forgotten on the train, but it was found faster than expected.", tags: ["maar","comparative"], visuals: ["💻","🚆","🔍"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ze werd door hem niet vergeten.", en: "She was not forgotten by him.", tags: ["hem"], visuals: ["👧","👦"] },
            { nl: "Er werd niets vergeten op de uitstap.", en: "Nothing was forgotten on the outing.", tags: ["niets"], visuals: ["🎒","🚌"] }
          ],
          natural: [
            { nl: "De knuffel werd in het park vergeten, dus Strea huilde harder dan ooit.", en: "The cuddly toy was forgotten in the park, so Strea cried harder than ever.", tags: ["dus","comparative"], visuals: ["🧸","🌳","👧","😢"] },
            { nl: "De verjaardag werd niet vergeten, want oma bakte de grootste taart.", en: "The birthday was not forgotten, because grandma baked the biggest cake.", tags: ["want","comparative"], visuals: ["🎂","👵"] }
          ]
        }
      }
    }
  },
  // ============================== SPELEN ==============================
  {
    cat: "Learning & Doing", en: "to play", nl: "spelen", emoji: "⚽",
    ik: "speel", jij: "speelt", hij: "speelt", pastIk: "speelde", pastRest: "speelden",
    participle: "gespeeld", aux: "hebben", pp: "wordt gespeeld", pp2: "werd gespeeld",
    sentences: {
      infinitive: {
        office: {
          simple: [
            { nl: "Wij spelen vanavond tegen iemand uit Brussel.", en: "Tonight we play against someone from Brussels.", tags: ["iemand"], visuals: ["👥","⚽","🌙","🏙️"] },
            { nl: "Zij spelen nooit met hem tafelvoetbal.", en: "They never play table football with him.", tags: ["hem"], visuals: ["👥","👨","⚽"] }
          ],
          natural: [
            { nl: "Wij spelen na het werk padel, want dat is leuker dan naar de fitness gaan.", en: "We play padel after work, because that is more fun than going to the gym.", tags: ["want","comparative"], visuals: ["👥","🎾","🏋️"] },
            { nl: "Lars en Thomas spelen schaak, maar Lotte speelt het beste van het team.", en: "Lars and Thomas play chess, but Lotte plays the best in the team.", tags: ["maar","comparative"], visuals: ["👨","👨","♟️","👩"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij spelen iets op de speelplaats.", en: "We play something in the playground.", tags: ["iets"], visuals: ["👥","🎲","🏫"] },
            { nl: "Krish en Strea spelen met hem verstoppertje.", en: "Krish and Strea play hide-and-seek with him.", tags: ["hem"], visuals: ["👦","👧","👦","🙈"] }
          ],
          natural: [
            { nl: "Zij spelen binnen, omdat het buiten natter is dan gisteren.", en: "They play inside, because it is wetter outside than yesterday.", tags: ["omdat","comparative"], visuals: ["👥","🏠","🌧️"] },
            { nl: "Wij spelen voetbal, maar Hanu schopt de bal het hardst.", en: "We play football, but Hanu kicks the ball the hardest.", tags: ["maar","comparative"], visuals: ["👥","⚽","👦","💪"] }
          ]
        }
      },
      ik_pres: {
        office: {
          simple: [
            { nl: "Ik speel vanavond met hem een potje schaak.", en: "Tonight I'm playing a game of chess with him.", tags: ["hem"], visuals: ["🧑","👨","♟️"] },
            { nl: "Ik speel na het werk iets op de piano.", en: "After work I play something on the piano.", tags: ["iets"], visuals: ["🧑","🌙","🎹"] }
          ],
          natural: [
            { nl: "Ik speel liever tennis dan padel, want tennis is uitdagender voor mij.", en: "I prefer playing tennis to padel, because tennis is more challenging for me.", tags: ["want","comparative","mij"], visuals: ["🧑","🎾","💪"] },
            { nl: "Ik speel vaker gitaar, omdat ik thuis meer tijd heb dan vroeger.", en: "I play guitar more often, because I have more time at home than before.", tags: ["omdat","comparative"], visuals: ["🧑","🎸","🏠","⏰"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik speel met haar in de zandbak.", en: "I play with her in the sandpit.", tags: ["haar"], visuals: ["👦","👧","🏖️"] },
            { nl: "Ik speel iets moois op de blokfluit.", en: "I play something nice on the recorder.", tags: ["iets"], visuals: ["👦","🎵"] }
          ],
          natural: [
            { nl: "Ik speel met de grootste bal, want die stuitert het hoogst.", en: "I play with the biggest ball, because it bounces the highest.", tags: ["want","comparative"], visuals: ["👦","⚽","⬆️"] },
            { nl: "Ik speel graag buiten, hoewel binnen spelen een stuk warmer is.", en: "I like playing outside, although playing inside is a lot warmer.", tags: ["hoewel","comparative"], visuals: ["👦","🌳","🏠","🔥"] }
          ]
        }
      },
      jij_pres: {
        office: {
          simple: [
            { nl: "Speel jij vrijdag mee met iemand van marketing?", en: "Are you playing along with someone from marketing on Friday?", tags: ["iemand"], visuals: ["👤","⚽","👤","❓"] },
            { nl: "Jij speelt toch niet tegen hem?", en: "You're not playing against him, are you?", tags: ["toch","hem"], visuals: ["👤","⚽","👨","❓"] }
          ],
          natural: [
            { nl: "Speel jij liever in de aanval, omdat je sneller bent dan Lars?", en: "Do you prefer playing in attack, because you are faster than Lars?", tags: ["omdat","comparative"], visuals: ["👤","⚽","⚡","👨","❓"] },
            { nl: "Jij speelt beter piano dan ik, dus jij speelt op het kerstfeest.", en: "You play piano better than me, so you are playing at the Christmas party.", tags: ["dus","comparative"], visuals: ["👤","🎹","🎄"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Speel jij iets met ons mee?", en: "Will you play something with us?", tags: ["iets","ons"], visuals: ["👤","🎲","👥","❓"] },
            { nl: "Jij speelt met haar op de schommel.", en: "You play with her on the swing.", tags: ["haar"], visuals: ["👤","👧","🛝"] }
          ],
          natural: [
            { nl: "Speel jij de wolf, want jij kan het luidst huilen?", en: "Will you play the wolf, since you can howl the loudest?", tags: ["want","comparative"], visuals: ["👤","🐺","🔊","❓"] },
            { nl: "Jij speelt in de tuin, terwijl Hanu de hoogste boomhut bouwt.", en: "You play in the garden, while Hanu builds the highest tree house.", tags: ["terwijl","comparative"], visuals: ["👤","🌳","👦","🛖"] }
          ]
        }
      },
      hij_pres: {
        office: {
          simple: [
            { nl: "Lars speelt elke week met hem squash.", en: "Lars plays squash with him every week.", tags: ["hem"], visuals: ["👨","📅","👨","🎾"] },
            { nl: "Thomas speelt iets grappigs op de teamdag.", en: "Thomas plays something funny on the team day.", tags: ["iets"], visuals: ["👨","🎭","🎉"] }
          ],
          natural: [
            { nl: "Lotte speelt in een band, maar haar drummer speelt luider dan nodig.", en: "Lotte plays in a band, but her drummer plays louder than necessary.", tags: ["maar","comparative"], visuals: ["👩","🎸","🥁","🔊"] },
            { nl: "Thomas speelt vaker games, omdat hij in Gent minder ver moet pendelen.", en: "Thomas plays games more often, because in Ghent he has a shorter commute.", tags: ["omdat","comparative"], visuals: ["👨","🎮","🏙️"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Hanu speelt met iets groots in de tuin.", en: "Hanu plays with something big in the garden.", tags: ["iets"], visuals: ["👦","📦","🌳"] },
            { nl: "Strea speelt met hem op de wip.", en: "Strea plays with him on the seesaw.", tags: ["hem"], visuals: ["👧","👦","⚖️"] }
          ],
          natural: [
            { nl: "Krish speelt de grootste rol, want hij kent zijn tekst het best.", en: "Krish plays the biggest role, because he knows his lines the best.", tags: ["want","comparative"], visuals: ["👦","🎭","📜"] },
            { nl: "Strea speelt piano, terwijl Hanu het luidst van iedereen meezingt.", en: "Strea plays the piano, while Hanu sings along the loudest of everyone.", tags: ["terwijl","comparative"], visuals: ["👧","🎹","👦","🎤"] }
          ]
        }
      },
      ik_past: {
        office: {
          simple: [
            { nl: "Ik speelde gisteren met hem tafeltennis.", en: "Yesterday I played table tennis with him.", tags: ["hem"], visuals: ["🧑","📅","👨","🏓"] },
            { nl: "Ik speelde vroeger iets in een band.", en: "I used to play something in a band.", tags: ["iets"], visuals: ["🧑","⏳","🎸"] }
          ],
          natural: [
            { nl: "Ik speelde beter dan vorige week, maar Lars won toch de finale.", en: "I played better than last week, but Lars still won the final.", tags: ["maar","toch","comparative"], visuals: ["🧑","🏓","👨","🏆"] },
            { nl: "Ik speelde mee in het teamtoernooi, want de beste speler was ziek.", en: "I played in the team tournament, because the best player was ill.", tags: ["want","comparative"], visuals: ["🧑","⚽","🤒"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik speelde met haar in het park.", en: "I played with her in the park.", tags: ["haar"], visuals: ["👦","👧","🌳"] },
            { nl: "Ik speelde iets op mijn trommel.", en: "I played something on my drum.", tags: ["iets"], visuals: ["👦","🥁"] }
          ],
          natural: [
            { nl: "Ik speelde de hele middag buiten, omdat het warmer was dan gisteren.", en: "I played outside all afternoon, because it was warmer than yesterday.", tags: ["omdat","comparative"], visuals: ["👦","☀️","🌳"] },
            { nl: "Ik speelde verstoppertje met Hanu, maar Strea vond het beste plekje.", en: "I played hide-and-seek with Hanu, but Strea found the best spot.", tags: ["maar","comparative"], visuals: ["👦","🙈","👦","👧"] }
          ]
        }
      },
      rest_past: {
        office: {
          simple: [
            { nl: "Wij speelden tegen iemand uit Antwerpen.", en: "We played against someone from Antwerp.", tags: ["iemand"], visuals: ["👥","⚽","🏙️"] },
            { nl: "Zij speelden de match zonder hem.", en: "They played the match without him.", tags: ["hem"], visuals: ["👥","⚽"] }
          ],
          natural: [
            { nl: "Wij speelden de match, hoewel het team uit Brussel veel sterker was.", en: "We played the match, although the team from Brussels was much stronger.", tags: ["hoewel","comparative"], visuals: ["👥","⚽","🏙️","💪"] },
            { nl: "Lars en Lotte speelden mee in de quiz, want ze weten het meest over films.", en: "Lars and Lotte took part in the quiz, because they know the most about films.", tags: ["want","comparative"], visuals: ["👨","👩","❓","🎬"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij speelden iets met krijt op straat.", en: "We played something with chalk in the street.", tags: ["iets"], visuals: ["👥","🖍️","🛣️"] },
            { nl: "Krish en Hanu speelden met haar.", en: "Krish and Hanu played with her.", tags: ["haar"], visuals: ["👦","👦","👧"] }
          ],
          natural: [
            { nl: "Zij speelden in de sneeuw, want het was kouder dan ooit.", en: "They played in the snow, because it was colder than ever.", tags: ["want","comparative"], visuals: ["👥","❄️","🥶"] },
            { nl: "Jullie speelden knikkers op de speelplaats, dus Hanu won de mooiste.", en: "You all played marbles in the playground, so Hanu won the prettiest one.", tags: ["dus","comparative"], visuals: ["👥","🟢","🏫","👦"] }
          ]
        }
      },
      participle: {
        office: {
          simple: [
            { nl: "Wij hebben met hem tafelvoetbal gespeeld.", en: "We have played table football with him.", tags: ["hem"], visuals: ["👥","👨","⚽"] },
            { nl: "Zij hebben iets op de piano gespeeld.", en: "They have played something on the piano.", tags: ["iets"], visuals: ["👥","🎹"] }
          ],
          natural: [
            { nl: "De gespeelde match was spannender dan verwacht, dus het hele team bleef kijken.", en: "The match that was played was more exciting than expected, so the whole team kept watching.", tags: ["dus","comparative"], visuals: ["⚽","😮","👥","👀"] },
            { nl: "Lars en Thomas hebben beter gespeeld, want ze trainden elke week samen.", en: "Lars and Thomas have played better, because they trained together every week.", tags: ["want","comparative"], visuals: ["👨","👨","⚽","📅"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Jullie hebben met haar buiten gespeeld.", en: "You all have played outside with her.", tags: ["haar"], visuals: ["👥","👧","🌳"] },
            { nl: "Wij hebben vandaag niets met de bal gespeeld.", en: "We haven't played anything with the ball today.", tags: ["niets"], visuals: ["👥","📅","⚽"] }
          ],
          natural: [
            { nl: "Het gespeelde toneel was langer dan vorig jaar, maar iedereen klapte enthousiast.", en: "The play that was performed was longer than last year, but everyone clapped enthusiastically.", tags: ["maar","comparative"], visuals: ["🎭","⏰","👏"] },
            { nl: "Krish en Strea hebben buiten gespeeld, omdat het zonniger was dan gisteren.", en: "Krish and Strea have played outside, because it was sunnier than yesterday.", tags: ["omdat","comparative"], visuals: ["👦","👧","🌳","☀️"] }
          ]
        }
      },
      perfect: {
        office: {
          simple: [
            { nl: "Ik heb met hem padel gespeeld.", en: "I have played padel with him.", tags: ["hem"], visuals: ["🧑","👨","🎾"] },
            { nl: "Heeft Lotte iets op de piano gespeeld?", en: "Has Lotte played something on the piano?", tags: ["iets"], visuals: ["👩","🎹","❓"] }
          ],
          natural: [
            { nl: "Thomas heeft beter gespeeld dan Lars, maar Lars wint nog altijd vaker.", en: "Thomas has played better than Lars, but Lars still wins more often.", tags: ["maar","comparative"], visuals: ["👨","🏓","👨","🏆"] },
            { nl: "Heb jij vroeger in een band gespeeld, want je zingt beter dan wij?", en: "Did you use to play in a band, because you sing better than us?", tags: ["want","comparative"], visuals: ["👤","🎸","🎤","❓"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik heb met haar in de tuin gespeeld.", en: "I have played with her in the garden.", tags: ["haar"], visuals: ["👦","👧","🌳"] },
            { nl: "Strea heeft iets moois op de piano gespeeld.", en: "Strea has played something lovely on the piano.", tags: ["iets"], visuals: ["👧","🎹","🎵"] }
          ],
          natural: [
            { nl: "Hanu heeft de hele dag gespeeld, dus hij is vermoeider dan wij.", en: "Hanu has played all day, so he is more tired than us.", tags: ["dus","comparative"], visuals: ["👦","⏰","😴"] },
            { nl: "Heb jij buiten gespeeld, omdat je schoenen viezer zijn dan gisteren?", en: "Did you play outside, because your shoes are dirtier than yesterday?", tags: ["omdat","comparative"], visuals: ["👤","🌳","👟","❓"] }
          ]
        }
      },
      pluperfect: {
        office: {
          simple: [
            { nl: "Ik had al eens met hem gespeeld.", en: "I had already played with him once.", tags: ["hem"], visuals: ["🧑","👨","⚽"] },
            { nl: "Lars had niets gespeeld op de teamdag.", en: "Lars had played nothing on the team day.", tags: ["niets"], visuals: ["👨","🎉"] }
          ],
          natural: [
            { nl: "Wij hadden beter gespeeld dan vorig jaar, maar we verloren toch de finale.", en: "We had played better than last year, but we still lost the final.", tags: ["maar","toch","comparative"], visuals: ["👥","⚽","🏆"] },
            { nl: "Lotte had vroeger piano gespeeld, dus zij speelde het mooiste stuk op het feest.", en: "Lotte had played piano in the past, so she played the most beautiful piece at the party.", tags: ["dus","comparative"], visuals: ["👩","🎹","🎉"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik had met haar op de wip gespeeld.", en: "I had played with her on the seesaw.", tags: ["haar"], visuals: ["👦","👧","⚖️"] },
            { nl: "Krish had iets nieuws gespeeld op zijn gitaartje.", en: "Krish had played something new on his little guitar.", tags: ["iets"], visuals: ["👦","🎸"] }
          ],
          natural: [
            { nl: "Strea had langer gespeeld dan de anderen, want zij had haar huiswerk al af.", en: "Strea had played longer than the others, because she had already finished her homework.", tags: ["want","comparative"], visuals: ["👧","⏰","📝"] },
            { nl: "Wij hadden in de modder gespeeld, dus onze kleren waren vuiler dan ooit.", en: "We had played in the mud, so our clothes were dirtier than ever.", tags: ["dus","comparative"], visuals: ["👥","🟤","👕"] }
          ]
        }
      },
      future: {
        office: {
          simple: [
            { nl: "Ik zal morgen tegen hem spelen.", en: "I will play against him tomorrow.", tags: ["hem"], visuals: ["🧑","📅","👨","⚽"] },
            { nl: "Lotte zal iets spelen op het kerstfeest.", en: "Lotte will play something at the Christmas party.", tags: ["iets"], visuals: ["👩","🎹","🎄"] }
          ],
          natural: [
            { nl: "Wij zullen vaker padel spelen, want het is gezonder dan de hele dag zitten.", en: "We will play padel more often, because it is healthier than sitting all day.", tags: ["want","comparative"], visuals: ["👥","🎾","💪","🪑"] },
            { nl: "Thomas zal in de aanval spelen, omdat hij de snelste van het team is.", en: "Thomas will play in attack, because he is the fastest in the team.", tags: ["omdat","comparative"], visuals: ["👨","⚽","⚡"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zal met haar in de tuin spelen.", en: "I will play with her in the garden.", tags: ["haar"], visuals: ["👦","👧","🌳"] },
            { nl: "Hanu zal iets spelen op de trommel.", en: "Hanu will play something on the drum.", tags: ["iets"], visuals: ["👦","🥁"] }
          ],
          natural: [
            { nl: "Wij zullen buiten spelen, want de zon schijnt feller dan gisteren.", en: "We will play outside, because the sun is shining brighter than yesterday.", tags: ["want","comparative"], visuals: ["👥","🌳","☀️"] },
            { nl: "Krish zal de koning spelen, maar Strea krijgt de mooiste kroon.", en: "Krish will play the king, but Strea gets the prettiest crown.", tags: ["maar","comparative"], visuals: ["👦","👑","👧"] }
          ]
        }
      },
      conditional: {
        office: {
          simple: [
            { nl: "Ik zou graag eens tegen hem spelen.", en: "I would like to play against him sometime.", tags: ["hem"], visuals: ["🧑","👨","⚽"] },
            { nl: "Lars zou nooit iets spelen voor publiek.", en: "Lars would never play anything in front of an audience.", tags: ["iets"], visuals: ["👨","🎸","👥"] }
          ],
          natural: [
            { nl: "Ik zou vaker voetbal spelen, maar mijn knie is zwakker dan vroeger.", en: "I would play football more often, but my knee is weaker than before.", tags: ["maar","comparative"], visuals: ["🧑","⚽","🦵"] },
            { nl: "Lotte zou liever tennis spelen, omdat het rustiger is dan padel.", en: "Lotte would rather play tennis, because it is calmer than padel.", tags: ["omdat","comparative"], visuals: ["👩","🎾"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zou de hele dag met haar spelen.", en: "I would play with her all day.", tags: ["haar"], visuals: ["👦","👧","☀️"] },
            { nl: "Hanu zou iets anders spelen dan voetbal.", en: "Hanu would play something other than football.", tags: ["iets"], visuals: ["👦","🎲","⚽"] }
          ],
          natural: [
            { nl: "Wij zouden langer spelen, maar het wordt al donkerder in het park.", en: "We would play longer, but it is already getting darker in the park.", tags: ["maar","comparative"], visuals: ["👥","⏰","🌙","🌳"] },
            { nl: "Strea zou de prinses spelen, want zij heeft de mooiste jurk.", en: "Strea would play the princess, because she has the prettiest dress.", tags: ["want","comparative"], visuals: ["👧","👸","👗"] }
          ]
        }
      },
      imperative: {
        office: {
          simple: [
            { nl: "Speel vanavond eens met hem tafeltennis!", en: "Play table tennis with him tonight!", tags: ["hem"], visuals: ["⚽","🌙","👨","🏓"] },
            { nl: "Speel iets vrolijks op de teamdag!", en: "Play something cheerful on the team day!", tags: ["iets"], visuals: ["🎹","😄","🎉"] }
          ],
          natural: [
            { nl: "Speel de bal naar Lars, want hij staat dichter bij het doel.", en: "Pass the ball to Lars, because he is closer to the goal.", tags: ["want","comparative"], visuals: ["⚽","👨","🥅"] },
            { nl: "Speel wat rustiger, omdat het tafelvoetbal in de kantine al wankel is.", en: "Play a bit more calmly, because the table football in the canteen is already wobbly.", tags: ["omdat","comparative"], visuals: ["⚽","🍽️","😬"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Speel eens lief met haar, Krish!", en: "Play nicely with her, Krish!", tags: ["haar"], visuals: ["🎲","👧","👦"] },
            { nl: "Speel eens iets op je fluitje!", en: "Play something on your little flute!", tags: ["iets"], visuals: ["🎵","🪈"] }
          ],
          natural: [
            { nl: "Speel maar binnen, want het regent nu harder dan daarnet.", en: "Play inside, because it is raining harder now than just before.", tags: ["want","comparative"], visuals: ["🏠","🌧️"] },
            { nl: "Speel met de kleinste kinderen, omdat zij nog geen vriendjes hebben.", en: "Play with the youngest children, because they don't have any friends yet.", tags: ["omdat","comparative"], visuals: ["🎲","👶","🤝"] }
          ]
        }
      },
      passive_pres: {
        office: {
          simple: [
            { nl: "Er wordt iets gespeeld in de kantine.", en: "Something is being played in the canteen.", tags: ["iets"], visuals: ["🎮","🍽️"] },
            { nl: "De match wordt zonder hem gespeeld.", en: "The match is played without him.", tags: ["hem"], visuals: ["⚽"] }
          ],
          natural: [
            { nl: "Tafelvoetbal wordt vaker gespeeld dan pingpong, want de tafel staat dichter bij de koffie.", en: "Table football is played more often than ping-pong, because the table is closer to the coffee.", tags: ["want","comparative"], visuals: ["⚽","🏓","☕"] },
            { nl: "De finale wordt in Antwerpen gespeeld, omdat het stadion daar groter is.", en: "The final is played in Antwerp, because the stadium there is bigger.", tags: ["omdat","comparative"], visuals: ["🏆","🏙️","🏟️"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Het spel wordt door haar gespeeld.", en: "The game is played by her.", tags: ["haar"], visuals: ["🎲","👧"] },
            { nl: "Er wordt iets leuks gespeeld in de klas.", en: "Something fun is being played in class.", tags: ["iets"], visuals: ["🎲","🏫"] }
          ],
          natural: [
            { nl: "Verstoppertje wordt buiten gespeeld, want de tuin is groter dan de klas.", en: "Hide-and-seek is played outside, because the garden is bigger than the classroom.", tags: ["want","comparative"], visuals: ["🙈","🌳","🏫"] },
            { nl: "Het toneel wordt gespeeld, terwijl de jongste kinderen op de eerste rij zitten.", en: "The play is performed, while the youngest children sit in the front row.", tags: ["terwijl","comparative"], visuals: ["🎭","👶","🪑"] }
          ]
        }
      },
      passive_past: {
        office: {
          simple: [
            { nl: "De match werd zonder hem gespeeld.", en: "The match was played without him.", tags: ["hem"], visuals: ["⚽"] },
            { nl: "Er werd iets moois gespeeld op het feest.", en: "Something lovely was played at the party.", tags: ["iets"], visuals: ["🎹","🎉"] }
          ],
          natural: [
            { nl: "De wedstrijd werd later gespeeld, omdat het veld in Gent te nat was.", en: "The match was played later, because the pitch in Ghent was too wet.", tags: ["omdat","comparative"], visuals: ["⚽","⏰","🏙️","🌧️"] },
            { nl: "Het concert werd buiten gespeeld, maar binnen was de akoestiek beter geweest.", en: "The concert was played outside, but the acoustics would have been better inside.", tags: ["maar","comparative"], visuals: ["🎸","🌳","🏠"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Het liedje werd door hem gespeeld.", en: "The little song was played by him.", tags: ["hem"], visuals: ["🎵","👦"] },
            { nl: "Er werd niets gespeeld in de regen.", en: "Nothing was played in the rain.", tags: ["niets"], visuals: ["🌧️"] }
          ],
          natural: [
            { nl: "Het toneel werd twee keer gespeeld, want er kwamen meer ouders dan verwacht.", en: "The play was performed twice, because more parents came than expected.", tags: ["want","comparative"], visuals: ["🎭","2️⃣","👥"] },
            { nl: "Er werd voetbal gespeeld, dus de speelplaats was drukker dan ooit.", en: "Football was played, so the playground was busier than ever.", tags: ["dus","comparative"], visuals: ["⚽","🏫","👥"] }
          ]
        }
      }
    }
  },
  // ============================== GEBRUIKEN ==============================
  // Participle = "gebruikt" (prefix ge- already present, no extra ge-).
  {
    cat: "Learning & Doing", en: "to use", nl: "gebruiken", emoji: "🔧",
    ik: "gebruik", jij: "gebruikt", hij: "gebruikt", pastIk: "gebruikte", pastRest: "gebruikten",
    participle: "gebruikt", aux: "hebben", pp: "wordt gebruikt", pp2: "werd gebruikt",
    sentences: {
      infinitive: {
        office: {
          simple: [
            { nl: "Wij gebruiken iets nieuws voor de planning.", en: "We use something new for the planning.", tags: ["iets"], visuals: ["👥","🆕","📋"] },
            { nl: "Zij gebruiken hem als contactpersoon voor klanten.", en: "They use him as the contact person for clients.", tags: ["hem"], visuals: ["👥","👨","📞","👥"] }
          ],
          natural: [
            { nl: "Wij gebruiken Teams, want dat werkt beter dan e-mail voor snelle vragen.", en: "We use Teams, because it works better than email for quick questions.", tags: ["want","comparative"], visuals: ["👥","💬","📧","⚡"] },
            { nl: "Zij gebruiken de grootste zaal, omdat het hele team uit Brussel komt.", en: "They use the biggest room, because the whole team from Brussels is coming.", tags: ["omdat","comparative"], visuals: ["👥","🏢","🏙️"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij gebruiken iets om mee te knutselen.", en: "We use something to do crafts with.", tags: ["iets"], visuals: ["👥","✂️"] },
            { nl: "Krish en Strea gebruiken niets van mama.", en: "Krish and Strea use nothing of mum's.", tags: ["niets"], visuals: ["👦","👧","👩"] }
          ],
          natural: [
            { nl: "Zij gebruiken stiften, want die kleuren veel feller dan potloden.", en: "They use felt-tip pens, because they colour much brighter than pencils.", tags: ["want","comparative"], visuals: ["👥","🖍️","✏️"] },
            { nl: "Wij gebruiken de grootste emmer, omdat het zandkasteel enorm moet worden.", en: "We use the biggest bucket, because the sandcastle has to be enormous.", tags: ["omdat","comparative"], visuals: ["👥","🪣","🏰"] }
          ]
        }
      },
      ik_pres: {
        office: {
          simple: [
            { nl: "Ik gebruik iets anders dan Excel.", en: "I use something other than Excel.", tags: ["iets"], visuals: ["🧑","🔄","📊"] },
            { nl: "Ik gebruik hem als voorbeeld voor Thomas.", en: "I use him as an example for Thomas.", tags: ["hem"], visuals: ["🧑","👨","⭐","👨"] }
          ],
          natural: [
            { nl: "Ik gebruik de trein, omdat die sneller is dan de auto naar Brussel.", en: "I use the train, because it is faster than the car to Brussels.", tags: ["omdat","comparative"], visuals: ["🧑","🚆","🚗","🏙️"] },
            { nl: "Ik gebruik twee schermen, want zo werk ik veel efficiënter.", en: "I use two screens, because that way I work much more efficiently.", tags: ["want","comparative"], visuals: ["🧑","🖥️","🖥️","⚡"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik gebruik iets om de bal op te pompen.", en: "I use something to pump up the ball.", tags: ["iets"], visuals: ["👦","⚽","💨"] },
            { nl: "Ik gebruik niets zonder het te vragen.", en: "I use nothing without asking.", tags: ["niets"], visuals: ["👦","❓"] }
          ],
          natural: [
            { nl: "Ik gebruik de grootste borstel, want de muur is breder dan ik dacht.", en: "I use the biggest brush, because the wall is wider than I thought.", tags: ["want","comparative"], visuals: ["👦","🖌️","🧱"] },
            { nl: "Ik gebruik mijn fiets, terwijl Strea de snellere step neemt.", en: "I use my bike, while Strea takes the faster scooter.", tags: ["terwijl","comparative"], visuals: ["👦","🚲","👧","🛴"] }
          ]
        }
      },
      jij_pres: {
        office: {
          simple: [
            { nl: "Gebruik jij iets anders voor je mails?", en: "Do you use something else for your emails?", tags: ["iets"], visuals: ["👤","🔄","📧","❓"] },
            { nl: "Jij gebruikt hem toch als back-up?", en: "You use him as back-up, right?", tags: ["hem","toch"], visuals: ["👤","👨","🔄","❓"] }
          ],
          natural: [
            { nl: "Gebruik jij de nieuwe laptop, want de oude was veel trager?", en: "Are you using the new laptop, since the old one was much slower?", tags: ["want","comparative"], visuals: ["👤","💻","🐢","❓"] },
            { nl: "Jij gebruikt kortere zinnen, dus de klant begrijpt je mails beter.", en: "You use shorter sentences, so the client understands your emails better.", tags: ["dus","comparative"], visuals: ["👤","✂️","👤","📧"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Gebruik jij iets om te tekenen?", en: "Do you use something to draw with?", tags: ["iets"], visuals: ["👤","✏️","❓"] },
            { nl: "Jij gebruikt niets van de knutselkast.", en: "You use nothing from the craft cupboard.", tags: ["niets"], visuals: ["👤","✂️"] }
          ],
          natural: [
            { nl: "Gebruik jij de rode verf, omdat die mooier is dan de blauwe?", en: "Are you using the red paint, because it is prettier than the blue?", tags: ["omdat","comparative"], visuals: ["👤","🎨","🔴","🔵","❓"] },
            { nl: "Jij gebruikt de grootste schop, maar Hanu graaft toch sneller.", en: "You use the biggest spade, but Hanu still digs faster.", tags: ["maar","toch","comparative"], visuals: ["👤","⛏️","👦","⚡"] }
          ]
        }
      },
      hij_pres: {
        office: {
          simple: [
            { nl: "Lars gebruikt iets nieuws om te testen.", en: "Lars uses something new for testing.", tags: ["iets"], visuals: ["👨","🆕","🧪"] },
            { nl: "Lotte gebruikt hem als vertaler bij klanten.", en: "Lotte uses him as a translator with clients.", tags: ["hem"], visuals: ["👩","👨","🌐","👥"] }
          ],
          natural: [
            { nl: "Thomas gebruikt een AI-tool, maar Lars controleert de code strenger dan nodig.", en: "Thomas uses an AI tool, but Lars checks the code more strictly than necessary.", tags: ["maar","comparative"], visuals: ["👨","🤖","👨","💻"] },
            { nl: "Lotte gebruikt de fiets, omdat dat in Gent sneller is dan de auto.", en: "Lotte uses the bike, because in Ghent that is faster than the car.", tags: ["omdat","comparative"], visuals: ["👩","🚲","🏙️","🚗"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Hanu gebruikt iets zwaars als anker.", en: "Hanu uses something heavy as an anchor.", tags: ["iets"], visuals: ["👦","⚓"] },
            { nl: "Strea gebruikt niets van de juf.", en: "Strea uses nothing of the teacher's.", tags: ["niets"], visuals: ["👧","👩‍🏫"] }
          ],
          natural: [
            { nl: "Krish gebruikt een vergrootglas, want de mieren zijn kleiner dan hij dacht.", en: "Krish uses a magnifying glass, because the ants are smaller than he thought.", tags: ["want","comparative"], visuals: ["👦","🔍","🐜"] },
            { nl: "Hanu gebruikt de zwaarste hamer, terwijl Strea de spijkers vasthoudt.", en: "Hanu uses the heaviest hammer, while Strea holds the nails.", tags: ["terwijl","comparative"], visuals: ["👦","🔨","👧","📌"] }
          ]
        }
      },
      ik_past: {
        office: {
          simple: [
            { nl: "Ik gebruikte iets uit het oude project.", en: "I used something from the old project.", tags: ["iets"], visuals: ["🧑","📚"] },
            { nl: "Ik gebruikte hem als referentie voor de job.", en: "I used him as a reference for the job.", tags: ["hem"], visuals: ["🧑","👨","📄","💼"] }
          ],
          natural: [
            { nl: "Ik gebruikte de oude laptop, want de nieuwe was nog trager.", en: "I used the old laptop, because the new one was even slower.", tags: ["want","comparative"], visuals: ["🧑","💻","🐢"] },
            { nl: "Ik gebruikte een kortere presentatie, omdat de klant weinig tijd had.", en: "I used a shorter presentation, because the client had little time.", tags: ["omdat","comparative"], visuals: ["🧑","📊","⏰"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik gebruikte iets om de vlieger te maken.", en: "I used something to make the kite.", tags: ["iets"], visuals: ["👦","🪁"] },
            { nl: "Ik gebruikte niets van het snoepgeld.", en: "I used none of the sweet money.", tags: ["niets"], visuals: ["👦","🪙"] }
          ],
          natural: [
            { nl: "Ik gebruikte de langste stok, want de bal lag ver in de sloot.", en: "I used the longest stick, because the ball was far into the ditch.", tags: ["want","comparative"], visuals: ["👦","🪵","⚽","🌊"] },
            { nl: "Ik gebruikte meer lijm, omdat het papier dikker was dan gisteren.", en: "I used more glue, because the paper was thicker than yesterday.", tags: ["omdat","comparative"], visuals: ["👦","🧴","📄"] }
          ]
        }
      },
      rest_past: {
        office: {
          simple: [
            { nl: "Wij gebruikten iets anders voor de demo.", en: "We used something else for the demo.", tags: ["iets"], visuals: ["👥","🔄","💻"] },
            { nl: "Zij gebruikten hem als tolk in Brussel.", en: "They used him as an interpreter in Brussels.", tags: ["hem"], visuals: ["👥","👨","🌐","🏙️"] }
          ],
          natural: [
            { nl: "Wij gebruikten de grootste zaal, maar er kwamen minder mensen dan verwacht.", en: "We used the biggest room, but fewer people came than expected.", tags: ["maar","comparative"], visuals: ["👥","🏢","👥"] },
            { nl: "Lars en Thomas gebruikten Python, want het werkt sneller dan de oude scripts.", en: "Lars and Thomas used Python, because it works faster than the old scripts.", tags: ["want","comparative"], visuals: ["👨","👨","🐍","⚡"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Wij gebruikten iets om de tent op te zetten.", en: "We used something to put up the tent.", tags: ["iets"], visuals: ["👥","⛺"] },
            { nl: "Krish en Hanu gebruikten niets van de doos.", en: "Krish and Hanu used nothing from the box.", tags: ["niets"], visuals: ["👦","👦","📦"] }
          ],
          natural: [
            { nl: "Zij gebruikten zaklampen, want het bos was donkerder dan gedacht.", en: "They used torches, because the forest was darker than they thought.", tags: ["want","comparative"], visuals: ["👥","🔦","🌲"] },
            { nl: "Jullie gebruikten meer verf, dus de tekening werd kleurrijker dan de vorige.", en: "You all used more paint, so the drawing became more colourful than the last one.", tags: ["dus","comparative"], visuals: ["👥","🎨","🌈"] }
          ]
        }
      },
      participle: {
        office: {
          simple: [
            { nl: "Wij hebben iets nieuws gebruikt voor de demo.", en: "We have used something new for the demo.", tags: ["iets"], visuals: ["👥","🆕","💻"] },
            { nl: "Zij hebben hem als voorbeeld gebruikt.", en: "They have used him as an example.", tags: ["hem"], visuals: ["👥","👨","⭐"] }
          ],
          natural: [
            { nl: "De gebruikte laptops zijn goedkoper, dus Thomas koopt er drie voor de stagiairs.", en: "The used laptops are cheaper, so Thomas is buying three for the interns.", tags: ["dus","comparative"], visuals: ["💻","💶","👨"] },
            { nl: "Lars en Lotte hebben de nieuwste software gebruikt, omdat de klant dat vroeg.", en: "Lars and Lotte have used the newest software, because the client asked for it.", tags: ["omdat","comparative"], visuals: ["👨","👩","💿","👤"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Jullie hebben niets van de lijm gebruikt.", en: "You all have used none of the glue.", tags: ["niets"], visuals: ["👥","🧴"] },
            { nl: "Wij hebben iets uit de natuur gebruikt.", en: "We have used something from nature.", tags: ["iets"], visuals: ["👥","🍂","🌳"] }
          ],
          natural: [
            { nl: "De gebruikte fiets is groter dan mijn oude, maar hij rijdt even goed.", en: "The second-hand bike is bigger than my old one, but it rides just as well.", tags: ["maar","comparative"], visuals: ["🚲","📏","👍"] },
            { nl: "Krish en Strea hebben de grootste doos gebruikt, want hun kasteel moest hoog worden.", en: "Krish and Strea have used the biggest box, because their castle had to be tall.", tags: ["want","comparative"], visuals: ["👦","👧","📦","🏰"] }
          ]
        }
      },
      perfect: {
        office: {
          simple: [
            { nl: "Ik heb iets van het internet gebruikt.", en: "I have used something from the internet.", tags: ["iets"], visuals: ["🧑","🌐"] },
            { nl: "Lotte heeft hem als voorbeeld gebruikt.", en: "Lotte has used him as an example.", tags: ["hem"], visuals: ["👩","👨","⭐"] }
          ],
          natural: [
            { nl: "Thomas heeft een eenvoudigere oplossing gebruikt, want de eerste was te ingewikkeld.", en: "Thomas has used a simpler solution, because the first was too complicated.", tags: ["want","comparative"], visuals: ["👨","💡","🤯"] },
            { nl: "Heb jij de nieuwe printer gebruikt, omdat de oude trager werkt?", en: "Did you use the new printer, because the old one works more slowly?", tags: ["omdat","comparative"], visuals: ["👤","🖨️","🐢","❓"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik heb niets van de verf gebruikt.", en: "I have used none of the paint.", tags: ["niets"], visuals: ["👦","🎨"] },
            { nl: "Strea heeft iets uit de tuin gebruikt.", en: "Strea has used something from the garden.", tags: ["iets"], visuals: ["👧","🌸","🌳"] }
          ],
          natural: [
            { nl: "Hanu heeft de sterkste touwen gebruikt, want de schommel moet veilig zijn.", en: "Hanu has used the strongest ropes, because the swing has to be safe.", tags: ["want","comparative"], visuals: ["👦","🪢","🛝"] },
            { nl: "Heb jij meer lijm gebruikt, omdat je tekening dikker is dan de mijne?", en: "Did you use more glue, because your drawing is thicker than mine?", tags: ["omdat","comparative"], visuals: ["👤","🧴","🎨","❓"] }
          ]
        }
      },
      pluperfect: {
        office: {
          simple: [
            { nl: "Ik had iets anders gebruikt voor de test.", en: "I had used something else for the test.", tags: ["iets"], visuals: ["🧑","🔄","🧪"] },
            { nl: "Lars had hem als tolk gebruikt.", en: "Lars had used him as an interpreter.", tags: ["hem"], visuals: ["👨","👨","🌐"] }
          ],
          natural: [
            { nl: "Wij hadden de goedkoopste software gebruikt, maar die crashte elke dag.", en: "We had used the cheapest software, but it crashed every day.", tags: ["maar","comparative"], visuals: ["👥","💿","💥"] },
            { nl: "Lotte had een groter lettertype gebruikt, dus de slides waren duidelijker.", en: "Lotte had used a bigger font, so the slides were clearer.", tags: ["dus","comparative"], visuals: ["👩","🔠","📊"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik had niets van het zand gebruikt.", en: "I had used none of the sand.", tags: ["niets"], visuals: ["👦","🏖️"] },
            { nl: "Krish had iets uit de schuur gebruikt.", en: "Krish had used something from the shed.", tags: ["iets"], visuals: ["👦","🏚️"] }
          ],
          natural: [
            { nl: "Strea had het fijnste potlood gebruikt, dus haar tekening was netter dan ooit.", en: "Strea had used the finest pencil, so her drawing was neater than ever.", tags: ["dus","comparative"], visuals: ["👧","✏️","🎨"] },
            { nl: "Wij hadden meer zand gebruikt, want het kasteel moest hoger dan vorig jaar.", en: "We had used more sand, because the castle had to be higher than last year.", tags: ["want","comparative"], visuals: ["👥","🏖️","🏰"] }
          ]
        }
      },
      future: {
        office: {
          simple: [
            { nl: "Ik zal iets nieuws gebruiken voor het rapport.", en: "I will use something new for the report.", tags: ["iets"], visuals: ["🧑","🆕","📄"] },
            { nl: "Lotte zal hem als contactpersoon gebruiken.", en: "Lotte will use him as a contact person.", tags: ["hem"], visuals: ["👩","👨","📞"] }
          ],
          natural: [
            { nl: "Wij zullen de nieuwe tool gebruiken, want hij is sneller dan de oude.", en: "We will use the new tool, because it is faster than the old one.", tags: ["want","comparative"], visuals: ["👥","🛠️","⚡"] },
            { nl: "Thomas zal de trein gebruiken, omdat parkeren in Antwerpen duurder wordt.", en: "Thomas will use the train, because parking in Antwerp is getting more expensive.", tags: ["omdat","comparative"], visuals: ["👨","🚆","🅿️","🏙️"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zal niets van jouw snoep gebruiken.", en: "I will use none of your sweets.", tags: ["niets"], visuals: ["👦","🍬"] },
            { nl: "Hanu zal iets zwaars als gewicht gebruiken.", en: "Hanu will use something heavy as a weight.", tags: ["iets"], visuals: ["👦","🏋️"] }
          ],
          natural: [
            { nl: "Wij zullen de grootste doos gebruiken, maar Hanu moet hem dragen.", en: "We will use the biggest box, but Hanu has to carry it.", tags: ["maar","comparative","hem"], visuals: ["👥","📦","👦","💪"] },
            { nl: "Strea zal stiften gebruiken, omdat die mooier kleuren dan krijt.", en: "Strea will use felt-tip pens, because they colour more nicely than chalk.", tags: ["omdat","comparative"], visuals: ["👧","🖍️"] }
          ]
        }
      },
      conditional: {
        office: {
          simple: [
            { nl: "Ik zou iets anders gebruiken dan PowerPoint.", en: "I would use something other than PowerPoint.", tags: ["iets"], visuals: ["🧑","🔄","📊"] },
            { nl: "Lars zou hem nooit als tester gebruiken.", en: "Lars would never use him as a tester.", tags: ["hem"], visuals: ["👨","👨","🧪"] }
          ],
          natural: [
            { nl: "Ik zou de fiets vaker gebruiken, maar de weg naar kantoor is gevaarlijker geworden.", en: "I would use the bike more often, but the road to the office has become more dangerous.", tags: ["maar","comparative"], visuals: ["🧑","🚲","🏢","⚠️"] },
            { nl: "Lotte zou een kleinere zaal gebruiken, want er komen minder mensen dan gedacht.", en: "Lotte would use a smaller room, because fewer people are coming than expected.", tags: ["want","comparative"], visuals: ["👩","🏢","👥"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Ik zou iets anders gebruiken als bal.", en: "I would use something else as a ball.", tags: ["iets"], visuals: ["👦","🔄","⚽"] },
            { nl: "Krish zou niets zonder vragen gebruiken.", en: "Krish would use nothing without asking.", tags: ["niets"], visuals: ["👦","❓"] }
          ],
          natural: [
            { nl: "Hanu zou de dikste tak gebruiken, omdat die het sterkst is.", en: "Hanu would use the thickest branch, because it is the strongest.", tags: ["omdat","comparative"], visuals: ["👦","🌿","💪"] },
            { nl: "Wij zouden meer glitters gebruiken, maar de juf vindt dat te rommelig.", en: "We would use more glitter, but the teacher finds that too messy.", tags: ["maar","comparative"], visuals: ["👥","✨","👩‍🏫"] }
          ]
        }
      },
      imperative: {
        office: {
          simple: [
            { nl: "Gebruik iets eenvoudigs voor de demo!", en: "Use something simple for the demo!", tags: ["iets"], visuals: ["🔧","👍","💻"] },
            { nl: "Gebruik hem als contactpersoon in Brussel.", en: "Use him as the contact person in Brussels.", tags: ["hem"], visuals: ["🔧","👨","📞","🏙️"] }
          ],
          natural: [
            { nl: "Gebruik de nieuwe template, want die ziet er professioneler uit dan de oude.", en: "Use the new template, because it looks more professional than the old one.", tags: ["want","comparative"], visuals: ["🔧","📄","✨"] },
            { nl: "Gebruik kortere zinnen, omdat de klant geen Nederlands als moedertaal heeft.", en: "Use shorter sentences, because Dutch is not the client's native language.", tags: ["omdat","comparative"], visuals: ["🔧","✂️","👤"] }
          ]
        },
        kids: {
          simple: [
            { nl: "Gebruik niets zonder het te vragen!", en: "Don't use anything without asking!", tags: ["niets"], visuals: ["🔧","❓"] },
            { nl: "Gebruik iets zachts als kussen, Hanu!", en: "Use something soft as a pillow, Hanu!", tags: ["iets"], visuals: ["🔧","☁️","👦"] }
          ],
          natural: [
            { nl: "Gebruik de dikste stiften, want dan zie je de letters beter.", en: "Use the thickest felt-tips, because then you see the letters better.", tags: ["want","comparative"], visuals: ["🔧","🖍️","🔤"] },
            { nl: "Gebruik de kleinste schep, omdat de zandbak niet zo groot is.", en: "Use the smallest scoop, because the sandpit isn't that big.", tags: ["omdat","comparative"], visuals: ["🔧","🥄","🏖️"] }
          ]
        }
      },
      passive_pres: {
        office: {
          simple: [
            { nl: "Er wordt iets nieuws gebruikt in de cloud.", en: "Something new is being used in the cloud.", tags: ["iets"], visuals: ["🆕","☁️"] },
            { nl: "Die laptop wordt alleen door hem gebruikt.", en: "That laptop is only used by him.", tags: ["hem"], visuals: ["💻","👨"] }
          ],
          natural: [
            { nl: "Teams wordt vaker gebruikt dan e-mail, omdat het sneller werkt.", en: "Teams is used more often than email, because it works faster.", tags: ["omdat","comparative"], visuals: ["💬","📧","⚡"] },
            { nl: "De grootste zaal wordt gebruikt voor de demo, want er komen veel klanten.", en: "The biggest room is used for the demo, because many clients are coming.", tags: ["want","comparative"], visuals: ["🏢","💻","👥"] }
          ]
        },
        kids: {
          simple: [
            { nl: "De schaar wordt door haar gebruikt.", en: "The scissors are being used by her.", tags: ["haar"], visuals: ["✂️","👧"] },
            { nl: "Er wordt niets van de taart gebruikt.", en: "None of the cake is used.", tags: ["niets"], visuals: ["🍰"] }
          ],
          natural: [
            { nl: "De stiften worden vaker gebruikt, want ze kleuren feller dan potloden.", en: "The felt-tips are used more often, because they colour brighter than pencils.", tags: ["want","comparative"], visuals: ["🖍️","✏️"] },
            { nl: "De turnzaal wordt gebruikt, terwijl de speelplaats natter is dan een zwembad.", en: "The gym is used, while the playground is wetter than a swimming pool.", tags: ["terwijl","comparative"], visuals: ["🤸","🏫","💦"] }
          ]
        }
      },
      passive_past: {
        office: {
          simple: [
            { nl: "Er werd iets verkeerds gebruikt in de code.", en: "Something wrong was used in the code.", tags: ["iets"], visuals: ["💻","🐞"] },
            { nl: "De printer werd door niemand gebruikt.", en: "The printer was used by nobody.", tags: ["niemand"], visuals: ["🖨️"] }
          ],
          natural: [
            { nl: "De oude server werd langer gebruikt, omdat de nieuwe nog niet klaar was.", en: "The old server was used for longer, because the new one wasn't ready yet.", tags: ["omdat","comparative"], visuals: ["🖥️","⏰","🆕"] },
            { nl: "De trein werd vaker gebruikt, maar de auto bleef populairder bij Lars.", en: "The train was used more often, but the car stayed more popular with Lars.", tags: ["maar","comparative"], visuals: ["🚆","🚗","👨"] }
          ]
        },
        kids: {
          simple: [
            { nl: "De lijm werd door hem gebruikt.", en: "The glue was used by him.", tags: ["hem"], visuals: ["🧴","👦"] },
            { nl: "Er werd niets van het papier gebruikt.", en: "None of the paper was used.", tags: ["niets"], visuals: ["📄"] }
          ],
          natural: [
            { nl: "De zaklamp werd gebruikt, want de tent was donkerder dan gedacht.", en: "The torch was used, because the tent was darker than expected.", tags: ["want","comparative"], visuals: ["🔦","⛺"] },
            { nl: "Meer verf werd gebruikt, dus de muur werd kleurrijker dan ooit.", en: "More paint was used, so the wall became more colourful than ever.", tags: ["dus","comparative"], visuals: ["🎨","🧱","🌈"] }
          ]
        }
      }
    }
  }
]);
