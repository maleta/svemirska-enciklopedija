window.SECTIONS = window.SECTIONS || {}
window.SECTIONS['mars'] = {
  title: 'Mars',
  items: [
    // --- Roveri ---
    {
      group: 'Roveri',
      name: 'Perseverance',
      subtitle: 'Mars 2020 rover',
      status: 'active',
      year: 2020,
      modelUrl: 'models/perseverance.glb',
      scaleH: 2.2,
      scaleW: 3.0,
      facts: [
        { label: 'Lansiranje', value: '30. jul. 2020.' },
        { label: 'Sletanje', value: '18. feb. 2021.' },
        { label: 'Lokacija', value: 'Krater Jezero, Mars' },
        { label: 'Masa', value: '1.025 kg' },
        { label: 'Brzina kretanja', value: 'do 152 m/h' },
        { label: 'Agencija', value: 'NASA JPL' }
      ],
      description: 'Rover Perseverance je NASA-in najnapredniji marsovski rover. Sleteo je u krateru Jezero, nekadasnjem jezerskom koritu, u potrazi za znacima drevnog mikrobijalnog zivota. Pored sakupljanja uzoraka stena za buduci povratak na Zemlju, rover je dovezao i helikopter Ingenuity koji je ostvario prve motorne letove na drugoj planeti.',
      capabilities: [
        'SHERLOC UV spektrometar za organske molekule',
        'PIXL rendgenski spektrometar',
        'Mastcam-Z stereo zum kamera',
        'MOXIE generator kiseonika iz CO2',
        'SuperCam laser i spektrometar',
        'RIMFAX georadar',
        'Sistem za sakupljanje uzoraka stena'
      ],
      videos: [
        { title: 'Perseverance Rover\'s Descent and Touchdown on Mars (Official NASA Video)', url: 'https://www.youtube.com/watch?v=4czjS9h4Fpg', channel: 'NASA' }
      ],
      link: 'https://science.nasa.gov/mission/mars-2020-perseverance/'
    },
    {
      group: 'Roveri',
      name: 'Curiosity',
      subtitle: 'Mars Science Laboratory',
      status: 'active',
      year: 2011,
      modelUrl: 'models/curiosity.glb',
      scaleH: 2.1,
      scaleW: 2.8,
      facts: [
        { label: 'Lansiranje', value: '26. nov. 2011.' },
        { label: 'Sletanje', value: '6. avg. 2012.' },
        { label: 'Lokacija', value: 'Krater Gale, Mars' },
        { label: 'Masa', value: '899 kg' },
        { label: 'Predjena razdaljina', value: '>35 km' },
        { label: 'Agencija', value: 'NASA JPL' }
      ],
      description: 'Rover Curiosity je auto-velicine laboratorija koja je sletela na Mars inovativnom "sky crane" metodom. Kroz analize stena i tla, potvrdio je da je Mars nekada imao uslove pogodne za mikrobski zivot - vodene tokove i blago hemijsko okruzenje. I dalje je aktivan, penjuci se planinom Eolida u centru kratera Gale i proucavajuci istoriju Marsove klime.',
      capabilities: [
        'ChemCam laserski spektrometar',
        'SAM hemijska laboratorija',
        'Mastcam kamera',
        'APXS alfa-cesticni spektrometar',
        'CheMin mineroloski analizator',
        'RAD detektor radijacije',
        'DAN detektor neutrona za vodu'
      ],
      videos: [
        { title: '7 Minutes of Terror: The Challenges of Getting to Mars', url: 'https://www.youtube.com/watch?v=Ki_Af_o9Q9s', channel: 'NASA JPL' }
      ],
      link: 'https://science.nasa.gov/mission/msl-curiosity/'
    },
    {
      group: 'Roveri',
      name: 'Opportunity',
      subtitle: 'Mars Exploration Rover B',
      status: 'retired',
      year: 2003,
      modelUrl: 'models/opportunity.glb',
      scaleH: 1.5,
      scaleW: 2.3,
      facts: [
        { label: 'Lansiranje', value: '7. jul. 2003.' },
        { label: 'Sletanje', value: '24. jan. 2004.' },
        { label: 'Kraj misije', value: '13. feb. 2019.' },
        { label: 'Trajanje misije', value: '15 godina' },
        { label: 'Predjena razdaljina', value: '45,16 km' },
        { label: 'Agencija', value: 'NASA JPL' }
      ],
      description: 'Rover Opportunity planiran je da traje samo 90 marsovskih dana, ali je radio neverovatnih 15 godina. Presao je 45 kilometara i napravio vise od 217.000 slika. Pronasao je neporecive dokaze da je Mars nekada bio mokar - hematitske "bobice" i minerale koji se formiraju u prisustvu vode. Misija je zavrsena kada je pescana oluja pokrila solarne ploce, a poslednja poruka je bila poput "baterija mi je prazna, tmurno je".',
      capabilities: [
        'Panoramska kamera (Pancam)',
        'Mikroskopski snimac (MI)',
        'Mini-TES termalni spektrometar',
        'Spectrometar za alfa cestice',
        'Brusni alat za stene (RAT)',
        'Solarne ploce za napajanje'
      ],
      videos: [
        { title: 'Could We Have Saved the Opportunity Rover?', url: 'https://www.youtube.com/watch?v=_sBJ_tSn0Mk', channel: 'SciShow Space' }
      ],
      link: 'https://science.nasa.gov/mission/mer/'
    },
    {
      group: 'Roveri',
      name: 'Spirit',
      subtitle: 'Mars Exploration Rover A',
      status: 'retired',
      year: 2003,
      sketchfabId: 'f0d5d2f6b3b840fcaf7e04373af5609a',
      scaleH: 1.5,
      scaleW: 2.3,
      facts: [
        { label: 'Lansiranje', value: '10. jun. 2003.' },
        { label: 'Sletanje', value: '4. jan. 2004.' },
        { label: 'Kraj misije', value: '25. maj 2011.' },
        { label: 'Lokacija', value: 'Krater Gusev, Mars' },
        { label: 'Predjena razdaljina', value: '7,73 km' },
        { label: 'Agencija', value: 'NASA JPL' }
      ],
      description: 'Spirit je bio blizanac rovera Opportunity i prvi od dva MER rovera koji je sleteo na Mars. Planiran da radi 90 dana, Spirit je istrazivao krater Gusev vise od sest godina. Popeo se na brda Columbia Hills i pronasao minerale koji nastaju u prisustvu vode, dokazujuci da je Mars nekada bio vlazna planeta. Rover je stao u mekim pescanim naslagama 2009. godine i poslednji signal poslao u martu 2010.',
      capabilities: [
        'Panoramska kamera (Pancam)',
        'Mikroskopski snimac (MI)',
        'Mini-TES termalni spektrometar',
        'Alfa-cesticni rendgenski spektrometar (APXS)',
        'Brusni alat za stene (RAT)',
        'Solarne ploce za napajanje'
      ],
      videos: [
        { title: 'Mars Exploration Rover: Spirit Landing', url: 'https://www.youtube.com/watch?v=MWk-umZm86U', channel: 'NASA' },
        { title: 'The Mars Rovers: Spirit & Opportunity', url: 'https://www.youtube.com/watch?v=OMHMb1VFzJQ', channel: 'SciShow Space' }
      ],
      link: 'https://science.nasa.gov/mission/mer-spirit/'
    },
    {
      group: 'Roveri',
      name: 'Sojourner',
      subtitle: 'Prvi rover na Marsu - samo 10,5 kg',
      status: 'retired',
      year: 1997,
      sketchfabId: '8b3810e7cd804bd6b0009520c67984c6',
      scaleH: 0.3,
      scaleW: 0.65,
      facts: [
        { label: 'Lansiranje', value: '4. dec. 1996.' },
        { label: 'Sletanje', value: '4. jul. 1997.' },
        { label: 'Kraj misije', value: '27. sep. 1997.' },
        { label: 'Lokacija', value: 'Ares Vallis, Mars' },
        { label: 'Masa', value: '10,5 kg' },
        { label: 'Agencija', value: 'NASA JPL' }
      ],
      description: 'Sojourner je bio prvi rover koji se ikada kretao po povrsini druge planete. Tezak samo 10,5 kilograma i dugacak 65 centimetara, ovaj mali sestotockasi robot je demonstrirao da je autonomna eksploracija Marsa moguca. Tokom 83 marsovska dana presao je oko 100 metara i analizirao hemijski sastav 16 stena i uzoraka tla. Nikada se nije udaljio vise od 12 metara od svog lendera.',
      capabilities: [
        'APXS alfa-proton rendgenski spektrometar',
        'Tri kamere za navigaciju i snimanje',
        'Solarne ploce za napajanje',
        'Sest tockova sa nezavisnom kontrolom',
        'Laserski sistem za izbegavanje prepreka',
        'Komunikacija preko lendera kao bazne stanice'
      ],
      videos: [
        { title: 'Mars Pathfinder: 20th Anniversary', url: 'https://www.youtube.com/watch?v=XvVOgS9jWn0', channel: 'NASA JPL' }
      ],
      link: 'https://science.nasa.gov/mission/mars-pathfinder/'
    },
    {
      group: 'Roveri',
      name: 'Zhurong',
      subtitle: 'Kineski rover - prvi van americke eksploracije',
      status: 'retired',
      year: 2021,
      sketchfabId: null,
      scaleH: 1.85,
      scaleW: 2.0,
      facts: [
        { label: 'Lansiranje', value: '23. jul. 2020.' },
        { label: 'Sletanje', value: '14. maj 2021.' },
        { label: 'Status', value: 'Hibernacija od maja 2022.' },
        { label: 'Lokacija', value: 'Utopia Planitia, Mars' },
        { label: 'Masa', value: '240 kg' },
        { label: 'Agencija', value: 'CNSA' }
      ],
      description: 'Zhurong je kineski marsovski rover imenovan po drevnom bogu vatre, deo misije Tianwen-1. Kina je postala treca zemlja koja je uspesno sletela na Mars i druga koja je aktivirala rover na povrsini. Rover je radio 347 sola, tri puta duze od planiranih 90, istrazujuci ravnicu Utopia Planitia. Radarom je otkrio podzemne geoloske strukture i znake drevne vode. Usao je u hibernaciju u maju 2022. i nije se probudio.',
      capabilities: [
        'Georadar za podzemno skeniranje',
        'Mars klimatska stanica (MCS)',
        'Multispektralna kamera za minerale',
        'Navigacione i terenske kamere',
        'Magnetometar za povrsinska merenja',
        'Laserski spektrometar (MarSCoDe)'
      ],
      videos: [
        { title: 'China\'s Zhurong Rover Landing and Driving on Mars', url: 'https://www.youtube.com/watch?v=IG2hJ2LVRXQ', channel: 'CCTV' },
        { title: 'China Lands on Mars: Zhurong Rover Tianwen-1', url: 'https://www.youtube.com/watch?v=FTDQiiKikMw', channel: 'Scott Manley' }
      ],
      link: 'https://www.planetary.org/space-missions/tianwen-1'
    },
    {
      group: 'Roveri',
      name: 'Ingenuity',
      subtitle: 'Mars helikopter - prvi motorni let na drugoj planeti',
      status: 'retired',
      year: 2020,
      modelUrl: 'models/ingenuity.glb',
      scaleH: 0.49,
      scaleW: 1.2,
      facts: [
        { label: 'Lansiranje', value: '30. jul. 2020.' },
        { label: 'Sletanje na Mars', value: '18. feb. 2021.' },
        { label: 'Prvi let', value: '19. apr. 2021.' },
        { label: 'Ukupno letova', value: '72' },
        { label: 'Masa', value: '1,8 kg' },
        { label: 'Agencija', value: 'NASA JPL' }
      ],
      description: 'Ingenuity je mali helikopter koji je stigao na Mars vezan za trbuh rovera Perseverance. Dana 19. aprila 2021. ostvario je prvi motorni let na drugoj planeti - istorijski trenutak poput prvog leta brace Wright, samo 117 godina kasnije. Prvobitno planiran za samo 5 demonstracionih letova, Ingenuity je obavio 72 leta pre nego sto je januara 2024. morao biti povucen zbog ostecenja sva cetiri rotora pri sletanju.',
      capabilities: [
        'Autonomni let u retkoj Marsovoj atmosferi',
        'Navigaciona kamera za teren',
        'Solarne celije sa baterijom',
        'Dvostruki kontra-rotirajuci rotori',
        'Komunikacija sa roverom kao baznom stanicom'
      ],
      videos: [
        { title: 'How this helicopter survived 1004 days on Mars, then disappeared...', url: 'https://www.youtube.com/watch?v=20vUNgRdB4o', channel: 'Veritasium' },
        { title: 'First Video of NASA\'s Ingenuity Mars Helicopter in Flight (High-Res)', url: 'https://www.youtube.com/watch?v=wMnOo2zcjXA', channel: 'NASA JPL' }
      ],
      link: 'https://science.nasa.gov/mission/ingenuity-mars-helicopter/'
    },
    // --- Landeri ---
    {
      group: 'Landeri',
      name: 'InSight',
      subtitle: 'Prva seizmolaska stanica na Marsu',
      status: 'retired',
      year: 2018,
      sketchfabId: 'ccc5af6f998c4887b30591e13e239390',
      scaleH: 1.5,
      scaleW: 2.0,
      facts: [
        { label: 'Lansiranje', value: '5. maj 2018.' },
        { label: 'Sletanje', value: '26. nov. 2018.' },
        { label: 'Kraj misije', value: '21. dec. 2022.' },
        { label: 'Lokacija', value: 'Elysium Planitia, Mars' },
        { label: 'Masa', value: '358 kg' },
        { label: 'Agencija', value: 'NASA JPL' }
      ],
      description: 'InSight je bio NASA-in lender dizajniran da prouci unutrasnjost Marsa - prvi put da je seizmometar postavljen na drugu planetu od programa Apollo. Tokom cetiri godine rada, detektovao je preko 1.300 marsotresa i otkrio detalje o jezgru, omiltacu i kori Marsa. Podaci su pokazali da je Mars i dalje seizmicki aktivan. Misija je zavrsena kada je prasina prekrila solarne panele i onemogucila punjenje baterija.',
      capabilities: [
        'SEIS seizmometar za marsotrese',
        'HP3 sonda za merenje toplotnog fluksa',
        'RISE precizno merenje rotacije Marsa',
        'Meteoroloska stanica APSS',
        'Robotska ruka za postavljanje instrumenata',
        'Kamera za snimanje okoline (ICC i IDC)'
      ],
      videos: [
        { title: 'Mission Control Live: NASA InSight Mars Landing', url: 'https://www.youtube.com/watch?v=bGD_YF64Nwk', channel: 'NASA' },
        { title: 'NASA InSight\'s Final Images of Mars', url: 'https://www.youtube.com/watch?v=IvqOEz1MXMI', channel: 'NASA JPL' }
      ],
      link: 'https://science.nasa.gov/mission/insight/'
    },
    {
      group: 'Landeri',
      name: 'Phoenix',
      subtitle: 'Polarni lender - prvi dodir vode na Marsu',
      status: 'retired',
      year: 2007,
      sketchfabId: null,
      scaleH: 1.5,
      scaleW: 2.2,
      facts: [
        { label: 'Lansiranje', value: '4. avg. 2007.' },
        { label: 'Sletanje', value: '25. maj 2008.' },
        { label: 'Kraj misije', value: '2. nov. 2008.' },
        { label: 'Lokacija', value: 'Vastitas Borealis, Mars' },
        { label: 'Masa', value: '350 kg' },
        { label: 'Agencija', value: 'NASA / Univerzitet Arizona' }
      ],
      description: 'Phoenix je bio NASA-in polarni lender koji je sleteo u arkticki region Marsa i prvi put direktno potvrdio prisustvo vodenog leda ispod povrsine. Robotska ruka je iskopala rovove u tlu i otkrila bele grudvice koje su sublimovale u roku od nekoliko dana - nedvosmislen dokaz leda. Misija je takodje otkrila perhlorat u tlu, hemikaliju koja moze sluziti kao izvor energije za mikrobe. Lender je radio pet meseci pre nego sto ga je marsovska zima ugasila.',
      capabilities: [
        'Robotska ruka za kopanje do 50 cm dubine',
        'TEGA termalni analizator gasova',
        'MECA mikroskop i hemijska laboratorija',
        'Stereo kamera sa panoramskim snimanjem',
        'Meteoroloski stub sa LIDAR-om',
        'Detekcija vodenog leda u tlu'
      ],
      videos: [
        { title: 'Phoenix Mars Lander: Entry, Descent, and Landing', url: 'https://www.youtube.com/watch?v=SLo9m2P2sKI', channel: 'NASA JPL' },
        { title: 'Phoenix Mars Mission: Onto the Ice', url: 'https://www.youtube.com/watch?v=sAyzee6aDCc', channel: 'PBS' }
      ],
      link: 'https://science.nasa.gov/mission/mars-phoenix/'
    },
    {
      group: 'Landeri',
      name: 'Viking 1',
      subtitle: 'Prvi uspesni lender na Marsu',
      status: 'retired',
      year: 1975,
      sketchfabId: '709ac359e6444e68a3adec676d06633b',
      scaleH: 1.5,
      scaleW: 2.0,
      facts: [
        { label: 'Lansiranje', value: '20. avg. 1975.' },
        { label: 'Sletanje', value: '20. jul. 1976.' },
        { label: 'Kraj misije', value: '13. nov. 1982.' },
        { label: 'Lokacija', value: 'Chryse Planitia, Mars' },
        { label: 'Masa lendera', value: '572 kg' },
        { label: 'Agencija', value: 'NASA' }
      ],
      description: 'Viking 1 je ostvario prvo uspesno sletanje na Mars 20. jula 1976. godine i poslao prvu fotografiju sa povrsine crvene planete. Lender je radio neverovatnih sest godina, daleko iznad planiranih 90 dana. Sadrzao je tri bioloska eksperimenta za trazenje zivota, ali rezultati su ostali nejednoznacni i predmet debata do danas. Orbiter je mapirao 97% Marsove povrsine i vratio preko 50.000 slika.',
      capabilities: [
        'Tri bioloska eksperimenta za detekciju zivota',
        'Gasni hromatograf - maseni spektrometar',
        'Meteoroloska stanica',
        'Seizmometar za detekciju marsotresa',
        'Kamera za panoramske slike',
        'Robotska ruka za uzorkovanje tla'
      ],
      videos: [
        { title: 'Viking 1: First Spacecraft on Mars', url: 'https://www.youtube.com/watch?v=EALVBS-vJac', channel: 'NASA JPL' },
        { title: 'The Viking Mars Missions', url: 'https://www.youtube.com/watch?v=BbRNn8X6SeQ', channel: 'NASA' }
      ],
      link: 'https://science.nasa.gov/mission/viking-1/'
    },
    {
      group: 'Landeri',
      name: 'Viking 2',
      subtitle: 'Drugi Mars lender - Utopia Planitia',
      status: 'retired',
      year: 1975,
      sketchfabId: '709ac359e6444e68a3adec676d06633b',
      scaleH: 1.5,
      scaleW: 2.0,
      facts: [
        { label: 'Lansiranje', value: '9. sep. 1975.' },
        { label: 'Sletanje', value: '3. sep. 1976.' },
        { label: 'Kraj misije', value: '11. apr. 1980.' },
        { label: 'Lokacija', value: 'Utopia Planitia, Mars' },
        { label: 'Masa lendera', value: '572 kg' },
        { label: 'Agencija', value: 'NASA' }
      ],
      description: 'Viking 2 je bio drugi lender u programu Viking, identican svom blizancu Viking 1. Sleteo je u ravnicu Utopia Planitia, gde je nasao tlo bogato gvozdjem koje daje Marsu crvenu boju. Seizmometar na Viking 2 je bio jedini funkcionalan u programu i registrovao je moguce marsotrese. Lender je radio cetiri godine i vratio hiljade slika, ukljucujuci zimske prizore sa mrazom na tlu.',
      capabilities: [
        'Tri bioloska eksperimenta za detekciju zivota',
        'Gasni hromatograf - maseni spektrometar',
        'Meteoroloska stanica',
        'Funkcionalan seizmometar',
        'Kamera za panoramske slike',
        'Robotska ruka za uzorkovanje tla'
      ],
      videos: [
        { title: 'Viking 2 on Mars', url: 'https://www.youtube.com/watch?v=GDB1Ra0ZZQM', channel: 'NASA JPL' }
      ],
      link: 'https://science.nasa.gov/mission/viking-2/'
    },
    {
      group: 'Landeri',
      name: 'Mars Pathfinder',
      subtitle: 'Lender koji je doneo prvog rovera na Mars',
      status: 'retired',
      year: 1996,
      sketchfabId: '79d6dba490864f6d8e44565c8a8f81a8',
      scaleH: 1.0,
      scaleW: 2.5,
      facts: [
        { label: 'Lansiranje', value: '4. dec. 1996.' },
        { label: 'Sletanje', value: '4. jul. 1997.' },
        { label: 'Kraj misije', value: '27. sep. 1997.' },
        { label: 'Lokacija', value: 'Ares Vallis, Mars' },
        { label: 'Masa', value: '264 kg' },
        { label: 'Agencija', value: 'NASA JPL' }
      ],
      description: 'Mars Pathfinder je bio revolucionarna NASA-ina misija koja je prva koristila vazdusne jastuke za sletanje na Mars. Preimenovan u Carl Sagan Memorial Station nakon sletanja, lender je posluzio kao bazna stanica za rover Sojourner. Vratio je 2,3 milijarde bita podataka, ukljucujuci 16.500 slika sa lendera i 550 sa rovera. Bio je jedna od prvih velikih svemirskih misija internet ere, a NASA-in sajt je tog dana oborio rekorde posete.',
      capabilities: [
        'ASI/MET meteoroloski instrumenti',
        'IMP stereo kamera sa filterima',
        'Sistem vazdusnih jastuka za sletanje',
        'Komunikacioni rile za rover Sojourner',
        'Eksperiment magnetnih svojstava prasine',
        'Vetrokaz za merenje vetra'
      ],
      videos: [
        { title: 'Mars Pathfinder: 20th Anniversary', url: 'https://www.youtube.com/watch?v=XvVOgS9jWn0', channel: 'NASA JPL' },
        { title: 'Mars Pathfinder Landing - July 4, 1997', url: 'https://www.youtube.com/watch?v=JFIgnElVfpg', channel: 'NASA' }
      ],
      link: 'https://science.nasa.gov/mission/mars-pathfinder/'
    },
    // --- Orbiteri ---
    {
      group: 'Orbiteri',
      name: 'Mars Reconnaissance Orbiter',
      subtitle: 'NASA orbiter - HiRISE kamera za Mars',
      status: 'active',
      year: 2005,
      modelUrl: 'models/mro.glb',
      scaleH: 6.5,
      scaleW: 13.6,
      facts: [
        { label: 'Lansiranje', value: '12. avg. 2005.' },
        { label: 'Orbita', value: 'Mars (od mar. 2006.)' },
        { label: 'Visina orbite', value: '~250 x 320 km' },
        { label: 'Masa', value: '2.180 kg' },
        { label: 'Dimenzije', value: '~6,5 x 13,6 m (sa panelima)' },
        { label: 'Instrument', value: 'HiRISE (25 cm/px)' },
        { label: 'Agencija', value: 'NASA JPL' }
      ],
      description: 'Mars Reconnaissance Orbiter (MRO) je NASA-in najvazniji orbiter oko Marsa. Njegova HiRISE kamera pravi fotografije Marsove povrsine u rezoluciji od 25 cm po pikselu - dovoljno da se vide kamenje velicine stola. MRO je takodje kljucni komunikacioni rele za rovere na povrsini, prenosi vise od 85% svih podataka sa Marsa do Zemlje. Otkrio je sezonske tokove slane vode i detaljno mapirao minerale na povrsini.',
      capabilities: [
        'HiRISE kamera (25 cm/px rezolucija)',
        'CTX kontekstna kamera',
        'CRISM mineroloski spektrometar',
        'SHARAD radar za podpovrsinu',
        'MCS klimatski sondazni instrument',
        'Komunikacioni rele za rovere'
      ],
      videos: [
        { title: 'Magnificent Mars: 10 Years of Mars Reconnaissance Orbiter', url: 'https://www.youtube.com/watch?v=bdHkgtLgcSY', channel: 'NASA Jet Propulsion Laboratory' }
      ],
      link: 'https://science.nasa.gov/mission/mars-reconnaissance-orbiter/'
    },
    {
      group: 'Orbiteri',
      name: 'MAVEN',
      subtitle: 'Istrazivac Marsove gornje atmosfere',
      status: 'yellow',
      year: 2013,
      modelUrl: 'models/maven.glb',
      scaleH: 2.3,
      scaleW: 11.4,
      facts: [
        { label: 'Lansiranje', value: '18. nov. 2013.' },
        { label: 'Orbita', value: 'Mars (od sep. 2014.)' },
        { label: 'Visina orbite', value: '132 x 4.570 km' },
        { label: 'Masa', value: '2.550 kg' },
        { label: 'Dimenzije', value: '~11,4 x 2,3 m (sa panelima)' },
        { label: 'Fokus', value: 'Gornja atmosfera i jonos.' },
        { label: 'Agencija', value: 'NASA GSFC' }
      ],
      description: 'MAVEN (Mars Atmosphere and Volatile EvolutioN) istrazuje kako je Mars izgubio svoju gustu atmosferu i povrsinsku vodu. Merenjem brzine kojom solarni vetar odnosi cestice iz gornje atmosfere, MAVEN je pokazao da je Mars nekada imao dovoljno gustu atmosferu za tecnu vodu, ali ju je izgubio tokom milijardi godina. Danas sluzi i kao komunikacioni rele za povrsinske misije.',
      capabilities: [
        'NGIMS neutralni gasni spektrometar',
        'IUVS ultravioletni spektrometar',
        'SWIA analizator solarnog vetra',
        'SEP energetski cesticni instrument',
        'LPW talasni instrument',
        'Magnetometar'
      ],
      videos: [
        { title: 'Investigating the Martian Atmosphere', url: 'https://www.youtube.com/watch?v=dNakyt-D47U', channel: 'NASAexplorer' },
        { title: 'Solar Wind Strips the Martian Atmosphere', url: 'https://www.youtube.com/watch?v=5V49yL4pe2E', channel: 'NASA Goddard' }
      ],
      link: 'https://science.nasa.gov/mission/maven/'
    },
    {
      group: 'Orbiteri',
      name: 'Mars Odyssey',
      subtitle: 'Najdugovecniji aktivni Marsov orbiter',
      status: 'active',
      year: 2001,
      modelUrl: 'models/mars-odyssey.glb',
      scaleH: 2.2,
      scaleW: 5.7,
      facts: [
        { label: 'Lansiranje', value: '7. apr. 2001.' },
        { label: 'Orbita', value: 'Mars (od okt. 2001.)' },
        { label: 'Trajanje misije', value: '25+ godina' },
        { label: 'Masa', value: '725 kg' },
        { label: 'Dimenzije', value: '~5,7 x 2,2 m (sa panelom)' },
        { label: 'Instrument', value: 'THEMIS (term. kamera)' },
        { label: 'Agencija', value: 'NASA JPL' }
      ],
      description: 'Mars Odyssey je najduze aktivna misija u orbiti oko bilo koje planete osim Zemlje. Lansiran 2001. godine, otkrio je ogromne zalihe vodenog leda ispod Marsove povrsine koristeci svoj gama-zracni spektrometar. Njegova THEMIS termalna kamera mapirala je minerale na celoj povrsini Marsa. Decenijama sluzi kao kljucni komunikacioni rele za rovere na povrsini.',
      capabilities: [
        'THEMIS termalna kamera',
        'GRS gama-zracni spektrometar',
        'MARIE radijacioni monitor',
        'Komunikacioni rele za povrsinske misije',
        'Mapiranje vodenog leda pod povrsinom'
      ],
      videos: [
        { title: 'What Would Mars Look Like if an Astronaut Could Orbit the Planet?', url: 'https://www.youtube.com/watch?v=gm_g93wNj_8', channel: 'NASA Jet Propulsion Laboratory' }
      ],
      link: 'https://science.nasa.gov/mission/odyssey/'
    },
    {
      group: 'Orbiteri',
      name: 'Mars Express',
      subtitle: 'ESA misija - radar za podzemnu vodu',
      status: 'active',
      year: 2003,
      sketchfabId: '5461ecbfcc7c4ff098aa7acb3ee40a89',
      scaleH: 1.8,
      scaleW: 12.0,
      facts: [
        { label: 'Lansiranje', value: '2. jun. 2003.' },
        { label: 'Orbita', value: 'Mars (od dec. 2003.)' },
        { label: 'Trajanje misije', value: '22+ godina' },
        { label: 'Masa', value: '1.120 kg' },
        { label: 'Dimenzije', value: '~12,0 x 1,8 m (sa panelima)' },
        { label: 'Instrument', value: 'MARSIS (radar)' },
        { label: 'Agencija', value: 'ESA' }
      ],
      description: 'Mars Express je prva planetarna misija Evropske svemirske agencije. Njen MARSIS radar je napravio revolucionarno otkrice - pronasao je dokaze za jezero tecne vode ispod Marsovog juznog pola, zakopano pod slojem leda debljine oko 1,5 km. Mars Express je takodje napravio najpreciznije 3D mape Marsove povrsine pomocu HRSC stereo kamere. Beagle 2 lander je sleteo ali nije uspeo da otvori solarne panele, blokiravsi komunikacionu antenu.',
      capabilities: [
        'HRSC stereo kamera visoke rezolucije',
        'OMEGA mineroloski spektrometar',
        'MARSIS radar za podzemnu vodu',
        'PFS planetarni Furije spektrometar',
        'SPICAM UV/IR atmosferski analizator'
      ],
      videos: [
        { title: 'Mars Express Finds More Underground Water on Mars', url: 'https://www.youtube.com/watch?v=Am0yFQJIGOs', channel: 'European Space Agency, ESA' },
        { title: 'Fly Across Nili Fossae with ESA\'s Mars Express', url: 'https://www.youtube.com/watch?v=hp_qInpfY5A', channel: 'European Space Agency, ESA' }
      ],
      link: 'https://www.esa.int/Science_Exploration/Space_Science/Mars_Express'
    },
    {
      group: 'Orbiteri',
      name: 'Tianwen-1',
      subtitle: 'Kineska misija na Marsu',
      status: 'active',
      year: 2020,
      scaleH: 3.4,
      scaleW: 7.5,
      facts: [
        { label: 'Lansiranje', value: '23. jul. 2020.' },
        { label: 'Orbita', value: 'Mars (od feb. 2021.)' },
        { label: 'Masa', value: '5.000 kg (ukupno)' },
        { label: 'Dimenzije', value: '~7,5 x 3,4 m (sa panelima)' },
        { label: 'Rover', value: 'Zhurong (Utopia Planitia)' },
        { label: 'Agencija', value: 'CNSA' }
      ],
      description: 'Tianwen-1 je prva kineska medjuplanetarna misija koja je uspesno dosla do Marsa. Misija je ukljucivala orbiter, lander i rover Zhurong - Kina je postala druga zemlja koja je uspesno operisala roverom na Marsu. Orbiter nastavlja da kruzI oko Marsa, mapira povrsinu i proucava atmosferu i magnetosferu. Rover Zhurong je presao oko 2 km pre nego sto je usao u hibernaciju.',
      capabilities: [
        'Kamera srednje rezolucije (2m/px)',
        'Multispektralna kamera',
        'Magnetometar',
        'Rover Zhurong sa radarom',
        'Mineroloski spektrometar'
      ],
      videos: [
        { title: 'China spacecraft makes successful landing on Mars | DW News', url: 'https://www.youtube.com/watch?v=7eyQv31AsnU', channel: 'DW News' }
      ],
      link: 'https://www.cnsa.gov.cn'
    },
    {
      group: 'Orbiteri',
      name: 'Mariner 9',
      subtitle: 'NASA - prvi orbiter oko druge planete',
      status: 'retired',
      year: 1971,
      sketchfabId: '68c6e75815674468923acaeb7b67a7a0',
      scaleH: 2.3,
      scaleW: 6.9,
      facts: [
        { label: 'Lansiranje', value: '30. maj 1971.' },
        { label: 'Ulazak u orbitu', value: '14. nov. 1971.' },
        { label: 'Kraj misije', value: '27. okt. 1972.' },
        { label: 'Orbite oko Marsa', value: '698' },
        { label: 'Masa', value: '974 kg' },
        { label: 'Dimenzije', value: '~2,3 x 6,9 m (sa panelima)' },
        { label: 'Agencija', value: 'NASA JPL' }
      ],
      description: 'Mariner 9 je bio prvi vestacki satelit u orbiti oko druge planete. Kada je stigao do Marsa u novembru 1971, celu planetu je prekrivala ogromna pescana oluja - sonda je morala da saceka mesecima pre nego sto je mogla da fotografise povrsinu. Kada se oluja smirila, Mariner 9 je otkrio vulkan Olimp Mons (najveci u Suncevom sistemu), kanjon Valles Marineris dugacak 4.000 km i recna korita koja ukazuju na nekadanje prisustvo vode. Vratio je 7.329 fotografija koje su pokrile 85% Marsove povrsine.',
      capabilities: [
        'TV kamera za snimanje siroke i uske oblasti',
        'UV spektrometar za atmosferu',
        'IR spektrometar za temperaturu',
        'IR radiometar',
        'Okultacioni eksperiment za gustinu atmosfere',
        'Celestijalna mehanika za gravitaciono polje'
      ],
      videos: [
        { title: 'Carl Sagan on the Mariner 9 Mars Orbiter', url: 'https://www.youtube.com/watch?v=9a79p_Ff1sw', channel: 'NASA JPL' },
        { title: '50 Years Ago: Mariner 9 Orbits Mars', url: 'https://www.youtube.com/watch?v=FnVxAJrk3jQ', channel: 'NASA' }
      ],
      link: 'https://science.nasa.gov/mission/mariner-9/'
    },
    {
      group: 'Orbiteri',
      name: 'Mars Climate Orbiter',
      subtitle: 'NASA - cuveni neuspeh zbog mesanja mernih jedinica',
      status: 'retired',
      year: 1998,
      sketchfabId: 'c78be61d9b864e579d18f745e27608a4',
      scaleH: 2.1,
      scaleW: 2.6,
      facts: [
        { label: 'Lansiranje', value: '11. dec. 1998.' },
        { label: 'Gubitak kontakta', value: '23. sep. 1999.' },
        { label: 'Uzrok neuspeha', value: 'Mesanje metrickih i imperijalnih jedinica' },
        { label: 'Masa', value: '338 kg' },
        { label: 'Dimenzije', value: '~2,1 x 1,6 x 2,0 m (raspon ~2,6 m)' },
        { label: 'Cena misije', value: '327 mil. dolara' },
        { label: 'Agencija', value: 'NASA JPL' }
      ],
      description: 'Mars Climate Orbiter je jedna od najpoznatijih gresaka u istoriji svemirskih letova. Sonda je izgubljena 23. septembra 1999. jer je tim u Lockheed Martin koristio imperijalne jedinice (funta-sekunde) dok je NASA-in tim koristio metricke (njutn-sekunde). Razlika od faktora 4,45 je prouzrokovala pogresnu putanju, pa je sonda usla u Marsovu atmosferu na samo 57 km visine umesto planiranih 226 km i izgorela. Ovaj incident je postao klasicni primer u inzenjerstvu o vaznosti standardizacije mernih jedinica.',
      capabilities: [
        'MARCI kamera za boju i UV (Mars Color Imager)',
        'PMIRR Pressure Modulator IR radiometar',
        'Komunikacioni rele za Mars Polar Lander',
        'Eksperiment za dinamiku atmosfere',
        'UHF rele za buducu Mars mrezu'
      ],
      videos: [
        { title: 'Metric vs Imperial: How NASA Lost a $327 Million Spacecraft', url: 'https://www.youtube.com/watch?v=gNlihFEt68A', channel: 'Everyday Astronaut' },
        { title: 'The Mars Climate Orbiter Disaster', url: 'https://www.youtube.com/watch?v=oroMiFz30_8', channel: 'Primal Space' }
      ],
      link: 'https://science.nasa.gov/mission/mars-climate-orbiter/'
    },
    {
      group: 'Orbiteri',
      name: 'Phobos 2',
      subtitle: 'SSSR - misija do Marsovog meseca Fobosa',
      status: 'retired',
      year: 1988,
      sketchfabId: null,
      scaleH: 3.7,
      scaleW: 4.0,
      facts: [
        { label: 'Lansiranje', value: '12. jul. 1988.' },
        { label: 'Ulazak u orbitu', value: '29. jan. 1989.' },
        { label: 'Gubitak kontakta', value: '27. mar. 1989.' },
        { label: 'Fotografije Fobosa', value: '37 slika (do 40 m/px)' },
        { label: 'Masa', value: '6.220 kg' },
        { label: 'Dimenzije', value: '~3,7 x 4,0 m (telo)' },
        { label: 'Agencija', value: 'IKI (SSSR)' }
      ],
      description: 'Phobos 2 je bila poslednja velika medjuplanetarna misija Sovjetskog Saveza. Uspesno je usla u orbitu oko Marsa i vratila 37 fotografija meseca Fobosa sa rezolucijom do 40 metara. Sonda je trebalo da se priblizi na samo 50 metara od Fobosa i spusti dva lendera, ali je kontakt izgubljen 27. marta 1989. zbog kvara u kompjuteru. Uprkos neuspehu, misija je prikupila vredne podatke o Marsovoj atmosferi, magnetnom polju i infracrvenom spektru Fobosa.',
      capabilities: [
        'VSK TV kamera za snimanje Fobosa',
        'ISM infracrveni spektrometar',
        'ASPERA analizator energetskih cestica',
        'LIMA laserski maseni analizator',
        'Dva Fobos lendera (Hopper i DAS)',
        'Termosken termalni kamera za Mars'
      ],
      videos: [
        { title: 'Phobos 2: The Soviet Mission to Mars Moon', url: 'https://www.youtube.com/watch?v=YvIGFE1UPSg', channel: 'Astrum' },
        { title: 'Soviet Mars Missions - The Phobos Program', url: 'https://www.youtube.com/watch?v=dTlr-JKT0Z0', channel: 'Scott Manley' }
      ],
      link: 'https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=1988-058A'
    },
    {
      group: 'Orbiteri',
      name: 'Nozomi',
      subtitle: 'JAXA - prvi japanski pokusaj misije na Mars',
      status: 'retired',
      year: 1998,
      sketchfabId: null,
      scaleH: 1.6,
      scaleW: 2.5,
      facts: [
        { label: 'Lansiranje', value: '4. jul. 1998.' },
        { label: 'Kraj misije', value: '9. dec. 2003.' },
        { label: 'Cilj', value: 'Mars (orbita - neuspesno)' },
        { label: 'Masa', value: '540 kg (258 kg suva)' },
        { label: 'Dimenzije', value: '~1,6 x 1,6 m (raspon ~2,5 m)' },
        { label: 'Uzrok neuspeha', value: 'Kvar ventila + solarne oluje' },
        { label: 'Agencija', value: 'ISAS (JAXA)' }
      ],
      description: 'Nozomi (jap. "nada") je bio prvi japanski pokusaj slanja sonde na Mars i prva misija ka Marsu izvan SAD i SSSR. Lansiran 1998. godine, trebalo je da prouci gornju Marsovu atmosferu i njenu interakciju sa solarnim vetrom. Medjutim, kvar ventila tokom gravitacionog manevra oko Zemlje doveo je do gubitka goriva, a solarne oluje 2002. ostecile su komunikacione i elektricne sisteme. Sonda je prosla pored Marsa na rastojanju od oko 1.000 km u decembru 2003. bez mogucnosti ulaska u orbitu.',
      capabilities: [
        'NMS neutralni maseni spektrometar',
        'UVS ultravioletni skener za atmosferu',
        'MGF magnetometar',
        'EIS elektronski analizator',
        'LFA niskofrekventni analizator talasa',
        'MDC detektor kosmicke prasine'
      ],
      videos: [
        { title: 'Japan\'s Nozomi Mission to Mars', url: 'https://www.youtube.com/watch?v=iJmxFbJTpCs', channel: 'Astrum' },
        { title: 'Failed Missions to Mars', url: 'https://www.youtube.com/watch?v=C6E_bYM-3UU', channel: 'Scott Manley' }
      ],
      link: 'https://science.nasa.gov/mission/nozomi/'
    },
    {
      group: 'Orbiteri',
      name: 'Mangalyaan (MOM)',
      subtitle: 'Prva indijska medjuplanetarna misija',
      status: 'retired',
      year: 2013,
      sketchfabId: '8719b7a3077643a798c95aec4dbced13',
      scaleH: 1.5,
      scaleW: 2.2,
      facts: [
        { label: 'Lansiranje', value: '5. nov. 2013.' },
        { label: 'Orbita', value: 'Mars (od sep. 2014.)' },
        { label: 'Kraj misije', value: 'Apr. 2022.' },
        { label: 'Masa', value: '1.337 kg' },
        { label: 'Dimenzije', value: '~2,2 x 1,5 m (telo)' },
        { label: 'Cena misije', value: '~74 mil. USD' },
        { label: 'Agencija', value: 'ISRO' }
      ],
      description: 'Mangalyaan (Mars Orbiter Mission) je prva indijska medjuplanetarna misija i najjeftinija marsovska misija ikada - kostala je manje od 74 miliona dolara, jeftinije od holivudskog filma Gravity. Indija je postala prva azijska zemlja koja je dosla do Marsove orbite i jedina zemlja koja je to uspela iz prvog pokusaja. Mangalyaan je proveo osam godina u orbiti, daleko premasisivsi planirano trajanje od sest meseci. Misija je zavrsena u aprilu 2022. kada je ponestalo goriva.',
      capabilities: [
        'MCC kamera u boji',
        'TIS termalni infracrveni spektrometar',
        'MSM senzor za metan',
        'LAP Lyman-alfa fotometar',
        'MENCA neutralni analizator mase'
      ],
      videos: [
        { title: 'What Did India\'s Mars Orbiter Mission See On Mars?', url: 'https://www.youtube.com/watch?v=wLR5VJTiems', channel: 'Astrum' },
        { title: 'India\'s Budget Mission To Mars Explained', url: 'https://www.youtube.com/watch?v=UKHOdEkDjcg', channel: 'Sky News' }
      ],
      link: 'https://www.isro.gov.in/MarsOrbiterMissionSpacecraft.html'
    },
    {
      group: 'Orbiteri',
      name: 'ExoMars TGO',
      subtitle: 'ESA/Roscosmos - traganje za metanom na Marsu',
      status: 'active',
      year: 2016,
      sketchfabId: '77337d3f9f124a4b8e83043cf1f57098',
      scaleH: 2.0,
      scaleW: 17.5,
      facts: [
        { label: 'Lansiranje', value: '14. mar. 2016.' },
        { label: 'Orbita', value: 'Mars (od okt. 2016.)' },
        { label: 'Naucna orbita', value: '~400 km (od apr. 2018.)' },
        { label: 'Masa', value: '4.332 kg' },
        { label: 'Dimenzije', value: '~17,5 x 2,0 m (sa panelima)' },
        { label: 'Fokus', value: 'Gasovi u tragovima (metan)' },
        { label: 'Agencije', value: 'ESA (ranije i Roscosmos)' }
      ],
      description: 'ExoMars Trace Gas Orbiter (TGO) je zajednicka misija ESA i Roskosmosa koja proucava gasove u tragovima u Marsovoj atmosferi, posebno metan koji moze ukazivati na biolosku ili geolosku aktivnost. Nakon godinu dana aerobraking-a, TGO je usao u naucnu orbitu 2018. godine. Njegova CaSSIS kamera snima povrsinu Marsa u boji i stereo rezoluciji, dok NOMAD i ACS instrumenti analiziraju atmosferu sa dosad nevidjenom preciznoscu. TGO takodje sluzi kao komunikacioni rele za povrsinske misije.',
      capabilities: [
        'NOMAD spektrometar za gasove u tragovima',
        'ACS atmosferski hemijski paket',
        'CaSSIS stereo kamera u boji',
        'FREND neutronski detektor',
        'Komunikacioni rele za povrsinske misije'
      ],
      videos: [
        { title: 'ExoMars science', url: 'https://www.youtube.com/watch?v=ZrBdNk_2dHc', channel: 'European Space Agency, ESA' },
        { title: 'ExoMars at Mars', url: 'https://www.youtube.com/watch?v=8fCkdbsHhQE', channel: 'European Space Agency, ESA' }
      ],
      link: 'https://www.esa.int/Science_Exploration/Human_and_Robotic_Exploration/Exploration/ExoMars'
    },
    {
      group: 'Orbiteri',
      name: 'Mars Global Surveyor',
      subtitle: 'Orbiter koji je mapirao ceo Mars',
      status: 'retired',
      year: 1996,
      sketchfabId: null,
      scaleH: 3.0,
      scaleW: 2.0,
      facts: [
        { label: 'Lansiranje', value: '7. nov. 1996.' },
        { label: 'Ulazak u orbitu', value: '12. sep. 1997.' },
        { label: 'Kraj misije', value: '2. nov. 2006.' },
        { label: 'Trajanje misije', value: '10 godina' },
        { label: 'Vraceno slika', value: '>240.000' },
        { label: 'Agencija', value: 'NASA JPL' }
      ],
      description: 'Mars Global Surveyor je bio NASA-in orbiter koji je kruzio oko Marsa punih deset godina i vratio vise podataka nego sve prethodne marsovske misije zajedno. Otkrio je dramaticne dokaze da voda i dalje povremeno tece niz marsovske padine i mapirao kompletnu topografiju planete MOLA laserskim altimetrom. Pronasao je ostatke magnetnog polja i izvidjao lokacije za sletanje tri buducih rovera. Misija je izgubljena 2006. zbog greske u softverskom azuriranju.',
      capabilities: [
        'MOC kamera visokog razlucenja',
        'MOLA laserski altimetar za topografiju',
        'TES termalni emisioni spektrometar',
        'Magnetometar i elektronski reflektometar',
        'Radio nauka za gravitaciono polje',
        'Mars rile za komunikaciju sa lenderima'
      ],
      videos: [
        { title: 'Mars Global Surveyor: Across the Centuries', url: 'https://www.youtube.com/watch?v=MFFzYLPqMDg', channel: 'NASA JPL' }
      ],
      link: 'https://science.nasa.gov/mission/mars-global-surveyor/'
    }
  ]
}
