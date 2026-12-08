(() => {
  "use strict";

  const VALUES = [100, 200, 300, 400, 500];
  const STORAGE_KEY = "preply_mattia_jeopardy_state_v4";

  const PRESET_DECKS = {
    mattia_lesson05: {
      name: "Lesson 05 Today: Master Recap & Dec 6 Upgrades",
      categories: [
        {
          title: "Dec 6 Retest (Fix It!)",
          clues: [
            {
              clue: "Fix the purpose verb:\n\"Tomorrow I'll go to the market FOR BUY a present!\"",
              answer: "\"Tomorrow I'll go to the market TO BUY a present!\"\n(Purpose = TO + base verb, never 'for + verb'!)",
              italian: "Per esprimere lo scopo ('per fare qualcosa'), usa sempre TO + verbo base ('to buy')."
            },
            {
              clue: "Fix the Italian food rule:\n\"Never BROKE the spaghetti when you put it in the water FOR COOK!\"",
              answer: "\"Never BREAK (or Don't BREAK) the spaghetti when you put it in the water TO COOK!\"",
              italian: "Dopo don't / never usa V1 ('break'), più 'to cook' per lo scopo."
            },
            {
              clue: "Fix the preposition Trap:\n\"If I changed my job, I would try TO ENTRY IN automotive.\"",
              answer: "\"If I changed my job, I would probably ENTER the automotive industry.\"\n(No 'in' or 'to' after 'enter'!)",
              italian: "Il verbo 'enter' non vuole MAI 'in' o 'to': 'enter the automotive industry'."
            },
            {
              clue: "Fix both Italian false friends:\n\"FOR THIS MOTIVATION, we visited the PRINCIPAL cities in Greece.\"",
              answer: "\"FOR THIS REASON, we visited the MAIN cities (or POPULAR TOURIST SPOTS) in Greece.\"",
              italian: "'Per questa motivazione' = for this reason • 'principali' = main / popular tourist spots."
            },
            {
              clue: "Fix both past verbs:\n\"In 2024 Inter WIN the Cup, though Mercedes WON'T CAME to Oxford in 2020.\"",
              answer: "\"In 2024 Inter WON the Cup, though Mercedes DIDN'T COME to Oxford in 2020.\"",
              italian: "Passato affermativo = V2 ('won'); passato negativo = 'didn't + V1' ('didn't come')."
            }
          ]
        },
        {
          title: "Past vs. Pres. Perfect",
          clues: [
            {
              clue: "Complete the Christmas check:\n\"Christmas is in two weeks, and I _____ (not / buy) any presents yet!\"",
              answer: "\"...and I HAVEN'T BOUGHT any presents YET!\"\n(Open time window up to now + 'yet' = Present Perfect.)",
              italian: "Finestra temporale ancora aperta + 'yet' → 'haven't bought'."
            },
            {
              clue: "Choose the right form:\n\"I (am living / have lived) in Verona since I was born.\"",
              answer: "\"I HAVE LIVED in Verona since I was born.\"",
              italian: "Con 'since' e 'for' (dal passato fino ad oggi) usa il Present Perfect."
            },
            {
              clue: "Fix the extra word:\n\"I have visited London FOR once.\"",
              answer: "\"I have visited London ONCE.\" (Never put 'for' before once / twice!)",
              italian: "Mai usare 'for' davanti a once, twice, three times."
            },
            {
              clue: "Complete the drawer question:\n\"I bought two new T-shirts this year, though I _____ (not / wear) them yet.\"",
              answer: "\"...though I HAVEN'T WORN them yet!\" (wear – wore – worn)",
              italian: "Participio passato di wear: wear – wore – worn → 'haven't worn'."
            },
            {
              clue: "Explain the difference:\n1) \"I didn't visit Big Ben inside.\"\n2) \"I haven't visited Tokyo yet.\"",
              answer: "1 = About your finished school trip to London (Past Simple)\n2 = In your life up to today — still open for the future! (Present Perfect)",
              italian: "1 = Viaggio passato concluso; 2 = Esperienza nella vita fino ad oggi (ancora aperta!)."
            }
          ]
        },
        {
          title: "The 4 Future Tools",
          clues: [
            {
              clue: "Official train timetable:\n\"Our train from Verona to Milan _____ (leave) at 09:20 tomorrow.\"",
              answer: "\"Our train LEAVES at 09:20 tomorrow.\" (Present Simple for timetables!)",
              italian: "Per orari ufficiali di treni, voli e partite usa il Present Simple ('leaves')."
            },
            {
              clue: "Make it negative:\n\"Tomorrow is Wednesday, so I _____ (not / going to) sleep in!\"",
              answer: "\"...so I'M NOT GOING TO sleep in!\" (Just add 'not' after am/is/are — no 'don't'!)",
              italian: "Negativa di be going to: am not / isn't / aren't going to."
            },
            {
              clue: "Visible sensor evidence right now:\n\"Look at the acceleration graph! The safety alarm _____ (go off)!\"",
              answer: "\"The safety alarm IS GOING TO GO OFF!\" (Evidence right in front of your eyes!)",
              italian: "Previsione basata su dati o prove visibili ora → 'is going to'."
            },
            {
              clue: "Future Time Clause (Magnet Rule!):\n\"As soon as we _____ (finish) the yard test, we _____ (ship) the ride to England.\"",
              answer: "\"As soon as we FINISH the yard test, we WILL SHIP the ride to England.\"",
              italian: "Mai mettere 'will' dopo when / as soon as / until → Present Simple ('finish')!"
            },
            {
              clue: "Compare these 2 plans:\n1) \"Tonight at 8, I'm having dinner with Luca.\"\n2) \"This week, I'm going to buy my parents' gift.\"",
              answer: "1 = Fixed calendar arrangement (time & friend set)\n2 = Personal intention decided in your head",
              italian: "1 = Appuntamento già fissato in agenda; 2 = Intenzione personale già decisa."
            }
          ]
        },
        {
          title: "Continuous & If Clauses",
          clues: [
            {
              clue: "Stative vs. Action check:\n\"Right now we (are restyling / restyle) Mario Kart — (do you understand / are you understanding)?\"",
              answer: "\"Right now we ARE RESTYLING Mario Kart — DO YOU UNDERSTAND?\"",
              italian: "'Restyle' = azione in corso (-ing); 'understand' = verbo stativo (Present Simple)."
            },
            {
              clue: "First Conditional negative:\n\"If the attraction _____ (not / pass) inspection, it won't open in April.\"",
              answer: "\"If the attraction DOESN'T PASS inspection, it won't open in April.\"",
              italian: "Terza persona singolare ('the attraction' = it) → 'doesn't pass'."
            },
            {
              clue: "Rewrite with UNLESS:\n\"If we don't lower the pressure, the G-force will be too high.\"",
              answer: "\"UNLESS we lower the pressure, the G-force will be too high.\" (No 'don't' after unless!)",
              italian: "'Unless' significa già 'se non' → verbo positivo subito dopo!"
            },
            {
              clue: "Second Conditional Offer:\n\"If Universal Studios _____ (ask) you to live in Oxford for 6 months, what would you say?\"",
              answer: "\"If Universal Studios ASKED me to live in Oxford, I would...\"",
              italian: "Tipo 2 (ipotesi immaginaria): If + Past Simple ('asked'), would + V1."
            },
            {
              clue: "Third Conditional (University History):\n\"If I _____ (not / study) engineering, I _____ (choose) another career.\"",
              answer: "\"If I HADN'T STUDIED engineering, I WOULD HAVE CHOSEN another career.\"",
              italian: "Tipo 3 (passato alternativo): If + had + V3, would have + V3 ('chosen')."
            }
          ]
        },
        {
          title: "Christmas, F1 & UK Vocab",
          clues: [
            {
              clue: "What do British people call 'vin brûlé' at a Christmas market?",
              answer: "MULLED WINE (or the German word, Glühwein)!",
              italian: "Vin brûlé = mulled wine!"
            },
            {
              clue: "When Inter won Serie A in Milan, you watched two big celebrations:\n1) la premiazione = ?\n2) la sfilata vittoria = ?",
              answer: "1) The AWARD CEREMONY (lifting the trophy/cup)\n2) The VICTORY PARADE!",
              italian: "Premiazione = award ceremony • Sfilata della vittoria = victory parade."
            },
            {
              clue: "Use ELABORATE ON correctly in an English sentence!",
              answer: "e.g., \"Can you ELABORATE ON what happened at the factory?\"\n(= explain a story or idea in fuller detail!)",
              italian: "'Elaborate on' = spiegare più nel dettaglio (NON elaborare i dati!)."
            },
            {
              clue: "What does 'sleep in' mean — and what does 'stay in a drawer' mean?",
              answer: "'Sleep in' = sleep late on a holiday morning!\n'Stay in a drawer' = something you bought and never use!",
              italian: "'Sleep in' = dormire fino a tardi • 'Stay in a drawer' = restare chiuso in un cassetto."
            },
            {
              clue: "What is the British idiom with 'pigs' for something 100% impossible?",
              answer: "\"When pigs fly!\" (or \"Pigs might fly!\")",
              italian: "'Quando gli asini voleranno!' = qualcosa di impossibile."
            }
          ]
        }
      ],
      final: {
        category: "5-PILLAR ROADMAP CHAMPION",
        clue: "Speak for 60 seconds combining ALL 5 PILLARS:\n1) Something you DID during your 4-day holiday (Past Simple)\n2) Something you HAVEN'T DONE YET before Christmas (Present Perfect)\n3) A ride you ARE WORKING ON right now (Present Continuous)\n4) What you ARE GOING TO DO tomorrow at work (Future)\n5) What you WOULD DO if Ferrari F1 called you tomorrow! (Type 2)",
        answer: "100% of Mattia's Day-1 Grammar Roadmap conquered!",
        italian: "Tutti e 5 i pilastri della tua roadmap usati insieme in conversazione reale!"
      }
    },

    mattia_lesson04: {
      name: "Lesson 04: If Clauses & The Future",
      categories: [
        {
          title: "If Clauses",
          clues: [
            {
              clue: "Complete the sentence:\n\"If it _____ (rain) tomorrow, I will stay at home.\"",
              answer: "\"If it RAINS tomorrow, I will stay at home.\"\n(Never use 'will' in the 'if' part.)",
              italian: "Tipo 1 (futuro reale): dopo 'if' usa il Present Simple ('rains'), mai 'will rain'."
            },
            {
              clue: "Choose the correct word:\n\"If I (am / were) you, I would visit Verona.\"",
              answer: "\"If I WERE you, I would visit Verona.\"",
              italian: "Per dare un consiglio usa sempre 'If I WERE you' ('Se fossi in te')."
            },
            {
              clue: "Complete the imaginary sentence (Type 2):\n\"If I _____ (win) the lottery, I would buy a big house.\"",
              answer: "\"If I WON the lottery, I would buy a big house.\"",
              italian: "Tipo 2 (immaginazione): If + Past Simple ('won'), would + verbo base."
            },
            {
              clue: "Complete the past sentence (Type 3):\n\"If I hadn't gone to Paris, the ride wouldn't have _____ (pass) the test.\"",
              answer: "\"...the ride wouldn't have PASSED the test.\"",
              italian: "Tipo 3 (cambiare il passato): If + had + V3, would have + V3 ('passed')."
            },
            {
              clue: "What is the difference?\n1) \"If I go to America, I will visit New York.\"\n2) \"If I went to America, I would visit New York.\"",
              answer: "1 = Real future possibility (50/50)\n2 = Just imagining / dreaming",
              italian: "La frase 1 è una possibilità reale; la frase 2 è solo un sogno/ipotesi."
            }
          ]
        },
        {
          title: "Irregular Verbs",
          clues: [
            {
              clue: "Fix the verb:\n\"If I bend this pen, it will BROKE.\"",
              answer: "\"If I bend this pen, it will BREAK.\"\n(After 'will', always use the base verb.)",
              italian: "Dopo 'will' va sempre il verbo base: break (rompere)."
            },
            {
              clue: "Say the 3 forms of SPEAK:\nspeak – _____ – _____",
              answer: "speak – spoke – spoken",
              italian: "parlare: speak – spoke – spoken"
            },
            {
              clue: "Say the 3 forms of CHOOSE:\nchoose – _____ – _____",
              answer: "choose – chose – chosen",
              italian: "scegliere: choose – chose – chosen"
            },
            {
              clue: "Say the 3 forms of BUY:\nbuy – _____ – _____",
              answer: "buy – bought – bought",
              italian: "comprare: buy – bought – bought"
            },
            {
              clue: "Choose BEEN or GONE:\n\"My colleague is still in France now. He has _____ to Paris.\"",
              answer: "\"He has GONE to Paris.\"\n('Gone' = still there; 'Been' = already came back.)",
              italian: "'Has gone' = è ancora là; 'Has been' = è andato ed è già tornato."
            }
          ]
        },
        {
          title: "Fix the Mistake",
          clues: [
            {
              clue: "Fix the mistake:\n\"If the ride DON'T pass the test, it won't open.\"",
              answer: "\"If the ride DOESN'T pass the test, it won't open.\"",
              italian: "'The ride' è terza persona singolare (it) → usa 'doesn't'."
            },
            {
              clue: "Fix the preposition:\n\"Next summer, I want to go TO holiday.\"",
              answer: "\"Next summer, I want to go ON holiday.\"",
              italian: "In inglese si dice sempre 'go ON holiday' (o 'on vacation')."
            },
            {
              clue: "Fix the preposition:\n\"It depends FROM the weather.\"",
              answer: "\"It depends ON the weather.\"",
              italian: "'Dipendere da' in inglese è sempre 'depend ON' (mai 'from')."
            },
            {
              clue: "Fix the first word:\n\"DISLIKE America, Italy has fewer big theme parks.\"",
              answer: "\"UNLIKE America, Italy has fewer big theme parks.\"",
              italian: "'A differenza di' si dice 'UNLIKE' ('dislike' significa 'non piacere')."
            },
            {
              clue: "Fix the Italian false friend:\n\"In Paris, I ELABORATED the acceleration data.\"",
              answer: "\"In Paris, I ANALYZED (or PROCESSED) the acceleration data.\"",
              italian: "'Elaborare i dati' in inglese si dice 'analyze data' o 'process data'."
            }
          ]
        },
        {
          title: "The Future",
          clues: [
            {
              clue: "You are ordering at a bar right now.\nWhich one is natural?\nA) \"I will have a gin and tonic.\"\nB) \"I have a gin and tonic.\"",
              answer: "A) \"I will have a gin and tonic.\"\n(Use 'will' when you decide right now.)",
              italian: "Quando decidi o ordini sul momento, usa 'I'll have...' (will)."
            },
            {
              clue: "Train timetable:\n\"My train to Milan _____ (leave) at 9:30 tomorrow.\"",
              answer: "\"My train to Milan LEAVES at 9:30 tomorrow.\"\n(Present Simple for official timetables.)",
              italian: "Per gli orari ufficiali di treni, aerei e partite si usa il Present Simple."
            },
            {
              clue: "You see black clouds in the sky right now!\nChoose the best one:\n\"Look! It (will rain / is going to rain)!\"",
              answer: "\"Look! It IS GOING TO rain!\"\n(Use 'going to' when you can see the evidence now.)",
              italian: "Quando vedi già le prove davanti a te adesso, usa 'be going to'."
            },
            {
              clue: "Which sentence has the right word order?\nA) \"I probably won't go.\"\nB) \"I won't probably go.\"",
              answer: "A) \"I PROBABLY WON'T go.\"\n('Probably' goes BEFORE 'won't'.)",
              italian: "Al negativo 'probably' va sempre PRIMA di 'won't': 'I probably won't go'."
            },
            {
              clue: "Choose the right verb after WHEN:\n\"When I (finish / will finish) the report, I will send it.\"",
              answer: "\"When I FINISH the report, I will send it.\"\n(Never put 'will' after when / as soon as / until.)",
              italian: "Niente 'will' dopo 'when, as soon as, before, after, until': usa il Present Simple."
            }
          ]
        },
        {
          title: "Fun UK Trivia",
          clues: [
            {
              clue: "What is the classic British takeaway dish made with fried fish and potatoes?",
              answer: "Fish and chips!",
              italian: "Il famoso Fish and chips!"
            },
            {
              clue: "Which side of the road do people drive on in the UK — the left or the right?",
              answer: "The left side!",
              italian: "Si guida a sinistra (the left side)!"
            },
            {
              clue: "People call the famous London clock tower \"Big Ben\" — what is Big Ben actually?",
              answer: "The giant bell inside the tower!\n(The tower itself is called the Elizabeth Tower.)",
              italian: "Big Ben è il nome della grande campana dentro la torre!"
            },
            {
              clue: "Name the 4 countries that make up the United Kingdom (UK)!",
              answer: "England, Scotland, Wales, and Northern Ireland!",
              italian: "Inghilterra, Scozia, Galles e Irlanda del Nord!"
            },
            {
              clue: "At the Tower of London, six black birds are always kept there because of an old legend. What birds are they?",
              answer: "Ravens!\n(Legend says if the ravens leave, the kingdom will fall.)",
              italian: "I corvi imperiali (ravens) della Torre di Londra!"
            }
          ]
        }
      ],
      final: {
        category: "YOUR CHRISTMAS PLANS",
        clue: "Tell Lewis 3 things about December:\n1) One fixed plan (I'm going...)\n2) One intention for your holiday (I'm going to...)\n3) One open idea (Maybe I will...)",
        answer: "Great job! Clear difference between fixed plans, intentions, and open ideas.",
        italian: "Racconta 3 cose su dicembre: 1 piano già fissato, 1 intenzione per le ferie e 1 idea aperta con 'Maybe I'll...'!"
      }
    },

    mattia_lesson02_recap: {
      name: "Lesson 03 Board: Present Continuous & France",
      categories: [
        {
          title: "Right Now",
          clues: [
            {
              clue: "Complete the sentence:\n\"Right now, I _____ (speak) English.\"",
              answer: "\"Right now, I AM SPEAKING English.\"",
              italian: "Azione in corso ora: am/is/are + verbo-ing."
            },
            {
              clue: "Complete the sentence:\n\"This month, my team _____ (design) a ride for England.\"",
              answer: "\"This month, my team IS DESIGNING a ride for England.\"",
              italian: "'My team' è singolare → 'is designing'."
            },
            {
              clue: "Complete both gaps:\n\"Usually we speak Italian, ___ today we _____ (speak) English.\"",
              answer: "\"...but today we ARE SPEAKING English.\"",
              italian: "Abitudine (Present Simple) vs. oggi (Present Continuous)."
            },
            {
              clue: "Complete the sentence:\n\"At the moment, I _____ (prepare) a report.\"",
              answer: "\"At the moment, I AM PREPARING a report.\"",
              italian: "Cade la -e finale di prepare → preparing."
            },
            {
              clue: "Complete the work sentence:\n\"At the moment, I _____ (check) the numbers for a new ride.\"",
              answer: "\"At the moment, I AM CHECKING the numbers for a new ride.\"",
              italian: "I'm checking the numbers."
            }
          ]
        },
        {
          title: "Christmas Plans",
          clues: [
            {
              clue: "Ask Lewis about his weekend plans using Present Continuous!",
              answer: "\"What ARE you DOING this weekend?\"",
              italian: "Domanda sui piani futuri: 'What are you doing this weekend?'"
            },
            {
              clue: "Where are you going before Christmas to watch a football match?",
              answer: "\"I'm going to Milan to watch an Inter match.\"",
              italian: "Piano già fissato: 'I'm going to Milan'."
            },
            {
              clue: "Make this sentence negative:\n\"We [not / go] to the office tomorrow — it's Saturday.\"",
              answer: "\"We AREN'T GOING to the office tomorrow.\"",
              italian: "Negativa: 'aren't going' (mai usare 'don't' con -ing)."
            },
            {
              clue: "What is the difference?\n1) \"I'm going to New York.\"\n2) \"I will go to New York.\"",
              answer: "1 = Already planned before now\n2 = Decided right now in this moment",
              italian: "1 = Piano già organizzato; 2 = Decisione presa sul momento."
            },
            {
              clue: "Ask Lewis what he is doing for Christmas this year!",
              answer: "\"What ARE you DOING for Christmas this year?\"",
              italian: "'What are you doing for Christmas?'"
            }
          ]
        },
        {
          title: "Stative Verbs",
          clues: [
            {
              clue: "Choose the right one:\n\"I have one sister\" OR \"I am having one sister\"?",
              answer: "\"I HAVE one sister.\"\n(Possession = no '-ing'.)",
              italian: "Il verbo 'have' (possesso/famiglia) non prende mai -ing."
            },
            {
              clue: "Choose the right one:\n\"I want to learn\" OR \"I am wanting to learn\"?",
              answer: "\"I WANT to learn.\"",
              italian: "'Want' è un verbo stativo: niente -ing."
            },
            {
              clue: "Choose the right one:\n\"I know the answer\" OR \"I'm knowing the answer\"?",
              answer: "\"I KNOW the answer.\"",
              italian: "'Know' (sapere/conoscere) non prende mai -ing."
            },
            {
              clue: "Fix the question:\n\"Have you understand the rule now?\"",
              answer: "\"DO you UNDERSTAND the rule now?\"",
              italian: "Domanda al presente con verbo stativo: 'Do you understand?'"
            },
            {
              clue: "Ask Lewis a question starting with:\n\"What do you think about...?\"",
              answer: "e.g., \"What do you think about Italian food?\"",
              italian: "Fai una domanda di opinione con 'What do you think about...?'"
            }
          ]
        },
        {
          title: "Fix the Simple Mistake",
          clues: [
            {
              clue: "Fix the mistake:\n\"She DOESN'T working today.\"",
              answer: "\"She ISN'T working today.\"",
              italian: "Con -ing si usa 'isn't', non 'doesn't'."
            },
            {
              clue: "Fix the tense:\n\"I AM LIVING in Verona since I was born.\"",
              answer: "\"I HAVE LIVED in Verona since I was born.\"",
              italian: "Con 'since' e 'for' usa sempre il Present Perfect ('have lived')."
            },
            {
              clue: "Fix the mistake:\n\"We DON'T finish the calculations yet.\"",
              answer: "\"We HAVEN'T FINISHED the calculations yet.\"",
              italian: "Con 'yet' usa il Present Perfect: 'haven't finished'."
            },
            {
              clue: "Fix the mistake:\n\"I HAVE VISITED London ten years ago.\"",
              answer: "\"I VISITED London ten years ago.\"",
              italian: "Con un tempo passato concluso ('ten years ago') usa il Past Simple."
            },
            {
              clue: "Find the spelling mistake:\n\"I am WRITTING an email to the client.\"",
              answer: "\"WRITING\" — only one 'T'! (W-R-I-T-I-N-G)",
              italian: "'Writing' si scrive con una sola T!"
            }
          ]
        },
        {
          title: "Fun France Trivia",
          clues: [
            {
              clue: "In the French comic Astérix, what is the name of Astérix's big best friend?",
              answer: "Obélix!",
              italian: "Obélix!"
            },
            {
              clue: "Which famous museum in Paris has the Mona Lisa?",
              answer: "The Louvre!",
              italian: "Il Museo del Louvre!"
            },
            {
              clue: "What are the 3 colors on the French flag?",
              answer: "Blue, white, and red!",
              italian: "Blu, bianco e rosso!"
            },
            {
              clue: "In which year was the Eiffel Tower built — 1789, 1889, or 1949?",
              answer: "1889!",
              italian: "Nel 1889 per l'Esposizione Universale!"
            },
            {
              clue: "What is the name of the famous river that flows through Paris?",
              answer: "The Seine! (La Senna)",
              italian: "La Senna — The Seine!"
            }
          ]
        }
      ],
      final: {
        category: "PARIS WORK TRIP",
        clue: "Say 3 simple sentences about Paris:\n1) When you went there (Past Simple)\n2) How many times you have been to France (Present Perfect)\n3) When the new ride opens (Present Simple)",
        answer: "1) I went last month.  2) I've been four times.  3) It opens in April.",
        italian: "3 frasi semplici: Past Simple + Present Perfect + Present Simple!"
      }
    },

    mattia_master_recap: {
      name: "Lesson 05 Ready: Full Grammar Recap (Lessons 01–04)",
      categories: [
        {
          title: "Present Perfect",
          clues: [
            {
              clue: "Choose FOR or SINCE:\n\"I have worked here _____ three years.\"",
              answer: "\"I have worked here FOR three years.\"\n('For' + duration; 'Since' + starting point.)",
              italian: "FOR + durata; SINCE + punto d'inizio."
            },
            {
              clue: "Choose the right verb:\n\"I (visited / have visited) Paris last year.\"",
              answer: "\"I VISITED Paris last year.\"\n('Last year' is finished → Past Simple.)",
              italian: "Con 'last year' (passato concluso) usa il Past Simple."
            },
            {
              clue: "Fix the mistake:\n\"I have eaten sushi FOR once.\"",
              answer: "\"I have eaten sushi ONCE.\" (No 'for'!)",
              italian: "Mai mettere 'for' prima di once, twice, three times."
            },
            {
              clue: "Put ALREADY in the right place:\n\"I have sent the report.\"",
              answer: "\"I have ALREADY sent the report.\"",
              italian: "'Already' va tra 'have' e il participio passato."
            },
            {
              clue: "Ask Lewis a question starting with:\n\"Have you ever...?\"",
              answer: "e.g., \"Have you ever been to Italy?\"",
              italian: "Fai una domanda sull'esperienza nella vita con 'Have you ever...?'"
            }
          ]
        },
        {
          title: "Present Continuous",
          clues: [
            {
              clue: "Make it negative:\n\"I am working next week.\"",
              answer: "\"I'm NOT working next week.\"",
              italian: "Basta aggiungere 'not' dopo 'am'."
            },
            {
              clue: "Choose the right form:\n\"Do you understand?\" OR \"Are you understanding?\"",
              answer: "\"DO you UNDERSTAND?\"",
              italian: "'Understand' è stativo → Present Simple."
            },
            {
              clue: "Complete the sentence:\n\"Look! The roller coaster _____ (run) a test right now.\"",
              answer: "\"Look! The roller coaster IS RUNNING a test right now.\"",
              italian: "Azione visibile proprio ora → 'is running'."
            },
            {
              clue: "What does \"easy to get around\" mean?\nIs Verona easy to get around?",
              answer: "Easy to travel around a city.\n\"Yes, Verona is easy to get around!\"",
              italian: "Facile spostarsi in città."
            },
            {
              clue: "Tell Lewis 2 things you are doing this week!",
              answer: "e.g., \"This week I'm working and I'm going to the gym.\"",
              italian: "Di' 2 cose in programma questa settimana usando 'I'm + -ing'."
            }
          ]
        },
        {
          title: "If Clauses",
          clues: [
            {
              clue: "Physics fact (Type 0):\n\"When you increase the load, the steel _____ (bend).\"",
              answer: "\"...the steel BENDS.\"",
              italian: "Legge fisica sempre vera: Present Simple + Present Simple."
            },
            {
              clue: "Choose IF or WHEN (100% sure):\n\"(If / When) I finish work on Monday, I will go to the gym.\"",
              answer: "\"WHEN I finish work on Monday...\" (100% sure!)",
              italian: "Quando sei sicuro al 100%, usa 'When' invece di 'If'."
            },
            {
              clue: "Answer in a full sentence:\n\"If you didn't work as an engineer, what job would you do?\"",
              answer: "\"If I didn't work as an engineer, I would...\"",
              italian: "Rispondi con il Tipo 2: 'If I didn't..., I would...'."
            },
            {
              clue: "Rewrite using UNLESS:\n\"If we don't finish the test, the ride won't open.\"",
              answer: "\"UNLESS we finish the test, the ride won't open.\"",
              italian: "'Unless' = a meno che non (verbo positivo dopo 'unless')."
            },
            {
              clue: "Complete the Type 3 sentence:\n\"If Germany _____ (win) WWII, history would have been very different.\"",
              answer: "\"If Germany HAD WON WWII...\"",
              italian: "Tipo 3: If + had + V3 ('had won')."
            }
          ]
        },
        {
          title: "Future Forms",
          clues: [
            {
              clue: "Phone rings! Choose the best one:\n\"Wait a second — I (will answer / answer) it!\"",
              answer: "\"I WILL answer it!\" (Spontaneous decision now.)",
              italian: "Decisione immediata sul momento → 'will'."
            },
            {
              clue: "Personal goal:\n\"Next year, I _____ (buy) a new bicycle.\" (use 'going to')",
              answer: "\"Next year, I AM GOING TO buy a new bicycle.\"",
              italian: "Intenzione personale già decisa → 'I'm going to buy'."
            },
            {
              clue: "Make it negative:\n\"We are going to change the design.\"",
              answer: "\"We AREN'T going to change the design.\"",
              italian: "Negativa di be going to: 'aren't going to'."
            },
            {
              clue: "Complete after AS SOON AS:\n\"As soon as the test _____ (finish), I will call you.\"",
              answer: "\"As soon as the test FINISHES, I will call you.\"",
              italian: "Present Simple dopo 'as soon as' (+ -es per 'the test')."
            },
            {
              clue: "What is the difference?\n1) \"I would like to visit Japan.\"\n2) \"I'm going to visit Japan.\"",
              answer: "1 = A wish / dream ('vorrei')\n2 = A real decision / plan",
              italian: "'Would like to' = desiderio; 'going to' = intenzione concreta."
            }
          ]
        },
        {
          title: "Italian → English",
          clues: [
            {
              clue: "Say in English:\n\"Vivo a Verona da quando sono nato.\"",
              answer: "\"I HAVE LIVED in Verona since I was born.\"",
              italian: "Present Perfect con 'since'!"
            },
            {
              clue: "Say in English:\n\"Non abbiamo ancora finito i calcoli.\"",
              answer: "\"We HAVEN'T FINISHED the calculations YET.\"",
              italian: "Present Perfect negativo + 'yet' alla fine."
            },
            {
              clue: "Say in English:\n\"Ho analizzato i dati ieri.\"",
              answer: "\"I ANALYZED (or PROCESSED) the data yesterday.\"",
              italian: "Past Simple + 'analyzed/processed' (non 'elaborated')."
            },
            {
              clue: "Say in English:\n\"Se fossi in te, comprerei una montagna russa!\"",
              answer: "\"If I WERE you, I WOULD BUY a roller coaster!\"",
              italian: "Tipo 2 con 'If I were you'!"
            },
            {
              clue: "Say in English:\n\"Appena finisco il report, te lo manderò.\"",
              answer: "\"As soon as I FINISH the report, I WILL SEND it to you.\"",
              italian: "'As soon as' + Present Simple, poi 'will send'!"
            }
          ]
        }
      ],
      final: {
        category: "ROADMAP CHAMPION",
        clue: "Tell Lewis:\n1) One place you have visited (Present Perfect)\n2) One project you are working on now (Present Continuous)\n3) One thing you would do if you won €56M (Type 2)\n4) One thing you are going to do in 2027 (Going to)",
        answer: "All 4 grammar goals mastered!",
        italian: "Tutti e 4 i pilastri della tua roadmap in 4 frasi chiare!"
      }
    }
  };

  // State
  let state = {
    deckKey: "mattia_lesson05",
    deck: structuredClone(PRESET_DECKS.mattia_lesson05),
    usedTiles: {},
    dailyDoubleKey: "3-2",
    players: [
      { name: "Mattia 🇮🇹", score: 0 },
      { name: "Lewis", score: 0 }
    ],
    activePlayerIdx: 0,
    timerSeconds: 45,
    soundEnabled: true,
    musicEnabled: true
  };

  let activeTile = null;
  let timerInterval = null;

  const $ = (id) => document.getElementById(id);
  const presetSelect = $("presetSelect");
  const timerSelect = $("timerSelect");
  const soundToggleBtn = $("soundToggleBtn");
  const musicToggleBtn = $("musicToggleBtn");
  const scoreboardEl = $("scoreboard");
  const boardEl = $("jeopardyBoard");

  // Clue Modal
  const clueModal = $("clueModal");
  const modalCategory = $("modalCategory");
  const modalValue = $("modalValue");
  const dailyDoubleBadge = $("dailyDoubleBadge");
  const modalTimer = $("modalTimer");
  const wagerView = $("wagerView");
  const wagerPlayerSelect = $("wagerPlayerSelect");
  const wagerInput = $("wagerInput");
  const clueView = $("clueView");
  const clueText = $("clueText");
  const answerBox = $("answerBox");
  const answerText = $("answerText");
  const modalFooter = $("modalFooter");
  const revealAnswerBtn = $("revealAnswerBtn");
  const awardRow = $("awardRow");

  // Final Modal
  const finalModal = $("finalModal");
  const finalCategoryBadge = $("finalCategoryBadge");
  const finalWagerStage = $("finalWagerStage");
  const finalWagersList = $("finalWagersList");
  const finalClueStage = $("finalClueStage");
  const finalClueText = $("finalClueText");
  const finalAnswerBox = $("finalAnswerBox");
  const finalAnswerText = $("finalAnswerText");
  const finalResolveList = $("finalResolveList");

  // Editor Modal
  const editorModal = $("editorModal");
  const playerCountInput = $("playerCountInput");
  const playerNamesInputs = $("playerNamesInputs");
  const editorGrid = $("editorGrid");
  const editFinalCat = $("editFinalCat");
  const editFinalClue = $("editFinalClue");
  const editFinalAnswer = $("editFinalAnswer");

  // Sound Effects & Thinking Music via HTML5 <audio> + PCM WAV Generator
  function buildWavUrl(notes, waveType = "triangle", volume = 0.5) {
    const sampleRate = 22050;
    const totalSamples = notes.reduce((sum, n) => sum + Math.floor(n.dur * sampleRate), 0);
    const buffer = new ArrayBuffer(44 + totalSamples * 2);
    const view = new DataView(buffer);

    const writeStr = (offset, str) => {
      for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
    };

    writeStr(0, "RIFF");
    view.setUint32(4, 36 + totalSamples * 2, true);
    writeStr(8, "WAVE");
    writeStr(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeStr(36, "data");
    view.setUint32(40, totalSamples * 2, true);

    let offset = 44;
    for (const note of notes) {
      const len = Math.floor(note.dur * sampleRate);
      for (let i = 0; i < len; i++) {
        let sample = 0;
        if (note.freq > 0) {
          const t = i / sampleRate;
          const phase = (t * note.freq) % 1;
          if (waveType === "square") {
            sample = phase < 0.5 ? 1 : -1;
          } else if (waveType === "sawtooth") {
            sample = 2 * phase - 1;
          } else if (waveType === "triangle") {
            sample = 1 - 4 * Math.abs(phase - 0.5);
          } else {
            sample = Math.sin(2 * Math.PI * note.freq * t);
          }
          const env = Math.min(1, i / 120) * Math.max(0, 1 - i / len);
          sample *= env * volume;
        }
        view.setInt16(offset, Math.max(-1, Math.min(1, sample)) * 32767, true);
        offset += 2;
      }
    }

    return URL.createObjectURL(new Blob([buffer], { type: "audio/wav" }));
  }

  const AUDIO_URLS = {
    open: buildWavUrl([{ freq: 523.25, dur: 0.14 }], "triangle", 0.55),
    dailyDouble: buildWavUrl(
      [
        { freq: 440, dur: 0.12 },
        { freq: 554.37, dur: 0.12 },
        { freq: 659.25, dur: 0.28 }
      ],
      "square",
      0.45
    ),
    correct: buildWavUrl(
      [
        { freq: 523.25, dur: 0.12 },
        { freq: 783.99, dur: 0.25 }
      ],
      "triangle",
      0.6
    ),
    wrong: buildWavUrl([{ freq: 185, dur: 0.32 }], "sawtooth", 0.45),
    timeUp: buildWavUrl(
      [
        { freq: 330, dur: 0.16 },
        { freq: 0, dur: 0.04 },
        { freq: 247, dur: 0.34 }
      ],
      "sawtooth",
      0.5
    ),
    dot: buildWavUrl([{ freq: 660, dur: 0.08 }], "triangle", 0.45),
    think: buildWavUrl(
      [
        { freq: 392.0, dur: 0.3 }, { freq: 523.25, dur: 0.3 }, { freq: 392.0, dur: 0.3 }, { freq: 329.63, dur: 0.3 },
        { freq: 392.0, dur: 0.3 }, { freq: 523.25, dur: 0.3 }, { freq: 392.0, dur: 0.3 }, { freq: 0, dur: 0.3 },
        { freq: 392.0, dur: 0.3 }, { freq: 523.25, dur: 0.3 }, { freq: 392.0, dur: 0.3 }, { freq: 523.25, dur: 0.3 },
        { freq: 587.33, dur: 0.3 }, { freq: 523.25, dur: 0.3 }, { freq: 493.88, dur: 0.3 }, { freq: 440.0, dur: 0.3 }
      ],
      "triangle",
      0.38
    )
  };

  const thinkAudio = new Audio(AUDIO_URLS.think);
  thinkAudio.loop = true;

  function playSound(key) {
    if (!state.soundEnabled) return;
    const url = AUDIO_URLS[key];
    if (!url) return;
    try {
      const a = new Audio(url);
      a.play().catch(() => {});
    } catch (_) {}
  }

  function playTone() {
    playSound("dot");
  }

  function stopThinkMusic() {
    try {
      thinkAudio.pause();
      thinkAudio.currentTime = 0;
    } catch (_) {}
  }

  function startThinkMusic() {
    stopThinkMusic();
    if (!state.musicEnabled) return;
    try {
      thinkAudio.currentTime = 0;
      thinkAudio.play().catch(() => {});
    } catch (_) {}
  }

  const sfx = {
    open: () => playSound("open"),
    dailyDouble: () => playSound("dailyDouble"),
    correct: () => playSound("correct"),
    wrong: () => playSound("wrong"),
    timeUp: () => playSound("timeUp")
  };

  function pickDailyDouble() {
    const col = Math.floor(Math.random() * 5);
    const row = Math.floor(Math.random() * 3) + 1;
    state.dailyDoubleKey = `${col}-${row}`;
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        pickDailyDouble();
        return;
      }
      const parsed = JSON.parse(raw);
      if (parsed && parsed.deck && Array.isArray(parsed.deck.categories)) {
        state = { ...state, ...parsed };
      }
    } catch (_) {
      pickDailyDouble();
    }
  }

  function populatePresetSelect() {
    presetSelect.innerHTML = "";
    Object.entries(PRESET_DECKS).forEach(([key, deck]) => {
      const opt = document.createElement("option");
      opt.value = key;
      opt.textContent = deck.name;
      presetSelect.appendChild(opt);
    });
    const customOpt = document.createElement("option");
    customOpt.value = "custom";
    customOpt.textContent = "Custom Board";
    presetSelect.appendChild(customOpt);
    presetSelect.value = state.deckKey;
  }

  function renderScoreboard() {
    scoreboardEl.innerHTML = "";
    state.players.forEach((player, idx) => {
      const card = document.createElement("div");
      card.className = `player-card${idx === state.activePlayerIdx ? " active-turn" : ""}`;
      card.addEventListener("click", (e) => {
        if (e.target.closest("button")) return;
        state.activePlayerIdx = idx;
        saveState();
        renderScoreboard();
      });

      const info = document.createElement("div");
      info.className = "player-info";
      const nameEl = document.createElement("div");
      nameEl.className = "player-name";
      nameEl.textContent = player.name;

      const scoreEl = document.createElement("div");
      scoreEl.className = `player-score${player.score < 0 ? " negative" : ""}`;
      scoreEl.textContent = `${player.score < 0 ? "-" : ""}$${Math.abs(player.score)}`;

      info.append(nameEl, scoreEl);

      const nudge = document.createElement("div");
      nudge.className = "player-nudge";
      const plusBtn = document.createElement("button");
      plusBtn.type = "button";
      plusBtn.className = "nudge-btn";
      plusBtn.textContent = "+100";
      plusBtn.onclick = () => {
        player.score += 100;
        saveState();
        renderScoreboard();
      };

      const minusBtn = document.createElement("button");
      minusBtn.type = "button";
      minusBtn.className = "nudge-btn";
      minusBtn.textContent = "-100";
      minusBtn.onclick = () => {
        player.score -= 100;
        saveState();
        renderScoreboard();
      };

      nudge.append(plusBtn, minusBtn);
      card.append(info, nudge);
      scoreboardEl.appendChild(card);
    });
  }

  function renderBoard() {
    boardEl.innerHTML = "";

    state.deck.categories.forEach((cat) => {
      const header = document.createElement("div");
      header.className = "cat-header";
      header.textContent = cat.title;
      boardEl.appendChild(header);
    });

    for (let row = 0; row < 5; row++) {
      for (let col = 0; col < 5; col++) {
        const key = `${col}-${row}`;
        const used = Boolean(state.usedTiles[key]);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `clue-tile${used ? " used" : ""}`;
        btn.disabled = used;
        btn.textContent = `$${VALUES[row]}`;
        btn.addEventListener("click", () => openTile(col, row));
        boardEl.appendChild(btn);
      }
    }
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    stopThinkMusic();
  }

  function startTimer() {
    stopTimer();
    const secs = Number(state.timerSeconds);
    if (!secs) {
      modalTimer.classList.add("hidden");
      return;
    }
    let remaining = secs;
    modalTimer.classList.remove("hidden", "danger");
    modalTimer.textContent = remaining;
    startThinkMusic();

    timerInterval = setInterval(() => {
      remaining -= 1;
      modalTimer.textContent = remaining;
      if (remaining <= 5 && remaining > 0) {
        modalTimer.classList.add("danger");
      }
      if (remaining <= 0) {
        stopTimer();
        modalTimer.textContent = "TIME";
        sfx.timeUp();
      }
    }, 1000);
  }

  function renderAwardButtons() {
    awardRow.innerHTML = "";
    const pts = activeTile.wager ?? activeTile.value;

    state.players.forEach((player, idx) => {
      const group = document.createElement("div");
      group.className = "award-group";

      const label = document.createElement("span");
      label.className = "award-player-label";
      label.textContent = player.name;

      const winBtn = document.createElement("button");
      winBtn.type = "button";
      winBtn.className = "btn btn-green";
      winBtn.textContent = `+$${pts}`;
      winBtn.onclick = () => {
        sfx.correct();
        player.score += pts;
        state.activePlayerIdx = idx;
        finishTile();
      };

      const loseBtn = document.createElement("button");
      loseBtn.type = "button";
      loseBtn.className = "btn btn-red";
      loseBtn.textContent = `-$${pts}`;
      loseBtn.onclick = () => {
        sfx.wrong();
        player.score -= pts;
        saveState();
        renderScoreboard();
      };

      group.append(label, winBtn, loseBtn);
      awardRow.appendChild(group);
    });

    const passBtn = document.createElement("button");
    passBtn.type = "button";
    passBtn.className = "btn btn-ghost";
    passBtn.textContent = "Pass / No Points";
    passBtn.onclick = finishTile;
    awardRow.appendChild(passBtn);
  }

  function openTile(col, row) {
    const key = `${col}-${row}`;
    const cat = state.deck.categories[col];
    const item = cat.clues[row];
    const value = VALUES[row];
    const isDD = key === state.dailyDoubleKey;

    activeTile = { col, row, key, value, isDailyDouble: isDD, wager: null, item };

    modalCategory.textContent = cat.title;
    modalValue.textContent = `$${value}`;
    clueText.textContent = item.clue;
    answerText.textContent = item.answer;
    answerBox.classList.add("hidden");
    $("clueTranslateBox").classList.add("hidden");
    revealAnswerBtn.classList.remove("hidden");

    if (isDD) {
      sfx.dailyDouble();
      dailyDoubleBadge.classList.remove("hidden");
      wagerView.classList.remove("hidden");
      clueView.classList.add("hidden");
      modalFooter.classList.add("hidden");
      modalTimer.classList.add("hidden");

      wagerPlayerSelect.innerHTML = "";
      state.players.forEach((p, idx) => {
        const opt = document.createElement("option");
        opt.value = String(idx);
        opt.textContent = `${p.name} ($${p.score})`;
        wagerPlayerSelect.appendChild(opt);
      });
      wagerPlayerSelect.value = String(state.activePlayerIdx);
      wagerInput.value = String(Math.max(value, 400));
    } else {
      sfx.open();
      dailyDoubleBadge.classList.add("hidden");
      wagerView.classList.add("hidden");
      clueView.classList.remove("hidden");
      modalFooter.classList.remove("hidden");
      renderAwardButtons();
      startTimer();
    }

    clueModal.classList.remove("hidden");
  }

  function lockDailyDoubleWager() {
    const idx = Number(wagerPlayerSelect.value);
    const wager = Math.max(50, Number(wagerInput.value) || activeTile.value);
    state.activePlayerIdx = idx;
    activeTile.wager = wager;
    modalValue.textContent = `$${wager} WAGER`;

    wagerView.classList.add("hidden");
    clueView.classList.remove("hidden");
    modalFooter.classList.remove("hidden");
    renderAwardButtons();
    renderScoreboard();
    startTimer();
  }

  function finishTile() {
    if (activeTile) {
      state.usedTiles[activeTile.key] = true;
    }
    closeClueModal();
    saveState();
    renderScoreboard();
    renderBoard();
  }

  function closeClueModal() {
    stopTimer();
    clueModal.classList.add("hidden");
    activeTile = null;
  }

  // Final Jeopardy
  function openFinalJeopardy() {
    const finalData = state.deck.final || PRESET_DECKS.mattia_lesson04.final;
    finalCategoryBadge.textContent = finalData.category;
    finalClueText.textContent = finalData.clue;
    finalAnswerText.textContent = finalData.answer;

    finalWagerStage.classList.remove("hidden");
    finalClueStage.classList.add("hidden");
    finalAnswerBox.classList.add("hidden");
    $("finalTranslateBox").classList.add("hidden");
    finalResolveList.classList.add("hidden");

    finalWagersList.innerHTML = "";
    state.players.forEach((p, idx) => {
      const row = document.createElement("div");
      row.className = "final-player-row";
      row.innerHTML = `
        <strong>${p.name} (Score: $${p.score})</strong>
        <label>Wager: <input type="number" class="final-wager-input" data-idx="${idx}" min="0" step="50" value="${Math.max(200, Math.min(1000, p.score))}" /></label>
      `;
      finalWagersList.appendChild(row);
    });

    finalModal.classList.remove("hidden");
  }

  function revealFinalClue() {
    sfx.open();
    const wagers = [...document.querySelectorAll(".final-wager-input")].map((el) =>
      Math.max(0, Number(el.value) || 0)
    );

    finalWagerStage.classList.add("hidden");
    finalClueStage.classList.remove("hidden");

    finalResolveList.innerHTML = "";
    state.players.forEach((p, idx) => {
      const wager = wagers[idx] || 0;
      const box = document.createElement("div");
      box.className = "final-player-row";
      box.innerHTML = `<strong>${p.name} (Wager: $${wager})</strong>`;

      const btns = document.createElement("div");
      btns.style.display = "flex";
      btns.style.gap = "6px";

      const okBtn = document.createElement("button");
      okBtn.type = "button";
      okBtn.className = "btn btn-green";
      okBtn.textContent = `+$${wager}`;
      okBtn.onclick = () => {
        sfx.correct();
        p.score += wager;
        okBtn.disabled = true;
        badBtn.disabled = true;
        saveState();
        renderScoreboard();
      };

      const badBtn = document.createElement("button");
      badBtn.type = "button";
      badBtn.className = "btn btn-red";
      badBtn.textContent = `-$${wager}`;
      badBtn.onclick = () => {
        sfx.wrong();
        p.score -= wager;
        okBtn.disabled = true;
        badBtn.disabled = true;
        saveState();
        renderScoreboard();
      };

      btns.append(okBtn, badBtn);
      box.appendChild(btns);
      finalResolveList.appendChild(box);
    });
  }

  // Board Editor
  function renderPlayerNameInputs() {
    const count = Math.min(4, Math.max(1, Number(playerCountInput.value) || 2));
    playerCountInput.value = String(count);
    playerNamesInputs.innerHTML = "";
    for (let i = 0; i < count; i++) {
      const inp = document.createElement("input");
      inp.type = "text";
      inp.value = state.players[i]?.name || `Player ${i + 1}`;
      inp.placeholder = `Player ${i + 1}`;
      inp.dataset.pidx = String(i);
      playerNamesInputs.appendChild(inp);
    }
  }

  function openEditor() {
    playerCountInput.value = String(state.players.length);
    renderPlayerNameInputs();

    editorGrid.innerHTML = "";
    state.deck.categories.forEach((cat, col) => {
      const colEl = document.createElement("div");
      colEl.className = "editor-col";

      const catInp = document.createElement("input");
      catInp.type = "text";
      catInp.className = "editor-cat-input";
      catInp.value = cat.title;
      catInp.dataset.col = String(col);
      colEl.appendChild(catInp);

      cat.clues.forEach((item, row) => {
        const cell = document.createElement("div");
        cell.className = "editor-cell";
        cell.innerHTML = `<span class="editor-cell-val">$${VALUES[row]}</span>`;

        const clueArea = document.createElement("textarea");
        clueArea.value = item.clue;
        clueArea.placeholder = "Clue / Prompt";
        clueArea.dataset.col = String(col);
        clueArea.dataset.row = String(row);
        clueArea.dataset.field = "clue";

        const ansArea = document.createElement("textarea");
        ansArea.value = item.answer;
        ansArea.placeholder = "Answer";
        ansArea.dataset.col = String(col);
        ansArea.dataset.row = String(row);
        ansArea.dataset.field = "answer";

        cell.append(clueArea, ansArea);
        colEl.appendChild(cell);
      });

      editorGrid.appendChild(colEl);
    });

    const finalData = state.deck.final || PRESET_DECKS.mattia_lesson04.final;
    editFinalCat.value = finalData.category;
    editFinalClue.value = finalData.clue;
    editFinalAnswer.value = finalData.answer;

    editorModal.classList.remove("hidden");
  }

  function saveEditorChanges() {
    const newPlayers = [...playerNamesInputs.querySelectorAll("input")].map((inp, i) => ({
      name: inp.value.trim() || `Player ${i + 1}`,
      score: state.players[i]?.score ?? 0
    }));
    state.players = newPlayers;
    if (state.activePlayerIdx >= state.players.length) state.activePlayerIdx = 0;

    editorGrid.querySelectorAll(".editor-cat-input").forEach((inp) => {
      const col = Number(inp.dataset.col);
      state.deck.categories[col].title = inp.value.trim() || `Category ${col + 1}`;
    });

    editorGrid.querySelectorAll("textarea").forEach((ta) => {
      const col = Number(ta.dataset.col);
      const row = Number(ta.dataset.row);
      const field = ta.dataset.field;
      state.deck.categories[col].clues[row][field] = ta.value.trim();
    });

    state.deck.final = {
      category: editFinalCat.value.trim() || "FINAL JEOPARDY",
      clue: editFinalClue.value.trim() || "Bonus speaking challenge!",
      answer: editFinalAnswer.value.trim() || "Open-ended"
    };

    state.deckKey = "custom";
    presetSelect.value = "custom";
    saveState();
    renderScoreboard();
    renderBoard();
    editorModal.classList.add("hidden");
  }

  // Event Listeners
  presetSelect.addEventListener("change", () => {
    const key = presetSelect.value;
    if (key === "custom") return;
    state.deckKey = key;
    state.deck = structuredClone(PRESET_DECKS[key]);
    state.usedTiles = {};
    blitzIdx = 0;
    tabooIdx = 0;
    structureTopicIdx = 0;
    pickDailyDouble();
    saveState();
    renderBoard();
  });

  timerSelect.addEventListener("change", () => {
    state.timerSeconds = Number(timerSelect.value);
    saveState();
  });

  soundToggleBtn.addEventListener("click", () => {
    state.soundEnabled = !state.soundEnabled;
    soundToggleBtn.textContent = state.soundEnabled ? "🔊 Sound On" : "🔇 Sound Off";
    if (state.soundEnabled) sfx.open();
    saveState();
  });

  musicToggleBtn.addEventListener("click", () => {
    state.musicEnabled = !state.musicEnabled;
    musicToggleBtn.textContent = state.musicEnabled ? "🎵 Music On" : "🔇 Music Off";
    if (!state.musicEnabled) {
      stopThinkMusic();
    } else if (!clueModal.classList.contains("hidden") && timerInterval) {
      startThinkMusic();
    }
    saveState();
  });

  $("resetBoardBtn").addEventListener("click", () => {
    state.usedTiles = {};
    state.players.forEach((p) => (p.score = 0));
    pickDailyDouble();
    saveState();
    renderScoreboard();
    renderBoard();
  });

  $("closeModalBtn").addEventListener("click", closeClueModal);
  $("lockWagerBtn").addEventListener("click", lockDailyDoubleWager);
  revealAnswerBtn.addEventListener("click", () => {
    stopTimer();
    answerBox.classList.remove("hidden");
    revealAnswerBtn.classList.add("hidden");
  });

  $("finalJeopardyBtn").addEventListener("click", openFinalJeopardy);
  $("closeFinalBtn").addEventListener("click", () => {
    stopThinkMusic();
    finalModal.classList.add("hidden");
  });
  $("revealFinalClueBtn").addEventListener("click", () => {
    revealFinalClue();
    startThinkMusic();
  });
  $("showFinalAnswerBtn").addEventListener("click", () => {
    stopThinkMusic();
    finalAnswerBox.classList.remove("hidden");
    finalResolveList.classList.remove("hidden");
  });

  $("editBoardBtn").addEventListener("click", openEditor);
  $("closeEditorBtn").addEventListener("click", () => editorModal.classList.add("hidden"));
  playerCountInput.addEventListener("change", renderPlayerNameInputs);
  $("saveEditorBtn").addEventListener("click", saveEditorChanges);

  $("exportJsonBtn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state.deck, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "mattia-jeopardy-deck.json";
    a.click();
    URL.revokeObjectURL(url);
  });

  $("importJsonInput").addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(String(reader.result));
        if (Array.isArray(imported.categories) && imported.categories.length === 5) {
          state.deck = imported;
          state.deckKey = "custom";
          state.usedTiles = {};
          saveState();
          openEditor();
          renderBoard();
        } else {
          alert("Invalid Jeopardy JSON format (expected 5 categories).");
        }
      } catch {
        alert("Could not parse JSON file.");
      }
    };
    reader.readAsText(file);
  });

  document.addEventListener("keydown", (e) => {
    if (clueModal.classList.contains("hidden")) return;
    if (e.key === "Escape") closeClueModal();
    if (e.code === "Space" && wagerView.classList.contains("hidden")) {
      e.preventDefault();
      stopTimer();
      answerBox.classList.remove("hidden");
      revealAnswerBtn.classList.add("hidden");
    }
  });

  // =========================
  // Bonus Round 1: Category Blitz (5 in 15 Seconds)
  // =========================
  const MATTIA_BLITZ_PROMPTS = [
    "Name 5 things in a THEME PARK!",
    "Name 5 IRREGULAR VERBS!",
    "Name 5 ITALIAN FOODS or DISHES!",
    "Name 5 COUNTRIES in Europe!",
    "Name 5 SPORTS or HOBBIES!",
    "Name 5 things you want to do over CHRISTMAS!"
  ];

  const MATTIA_BLITZ_ITALIAN = [
    "Nomina 5 cose che trovi in un parco divertimenti!",
    "Nomina 5 verbi irregolari in inglese!",
    "Nomina 5 piatti o cibi italiani!",
    "Nomina 5 paesi europei!",
    "Nomina 5 sport o hobby!",
    "Nomina 5 cose che vuoi fare durante le vacanze di Natale!"
  ];

  const blitzModal = $("blitzModal");
  const blitzTimerEl = $("blitzTimer");
  const blitzCounterLabel = $("blitzCounterLabel");
  const blitzPromptEl = $("blitzPrompt");
  const blitzDots = [...document.querySelectorAll("#blitzDots .blitz-dot")];
  const blitzAwardRow = $("blitzAwardRow");

  let blitzIdx = 0;
  let blitzInterval = null;
  let blitzRemainingMs = 15000;

  function stopBlitzTimer() {
    if (blitzInterval) {
      clearInterval(blitzInterval);
      blitzInterval = null;
    }
  }

  function renderBlitzPrompt() {
    stopBlitzTimer();
    if (blitzIdx >= MATTIA_BLITZ_PROMPTS.length) blitzIdx = 0;
    blitzRemainingMs = 15000;
    blitzTimerEl.textContent = "15.0";
    blitzTimerEl.classList.remove("danger");
    blitzCounterLabel.textContent = `Prompt ${blitzIdx + 1} of ${MATTIA_BLITZ_PROMPTS.length}`;
    blitzPromptEl.textContent = MATTIA_BLITZ_PROMPTS[blitzIdx];
    $("blitzTranslateBox").classList.add("hidden");
    blitzDots.forEach((d) => d.classList.remove("checked"));
  }

  function renderBlitzAwardButtons() {
    blitzAwardRow.innerHTML = "";
    state.players.forEach((player, idx) => {
      const group = document.createElement("div");
      group.className = "award-group";

      const label = document.createElement("span");
      label.className = "award-player-label";
      label.textContent = player.name;

      const winBtn = document.createElement("button");
      winBtn.type = "button";
      winBtn.className = "btn btn-green";
      winBtn.textContent = "+$300 (5/5)";
      winBtn.onclick = () => {
        sfx.correct();
        player.score += 300;
        state.activePlayerIdx = idx;
        saveState();
        renderScoreboard();
      };

      const partialBtn = document.createElement("button");
      partialBtn.type = "button";
      partialBtn.className = "btn btn-secondary";
      partialBtn.textContent = "+$100";
      partialBtn.onclick = () => {
        sfx.open();
        player.score += 100;
        saveState();
        renderScoreboard();
      };

      group.append(label, winBtn, partialBtn);
      blitzAwardRow.appendChild(group);
    });
  }

  function startBlitzTimer() {
    stopBlitzTimer();
    blitzRemainingMs = 15000;
    blitzTimerEl.classList.remove("danger");
    sfx.open();

    blitzInterval = setInterval(() => {
      blitzRemainingMs -= 100;
      if (blitzRemainingMs <= 3000 && blitzRemainingMs > 0) {
        blitzTimerEl.classList.add("danger");
      }
      if (blitzRemainingMs <= 0) {
        stopBlitzTimer();
        blitzTimerEl.textContent = "0.0";
        sfx.timeUp();
        return;
      }
      blitzTimerEl.textContent = (blitzRemainingMs / 1000).toFixed(1);
    }, 100);
  }

  blitzDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      dot.classList.toggle("checked");
      playTone();
    });
  });

  $("blitzBtn").addEventListener("click", () => {
    renderBlitzPrompt();
    renderBlitzAwardButtons();
    blitzModal.classList.remove("hidden");
  });

  $("closeBlitzBtn").addEventListener("click", () => {
    stopBlitzTimer();
    blitzModal.classList.add("hidden");
  });

  $("blitzStartBtn").addEventListener("click", startBlitzTimer);
  $("blitzNextBtn").addEventListener("click", () => {
    blitzIdx = (blitzIdx + 1) % MATTIA_BLITZ_PROMPTS.length;
    renderBlitzPrompt();
  });

  // =========================
  // Bonus Round 2: Taboo
  // =========================
  const MATTIA_TABOO_CARDS = [
    { target: "ROLLER COASTER", forbidden: ["ride", "park", "fast", "track", "train"], italian: "Montagna russa!" },
    { target: "GARDALAND", forbidden: ["Verona", "Lake Garda", "Raptor", "Italy", "park"], italian: "Gardaland!" },
    { target: "INTER MILAN", forbidden: ["football", "San Siro", "Milan", "blue", "team"], italian: "L'Inter!" },
    { target: "BICYCLE", forbidden: ["ride", "wheels", "two", "pedal", "car"], italian: "La bicicletta!" },
    { target: "PARIS", forbidden: ["France", "Eiffel", "capital", "city", "Seine"], italian: "Parigi!" },
    { target: "ENGINEER", forbidden: ["work", "numbers", "design", "build", "math"], italian: "Ingegnere!" },
    { target: "CHRISTMAS", forbidden: ["December", "holiday", "tree", "gifts", "winter"], italian: "Natale!" },
    { target: "LOTTERY", forbidden: ["money", "win", "million", "ticket", "lucky"], italian: "La lotteria!" }
  ];

  const tabooModal = $("tabooModal");
  const tabooTimerEl = $("tabooTimer");
  const tabooRoundScoreEl = $("tabooRoundScore");
  const tabooTargetEl = $("tabooTarget");
  const tabooListEl = $("tabooList");
  const tabooAwardRow = $("tabooAwardRow");

  let tabooIdx = 0;
  let tabooRoundPoints = 0;
  let tabooInterval = null;
  let tabooRemaining = 45;

  function stopTabooTimer() {
    if (tabooInterval) {
      clearInterval(tabooInterval);
      tabooInterval = null;
    }
  }

  function renderTabooCard() {
    if (tabooIdx >= MATTIA_TABOO_CARDS.length) tabooIdx = 0;
    const card = MATTIA_TABOO_CARDS[tabooIdx];
    tabooTargetEl.textContent = card.target;
    $("tabooTranslateBox").classList.add("hidden");
    tabooListEl.innerHTML = "";
    card.forbidden.forEach((word) => {
      const li = document.createElement("li");
      li.textContent = word;
      tabooListEl.appendChild(li);
    });
    tabooRoundScoreEl.textContent = `Round: ${tabooRoundPoints < 0 ? "-" : ""}$${Math.abs(tabooRoundPoints)}`;
  }

  function renderTabooAwardButtons() {
    tabooAwardRow.innerHTML = "";
    state.players.forEach((player, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn-gold";
      btn.textContent = `Bank Round to ${player.name}`;
      btn.onclick = () => {
        sfx.correct();
        player.score += tabooRoundPoints;
        state.activePlayerIdx = idx;
        tabooRoundPoints = 0;
        renderTabooCard();
        saveState();
        renderScoreboard();
      };
      tabooAwardRow.appendChild(btn);
    });
  }

  function startTabooTimer() {
    stopTabooTimer();
    tabooRemaining = 45;
    tabooTimerEl.textContent = "45";
    tabooTimerEl.classList.remove("danger");
    sfx.open();

    tabooInterval = setInterval(() => {
      tabooRemaining -= 1;
      tabooTimerEl.textContent = String(tabooRemaining);
      if (tabooRemaining <= 10 && tabooRemaining > 0) {
        tabooTimerEl.classList.add("danger");
      }
      if (tabooRemaining <= 0) {
        stopTabooTimer();
        tabooTimerEl.textContent = "TIME";
        sfx.timeUp();
      }
    }, 1000);
  }

  $("tabooBtn").addEventListener("click", () => {
    stopTabooTimer();
    tabooRemaining = 45;
    tabooTimerEl.textContent = "45";
    tabooTimerEl.classList.remove("danger");
    tabooRoundPoints = 0;
    renderTabooCard();
    renderTabooAwardButtons();
    tabooModal.classList.remove("hidden");
  });

  $("closeTabooBtn").addEventListener("click", () => {
    stopTabooTimer();
    tabooModal.classList.add("hidden");
  });

  $("tabooStartBtn").addEventListener("click", startTabooTimer);
  $("tabooGotItBtn").addEventListener("click", () => {
    sfx.correct();
    tabooRoundPoints += 200;
    tabooIdx = (tabooIdx + 1) % MATTIA_TABOO_CARDS.length;
    renderTabooCard();
  });

  $("tabooBuzzBtn").addEventListener("click", () => {
    sfx.wrong();
    tabooRoundPoints -= 100;
    tabooIdx = (tabooIdx + 1) % MATTIA_TABOO_CARDS.length;
    renderTabooCard();
  });

  $("tabooNextBtn").addEventListener("click", () => {
    tabooIdx = (tabooIdx + 1) % MATTIA_TABOO_CARDS.length;
    renderTabooCard();
  });

  // =========================
  // TTS & Italian Tip Helper
  // =========================
  function speakSlowEnglish(text) {
    if (!("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const clean = String(text || "").replace(/[🟢🔴⏰🍕🇮🇹🇬🇧🇫🇷🎢⚡🛠️🎙️🚀🏆❌✅]/g, "").trim();
      if (!clean) return;
      const u = new SpeechSynthesisUtterance(clean);
      u.lang = "en-GB";
      u.rate = 0.93;
      window.speechSynthesis.speak(u);
    } catch (_) {}
  }

  if ($("speakClueBtn")) {
    $("speakClueBtn").addEventListener("click", () => {
      const ansVisible = !answerBox.classList.contains("hidden");
      const textToRead = ansVisible ? `${clueText.textContent}. ${answerText.textContent}` : clueText.textContent;
      speakSlowEnglish(textToRead);
    });
  }

  if ($("speakFinalBtn")) {
    $("speakFinalBtn").addEventListener("click", () => {
      const ansVisible = !finalAnswerBox.classList.contains("hidden");
      const textToRead = ansVisible ? `${finalClueText.textContent}. ${finalAnswerText.textContent}` : finalClueText.textContent;
      speakSlowEnglish(textToRead);
    });
  }

  const translationCache = new Map();

  async function translateText(text, targetLang = "it") {
    const clean = (text || "").trim();
    if (!clean) return "";
    const cacheKey = `${targetLang}:${clean}`;
    if (translationCache.has(cacheKey)) return translationCache.get(cacheKey);

    try {
      const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${targetLang}&dt=t&q=${encodeURIComponent(clean)}`;
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        const translated = (data?.[0] || []).map((part) => part?.[0] || "").join("").trim();
        if (translated) {
          translationCache.set(cacheKey, translated);
          return translated;
        }
      }
    } catch (_) {}

    return null;
  }

  async function handleTranslateClick(btn, boxEl, textEl, getSourceText, getDirectItalian) {
    if (!boxEl.classList.contains("hidden")) {
      boxEl.classList.add("hidden");
      return;
    }

    if (typeof getDirectItalian === "function") {
      const direct = getDirectItalian();
      if (direct) {
        textEl.textContent = direct;
        boxEl.classList.remove("hidden");
        return;
      }
    }

    const source = getSourceText();
    const originalLabel = btn.textContent;
    btn.disabled = true;
    btn.textContent = "⏳...";
    const translated = await translateText(source, "it");
    btn.disabled = false;
    btn.textContent = originalLabel;

    if (translated) {
      textEl.textContent = translated;
      boxEl.classList.remove("hidden");
    }
  }

  $("translateClueBtn").addEventListener("click", () => {
    const clue = clueText.textContent;
    const ansVisible = !answerBox.classList.contains("hidden");
    const source = ansVisible ? `${clue}\n\nAnswer: ${answerText.textContent}` : clue;
    handleTranslateClick(
      $("translateClueBtn"),
      $("clueTranslateBox"),
      $("clueTranslateText"),
      () => source,
      () => activeTile?.item?.italian
    );
  });

  $("translateFinalBtn").addEventListener("click", () => {
    handleTranslateClick(
      $("translateFinalBtn"),
      $("finalTranslateBox"),
      $("finalTranslateText"),
      () => finalClueText.textContent,
      () => state.deck?.final?.italian
    );
  });

  $("translateBlitzBtn").addEventListener("click", () => {
    handleTranslateClick(
      $("translateBlitzBtn"),
      $("blitzTranslateBox"),
      $("blitzTranslateText"),
      () => blitzPromptEl.textContent,
      () => MATTIA_BLITZ_ITALIAN[blitzIdx]
    );
  });

  $("translateTabooBtn").addEventListener("click", () => {
    const card = MATTIA_TABOO_CARDS[tabooIdx];
    handleTranslateClick(
      $("translateTabooBtn"),
      $("tabooTranslateBox"),
      $("tabooTranslateText"),
      () => card.target,
      () => card?.italian
    );
  });

  // =========================
  // Bonus Round 3: Structure Sprint
  // =========================
  const MATTIA_STRUCTURE_TOPICS = [
    {
      topic: "Your Christmas Holiday Plans",
      framework: "FIXED • INTENTION • MAYBE",
      phases: ["1. FIXED PLAN", "2. PERSONAL GOAL", "3. MAYBE / OPEN"],
      tips: [
        "1. Fixed Plan (Present Continuous): e.g., 'Before Christmas, I'm going to Milan for the match.'",
        "2. Personal Intention (going to): e.g., 'During my break, I'm going to rest and go to the gym.'",
        "3. Open Idea (will / maybe): e.g., 'Maybe my friends and I will go out—we will decide day by day.'"
      ]
    },
    {
      topic: "How We Build & Test the UK Ride",
      framework: "STEP 1 • STEP 2 • STEP 3",
      phases: ["1. TEST IN ITALY", "2. SHIP TO UK", "3. OPEN THE RIDE"],
      tips: [
        "Step 1: 'First, we are going to test the ride at our company in Italy.'",
        "Step 2: 'As soon as it passes the test, we will send it to England.'",
        "Step 3: 'Our technicians will install it, and the park will open it!'"
      ]
    },
    {
      topic: "My Work: Past • Present • Future",
      framework: "PAST • PRESENT • FUTURE",
      phases: ["1. LAST MONTH", "2. THIS WEEK", "3. NEXT YEAR"],
      tips: [
        "Past: 'Last month, I went to Paris and tested a new ride.'",
        "Present: 'This week, I am writing the report and working on a UK ride.'",
        "Future: 'Next year, I am going to improve my English even more!'"
      ]
    }
  ];

  const structureModal = $("structureModal");
  const structureTimerEl = $("structureTimer");
  const structureFrameworkBadge = $("structureFrameworkBadge");
  const structureCounterLabel = $("structureCounterLabel");
  const structurePromptEl = $("structurePrompt");
  const structureTipEl = $("structureTip");
  const structurePhaseBtns = [...document.querySelectorAll("#structurePhases .phase-pill")];
  const structureAwardRow = $("structureAwardRow");
  const fillerCountEl = $("fillerCount");

  let structureTopicIdx = 0;
  let structurePhaseIdx = 0;
  let structureInterval = null;
  let structureRemaining = 60;
  let fillerSlips = 0;

  function stopStructureTimer() {
    if (structureInterval) {
      clearInterval(structureInterval);
      structureInterval = null;
    }
  }

  function renderStructureView() {
    stopStructureTimer();
    if (structureTopicIdx >= MATTIA_STRUCTURE_TOPICS.length) structureTopicIdx = 0;
    structureRemaining = 60;
    structureTimerEl.textContent = "60";
    structureTimerEl.classList.remove("danger");

    const item = MATTIA_STRUCTURE_TOPICS[structureTopicIdx];
    structureFrameworkBadge.textContent = item.framework;
    structureCounterLabel.textContent = `Topic ${structureTopicIdx + 1} of ${MATTIA_STRUCTURE_TOPICS.length}`;
    structurePromptEl.textContent = item.topic;
    structureTipEl.textContent = item.tips[structurePhaseIdx];

    structurePhaseBtns.forEach((btn, i) => {
      btn.textContent = item.phases[i];
      btn.classList.toggle("active", i === structurePhaseIdx);
      btn.classList.toggle("done", i < structurePhaseIdx);
    });
  }

  function renderStructureAwardButtons() {
    structureAwardRow.innerHTML = "";
    state.players.forEach((player, idx) => {
      const group = document.createElement("div");
      group.className = "award-group";

      const label = document.createElement("span");
      label.className = "award-player-label";
      label.textContent = player.name;

      const phaseBtn = document.createElement("button");
      phaseBtn.type = "button";
      phaseBtn.className = "btn btn-secondary";
      phaseBtn.textContent = "+$150 (Phase)";
      phaseBtn.onclick = () => {
        sfx.open();
        player.score += 150;
        saveState();
        renderScoreboard();
      };

      const cleanBtn = document.createElement("button");
      cleanBtn.type = "button";
      cleanBtn.className = "btn btn-green";
      cleanBtn.textContent = "+$500 (Clean Sprint!)";
      cleanBtn.onclick = () => {
        sfx.correct();
        player.score += 500;
        state.activePlayerIdx = idx;
        saveState();
        renderScoreboard();
      };

      group.append(label, phaseBtn, cleanBtn);
      structureAwardRow.appendChild(group);
    });
  }

  function startStructureTimer() {
    stopStructureTimer();
    structureRemaining = 60;
    structureTimerEl.textContent = "60";
    structureTimerEl.classList.remove("danger");
    sfx.open();

    structureInterval = setInterval(() => {
      structureRemaining -= 1;
      structureTimerEl.textContent = String(structureRemaining);
      if (structureRemaining <= 5 && structureRemaining > 0) {
        structureTimerEl.classList.add("danger");
      }
      if (structureRemaining <= 0) {
        stopStructureTimer();
        structureTimerEl.textContent = "TIME";
        sfx.timeUp();
      }
    }, 1000);
  }

  structurePhaseBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      structurePhaseIdx = Number(btn.dataset.phase);
      renderStructureView();
    });
  });

  $("structureBtn").addEventListener("click", () => {
    structurePhaseIdx = 0;
    fillerSlips = 0;
    fillerCountEl.textContent = "0";
    renderStructureView();
    renderStructureAwardButtons();
    structureModal.classList.remove("hidden");
  });

  $("closeStructureBtn").addEventListener("click", () => {
    stopStructureTimer();
    structureModal.classList.add("hidden");
  });

  $("structureStartBtn").addEventListener("click", startStructureTimer);

  $("structureNextPhaseBtn").addEventListener("click", () => {
    structurePhaseIdx = (structurePhaseIdx + 1) % 3;
    renderStructureView();
  });

  $("structureNextTopicBtn").addEventListener("click", () => {
    structureTopicIdx = (structureTopicIdx + 1) % MATTIA_STRUCTURE_TOPICS.length;
    structurePhaseIdx = 0;
    fillerSlips = 0;
    fillerCountEl.textContent = "0";
    renderStructureView();
  });

  $("fillerPlusBtn").addEventListener("click", () => {
    sfx.wrong();
    fillerSlips += 1;
    fillerCountEl.textContent = String(fillerSlips);
  });

  $("fillerResetBtn").addEventListener("click", () => {
    fillerSlips = 0;
    fillerCountEl.textContent = "0";
  });

  // How to Play Modal
  const howToPlayModal = $("howToPlayModal");
  if ($("howToPlayBtn") && howToPlayModal) {
    $("howToPlayBtn").addEventListener("click", () => {
      sfx.open();
      howToPlayModal.classList.remove("hidden");
    });
  }
  if ($("closeHowToPlayBtn") && howToPlayModal) {
    $("closeHowToPlayBtn").addEventListener("click", () => {
      howToPlayModal.classList.add("hidden");
    });
  }
  if ($("startFromHowToBtn") && howToPlayModal) {
    $("startFromHowToBtn").addEventListener("click", () => {
      sfx.correct();
      howToPlayModal.classList.add("hidden");
    });
  }
  if ($("speakHowToPhraseBtn")) {
    $("speakHowToPhraseBtn").addEventListener("click", () => {
      speakSlowEnglish("The Future for two hundred, please!");
    });
  }

  // Init
  loadState();
  populatePresetSelect();
  timerSelect.value = String(state.timerSeconds);
  soundToggleBtn.textContent = state.soundEnabled ? "🔊 Sound On" : "🔇 Sound Off";
  musicToggleBtn.textContent = state.musicEnabled ? "🎵 Music On" : "🔇 Music Off";
  renderScoreboard();
  renderBoard();
})();
