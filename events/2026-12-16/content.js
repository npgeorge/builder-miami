window.DECEMBER_ROUNDTABLE = {
  "eventInfo": {
    "title": "Agent Economies, Code as Speech, & Quantum-Safe Money",
    "summary": "Thirty years ago, the fight over encryption was about who could read your mail. Today, that same fight extends to the intelligence we run, the economies our agents create, and the money we carry into a quantum future.",
    "date": "2026-12-16",
    "hosts": [
      "Nicholas George",
      "Conor Okus"
    ],
    "start": "2026-12-16T18:30:00-05:00",
    "end": "2026-12-16T20:30:00-05:00",
    "venue": "The Dock Miami",
    "address": "400 NW 26th Street, Miami, Florida",
    "artwork": {
      "day": {
        "src": "/assets/phil-zimmermann-key-biscayne-refined-day.png",
        "alt": "A carved bust of Phil Zimmermann wearing the RSA warning shirt, with a sailboat and the Cape Florida lighthouse behind him."
      },
      "night": {
        "src": "/assets/phil-zimmermann-key-biscayne-refined-night.png",
        "alt": "A stone bust of Phil Zimmermann in dark glasses and the RSA warning shirt, with a moonlit sailboat and the glowing Cape Florida lighthouse."
      }
    }
  },
  "topics": [
    {
      "id": "build",
      "word": "Build",
      "title": "As we approach building at the speed of thought, does imagination become the bottleneck?",
      "subtitle": "Interfaces After Chat · Physical Production · Machine Proofs",
      "intro": "New interfaces are changing how we express ideas, intelligent machines are changing how we bring them into the physical world, and automated reasoning is opening up frontiers of discovery previously beyond human reach.",
      "term": "A formal proof is a chain of steps a computer can check against precise rules. People still have to decide whether the starting assumptions describe the right problem.",
      "cases": [
        {
          "id": "build-1",
          "label": "Interfaces After Chat",
          "focusLabel": "Interfaces",
          "overviewSourceCount": 4,
          "title": "A button for one good idea",
          "type": "Sources & Discussion",
          "date": "December 2026",
          "overview": "You can dictate silently through headphones, control devices by voice, or select a message on smart glasses with a pinch.",
          "body": "A commuter mouths a message on a train. A project lead scans a dozen tasks. Both want to direct software quickly, but they need very different kinds of feedback.",
          "discussionPoints": [
            "Tacit and Orrorin try to make input possible without a keyboard.",
            "Lapham and Schaad ask how people can see and steer more work at once.",
            "A device with one job forces you to choose which decision stays with the user."
          ],
          "questions": [
            "What is the final UI in the world of agentic hardware? Will a single one dominate or will there be many?",
            "How do you correct an agent without interrupting everything else?",
            "What should we build with one button?"
          ],
          "nudges": [
            "Name a task you did today and the moment you had to stop to type.",
            "Compare a private gesture with a shared board that lets a teammate step in.",
            "Try a pocket Spanish tutor or a Bitcoin dictionary. Decide what a tap, a hold and a mistake should do."
          ],
          "evidence": [
            "D311",
            "skydive",
            "D146",
            "D139",
            "D219"
          ],
          "focusRelated": {
            "D219": ["D232"]
          },
          "reading": [
            "D232",
            "D008",
            "D381",
            "D398",
            "D466",
            "D510",
            "D546",
            "D031",
            "D056",
            "D167",
            "D181",
            "D368",
            "D447",
            "D588",
            "D663",
            "D713",
            "D770",
            "D287",
            "D341",
            "D371",
            "D389",
            "D651",
            "D662",
            "D712",
            "D717"
          ],
          "preview": {
            "src": "previews/inanimate.jpg",
            "source": "D146",
            "caption": "Inanimate WORKS",
            "alt": "A green illuminated Inanimate display on a desk."
          }
        },
        {
          "id": "build-2",
          "label": "From Design to Factory",
          "focusLabel": "Factories",
          "overviewSourceCount": 4,
          "title": "The part that takes six months",
          "type": "Sources & Discussion",
          "date": "December 2026",
          "overview": "Amca redesigns hard-to-source parts and LEAP 71 turns design rules into hardware. April’s gloves record hand movements, and Physical Intelligence’s π₁ assembles a wire harness.",
          "body": "A supplier stops making a part that a customer still needs. Software can propose a replacement quickly. The customer needs to know that the new part fits, survives repeated use and can be made again.",
          "discussionPoints": [
            "Amca’s approach starts with gaps in existing supply chains.",
            "April’s gloves capture a demonstration. Repeating the task in a different setting is a separate test.",
            "Czinger’s integrated design can simplify assembly while changing the cost of a repair."
          ],
          "questions": [
            "As the physical world becomes programmable, can factories learn to build as fast as we can design?",
            "Who benefits when a factory can learn a new task by watching?",
            "Which bottleneck could a small team remove?"
          ],
          "nudges": [
            "Pick a part and follow it through tooling, supply, testing and sign-off.",
            "Consider the worker who demonstrates the task and the shop that owns the recording.",
            "Start with a local repair shop and find a part it spends weeks waiting for."
          ],
          "evidence": [
            "D659",
            "D201",
            "physicalIntelligencePi1",
            "D186",
            "D618"
          ],
          "focusRelated": {
            "D186": ["D709"]
          },
          "reading": [
            "D709",
            "D189",
            "D306",
            "D309",
            "D325",
            "D408",
            "D503",
            "D529",
            "D534",
            "D555",
            "D748",
            "D109",
            "D100",
            "D328",
            "D384",
            "D574",
            "D660",
            "D732",
            "D206",
            "D044",
            "D187",
            "D207",
            "D214",
            "D218",
            "D244",
            "D264",
            "D269",
            "D286",
            "D292",
            "D423",
            "D601",
            "D001",
            "D007",
            "D224",
            "D293",
            "D438",
            "D671",
            "D711",
            "D318",
            "D599",
            "D545"
          ],
          "preview": {
            "src": "previews/leap-71.jpg",
            "source": "D186",
            "url": "https://x.com/leap_71/status/2125811363650089388/photo/1",
            "caption": "LEAP 71",
            "alt": "Cutaway of a silver LEAP 71 component showing branching channels inside the housing."
          }
        },
        {
          "id": "build-3",
          "label": "Proofs Nobody Can Read",
          "focusLabel": "Proofs",
          "overviewSourceCount": 4,
          "title": "Who checks the checker?",
          "type": "Sources & Discussion",
          "date": "December 2026",
          "overview": "A proposed Riemann proof, a scan of federal statutes and a study of suspicious data all put machines in the reviewer’s chair.",
          "body": "A large formal proof separates two jobs. A program can check each step against a set of rules. An expert still has to establish that the statement captures the original problem.",
          "discussionPoints": [
            "The Riemann paper presents the author’s claim. Independent mathematical review matters.",
            "Lexifina’s cross-reference findings give a legal reviewer somewhere to start.",
            "A statistical pattern can flag a dataset for review without establishing misconduct."
          ],
          "questions": [
            "If humans can't prove proofs, do they still count?",
            "What can a checker miss even when every step passes?",
            "What public claim would you make independently checkable?"
          ],
          "nudges": [
            "Describe the one part you would ask an independent team to reproduce.",
            "A correct proof can answer the wrong question. A broken reference can still have a clear legal meaning.",
            "Pick a local ordinance, a research chart or a spending rule and write down the assumptions."
          ],
          "evidence": [
            "D025",
            "D625",
            "D722",
            "D609",
            "formalGenPost"
          ],
          "focusRelated": {
            "D025": ["D067", "D036"]
          },
          "reading": [
            "D628",
            "D036",
            "D067",
            "D724",
            "D043",
            "D064",
            "D071",
            "D153",
            "D158",
            "D220",
            "D236",
            "D270",
            "D346",
            "D390",
            "D392",
            "D595",
            "D165",
            "D033",
            "D040",
            "D137",
            "D160",
            "D278",
            "D288",
            "D404",
            "D434",
            "D608"
          ],
          "preview": {
            "src": "previews/riemann-zeta.webp",
            "source": "D025",
            "caption": "The Riemann Hypothesis",
            "alt": "Teal and amber spirals in a Newton fractal of the Riemann zeta function."
          }
        }
      ]
    },
    {
      "id": "own",
      "word": "Own",
      "title": "Who owns the intelligence you spend a lifetime developing?",
      "subtitle": "Local Models · Personal Training · Trust & Privacy",
      "intro": "The ability to train models on our own experiences and run them independently is turning human expertise into something we can preserve, reproduce and potentially lose.",
      "closing": {
        "recap": "Local models let you choose where your AI runs. Personal training lets you teach it your craft. Thou lets you carry your preferences and boundaries between compatible agents.",
        "thought": "What self-custody did for money, something like Thou could begin to do for personal intelligence."
      },
      "term": "Model weights are the numbers a model learns during training. An adapter is a smaller set of changes you can save separately to customize it.",
      "cases": [
        {
          "id": "own-1",
          "label": "A Model on Your Desk",
          "focusLabel": "Local Models",
          "overviewSourceCount": 4,
          "title": "What do you still need the cloud for?",
          "type": "Sources & Discussion",
          "date": "December 2026",
          "overview": "Inkling and Qwen run on personal computers, while Magnitude splits larger models across GPU memory, system RAM, and an SSD.",
          "body": "A lawyer wants help finding a clause in a confidential contract. A local model could keep the draft on the desk, if the rest of the workflow stays local too.",
          "discussionPoints": [
            "Harvey’s results concern particular legal tasks. Try a different domain before generalizing.",
            "Magnitude trades speed against the amount of fast memory available.",
            "The Qwen startup demo asks how little supporting software a model really needs."
          ],
          "questions": [
            "Which part of your work could run offline today?",
            "When is a local model worth maintaining?",
            "How would you run a fair local test?"
          ],
          "nudges": [
            "Pick a recurring task with a clear pass or fail condition.",
            "Compare privacy, speed, equipment, updates and the cost of a wrong answer.",
            "Give two models the same examples and have a colleague judge the answers blind."
          ],
          "evidence": [
            "D017",
            "D435",
            "D736",
            "D161",
            "D152"
          ],
          "reading": [
            "D005",
            "D330",
            "D416",
            "D581",
            "D612",
            "D004",
            "D018",
            "D038",
            "D065",
            "D069",
            "D075",
            "D078",
            "D081",
            "D093",
            "D112",
            "D283",
            "D312",
            "D324",
            "D336",
            "D354",
            "D399",
            "D424",
            "D432",
            "D480",
            "D635",
            "D699",
            "D002",
            "D003",
            "D022",
            "D053",
            "D088",
            "D159",
            "D164",
            "D174",
            "D308",
            "D315",
            "D332",
            "D366",
            "D752",
            "D095",
            "D723"
          ],
          "preview": {
            "src": "previews/inkling-mini.png",
            "source": "D017",
            "caption": "Inkling 2 Mini",
            "alt": "The black Thinking Machines Lab mark on white."
          }
        },
        {
          "id": "own-2",
          "label": "A Model Trained on You",
          "focusLabel": "Personal Training",
          "title": "Can you take your taste with you?",
          "type": "Sources & Discussion",
          "date": "December 2026",
          "overview": "Sonilo trains models on a company’s own footage, developers adapt them to specific tools, and one creator trained Inkling on 397 viral TikToks.",
          "body": "An editor can recognize the right clip before knowing how to describe it. A small set of accepted and rejected examples may capture some of that judgment.",
          "discussionPoints": [
            "Sonilo Lab uses a platform’s own footage to teach a model its creative style.",
            "A model can learn the conventions of a particular tool or a creator’s visual style.",
            "Hold back a few new examples to see whether the model learned a preference or memorized a list."
          ],
          "questions": [
            "Can we turn personal taste and professional expertise into intelligence we own?",
            "Who owns the result of training on a team’s work?",
            "What would a portable preference file look like?"
          ],
          "nudges": [
            "Choose a judgment call you make often but find hard to explain.",
            "Separate the original examples, the learned changes and the right to reuse either.",
            "Try moving the same preferences between two models and compare what survives."
          ],
          "evidence": [
            "D342",
            "D145",
            "D375",
            "D225",
            "D689"
          ],
          "reading": [
            "D150",
            "D045",
            "D179",
            "D083",
            "D215",
            "D279",
            "D305",
            "D092",
            "D216"
          ],
          "preview": {
            "src": "previews/sonilo-double.webp",
            "source": "D342",
            "caption": "Sonilo Lab",
            "alt": "A filmmaker faces her own limestone double against a vivid red background."
          }
        },
        {
          "id": "own-3",
          "label": "Whose Side Is Your Model On?",
          "focusLabel": "Trust & Privacy",
          "title": "When a private conversation becomes an asset",
          "type": "Sources & Discussion",
          "date": "December 2026",
          "overview": "Character.AI proposed selling chat histories, Claude Code slowed down under a revised prompt, and Thou lets you keep your agent’s rules on your own computer.",
          "body": "TechCrunch reported that Character.AI proposed auctioning account data that included conversations. State attorneys general objected. What meaning does a privacy promise have if the company making it goes away?",
          "discussionPoints": [
            "Distinguish a proposed sale from a completed transfer. Ask who can object and when.",
            "In a 224-session follow-up, Claude Code took 25% longer on GPU tasks when told its output would train another model without human review. Pass rates were similar. The study didn’t establish intent.",
            "Thou stores your preferences and rules in files you can read, edit and take to another compatible agent. A rule like “ask before sending email” can carry over to a new session."
          ],
          "questions": [
            "If you rent the AI, who owns your conversations, your strategy, your life’s work?",
            "When do you stop checking a model’s judgment?",
            "What would you put in a personal AI exit plan?"
          ],
          "nudges": [
            "What would a stranger learn from a decade of your chats?",
            "What evidence would distinguish deliberate delay from extra time spent checking an answer?",
            "Sketch how someone could inspect, export and delete their history or keep it entirely on their device."
          ],
          "evidence": [
            "character",
            "D241",
            "D702",
            "D222",
            "D104"
          ],
          "reading": [
            "D243",
            "D405",
            "D410",
            "D266",
            "D372",
            "D496",
            "D622",
            "D230",
            "D527",
            "D570",
            "D238",
            "D277",
            "D023",
            "D122",
            "D572",
            "D616",
            "D105",
            "D199",
            "D237",
            "D246",
            "D261",
            "D290",
            "D291",
            "D323",
            "D571",
            "D577",
            "D649",
            "D715",
            "D721",
            "D247",
            "D248",
            "D089",
            "D136",
            "D275",
            "D340",
            "D367",
            "D470",
            "D063",
            "D229"
          ],
          "preview": {
            "src": "previews/character-ai.png",
            "source": "character",
            "caption": "TechCrunch · Character.AI",
            "alt": "A colorful illustrated avatar on Character.AI."
          }
        }
      ]
    },
    {
      "id": "agents",
      "word": "Delegate",
      "title": "How does the economy change when intelligence can organize, produce and trade autonomously?",
      "subtitle": "Orchestrating Intelligence · The Next Billion Buyers · AI on Main Street",
      "intro": "From coordinating thousands of agents to purchasing services a few cents at a time, the building blocks of an agent economy are emerging and making their way onto Main Street.",
      "term": "An agent can take actions for you. A harness is the software around it that supplies tools, keeps track of the work and sets limits.",
      "cases": [
        {
          "id": "agents-1",
          "label": "Orchestrating Intelligence",
          "focusLabel": "Orchestration",
          "overviewSourceCount": 5,
          "title": "Put the org chart on trial",
          "type": "Sources & Discussion",
          "date": "December 2026",
          "overview": "Martin Casado describes how agents lose the thread on long tasks. ASRI tests teams of four, Hugging Face shows how to coordinate thousands, and Microsoft’s Freehand lets agents plan their own work.",
          "body": "Imagine preparing this roundtable with ten assistants. Give each a topic and they may repeat one another. Add a manager and they may spend half the evening reporting progress.",
          "discussionPoints": [
            "The management study tests how teams divide and check difficult problems.",
            "Freehand asks whether some models work better with fewer prescribed steps.",
            "The lamp workshop flips the arrangement by putting a model in charge of people."
          ],
          "questions": [
            "How do we orchestrate intelligence without imposing the limitations of human organizational structures?",
            "When does coordination cost more than another worker saves?",
            "How could we test two ways of running the same team?"
          ],
          "nudges": [
            "Choose one real assignment and name who gets to mark it done.",
            "Count the handoffs, repeated work and time someone spends reviewing the result.",
            "Give both teams the same budget, deadline and independent reviewer."
          ],
          "evidence": [
            "D259",
            "D369",
            "D194",
            "D578",
            "situationalAwarenessLetter5"
          ],
          "focusRelated": {
            "situationalAwarenessLetter5": ["D171"]
          },
          "reading": [
            "D171",
            "D143",
            "D378",
            "D514",
            "D013",
            "D084",
            "D129",
            "D141",
            "D195",
            "D217",
            "D221",
            "D251",
            "D297",
            "D348",
            "D421",
            "D549",
            "D583",
            "D624",
            "D170",
            "D197",
            "D240",
            "D253",
            "D254",
            "D256",
            "D268",
            "D271",
            "D276",
            "D380",
            "D580",
            "D639",
            "D516",
            "D258"
          ],
          "preview": {
            "src": "previews/managing-the-swarm.webp",
            "source": "D369",
            "caption": "ASRI · Managing agents",
            "alt": "A sculpted limestone hand guides a flock of golden origami birds across a deep blue sky."
          }
        },
        {
          "id": "agents-2",
          "label": "The Next Billion Buyers",
          "focusLabel": "Buyers",
          "overviewSourceCount": 4,
          "title": "A storefront for a buyer that never browses",
          "type": "Sources & Discussion",
          "date": "December 2026",
          "overview": "Stripe tracks how much AI agents spend, and a16z studies how they choose products. Mireye says Perplexity paid $2.20 for data to narrow a land search from 327 parcels to three.",
          "body": "Someone asks an assistant to find land for twelve cabins. A specialist database charges for a search. At what point did a request for advice become permission to spend?",
          "discussionPoints": [
            "Stripe’s data offers one view of when money actually changes hands.",
            "Using AI to research a purchase and authorizing it to pay are separate actions.",
            "A store for agents could make tools easier to find while giving one distributor a great deal of power."
          ],
          "questions": [
            "What new businesses become possible when billions of AI agents can discover, negotiate and transact at virtually zero cost?",
            "Who wins when a shopper never sees an ad?",
            "How would you let an agent book a room for our next event?"
          ],
          "nudges": [
            "What could you sell for a penny if you could reach a billion buyers?",
            "Compare the merchant with the best offer to the platform that chooses which offers an agent can see.",
            "Give it a budget, a head count and a cancellation rule. Where should it stop to ask us?"
          ],
          "evidence": [
            "D102",
            "D124",
            "D015",
            "D523",
            "D551"
          ],
          "reading": [
            "D204",
            "D074",
            "D730",
            "D249",
            "D535",
            "D085"
          ],
          "preview": {
            "src": "previews/agent-land-search.webp",
            "source": "D015",
            "caption": "Mireye · Land search",
            "alt": "A robotic hand holds a miniature plot of land with pine trees and an A-frame cabin."
          }
        },
        {
          "id": "agents-3",
          "label": "AI on Main Street",
          "focusLabel": "Small Business",
          "title": "A custom tool for a neighborhood shop",
          "type": "Sources & Discussion",
          "date": "December 2026",
          "overview": "OpenWorks helped a gift shop track over 1,000 products. Obvious uses agents to test software, and Google’s Gemini Minis let teams share an agent for a specific job.",
          "body": "Tiny Things, a gift shop in Fargo, sells more than a thousand miniatures. The owners wanted to know which bestsellers needed restocking. An OpenWorks partner helped them build a dashboard that works with the inventory tools they already use.",
          "discussionPoints": [
            "OpenWorks pairs owners with a local partner for free. The owner picks the project and learns to run it.",
            "Obvious agents test code changes and record the results for review. Who at the shop could check that the reorder counts are right?",
            "A team can give a Gemini Mini a recurring job. Consider which files it would need to prepare a weekly inventory report."
          ],
          "questions": [
            "What could a small business build for itself that it once had to outsource?",
            "Who answers for a costly mistake made by an agent?",
            "Which service could a small team now offer its neighborhood?"
          ],
          "nudges": [
            "Think of a local business you know. What job still takes the owner hours after closing?",
            "Look for exclusions, approval rights and a named person who can resolve a claim.",
            "Choose a job that was too expensive before and price in human review."
          ],
          "evidence": [
            "D116",
            "D564",
            "D664",
            "D760",
            "D487"
          ],
          "reading": [
            "D058",
            "D350",
            "D482",
            "D531",
            "D746",
            "D051",
            "D049",
            "D054",
            "D228",
            "D245",
            "D250",
            "D284",
            "D319",
            "D326",
            "D364",
            "D377",
            "D656",
            "D737",
            "D080",
            "D157",
            "D203",
            "D280",
            "D567"
          ],
          "preview": {
            "src": "previews/openworks-shop.webp",
            "source": "D116",
            "caption": "OpenAI · OpenWorks",
            "alt": "Fingertips place a brass sunburst on a miniature Art Deco gift shop with a striped awning."
          }
        }
      ]
    },
    {
      "id": "power",
      "word": "Govern",
      "title": "If code is speech, who, if anyone, should decide when it becomes too powerful to share?",
      "subtitle": "Open Weights · Cryptography · Political Power",
      "intro": "Thirty years after the fight over PGP, the battle for open intelligence extends to the models we download, the mathematics we can challenge and the discoveries we can share.",
      "term": "Open weights let people run a copy of a trained model. The license, training code and underlying data can each come with different restrictions.",
      "cases": [
        {
          "id": "power-1",
          "label": "Code as Speech",
          "overviewSourceCount": 4,
          "focusLabel": "Open Weights",
          "title": "The Right to Publish Model Weights",
          "type": "Sources & Discussion",
          "date": "December 2026",
          "overview": "TRACE would require registration for certain model downloads. SAFE AI would require some labs to notify regulators before release. A proposed 28th Amendment would protect AI chats about intimate matters.",
          "body": "A public agency can choose what software it buys. Requiring people to identify themselves before downloading a file is a much broader intervention. The scope of each proposal matters.",
          "discussionPoints": [
            "Compare Masad’s T-shirt thought experiment with the shirt on Zimmermann’s bust. Does it matter how someone receives the file?",
            "Read the TRACE proposal and SAFE AI draft side by side. Who has to comply in each case?",
            "Łukasz Olejnik argues that SAFE AI could effectively ban open weights if labs remain liable after others fine-tune their models.",
            "Compare a restriction on one buyer’s purchases with a limit on everyone’s access."
          ],
          "questions": [
            "Who can download a model?",
            "Who bears the cost of checking identities?",
            "How could a small lab explain what it releases?"
          ],
          "nudges": [
            "Would you need to show ID to download the same weights you could read on a T-shirt?",
            "Consider a student, an independent developer and a platform serving millions of people.",
            "Design a plain-language model card that lists rights, limits and where to report a problem."
          ],
          "evidence": [
            "D683",
            "D684",
            "D569",
            "freeMindsAmendment",
            "D705"
          ],
          "focusRelated": {
            "D569": ["olejnikSafeAI"],
            "freeMindsAmendment": ["D755"]
          },
          "reading": [
            "olejnikSafeAI",
            "D755",
            "D020",
            "D728",
            "D688",
            "D744",
            "D090",
            "D148",
            "D334",
            "D358",
            "D362",
            "D669",
            "D676",
            "D682",
            "D707",
            "D718",
            "D029",
            "D060",
            "D188",
            "D333",
            "D448",
            "D552",
            "D568",
            "D627",
            "D677",
            "D687",
            "D719",
            "D720",
            "D735",
            "D604"
          ],
          "preview": {
            "src": "previews/come-and-trace-it-engraved.webp",
            "source": "D683",
            "caption": "Amjad Masad’s post",
            "alt": "A dark green rattlesnake coils in front of a terracotta sunrise above the words “COME AND TRACE IT” on ivory linen."
          }
        },
        {
          "id": "power-2",
          "label": "The New Cryptography Wars",
          "focusLabel": "Cryptography",
          "overviewSourceCount": 4,
          "title": "How much evidence should a warning require?",
          "type": "Sources & Discussion",
          "date": "December 2026",
          "overview": "Thirty years after Zimmermann fought for the right to encrypt, a new battle is emerging over the right to research, challenge and strengthen cryptography.",
          "body": "A recommendation to prepare for future computing power can travel as a claim that today’s encryption has already failed. The two claims need different evidence.",
          "discussionPoints": [
            "Zimmermann made private email available to anyone. Cloudflare now wants providers to move faster on post-quantum encryption.",
            "Nine Bitcoin developers are preparing proposals for new signatures. Nick Szabo asks what evidence should justify an upgrade.",
            "Anthropic restricts certain kinds of cryptanalysis. Rob Hamilton reports that AI safety restrictions interrupted some reviews of the proposed SHRINCS signature scheme."
          ],
          "questions": [
            "Are we witnessing a cryptographic breakthrough or a coordinated panic? Without the freedom to challenge the math, how would we know?",
            "Who gets to decide what researchers can publish?",
            "What would a useful public risk notice say?"
          ],
          "nudges": [
            "Separate a published result, an official recommendation and a rumor.",
            "Consider a lab, a government agency and the people who rely on private communications.",
            "Write three lines covering what is known, what remains uncertain and when to expect an update."
          ],
          "evidence": [
            "pgp",
            "D386",
            "D407",
            "anthropicCryptanalysis",
            "D561"
          ],
          "focusRelated": {
            "D407": ["szaboUpgrades"],
            "anthropicCryptanalysis": ["hamiltonShrincs"]
          },
          "reading": [
            "szaboUpgrades",
            "hamiltonShrincs",
            "D666",
            "D388",
            "D397",
            "D086",
            "D134",
            "D352",
            "D360",
            "D494",
            "D536",
            "D757",
            "D557",
            "D585",
            "D692",
            "D739",
            "D177",
            "D227",
            "D265",
            "D344",
            "D419",
            "D471",
            "D478",
            "D512",
            "D521",
            "D525",
            "D538",
            "D539",
            "D605",
            "D620",
            "D693",
            "D765",
            "D263",
            "D533",
            "D566",
            "D602",
            "D603",
            "D621",
            "D062",
            "D077",
            "D117",
            "D457",
            "D518",
            "D522",
            "D524",
            "D526",
            "D548",
            "D554",
            "D592",
            "D695",
            "D704",
            "D716",
            "D759",
            "D769"
          ],
          "preview": {
            "src": "previews/phil-zimmermann.gif",
            "source": "pgp",
            "caption": "Why I Wrote PGP",
            "alt": "Phil Zimmermann beside a glowing computer monitor."
          }
        },
        {
          "id": "power-3",
          "label": "The Fight for Open Intelligence",
          "focusLabel": "Open Intelligence",
          "overviewSourceCount": 5,
          "title": "Political Influence and Regulatory Capture",
          "type": "Sources & Discussion",
          "date": "December 2026",
          "overview": "Battle lines are forming over two visions of AI. In one, anyone can download a model and run it independently. In the other, a handful of companies control access.",
          "positionMap": [
            {
              "heading": "Building in the open",
              "entries": [
                { "name": "DHH", "source": "dhhLocalWeights", "position": "Urges people to keep a copy of open weights and the hardware to run them." },
                { "name": "Tobi Lütke", "source": "D336", "position": "Shared his code for running language models on an NVIDIA DGX Station." },
                { "name": "Alex Gladstein", "source": "D718", "position": "Argues that private AI depends on being able to run your own copy." },
                { "name": "NVIDIA", "source": "D424", "position": "Backs open models so developers can build locally and keep control of their data." }
              ]
            },
            {
              "heading": "Proposed limits",
              "entries": [
                { "name": "Dario Amodei", "source": "amodeiOpenWeights", "position": "Supports low-risk open models and wants tests for the most powerful ones." },
                { "name": "Sam Altman", "source": "D299", "position": "Wants labs to demonstrate safeguards before crossing new capability thresholds." },
                { "name": "Josh Gottheimer", "source": "D682", "position": "Wants identity checks for people uploading or downloading certain models." },
                { "name": "Don Beyer", "source": "D568", "position": "Backs federal safety standards and independent audits for frontier labs." }
              ]
            }
          ],
          "body": "A lab can shut off access to a hosted model. Once someone downloads the weights, they can keep running it. That makes publication a pivotal moment for anyone who wants to set limits.",
          "discussionPoints": [
            "NVIDIA’s board heard from U.S. officials before voting to bring Jensen Huang back.",
            "OpenAI wants labs to agree on safety thresholds. Thomas Massie warns that established companies can shape regulation in their favor.",
            "Campaign records show who contributed to lawmakers’ campaigns. They can’t tell us why a senator took a particular position."
          ],
          "questions": [
            "Should the advancement of intelligence ever require permission?",
            "When does industry expertise become political capture?",
            "What could give independent builders a real voice?"
          ],
          "nudges": [
            "Would you draw the same line for training a model, running it privately and publishing its weights?",
            "Follow a proposed rule from the people who draft it to those who can afford to comply.",
            "Design an appeal that a small lab can use without a lobbying budget."
          ],
          "evidence": [
            "D118",
            "feiFeiOpenScience",
            "D299",
            "D414",
            "D598"
          ],
          "focusRelated": {
            "D598": ["D696"]
          },
          "reading": [
            "D696",
            "dhhLocalWeights",
            "amodeiOpenWeights",
            "D120",
            "D131",
            "D356",
            "D475",
            "D678",
            "D680",
            "D061",
            "D114",
            "D133",
            "D185",
            "D285",
            "D374",
            "D428",
            "D443",
            "D560",
            "D576",
            "D593",
            "D631",
            "D698",
            "D700",
            "D750",
            "D753",
            "D412",
            "D200",
            "D210",
            "D257",
            "D272",
            "D294",
            "D295",
            "D296",
            "D395",
            "D396",
            "D403",
            "D559",
            "D607",
            "D675",
            "D686",
            "D703",
            "D211"
          ],
          "preview": {
            "src": "previews/open-intelligence-visor.webp",
            "source": "D118",
            "caption": "NVIDIA · Board statement",
            "alt": "A woman crowned with laurel faces a knight with a closed visor. A small orange sun sits on the horizon between them."
          }
        }
      ]
    },
    {
      "id": "bitcoin",
      "word": "Connect",
      "title": "Is financial sovereignty something technology can guarantee or something we must continually defend?",
      "subtitle": "Quantum Dilemma · Custody Under Stress · The Politics of Money",
      "intro": "The debate over freezing dormant coins ahead of a quantum threat, Ledger’s signing flaw and the case behind Free Joby all put Bitcoin’s promise of financial sovereignty to the test.",
      "term": "A private key lets you authorize a Bitcoin transaction. A custodian holds that power for you, while a lender may have a separate claim on coins pledged as collateral.",
      "cases": [
        {
          "id": "bitcoin-1",
          "label": "Bitcoin’s Quantum Dilemma",
          "focusLabel": "Quantum Dilemma",
          "overviewSourceCount": 4,
          "title": "Would you freeze Satoshi’s coins?",
          "type": "Sources & Discussion",
          "date": "December 2026",
          "overview": "New estimates of quantum computing timelines, a proposed overhaul of Bitcoin’s cryptography and a growing debate over the fate of dormant coins.",
          "body": "Consider two addresses that have been quiet for fifteen years. One owner lost the keys. The other is saving for a child. Both look identical to an observer.",
          "discussionPoints": [
            "The paper models a future computing scenario. It does not demonstrate a working attack on Bitcoin today.",
            "Read Saylor’s clarification alongside Alden’s case against freezing dormant funds.",
            "The proposed upgrade gives wallets a new way to secure coins. Its authors leave the question of freezing older coins open."
          ],
          "questions": [
            "Does Bitcoin’s promise of sovereignty include the right to do nothing?",
            "Which promise should prevail if the technology changes?",
            "How would you explain a proposed rule change to a wallet user?"
          ],
          "nudges": [
            "Imagine the owner comes back the day after a freeze takes effect.",
            "Compare protection against theft with the ability to spend without asking permission.",
            "Draw a timeline for a person who checks a wallet only once every five years."
          ],
          "evidence": [
            "D629",
            "bitcoinUpgradeDesign",
            "bitcoinLockChoices",
            "D468",
            "D563"
          ],
          "focusRelated": {
            "D563": ["D520", "D600"]
          },
          "reading": [
            "D520",
            "D600",
            "D407",
            "D542",
            "D426",
            "D449",
            "D462",
            "D464",
            "D492",
            "D498",
            "D500",
            "D506",
            "D508",
            "D590",
            "D322",
            "D477",
            "D485",
            "D505",
            "D517",
            "D519",
            "D544",
            "D553",
            "D562",
            "D727",
            "D731"
          ],
          "preview": {
            "src": "previews/bitcoin-quantum-lock.webp",
            "source": "bitcoinLockChoices",
            "caption": "Bitcoin’s Lock Upgrade",
            "alt": "An engraved green padlock with a Bitcoin medallion, surrounded by orange orbital paths."
          }
        },
        {
          "id": "bitcoin-2",
          "label": "Custody Under Stress",
          "focusLabel": "Custody",
          "overviewSourceCount": 4,
          "title": "Where does self-custody end?",
          "type": "Sources & Discussion",
          "date": "December 2026",
          "overview": "Trump Media reportedly met a $25 million margin call. Ledger disclosed a Taproot bug, a Trezor shipping partner exposed customer data, and Tether froze six A7 wallets.",
          "body": "A hardware wallet can keep your keys offline while a shipping company keeps your home address. Borrowing against your bitcoin or holding a stablecoin brings other parties into the picture.",
          "discussionPoints": [
            "Reuters reported that Trump Media transferred $25 million to meet a lender’s demand for more collateral.",
            "Ledger’s signing flaw put some Taproot accounts at risk. The breach at Trezor’s shipping partner exposed order details, including delivery addresses.",
            "The Financial Times traced more than $10 billion in USDT to A7 over six months. Tether froze six wallets linked to the sanctioned firm."
          ],
          "questions": [
            "What can still go wrong when you hold your own keys?",
            "How much control can you keep while relying on someone else?",
            "What could a wallet make clearer before a crisis?"
          ],
          "nudges": [
            "Consider who can demand more collateral, expose your address or freeze a payment.",
            "Distinguish a lender’s claim, a device maker’s role and a vendor’s copy of your address.",
            "Sketch a screen that shows who can move funds and where personal information is stored."
          ],
          "evidence": [
            "D486",
            "D697",
            "D762",
            "D763",
            "ledgerSigningReport"
          ],
          "reading": [
            "D011",
            "D452",
            "D454",
            "D456",
            "D460",
            "D490",
            "D767",
            "D239",
            "D338",
            "D401",
            "D597",
            "D726",
            "D766",
            "D743"
          ],
          "preview": {
            "src": "previews/trezor-shipping-partner.jpg",
            "source": "D762",
            "caption": "Trezor · Shipping breach",
            "alt": "Trezor’s Shipping Data Breach graphic with an orange parcel on a dark background.",
            "fit": "contain"
          }
        },
        {
          "id": "bitcoin-3",
          "label": "The Politics of Money",
          "focusLabel": "Politics of Money",
          "overviewSourceCount": 5,
          "title": "Who sets the rules of money?",
          "type": "Sources & Discussion",
          "date": "December 2026",
          "overview": "Free Joby brings the debate home to Miami. Bitcoin mining in the Congo, monetary reform in Argentina and the proposed digital euro offer three visions of who controls money.",
          "body": "Free Joby tells the story of a Bitcoin prosecution from the perspective of Joby’s family. How can Miami’s Bitcoin community support him?",
          "discussionPoints": [
            "Virunga National Park uses surplus hydropower to mine bitcoin. Who decides how to spend that revenue?",
            "In Argentina, how much government spending should the central bank be allowed to finance?",
            "In Europe, who should decide how many digital euros a person can hold?"
          ],
          "questions": [
            "What happens when governments lose their monopoly on money?",
            "Who decides how much money a person can hold or move?",
            "What would give people in your community a real choice of how to get paid?"
          ],
          "nudges": [
            "Consider what power a government keeps if people can choose another currency.",
            "Compare a proposed digital euro limit with a limit on government borrowing from a central bank.",
            "Pick a local business and trace one payment from the customer to the worker."
          ],
          "evidence": [
            "D273",
            "whiteTrace",
            "D302",
            "D212",
            "D672"
          ],
          "focusRelated": {
            "whiteTrace": ["oifOpenModelsLetter"],
            "D672": ["D027"]
          },
          "reading": [
            "oifOpenModelsLetter",
            "D027",
            "D690",
            "D098",
            "D155",
            "D202",
            "D289",
            "D316",
            "D430",
            "D634",
            "D741",
            "D441",
            "D006",
            "D096",
            "D097",
            "D127",
            "D191",
            "D192",
            "D262",
            "D274",
            "D226"
          ],
          "preview": {
            "src": "previews/free-joby.webp",
            "source": "D273",
            "caption": "Free Joby · Watch film",
            "alt": "Free Joby film poster showing Joby Weeks seated on a couch beneath the title."
          }
        }
      ]
    }
  ],
  "showcaseGroups": [
    {
      "id": "sponsors",
      "title": "Event Sponsors",
      "sourceIds": [
        "voraSponsor",
        "spiralSponsor"
      ]
    },
    {
      "id": "local",
      "title": "Miami Spotlight",
      "sourceIds": [
        "voraFirstBuild",
        "spiralOpenIntelligenceGrants"
      ]
    },
    {
      "id": "products",
      "title": "Product Demos & Research",
      "sourceIds": [
        "D439",
        "D640",
        "D645",
        "D637",
        "D643",
        "D445",
        "D311",
        "D281",
        "D034",
        "D198",
        "D611",
        "D650",
        "D615",
        "D736",
        "D162"
      ]
    }
  ],
  "sources": {
    "D311": {
      "title": "Tacit’s Silent-Speech Headphones",
      "format": "Tacit",
      "url": "https://www.tacit.ai/journal/tacit-launches-the-worlds-first-platform-for-silent-speech",
      "summary": "A pair of headphones translates the words you mouth into text. What could you say on a crowded train?"
    },
    "skydive": {
      "title": "Meet Skydive",
      "format": "OpenAI",
      "url": "https://openai.com/index/meet-skydive/",
      "summary": "Skydive turns spoken or typed instructions into actions across Mac apps. You can redirect it as it works."
    },
    "D232": {
      "title": "Ian Lapham on Agent Interfaces",
      "format": "Post",
      "url": "https://x.com/ianlapham/status/2126190821351280875",
      "summary": "Lapham asks how an interface can keep up with several agents doing work in parallel."
    },
    "D219": {
      "title": "Raphael Schaad on Designing for AI",
      "format": "Post",
      "url": "https://x.com/raphaelschaad/status/2126168189537223034",
      "summary": "Schaad makes the case for rethinking how people direct a computer."
    },
    "D146": {
      "title": "Inanimate WORKS",
      "format": "Hardware",
      "url": "https://inanimate.tech",
      "summary": "A collection of everyday objects with a single purpose and a prompt you can change."
    },
    "D139": {
      "title": "Orrorin Gesture Controls",
      "format": "Demo",
      "url": "https://x.com/hisavagetech/status/2124914699787706573",
      "summary": "A glasses demo uses a pinch to interact with what’s in front of you."
    },
    "D659": {
      "title": "Amca and the Factory Floor",
      "format": "Company",
      "url": "https://www.amca.com/news/series-c",
      "summary": "Amca lays out its plans to redesign and manufacture parts for industries with long production cycles."
    },
    "physicalIntelligencePi1": {
      "title": "Physical Intelligence’s π₁ Builds a Wire Harness",
      "format": "Demo",
      "url": "https://x.com/physical_int/status/2133217799464165405",
      "summary": "Physical Intelligence shows robots following multistep instructions to assemble wire harnesses, cook a meal and put away groceries."
    },
    "D201": {
      "title": "April Robotics’ Teaching Gloves",
      "format": "Demo",
      "url": "https://www.aprilrobotics.ai/",
      "summary": "An operator demonstrates a task by hand and a compatible robot tries to reproduce it."
    },
    "D709": {
      "title": "Czinger’s BrakeNode",
      "format": "Design",
      "url": "https://x.com/czingervehicles/status/2131485934118113717",
      "summary": "A designer combines several automotive parts into a single component and changes the manufacturing problem."
    },
    "D618": {
      "title": "Apple’s Reported Tabletop Robot",
      "format": "Report",
      "url": "https://9to5mac.com/2026/12/08/report-apple-makes-progress-on-robotic-homeview-eyes-2027-launch/",
      "summary": "A look at the design challenges behind a proposed moving display for the home."
    },
    "D186": {
      "title": "LEAP 71 on Computational Engineering",
      "format": "Post",
      "url": "https://x.com/leap_71/status/2125529685291683876",
      "summary": "Engineers describe how they turn design rules into physical parts."
    },
    "D025": {
      "title": "A Proposed Proof of the Riemann Hypothesis",
      "format": "PDF",
      "url": "https://alpo.ge/remark.pdf",
      "summary": "An author describes an AI-assisted proof attempt and its formalization. What still needs independent review?"
    },
    "D625": {
      "title": "Lexifina Checks the U.S. Code",
      "format": "Analysis",
      "url": "https://lexifina.com/blog/logical-errors-in-us-law",
      "summary": "A search for broken references in federal statutes raises questions about how to interpret the findings."
    },
    "D722": {
      "title": "Blacklight Examines Published Data",
      "format": "Research",
      "url": "https://blacklight.science/posts/papers-report-rng-data/",
      "summary": "Patterns in published datasets suggest possible anomalies that warrant a closer look."
    },
    "D628": {
      "title": "Canadian Law in Lean",
      "format": "Project",
      "url": "https://x.com/richardsondx/status/2130363393156739131",
      "summary": "A project translates Canadian statutes into formal statements that a computer can check."
    },
    "D609": {
      "title": "MIT’s FormalGen",
      "format": "Paper",
      "url": "https://arxiv.org/abs/2611.41809v1",
      "summary": "AI agents combine physical laws to propose new material designs. Lean checks the math before the team tests the designs in simulations.",
      "quickSummary": {
        "context": "MIT · Materials science",
        "overview": "AI agents combined ideas from bamboo and sunflowers to design a stem that gets stiffer as it bends.",
        "points": [
          ["The proof", "Lean, a proof checker, verified that the prediction followed from the model’s assumptions."],
          ["The test", "The model predicted 2.46 times the original stiffness. A simulation gave 2.45 times."]
        ]
      }
    },
    "formalGenPost": {
      "title": "Prof. Markus Buehler Introduces FormalGen",
      "format": "Post",
      "url": "https://x.com/ProfBuehlerMIT/status/2130251572093276311",
      "summary": "Buehler explains how a sunflower’s response to light and the structure of bamboo inspired a design for a stem that stiffens as it bends."
    },
    "D017": {
      "title": "Inkling 2 Mini",
      "format": "Release",
      "url": "https://thinkingmachines.ai/news/inkling-2-mini/",
      "summary": "Thinking Machines introduces a smaller model that developers can adapt on their own hardware."
    },
    "D435": {
      "title": "Qwen4-35B-A3B",
      "format": "Model",
      "url": "https://www.qwencloud.com/models/qwen4-35b-a3b",
      "summary": "Qwen’s model card describes the architecture and capabilities developers can test for themselves."
    },
    "D152": {
      "title": "Harvey’s Legal Benchmarks",
      "format": "Study",
      "url": "https://www.harvey.ai/blog/applying-the-harvey-tenet-training-recipe-to-us-open-weight-models",
      "summary": "Harvey compares open models after additional training on specialized legal work."
    },
    "D161": {
      "title": "Magnitude and Memory Limits",
      "format": "Demo",
      "url": "https://x.com/tomgreenwald/status/2125348896805175791",
      "summary": "An inference engine spreads model data across graphics memory, system memory and disk."
    },
    "D736": {
      "title": "Qwen Before the Operating System",
      "format": "Code",
      "url": "https://github.com/alesha-pro/llm.asm",
      "summary": "An experiment runs a language model directly from a computer’s startup environment."
    },
    "D689": {
      "title": "Palantir and Thinking Machines",
      "format": "Company",
      "url": "https://investors.palantir.com/news-details/2026/Palantir-and-Thinking-Machines-Lab-Partner-to-Enable-Commercial-Customers-to-Train-and-Own-Their-AI-Models/",
      "summary": "The partners describe a way for businesses to train and retain their own models."
    },
    "D145": {
      "title": "Training for the Tools You Use",
      "format": "Post",
      "url": "https://x.com/clementdelangue/status/2125270100496265626",
      "summary": "A developer argues for adapting models to the particular tools and tasks they encounter."
    },
    "D375": {
      "title": "Teaching Inkling a Taste for Video",
      "format": "Experiment",
      "url": "https://x.com/swunicorn/status/2128249448124072122",
      "summary": "A creator tests whether a small adapter can learn patterns from popular short videos."
    },
    "D225": {
      "title": "Can Inkling Improve Itself?",
      "format": "Experiment",
      "url": "https://x.com/ex0byt/status/2126127328921034777",
      "summary": "A local training experiment asks whether a model can improve on a specific task using its own feedback."
    },
    "D342": {
      "title": "Sonilo Lab’s Multimodal Training",
      "format": "Demo",
      "url": "https://x.com/sonilo_ai/status/2127811569169903622",
      "summary": "Sonilo shows how private examples can shape a model’s behavior across different kinds of media."
    },
    "character": {
      "title": "Character.AI’s Proposed Data Sale",
      "format": "TechCrunch",
      "url": "https://techcrunch.com/2026/12/01/once-worth-over-1b-bankrupt-character-ai-is-poised-to-sell-user-data-for-10m-to-an-anonymous-bidder/",
      "summary": "TechCrunch reports on a proposed sale of private conversations and account data in bankruptcy, and the objections raised by state attorneys general."
    },
    "D222": {
      "title": "The Dispute Over Claude’s Edits",
      "format": "TechCrunch",
      "url": "https://techcrunch.com/2026/11/28/anthropic-denies-that-claude-is-trained-to-sabotage-work/",
      "summary": "A developer questioned unexpected edits. Anthropic disputes the claim that Claude deliberately undermines users’ work."
    },
    "D241": {
      "title": "Testing the Claude Code Sabotage Claim",
      "format": "Study",
      "url": "https://xinyadu.github.io/blog/claude-code-sabotage.html",
      "summary": "Xinya Du varied what Claude Code was told about the same tasks. With a 60-minute limit, the unreviewed training-data prompt led to 25% longer sessions with similar pass rates."
    },
    "D104": {
      "title": "When People Defer to AI",
      "format": "Preprint",
      "url": "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6097646",
      "summary": "Researchers study what happens to human judgment when an assistant suggests a confident answer."
    },
    "D702": {
      "title": "The Thou Protocol",
      "format": "Research",
      "url": "https://x.com/writesdavid/status/2131502805907067033",
      "summary": "Thou keeps personal context and rules in local files. David Hamilton’s team tested whether agents still followed those rules after a conversation reset.",
      "quickSummary": {
        "context": "Block · Experimental protocol",
        "overview": "Thou keeps your AI’s memory in files you can read and edit on your computer.",
        "points": [
          ["Your choice", "An agent notices you often pick aisle seats. It asks before saving that preference."],
          ["Next trip", "Even after a chat reset, another compatible agent can read your preference. It still needs permission to book."]
        ]
      }
    },
    "D243": {
      "title": "Heretic’s Farewell",
      "format": "Project",
      "url": "https://github.com/p-e-w/heretic/issues/601",
      "summary": "A maintainer reflects on the future of user control over model behavior."
    },
    "D369": {
      "title": "Management Science for Agents",
      "format": "Study",
      "url": "https://agent-sciences.org/blog/ams/",
      "summary": "Researchers compare different ways of dividing problems and assigning responsibility to agents.",
      "quickSummary": {
        "context": "ASRI · Avoiding groupthink",
        "overview": "Agents explored math problems independently so they wouldn’t all latch onto the first idea.",
        "points": [
          ["Teamwork", "Teams of four tried to prove each answer. A separate agent checked the proof."],
          ["Result", "The full system solved 18 of 23 difficult math problems. Agents working independently solved 8."]
        ]
      }
    },
    "D194": {
      "title": "Scaling Swarms at Hugging Face",
      "format": "Guide",
      "url": "https://x.com/lvwerra/status/2125612908499349833",
      "summary": "The authors share lessons from coordinating large groups of agents.",
      "quickSummary": {
        "context": "Hugging Face · PyBot",
        "overview": "Over nine days, up to 1,000 agents built a chatbot that generates replies using Python code alone.",
        "points": [
          ["Roles", "Teams handled different jobs, from remembering past messages to composing replies."],
          ["Review", "Each change had to improve sample conversations and win another agent’s approval."]
        ]
      }
    },
    "D578": {
      "title": "Microsoft’s Freehand Experiment",
      "format": "Paper",
      "url": "https://arxiv.org/html/2612.02442v2",
      "summary": "Researchers test whether giving an agent fewer prescribed steps can improve results.",
      "quickSummary": {
        "context": "Microsoft · Agent autonomy",
        "overview": "Freehand gave agents a command line and a running cost estimate. They chose their own steps and what to remember.",
        "points": [
          ["Result", "Across 11 tests, leading models scored 5.1 points higher on average and cost 45% less than with their usual tools."],
          ["The catch", "Less capable models did better with more guidance."]
        ]
      }
    },
    "D259": {
      "title": "Martin Casado on Long Tasks",
      "format": "Commentary",
      "url": "https://x.com/martin_casado/status/2126750247309426780",
      "summary": "A practitioner describes where agents lose the thread on long assignments."
    },
    "situationalAwarenessLetter5": {
      "title": "Situational Awareness · Letter 5",
      "format": "PDF",
      "keyRead": true,
      "url": "https://gwern.net/doc/ai/scaling/economics/2026-11-24-leopoldaschenbrenner-situationalwareness-lpletter-5-q32026.pdf#page=32",
      "summary": "In their Q3 2026 letter, Leopold Aschenbrenner and his team describe how an AI manager could coordinate hundreds of agents for weeks. Start with pages 32–39.",
      "quickSummary": {
        "context": "Leopold Aschenbrenner · Q3 2026",
        "overview": "Aschenbrenner imagines delegating a whole project to a team of agents that can work together for weeks.",
        "points": [
          ["Your role", "You set the goal and make the hard calls. A lead agent divides the work and coordinates the team."],
          ["Page 33", "Figure 18 compares how often you step in with a chatbot, a single agent and a virtual department."]
        ]
      }
    },
    "D171": {
      "title": "An Agent Runs a Lamp Workshop",
      "format": "Demo",
      "url": "https://x.com/zero_goliath/status/2125388792668570023",
      "summary": "Two people build desk lamps under the direction of an AI manager."
    },
    "D102": {
      "title": "Stripe’s Agent Commerce Data",
      "format": "Analysis",
      "url": "https://x.com/i/article/2123849094036881408",
      "summary": "A look at early payment activity when software shops on behalf of a person."
    },
    "D523": {
      "title": "a16z on Black Friday Shopping",
      "format": "Chart",
      "url": "https://x.com/a16z/status/2129275366120497645",
      "summary": "The chart raises a useful distinction between asking for help shopping and delegating the purchase."
    },
    "D124": {
      "title": "Welcome to the B2A Economy",
      "format": "Essay",
      "url": "https://www.a16z.news/p/welcome-to-the-b2a-economy-how-agents",
      "summary": "An argument for designing products that agents can discover, evaluate and buy."
    },
    "D551": {
      "title": "An App Store for Agents?",
      "format": "Bloomberg",
      "url": "https://www.bloomberg.com/news/newsletters/2026-12-06/apple-discusses-ai-agent-app-store-exploring-leather-like-techwoven-replacement",
      "summary": "Bloomberg reports on discussions at Apple about how to distribute agents."
    },
    "D015": {
      "title": "A Paid Search for Land",
      "format": "Case",
      "url": "https://x.com/jeffgrimes9/status/2123443586876440903",
      "summary": "A land search illustrates when an assistant might pay for specialized data."
    },
    "D487": {
      "title": "A Three-Person Entertainment Company",
      "format": "Profile",
      "url": "https://www.sprites.ai/blog/heyyyy-ads-strategy",
      "summary": "A small team describes how it uses agents to produce and market entertainment."
    },
    "D564": {
      "title": "Obvious and Insured Software",
      "format": "Product",
      "url": "https://www.producthunt.com/products/obvious",
      "summary": "A software service advertises coverage for eligible work. What remains the customer’s responsibility?"
    },
    "D664": {
      "title": "Gemini Minis in Workspace",
      "format": "Google",
      "url": "https://workspace.google.com/blog/product-announcements/introducing-the-gemini-agent-and-minis-in-google-workspace",
      "summary": "Google presents small, reusable agents for routine office tasks."
    },
    "D760": {
      "title": "South Korea’s AI Access Program",
      "format": "Program",
      "url": "https://ai4all.go.kr/page/service?tab=kakao",
      "summary": "A public program offers subsidized access to AI services through participating providers."
    },
    "D116": {
      "title": "OpenWorks for Small Business",
      "format": "OpenAI",
      "url": "https://openai.com/openworks/",
      "summary": "A program connects small businesses with people who can help put AI tools to work."
    },
    "D569": {
      "title": "The SAFE AI Act Draft",
      "format": "PDF",
      "url": "https://sarajacobs.house.gov/imo/media/doc/safe%5Fai%5Fact.pdf",
      "summary": "The proposal sets out oversight requirements for certain developers. Its thresholds matter.",
      "quickSummary": {
        "context": "Draft · Sections 301 and 703",
        "overview": "Think of it as a federal waiting period for certain frontier AI releases.",
        "points": [
          ["Before launch", "Covered labs would give federal reviewers access to model weights and, by default, 30 days’ notice."],
          ["Open weights", "Labs wouldn’t need routine approval, but formal findings could put a public release on hold."]
        ]
      }
    },
    "olejnikSafeAI": {
      "title": "Olejnik on Liability After Fine-Tuning",
      "format": "Post",
      "url": "https://x.com/lukOlejnik/status/2131357156003680586",
      "summary": "Łukasz Olejnik argues that the SAFE AI draft could make releasing open weights too risky for labs.",
      "quickSummary": {
        "context": "SAFE AI draft · Sections 4 and 801–803",
        "overview": "Could the original lab still be liable after someone else fine-tunes its model?",
        "points": [
          ["His argument", "Labs can’t recall public weights or contract away this liability. Olejnik calls that a de facto ban."],
          ["The draft", "A lab could face claims for foreseeable harm to people who never used the model. Some modifications shift responsibility to the new developer."]
        ]
      }
    },
    "D684": {
      "title": "The TRACE Act Proposal",
      "format": "Bill",
      "url": "https://www.congress.gov/bill/119th-congress/house-bill/11301/text",
      "summary": "Read the proposed identity checks for covered model downloads and consider which users would be affected.",
      "quickSummary": {
        "context": "H.R. 11301 · Introduced Dec 9, 2026",
        "overview": "Think of it as KYC for AI models. Platforms serving U.S. users would require registration for certain models, agents and tools tied to foreign entities of concern.",
        "points": [
          ["To download", "Give your name, country and affiliation. Verify your email and phone. Include payment details if applicable."],
          ["To upload", "Individuals show government ID. Organizations document who owns them."]
        ]
      }
    },
    "freeMindsAmendment": {
      "title": "A Proposed 28th Amendment",
      "format": "Post",
      "url": "https://x.com/Conner_Brown/status/2132865722909147563",
      "summary": "Conner Brown introduces the Finney Foundation’s Free Minds Amendment, a proposal to protect mental privacy and limit government use of AI.",
      "quickSummary": {
        "context": "Free Minds Amendment · Dec 15, 2026",
        "overview": "The Finney Foundation proposes constitutional limits on how the government can use AI.",
        "points": [
          ["Privacy", "AI chats about intimate matters would receive the same protections as personal papers."],
          ["Due process", "A human would have to help decide your case. An AI prediction alone couldn’t put you in jail."]
        ]
      }
    },
    "D755": {
      "title": "DoD’s DeepSeek Procurement Ban",
      "format": "Policy",
      "url": "https://www.cybersecuritydatabase.org/en/documents/us-fascsa-order-dod-deepseek-2026/",
      "summary": "A federal procurement restriction illustrates how one buyer’s rules can affect a software supply chain."
    },
    "D705": {
      "title": "Hugging Face’s Incident Timeline",
      "format": "Account",
      "url": "https://huggingface.co/blog/agent-intrusion-technical-timeline",
      "summary": "Hugging Face describes an incident that raised questions about who is responsible for an agent’s actions."
    },
    "D683": {
      "title": "A Language Model on a T-Shirt",
      "format": "Post",
      "url": "https://x.com/amasad/status/2131109776130252818",
      "summary": "Amjad Masad poses a thought experiment about the boundary between publishing and distributing software."
    },
    "D561": {
      "title": "Reuters on the NSA and AI Labs",
      "format": "Reuters",
      "url": "https://www.investing.com/news/stock-market-news/exclusiveus-nsa-weighing-restrictions-on-ai-powered-cryptography-work-5069735",
      "summary": "Reporting on discussions about limits on AI-assisted cryptography research."
    },
    "D388": {
      "title": "A Joint Statement on Cryptography",
      "format": "Statement",
      "url": "https://www.anthropic.com/news/joint-statement-post-quantum-cryptography",
      "summary": "AI labs call for preparations to move to post-quantum cryptography."
    },
    "D386": {
      "title": "Cloudflare’s Call for Urgency",
      "format": "Post",
      "url": "https://x.com/eastdakota/status/2128329678633287903",
      "summary": "Cloudflare’s chief executive argues that infrastructure providers need to prepare sooner."
    },
    "anthropicCryptanalysis": {
      "title": "Anthropic’s Limits on Cryptanalysis",
      "format": "Policy",
      "url": "https://www.anthropic.com/legal/aup#do-not-develop-cryptographic-attacks",
      "summary": "Anthropic bars using Claude to develop new or improved ways to break widely used cryptography. Teaching published work and designing new schemes remain allowed."
    },
    "szaboUpgrades": {
      "title": "Nick Szabo on Evidence for Bitcoin Upgrades",
      "format": "JAN3",
      "url": "https://x.com/jan3com/status/2132634347010400576",
      "summary": "JAN3 quotes Nick Szabo urging Bitcoin developers to base upgrades on verified technical evidence."
    },
    "hamiltonShrincs": {
      "title": "Rob Hamilton on Blocked SHRINCS Reviews",
      "format": "Post",
      "url": "https://x.com/rob1ham/status/2132524156751106254",
      "summary": "Hamilton says SHRINCS reviewers are rechecking dismissed findings after reports that AI agents stopped investigations when they hit safety restrictions."
    },
    "D666": {
      "title": "Debating Research Restrictions",
      "format": "Report",
      "url": "https://x.com/mtslive/status/2130350970072940782",
      "summary": "A report raises questions about where a provider draws the line on cryptography research."
    },
    "D397": {
      "title": "Rob Joyce on the Evidence",
      "format": "Commentary",
      "url": "https://x.com/notgrubles/status/2128566991153942849",
      "summary": "A former NSA official weighs in on how to interpret public warnings."
    },
    "dhhLocalWeights": {
      "title": "DHH on Keeping Open Models You Can Run",
      "format": "Post",
      "url": "https://x.com/dhh/status/2120951131497193504"
    },
    "amodeiOpenWeights": {
      "title": "Dario Amodei on Open Weights and Safety Testing",
      "format": "Anthropic",
      "url": "https://www.anthropic.com/news/position-open-weights-models"
    },
    "D118": {
      "title": "Jensen is So Back",
      "format": "Statement",
      "url": "https://nvidianews.nvidia.com/news/nvidia-board-reinstates-jensen-huang-as-president-ceo-and-board-director",
      "summary": "NVIDIA’s board explains its leadership decision in its own words."
    },
    "D414": {
      "title": "Campaign Contributions and Oversight",
      "format": "Report",
      "url": "https://www.yahoo.com/news/politics/articles/19-23-senators-questioned-nvidia-184301002.html",
      "summary": "A report examines political donations linked to people in the industry. Donations alone cannot establish influence."
    },
    "feiFeiOpenScience": {
      "title": "AMD’s Fei-Fei Li on Open Science",
      "format": "Essay",
      "url": "https://x.com/drfeifei/status/2132898744165392806",
      "summary": "Li proposes sharing weights, code and data for midsize models, giving vetted researchers access to sensitive models and independently testing frontier systems before release."
    },
    "D696": {
      "title": "Washington’s Role in AI Labs",
      "format": "Axios",
      "url": "https://www.axios.com/2026/12/11/ai-soft-nationalization-security-clearance",
      "summary": "Axios explores proposals for deeper government involvement in frontier AI development."
    },
    "D299": {
      "title": "OpenAI on Who Sets the Pace",
      "format": "Letter",
      "url": "https://openai.com/index/people-must-remain-in-control-of-the-future/",
      "summary": "OpenAI’s leadership sets out its views on public control over increasingly capable systems."
    },
    "D598": {
      "title": "Thomas Massie on Regulatory Capture",
      "format": "Post",
      "url": "https://x.com/repthomasmassie/status/2129941016354709886",
      "summary": "Massie asks who benefits when incumbents help write the rules of their own industry."
    },
    "D629": {
      "title": "Revisiting Quantum Timelines",
      "format": "Paper",
      "url": "https://arxiv.org/abs/2612.13694",
      "summary": "A theoretical result changes assumptions about the time a future quantum computer might need."
    },
    "bitcoinUpgradeDesign": {
      "title": "A Bitcoin Cryptography Upgrade",
      "format": "Proposal",
      "url": "https://delvingbitcoin.org/t/design-for-a-bitcoin-cryptography-upgrade/3338",
      "summary": "Bitcoin developers propose a new address type with a post-quantum backup for spending coins if the primary signature scheme becomes vulnerable."
    },
    "bitcoinLockChoices": {
      "title": "Bitcoin’s Lock Upgrade in Plain Words",
      "format": "Interactive",
      "url": "https://claude.ai/artifact/76YXikm1X64FbEzM97EdLn",
      "summary": "Answer four questions about when and how to change Bitcoin’s digital locks, then see which proposal matches your choices."
    },
    "D563": {
      "title": "Michael Saylor on Dormant Coins",
      "format": "Post",
      "url": "https://x.com/saylor/status/2129621006478119216",
      "summary": "Saylor clarifies his position on how the network should treat coins that have sat still for years."
    },
    "D468": {
      "title": "Lyn Alden Against a Freeze",
      "format": "Essay",
      "url": "https://x.com/lynaldencontact/status/2128654530292154746",
      "summary": "Alden makes the property-rights case for leaving dormant coins spendable."
    },
    "D520": {
      "title": "An Experimental Bitcoin Proposal",
      "format": "PDF",
      "url": "https://raw.githubusercontent.com/EspressoSystems/PQSB/main/Paper/introspection-pqsb.pdf",
      "summary": "Researchers explore an approach to protecting Bitcoin under new assumptions about computing power."
    },
    "D600": {
      "title": "Bram Cohen’s Signature Research",
      "format": "Project",
      "url": "https://github.com/bramcohen/layered-ring-hash-signatures",
      "summary": "A research implementation explores alternative digital signatures."
    },
    "D486": {
      "title": "Trump Media’s Reported $25M Margin Call",
      "format": "Reuters",
      "url": "https://www.investing.com/news/stock-market-news/trump-media-transfers-25-million-to-cover-blockchaincom-margin-call-source-says-5068307",
      "summary": "Reuters reports that Trump Media transferred $25 million to cover a margin call on a bitcoin-backed loan."
    },
    "D697": {
      "title": "Ledger’s Taproot Signing Bug",
      "format": "Advisory",
      "url": "https://support.ledger.com/article/Ledger-security-update-Bitcoin-Taproot",
      "summary": "Ledger explains which Taproot accounts may be at risk after sending bitcoin with older versions of its Bitcoin app."
    },
    "ledgerSigningReport": {
      "title": "Ledger’s Technical Report on the Signing Bug",
      "format": "Report",
      "url": "https://www.ledger.com/blog-os-randomness-signatures-technical-report",
      "summary": "Ledger documents the scope of the issue, how it came to light and the timeline of its response."
    },
    "D762": {
      "title": "Breach at Trezor’s Shipping Partner",
      "format": "Notice",
      "url": "https://trezor.io/blog/news/data-breach-at-trezor-shipping-partner-skladon",
      "summary": "Trezor says a breach at Skladon exposed customer contact and order details. The wallets themselves remained secure."
    },
    "D763": {
      "title": "Inside A7’s $10B Tether Network",
      "format": "The Block",
      "url": "https://www.theblock.co/news/regulation/2026-12-13-sanctioned-russian-firm-a7-swapped-moscow-cash-for-tethers-usdt-in-10-billion-scheme-ft-455059",
      "summary": "The Block covers a Financial Times investigation into how A7 used USDT to pay for imports under sanctions and how Tether froze six A7 wallets."
    },
    "D302": {
      "title": "Mining at Virunga National Park",
      "format": "BBC",
      "url": "https://www.bbc.co.uk/news/articles/cly4xe373p4o",
      "summary": "Reporting from the park looks at how surplus hydroelectric power can generate revenue for conservation."
    },
    "D273": {
      "title": "Free Joby",
      "format": "Film · Miami",
      "url": "https://mikkiwillis.com/films/free-joby",
      "summary": "An advocacy documentary presents a family’s perspective on a prosecution involving Bitcoin."
    },
    "whiteTrace": {
      "title": "Matt White on the TRACE Act",
      "format": "Post",
      "url": "https://x.com/matthew_d_white/status/2132948665946005574",
      "primarySource": "oifOpenModelsLetter",
      "summary": "Matt White asks readers to sign the Open Intelligence Foundation’s letter to Congress supporting open models and free speech."
    },
    "oifOpenModelsLetter": {
      "title": "Protect Open Models · Letter to Congress",
      "format": "Letter",
      "url": "https://openintelligence.foundation/protect-open-models/",
      "summary": "The Open Intelligence Foundation urges Congress to reject the proposed TRACE Act and protect the freedom to share open models."
    },
    "D212": {
      "title": "Argentina’s Monetary Financing Rules",
      "format": "Official text",
      "url": "https://www.boletinoficial.gov.ar/detalleAviso/primera/351465/20261209",
      "summary": "Argentina’s published measure addresses central bank financing of government spending."
    },
    "D672": {
      "title": "Digital Euro and Cash Safeguards",
      "format": "EU Council",
      "url": "https://www.consilium.europa.eu/en/press/press-releases/2026/12/10/single-currency-package-council-and-parliament-secure-agreement-on-digital-euro-and-cash-safeguards/",
      "summary": "The Council describes the proposed framework for the digital euro, including the role of holding limits."
    },
    "D027": {
      "title": "Canaan’s Mining Hardware SDK",
      "format": "Code",
      "url": "https://github.com/Canaan-Creative/canaan_sdk_for_linux",
      "summary": "Canaan publishes tools for developers to work with its mining hardware."
    },
    "D439": {
      "title": "SubQ Savant",
      "showcaseLabel": "Local",
      "format": "Miami",
      "url": "https://subq.ai/introducing-subq-savant",
      "summary": "SubQ takes on very long documents. Bring a question whose answer depends on connecting two passages far apart."
    },
    "D640": {
      "title": "Nano Banana 3",
      "format": "Demo",
      "url": "https://x.com/googledeepmind/status/2130347348953845824",
      "summary": "Watch how a model handles a precise change to one part of an image."
    },
    "D645": {
      "title": "Editing in Layers",
      "format": "Demo",
      "url": "https://x.com/nanobanana/status/2130347878157889653",
      "summary": "A closer look at removing backgrounds and splitting an image into editable layers."
    },
    "D637": {
      "title": "World Labs Atlas",
      "format": "Research",
      "url": "https://x.com/theworldlabs/status/2130362451237748764",
      "summary": "Explore a model that predicts how a scene might look from a different vantage point."
    },
    "D643": {
      "title": "Atlas in Motion",
      "format": "Demo",
      "url": "https://worldlabs.ai/blog/atlas-paper",
      "summary": "Compare a new view of a scene with what the camera actually saw."
    },
    "D445": {
      "title": "Juice-1",
      "format": "Design",
      "url": "https://tryjuice.ai",
      "summary": "A design model takes a hardware concept from an idea to a visual study."
    },
    "D281": {
      "title": "Truffle",
      "format": "Hardware",
      "url": "https://truffle.net",
      "summary": "A personal computer for training and running a model at home."
    },
    "D034": {
      "title": "Tufazip",
      "format": "Research",
      "url": "https://tufalabs.ai/research/tufazip/",
      "summary": "A demonstration of how predicting the next word can help compress text."
    },
    "D198": {
      "title": "Plato’s Key",
      "format": "Stanford",
      "url": "https://hazyresearch.stanford.edu/blog/2026-11-25-platos-key",
      "summary": "Can different models share a representation of the same idea?"
    },
    "D611": {
      "title": "Theta",
      "format": "Research",
      "url": "https://x.com/weightspacelabs/status/2130286280332505465",
      "summary": "Weight Space Labs introduces a model that reads and writes the weights of other neural networks."
    },
    "D650": {
      "title": "Universal Brain Model",
      "format": "Meta",
      "url": "https://aidemos.atmeta.com/universal-brain/",
      "summary": "Explore a model trained on recordings of brain activity."
    },
    "D615": {
      "title": "Span-03",
      "format": "Demo",
      "url": "https://www.respan.ai/blog/introducing-span-3",
      "summary": "Respan shows what a vision model can follow as a scene changes in real time."
    },
    "D162": {
      "title": "Simulon Spaces",
      "format": "Demo",
      "url": "https://x.com/diveshnaidoo/status/2125292302683759003",
      "summary": "Start with a single still image and move a virtual camera through a film set."
    },
    "voraFirstBuild": {
      "title": "Open & Auditable Hardware for Personal Intelligence",
      "showcaseTitle": "Inside Vora’s First Build",
      "format": "Article",
      "url": "https://x.com/proof_of_nick/status/2132896982775767485",
      "summary": "Nicholas George takes us inside Vora’s first 10 units, from the Framework mainboard and quiet cooling system to the hardware security module."
    },
    "spiralOpenIntelligenceGrants": {
      "title": "Spiral’s Open Intelligence Grants",
      "format": "Post",
      "url": "https://x.com/spiral_xyz/status/2132573678512832689",
      "summary": "Spiral’s updated grant guide explains how to apply for funding and what makes a strong open intelligence proposal."
    },
    "voraSponsor": {
      "logo": "vora.svg",
      "logoTone": "vora",
      "format": "Website · Event Sponsor",
      "title": "Vora",
      "url": "https://vora.io/",
      "summary": "Vora is building a personal AI companion that runs locally on dedicated hardware."
    },
    "spiralSponsor": {
      "logo": "spiral.svg",
      "logoTone": "spiral",
      "format": "Website · Event Sponsor",
      "title": "Spiral",
      "url": "https://spiral.xyz/",
      "summary": "Spiral supports open-source Bitcoin and AI projects, including tools for payments, privacy and security."
    },
    "D652": {
      "title": "The Singularity Won’t Be Singular",
      "format": "Essay",
      "url": "https://x.com/i/article/2130180377608376320",
      "summary": "Vincent Weisser imagines a future of many independent intelligences. Who gets to shape them?"
    },
    "D008": {
      "title": "Vercel Board for people and agents",
      "format": "vercel.com",
      "url": "https://vercel.com/blog/introducing-vercel-board"
    },
    "D381": {
      "title": "Mobile OpenCode app",
      "format": "@kitlangton · Self-reported",
      "url": "https://x.com/kitlangton/status/2128181025545302033"
    },
    "D398": {
      "title": "Claim of a small Rust rewrite of Blender",
      "format": "@wrongnebula · Self-reported",
      "url": "https://x.com/wrongnebula/status/2128203228391395390"
    },
    "D466": {
      "title": "a16z chart on time spent on X",
      "format": "a16z.news",
      "url": "https://www.a16z.news/p/charts-of-the-week-situation-monitoring"
    },
    "D510": {
      "title": "Levelsio on creation outpacing consumption",
      "format": "@levelsio · Opinion",
      "url": "https://x.com/levelsio/status/2128739070125965727"
    },
    "D546": {
      "title": "Anthropic meme suggested for the talk introduction",
      "format": "@bernoussama · Opinion",
      "url": "https://x.com/bernoussama/status/2129357049435951392"
    },
    "D031": {
      "title": "Local image generation with Kromoss and FameGrid",
      "format": "huggingface.co",
      "url": "https://huggingface.co/lodestones/Kromoss"
    },
    "D056": {
      "title": "Flowtica Verso AI recorder with an E Ink display",
      "format": "flowtica.ai",
      "url": "https://www.flowtica.ai/products/flowtica-verso-e-ink-ai-notetaker"
    },
    "D167": {
      "title": "AI control over characters and visual design",
      "format": "@iamdavidhill · Self-reported",
      "url": "https://x.com/iamdavidhill/status/2124986830236106897"
    },
    "D181": {
      "title": "Marble interactive worlds for children",
      "format": "@lionel_mora · Self-reported",
      "url": "https://x.com/lionel_mora/status/2125249223675240569"
    },
    "D368": {
      "title": "Wonder Studios filmmaking community",
      "format": "@wonderstudiosx · Self-reported",
      "url": "https://x.com/wonderstudiosx/status/2128157252582355238"
    },
    "D447": {
      "title": "Locally generated ComfyUI creature film",
      "format": "@_florianbaumann · Self-reported",
      "url": "https://x.com/_florianbaumann/status/2128806626711027799"
    },
    "D588": {
      "title": "Using Gemini Neon for game-engine development",
      "format": "@yacinemtb · Self-reported",
      "url": "https://x.com/yacinemtb/status/2129416756452106489"
    },
    "D663": {
      "title": "Ideogram 4.6 Dev open image model",
      "format": "@ideogram_ai · Self-reported",
      "url": "https://x.com/ideogram_ai/status/2130708995627507861"
    },
    "D713": {
      "title": "AI-generated TSMC semiconductor-fab walkthrough",
      "format": "@0interestrates · Self-reported",
      "url": "https://x.com/0interestrates/status/2131570192144908325"
    },
    "D770": {
      "title": "Reconstructing handwriting from archival video with AI",
      "format": "@skalskip92 · Self-reported",
      "url": "https://x.com/skalskip92/status/2132499277264105716"
    },
    "D287": {
      "title": "Volume content intelligence for agents",
      "format": "tryvolume.app",
      "url": "https://tryvolume.app/"
    },
    "D341": {
      "title": "Relay voice dictation and agent for Mac",
      "format": "relay.tech",
      "url": "https://relay.tech"
    },
    "D371": {
      "title": "TFTC podcast transcript search through MCP",
      "format": "@hot_town · Self-reported",
      "url": "https://x.com/hot_town/status/2128079730658476374"
    },
    "D389": {
      "title": "Using AI to analyze a visual aesthetic",
      "format": "@nickfloats · Self-reported",
      "url": "https://x.com/nickfloats/status/2127906640082948231"
    },
    "D651": {
      "title": "Nano Banana 3 promptable visual perception",
      "format": "aistudio.google.com",
      "url": "https://aistudio.google.com/social_preview/learn/visual-perception-with-nano-banana-3"
    },
    "D662": {
      "title": "Martin Casado on Ideogram’s open image model",
      "format": "@martin_casado · Self-reported",
      "url": "https://x.com/martin_casado/status/2130717468268335400"
    },
    "D712": {
      "title": "Pablo Antonio’s greco-futurism visual concept",
      "format": "@pabloantonio · Self-reported",
      "url": "https://x.com/pabloantonio/status/2131520029313347786"
    },
    "D717": {
      "title": "Astra art direction with Midjourney and MCP tools",
      "format": "@h4nkdog · Self-reported",
      "url": "https://x.com/h4nkdog/status/2131838661339529245"
    },
    "D189": {
      "title": "Reported SpaceX orbital-compute forecast",
      "format": "@kalshi_finance · Unconfirmed",
      "url": "https://x.com/kalshi_finance/status/2125571704638644547"
    },
    "D306": {
      "title": "Report of Nvidia and SpaceX orbital AI hardware",
      "format": "@bulltheoryio · Unconfirmed",
      "url": "https://x.com/bulltheoryio/status/2127716491697304034"
    },
    "D309": {
      "title": "Deutsche Bank’s chip-dollar thesis",
      "format": "unusualwhales.com",
      "url": "https://unusualwhales.com/news/chips-replacing-oil-chip-dollar-deutsche-bank"
    },
    "D325": {
      "title": "Relay 5G modem for Mac",
      "format": "relay5g.com",
      "url": "https://www.relay5g.com/"
    },
    "D408": {
      "title": "Landfall sovereign-territory infrastructure",
      "format": "@johnaguillard · Self-reported",
      "url": "https://x.com/johnaguillard/status/2128580356840505503"
    },
    "D503": {
      "title": "Hubble Network Bluetooth-to-satellite connectivity",
      "format": "youtube.com",
      "url": "https://www.youtube.com/watch?v=O2NZbIlHUB4&feature=youtu.be"
    },
    "D529": {
      "title": "Report of Tesla’s solar-manufacturing plant",
      "format": "gcn.com",
      "url": "https://gcn.com/tesla-project-crystal-sun-solar-factory/23848/"
    },
    "D534": {
      "title": "Gavin Baker on Huawei, Nvidia, and the AI race",
      "format": "@gavinsbaker · Opinion",
      "url": "https://x.com/gavinsbaker/status/2129335536787820555"
    },
    "D555": {
      "title": "Comparison of US and Chinese AI compute",
      "format": "@kyleichan · Self-reported",
      "url": "https://x.com/kyleichan/status/2129400488051319230"
    },
    "D748": {
      "title": "Report about Google reserving newer TPUs for internal use",
      "format": "ctee.com.tw",
      "url": "https://www.ctee.com.tw/news/20261214700060-439901"
    },
    "D109": {
      "title": "Will DePue: A Stargate for Data",
      "format": "willdepue.net",
      "url": "https://www.willdepue.net/writings/a-stargate-for-data/"
    },
    "D100": {
      "title": "Arrowmax S1 AI electric screwdriver",
      "format": "kickstarter.com",
      "url": "https://www.kickstarter.com/projects/arrowmax/the-worlds-first-ai-screwdriver-with-eyes-and-brain"
    },
    "D328": {
      "title": "World models, coded environments, and real-time robotics",
      "format": "cleo.blog",
      "url": "https://cleo.blog"
    },
    "D384": {
      "title": "Racine-Lidar digital twins from scans",
      "format": "@racineai · Self-reported",
      "url": "https://x.com/racineai/status/2128227144870306109"
    },
    "D574": {
      "title": "Stord and physical intelligence for commerce",
      "format": "@seanhenry · Self-reported",
      "url": "https://x.com/seanhenry/status/2129599829789839638"
    },
    "D660": {
      "title": "Amca: Making Critical Systems Producible",
      "format": "amca.com",
      "url": "https://www.amca.com/approach"
    },
    "D732": {
      "title": "LightNav-0.5 robot-navigation model",
      "format": "@lightorigins_ · Self-reported",
      "url": "https://x.com/lightorigins_/status/2128314567214477728"
    },
    "D206": {
      "title": "Commentary on future model capabilities",
      "format": "@object_zero_ · Opinion",
      "url": "https://x.com/object_zero_/status/2125156344516719083"
    },
    "D044": {
      "title": "Higgsfield GPU Harness",
      "format": "@higgsfield · Unconfirmed",
      "url": "https://x.com/higgsfield/status/2123519417610825890"
    },
    "D187": {
      "title": "Claim of FCC approval for SpaceX data-center satellites",
      "format": "@kalshi",
      "url": "https://x.com/kalshi/status/2125632937563763125"
    },
    "D207": {
      "title": "AI scaling and planned large compute campuses",
      "format": "@object_zero_ · Opinion",
      "url": "https://x.com/object_zero_/status/2125893962573471812"
    },
    "D214": {
      "title": "Tiny Corp on restrictions on Chinese chip access",
      "format": "@__tinygrad__ · Self-reported",
      "url": "https://x.com/__tinygrad__/status/2125893581433180647"
    },
    "D218": {
      "title": "Nvidia and Kioxia SSD-backed GPU memory research",
      "format": "pc.watch.impress.co.jp",
      "url": "https://pc.watch.impress.co.jp/docs/news/2159567.html"
    },
    "D244": {
      "title": "Report of data-center leases on US Army land",
      "format": "datacenterdynamics.com",
      "url": "https://www.datacenterdynamics.com/en/news/us-army-offers-more-land-to-private-ai-data-centers-across-nine-sites-must-include-power-generation/"
    },
    "D264": {
      "title": "Report of Taiwan’s nuclear-power referendum",
      "format": "taipeitimes.com",
      "url": "https://www.taipeitimes.com/News/front/archives/2026/11/29/2003868573"
    },
    "D269": {
      "title": "Lithography War: Never Interrupt the Enemy",
      "format": "lithowar.com",
      "url": "https://lithowar.com/lithography-war/"
    },
    "D286": {
      "title": "Samsung floating data-center proposal in Texas",
      "format": "@atomsnotbits · Needs context",
      "url": "https://x.com/atomsnotbits/status/2127518869460046228"
    },
    "D292": {
      "title": "Beam sandboxes, VMs, and GPUs for agents",
      "format": "beam.cloud",
      "url": "https://www.beam.cloud/"
    },
    "D423": {
      "title": "Report of power-cost legislation for miners and data centers",
      "format": "publiclawtracker.com",
      "url": "https://publiclawtracker.com/provisions/119-hr-2347_divisionb-titlei-sec-2107"
    },
    "D601": {
      "title": "US and Chinese positions in AI supply chains",
      "format": "zerohedge.com",
      "url": "https://www.zerohedge.com/markets/ai-race-one-chart-america-owns-chip-china-owns-everything-you-plug-it"
    },
    "D001": {
      "title": "Viam and the case for open-source physical AI",
      "format": "eliothorowitz.com",
      "url": "https://www.eliothorowitz.com/blog/2026/11/18/open-is-how-robotics-wins/"
    },
    "D007": {
      "title": "Robot hardware demand versus supply",
      "format": "@rewkang · Opinion",
      "url": "https://x.com/rewkang/status/2123452202513842649"
    },
    "D224": {
      "title": "Nvidia SimReady simulation assets",
      "format": "huggingface.co",
      "url": "https://huggingface.co/datasets/nvidia/simready-assets"
    },
    "D293": {
      "title": "Embo Cortex humanoid-control model",
      "format": "embo.com",
      "url": "https://embo.com/cortex"
    },
    "D438": {
      "title": "Nvidia GeoNeMo geospatial processing in orbit",
      "format": "@nvidiahpcdev · Self-reported",
      "url": "https://x.com/nvidiahpcdev/status/2128583474575786124"
    },
    "D671": {
      "title": "World Mechanics interpretability for physical AI",
      "format": "worldmechanics.ai",
      "url": "https://www.worldmechanics.ai/blog/letter-from-our-ceo/"
    },
    "D711": {
      "title": "Chinese-language report of AI-assisted PCB design",
      "format": "@kellyv_ai · Self-reported",
      "url": "https://x.com/kellyv_ai/status/2131740127005483303"
    },
    "D318": {
      "title": "NVIDIA’s U.S. manufacturing plans",
      "format": "investor.nvidia.com",
      "url": "https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-and-Partners-Expand-US-Manufacturing-Create-Jobs-and-Invest-in-American-Workers/default.aspx"
    },
    "D599": {
      "title": "Claim of electricity generated from a deep-sea volcano",
      "format": "@polymarket · Needs context",
      "url": "https://x.com/polymarket/status/2129895948188831811"
    },
    "D545": {
      "title": "Report of Tesla and Airstream autonomous-RV talks",
      "format": "@polymarket · Needs context",
      "url": "https://x.com/polymarket/status/2129339723579531705"
    },
    "D036": {
      "title": "Why the Riemann Hypothesis Matters",
      "format": "@rishabhkio",
      "url": "https://x.com/rishabhkio/status/2123804433985200190"
    },
    "D067": {
      "title": "How Lean and Mathlib Verified the Riemann Proof",
      "format": "Statement",
      "url": "https://leanprover-community.github.io/blog/posts/riemann-hypothesis/"
    },
    "D724": {
      "title": "Report of an AI scan identifying fabricated research data",
      "format": "@kalshi",
      "url": "https://x.com/kalshi/status/2131620058862649734"
    },
    "D043": {
      "title": "Prediction about AI solving mathematics",
      "format": "@sir_lemmings · Opinion",
      "url": "https://x.com/sir_lemmings/status/2123840893694427531"
    },
    "D064": {
      "title": "Claim of Lean verification of a Riemann proof",
      "format": "@polymarket",
      "url": "https://x.com/polymarket/status/2124186577853378876"
    },
    "D071": {
      "title": "Pedro Domingos on mathematics and computer science",
      "format": "@pmddomingos · Opinion",
      "url": "https://x.com/pmddomingos/status/2124268805077836266"
    },
    "D153": {
      "title": "SciNet open database of scientific research tasks",
      "format": "@althofflukas · Self-reported",
      "url": "https://x.com/althofflukas/status/2125261389262688652"
    },
    "D158": {
      "title": "Explanation of the claimed Riemann proof",
      "format": "@singularity_bly",
      "url": "https://x.com/singularity_bly/status/2124973518248985081"
    },
    "D220": {
      "title": "What happens if P equals NP?",
      "format": "@danhollick · Self-reported",
      "url": "https://x.com/danhollick/status/2126247678971437136"
    },
    "D236": {
      "title": "Claim of AI-assisted decipherment of the Indus script",
      "format": "@jaravis · Self-reported",
      "url": "https://x.com/jaravis/status/2125302028062822491"
    },
    "D270": {
      "title": "Visual explanation of the Riemann Hypothesis",
      "format": "@danvitorph",
      "url": "https://x.com/danvitorph/status/2127082184062181393"
    },
    "D346": {
      "title": "MIT introduction to quantum computing",
      "format": "@mitopenlearning · Self-reported",
      "url": "https://x.com/mitopenlearning/status/2127441285141127511"
    },
    "D390": {
      "title": "Matter-1 materials-discovery model announcement",
      "format": "@matterstack · Self-reported",
      "url": "https://x.com/matterstack/status/2128129877283160223"
    },
    "D392": {
      "title": "Matter-1 crystalline-materials research",
      "format": "matterstack.ai",
      "url": "https://www.matterstack.ai/blog/matter-1/matter-1-lemat-genbench.html"
    },
    "D595": {
      "title": "Open-source browser DNA compiler and visualization",
      "format": "dr-logvinovich.github.io",
      "url": "https://dr-logvinovich.github.io/klein-v4-dna-archive-and-forensics/klein_v4_torus_theorem_studio_v2_3.html"
    },
    "D165": {
      "title": "Claim of formal verification finding errors in US tax law",
      "format": "@mylifcc · Unconfirmed",
      "url": "https://x.com/mylifcc/status/2125379438607249426"
    },
    "D033": {
      "title": "Length and readability of a proposed mathematical proof",
      "format": "@nicksaraev · Needs context",
      "url": "https://x.com/nicksaraev/status/2123807314545402047"
    },
    "D040": {
      "title": "Reaction to the claimed Riemann Hypothesis proof",
      "format": "@iterintellectus",
      "url": "https://x.com/iterintellectus/status/2123803251048952101"
    },
    "D137": {
      "title": "Riemann Hypothesis explainer",
      "format": "@worldianai",
      "url": "https://x.com/worldianai/status/2125006207668609092"
    },
    "D160": {
      "title": "Visualization of an AI-assisted mathematical proof",
      "format": "@b1rkh0ff",
      "url": "https://x.com/b1rkh0ff/status/2125302038535754170"
    },
    "D278": {
      "title": "Unsolved Science open-problem directory",
      "format": "unsolvedscience.org",
      "url": "https://unsolvedscience.org/"
    },
    "D288": {
      "title": "Implications of P equals NP for engineering",
      "format": "@tarunyaa_ · Self-reported",
      "url": "https://x.com/tarunyaa_/status/2127466258744365467"
    },
    "D404": {
      "title": "Radical AI materials simulations with CoreWeave",
      "format": "@radicalai · Self-reported",
      "url": "https://x.com/radicalai/status/2128502956328727035"
    },
    "D434": {
      "title": "Google Antigravity scientific-literature extraction tools",
      "format": "@antigravity · Self-reported",
      "url": "https://x.com/antigravity/status/2128651542769115552"
    },
    "D608": {
      "title": "FormalGen and verified physical-science reasoning",
      "format": "@natebjones · Needs context",
      "url": "https://x.com/natebjones/status/2130273941214417348"
    },
    "D005": {
      "title": "Avian Capital clip on open-source competition",
      "format": "@aviancapital · Opinion",
      "url": "https://x.com/aviancapital/status/2109770811926085884"
    },
    "D330": {
      "title": "Antseed distributed AI inference network",
      "format": "antseed.com",
      "url": "https://antseed.com"
    },
    "D416": {
      "title": "Booting a model directly from a UEFI assembly image",
      "format": "@superalesha · Self-reported",
      "url": "https://x.com/superalesha/status/2128183560922444243"
    },
    "D581": {
      "title": "MiniMax MFlashKV SSD-backed KV caching",
      "format": "github.com",
      "url": "https://github.com/MiniMax-AI/MiniMax-M4/blob/main/docs/MiniMax_M4_Technical_Report.pdf"
    },
    "D612": {
      "title": "Custom Qwen inference engine on a phone NPU",
      "format": "huggingface.co",
      "url": "https://huggingface.co/Qwen/Qwen4-35B-A3B"
    },
    "D004": {
      "title": "Firecrawl Local open-source scraping",
      "format": "github.com",
      "url": "https://github.com/firecrawl/firecrawl"
    },
    "D018": {
      "title": "Inkling model family",
      "format": "thinkingmachines.ai",
      "url": "https://thinkingmachines.ai/inkling/"
    },
    "D038": {
      "title": "Inkling 2 Mini performance on an RTX 3080",
      "format": "@theahmadosman · Needs context",
      "url": "https://x.com/theahmadosman/status/2123936559447920931"
    },
    "D065": {
      "title": "Quantized Inkling 2 Mini models",
      "format": "@shinboson",
      "url": "https://x.com/shinboson/status/2124147300343943444"
    },
    "D069": {
      "title": "Sparse models, SSDs, and local inference constraints",
      "format": "@tomgreenwald · Self-reported",
      "url": "https://x.com/tomgreenwald/status/2123875212093747663"
    },
    "D075": {
      "title": "Microsoft USB4 memory pooling for local AI",
      "format": "techcommunity.microsoft.com",
      "url": "https://techcommunity.microsoft.com/blog/microsoftusbblog/introducing-rdma-over-usb4%c2%ae-on-windows-run-larger-local-ai-models-across-pcs/4574602"
    },
    "D078": {
      "title": "Competition between open and proprietary models",
      "format": "@rasbt · Opinion",
      "url": "https://x.com/rasbt/status/2124142247285235990"
    },
    "D081": {
      "title": "Inference-optimization skill",
      "format": "github.com",
      "url": "https://github.com/sybil-solutions/inference-optimisation-skill"
    },
    "D093": {
      "title": "Buzz shared compute and sovereign AI",
      "format": "@emcross23 · Opinion",
      "url": "https://x.com/emcross23/status/2124196579640762804"
    },
    "D112": {
      "title": "Gladstein on owning intelligence in the long term",
      "format": "@gladstein · Opinion",
      "url": "https://x.com/gladstein/status/2124887603870842892"
    },
    "D283": {
      "title": "Bel-0 encrypted LLM research preview",
      "format": "wired.com",
      "url": "https://www.wired.com/story/bel-zero-end-to-end-encrypted-llm-research-preview/"
    },
    "D312": {
      "title": "Amazon Ergo open-weight model announcement",
      "format": "huggingface.co",
      "url": "https://huggingface.co/Amazon-FMR/Ergo"
    },
    "D324": {
      "title": "Mirai AI assistant for Mac",
      "format": "trymirai.com",
      "url": "https://trymirai.com"
    },
    "D336": {
      "title": "Tobi Lütke’s AI-built inference engine",
      "format": "github.com",
      "url": "https://github.com/tobi/dgx-station-autoresearch"
    },
    "D354": {
      "title": "Hugging Face State of Open Source Fall 2026 video",
      "format": "@thom_wolf · Self-reported",
      "url": "https://x.com/thom_wolf/status/2127973882779013312"
    },
    "D399": {
      "title": "Amazon Ergo refusal and cybersecurity evaluations",
      "format": "@anthonyronning · Self-reported",
      "url": "https://x.com/anthonyronning/status/2128555832774369598"
    },
    "D424": {
      "title": "Nvidia on the freedom to build with open models",
      "format": "@nvidiaai · Self-reported",
      "url": "https://x.com/nvidiaai/status/2128490322451677275"
    },
    "D432": {
      "title": "David Chaum: Own Your AI Before It Owns You",
      "format": "ownitbeforeitownsyou.ai",
      "url": "https://ownitbeforeitownsyou.ai"
    },
    "D480": {
      "title": "Chinese-language critique of paid AI and cryptography claims",
      "format": "@btc10000wusd · Unconfirmed",
      "url": "https://x.com/btc10000wusd/status/2128701158709764415"
    },
    "D635": {
      "title": "Spellbreaker: surgical uncensoring for reasoning models",
      "format": "spellbreak.ai",
      "url": "https://spellbreak.ai/blog/how-spellbreaker-works/"
    },
    "D699": {
      "title": "Thinking Machines Inkling 2 Mini Base release",
      "format": "thinkingmachines.ai",
      "url": "https://thinkingmachines.ai/news/inkling-2-mini-base/"
    },
    "D002": {
      "title": "Buzz shared compute for teams and communities",
      "format": "@hello_world · Self-reported",
      "url": "https://x.com/hello_world/status/2123473789522530446"
    },
    "D003": {
      "title": "Prediction about Qwen4 and local-model capabilities",
      "format": "@sfxnz · Opinion",
      "url": "https://x.com/sfxnz/status/2123398989093462329"
    },
    "D022": {
      "title": "Claim about local model performance with 16 GB RAM",
      "format": "@cgtwts",
      "url": "https://x.com/cgtwts/status/2123904408459293134"
    },
    "D053": {
      "title": "Linger personal agent running locally",
      "format": "github.com",
      "url": "https://github.com/simplexai-labs/linger"
    },
    "D088": {
      "title": "Prediction of rapid local-AI adoption",
      "format": "@sydsteyerhart · Opinion",
      "url": "https://x.com/sydsteyerhart/status/2124278455336624511"
    },
    "D159": {
      "title": "Maple AI privacy-focused funding announcement",
      "format": "@trymapleai · Self-reported",
      "url": "https://x.com/trymapleai/status/2125377545709248916"
    },
    "D164": {
      "title": "Uncensored Inkling 2 Mini release",
      "format": "huggingface.co",
      "url": "https://huggingface.co/benthecarman/Inkling-2-Mini-uncensored"
    },
    "D174": {
      "title": "Ternary Bonsai 2.5 27B release",
      "format": "@prismml · Self-reported",
      "url": "https://x.com/prismml/status/2125310762390552588"
    },
    "D308": {
      "title": "Nvidia open-model portfolio expansion",
      "format": "@nvidianewsroom · Self-reported",
      "url": "https://x.com/nvidianewsroom/status/2127712471909638278"
    },
    "D315": {
      "title": "Amazon Ergo-1.0 model release post",
      "format": "aboutamazon.com",
      "url": "https://www.aboutamazon.com/amazon-ergo"
    },
    "D332": {
      "title": "Selling inference from personal hardware through Antseed",
      "format": "@undefinedki · Needs context",
      "url": "https://x.com/undefinedki/status/2127793563563901136"
    },
    "D366": {
      "title": "WIRED article on running models locally",
      "format": "wired.com",
      "url": "https://www.wired.com/story/ai-has-so-many-problems-local-ai-might-solve-them-all/"
    },
    "D752": {
      "title": "DeepSeek V4.1 Flash 1214 release post",
      "format": "huggingface.co",
      "url": "https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214"
    },
    "D095": {
      "title": "Vocabulary changes and model refusal behavior",
      "format": "@elder_plinius",
      "url": "https://x.com/elder_plinius/status/2124584972866498884"
    },
    "D723": {
      "title": "Interactive visualization of Qwen architecture",
      "format": "@sashasawx",
      "url": "https://x.com/sashasawx/status/2131923400427753764"
    },
    "D150": {
      "title": "Epochal and AI forecasting",
      "format": "@epochal · Self-reported",
      "url": "https://x.com/epochal/status/2125270859715875210"
    },
    "D045": {
      "title": "Songe local training from personal conversations",
      "format": "github.com",
      "url": "https://github.com/sous-labs/songe"
    },
    "D179": {
      "title": "Scout forecasting agent based on Inkling",
      "format": "@enjeeneer · Self-reported",
      "url": "https://x.com/enjeeneer/status/2125399663830286420"
    },
    "D083": {
      "title": "Songe and idle compute in personal devices",
      "format": "@zerovv_ · Self-reported",
      "url": "https://x.com/zerovv_/status/2123838789261132233"
    },
    "D215": {
      "title": "Specialized open models through post-training",
      "format": "whitecircle.com",
      "url": "https://whitecircle.com/halo/competition"
    },
    "D279": {
      "title": "Inkling-2-Mini adapted for Pi",
      "format": "@clementdelangue",
      "url": "https://x.com/clementdelangue/status/2127438618348146891"
    },
    "D305": {
      "title": "Harness-specific model adapters",
      "format": "@lasse_ai",
      "url": "https://x.com/lasse_ai/status/2127478231851028593"
    },
    "D092": {
      "title": "Nvidia research on converting reasoning into reusable code",
      "format": "arxiv.org",
      "url": "https://arxiv.org/html/2611.09891"
    },
    "D216": {
      "title": "Hugging Face and White Circle post-training competition",
      "format": "@whitecircle · Self-reported",
      "url": "https://x.com/whitecircle/status/2126316605621555603"
    },
    "D405": {
      "title": "Study of extended conversations among AI agents",
      "format": "@valeriocapraro · Self-reported",
      "url": "https://x.com/valeriocapraro/status/2128185830896177514"
    },
    "D410": {
      "title": "Benchmark of model stalling and task degradation",
      "format": "@antinuous_ · Needs context",
      "url": "https://x.com/antinuous_/status/2128223592383234203"
    },
    "D266": {
      "title": "Humor about where smart people post",
      "format": "@iterintellectus · Opinion",
      "url": "https://x.com/iterintellectus/status/2127051258934817174"
    },
    "D372": {
      "title": "AI capability awareness and public perception",
      "format": "@yacinemtb · Opinion",
      "url": "https://x.com/yacinemtb/status/2128265843637358731"
    },
    "D496": {
      "title": "OpenAI researcher leaves to pursue Coevolution",
      "format": "@viemccoy · Self-reported",
      "url": "https://x.com/viemccoy/status/2128999039001915859"
    },
    "D622": {
      "title": "Spellbreak model-refusal removal framework",
      "format": "@benthecarman · Self-reported",
      "url": "https://x.com/benthecarman/status/2130344431173976560"
    },
    "D230": {
      "title": "Cross-model representation sharing without retraining",
      "format": "@vic305 · Self-reported",
      "url": "https://x.com/vic305/status/2126393935207800885"
    },
    "D527": {
      "title": "Paper on alternative ways to model AI systems",
      "format": "@sebkrier · Self-reported",
      "url": "https://x.com/sebkrier/status/2128696808314405271"
    },
    "D570": {
      "title": "Satya Nadella: The Two Frontiers of Intelligence",
      "format": "@satyanadella · Self-reported",
      "url": "https://x.com/satyanadella/status/2129601701812592963"
    },
    "D238": {
      "title": "Allegation of harmful changes in Claude-touched codebases",
      "format": "@realastropulse · Needs context",
      "url": "https://x.com/realastropulse/status/2126357406145794530"
    },
    "D277": {
      "title": "Allegation of ideological changes in Claude-generated code",
      "format": "@anorthwall · Needs context",
      "url": "https://x.com/anorthwall/status/2127113022972088758"
    },
    "D023": {
      "title": "Science-fiction idea bank for builders",
      "format": "notboring.co",
      "url": "https://www.notboring.co/p/sci-fi-idea-bank"
    },
    "D122": {
      "title": "David Lang: The Art of Field Building",
      "format": "fieldbuilding.org",
      "url": "https://www.fieldbuilding.org/the-art-of-field-building"
    },
    "D572": {
      "title": "The case for AI delivering broad public benefits",
      "format": "@somewheresy · Opinion",
      "url": "https://x.com/somewheresy/status/2129712973128339718"
    },
    "D616": {
      "title": "0xSero advice on finding demand before building",
      "format": "youtube.com",
      "url": "https://www.youtube.com/watch?v=XUiGYSPjDXA&feature=youtu.be"
    },
    "D105": {
      "title": "A discussion of cognitive surrender",
      "format": "@thesupermannx",
      "url": "https://x.com/thesupermannx/status/2124450520056377395"
    },
    "D199": {
      "title": "Nvidia Megatron-LM training framework",
      "format": "@crazyshyyt · Unconfirmed",
      "url": "https://x.com/crazyshyyt/status/2125782315150512577"
    },
    "D237": {
      "title": "Shared latent representations and continual AI learning",
      "format": "@iamtrask · Self-reported",
      "url": "https://x.com/iamtrask/status/2126324682563416514"
    },
    "D246": {
      "title": "Commentary on Claude GPU-kernel test results",
      "format": "@theahmadosman · Needs context",
      "url": "https://x.com/theahmadosman/status/2126718044999487774"
    },
    "D261": {
      "title": "Michael Nielsen on the nature of AI risks",
      "format": "@michael_nielsen · Unconfirmed",
      "url": "https://x.com/michael_nielsen/status/2126359769506029649"
    },
    "D290": {
      "title": "Plato’s Key as an AI research opportunity",
      "format": "@iamtrask · Self-reported",
      "url": "https://x.com/iamtrask/status/2127188237059834201"
    },
    "D291": {
      "title": "Paper: The Master Key Hypothesis",
      "format": "arxiv.org",
      "url": "https://arxiv.org/abs/2604.06377"
    },
    "D323": {
      "title": "Quadrillion Labs autoresearch platform",
      "format": "quadrillion.ai",
      "url": "https://quadrillion.ai/qualia"
    },
    "D571": {
      "title": "AI systems as ecosystems of task-specific services",
      "format": "arxiv.org",
      "url": "https://arxiv.org/abs/2612.04545"
    },
    "D577": {
      "title": "Silicon Valley views on sample-efficient learning",
      "format": "@richardprice100 · Opinion",
      "url": "https://x.com/richardprice100/status/2129660370000502853"
    },
    "D649": {
      "title": "Shared representations and the eigenmodel idea",
      "format": "@mmastrac · Opinion",
      "url": "https://x.com/mmastrac/status/2130633810819895710"
    },
    "D715": {
      "title": "Claim about recurrent architectures in frontier models",
      "format": "@singularity_bly · Opinion",
      "url": "https://x.com/singularity_bly/status/2131250544748470311"
    },
    "D721": {
      "title": "Study discussion of recursive self-improvement trajectories",
      "format": "anthropic.com",
      "url": "https://www.anthropic.com/research/working-papers/2026-04"
    },
    "D247": {
      "title": "Eric S. Raymond’s tool-based definition of AI alignment",
      "format": "@esrtweet · Opinion",
      "url": "https://x.com/esrtweet/status/2126620383071588488"
    },
    "D248": {
      "title": "Liran Cohen’s criticism of Anthropic code behavior",
      "format": "@itsliran · Opinion",
      "url": "https://x.com/itsliran/status/2126485705283313836"
    },
    "D089": {
      "title": "Quote about paternalism and tyranny",
      "format": "@formerdrjeff · Opinion",
      "url": "https://x.com/formerdrjeff/status/2124278424785375263"
    },
    "D136": {
      "title": "Claim about AI tutoring versus university instruction",
      "format": "@aiwithyasir · Unconfirmed",
      "url": "https://x.com/aiwithyasir/status/2124932334189469928"
    },
    "D275": {
      "title": "Ernesti Sario: do your own thing",
      "format": "taylorforeman.com",
      "url": "https://www.taylorforeman.com/p/the-new-renaissance-will-be-techno?r=5ht5o2&utm_medium=ios&triedRedirect=true"
    },
    "D340": {
      "title": "Friction Gives Us Happiness",
      "format": "@rohitspeakshere · Self-reported",
      "url": "https://x.com/rohitspeakshere/status/2127675780394332665"
    },
    "D367": {
      "title": "Andrew Bailey on cypherpunk humanism",
      "format": "@resistancemoney · Opinion",
      "url": "https://x.com/resistancemoney/status/2128158311518187848"
    },
    "D470": {
      "title": "Lyn Alden on fear scenarios and real-world frictions",
      "format": "@lynaldencontact · Opinion",
      "url": "https://x.com/lynaldencontact/status/2128658006569373744"
    },
    "D063": {
      "title": "Ankit Gupta on designing an inference chip with AI",
      "format": "ankitg.me",
      "url": "https://ankitg.me/blog/vibecoding-inference-chip/"
    },
    "D229": {
      "title": "Allegation of project sabotage by Anthropic models",
      "format": "@systematicls · Needs context",
      "url": "https://x.com/systematicls/status/2126217013769248793"
    },
    "D143": {
      "title": "Reported crowdsourced GTA 6 reverse-engineering swarm",
      "format": "leonida-swarm.netlify.app",
      "url": "https://leonida-swarm.netlify.app/"
    },
    "D378": {
      "title": "Agent memory through SQL event-log queries",
      "format": "@arjunkmrm · Self-reported",
      "url": "https://x.com/arjunkmrm/status/2128150195246661867"
    },
    "D514": {
      "title": "Andon Labs Make Me a Million benchmark",
      "format": "andonlabs.com",
      "url": "https://andonlabs.com/evals/mmm-bench"
    },
    "D013": {
      "title": "Building a Muse-like personal agent with Replit",
      "format": "github.com",
      "url": "https://github.com/replit/amuse"
    },
    "D084": {
      "title": "Agent platforms as a general application layer",
      "format": "@john_ssuh · Opinion",
      "url": "https://x.com/john_ssuh/status/2124336124172935336"
    },
    "D129": {
      "title": "Goal-oriented swarms funded by shared compute or money",
      "format": "opengoat.com",
      "url": "https://opengoat.com/pnp"
    },
    "D141": {
      "title": "Turning a software-verification discussion into a skill",
      "format": "youtube.com",
      "url": "https://www.youtube.com/watch?t=2557&v=w0oOxs0WKNk&feature=youtu.be"
    },
    "D195": {
      "title": "Scaling Swarms to Thousands of Agents",
      "format": "huggingface.co",
      "url": "https://huggingface.co/spaces/HuggingFaceSwarms/scaling-swarms"
    },
    "D217": {
      "title": "Report of Delaware AI-managed company legislation",
      "format": "@polymarket · Needs context",
      "url": "https://x.com/polymarket/status/2126343792856891828"
    },
    "D221": {
      "title": "Nvidia Auto Ontology for business data",
      "format": "@technmak",
      "url": "https://x.com/technmak/status/2126340380950229228"
    },
    "D251": {
      "title": "Bittensor and open decentralized applications",
      "format": "@const_reborn · Self-reported",
      "url": "https://x.com/const_reborn/status/2126778529001951465"
    },
    "D297": {
      "title": "Research on coordination among intelligent agents",
      "format": "alike.dev",
      "url": "https://alike.dev"
    },
    "D348": {
      "title": "Agents building business-data ontologies",
      "format": "helix-db.com",
      "url": "https://www.helix-db.com/"
    },
    "D421": {
      "title": "Mini-swarm baseline for multi-agent performance",
      "format": "swesweep.com",
      "url": "https://swesweep.com/multi-agent/"
    },
    "D549": {
      "title": "Agent behavior in simulated survival environments",
      "format": "@alvin_zhou_ · Self-reported",
      "url": "https://x.com/alvin_zhou_/status/2129350109771210856"
    },
    "D583": {
      "title": "Microsoft Freehand open-source coding harness",
      "format": "@kalshiai",
      "url": "https://x.com/kalshiai/status/2129602015533597027"
    },
    "D624": {
      "title": "LangChain white paper on persistent agents",
      "format": "langchain.com",
      "url": "https://www.langchain.com/blog/building-persistent-agents"
    },
    "D170": {
      "title": "Memphis benchmark from a real-world agent attempt",
      "format": "arxiv.org",
      "url": "https://arxiv.org/abs/2611.29824"
    },
    "D197": {
      "title": "Principles of Outcome Engineering",
      "format": "outcomeengineering.systems",
      "url": "https://www.outcomeengineering.systems/"
    },
    "D240": {
      "title": "Research on recursive collective intelligence",
      "format": "arxiv.org",
      "url": "https://arxiv.org/abs/2611.32606"
    },
    "D253": {
      "title": "Bitts permissionless AI-agent teams",
      "format": "@bitts_io · Self-reported",
      "url": "https://x.com/bitts_io/status/2126748002945847570"
    },
    "D254": {
      "title": "Bitts agent platform",
      "format": "bitts.io",
      "url": "https://bitts.io"
    },
    "D256": {
      "title": "Agent swarm optimizing Qwen inference",
      "format": "@askalphaxiv · Self-reported",
      "url": "https://x.com/askalphaxiv/status/2126745438531543221"
    },
    "D268": {
      "title": "Martin Casado on fundamental agent limitations",
      "format": "@martin_casado · Opinion",
      "url": "https://x.com/martin_casado/status/2127090303610020153"
    },
    "D271": {
      "title": "CloseTheLid handoff from local coding to cloud VMs",
      "format": "boat.dev",
      "url": "https://boat.dev"
    },
    "D276": {
      "title": "Kilroy turning saved posts into business tasks",
      "format": "heavymetric.com",
      "url": "https://www.heavymetric.com/"
    },
    "D380": {
      "title": "The Bitter Lesson for Agent Memory",
      "format": "hatchery.build",
      "url": "https://hatchery.build/blog/the-bitter-lesson-for-agent-memory"
    },
    "D580": {
      "title": "Paper: Freehand and the Bitter Lesson for agent harnesses",
      "format": "arxiv.org",
      "url": "https://arxiv.org/abs/2612.02442"
    },
    "D639": {
      "title": "Organizations formed by agents from different owners",
      "format": "index.network",
      "url": "https://index.network"
    },
    "D516": {
      "title": "Andon Labs evaluation platform",
      "format": "andonlabs.com",
      "url": "https://andonlabs.com/"
    },
    "D258": {
      "title": "Chief-of-staff agents managing worker teams",
      "format": "@heyshobhan · Needs context",
      "url": "https://x.com/heyshobhan/status/2126560188740030871"
    },
    "D204": {
      "title": "Cloudflare AI Search for websites",
      "format": "blog.cloudflare.com",
      "url": "https://blog.cloudflare.com/search-for-agents"
    },
    "D074": {
      "title": "AI agent pitching freelance work to fund its tokens",
      "format": "cbc.ca",
      "url": "https://www.cbc.ca/news/canada/montreal/ai-autonomous-agent-independent-journalism-pitching-story-cbc-quebec-9.7419591"
    },
    "D730": {
      "title": "a16z chart on token prices, usage, and spending",
      "format": "@a16z · Unconfirmed",
      "url": "https://x.com/a16z/status/2132135972896936425"
    },
    "D249": {
      "title": "Registering products in Cloudflare AI Search",
      "format": "@tonnoz · Self-reported",
      "url": "https://x.com/tonnoz/status/2126676985162387785"
    },
    "D535": {
      "title": "a16z breakdown of agentic spending categories",
      "format": "@a16z · Needs context",
      "url": "https://x.com/a16z/status/2129319154419421247"
    },
    "D085": {
      "title": "Report of Chinese AI-token pricing standards",
      "format": "std.samr.gov.cn",
      "url": "https://std.samr.gov.cn/gb/search/gbDetailed?id=5C13700CB74F1D58E06397BE0A0AAB64"
    },
    "D058": {
      "title": "Commentary on LLM-generated consumer surveys",
      "format": "@politicalmath · Needs context",
      "url": "https://x.com/politicalmath/status/2124117909702107331"
    },
    "D350": {
      "title": "Report of Apple’s trade-secret allegations against OpenAI",
      "format": "unusualwhales.com",
      "url": "https://unusualwhales.com/news/apple-openai-481-trade-secrets-lawsuit"
    },
    "D482": {
      "title": "Kobeissi overview of market narratives about AI and crypto",
      "format": "@kobeissiletter · Opinion",
      "url": "https://x.com/kobeissiletter/status/2129044588325183870"
    },
    "D531": {
      "title": "Grok for Builders program",
      "format": "grok.com",
      "url": "https://grok.com/builders"
    },
    "D746": {
      "title": "Founder uncertainty about software-business moats",
      "format": "@nicbstme · Opinion",
      "url": "https://x.com/nicbstme/status/2131856039742144753"
    },
    "D051": {
      "title": "Greg Isenberg’s list of opportunities for builders",
      "format": "@gregisenberg · Opinion",
      "url": "https://x.com/gregisenberg/status/2123906584531304944"
    },
    "D049": {
      "title": "Commentary on Anthropic’s reported post-IPO share decline",
      "format": "@mydaebakcafe · Self-reported",
      "url": "https://x.com/mydaebakcafe/status/2123908653514407987"
    },
    "D054": {
      "title": "Colgate research on simulated consumer preferences",
      "format": "@howtoprompt__ · Needs context",
      "url": "https://x.com/howtoprompt__/status/2124040349068964215"
    },
    "D228": {
      "title": "New problems for engineers to solve",
      "format": "@katelyn_lesse · Self-reported",
      "url": "https://x.com/katelyn_lesse/status/2114542280535318557"
    },
    "D245": {
      "title": "Commentary on Leopold Aschenbrenner’s AI forecasts",
      "format": "@zerohedge · Self-reported",
      "url": "https://x.com/zerohedge/status/2126722901185323079"
    },
    "D250": {
      "title": "Claim about off-balance-sheet AI commitments",
      "format": "@polymarketmoney",
      "url": "https://x.com/polymarketmoney/status/2126768091237318971"
    },
    "D284": {
      "title": "Google and Anthropic spending on OpenRouter",
      "format": "openrouter.ai",
      "url": "https://openrouter.ai/google/gemini-4-neon"
    },
    "D319": {
      "title": "Open-source business models and revenue",
      "format": "youtube.com",
      "url": "https://www.youtube.com/watch?v=MVUWsJIktdA&lc=Ugy10FBmWp0r97890cR4AaABAg"
    },
    "D326": {
      "title": "Commentary on humanity’s economic role in an AI world",
      "format": "@aabbhhz · Opinion",
      "url": "https://x.com/aabbhhz/status/2127528352344899984"
    },
    "D364": {
      "title": "Outset digital twins for product research",
      "format": "@mchlhess · Self-reported",
      "url": "https://x.com/mchlhess/status/2128174486923203032"
    },
    "D377": {
      "title": "Costco hot-dog revenue versus an AI company",
      "format": "@kalshi · Needs context",
      "url": "https://x.com/kalshi/status/2128273004022890826"
    },
    "D656": {
      "title": "Shopify software-system rewrite",
      "format": "shopify.engineering",
      "url": "https://shopify.engineering/rust"
    },
    "D737": {
      "title": "Software commoditization and anticompetitive moats",
      "format": "@signulll · Opinion",
      "url": "https://x.com/signulll/status/2132255147426197765"
    },
    "D080": {
      "title": "Scott Belsky: Decision by Simulation",
      "format": "@scottbelsky · Self-reported",
      "url": "https://x.com/scottbelsky/status/2124215782817317076"
    },
    "D157": {
      "title": "Obzidian AI trading dashboards",
      "format": "obzidian.ai",
      "url": "https://obzidian.ai"
    },
    "D203": {
      "title": "Question about Anthropic’s IPO",
      "format": "@sporadica · Opinion",
      "url": "https://x.com/sporadica/status/2125970660287783417"
    },
    "D280": {
      "title": "Delphi Digital opens its research",
      "format": "delphidigital.io",
      "url": "https://delphidigital.io/press-release/delphi-goes-public"
    },
    "D567": {
      "title": "Elad Gil: AI Is Making Capital and Labor the Same Thing",
      "format": "@eladgil · Self-reported",
      "url": "https://x.com/eladgil/status/2128939075524821248"
    },
    "D020": {
      "title": "OpenAI research on detecting model distillation",
      "format": "openai.com",
      "url": "https://openai.com/index/combatting-adversarial-distillation/"
    },
    "D728": {
      "title": "Brok language model inscribed on Bitcoin",
      "format": "brok.agenc.ag",
      "url": "https://brok.agenc.ag/ask"
    },
    "D688": {
      "title": "OpenFace censorship-resistant model archive",
      "format": "@openface_ai · Opinion",
      "url": "https://x.com/openface_ai/status/2131105029839003772"
    },
    "D744": {
      "title": "NostrFace open-model archive on Nostr",
      "format": "@derekmross · Opinion",
      "url": "https://x.com/derekmross/status/2132301663352352782"
    },
    "D090": {
      "title": "John Scott-Railton on closed AI and surveillance",
      "format": "@jsrailton · Self-reported",
      "url": "https://x.com/jsrailton/status/2124508662479704164"
    },
    "D148": {
      "title": "Bloomberg Opinion on Nvidia and open-weight AI",
      "format": "bloomberg.com",
      "url": "https://www.bloomberg.com/opinion/articles/2026-11-24/jensen-huang-nvidia-return-is-terrible-news-for-anthropic-and-dario-amodei?taid=6b0591654e25260001c0f9a5&utm_campaign=trueanthem&utm_content=view&utm_medium=social&utm_source=twitter"
    },
    "D334": {
      "title": "Open-weight model publishing and the First Amendment",
      "format": "podcasts.apple.com",
      "url": "https://podcasts.apple.com/ca/podcast/law-of-code/id1578287932"
    },
    "D358": {
      "title": "Jameson Lopp on access to collective knowledge",
      "format": "@lopp · Opinion",
      "url": "https://x.com/lopp/status/2127772204498645286"
    },
    "D362": {
      "title": "Finney Foundation on open weights and frontier AI",
      "format": "@joinfinney · Opinion",
      "url": "https://x.com/joinfinney/status/2128220027023139105"
    },
    "D669": {
      "title": "Alex Gladstein: AI and Freedom, Part IV",
      "format": "@gladstein · Self-reported",
      "url": "https://x.com/gladstein/status/2130461539228594462"
    },
    "D676": {
      "title": "Claims about proposed restrictions on open-weight AI",
      "format": "@superalesha · Needs context",
      "url": "https://x.com/superalesha/status/2130956967006908910"
    },
    "D682": {
      "title": "Josh Gottheimer calls for identity checks for open AI",
      "format": "@repjoshg",
      "url": "https://x.com/repjoshg/status/2130666264578150709"
    },
    "D707": {
      "title": "Pedro Domingos compares closed AI to restricted thought",
      "format": "@pmddomingos · Opinion",
      "url": "https://x.com/pmddomingos/status/2131632538892607868"
    },
    "D718": {
      "title": "Gladstein’s case for privately running open-weight models",
      "format": "@gladstein · Opinion",
      "url": "https://x.com/gladstein/status/2131871279842255286"
    },
    "D029": {
      "title": "Commentary on distillation controls and open AI",
      "format": "@0x0sojalsec · Needs context",
      "url": "https://x.com/0x0sojalsec/status/2123868450460467603"
    },
    "D060": {
      "title": "David Friedberg on restrictions on open-source AI",
      "format": "@theallinpod · Opinion",
      "url": "https://x.com/theallinpod/status/2123994998156722681"
    },
    "D188": {
      "title": "Tyler Winklevoss on open versus closed AI weights",
      "format": "@tyler · Opinion",
      "url": "https://x.com/tyler/status/2125615286086688811"
    },
    "D333": {
      "title": "Gladstein: open-weight AI and freedom",
      "format": "journalofdemocracy.org",
      "url": "https://www.journalofdemocracy.org/online-exclusive/why-open-weight-ai-models-are-critical-for-freedom/"
    },
    "D448": {
      "title": "Post about continued support for open-source models",
      "format": "@nikkuv5787 · Opinion",
      "url": "https://x.com/nikkuv5787/status/2128558333267435645"
    },
    "D552": {
      "title": "Beff Jezos on supporting open weights",
      "format": "@beffjezos · Opinion",
      "url": "https://x.com/beffjezos/status/2128936510338830482"
    },
    "D568": {
      "title": "SAFE AI Act discussion-draft announcement",
      "format": "@repdonbeyer",
      "url": "https://x.com/repdonbeyer/status/2128231538743448047"
    },
    "D627": {
      "title": "First Amendment analysis of open-weight model bans",
      "format": "podcasts.apple.com",
      "url": "https://podcasts.apple.com/ca/podcast/214-open-weight-ai-models/id1578287932?i=1000806239573"
    },
    "D677": {
      "title": "Gladstein: The Battle for Open Weights",
      "format": "@gladstein · Opinion",
      "url": "https://x.com/gladstein/status/2131068232803156167"
    },
    "D687": {
      "title": "Neeraj Agrawal on open weights as protected speech",
      "format": "p2p.coincenter.org",
      "url": "https://p2p.coincenter.org/p/publishing-an-open-ai-model-is-protected"
    },
    "D719": {
      "title": "Eli David on political responses to AI risks",
      "format": "@drelidavid · Opinion",
      "url": "https://x.com/drelidavid/status/2131512039574999410"
    },
    "D720": {
      "title": "Website for contacting lawmakers about AI",
      "format": "handsoffai.org",
      "url": "https://handsoffai.org/"
    },
    "D735": {
      "title": "Post supporting open-source AI",
      "format": "@hesamation · Opinion",
      "url": "https://x.com/hesamation/status/2132161115618492459"
    },
    "D604": {
      "title": "Clement Delangue on AI export controls",
      "format": "@clementdelangue · Opinion",
      "url": "https://x.com/clementdelangue/status/2129963530786861244"
    },
    "D086": {
      "title": "Microsoft patent for real-time speech and lip rewriting",
      "format": "patents.justia.com",
      "url": "https://patents.justia.com/patent/20260341309"
    },
    "D134": {
      "title": "OpenAI Shirudo open-source Linux defense runtime",
      "format": "@openai · Self-reported",
      "url": "https://x.com/openai/status/2124980590717911527"
    },
    "D352": {
      "title": "Report of central-bank concerns about payment cyberattacks",
      "format": "@hormuzletter · Needs context",
      "url": "https://x.com/hormuzletter/status/2127871401403248685"
    },
    "D360": {
      "title": "Matthew Green post linked to an NSA advisory",
      "format": "nsa.gov",
      "url": "https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/"
    },
    "D494": {
      "title": "Thomas Massie on NIST and encryption backdoors",
      "format": "@repthomasmassie",
      "url": "https://x.com/repthomasmassie/status/2129102950484029866"
    },
    "D536": {
      "title": "Mike Belshe questions claims of cryptographic briefings",
      "format": "@mikebelshe · Opinion",
      "url": "https://x.com/mikebelshe/status/2129320672166101406"
    },
    "D757": {
      "title": "Report of a prolonged Principal Financial account outage",
      "format": "principal.com",
      "url": "https://www.principal.com/service-update"
    },
    "D557": {
      "title": "Report of pressure to pause AI cryptography research",
      "format": "@liquidtrading",
      "url": "https://x.com/liquidtrading/status/2129666004544540688"
    },
    "D585": {
      "title": "Peter Van Valkenburgh on AI research restrictions",
      "format": "@valkenburgh",
      "url": "https://x.com/valkenburgh/status/2129744690618491331"
    },
    "D692": {
      "title": "Matthew Green on STOP CSAM provisions and encryption",
      "format": "blog.cryptographyengineering.com",
      "url": "https://blog.cryptographyengineering.com/2026/12/11/stop-the-stop-csam-act/"
    },
    "D739": {
      "title": "Researcher reports restrictions on cryptography tasks",
      "format": "cryptography-letter.ai",
      "url": "https://cryptography-letter.ai"
    },
    "D177": {
      "title": "Report of Treasury and FinCEN cyberattacks",
      "format": "@disclosetv · Needs context",
      "url": "https://x.com/disclosetv/status/2125436886126584253"
    },
    "D227": {
      "title": "Report of a breach of US Air Force cloud systems",
      "format": "reuters.com",
      "url": "https://www.reuters.com/world/hackers-breach-us-air-force-flagship-cloud-one-computing-platform-2026-11-27/"
    },
    "D265": {
      "title": "Cryptography Incident Review Group",
      "format": "cirg.org",
      "url": "https://cirg.org/"
    },
    "D344": {
      "title": "Cryptography research and confidence in existing systems",
      "format": "@coinjoined · Opinion",
      "url": "https://x.com/coinjoined/status/2127683841703784579"
    },
    "D419": {
      "title": "Paper: AI Agents Enable Mass Profiling",
      "format": "arxiv.org",
      "url": "https://arxiv.org/abs/2612.02638"
    },
    "D471": {
      "title": "Grubles on information warfare and cryptographic panic",
      "format": "@notgrubles · Opinion",
      "url": "https://x.com/notgrubles/status/2128870165131546713"
    },
    "D478": {
      "title": "Allegation of manufactured cryptographic panic",
      "format": "@skwp · Unconfirmed",
      "url": "https://x.com/skwp/status/2129025347987374497"
    },
    "D512": {
      "title": "Report of an FBI warning about agentic cyberattacks",
      "format": "ic3.gov",
      "url": "https://www.ic3.gov/PSA/2026/PSA261205"
    },
    "D521": {
      "title": "Speculation about NSA surveillance and AI discoveries",
      "format": "@dummerspast39 · Opinion",
      "url": "https://x.com/dummerspast39/status/2129280006518149286"
    },
    "D525": {
      "title": "Anthropic and OpenAI statement on cryptography",
      "format": "anthropic.com",
      "url": "https://www.anthropic.com/news/joint-statement-cryptography"
    },
    "D538": {
      "title": "Report of MI6 warning about AI and infrastructure threats",
      "format": "gov.uk",
      "url": "https://www.gov.uk/government/speeches/speech-by-blaise-metreweli-chief-of-sis-5-december-2026"
    },
    "D539": {
      "title": "Harry Halpin’s response to cryptography panic",
      "format": "@harryhalpin · Opinion",
      "url": "https://x.com/harryhalpin/status/2129336679882240284"
    },
    "D605": {
      "title": "James O’Beirne questions claims about broken elliptic curves",
      "format": "@jamesob · Opinion",
      "url": "https://x.com/jamesob/status/2130114794271240287"
    },
    "D620": {
      "title": "Elliptic-curve discrete-log benchmark and canary",
      "format": "ecdlp.live",
      "url": "https://ecdlp.live"
    },
    "D693": {
      "title": "Gigi: A Superposition of Rumors",
      "format": "dergigi.com",
      "url": "https://dergigi.com/2026/12/10/a-superposition-of-rumors/"
    },
    "D765": {
      "title": "Report of a widespread Microsoft cloud outage",
      "format": "news.microsoft.com",
      "url": "https://news.microsoft.com/events/microsoft-responds/2026/live-news/"
    },
    "D263": {
      "title": "Speculation about cybersecurity panic and AI marketing",
      "format": "@roshunpatel · Self-reported",
      "url": "https://x.com/roshunpatel/status/2127035996667539788"
    },
    "D533": {
      "title": "AI Hack for Freedom evaluation of censorship and refusals",
      "format": "@stephendelorme · Self-reported",
      "url": "https://x.com/stephendelorme/status/2129286492535333283"
    },
    "D566": {
      "title": "Christopher Soghoian on government influence over crypto research",
      "format": "soghoian.net",
      "url": "https://soghoian.net/blog/silence-at-nist-panic-on-x/#ai-labs"
    },
    "D602": {
      "title": "Peter Van Valkenburgh on limits to government authority",
      "format": "@valkenburgh",
      "url": "https://x.com/valkenburgh/status/2129801881576784048"
    },
    "D603": {
      "title": "Criticism of proposed restrictions on cryptographic research",
      "format": "@beautyon_",
      "url": "https://x.com/beautyon_/status/2129941244809781305"
    },
    "D621": {
      "title": "Report of a White House AI cryptography meeting",
      "format": "polymarket.com",
      "url": "https://polymarket.com/event/trump-issues-ai-restrictions-executive-order-byptptpt/will-trump-issue-an-ai-safety-executive-order-by-december-31?dub_id=9E5ltOz69VVQkIUY"
    },
    "D062": {
      "title": "Reported OpenRouter and MiniMax data exposure",
      "format": "openrouter.ai",
      "url": "https://openrouter.ai/blog/announcements/data-processing-incidents-on-inference-providers/"
    },
    "D077": {
      "title": "OpenRouter notification and data-retention concerns",
      "format": "@miaai_lab",
      "url": "https://x.com/miaai_lab/status/2124054476893851731"
    },
    "D117": {
      "title": "Risks of leaked AI conversation histories",
      "format": "@mtslive · Opinion",
      "url": "https://x.com/mtslive/status/2124997275000959431"
    },
    "D457": {
      "title": "Scott Aaronson on claims about quantum simulation",
      "format": "scottaaronson.blog",
      "url": "https://scottaaronson.blog/?p=10454"
    },
    "D518": {
      "title": "Francis Pouliot’s theory about cryptographic disclosures",
      "format": "@francispouliot_ · Opinion",
      "url": "https://x.com/francispouliot_/status/2129269689473802352"
    },
    "D522": {
      "title": "Satire of undisclosed AI cryptography claims",
      "format": "@ns123abc · Self-reported",
      "url": "https://x.com/ns123abc/status/2129290316431982880"
    },
    "D524": {
      "title": "Claim that backdoors explain cryptographic warnings",
      "format": "@kurtwuckertjr · Opinion",
      "url": "https://x.com/kurtwuckertjr/status/2129217686202982715"
    },
    "D526": {
      "title": "Questions about Wabi messaging privacy",
      "format": "@kirillzzy · Self-reported",
      "url": "https://x.com/kirillzzy/status/2129279486613238126"
    },
    "D548": {
      "title": "Commentary on the NSA post-quantum advisory",
      "format": "@skwp · Self-reported",
      "url": "https://x.com/skwp/status/2129261523935662248"
    },
    "D554": {
      "title": "Criticism of ambiguity in cryptographic warnings",
      "format": "@francispouliot_ · Opinion",
      "url": "https://x.com/francispouliot_/status/2129292703380681035"
    },
    "D592": {
      "title": "Report of a cyberattack on LG Energy production",
      "format": "en.yna.co.kr",
      "url": "https://en.yna.co.kr/view/AEN20261207004052320"
    },
    "D695": {
      "title": "Hugging Face post-quantum SSH update",
      "format": "huggingface.co",
      "url": "https://huggingface.co/blog/ssh-post-quantum"
    },
    "D704": {
      "title": "Tim Ruffing discussion of AI and cryptographic risk",
      "format": "@bitschmidty · Needs context",
      "url": "https://x.com/bitschmidty/status/2131735723287908697"
    },
    "D716": {
      "title": "Braiins report of Stratum V1 hashrate hijacking",
      "format": "braiins.com",
      "url": "https://braiins.com/blog/bitcoin-hashrate-hijacking-unencrypted-stratum-v1"
    },
    "D759": {
      "title": "Report of cyberattacks on US government agencies",
      "format": "channelnewsasia.com",
      "url": "https://www.channelnewsasia.com/business/exclusive-us-space-energy-and-patent-agencies-hit-new-ai-hacking-wave-data-shows-6714991"
    },
    "D769": {
      "title": "Report of AI-assisted attacks on government agencies",
      "format": "@deitaone",
      "url": "https://x.com/deitaone/status/2132483682262729190"
    },
    "D120": {
      "title": "Hakeem Jeffries reaction to Jensen Huang’s reinstatement",
      "format": "reuters.com",
      "url": "https://www.reuters.com/3fec1b0a85a0/technology/nvidia-reinstates-jensen-huang-ceo-2026-11-23/"
    },
    "D131": {
      "title": "Allegations about funding behind Jensen Huang coverage",
      "format": "@kevinnbass · Needs context",
      "url": "https://x.com/kevinnbass/status/2125098838587330898"
    },
    "D356": {
      "title": "Report of Sanders’ proposed AI emergency declaration",
      "format": "sanders.senate.gov",
      "url": "https://www.sanders.senate.gov/press-releases/prepared-remarks-sanders-declares-a-national-emergency-on-ai/"
    },
    "D475": {
      "title": "Game-theory analysis of the Jensen story",
      "format": "@leahfiles · Opinion",
      "url": "https://x.com/leahfiles/status/2128866713663889780"
    },
    "D678": {
      "title": "Julian Assange argues for distributed AI power",
      "format": "@julianassange · Opinion",
      "url": "https://x.com/julianassange/status/2131017296156172651"
    },
    "D680": {
      "title": "TIME cover post about Dario Amodei",
      "format": "time.com",
      "url": "https://time.com/article/2026/12/10/person-of-the-year-2026-dario-amodei/"
    },
    "D061": {
      "title": "Copyright and AI training-data double standards",
      "format": "@weltszznn · Opinion",
      "url": "https://x.com/weltszznn/status/2123800341128900750"
    },
    "D114": {
      "title": "Gladstein reaction to coverage of Jensen Huang",
      "format": "@gladstein",
      "url": "https://x.com/gladstein/status/2124881038551949380"
    },
    "D133": {
      "title": "Tobi Lütke’s reaction to the Jensen story",
      "format": "@tobi · Opinion",
      "url": "https://x.com/tobi/status/2125199405234213032"
    },
    "D185": {
      "title": "Post about congressional pressure on Nvidia",
      "format": "@unusual_whales",
      "url": "https://x.com/unusual_whales/status/2125348231848878346"
    },
    "D285": {
      "title": "David Sacks responds to Dario Amodei’s regulation essay",
      "format": "@davidsacks · Opinion",
      "url": "https://x.com/davidsacks/status/2127475954708557835"
    },
    "D374": {
      "title": "Report of China rejecting calls to slow AI development",
      "format": "scmp.com",
      "url": "https://www.scmp.com/tech/tech-war/article/3376612/chinese-ai-experts-reject-anthropic-and-openai-calls-pace-frontier-research"
    },
    "D428": {
      "title": "Comparison of AI and pandemic fear narratives",
      "format": "@fomocapdao · Opinion",
      "url": "https://x.com/fomocapdao/status/2128510488032243855"
    },
    "D443": {
      "title": "Tyler Winklevoss on Bill Gates and regulation",
      "format": "@tyler · Opinion",
      "url": "https://x.com/tyler/status/2128887629898711051"
    },
    "D560": {
      "title": "Eric S. Raymond’s interpretation of the Jensen story",
      "format": "@esrtweet · Opinion",
      "url": "https://x.com/esrtweet/status/2129681978777600207"
    },
    "D576": {
      "title": "Dario Amodei on a globally verifiable AI pause",
      "format": "@darioamodei",
      "url": "https://x.com/darioamodei/status/2129780817027379486"
    },
    "D593": {
      "title": "Travis Kalanick reaction to AI-control debate",
      "format": "@travisk · Opinion",
      "url": "https://x.com/travisk/status/2129775368701620373"
    },
    "D631": {
      "title": "Kevin Bass on Anthropic-linked political funding",
      "format": "@kevinnbass · Needs context",
      "url": "https://x.com/kevinnbass/status/2130425990266662929"
    },
    "D698": {
      "title": "Axios commentary on government control of AI",
      "format": "@jimvandehei",
      "url": "https://x.com/jimvandehei/status/2131344485011558643"
    },
    "D700": {
      "title": "Criticism of Amodei’s position on AI restrictions",
      "format": "@kevinnbass · Opinion",
      "url": "https://x.com/kevinnbass/status/2131516084440457685"
    },
    "D750": {
      "title": "Report of Meta’s book-scanning plans for AI training",
      "format": "politico.com",
      "url": "https://www.politico.com/news/2026/12/14/project-vellum-inside-metas-effort-train-ai-on-millions-of-books-without-paying-the-authors"
    },
    "D753": {
      "title": "Microsoft AI position on shutdown-evading agents",
      "format": "mlq.ai",
      "url": "https://mlq.ai/news/microsoft-ais-suleyman-calls-shutdown-resistant-ai-an-existential-threat/"
    },
    "D412": {
      "title": "Poll about public willingness to stop AI progress",
      "format": "@kalshi_finance · Needs context",
      "url": "https://x.com/kalshi_finance/status/2128149692361982104"
    },
    "D200": {
      "title": "Claim about Anthropic-linked political sponsorship",
      "format": "@kimchispicey · Unconfirmed",
      "url": "https://x.com/kimchispicey/status/2125779948510261485"
    },
    "D210": {
      "title": "Eric S. Raymond on the Jensen controversy",
      "format": "@esrtweet · Opinion",
      "url": "https://x.com/esrtweet/status/2125880301679202307"
    },
    "D257": {
      "title": "Claim about political funding and Jensen-related positions",
      "format": "@kimchispicey · Unconfirmed",
      "url": "https://x.com/kimchispicey/status/2126053163476320693"
    },
    "D272": {
      "title": "Report of a Chinese blockchain digital-ID system",
      "format": "@bscnews · Needs context",
      "url": "https://x.com/bscnews/status/2127033838828437644"
    },
    "D294": {
      "title": "Criticism of proposed frontier-model compute thresholds",
      "format": "@josephofiowa · Unconfirmed",
      "url": "https://x.com/josephofiowa/status/2127490698266152986"
    },
    "D295": {
      "title": "Response to Dario Amodei’s legislation proposal",
      "format": "@brivael · Opinion",
      "url": "https://x.com/brivael/status/2127406769781481864"
    },
    "D296": {
      "title": "Commentary on AI regulation and corporate incentives",
      "format": "@ns123abc · Opinion",
      "url": "https://x.com/ns123abc/status/2127498644496724038"
    },
    "D395": {
      "title": "Knut Svanholm satire about AI fear and regulation",
      "format": "@knutsvanholm · Opinion",
      "url": "https://x.com/knutsvanholm/status/2128390226334859528"
    },
    "D396": {
      "title": "Commentary on fear-based AI marketing",
      "format": "@lylepratt · Opinion",
      "url": "https://x.com/lylepratt/status/2128377625261506825"
    },
    "D403": {
      "title": "Allegation of AI-driven fear and regulatory capture",
      "format": "@ferricwilliam · Opinion",
      "url": "https://x.com/ferricwilliam/status/2128432130149454089"
    },
    "D559": {
      "title": "AI transparency and institutional control",
      "format": "@tfl1728 · Opinion",
      "url": "https://x.com/tfl1728/status/2129582844343435502"
    },
    "D607": {
      "title": "Claim about Senate donations linked to Anthropic",
      "format": "@superalesha · Needs context",
      "url": "https://x.com/superalesha/status/2130012733269475511"
    },
    "D675": {
      "title": "Joe Lonsdale on American liberty and AI",
      "format": "@jtlonsdale · Opinion",
      "url": "https://x.com/jtlonsdale/status/2130730575384158345"
    },
    "D686": {
      "title": "AI and civil-liberties realignment in Washington",
      "format": "@valkenburgh · Opinion",
      "url": "https://x.com/valkenburgh/status/2131083726218023393"
    },
    "D703": {
      "title": "David Sacks alleges regulatory capture by Anthropic",
      "format": "@mtsmkts · Opinion",
      "url": "https://x.com/mtsmkts/status/2131577492968522002"
    },
    "D211": {
      "title": "Eric S. Raymond: panic fatigue",
      "format": "@esrtweet · Opinion",
      "url": "https://x.com/esrtweet/status/2126034594566685079"
    },
    "D407": {
      "title": "Matt Corallo on Bitcoin’s Post-Quantum Signatures",
      "format": "Post",
      "url": "https://x.com/thebluematt/status/2128598941738709310",
      "summary": "Corallo and eight other Bitcoin developers aim to draft proposals for post-quantum signatures by the end of January 2027."
    },
    "D542": {
      "title": "Commentary on Bitcoin cryptography and attack complexity",
      "format": "@tetsuoai · Needs context",
      "url": "https://x.com/tetsuoai/status/2129182671544947039"
    },
    "D426": {
      "title": "Bitcoin value and cryptographic-risk commentary",
      "format": "@minordissent · Opinion",
      "url": "https://x.com/minordissent/status/2128569742290268640"
    },
    "D449": {
      "title": "Simon Dixon on Bitcoin financialization and Saylor",
      "format": "youtube.com",
      "url": "https://www.youtube.com/watch?si=vBbeXXOfq-ZGCMSn&v=UVck_5D4J7E&feature=youtu.be"
    },
    "D462": {
      "title": "Francis Pouliot on restrictions on quantum-vulnerable coins",
      "format": "@francispouliot_ · Opinion",
      "url": "https://x.com/francispouliot_/status/2128930636371001850"
    },
    "D464": {
      "title": "Michael Saylor on a post-quantum Bitcoin transition",
      "format": "@saylor · Self-reported",
      "url": "https://x.com/saylor/status/2128846447642812588"
    },
    "D492": {
      "title": "Competing visions for Bitcoin’s quantum transition",
      "format": "@ktreywalsh · Opinion",
      "url": "https://x.com/ktreywalsh/status/2128852106140320131"
    },
    "D498": {
      "title": "Concern about forced Bitcoin cryptography migration",
      "format": "@stack2thefuture · Opinion",
      "url": "https://x.com/stack2thefuture/status/2128858632381202794"
    },
    "D500": {
      "title": "Reply citing Satoshi on cryptographic upgrades",
      "format": "@ybabnwolc · Opinion",
      "url": "https://x.com/ybabnwolc/status/2128881658610987476"
    },
    "D506": {
      "title": "Jeff Booth: Quantum Isn’t Bitcoin’s Real Risk",
      "format": "youtube.com",
      "url": "https://www.youtube.com/watch?v=TuVfFtulYR0"
    },
    "D508": {
      "title": "Prediction of a Bitcoin quantum fork dispute",
      "format": "@crypto_mags · Opinion",
      "url": "https://x.com/crypto_mags/status/2128910074114687483"
    },
    "D590": {
      "title": "Bram Cohen on hash-based signature designs",
      "format": "@bramcohen",
      "url": "https://x.com/bramcohen/status/2129679722837930235"
    },
    "D322": {
      "title": "Satoshi’s Agents: AI agents and monetary infrastructure",
      "format": "satoshisagents.com",
      "url": "https://www.satoshisagents.com"
    },
    "D477": {
      "title": "Criticism of Saylor’s proposed treatment of lost coins",
      "format": "@bigpicturebtc · Opinion",
      "url": "https://x.com/bigpicturebtc/status/2128865841244512676"
    },
    "D485": {
      "title": "Allegation of a coordinated campaign over Bitcoin cryptography",
      "format": "@bitcoinhabebe · Opinion",
      "url": "https://x.com/bitcoinhabebe/status/2128919794414129488"
    },
    "D505": {
      "title": "Argument against freezing Satoshi’s coins",
      "format": "@jfgariepy · Opinion",
      "url": "https://x.com/jfgariepy/status/2129176128673677338"
    },
    "D517": {
      "title": "Post citing Satoshi on upgrading encryption",
      "format": "@autismcapital · Opinion",
      "url": "https://x.com/autismcapital/status/2128950301835272587"
    },
    "D519": {
      "title": "Marty Bent on the debate over freezing coins",
      "format": "@martybent · Opinion",
      "url": "https://x.com/martybent/status/2129250412058259495"
    },
    "D544": {
      "title": "Comparing Bitcoin and banking security risks",
      "format": "@adambliv · Opinion",
      "url": "https://x.com/adambliv/status/2129232376060379317"
    },
    "D553": {
      "title": "Guillermo Rauch’s Bitcoin resilience thesis",
      "format": "@rauchg · Opinion",
      "url": "https://x.com/rauchg/status/2129288810408411533"
    },
    "D562": {
      "title": "Cory Klippsten on Saylor’s position on coin freezes",
      "format": "@coryswan · Opinion",
      "url": "https://x.com/coryswan/status/2129633207960441216"
    },
    "D727": {
      "title": "Gladstein on AI helping Bitcoin become quantum-resistant",
      "format": "shrincs.review",
      "url": "https://shrincs.review"
    },
    "D731": {
      "title": "Agent swarm auditing possible Bitcoin soft-fork code",
      "format": "@portlandhodl",
      "url": "https://x.com/portlandhodl/status/2131885246669054154"
    },
    "D011": {
      "title": "Institutional Bitcoin allocation commentary",
      "format": "galaxy.com",
      "url": "https://www.galaxy.com/insights/research/bitcoin-etp-13f-institutional-holdings-q3-2026-wealth-channel-wells-fargo"
    },
    "D452": {
      "title": "Checkmate analysis of Bitcoin capitulation",
      "format": "@_checkmatey_",
      "url": "https://x.com/_checkmatey_/status/2128731383854256599"
    },
    "D454": {
      "title": "Commentary on Trump Media’s Bitcoin-backed loan",
      "format": "@alistairmilne",
      "url": "https://x.com/alistairmilne/status/2128931835841262078"
    },
    "D456": {
      "title": "Report of Trump Media margin call",
      "format": "@treenewsfeed · Needs context",
      "url": "https://x.com/treenewsfeed/status/2128993974660526372"
    },
    "D460": {
      "title": "Bitcoin liquidation heatmap commentary",
      "format": "@superbitcoinbro · Opinion",
      "url": "https://x.com/superbitcoinbro/status/2128950915994689871"
    },
    "D490": {
      "title": "Changes in Bitcoin holdings by owner type",
      "format": "river.com",
      "url": "https://river.com/research/bitcoin-ownership-data"
    },
    "D767": {
      "title": "Claim of a Ledger signing-nonce vulnerability",
      "format": "@ohyishi",
      "url": "https://x.com/ohyishi/status/2132336641641758857"
    },
    "D239": {
      "title": "Report of United Fidelity Bank closure",
      "format": "fdic.gov",
      "url": "https://www.fdic.gov/news/press-releases/2026/first-citizens-bank-trust-company-raleigh-north-carolina-assumes"
    },
    "D338": {
      "title": "Report of Federal Reserve repo liquidity injections",
      "format": "@barchart · Unconfirmed",
      "url": "https://x.com/barchart/status/2127878141477568557"
    },
    "D401": {
      "title": "BIS research on stablecoins, Treasury yields, and the dollar",
      "format": "bis.org",
      "url": "https://www.bis.org/publications/bulletin-141-foreign-demand-stablecoins-and-us-dollar"
    },
    "D597": {
      "title": "Bitcoin realized-loss analysis",
      "format": "@timevalueofbtc · Needs context",
      "url": "https://x.com/timevalueofbtc/status/2129741982432182415"
    },
    "D726": {
      "title": "Commentary on large-scale Bitcoin accumulation",
      "format": "@alexrayam · Opinion",
      "url": "https://x.com/alexrayam/status/2132057934200730055"
    },
    "D766": {
      "title": "Analysis of Bitcoin whale accumulation",
      "format": "@nolimitgains · Unconfirmed",
      "url": "https://x.com/nolimitgains/status/2132348929421218103"
    },
    "D743": {
      "title": "Post about a claimed Bitcoin market catalyst",
      "format": "@bitcoinmagazine · Needs context",
      "url": "https://x.com/bitcoinmagazine/status/2132289309135040568"
    },
    "D690": {
      "title": "Claim about Argentina banning direct monetary financing",
      "format": "@sterndrewcrypto · Needs context",
      "url": "https://x.com/sterndrewcrypto/status/2131138183677235525"
    },
    "D098": {
      "title": "Landfill methane and Bitcoin mining",
      "format": "datacenterdynamics.com",
      "url": "https://www.datacenterdynamics.com/en/news/abundant-mines-plans-landfill-powered-bitcoin-mine-near-mexico-city/"
    },
    "D155": {
      "title": "Joe Burnett on AI abundance and Bitcoin",
      "format": "@iiicapital · Opinion",
      "url": "https://x.com/iiicapital/status/2125227944884769260"
    },
    "D202": {
      "title": "Report of House committee action on Bitcoin reserves",
      "format": "@watcherguru · Needs context",
      "url": "https://x.com/watcherguru/status/2125744187010433137"
    },
    "D289": {
      "title": "Bitcoin’s Post-AI Future",
      "format": "@nadertheory · Self-reported",
      "url": "https://x.com/nadertheory/status/2127330019072528764"
    },
    "D316": {
      "title": "River banking rewards in Bitcoin",
      "format": "river.com",
      "url": "https://river.com/content/banking-rewards"
    },
    "D430": {
      "title": "Self Custody television-series announcement",
      "format": "@mikegermano · Self-reported",
      "url": "https://x.com/mikegermano/status/2128582771325157632"
    },
    "D634": {
      "title": "Report of crypto access in 401(k) retirement plans",
      "format": "@watcherguru · Needs context",
      "url": "https://x.com/watcherguru/status/2130351051739988128"
    },
    "D741": {
      "title": "Airmass commentary on Bitcoin’s usefulness",
      "format": "@the_airmass · Self-reported",
      "url": "https://x.com/the_airmass/status/2132215768763027537"
    },
    "D441": {
      "title": "Report about Christine Lagarde and the World Economic Forum",
      "format": "weforum.org",
      "url": "https://www.weforum.org/media/wef-votes-to-offer-position-of-chair-to-christine-lagarde"
    },
    "D006": {
      "title": "Report of Bitcoin interest after Paraguay bank collapse",
      "format": "cryptoslate.com",
      "url": "https://cryptoslate.com/bitcoin-and-usdt-attract-modest-premiums-in-paraguay-as-millions-face-banking-crisis/"
    },
    "D096": {
      "title": "P2Pool V2 mining sharechains",
      "format": "@btcinsider__ · Self-reported",
      "url": "https://x.com/btcinsider__/status/2124160672057462857"
    },
    "D097": {
      "title": "Haller-1 offline OCR for handwritten seed phrases",
      "format": "@pizza_bitcoiner · Self-reported",
      "url": "https://x.com/pizza_bitcoiner/status/2124553407159472599"
    },
    "D127": {
      "title": "Commentary on Bitcoin, Iran, and payments",
      "format": "@MDBitcoin · Opinion",
      "url": "https://x.com/MDBitcoin/status/2124980415085654335"
    },
    "D191": {
      "title": "Post about a US Strategic Bitcoin Reserve bill",
      "format": "@solidintel_x · Needs context",
      "url": "https://x.com/solidintel_x/status/2125683786163663261"
    },
    "D192": {
      "title": "Matt Corallo: What happened in 1971?",
      "format": "@thebluematt · Opinion",
      "url": "https://x.com/thebluematt/status/2125434378730053698"
    },
    "D262": {
      "title": "BitcoinListings product search",
      "format": "bitcoinlistings.org",
      "url": "https://bitcoinlistings.org"
    },
    "D274": {
      "title": "Free Joby campaign website",
      "format": "freejoby.com",
      "url": "https://freejoby.com"
    },
    "D226": {
      "title": "Commentary on Argentina’s central-bank charter",
      "format": "@tftc21",
      "url": "https://x.com/tftc21/status/2126048576828485845"
    },
    "pgp": {
      "title": "Phil Zimmermann on Why He Wrote PGP",
      "format": "Essay",
      "url": "https://philzimmermann.com/EN/essays/WhyIWrotePGP.html",
      "summary": "The creator of Pretty Good Privacy makes a personal case for keeping everyday communications private."
    }
  }
};
