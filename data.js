/* ===========================================================
   De Mooiste Reis — content: 20 dagen, 5 t/m 24 juli 2026
   Verteller: Jeroen Stekelenburg (allermooiste man ter wereld)
   Coach: Harrie Lavreysen (Men's Health-man van het jaar)
   =========================================================== */

const STAGES = [
  { id:'london',      name:'Londen',        days:[1,2,3] },
  { id:'salisbury',   name:'Salisbury',     days:[4,5] },
  { id:'bristol',     name:'Bristol',       days:[6,7,8,9] },
  { id:'lakedistrict',name:'Lake District', days:[10,11,12,13] },
  { id:'glasgow',     name:'Glasgow',       days:[14,15] },
  { id:'inverness',   name:'Inverness',     days:[16,17] },
  { id:'edinburgh',   name:'Edinburgh',     days:[18,19,20] }
];

const DAYS = [

/* ============ DAG 1 · 5 juli · Eurostar naar Londen ============ */
{
  day:1, date:'5 juli', place:'Eurostar → Londen', location:'Londen', train:true,
  teaser:'"Goedemorgen allemaal. Vandaag begint het. Twintig etappes, zeven steden, één missie..."',
  verslag:[
    'Goedemorgen allemaal, en wat een dag. Hier, vanuit een rijdende Eurostar ergens onder het Kanaal, doe ik — Jeroen Stekelenburg, dit jaar nota bene verkozen tot allermooiste man ter wereld, maar daar hoor je mij verder niet over — twintig dagen lang verslag van de meest romantische reis van het seizoen. Twintig etappes. Zeven steden. Eén missie: het romantische hart van Groot-Brittannië vinden. En de kopvrouw van deze ploeg? Dat is Heidi. Topvorm. Prachtig weggezet in haar stoel. Dit wordt groots.',
    'Straks rollen we St Pancras binnen, misschien wel het mooiste station ter wereld — en geloof me, als mooiste man ter wereld herken ik schoonheid meteen. Onder de grote stationsklok staat een negen meter hoog bronzen beeld van een kussend stel, The Meeting Place. Miljoenen mensen haasten zich er dagelijks langs. Wij niet. Wij kijken even omhoog. Zo begin je een romantische reis.',
    'De ploegleiding meldt dat de scones aan boord zijn. De vorm is goed. De koffie is redelijk. Ik zie jullie bij de finish van vandaag.'
  ],
  film:{ kicker:'FILM VAN DE DAG', titel:'Love Actually (2003)',
    body:'Negen liefdesverhalen door elkaar heen, één stad: Londen. Richard Curtis opent en sluit zijn film op de aankomsthal van Heathrow — met beelden van échte omhelzingen, gefilmd met verborgen camera\'s. "Love actually is all around": vandaag landen jullie er middenin.',
    loc:'<b>Opnamelocaties:</b> de aankomsthal van Heathrow (echte reizigers, verborgen camera\'s), de trouwscène in Grosvenor Chapel (Mayfair), het "kerstconcert" in Southwark. Vanaf jullie hotel ligt half Love Actually binnen 30 minuten metro.' },
  toen:'St Pancras was in de jaren 60 bijna gesloopt. Dichter John Betjeman voerde er campagne tegen en won — daarom staat zijn standbeeld nu op het perron, kijkend naar het dak dat hij redde. Bij de opening in 1868 was dat dak de grootste overspanning ter wereld.',
  quiz:[
    { q:'De openings- en slotbeelden van Love Actually op Heathrow zijn zo echt omdat...',
      opts:['het figuranten waren die 200 keer moesten omhelzen','ze met verborgen camera\'s échte reizigers filmden','de cast incognito op het vliegveld stond','het archiefbeelden van de BBC waren'],
      a:1, uitleg:'Richard Curtis liet wekenlang met verborgen camera\'s filmen op de aankomsthal. Wie herkenbaar in beeld kwam, werd achteraf om toestemming gevraagd.' },
    { q:'Hoeveel verhaallijnen telt Love Actually (ongeveer)?',
      opts:['Vier','Zes','Negen','Twaalf'],
      a:2, uitleg:'Negen verweven liefdesverhalen — en in de kerstscène komen ze bijna allemaal samen.' },
    { q:'Het kussende bronzen stel op St Pancras heet officieel...',
      opts:['The Lovers','The Meeting Place','Farewell & Return','Brief Encounter'],
      a:1, uitleg:'The Meeting Place van Paul Day, negen meter hoog. Kijk ook naar de fries rond de sokkel: vol kleine reisverhalen.' }
  ],
  ster:null,
  weetje:{ titel:'IETS BLAUWS · 1', text:'"Something old, something new, something borrowed, something blue" — dat rijmpje komt uit Victoriaans Engeland. Blauw stond voor trouw en zuiverheid; bruiden droegen daarom iets blauws bij zich. Vandaag begint een reis door het land waar dat gebruik vandaan komt.' },
  pilates:{ naam:'De onzichtbare start', quote:'"Rustig beginnen. Kampioenen bouwen op." — Harrie',
    stappen:[
      'Zit rechtop, voeten plat op de treinvloer, handen ontspannen op je bovenbenen.',
      'Adem in door je neus, en span bij het uitademen je bekkenbodem aan — alsof je een lift zachtjes omhoog laat komen.',
      'Houd 5 tellen vast, laat langzaam los. Niemand die het ziet.',
      'Herhaal 10 keer. Doe daarna 3 rustige buikademhalingen: navel zachtjes richting ruggengraat bij elke uitademing.'
    ], trein:true }
},

/* ============ DAG 2 · 6 juli · Londen ============ */
{
  day:2, date:'6 juli', place:'Londen', location:'Londen', train:false,
  teaser:'"Etappe twee. Vandaag rijden we door Notting Hill, en ik waarschuw u vast: er komt een blauwe deur in dit verslag..."',
  verslag:[
    'Etappe twee, en het parcours voert vandaag langs een van de heiligste plekken van de romantische filmgeschiedenis: Notting Hill. Hier liep boekhandelaar William Thacker met zijn jus d\'orange tegen filmster Anna Scott op. Eén botsing, wereldberoemd. Als sportman zeg ik: dat was geen toeval, dat was een perfect getimede aanval.',
    'De blauwe deur van Williams huis bestaat echt: Westbourne Park Road nummer 280. Het was destijds het echte huis van schrijver Richard Curtis. Na de film werd de deur zo beroemd dat hij geveild is voor het goede doel — er hangt nu een replica, nog altijd blauw. En dan Portobello Road: de markt waar de seizoenen in de film in één wandeling voorbijtrekken. Loop hem zoals William: rustig, met oog voor detail.',
    'Vergeet het bankje niet. In een besloten tuin — in de film Rosmead Gardens — staat de bank met de tekst "for June who loved this garden, from Joseph who always sat beside her". Dames en heren, dáár doe je het voor. Einde verslag, ik moet even iets uit mijn oog halen.'
  ],
  film:{ kicker:'FILM VAN DE DAG', titel:'Notting Hill (1999)',
    body:'Julia Roberts en Hugh Grant, geschreven door Richard Curtis. "I\'m also just a girl, standing in front of a boy, asking him to love her" — een van de beroemdste liefdesverklaringen ooit gefilmd, uitgesproken in een boekwinkeltje.',
    loc:'<b>Opnamelocaties:</b> de blauwe deur op Westbourne Park Road 280, de markt op Portobello Road, de boekwinkel op Blenheim Crescent (het "echte" adres uit de film zit op Portobello Road 142). Alles op loopafstand van metrostation Notting Hill Gate.' },
  toen:'Portobello Road was tot 1860 een landweggetje naar een boerderij, Porto Bello Farm — vernoemd naar een Britse zeeslag bij Portobelo in Panama. Nu is het een van de grootste antiekmarkten ter wereld, elke zaterdag ruim 1.000 kramen.',
  quiz:[
    { q:'Van wie was het huis met de blauwe deur echt, ten tijde van de opnames?',
      opts:['Hugh Grant','Regisseur Roger Michell','Scenarist Richard Curtis','Julia Roberts\' stuntdubbel'],
      a:2, uitleg:'Richard Curtis woonde er zelf. De originele deur is geveild voor het goede doel; sindsdien hangt er een blauwe replica.' },
    { q:'Welk beroep heeft William Thacker in de film?',
      opts:['Journalist','Reisboekhandelaar','Galeriehouder','Kok'],
      a:1, uitleg:'Hij runt een noodlijdende reisboekwinkel — "The Travel Book Co." De boekwinkel is er nog steeds, als bedevaartsoord.' },
    { q:'Wat staat er op het bankje in de tuin, in de slotscène?',
      opts:['"For June who loved this garden..."','"To Anna, my whoops-a-daisy"','"Love actually is all around"','"For those who wait"'],
      a:0, uitleg:'"For June who loved this garden, from Joseph who always sat beside her." Curtis zag zo\'n bankje in het echt en schreef er de scène omheen.' }
  ],
  ster:{ boek:'De zeven zussen (Maia)',
    q:'Maia reist naar Rio en ontdekt het verhaal van Izabela. Hoe heet het landhuis van de familie Aires Cabral?',
    opts:['A Casa das Rosas','A Casa das Orquídeas','Fazenda Santa Tereza','A Casa do Cristo'],
    a:1, uitleg:'A Casa das Orquídeas — het huis van de orchideeën. Extra weetje voor kenners: de achternaam D\'Aplièse is een anagram van Pléiades, het Zevengesternte.' },
  weetje:{ titel:'IETS BLAUWS · 2', text:'Londen hangt vol blauwe plaquettes: ronde bordjes op huizen waar beroemdheden woonden. Het is het oudste systeem ter wereld (sinds 1866), met er inmiddels meer dan duizend. Wie goed oplet in Notting Hill en Kensington spot er vandaag zeker een paar.' },
  pilates:{ naam:'Shoulder bridge', quote:'"Sterke billen, sterke rug. Daar win je sprints mee." — Harrie',
    stappen:[
      'Lig op je rug op bed of vloer, knieën gebogen, voeten op heupbreedte.',
      'Adem uit en rol je bekken langzaam omhoog, wervel voor wervel, tot je een rechte lijn vormt van knieën tot schouders.',
      'Houd 3 tellen, adem in, en rol net zo langzaam weer af.',
      'Herhaal 8 keer. Langzaam is het hele punt.'
    ], trein:false }
},

/* ============ DAG 3 · 7 juli · Londen ============ */
{
  day:3, date:'7 juli', place:'Londen', location:'Londen', train:false,
  teaser:'"Vandaag: grote onderbroeken, een vechtpartij bij Borough Market en een kus in de sneeuw..."',
  verslag:[
    'Derde etappe, en het peloton koerst vandaag langs Borough Market, het domein van de grootste underdog uit de romantische filmgeschiedenis: Bridget Jones. Haar appartement zit boven pub The Globe, op de hoek van Bexley Street... nee, Stoney Street — excuus, de regie corrigeert mij. De pub bestaat echt, de markt eronder ook, en die is al duizend jaar oud. Duizend! Dat is ouder dan elke voetbalclub die ik ken.',
    'Voor de deur van die pub vochten Mark Darcy en Daniel Cleaver de beroerdste, en dus beste, vechtscène uit het genre uit. En om de hoek, bij het chique Royal Exchange, vond de finale plaats: Bridget in haar ondergoed en luipaardjas, rennend door de sneeuw, voor die ene kus. "Nice boys don\'t kiss like that." — "Oh yes, they f***ing do." Sorry voor de taal, dat was een citaat, ik ben hier alleen de verslaggever.',
    'Tactische observatie van uw commentator: Mark Darcy houdt van Bridget "just as you are". Precies zoals zij is. Onthoud die zin vandaag, hij komt in de quiz terug. En misschien ook gewoon in het echte leven.'
  ],
  film:{ kicker:'FILM VAN DE DAG', titel:'Bridget Jones\'s Diary (2001)',
    body:'Renée Zellweger, Colin Firth en Hugh Grant. Colin Firth speelt Mark Darcy — een dikke knipoog, want vijf jaar eerder wás hij al de beroemdste Mr. Darcy ooit, in de BBC-verfilming van Pride and Prejudice. Schrijfster Helen Fielding baseerde haar Darcy gewoon op hem.',
    loc:'<b>Opnamelocaties:</b> Bridgets flat boven pub The Globe (Stoney Street 8, Borough Market), de vechtscène in de straten eromheen, de sneeuwkus bij de Royal Exchange in de City. Borough Market is bovendien de lekkerste lunchstop van Londen.' },
  toen:'Borough Market is de oudste voedselmarkt van Londen: er wordt al zeker sinds 1014 gehandeld aan de zuidkant van London Bridge — toen dé toegangspoort tot de stad. De markt overleefde branden, plagen en de Blitz.',
  quiz:[
    { q:'Boven welke pub woont Bridget Jones?',
      opts:['The Anchor','The Globe','The Market Porter','The George Inn'],
      a:1, uitleg:'The Globe aan Stoney Street, midden in Borough Market. De pub is er nog precies zo.' },
    { q:'Waarom was Colin Firth zo\'n perfecte casting als Mark Darcy?',
      opts:['Hij was Helen Fieldings buurman','Hij speelde al Mr. Darcy in Pride and Prejudice (1995)','Hij droeg privé ook foute kersttruien','Hij kon als enige acteur skiën'],
      a:1, uitleg:'Fielding schreef haar Mark Darcy met Firths BBC-Darcy in gedachten — en kreeg hem vervolgens echt. Cirkel rond.' },
    { q:'Wat zegt Mark Darcy tegen Bridget — dé zin van de film?',
      opts:['"You complete me."','"I like you very much. Just as you are."','"You had me at hello."','"I\'m just a boy, standing in front of a girl."'],
      a:1, uitleg:'"Just as you are." Geen make-over, geen voorwaarden. Volgens uw verslaggever de beste tactiek uit het hele genre.' }
  ],
  ster:null,
  weetje:{ titel:'IETS LILA\'S · 3', text:'De kleur mauve (lila) is een Londense uitvinding — en een ongelukje. In 1856 probeerde de 18-jarige student William Perkin in zijn zolderlab in Oost-Londen een medicijn tegen malaria te maken. Het mislukte, maar het paarse goedje bleek de allereerste synthetische kleurstof ter wereld. Perkin werd er schatrijk mee.' },
  pilates:{ naam:'The Hundred', quote:'"Honderd tellen. Klinkt als niks, voelt als de laatste ronde." — Harrie',
    stappen:[
      'Lig op je rug, benen in tafelblad (knieën boven heupen, scheenbenen horizontaal).',
      'Til hoofd en schouderbladen iets op, strek je armen langs je lichaam net boven de grond.',
      'Pomp je armen kort en krachtig op en neer: 5 tellen inademen, 5 tellen uitademen.',
      'Tel door tot 100. Nek ontspannen — het werk zit in je buik.'
    ], trein:false }
},

/* ============ DAG 4 · 8 juli · naar Salisbury ============ */
{
  day:4, date:'8 juli', place:'Londen → Salisbury', location:'Salisbury', train:true,
  teaser:'"We verlaten Londen. Bestemming: een landhuis waar zowel Mr. Darcy als de Bridgertons hebben gedanst..."',
  verslag:[
    'De karavaan trekt verder, richting Salisbury. Anderhalf uur sporen, en dan staan we in een stadje met de hoogste kerktoren van Groot-Brittannië én, op een steenworp afstand, een landhuis met de indrukwekkendste romantische filmografie van het land: Wilton House. Dames en heren, dit huis heeft meer romantische hoofdrollen gespeeld dan Hugh Grant.',
    'In Pride and Prejudice uit 2005 was Wilton House Pemberley vanbinnen — hier hangt het schilderij waar Elizabeth stilvalt bij het portret van Darcy. In Bridgerton is de spectaculaire Double Cube Room zo\'n beetje vaste prik: bals, audiënties bij de Queen, de hele mikmak. Ook Emma, The Crown en Tomb Raider kwamen langs. Eén huis, vijf eeuwen oud, en nog steeds de meest gecaste locatie van Engeland.',
    'En let vandaag op de hand van Mr. Darcy. Kenners weten waarom. De rest leest de quiz. Vanuit een trein ergens tussen Basingstoke en Salisbury: dit was uw verslaggever, in vorm en in vervoering.'
  ],
  film:{ kicker:'FILM & SERIE VAN DE DAG', titel:'Pride & Prejudice (2005) + Bridgerton',
    body:'Keira Knightley en Matthew Macfadyen — en dé beroemdste handbeweging uit de filmgeschiedenis: Darcy die Elizabeth in het rijtuig helpt en daarna zijn hand strekt. De "hand flex". Drie seconden film, miljoenen zuchten. Bridgerton draaide hier de grootste balscènes.',
    loc:'<b>Opnamelocatie:</b> Wilton House, 5 km van Salisbury (10 minuten met bus R3). De Double Cube Room (Bridgerton-bals, Pemberley-interieurs) is te bezoeken. Zomer 2026: huis en tuinen open.' },
  toen:'De kathedraal van Salisbury heeft de hoogste kerktoren van Groot-Brittannië (123 meter, gebouwd rond 1320 — zonder moderne fundering, hij rust deels op een laag grind). Binnen ligt het best bewaarde exemplaar van de Magna Carta uit 1215, het beroemdste rechtsdocument ter wereld.',
  quiz:[
    { q:'Wat is "de hand flex" uit Pride & Prejudice (2005)?',
      opts:['Darcy\'s handkus bij het afscheid','Darcy strekt zijn hand nadat hij Elizabeth aanraakte','Elizabeths wuivende hand op Pemberley','De handdruk waarmee de film eindigt'],
      a:1, uitleg:'Darcy helpt Elizabeth het rijtuig in, loopt weg en strekt zijn hand — alsof de aanraking door hem heen jaagt. Matthew Macfadyen improviseerde het gebaar.' },
    { q:'Welke zaal van Wilton House is vaste danslocatie in Bridgerton?',
      opts:['The Long Gallery','The Double Cube Room','The Mirror Hall','The Orangery'],
      a:1, uitleg:'De Double Cube Room: 18 bij 9 bij 9 meter, wanden vol Van Dycks. Ook Pemberley\'s interieur in P&P 2005.' },
    { q:'Wat bewaart de kathedraal van Salisbury naast de hoogste toren van het land?',
      opts:['De kroon van Willem de Veroveraar','Het best bewaarde exemplaar van de Magna Carta','Het oudste orgel van Europa','Het graf van Jane Austen'],
      a:1, uitleg:'Een van de vier originele exemplaren uit 1215, en het gaafste. Jane Austen ligt overigens in Winchester — ander uitje.' }
  ],
  ster:{ boek:'De stormzus (Ally)',
    q:'Ally\'s spoor leidt naar Noorwegen, naar Anna Landvik. Bij de première van welk stuk leende Anna in het geheim haar stem?',
    opts:['Solveigs lied in Griegs Peer Gynt','Puccini\'s Madama Butterfly','Griegs pianoconcert in a-mineur','De Parelvissers van Bizet'],
    a:0, uitleg:'Anna zong Solveigs lied in de première van Peer Gynt (1876), terwijl een ander op het toneel playbackte. Het lied duikt de hele reeks door weer op.' },
  weetje:{ titel:'IETS BLAUWS · 4', text:'In de kathedraal van Salisbury gloeit het beroemde "Prisoners of Conscience"-raam (1980) in wel vijftig tinten blauw. Middeleeuwse glazeniers noemden zulk diepblauw glas "Sarum blue" — Sarum is de oude naam van Salisbury. Even gaan kijken: het raam hangt helemaal achterin, boven het altaar.' },
  pilates:{ naam:'De stille rompspanning', quote:'"Kracht die niemand ziet, is ook kracht. Juist die." — Harrie',
    stappen:[
      'Zit rechtop in je treinstoel, voeten plat, handen losjes in je schoot.',
      'Adem uit en trek je navel zachtjes richting je ruggengraat — je wordt 2 cm langer, niemand ziet het.',
      'Houd 10 tellen vast terwijl je gewoon doorademt. Ontspan.',
      'Herhaal 8 keer. Bonus: span tegelijk je bekkenbodem aan zoals op dag 1.'
    ], trein:true }
},

/* ============ DAG 5 · 9 juli · Stonehenge ============ */
{
  day:5, date:'9 juli', place:'Salisbury · Stonehenge', location:'Stonehenge', train:false,
  teaser:'"Vijfduizend jaar oude stenen, en toch draait dit verslag om een tragische liefde uit 1891..."',
  verslag:[
    'Etappe vijf voert langs de beroemdste stapel stenen ter wereld. Stonehenge, vijfduizend jaar oud, en nog altijd weet niemand precies waarvoor het diende. Maar in de literatuur is het glashelder: dit is de plek van de meest hartverscheurende slotscène uit de Engelse romantiek. Thomas Hardy liet zijn Tess hier eindigen — na haar enige gelukkige dagen met Angel Clare vluchten ze over de heide en valt Tess in slaap op een van deze stenen, "het altaar", tot bij zonsopgang de politie in een cirkel om hen heen staat.',
    'Roman Polanski wilde die scène in 1979 verfilmen, maar filmen bij de echte stenen mocht niet. Dus bouwde hij Stonehenge gewoon na, in Frankrijk, op ware grootte. Zo ver drijft dit monument mensen: als je er niet bij mag, bouw je er zelf een.',
    'En terug in Salisbury nog een cadeautje: aan de Cathedral Close staat Mompesson House, waar Emma Thompson in Sense and Sensibility (1995) de Londense salon van mevrouw Jennings neerzette. Thompson won voor die film een Oscar voor het script — ze is daarmee nog altijd de enige mens met Oscars voor acteren én schrijven. Klasse loont, dames en heren. Dat geldt op de fiets, en dat geldt aan de schrijftafel.'
  ],
  film:{ kicker:'BOEK VAN DE DAG', titel:'Tess of the d\'Urbervilles — Thomas Hardy (1891)',
    body:'Hardy\'s tragische meesterwerk over Tess en Angel Clare speelt in "Wessex", zijn naam voor deze streek. De slotscène bij Stonehenge hoort bij de beroemdste liefdesscènes uit de Engelse literatuur. Polanski\'s verfilming Tess (1979) won drie Oscars.',
    loc:'<b>Locaties:</b> Stonehenge zelf (de "altaarsteen" uit de slotscène), en in Salisbury: Mompesson House aan de Cathedral Close — de salon van mevrouw Jennings in Sense and Sensibility (1995), gewoon binnen te bezoeken (National Trust).' },
  toen:'De kleinere stenen van Stonehenge — de "bluestones", blauwstenen — komen uit de Preseli Hills in Wales, zo\'n 250 kilometer verderop. Hoe onze voorouders die stenen van vier ton per stuk 5.000 jaar geleden hierheen kregen, is nog steeds een raadsel.',
  quiz:[
    { q:'Waar wordt Tess aan het slot van Hardy\'s roman gevonden door de politie?',
      opts:['In de kathedraal van Salisbury','Slapend op een steen van Stonehenge','Op de veerboot naar Frankrijk','In een schaapskooi op de heide'],
      a:1, uitleg:'Ze slaapt op de "altaarsteen" als de agenten bij zonsopgang in een cirkel wachten tot ze wakker wordt. Hardy op zijn hartverscheurendst.' },
    { q:'Hoe loste Polanski het op dat hij niet bij Stonehenge mocht filmen?',
      opts:['Hij filmde stiekem bij nacht','Hij gebruikte miniaturen','Hij bouwde een replica op ware grootte in Frankrijk','Hij schrapte de scène'],
      a:2, uitleg:'Een complete Stonehenge-replica op een Frans veld. De film won alsnog drie Oscars.' },
    { q:'Waarom is Emma Thompson (Sense and Sensibility) uniek in de Oscargeschiedenis?',
      opts:['Ze won als enige drie jaar op rij','Ze is de enige met Oscars voor acteren én scenario','Ze weigerde als enige haar Oscar','Ze won voor een stomme film én een musical'],
      a:1, uitleg:'Oscar voor beste actrice (Howards End) en voor beste bewerkte scenario (Sense and Sensibility) — die combinatie heeft verder niemand.' }
  ],
  ster:null,
  weetje:{ titel:'IETS BLAUWS · 5', text:'Alle blauwogige mensen op aarde stammen af van één gezamenlijke voorouder: de mutatie ontstond zo\'n 6.000 à 10.000 jaar geleden — grofweg de tijd waarin ook Stonehenge werd bedacht. Vóór die tijd had iedereen bruine ogen. Kijk vandaag maar eens rond bij de stenen hoeveel nazaten er op bezoek zijn.' },
  pilates:{ naam:'Spine stretch forward', quote:'"Een soepele rug na een dag stenen kijken. Herstel is training." — Harrie',
    stappen:[
      'Zit op de grond of op bed, benen gestrekt op heupbreedte, voeten geflext.',
      'Strek je armen naar voren op schouderhoogte, adem in en word lang.',
      'Adem uit en rol wervel voor wervel naar voren, alsof je over een grote strandbal buigt.',
      'Adem in en stapel jezelf weer op tot rechtop. Herhaal 6 keer.'
    ], trein:false }
},

/* ============ DAG 6 · 10 juli · naar Bristol ============ */
{
  day:6, date:'10 juli', place:'Salisbury → Bristol', location:'Bristol', train:true,
  teaser:'"Nieuwe etappe, nieuwe stad. En eindelijk: de romantische film die ín Bristol speelt..."',
  verslag:[
    'De ploeg verkast naar Bristol, en uw verslaggever wrijft zich in de handen, want dit is een echte filmstad. Vanavond slapen we in de stad van Starter for Ten — de romantische komedie waarin een piepjonge James McAvoy in 1985 aan de universiteit van Bristol begint, verliefd wordt op de verkeerde, en meedoet aan het tv-spelletje University Challenge. Quizzen om de liefde, dames en heren. In deze app doen we niet anders.',
    'De film is hier ook echt opgenomen: je ziet de universiteitswijk rond de kolossale toren van het Wills Memorial Building, de straten van Clifton, en ja — de hangbrug komt voorbij. Aardig detail voor de sportstatistieken: de film werd geproduceerd door het bedrijf van Tom Hanks. Die zag het Britse boekje van David Nicholls en dacht: dit wordt goud. Onthoud die naam Nicholls trouwens; die komt verderop in de reis nog één keer keihard terug.',
    'Tussenstand van het klassement: Heidi rijdt sterk, de kinderen zitten in het wiel, en de bevoorrading (scones, clotted cream) is op orde. Vanuit Bristol Temple Meads: tot morgen.'
  ],
  film:{ kicker:'FILM VAN DE DAG', titel:'Starter for Ten (2006)',
    body:'James McAvoy als eerstejaars Brian Jackson: working-class jongen, gek op quizzen, verliefd in het Bristol van 1985. Naar het boek van David Nicholls (die van One Day). Met piepjonge rollen voor Benedict Cumberbatch en Rebecca Hall.',
    loc:'<b>Opnamelocaties:</b> de universiteit van Bristol en de wijk Clifton — de Wills Memorial Building-toren zie je vanaf het centrum. De Clifton Suspension Bridge speelt een bijrol; morgen krijgt hij de hoofdrol.' },
  toen:'In de haven van Bristol ligt de SS Great Britain van Isambard Kingdom Brunel: bij de tewaterlating in 1843 het grootste schip ter wereld én het eerste grote ijzeren schroefstoomschip. Het schip voer 32 keer rond de wereld en werd in 1970 vanaf de Falklandeilanden teruggesleept naar precies het dok waar het gebouwd was.',
  quiz:[
    { q:'Aan welk tv-spelprogramma doet Brian mee in Starter for Ten?',
      opts:['Mastermind','University Challenge','Countdown','The Chase'],
      a:1, uitleg:'University Challenge — "your starter for ten" is de openingszin van elke vraag. Vandaar de titel.' },
    { q:'Welke wereldster produceerde deze kleine Britse film?',
      opts:['Steven Spielberg','Tom Hanks','Hugh Grant','Elton John'],
      a:1, uitleg:'Tom Hanks\' productiebedrijf Playtone. Hanks was fan van het boek van David Nicholls.' },
    { q:'Welke twee latere sterren spelen bijrollen in de film?',
      opts:['Eddie Redmayne en Keira Knightley','Benedict Cumberbatch en Rebecca Hall','Tom Hiddleston en Emily Blunt','Daniel Craig en Carey Mulligan'],
      a:1, uitleg:'Cumberbatch als irritante quizteamcaptain Patrick, Hall als activiste Rebecca. Beiden stonden aan het begin van hun carrière.' }
  ],
  ster:{ boek:'De zonzus (Electra)',
    q:'Electra ontmoet in New York een vrouw die haar grootmoeder blijkt te zijn. Hoe heet zij?',
    opts:['Cecily Huntley-Morgan','Stella Jackson','Rosa Langdon','Lizzie Forbes'],
    a:1, uitleg:'Stella Jackson, burgerrechtenactiviste. Het verhaal voert terug naar Cecily Huntley-Morgan in Kenia — Electra\'s overgrootmoeder.' },
  weetje:{ titel:'IETS BLAUWS · 6', text:'Bristol heeft een eigen kleur blauw: "Bristol blue". In de 18e eeuw maakten glasblazers hier diepblauw glas met kobalt, en het werd wereldberoemd. Er wordt in Bristol nog steeds Bristol Blue Glass geblazen — het atelier is te bezoeken, en één blauw flesje past prima in een koffer.' },
  pilates:{ naam:'De onzichtbare ademhaling', quote:'"Ademhaling is techniek. Techniek win je." — Harrie',
    stappen:[
      'Zit rechtop in de trein, handen op je onderste ribben, ellebogen ontspannen.',
      'Adem in door je neus en stuur de lucht naar opzij, in je ribben — voel ze onder je handen breed worden.',
      'Adem lang uit door zachte lippen en voel de ribben weer sluiten; navel licht naar binnen.',
      'Doe dit 10 keer. Dit is de pilates-ademhaling die je bij alle andere oefeningen gebruikt.'
    ], trein:true }
},

/* ============ DAG 7 · 11 juli · Bristol ============ */
{
  day:7, date:'11 juli', place:'Bristol', location:'Bristol', train:false,
  teaser:'"Vandaag: de brug, de studio\'s van Poldark, en de maaiscène. U weet welke maaiscène..."',
  verslag:[
    'Dag twee in Bristol, en het parcours gaat over de Clifton Suspension Bridge — 75 meter boven de rivier de Avon. Ontworpen door een 24-jarige Brunel. Vierentwintig! Op die leeftijd was ik nog bezig mijn eerste microfoon vast te houden zonder te trillen. De brug werd pas af in 1864, vijf jaar na zijn dood, als eerbetoon van zijn collega\'s. Bouwwerken uit liefde, daar kan geen filmset tegenop.',
    'Al komt één filmset dichtbij: Poldark. De kostuumserie die half Nederland aan de BBC kluisterde — Ross Poldark, Demelza, de kliffen van Cornwall — werd voor het overgrote deel gedraaid vanuit The Bottle Yard Studios, hier in Bristol. De interieurs, de stadsscènes: Bristol. Alleen voor de kust reed de ploeg door naar Cornwall. En dan was er die scène waarin Aidan Turner met ontbloot bovenlijf staat te maaien. De Britse pers heeft er jaren over gedaan om daarvan te bekomen. Uw verslaggever — nogmaals: verkozen tot allermooiste man ter wereld — kijkt er professioneel en volstrekt onbewogen naar.',
    'Vanavond: fish and chips aan de haven. De ploegleiding keurt het goed. Koolhydraten laden, heet dat bij ons.'
  ],
  film:{ kicker:'SERIE VAN DE DAG', titel:'Poldark (2015–2019)',
    body:'Aidan Turner en Eleanor Tomlinson als Ross en Demelza: het grote romantische kostuumdrama van de BBC, naar de boeken van Winston Graham. Speelt in Cornwall rond 1783, maar werd grotendeels gemaakt in Bristol.',
    loc:'<b>Opnamelocaties:</b> The Bottle Yard Studios in Bristol (interieurs, straten), aangevuld met de kliffen van Cornwall. Ook opgenomen in Bristol: Sherlock, Doctor Who en Wolf Hall — deze stad is de heimelijke filmhoofdstad van het westen.' },
  toen:'De Clifton Suspension Bridge (1864) overspant 214 meter en hangt 75 meter boven de Avon. Brunel won de ontwerpwedstrijd op zijn 24e, maar zag zijn "first born", zoals hij de brug noemde, nooit af: geldgebrek legde de bouw stil en collega\'s maakten hem na zijn dood af, als monument voor Brunel zelf.',
  quiz:[
    { q:'Waar werd Poldark grotendeels opgenomen?',
      opts:['In Cornwall, waar het speelt','In The Bottle Yard Studios in Bristol','In Noord-Wales','In Schotland'],
      a:1, uitleg:'De studio\'s staan in Zuid-Bristol. Voor de kustscènes reed de ploeg naar Cornwall — de rest is Bristol.' },
    { q:'Hoe leren Ross en Demelza elkaar kennen?',
      opts:['Zij is zijn verloofde uit Londen','Hij neemt haar aan als keukenmeid','Ze ontmoeten elkaar op een bal','Zij redt hem uit zee'],
      a:1, uitleg:'Ross plukt de verwaarloosde Demelza van een markt en neemt haar in dienst — en dan, langzaam, gebeurt het.' },
    { q:'Hoe oud was Brunel toen zijn ontwerp voor de Clifton-brug won?',
      opts:['24','35','42','51'],
      a:0, uitleg:'24 jaar. De brug werd pas 33 jaar later voltooid, na zijn dood, door zijn collega\'s — als eerbetoon.' }
  ],
  ster:null,
  weetje:{ titel:'IETS BLAUWS · 7', text:'"Navy blue" heet zo dankzij de Britse marine: in 1748 koos de Royal Navy donkerblauw voor haar officiersuniformen, en de kleur veroverde daarna de wereld — tot en met jouw spijkerbroek. Toepasselijk in Bristol, eeuwenlang een van de grootste havensteden van het rijk.' },
  pilates:{ naam:'Side kicks', quote:'"Stabiliteit opzij — daar herken je de echte atleten aan." — Harrie',
    stappen:[
      'Lig op je zij, benen gestrekt iets vóór je lichaam, hoofd op je onderarm.',
      'Til je bovenste been tot heuphoogte en zwaai het rustig naar voren (2 pulsjes) en gestrekt naar achteren.',
      'Romp blijft stil — alleen het been beweegt. 10 herhalingen.',
      'Draai om en doe de andere kant. Denk aan de ademhaling van gisteren.'
    ], trein:false }
},

/* ============ DAG 8 · 12 juli · Bristol / Bath ============ */
{
  day:8, date:'12 juli', place:'Bristol · uitstapje Bath', location:'Bath', train:false,
  teaser:'"Dertien minuten sporen en je staat in Jane Austen-land. Vandaag: de mooiste liefdesbrief ooit geschreven..."',
  verslag:[
    'Een tactische tip van de wegkapitein: vanaf Bristol Temple Meads ben je in dertien minuten in Bath. Dertien minuten! En dan sta je in de stad van Jane Austen, die er zelf woonde van 1801 tot 1806, en waar haar Persuasion zich grotendeels afspeelt. Netflix verfilmde dat boek in 2022 met Dakota Johnson, en filmde gewoon hier, in de honingkleurige straten.',
    'Bridgerton-fans zitten vandaag ook op de eerste rang: het Royal Crescent — die halve maan van dertig statige huizen — is in de serie het huis van de familie Featherington. En in de Assembly Rooms danste het echte Bath tweehonderd jaar geleden precies zoals Bridgerton het naspeelt: chaperonnes, blikken over de balzaal, één dans die alles kan beslissen.',
    'Maar het mooiste van vandaag is een brief. In Persuasion schrijft kapitein Wentworth, acht jaar nadat Anne hem afwees, de zin: "You pierce my soul. I am half agony, half hope." Half doodsangst, half hoop. Dames en heren, uw verslaggever heeft finales gezien, wereldtitels, gouden medailles — maar dít is de beste slotaanval uit de geschiedenis. Punt.'
  ],
  film:{ kicker:'BOEK VAN DE DAG', titel:'Persuasion — Jane Austen (1817)',
    body:'Austens laatste voltooide roman, en haar meest volwassen liefdesverhaal: Anne Elliot en kapitein Wentworth krijgen acht jaar na een verbroken verloving een tweede kans. De Netflix-verfilming (2022, Dakota Johnson) werd in Bath opgenomen.',
    loc:'<b>Locaties in Bath (13 min trein):</b> het Royal Crescent (huis Featherington in Bridgerton), de Assembly Rooms, de Pump Room waar Austen zelf thee dronk, en het Jane Austen Centre. Persuasion speelt zich af in deze straten.' },
  toen:'De Romeinen bouwden hier al bijna 2.000 jaar geleden een badhuis rond de enige hete bronnen van Groot-Brittannië; het water dat vandaag opborrelt viel zo\'n 10.000 jaar geleden als regen. In de Georgische tijd werd Bath dé huwelijksmarkt van Engeland — wie een partner zocht, ging "naar Bath".',
  quiz:[
    { q:'Welk Bridgerton-gezin woont in het Royal Crescent in Bath?',
      opts:['De Bridgertons','De Featheringtons','De Sharma\'s','Lady Danbury'],
      a:1, uitleg:'Het felgekleurde huishouden Featherington. Het echte adres: Royal Crescent nummer 1, tegenwoordig een museum.' },
    { q:'Hoe begint de beroemde brief van kapitein Wentworth aan Anne?',
      opts:['"You pierce my soul."','"My dearest, loveliest Anne."','"I am yours, evermore."','"Forgive me, if you can."'],
      a:0, uitleg:'"You pierce my soul. I am half agony, half hope." Volgens velen — en volgens uw verslaggever — de mooiste liefdesbrief uit de literatuur.' },
    { q:'Wat was Bath in de tijd van Jane Austen vooral?',
      opts:['Een vissersdorp','Een badplaats én huwelijksmarkt voor de betere kringen','Een industriestad','Een universiteitsstad'],
      a:1, uitleg:'Baden, theedrinken, dansen in de Assembly Rooms — en ondertussen een partij zoeken. Austen gebruikte die wereld in twee romans.' }
  ],
  ster:null,
  weetje:{ titel:'IETS LILA\'S · 8', text:'Engeland kleurt in juli lila: dit is de bloeimaand van de lavendel, en ten zuiden van Bristol liggen complete lavendelboerderijen. Lavendel was in de Georgische tijd hét parfum van dames in Bath — een zakdoekje met lavendelwater tegen de geuren van de stad.' },
  pilates:{ naam:'Swan', quote:'"Na een dag flaneren: borst open, houding erin. Uitstraling is ook vermogen." — Harrie',
    stappen:[
      'Lig op je buik, handen naast je schouders, benen ontspannen gestrekt.',
      'Adem in en duw jezelf langzaam omhoog: borstbeen naar voren, blik schuin omhoog, schouders laag.',
      'Adem uit en zak gecontroleerd terug naar de mat.',
      'Herhaal 6 keer. Denk: lang worden, niet hoog komen.'
    ], trein:false }
},

/* ============ DAG 9 · 13 juli · treindag naar het Lake District ============ */
{
  day:9, date:'13 juli', place:'Bristol → Windermere', location:'Onderweg', train:true,
  teaser:'"Een lange treindag — en uitgerekend vandaag passeren we het station van dé romantische treinfilm aller tijden..."',
  verslag:[
    'De koninginnenrit, dames en heren. Vandaag steken we half Engeland over, van Bristol naar het Lake District, en het lot heeft gevoel voor drama: op deze lijn, vlak voordat jullie bij Oxenholme afslaan naar de meren, ligt station Carnforth. En Carnforth, dames en heren, ís de romantische film. Hier draaide David Lean in 1945 Brief Encounter — het verhaal van twee getrouwde mensen die elkaar elke donderdag in de stationsrestauratie ontmoeten en tegen alle regels in van elkaar gaan houden.',
    'Waarom Carnforth? De oorlog was nog bezig en dit station lag ver genoeg van de Duitse bommen om \'s nachts de verduistering te mogen doorbreken voor filmlampen. De stationsklok uit de film is er nog, gerestaureerd en wel, en de restauratie is tegenwoordig een tearoom annex museum. Als de trein er straks doorheen rijdt: raam, klok, drie seconden eerbied graag.',
    'De hele film wordt trouwens voortgestuwd door het tweede pianoconcert van Rachmaninov. Zet het vandaag op in de trein, kijk naar het voorbijglijdende landschap, en probeer NIET te denken aan afscheid nemen op een perron. Onmogelijk. Dat is de kracht van deze film, al tachtig jaar lang.'
  ],
  film:{ kicker:'FILM VAN DE DAG', titel:'Brief Encounter (1945)',
    body:'David Leans meesterwerk over Laura en Alec: twee keurige, getrouwde mensen die verliefd worden in een stationsrestauratie — en er niets mee mógen. Steevast in de top van "beste romantische films ooit". De muziek: Rachmaninovs tweede pianoconcert.',
    loc:'<b>Opnamelocatie:</b> station Carnforth, aan precies deze spoorlijn, net onder Oxenholme. De beroemde klok hangt er nog en de refreshment room is nu het Carnforth Station Heritage Centre — een bedevaartsoord voor filmliefhebbers.' },
  toen:'Carnforth werd in 1945 gekozen omdat het ver van de Duitse bommenwerpers lag: alleen daar mocht \'s nachts met grote filmlampen worden gewerkt. Het station verviel na 1970, maar vrijwilligers restaureerden het rond 2000 — inclusief de klok, die weer op de originele plek hangt.',
  quiz:[
    { q:'Waar ontmoeten Laura en Alec elkaar steeds in Brief Encounter?',
      opts:['Op het perron van paddington','In de stationsrestauratie van "Milford Junction"','In de wachtkamer eerste klas','In de trein naar Londen'],
      a:1, uitleg:'Elke donderdag in de refreshment room — gefilmd in de echte restauratie van Carnforth, die je vandaag passeert.' },
    { q:'Welke muziek draagt de hele film?',
      opts:['Chopins nocturnes','Rachmaninovs tweede pianoconcert','Elgars celloconcert','Beethovens Mondscheinsonate'],
      a:1, uitleg:'Rachmaninov nr. 2 — sindsdien zo\'n beetje de officiële soundtrack van verboden liefde.' },
    { q:'Regisseur David Lean maakte later nog een van de grootste romantische epen ooit. Welke?',
      opts:['Casablanca','Gone with the Wind','Doctor Zhivago','Out of Africa'],
      a:2, uitleg:'Doctor Zhivago (1965). En ook Lawrence of Arabia en The Bridge on the River Kwai — klein begonnen op een perron in Carnforth.' }
  ],
  ster:null,
  weetje:{ titel:'IETS BLAUWS · 9', text:'Waarom is de lucht blauw? Zonlicht bevat alle kleuren, maar blauw licht heeft korte golven en botst het vaakst tegen de luchtmoleculen — het wordt alle kanten op verstrooid, dus waar je ook kijkt: blauw. Bij zonsondergang is de weg door de lucht langer en blijft juist rood over. Vandaag heb je er urenlang een treinraam voor.' },
  pilates:{ naam:'De zitbotjes-balans', quote:'"Koninginnenrit? Dan werken we aan de basis: balans." — Harrie',
    stappen:[
      'Zit rechtop en voel je twee zitbotjes in de stoel — schommel heel klein naar links en rechts om ze te vinden.',
      'Verplaats je gewicht millimeters naar links, houd 5 tellen, dan naar rechts. Hoofd blijft stil.',
      'Doe 8 keer per kant. Voor de buitenwereld zit je gewoon uit het raam te kijken.',
      'Afsluiter: cirkel 3 keer heel langzaam met je bekken, alsof je op een wijzerplaat zit. Onzichtbaar, effectief.'
    ], trein:true }
},

/* ============ DAG 10 · 14 juli · Windermere ============ */
{
  day:10, date:'14 juli', place:'Lake District · Windermere', location:'Lake District', train:false,
  teaser:'"Welkom in het decor van Miss Potter — en van een liefdesverhaal dat mooier én verdrietiger is dan de film..."',
  verslag:[
    'Het Lake District, dames en heren. Bergen, meren, schapen met een eigen mening — en het decor van Miss Potter, de film waarin Renée Zellweger Beatrix Potter speelt en Ewan McGregor haar uitgever Norman Warne. De film is hier gedraaid: Yew Tree Farm bij Coniston speelde Hill Top, omdat de echte Hill Top te klein en te druk was. De echte Hill Top Farm staat in Near Sawrey, en je kunt er gewoon naar binnen: alles staat er nog zoals Beatrix het achterliet.',
    'Het echte verhaal dan. Norman Warne vroeg Beatrix in 1905 per brief ten huwelijk. Haar ouders vonden een uitgever beneden haar stand, maar ze zei ja. Een maand later stierf Norman, volkomen onverwacht, aan leukemie. Beatrix, kapot van verdriet, kocht met het geld van haar boekjes Hill Top Farm en begon opnieuw — als boerin. Acht jaar later trouwde ze alsnog, met William Heelis, de plaatselijke notaris die haar bij elke aankoop van land had geholpen. Liefde op leeftijd, gegroeid uit koopaktes en wandelingen. Prachtig toch?',
    'De etappe van vandaag eindigt met een boottocht over Windermere. De ploegleiding adviseert: jas mee. Uw verslaggever adviseert: iemands hand vasthouden. Het meer doet de rest.'
  ],
  film:{ kicker:'FILM VAN DE DAG', titel:'Miss Potter (2006)',
    body:'Renée Zellweger en Ewan McGregor in het waargebeurde liefdesverhaal van Beatrix Potter en haar uitgever Norman Warne — teder, geestig en met een rauw randje verdriet. Emily Watson speelt Normans zus Millie, Beatrix\' beste vriendin.',
    loc:'<b>Opnamelocaties:</b> Yew Tree Farm bij Coniston (speelde Hill Top), de meren en heuvels rondom, plus de Isle of Man voor interieurs. De echte Hill Top Farm in Near Sawrey is te bezoeken — met veerboot en bus vanaf Bowness.' },
  toen:'De spoorlijn naar Windermere (1847) maakte het Lake District bereikbaar voor gewone mensen — tot afgrijzen van dichter Wordsworth, die er verontwaardigde protestbrieven over schreef. Zonder die trein geen toerisme, geen boekjes-imperium van Potter, en geen jullie hier vandaag.',
  quiz:[
    { q:'Hoe vroeg Norman Warne Beatrix Potter ten huwelijk?',
      opts:['Op één knie bij Hill Top','Per brief','Tijdens een boekpresentatie','Via haar ouders'],
      a:1, uitleg:'Per brief, in de zomer van 1905. Beatrix zei ja tegen de wil van haar ouders in. Norman stierf een maand later.' },
    { q:'Met wie trouwde Beatrix Potter uiteindelijk in 1913?',
      opts:['Haar redacteur','William Heelis, notaris in het Lake District','Een schapenboer uit Sawrey','Ze trouwde nooit'],
      a:1, uitleg:'Heelis regelde jarenlang haar aankopen van boerderijen en land. Ze waren dertig jaar samen, tot haar dood.' },
    { q:'Waarom werd Miss Potter niet op de echte Hill Top Farm gefilmd?',
      opts:['De eigenaar weigerde','Te klein en te kwetsbaar — Yew Tree Farm viel in','Hij was afgebrand','Hij ligt te ver van de weg'],
      a:1, uitleg:'De National Trust beschermt Hill Top; buurboerderij Yew Tree Farm (ooit óók van Potter zelf) speelde de rol.' }
  ],
  ster:null,
  weetje:{ titel:'IETS BLAUWS · 10', text:'Waarom lijkt een meer blauw, terwijl water in je hand doorzichtig is? Water absorbeert rood licht nét iets beter dan blauw — per meter diepte verdwijnt er rood, en blijft blauw over dat terugkaatst. Hoe dieper en schoner het meer, hoe blauwer. Windermere is met 67 meter het diepste punt van Engeland dat je vandaag per boot bevaart.' },
  pilates:{ naam:'Roll-up', quote:'"Wervel voor wervel. Haast is nergens voor nodig, ook niet in de bergen." — Harrie',
    stappen:[
      'Lig op je rug, benen gestrekt, armen boven je hoofd.',
      'Adem in, breng je armen naar het plafond, en rol bij het uitademen langzaam op — hoofd, schouders, wervel voor wervel — tot je over je tenen reikt.',
      'Adem in, en rol bij het uitademen net zo gecontroleerd weer af.',
      'Herhaal 6 keer. Lukt het niet vloeiend? Buig je knieën licht. Ook kampioenen schakelen terug.'
    ], trein:false }
},

/* ============ DAG 11 · 15 juli · Lake District ============ */
{
  day:11, date:'15 juli', place:'Lake District · Near Sawrey', location:'Lake District', train:false,
  teaser:'"Vandaag lees ik voor uit eigen werk. Nou ja — uit De schaduwzus, die zich in dít landschap afspeelt..."',
  verslag:[
    'Opgelet, opgelet: speciale etappe vandaag, want we rijden dwars door een boek dat de kopvrouw van deze ploeg goed kent. De schaduwzus van Lucinda Riley — het verhaal van Star — voert terug naar Flora MacNichol, een jonge vrouw die rond 1900 opgroeit aan Esthwaite Water. Dat meer ligt hier om de hoek, bij Near Sawrey, op wandelafstand van Hill Top. Jullie lopen vandaag dus letterlijk door hoofdstuk één.',
    'En wie duikt er op in Flora\'s verhaal? Juist: Beatrix Potter zelf, als personage. Riley heeft haar research hier gedaan, in deze dorpjes, aan dit water. Maar Flora\'s leven kantelt pas echt als ze naar Londen wordt gestuurd, de wereld van Alice Keppel in — en over wat ze daar over haar eigen afkomst ontdekt, stel ik straks in de quiz een vraag waarvan het goud voor het oprapen ligt. Kenners voelen hem al aankomen.',
    'Vandaag dus: eerst het boek in het echt bekijken, dan de ster van de dag pakken. De jury is streng maar rechtvaardig. Succes, kopvrouw.'
  ],
  film:{ kicker:'BOEK VAN DE DAG', titel:'De schaduwzus — Lucinda Riley (2016)',
    body:'Het derde zussenboek: de stille Star volgt haar aanwijzing naar een boekhandel in Londen en naar het verhaal van Flora MacNichol — dat begint aan Esthwaite Water, hier in het Lake District, met een jonge Beatrix Potter als buurvrouw en bondgenoot.',
    loc:'<b>Locaties uit het boek:</b> Esthwaite Water en Near Sawrey (Flora\'s jeugd), Hill Top, en verderop Londen en High Weald. Wie vandaag bij Hill Top staat, staat midden in Flora\'s wereld.' },
  toen:'Beatrix Potter kocht met de opbrengst van haar boekjes veertien boerderijen en ruim 1.600 hectare land — om het landschap te redden van projectontwikkelaars. Bij haar dood in 1943 liet ze alles na aan de National Trust. Dat het Lake District er nog zo uitziet als in haar prentenboeken, is dus vooral háár verdienste.',
  quiz:[
    { q:'Aan welk meer groeit Flora MacNichol op in De schaduwzus?',
      opts:['Windermere','Esthwaite Water','Coniston Water','Grasmere'],
      a:1, uitleg:'Esthwaite Water, bij Near Sawrey — het meer waar ook Beatrix Potter op uitkeek vanaf Hill Top.' },
    { q:'Welke echte historische figuur wordt Flora\'s beschermvrouw in Londen?',
      opts:['Koningin Alexandra','Alice Keppel','Florence Nightingale','Virginia Woolf'],
      a:1, uitleg:'Alice Keppel, de beroemdste maîtresse van het Edwardiaanse tijdperk — en overgrootmoeder van koningin Camilla.' },
    { q:'Waar werkt Star als het boek in het heden begint?',
      opts:['In een bloemenwinkel','In antiquarische boekhandel Arthur Morston Books','In een restaurant','Bij een veilinghuis'],
      a:1, uitleg:'Ze stapt boekhandel Arthur Morston Books binnen met haar aanwijzing — en ontmoet daar Orlando en (Mouse) de familie Forbes.' }
  ],
  ster:{ boek:'De schaduwzus (Star)',
    q:'De gouden vraag: wie blijkt Flora MacNichols echte vader te zijn?',
    opts:['Een pachter op het landgoed','Koning Edward VII','De echtgenoot van Alice Keppel','Een Schotse hertog'],
    a:1, uitleg:'Flora is een buitenechtelijke dochter van koning Edward VII. Daarom wordt ze in de kringen rond Alice Keppel — zijn maîtresse — opgenomen en stilletjes beschermd.' },
  weetje:{ titel:'IETS LILA\'S · 11', text:'Het woord "lila" heeft een wereldreis achter de rug: het komt via het Frans en Spaans uit het Arabisch en Perzisch — "nilak" betekent "blauwachtig", van "nil", indigo. Hetzelfde woord zit in de sering (Engels: lilac), die de kleur haar naam gaf. Een kleur die van Perzië naar het Lake District reisde: dat is pas een pelgrimstocht.' },
  pilates:{ naam:'Mermaid', quote:'"Zijwaarts rekken. Soepel blijven, ook op rustdagen." — Harrie',
    stappen:[
      'Zit in kleermakerszit of met beide benen naar één kant gevouwen.',
      'Zet je linkerhand naast je op de grond, reik met je rechterarm hoog over je hoofd naar links — één lange boog van heup tot vingertoppen.',
      'Adem in de zijkant van je ribben, houd 3 tellen, kom terug.',
      '4 keer per kant, rustig wisselen. Voel je zijkant open gaan na alle wandelingen.'
    ], trein:false }
},

/* ============ DAG 12 · 16 juli · Grasmere ============ */
{
  day:12, date:'16 juli', place:'Lake District · Grasmere', location:'Lake District', train:false,
  teaser:'"Vandaag gaan we naar de bron van het woord \'romantisch\': een piepklein huisje met dikke muren en grote gedichten..."',
  verslag:[
    'Wist u, dames en heren, dat "romantisch" hier zo ongeveer is uitgevonden? Vandaag passeren we Dove Cottage in Grasmere, het huisje waar William Wordsworth rond 1800 de Engelse Romantiek aan het papier toevertrouwde — de literaire beweging die vond dat gevoel, natuur en verwondering belangrijker waren dan verstand en regels. Zonder de Romantiek geen romantische film, geen romannetje, geen deze app. Dank, William.',
    'Zijn beroemdste gedicht, dat van de duizenden gele narcissen aan het meer, begon met een dagboeknotitie van zijn zus Dorothy, op 15 april 1802: zij beschreef de dansende bloemen langs Ullswater, hij goot er jaren later "I wandered lonely as a cloud" overheen. En over liefde gesproken: over zijn vrouw Mary schreef hij "She was a Phantom of delight" — ze was een droombeeld van verrukking toen ze voor het eerst voor mijn ogen glansde. Zo praat je dus over je vrouw na jaren huwelijk. Heren van Nederland, noteer.',
    'In Grasmere zelf geldt een verplichte tussensprint: de gingerbread-winkel van Sarah Nelson, sinds 1854, het recept nog altijd geheim. De ploegleiding heeft er budget voor vrijgemaakt. Dit was uw verslaggever, licht ontroerd tussen de narcissen die er in juli niet staan.'
  ],
  film:{ kicker:'BOEK VAN DE DAG', titel:'De gedichten van William Wordsworth',
    body:'Wordsworth, boegbeeld van de Engelse Romantiek, woonde met zus Dorothy en later vrouw Mary in Dove Cottage, Grasmere. Hier ontstonden "I wandered lonely as a cloud" (de daffodils) en "She was a Phantom of delight" — voor Mary.',
    loc:'<b>Locaties:</b> Dove Cottage en het Wordsworth-museum in Grasmere, zijn graf op het kerkhof van St Oswald\'s, en Ullswater — het meer van de narcissen. Grasmere zelf werd door Wordsworth "the loveliest spot that man hath ever found" genoemd.' },
  toen:'Dorothy Wordsworth noteerde op 15 april 1802 in haar dagboek hoe de narcissen langs Ullswater "dansten in de wind". Haar broer gebruikte die notitie jaren later voor het beroemdste gedicht van Engeland. De les: schrijf op wat je ziet — je weet nooit wie er een meesterwerk van maakt.',
  quiz:[
    { q:'Hoe heet het huisje van Wordsworth in Grasmere?',
      opts:['Rose Cottage','Dove Cottage','Lake Cottage','Daffodil Cottage'],
      a:1, uitleg:'Dove Cottage, wit met dikke muren en piepkleine kamers. Er woonden op het hoogtepunt acht mensen én de dichter Coleridge kwam logeren.' },
    { q:'Van wie kwam de observatie van de dansende narcissen oorspronkelijk?',
      opts:['Van William zelf','Van zijn zus Dorothy, uit haar dagboek','Van dichter Coleridge','Van zijn vrouw Mary'],
      a:1, uitleg:'Dorothy\'s dagboeknotitie van 15 april 1802. William maakte er pas rond 1804 het gedicht van. Achter elke grote dichter...' },
    { q:'Over wie schreef Wordsworth "She was a Phantom of delight"?',
      opts:['Over zijn moeder','Over zijn vrouw Mary','Over een onbereikbare jeugdliefde','Over koningin Charlotte'],
      a:1, uitleg:'Over Mary Hutchinson, zijn jeugdvriendin en latere vrouw. Ze kenden elkaar al vanaf school — trage liefde, groot gedicht.' }
  ],
  ster:null,
  weetje:{ titel:'IETS BLAUWS · 12', text:'Het vergeet-mij-nietje dankt zijn naam aan een middeleeuwse legende: een ridder plukte de blauwe bloemetjes aan de rivier voor zijn geliefde, viel door zijn zware harnas in het water en riep nog "vergeet mij niet!" Sindsdien is het blauwe bloemetje in half Europa hét symbool van trouwe liefde. Ze groeien volop in het Lake District.' },
  pilates:{ naam:'Swimming', quote:'"Zwemmen op het droge. Rustig ritme, lange lijnen." — Harrie',
    stappen:[
      'Lig op je buik, armen gestrekt naar voren, benen gestrekt.',
      'Til je rechterarm en linkerbeen tegelijk een klein stukje op, wissel dan vloeiend naar links-rechts.',
      'Blijf rustig wisselen in een zwemritme, 20 tellen lang, ademend op eigen tempo.',
      'Rust even en doe nog een tweede set van 20. Blik naar de mat, nek lang.'
    ], trein:false }
},

/* ============ DAG 13 · 17 juli · treindag naar Glasgow ============ */
{
  day:13, date:'17 juli', place:'Windermere → Glasgow', location:'Onderweg', train:true,
  teaser:'"De grens over! Schotland wacht — en in de trein zoeken we vandaag naar een verdwenen zus..."',
  verslag:[
    'Grote dag voor het klassement: we steken de grens over naar Schotland. Vanaf Oxenholme klimt de trein over Shap Summit en glijdt dan de Lowlands in — houd rond Lockerbie de heuvels in de gaten, dat is al bijna Hooglanden-gevoel. Bestemming: Glasgow, in het Gaelisch "Glaschu", en dat betekent — dit verzin ik niet — "lieve groene plek". De meest onderschatte romantische stadsnaam van Europa.',
    'En omdat een treindag om een leesboek vraagt, is het boek van vandaag De verdwenen zus: het zevende deel, waarin de zes zussen de wereld over jagen — Nieuw-Zeeland, Canada, Ierland — op zoek naar de zevende, gewapend met één aanwijzing: een ring met smaragden in de vorm van een zevenpuntige ster. Wie het boek kent, weet: vandaag is de sterrenvraag er eentje voor de fijnproevers.',
    'Nog een voorproefje voor de komende dagen: vlak bij Glasgow, in Cumbernauld, staan de studio\'s waar Outlander wordt opgenomen. Vanaf morgen zitten we volop in Jamie-en-Claire-land, en ik kondig nu alvast aan: uw verslaggever gaat proberen het woord "Sassenach" in elk verslag te verwerken. Tot in Glasgow!'
  ],
  film:{ kicker:'BOEK VAN DE DAG', titel:'De verdwenen zus — Lucinda Riley (2021)',
    body:'Deel zeven: de zussen zoeken wereldwijd naar de "missing sister" en vinden Merry, die in Nieuw-Zeeland een wijngaard runt — en die helemaal niet gevonden wil worden. Haar verhaal voert terug naar het Ierland van de jaren 20.',
    loc:'<b>Vandaag onderweg:</b> Shap Summit (de klim van de West Coast Main Line), de Schotse grens bij Gretna — waar generaties Engelse stelletjes naartoe vluchtten om te trouwen — en aankomst op Glasgow Central, onder de beroemde glazen stationsklok.' },
  toen:'Gretna Green, net over de grens die jullie vandaag passeren, was tweehonderd jaar lang de trouwhoofdstad van Groot-Brittannië: in Schotland mocht je vanaf je 16e zonder toestemming van je ouders trouwen, in Engeland niet. Weggelopen stelletjes trouwden er bij de smid, boven het aambeeld. Er wordt er nog steeds volop getrouwd.',
  quiz:[
    { q:'Wat betekent "Glaschu", de Gaelische naam van Glasgow?',
      opts:['Grijze stad','Lieve groene plek','Stad aan de rivier','Hoge burcht'],
      a:1, uitleg:'"Dear green place". Glasgow heeft ook vandaag nog meer dan 90 parken — de naam klopt gewoon.' },
    { q:'Waarom vluchtten Engelse stelletjes eeuwenlang naar Gretna Green?',
      opts:['Vanwege het gunstige belastingklimaat','Om zonder toestemming van hun ouders te trouwen','Omdat trouwen daar gratis was','Vanwege de knapste smeden van het land'],
      a:1, uitleg:'De Schotse wet stond trouwen vanaf 16 toe zonder ouderlijke toestemming. De dorpssmid voltrok de huwelijken boven zijn aambeeld.' },
    { q:'Waar worden de binnenopnames van Outlander gemaakt?',
      opts:['In Hollywood','In studio\'s in Cumbernauld bij Glasgow','In Edinburgh Castle','In Ierland'],
      a:1, uitleg:'Wardpark Studios in Cumbernauld, 20 minuten van Glasgow. Daarom is half Schotland figurant geweest.' }
  ],
  ster:{ boek:'De verdwenen zus (Merry)',
    q:'Aan welk voorwerp moeten de zussen de verdwenen zus herkennen?',
    opts:['Een medaillon met een sterrenkaart','Een smaragden ring in de vorm van een zevenpuntige ster','Een armband met zeven parels','Een broche met een maansteen'],
    a:1, uitleg:'De ring met smaragden, gevormd als ster met zeven punten. Merry draagt hem al haar hele leven — zonder te weten wat hij betekent.' },
  weetje:{ titel:'IETS BLAUWS · 13', text:'De wilde hyacint of bluebell is zowat een Brits nationaal bezit: ongeveer de helft van álle bluebells ter wereld groeit op deze eilanden, en de plant is er bij wet beschermd — plukken verboden. In mei kleuren hele bossen blauwpaars; de Schotten hebben er zelfs een eigen soort bij, de Scottish bluebell.' },
  pilates:{ naam:'De onzichtbare schouderreset', quote:'"Uren in de trein? Dan houden we de bovenkant wakker." — Harrie',
    stappen:[
      'Zit rechtop, armen ontspannen. Trek je schouderbladen zachtjes naar elkaar én naar beneden, alsof je ze in je achterzakken stopt.',
      'Houd 5 tellen, laat langzaam los zonder in te zakken. Herhaal 10 keer.',
      'Dan: maak je nek lang alsof een touwtje je kruin optilt, kin heel licht in. Houd 5 tellen, 5 keer.',
      'Niemand ziet er iets van — maar je stapt straks als een koningin uit op Glasgow Central.'
    ], trein:true }
},

/* ============ DAG 14 · 18 juli · Glasgow ============ */
{
  day:14, date:'18 juli', place:'Glasgow', location:'Glasgow', train:false,
  teaser:'"Vandaag speelt Glasgow alle rollen tegelijk: Parijs, Boston, en het decor van een verlegen liefdesbrief..."',
  verslag:[
    'Glasgow, dames en heren, is de grote stuntman onder de steden: ze speelt in films en series voortdurend iemand anders. De middeleeuwse kathedraal hier speelde L\'Hôpital des Anges in Parijs, in seizoen twee van Outlander. De universiteit met haar Hogwarts-achtige torens mocht Harvard spelen. George Square werd meer dan eens omgebouwd tot Amerikaanse metropool. Vandaag mag de stad eindelijk gewoon zichzelf zijn — en dat is ze prachtig, Sassenach.',
    'Voor de liefhebber van klein en teder is er Dear Frankie (2004), een van de mooiste onbekende romantische films van Schotland: een moeder in Glasgow schrijft haar dove zoontje brieven uit naam van een verzonnen vader op zee — tot de jongen wil dat die vader op bezoek komt, en ze een vreemdeling (Gerard Butler) inhuurt om hem één dag te spelen. Neem zakdoeken mee. Dit is een bevel van de wedstrijdleiding.',
    'En dan de stijlprijs: Charles Rennie Mackintosh. Architect, ontwerper, en samen met zijn vrouw Margaret Macdonald goed voor de beroemde Glasgow Rose en de Willow Tearooms uit 1903 — die er nog zijn, aan Sauchiehall Street. Mackintosh zei zelf dat Margaret het genie was en hij slechts talent had. Zo\'n man. Thee drinken tussen hun lila en zilver, vandaag, is een verplicht onderdeel van de etappe.'
  ],
  film:{ kicker:'FILM & SERIE VAN DE DAG', titel:'Outlander in Glasgow + Dear Frankie (2004)',
    body:'Outlander gebruikt Glasgow als grabbelton: de kathedraal als Parijs\' hospitaal, Pollok Country Park voor de landerijen, de universiteit als Harvard. Dear Frankie zet daar de tederste liefdesbrief van Schotland tegenover — geschreven door een moeder, bezorgd door een vreemdeling.',
    loc:'<b>Locaties:</b> Glasgow Cathedral (gratis toegankelijk), Pollok Country Park, de University of Glasgow met uitzicht vanaf Kelvingrove, en de Mackintosh at the Willow tearooms op Sauchiehall Street 217 — origineel uit 1903, gerestaureerd en open.' },
  toen:'Glasgow Cathedral is de enige middeleeuwse kathedraal op het Schotse vasteland die de Reformatie vrijwel ongeschonden doorkwam — de gilden van de stad weigerden hem te laten slopen en verdedigden hun kerk. Daaronder ligt de crypte van St Mungo, de heilige die de stad stichtte en wiens wonderen nog altijd in het stadswapen staan.',
  quiz:[
    { q:'Welke rol speelt Glasgow Cathedral in Outlander?',
      opts:['Kasteel Leoch','L\'Hôpital des Anges in Parijs','De kerk waar Claire en Jamie trouwen','Een klooster in Frankrijk'],
      a:1, uitleg:'In seizoen 2 werkt Claire er als genezeres in het Parijse hospitaal — gefilmd in de crypte van de kathedraal.' },
    { q:'Wat doet de moeder in Dear Frankie voor haar zoontje?',
      opts:['Ze verzint een vader en schrijft hem brieven','Ze bouwt een boot','Ze verhuist naar zee','Ze leert gebarentaal in het geheim'],
      a:0, uitleg:'Ze schrijft jarenlang brieven uit naam van een vader "op zee" — en huurt dan een vreemdeling in om hem één dag te zijn. Klein filmpje, groot hart.' },
    { q:'Wat zei Mackintosh over zijn vrouw Margaret Macdonald?',
      opts:['"Zij maakt de thee, ik maak de kunst"','"Ik heb talent, zij heeft genie"','"Zij tekent de rozen, ik de rest"','"Zonder haar was ik bankier geworden"'],
      a:1, uitleg:'"I have talent, Margaret has genius." Haar werk zit verweven in zijn beroemdste interieurs, ook in de Willow Tearooms.' }
  ],
  ster:null,
  weetje:{ titel:'IETS LILA\'S · 14', text:'Kijk vandaag in de Willow Tearooms goed naar de kleuren: Mackintosh en Margaret Macdonald werkten rond 1900 opvallend veel met lila, zachtpaars en zilvergrijs — in de stoelen, de glas-in-loodrozen en de muurpanelen. Hun "Glasgow Style" maakte lila zo\'n beetje de chicste kleur van Europa, jaren voordat de rest volgde.' },
  pilates:{ naam:'Criss-cross', quote:'"De buikspieren sturen alles. Ook op een stadsdag." — Harrie',
    stappen:[
      'Lig op je rug, handen licht achter je hoofd, benen in tafelblad.',
      'Til hoofd en schouderbladen op, draai je linkerelleboog richting je rechterknie terwijl je linkerbeen strekt.',
      'Wissel vloeiend van kant, alsof je rustig fietst. Ellebogen wijd, het draaien komt uit je romp.',
      '10 keer per kant, twee sets. Harrie doet er drie, maar Harrie is beroepsrenner.'
    ], trein:false }
},

/* ============ DAG 15 · 19 juli · treindag naar Inverness ============ */
{
  day:15, date:'19 juli', place:'Glasgow → Inverness', location:'Onderweg', train:true,
  teaser:'"De klim van de reis: over de Highland Main Line naar het hoge noorden. Monsterachtig mooi..."',
  verslag:[
    'De bergrit, dames en heren! De Highland Main Line klimt vandaag dwars door de Cairngorms, over Drumochter Pass — met 452 meter het hoogste spoorpunt van Groot-Brittannië. Links en rechts: kale toppen, heide, herten als het meezit. Dit is de etappe waarop je gewoon uit het raam móét kijken. De quiz kan wachten tot het hotel. Nou ja, heel even dan.',
    'De film van vandaag hoort bij de bestemming: Loch Ness (1996), waarin Ted Danson als Amerikaanse wetenschapper het monster komt "ontmaskeren" en in plaats daarvan valt voor Joely Richardson, de hospita van het hotelletje aan het meer. De moraal van de film, en ik citeer de oude visser: je kunt het monster niet vinden — het monster vindt jou. Dat geldt volgens uw verslaggever exact zo voor de liefde.',
    'Bij aankomst in Inverness zijn we officieel in de hoofdstad van de Hooglanden, Sassenach (twee op rij, de teller loopt). Morgen wacht het grote Outlander-heiligdom. Vanavond: eerst het monster van een afstandje groeten. Het loch ligt op twintig minuten van de stad.'
  ],
  film:{ kicker:'FILM VAN DE DAG', titel:'Loch Ness (1996)',
    body:'Ted Danson als cynische Amerikaanse wetenschapper die het monster moet ontkrachten, Joely Richardson als de hospita die hem én haar dochtertje doet smelten. Halve romcom, halve liefdesbrief aan de Hooglanden.',
    loc:'<b>Opnamelocaties:</b> Loch Ness zelf en het westkustdorpje Lower Diabaig, dat het filmdorp "Ross-dubh" speelde. Urquhart Castle, dat in de film opduikt, ligt aan jullie kant van het meer — de mooiste ruïne om Nessie te spotten.' },
  toen:'De Highland Main Line werd tussen 1856 en 1898 aangelegd door landschap waar wegenbouwers niet eens aan begonnen. Drumochter Pass (452 m) is tot vandaag het hoogste punt van het Britse spoorwegnet; in strenge winters gaan er sneeuwploegen vóór de treinen uit.',
  quiz:[
    { q:'Wie speelt de Amerikaanse monsterjager in Loch Ness (1996)?',
      opts:['Bill Murray','Ted Danson','Tom Hanks','Hugh Grant'],
      a:1, uitleg:'Ted Danson, tussen Cheers en The Good Place in. De film flopte in Amerika en werd een lieveling op videotheek-avonden hier.' },
    { q:'Wat is Drumochter Pass voor de Britse spoorwegen?',
      opts:['De oudste tunnel','Het hoogste punt van het net (452 m)','De scherpste bocht','Het langste viaduct'],
      a:1, uitleg:'Jullie rijden er vandaag overheen — even opletten wanneer de trein het zwaar krijgt, dan zit je op het dak van het Britse spoor.' },
    { q:'Wat zegt de oude visser in de film over het monster?',
      opts:['"Het monster bestaat alleen op dinsdag"','"Je vindt het monster niet — het monster vindt jou"','"Wie het ziet, zwijgt erover"','"Het monster is allang verhuisd"'],
      a:1, uitleg:'En uw verslaggever herhaalt: zo werkt het met de liefde ook. Einde filosofisch intermezzo.' }
  ],
  ster:null,
  weetje:{ titel:'IETS BLAUWS · 15', text:'De Schotse vlag — wit Andreaskruis op blauw — is volgens de overlevering ontstaan in het jaar 832: voor een veldslag verscheen er een wit wolkenkruis tegen de knalblauwe hemel, en de Schotten wonnen. Daarmee is de saltire een van de oudste vlaggen ter wereld die nog dagelijks wappert. Tel vandaag maar eens hoe vaak je hem ziet.' },
  pilates:{ naam:'Stille hielheffingen', quote:'"Kuiten en voeten: het fundament. Vraag maar aan een baansprinter." — Harrie',
    stappen:[
      'Zit rechtop, voeten plat op de treinvloer op heupbreedte.',
      'Til langzaam je hielen op tot je op je tenen "staat" (zittend), houd 3 tellen, laat millimeter voor millimeter zakken.',
      'Herhaal 15 keer. Daarna andersom: tenen optillen, hielen blijven staan — 15 keer.',
      'Afsluiter: rol je voeten 5 keer rustig van hiel naar teen. Onder de tafel ziet niemand deze training.'
    ], trein:true }
},

/* ============ DAG 16 · 20 juli · Loch Ness & Culloden ============ */
{
  day:16, date:'20 juli', place:'Inverness · Loch Ness & Culloden', location:'Inverness', train:false,
  teaser:'"De koninginnenetappe voor Outlander-fans: de stenen, het slagveld, en een boek dat hiér speelt..."',
  verslag:[
    'Dit is hem, dames en heren: de dag waarop de reis en de boekenkast van de kopvrouw in elkaar schuiven. Outlander begint bij Inverness — Claire Randall komt hier in 1945 op huwelijksreis, raakt bij een steencirkel de verkeerde steen aan en wordt wakker in 1743, in de armen van de Hooglanden en uiteindelijk van Jamie Fraser. De steencirkel Craigh na Dun is verzonnen, maar het model ervoor staat hier echt: de Clava Cairns, vierduizend jaar oude grafheuvels met staande stenen, tien minuten van Culloden. Aanraken mag. Verdwijnen op eigen risico, Sassenach.',
    'En dan Culloden zelf. Hier eindigde op 16 april 1746 in nog geen uur de Jacobitische opstand — de veldslag waar de hele Outlander-saga omheen draait. Het bezoekerscentrum is indrukwekkend, het veld zelf stil en aangrijpend; bij de clanstenen liggen tot vandaag verse bloemen, opvallend vaak voor "Fraser".',
    'Maar er speelt hiér nog een boek, en wat voor een: De maanzus. Tiggy — de zachtste van de zeven — werkt in dat boek op een Schots landgoed in precies deze streek, tussen de wilde katten en de herten, en ontdekt er haar gave én haar Spaanse bloed. Vandaag telt de sterrenvraag dus dubbel zo zwaar in het hart van de kopvrouw. De jury is er klaar voor.'
  ],
  film:{ kicker:'SERIE & BOEK VAN DE DAG', titel:'Outlander + De maanzus',
    body:'Claire en Jamie: het grootste romantische epos van de moderne televisie, en het begint allemaal bij Inverness. Lucinda Riley liet óók een zus hierheen reizen: Tiggy\'s verhaal in De maanzus speelt op een Highland-landgoed tussen hertenkuddes en sneeuw.',
    loc:'<b>Locaties:</b> Clava Cairns (het echte model voor Craigh na Dun, gratis toegankelijk), Culloden Battlefield met bezoekerscentrum, en Urquhart Castle aan Loch Ness. Alles binnen 25 minuten van Inverness.' },
  toen:'De Slag bij Culloden (16 april 1746) duurde amper een uur en was de laatste veldslag op Britse bodem. Daarna verbood Londen de clans, de tartans en zelfs de doedelzak. Pas generaties later mocht de Hooglandcultuur terugkeren — en nu komt de halve wereld ervoor naar Inverness.',
  quiz:[
    { q:'Wat is het echte voorbeeld voor de steencirkel Craigh na Dun?',
      opts:['Stonehenge','De Clava Cairns bij Inverness','De Ring of Brodgar op Orkney','Calanais op Lewis'],
      a:1, uitleg:'De Clava Cairns: drie grafheuvels met staande stenen, zo\'n 4.000 jaar oud. Sinds Outlander komen er bussen vol fans — die allemaal even een steen aanraken.' },
    { q:'Wat is Claire\'s beroep als ze door de stenen valt?',
      opts:['Lerares','Verpleegster (net terug uit de oorlog)','Botaniste','Journaliste'],
      a:1, uitleg:'Oorlogsverpleegster in 1945 — in 1743 maakt die kennis haar waardevol én verdacht: genezeressen werden zo voor heks uitgemaakt.' },
    { q:'Wat gebeurde er na Culloden met de Hooglandcultuur?',
      opts:['Niets, het leven ging door','Tartan, clans en zelfs de doedelzak werden verboden','De clans kregen zelfbestuur','Iedereen moest naar Amerika emigreren'],
      a:1, uitleg:'De Dress Act en andere wetten verboden de Hooglandse cultuur jarenlang. Precies de wereld waarin de latere Outlander-boeken zich afspelen.' }
  ],
  ster:{ boek:'De maanzus (Tiggy)',
    q:'Hoe heet het Schotse landgoed waar Tiggy voor de wilde katten zorgt?',
    opts:['Balmoral','Kinnaird','Ardnamurchan','Glenfinnan'],
    a:1, uitleg:'Het Kinnaird-landgoed, waar landeigenaar Charlie Kinnaird haar aanneemt. Vanaf daar voert het spoor naar Chilly — en naar het flamenco-Granada van Lucía Albaycín.' },
  weetje:{ titel:'IETS LILA\'S · 16', text:'Over een paar weken kleuren deze heuvels massaal lila: augustus is heidemaand in de Hooglanden. Paarse heide is er miljoenen takjes vol — maar wie een takje wítte heide vindt, heeft volgens de Schotten geluk voor het leven. Daarom verwerken Schotse bruiden tot op vandaag witte heide in hun boeket.' },
  pilates:{ naam:'Spine twist', quote:'"Draaien vanuit een lange rug. Krachtig én kalm — zoals een slotklim." — Harrie',
    stappen:[
      'Zit rechtop op de grond of op bed, benen gekruist, armen zijwaarts gespreid op schouderhoogte.',
      'Adem in en word lang; adem uit en draai je romp rustig naar rechts — twee kleine napulsjes.',
      'Adem in terug naar het midden, en uitademend naar links. Heupen blijven recht naar voren.',
      '5 keer per kant. Kijk mee over je schouder: ergens daar ligt Loch Ness.'
    ], trein:false }
},

/* ============ DAG 17 · 21 juli · Inverness ============ */
{
  day:17, date:'21 juli', place:'Inverness', location:'Inverness', train:false,
  teaser:'"Hoe een mislukte oefenroman en een Schot uit Doctor Who de wereld veroverden — plus een zus die naar Edinburgh wijst..."',
  verslag:[
    'Rustdag in Inverness, dus tijd voor het verhaal áchter het verhaal. Wist u dat Outlander per ongeluk is ontstaan? Diana Gabaldon, wetenschapper zonder één gepubliceerde roman, besloot in 1988 "voor de oefening" een boek te schrijven. Op zoek naar een decor zag ze een oude Doctor Who-aflevering met een jonge Schot in kilt uit 1745 — ene Jamie. Ze dacht: Schotland, achttiende eeuw, waarom niet. Dat oefenboek werd Outlander, in Groot-Brittannië Cross Stitch geheten, en er volgden er nog acht, plus een tv-serie waar de halve wereld — inclusief een zeker gezinslid van deze ploeg — aan verknocht raakte. De les, dames en heren: begin gewoon. Je weet nooit waar een oefenrondje eindigt.',
    'Vandaag ook de laatste sterrenvraag vóór de grote finale, en hij wijst alvast vooruit: in De parelzus vertrekt Kitty McBride, domineesdochter, uit Leith bij Edinburgh naar Australië. Morgen staan jullie in háár stad. Zo legt Riley de route van deze ploeg gewoon voor ons uit — de vrouw had koersdirecteur kunnen zijn.',
    'Praktische mededeling van de wedstrijdleiding: wandel vanavond langs de rivier de Ness, over de witte voetbruggetjes naar de Ness Islands. Gratis, stil, en op de een of andere manier het romantischste stukje Inverness. Sassenach. (Drie. De teller staat op drie.)'
  ],
  film:{ kicker:'BOEK VAN DE DAG', titel:'Outlander / Cross Stitch — Diana Gabaldon (1991)',
    body:'Het "oefenboek" dat een wereldrijk werd: negen dikke delen, een tv-serie, en jaarlijks honderdduizenden extra bezoekers voor Schotland. Gabaldons inspiratie voor Jamie: een jonge Schotse metgezel in kilt uit een Doctor Who-aflevering van 1966.',
    loc:'<b>Vandaag in Inverness:</b> de rivier de Ness en de Ness Islands, Leakey\'s Bookshop (een oude kerk vol tweedehands boeken, met houtkachel — de mooiste boekwinkel van de Hooglanden), en het kasteel op de heuvel.' },
  toen:'Het monster van Loch Ness is ouder dan je denkt: de eerste vermelding stamt uit het jaar 565, toen de heilige Columba een "waterbeest" in de rivier de Ness zou hebben weggejaagd. De moderne Nessie-koorts begon pas in 1933, na een krantenbericht — en een beroemde "foto" die zestig jaar later een opzetje met een speelgoedduikboot bleek.',
  quiz:[
    { q:'Hoe kwam Diana Gabaldon op het idee voor een Schots decor?',
      opts:['Een vakantie in Inverness','Een jonge Schot in kilt in een oude Doctor Who-aflevering','Haar Schotse grootmoeder','Een documentaire over Culloden'],
      a:1, uitleg:'De companion Jamie McCrimmon (1966). Ze hield zelfs de naam Jamie aan. Van sciencefiction-bijrol tot romantische wereldster.' },
    { q:'Onder welke titel verscheen Outlander oorspronkelijk in Groot-Brittannië?',
      opts:['The Stones','Cross Stitch','Sassenach','Highland Fling'],
      a:1, uitleg:'Cross Stitch — een woordspeling op "a stitch in time". De Amerikaanse uitgever vond Outlander spannender klinken, en die naam won.' },
    { q:'Waar begon de moderne Nessie-gekte in 1933?',
      opts:['Bij een wetenschappelijk congres','Bij een krantenbericht over een waarneming','Bij een bioscoopfilm','Bij een radiohoorspel'],
      a:1, uitleg:'De Inverness Courier meldde een "enorm beest" in het meer. De beroemdste foto uit 1934 bleek later een speelgoedduikboot met een nepnek.' }
  ],
  ster:{ boek:'De parelzus (CeCe)',
    q:'Uit welke havenplaats vertrekt Kitty McBride naar Australië?',
    opts:['Glasgow','Leith, de haven van Edinburgh','Aberdeen','Oban'],
    a:1, uitleg:'Kitty, domineesdochter uit Leith bij Edinburgh, vaart naar Adelaide — het begin van het parelrijk in Broome. Morgen staan jullie in haar geboortestad.' },
  weetje:{ titel:'IETS BLAUWS · 17', text:'Vóór 1840 trouwden bruiden zelden in het wit — heel vaak juist in het blauw, de kleur van trouw en van Maria. "Married in blue, love ever true", zei het rijmpje. Pas toen koningin Victoria in 1840 in het wit trouwde met haar grote liefde Albert, werd wit dé bruidskleur. Blauw bleef stiekem achter — als "something blue".' },
  pilates:{ naam:'Teaser (de uitdaging)', quote:'"De koninginnenproef. Niet erg als het wiebelt — wiebelen is trainen." — Harrie',
    stappen:[
      'Lig op je rug, knieën gebogen, armen boven je hoofd.',
      'Adem uit en rol in één vloeiende beweging op tot een V: romp en benen omhoog, armen naar voren. Knieën gebogen houden mag (dat heet een halve teaser en telt volledig mee).',
      'Balanceer 3 tellen op je zitbotjes, en rol gecontroleerd terug.',
      'Herhaal 5 keer. Lukt er één mooi? Dan is de dag geslaagd, zegt Harrie.'
    ], trein:false }
},

/* ============ DAG 18 · 22 juli · naar Edinburgh ============ */
{
  day:18, date:'22 juli', place:'Inverness → Edinburgh', location:'Edinburgh', train:true,
  teaser:'"De slotstad! En meteen de zwaarste beklimming van de reis: Arthur\'s Seat, mét Emma en Dexter..."',
  verslag:[
    'De slotweek is begonnen, dames en heren. Vanmiddag rollen we Edinburgh Waverley binnen — het enige grote station ter wereld dat vernoemd is naar een róman, van Sir Walter Scott nog wel. Deze stad meent het met boeken: het was de allereerste UNESCO City of Literature ter wereld. En met de romantiek meent ze het ook, want hier speelt One Day van David Nicholls — daar is hij weer, de man van Starter for Ten uit Bristol. De cirkel van deze reis sluit zich met precisie, alsof het zo getraind is.',
    'Emma en Dexter ontmoeten elkaar op 15 juli 1988, na hun afstuderen hier, en het boek bezoekt ze daarna twintig jaar lang op diezelfde datum — St Swithin\'s Day. Voor de statistici in het peloton: op 15 juli van dít jaar zat deze ploeg in het Lake District, dag elf van de reis. Dat had Nicholls niet beter kunnen plannen.',
    'De verplichte etappe van de komende dagen: Arthur\'s Seat beklimmen, de uitgedoofde vulkaan midden in de stad, precies zoals Em en Dex op de ochtend na hun eerste nacht. Duur: een klein uur naar boven. Beloning: de hele stad, de zee, en het gevoel in een boekverfilming rond te lopen. Uw verslaggever neemt de microfoon mee naar de top.'
  ],
  film:{ kicker:'BOEK & FILM VAN DE DAG', titel:'One Day — David Nicholls (2009)',
    body:'Twintig jaar, één datum: elk hoofdstuk bezoekt Emma en Dexter op 15 juli. Verfilmd in 2011 met Anne Hathaway, en in 2024 als veelgeprezen Netflix-serie met Ambika Mod en Leo Woodall — beide versies beginnen hier, in Edinburgh.',
    loc:'<b>Locaties:</b> Arthur\'s Seat (de beklimming uit boek én serie), Victoria Street en Cockburn Street in de Old Town, en The Vennel — het trapje met hét uitzicht op het kasteel. Alles op loopafstand van jullie verblijf.' },
  toen:'Edinburgh bestaat uit twee werelden: de middeleeuwse Old Town op de vulkaanrug en de strak geplande Georgische New Town ernaast — samen UNESCO-werelderfgoed. De stad heette ooit "Auld Reekie" (Oude Rokerige) vanwege de duizenden kolenkachels; wandel de Vennel-trap op en je snapt waarom dichters hier nooit uitgeschreven raakten.',
  quiz:[
    { q:'Op welke dag ontmoeten Emma en Dexter elkaar — en keert het boek elk jaar terug?',
      opts:['1 januari','14 februari','15 juli (St Swithin\'s Day)','31 oktober'],
      a:2, uitleg:'15 juli. Volgens de legende: regent het op St Swithin\'s Day, dan regent het veertig dagen. Nicholls koos de datum om die volksweerspreuk.' },
    { q:'Wat beklimmen Emma en Dexter op de ochtend na hun ontmoeting?',
      opts:['De Scott Monument','Arthur\'s Seat','Calton Hill','De kasteelrots'],
      a:1, uitleg:'Arthur\'s Seat, de uitgedoofde vulkaan (251 m) midden in de stad. De Netflix-serie filmde de scène opnieuw op precies die plek.' },
    { q:'Waarnaar is station Edinburgh Waverley vernoemd?',
      opts:['Een rivier','Een roman van Sir Walter Scott','Een hertog','De wijk eromheen'],
      a:1, uitleg:'Naar Scotts romanreeks Waverley. Boven de stationshal prijkt zijn monument aan Princes Street — de grootste schrijversgedenknaald ter wereld.' }
  ],
  ster:null,
  weetje:{ titel:'IETS LILA\'S · 18', text:'Toen William Perkins mauve (dag 3!) rond 1860 de wereld veroverde, sloeg in Londen de "mauve measles" toe — de lila-mazelen, spotte het tijdschrift Punch: iedereen liep in het lila. Koningin Victoria droeg mauve naar de bruiloft van haar dochter, en droeg de kleur later opnieuw, in halfrouw om haar Albert: lila was de enige kleur die verdriet én liefde tegelijk mocht tonen.' },
  pilates:{ naam:'De onzichtbare nek-reset', quote:'"Laatste treinrit, dus: bovenkant losmaken voor de slotweek." — Harrie',
    stappen:[
      'Zit rechtop. Laat je rechteroor heel langzaam richting je rechterschouder zakken — 3 rustige ademhalingen — en kom terug. Ook links.',
      'Maak daarna 5 trage halve cirkels met je kin van schouder naar schouder, langs je borst.',
      'Trek dan je kin zachtjes recht naar achteren (dubbele kin), houd 5 tellen, ontspan. 5 keer.',
      'Voor medereizigers lijk je bedachtzaam uit het raam te staren. Prima vermomming.'
    ], trein:true }
},

/* ============ DAG 19 · 23 juli · Edinburgh ============ */
{
  day:19, date:'23 juli', place:'Edinburgh', location:'Edinburgh', train:false,
  teaser:'"Vandaag: 500 mijl, een trouwe hond, en de moeilijkste vraag van de hele reis. De allesbeslissende ster..."',
  verslag:[
    'De een-na-laatste etappe, en Edinburgh pakt uit. De film van vandaag is Sunshine on Leith, de vrolijkste musical die Schotland ooit maakte: twee soldaten komen thuis in Leith — de haven waar gisteren nog Kitty McBride vandaan voer, u ziet dat de wedstrijdleiding dit strak heeft aangekleed — en zingen zich met de liedjes van The Proclaimers door liefde, familie en heimwee. De finale, waarin half Edinburgh op straat "I\'m Gonna Be (500 Miles)" danst, is gefilmd onder het standbeeld op The Mound. Wie het ziet, loopt drie dagen te neuriën. Waarschuwing van de jury.',
    'En omdat liefde niet alleen voor geliefden is: bij Greyfriars Kirkyard staat het beeldje van Bobby, het hondje dat veertien jaar bij het graf van zijn baasje bleef. De stad gaf hem een eigen halsband en penning, en tot op vandaag leggen mensen stokjes bij zijn grafje. Veertien jaar trouw, dames en heren. Er zijn wielerploegen die het korter volhouden.',
    'Maar hét moment van vandaag is de laatste sterrenvraag. Acht boeken, één finale. Het gaat om de vraag waar de hele reeks naartoe schreef — over de man die zeven meisjes over de hele wereld bijeenbracht. De kopvrouw kent het antwoord. De vraag is alleen: durft ze hem in één keer? De jury gaat er even goed voor zitten.'
  ],
  film:{ kicker:'FILM VAN DE DAG', titel:'Sunshine on Leith (2013)',
    body:'De feelgood-musical op de liedjes van The Proclaimers: thuiskomen, verliefd worden, elkaar kwijtraken en terugvinden in Leith en Edinburgh. Met de meest aanstekelijke slotscène van de Schotse film: honderden dansers, één lied, 500 mijl.',
    loc:'<b>Locaties:</b> de slotdans op The Mound (onder aan Princes Street Gardens), de haven van Leith, en het Greyfriars Bobby-beeldje bij George IV Bridge — zijn neus glimt van het aaien, al vragen de bewoners je vriendelijk het niet te doen.' },
  toen:'Edinburgh Castle staat op de prop van een vulkaan van 350 miljoen jaar oud; er wonen al mensen op die rots sinds de bronstijd, waarmee het een van de langst bewoonde plekken van Schotland is. Elke dag behalve zondag klinkt om 13.00 uur het One o\'Clock Gun-kanonschot — ooit bedoeld zodat schepen in Leith hun klokken gelijk konden zetten.',
  quiz:[
    { q:'Op wiens liedjes is Sunshine on Leith gebouwd?',
      opts:['Simple Minds','The Proclaimers','Travis','Annie Lennox'],
      a:1, uitleg:'De tweeling Craig en Charlie Reid uit Leith. "I\'m Gonna Be (500 Miles)" is zo\'n beetje het tweede Schotse volkslied.' },
    { q:'Hoe lang bleef Greyfriars Bobby bij het graf van zijn baasje?',
      opts:['Twee jaar','Zeven jaar','Veertien jaar','Eén winter'],
      a:2, uitleg:'Veertien jaar, tot zijn eigen dood in 1872. De stad betaalde zijn hondenpenning zodat hij niet als zwerfhond werd opgepakt.' },
    { q:'Waarvoor klinkt het One o\'Clock Gun oorspronkelijk?',
      opts:['Ter ere van de koningin','Zodat schepen in Leith hun klokken gelijk konden zetten','Als brandalarm','Om toeristen te vermaken'],
      a:1, uitleg:'Een tijdsein voor de scheepvaart, sinds 1861. Let op de plaatselijke bevolking: die kijkt niet eens op. Toeristen wél.' }
  ],
  ster:{ boek:'Atlas. Het verhaal van Pa Salt — de finale',
    q:'De allesbeslissende vraag: wat is de echte naam van Pa Salt?',
    opts:['Atlas D\'Aplièse','Atlas Tanit','Atlas Eszu','Atlas Landowski'],
    a:1, uitleg:'Atlas Tanit — de jongen die uit Rusland vluchtte en bij de beeldhouwer Landowski onderdak vond. D\'Aplièse is het anagram van Pléiades dat hij later koos, en Eszu... dat was zijn levenslange schaduw. Wie dit goed had: chapeau. De jury staat.' },
  weetje:{ titel:'IETS BLAUWS · 19', text:'Schotland heeft een eigen bluebell: wat de Engelsen "harebell" noemen, heet hier de Scottish bluebell — een teer lichtblauw klokje dat juist nú, in de zomer, bloeit op de heuvels (misschien vandaag op Arthur\'s Seat). In de volksverhalen heetten ze "fairy bells": wie ze hoorde rinkelen, was in feeëngebied. Plukken bracht ongeluk — kijken mag onbeperkt.' },
  pilates:{ naam:'Leg circles', quote:'"Losse heupen voor de kasteelheuvels. Cirkels draaien, klein en beheerst." — Harrie',
    stappen:[
      'Lig op je rug, armen langs je lichaam, linkerbeen gebogen of gestrekt op de mat, rechterbeen gestrekt omhoog.',
      'Teken met je rechtervoet 5 kleine cirkels in de lucht, de ene kant op — heupen blijven stil op de mat.',
      'Draai 5 cirkels de andere kant op. Wissel van been.',
      'Twee rondes per been. Klein houden die cirkels: controle wint het van grootspraak.'
    ], trein:false }
},

/* ============ DAG 20 · 24 juli · naar huis ============ */
{
  day:20, date:'24 juli', place:'Edinburgh → thuis', location:'Naar huis', train:true,
  teaser:'"De slotetappe. De jury telt de punten, uw verslaggever zoekt een zakdoek. Dit was De Mooiste Reis..."',
  verslag:[
    'Dames en heren, de slotetappe. Twintig dagen geleden stapte deze ploeg in Amsterdam op de trein; vandaag vliegen we van Edinburgh naar huis. En wat een koers is het geweest. We zagen een blauwe deur in Notting Hill en een handflex bij Wilton House. We stonden waar Tess sliep op de stenen, waar Brief Encounter afscheid nam op het perron van Carnforth, en waar Beatrix Potter opnieuw leerde liefhebben na het grootste verlies. We hoorden Rachmaninov boven Engeland en doedelzakken boven Culloden. En de kopvrouw pakte onderweg sterren alsof het bevoorradingszakjes waren.',
    'De Schotten hebben voor dit moment een lied, van hun eigen Robert Burns: Auld Lang Syne — "should auld acquaintance be forgot". Zullen we de oude tijden vergeten? Nooit, dames en heren. Zeker deze twintig dagen niet. Uw verslaggever geeft toe dat hij tijdens het inzingen heel even iets in zijn oog had. Stuifmeel van de heide, vermoedelijk. Lila stuifmeel.',
    'Rest mij de einduitslag. De gele trui, de groene trui, de bolletjestrui en het roze petje van deze reis gaan allemaal, met overmacht, naar dezelfde renner: Heidi. De jury was unaniem. Het podium is van haar. En de allermooiste man ter wereld — verkozen, dit jaar, u wist het — buigt diep, en geeft de microfoon over aan het gewone leven. Tot de volgende koers. Slotwoord van coach Lavreysen: "Uitfietsen, allemaal. En volgend jaar gewoon weer trainen."'
  ],
  film:{ kicker:'DE FINALE', titel:'De grote slotquiz',
    body:'Geen nieuwe film vandaag — vandaag is de reis zelf de film. Hieronder wacht de slotquiz over twintig dagen romantiek: vijf vragen, alles komt terug. En in het album staat de eindstand van de sterren en de blauw-lila-verzameling.',
    loc:'<b>Laatste tip voor op het vliegveld:</b> zet bij het opstijgen "500 Miles" op, kijk uit het raampje tot Schotland onder de wolken verdwijnt, en zeg het monster gedag. Het vindt jou heus nog wel een keer terug.' },
  toen:'"Auld Lang Syne", het beroemdste afscheidslied ter wereld, schreef Robert Burns in 1788 op basis van een oud Schots volkslied. Het wordt op oudejaarsavond gezongen van Tokio tot New York — maar het is en blijft een Schots lied over vrienden, herinneringen en één glas op de goede oude tijd.',
  quiz:[
    { q:'SLOTVRAAG 1 — Welke twee films uit deze reis komen uit de pen van dezelfde schrijver, David Nicholls?',
      opts:['Notting Hill en Love Actually','Starter for Ten en One Day','Miss Potter en Brief Encounter','Poldark en Outlander'],
      a:1, uitleg:'Starter for Ten (Bristol, dag 6) en One Day (Edinburgh, dag 18). Begin en einde van de reis, één schrijver.' },
    { q:'SLOTVRAAG 2 — Wat verbindt station Carnforth met jullie treinreis van dag 9?',
      opts:['Daar stapten jullie over','Het is het station van Brief Encounter, aan diezelfde lijn','Het is het oudste station van Engeland','Daar begint de Harry Potter-trein'],
      a:1, uitleg:'De romantischste stationsklok ter wereld hangt aan de lijn waarover jullie naar het Lake District reden.' },
    { q:'SLOTVRAAG 3 — In welke twee zussenboeken kwamen jullie tijdens deze reis letterlijk in het decor terecht?',
      opts:['De zeven zussen en De stormzus','De schaduwzus (Lake District) en De maanzus (Hooglanden)','De parelzus en De zonzus','De verdwenen zus en Atlas'],
      a:1, uitleg:'Flora MacNichol aan Esthwaite Water én Tiggy op Kinnaird — plus Kitty die uit Leith vertrok. Riley reisde gewoon met jullie mee.' },
    { q:'SLOTVRAAG 4 — Welke kleur verbond stiekem de hele reis?',
      opts:['Rood en goud','Blauw en lila','Groen en wit','Alle kleuren van Bridgerton'],
      a:1, uitleg:'Van de blauwe deur tot Bristol blue, van mauve tot de heide: twintig verstopte weetjes lang. Kijk in het album of je ze allemaal hebt.' },
    { q:'SLOTVRAAG 5 — Wie werd dit jaar verkozen tot allermooiste man ter wereld?',
      opts:['Harrie Lavreysen','Jamie Fraser','Jeroen Stekelenburg','Mr. Darcy'],
      a:2, uitleg:'U dacht toch niet dat hij de reis zou afsluiten zonder het nog één keer te noemen? De jury was unaniem, dames en heren. Unaniem.' }
  ],
  ster:null,
  weetje:{ titel:'IETS BLAUWS · 20 · DE LAATSTE', text:'In 1990 draaide ruimtesonde Voyager 1 zich om en fotografeerde de aarde van zes miljard kilometer afstand: één bleekblauw stipje in het donker. "Kijk naar dat puntje," schreef Carl Sagan. "Dat is thuis. Daarop woont iedereen van wie je ooit hebt gehouden." De blauwste romantiek die er bestaat — en jullie vliegen er vandaag overheen naar huis.' },
  pilates:{ naam:'De vliegtuig-finale', quote:'"Laatste etappe. Uitfietsen op 10 kilometer hoogte." — Harrie',
    stappen:[
      'In je vliegtuigstoel: cirkel 10 keer met beide enkels, beide kanten op.',
      'Doe de schouderbladen-in-de-achterzakken van dag 13: 8 keer, 5 tellen vast.',
      'Dan de bekkenbodem-lift van dag 1 — waar het allemaal begon: 10 keer.',
      'Sluit af met 5 lange ademhalingen: 4 tellen in, 6 tellen uit. Ogen dicht. Reis afgerond. Chapeau, zegt Harrie. Chapeau, zegt iedereen.'
    ], trein:true }
}
];
