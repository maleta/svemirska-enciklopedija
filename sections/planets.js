window.SECTIONS = window.SECTIONS || {}
window.SECTIONS['planets'] = {
  title: 'Planete',
  items: [
    {
      group: 'Jupiter i Saturn',
      name: 'Cassini',
      subtitle: 'Cassini-Huygens - misija do Saturna',
      status: 'retired',
      year: 1997,
      modelUrl: 'models/cassini.glb',
      scaleH: 6.7,
      scaleW: 4.0,
      facts: [
        { label: 'Lansiranje', value: '15. okt. 1997.' },
        { label: 'Kraj misije', value: '15. sep. 2017.' },
        { label: 'Trajanje', value: '20 godina' },
        { label: 'Orbite oko Saturna', value: '294' },
        { label: 'Masa', value: '5.700 kg' },
        { label: 'Agencije', value: 'NASA, ESA, ASI' }
      ],
      description: 'Sonda Cassini-Huygens bila je jedna od najambicioznijih svemirskih misija. Provela je 13 godina u orbiti oko Saturna, otkrila nova prstena i proucila Titanovu atmosferu gde je sletela Huygens sonda. Pronasla je subpovrsinski okean slane vode na Enceladusu - jednom od najuzbudljivijih mesta za potencijalni vandzemaljski zivot. Misija je zavrsena kontrolisanim zaranjanjem u Saturn 2017. da bi se zastitili meseci od kontaminacije.',
      capabilities: [
        'ISS kamera za snimanje',
        'RADAR za mapiranje Titana',
        'VIMS vizuelni i infracrveni spektrometar',
        'CIRS kompozitni infracrveni spektrometar',
        'MAG magnetometar',
        'Huygens lander za Titan'
      ],
      videos: [
        { title: 'NASA at Saturn: Cassini\'s Grand Finale', url: 'https://www.youtube.com/watch?v=xrGAQCq9BMU', channel: 'NASA JPL' }
      ],
      link: 'https://science.nasa.gov/mission/cassini/'
    },
    {
      group: 'Jupiter i Saturn',
      name: 'Juno',
      subtitle: 'Istrazivac Jupiterove unutrasnjosti',
      status: 'active',
      year: 2011,
      modelUrl: 'models/juno.glb',
      scaleH: 4.5,
      scaleW: 20,
      facts: [
        { label: 'Lansiranje', value: '5. avg. 2011.' },
        { label: 'Orbita', value: 'Jupiter (od jul. 2016.)' },
        { label: 'Period orbite', value: '~33 dana' },
        { label: 'Masa', value: '3.625 kg' },
        { label: 'Napajanje', value: 'Solarne celije' },
        { label: 'Agencija', value: 'NASA JPL' }
      ],
      description: 'Juno je NASA-ina sonda koja orbira Jupiter od 2016. godine. Njen zadatak je da istrazi unutrasnjost Jupitera - njegovu masu, gravitaciono polje, magnetosferu i atmosferu. Juno je otkrila da Jupiterova atmosfera seze znatno dublje nego sto se mislilo, i da polarne regije izgledaju dramaticno drugacije od ekvatorijalnih. Posebno su fascinantne slike Jupiterovih obojenih oblacnih pojaseva koje je poslala u visokoj rezoluciji.',
      capabilities: [
        'JunoCam kamera u boji',
        'MWR mikro-talasni radiometar',
        'JIRAM infracrveni spektrometar',
        'Gravity Science za merenje gravitacije',
        'MAG magnetometar',
        'JADE detektor cestica'
      ],
      videos: [
        { title: 'Juno Flies Past the Moon Ganymede and Jupiter, With Music by Vangelis', url: 'https://www.youtube.com/watch?v=CC7OJ7gFLvE', channel: 'NASA' }
      ],
      link: 'https://science.nasa.gov/mission/juno/'
    },
    {
      group: 'Jupiter i Saturn',
      name: 'Galileo',
      subtitle: 'Orbiter i atmosferska sonda za Jupiter',
      status: 'retired',
      year: 1989,
      sketchfabId: '19c3c6e0c1b548919d11681065fcf65a',
      scaleH: 5.3,
      scaleW: 4.6,
      facts: [
        { label: 'Lansiranje', value: '18. okt. 1989.' },
        { label: 'Kraj misije', value: '21. sep. 2003.' },
        { label: 'Trajanje', value: '14 godina' },
        { label: 'Orbite oko Jupitera', value: '34' },
        { label: 'Masa', value: '2.380 kg' },
        { label: 'Agencija', value: 'NASA JPL' }
      ],
      description: 'Galileo je bila prva sonda koja je orbitirala Jupiter i prva koja je poslala atmosfersku sondu u atmosferu spoljne planete. Lansirana iz tovarnog prostora Space Shuttle Atlantis 1989. godine, stigla je do Jupitera 1995. Atmosferska sonda je 58 minuta slala podatke dok je tonula u Jupiterovu atmosferu. Galileo je otkrila dokaze o podpovrsinskom okeanu slane vode na Europi i intenzivnu vulkansku aktivnost na Iju. Misija je zavrsena namernim zaranjanjem u Jupiter 2003. da bi se Europa zastitila od kontaminacije.',
      capabilities: [
        'SSI kamera za snimanje u boji',
        'NIMS blisko-IC spektrometar',
        'UVS ultraljubicasti spektrometar',
        'PPR fotopolarimetar-radiometar',
        'MAG magnetometar',
        'Atmosferska sonda sa 6 instrumenata'
      ],
      videos: [
        { title: 'Galileo at Jupiter', url: 'https://www.youtube.com/watch?v=bMSRPRTb0cU', channel: 'NASA JPL' },
        { title: 'JPL and the Space Age: Saving Galileo', url: 'https://www.youtube.com/watch?v=Lq5rrsSLjRk', channel: 'NASA JPL' }
      ],
      link: 'https://science.nasa.gov/mission/galileo/'
    },
    {
      group: 'Jupiter i Saturn',
      name: 'JUICE',
      subtitle: 'Jupiter Icy Moons Explorer - istrazivac Jupiterovih meseci',
      status: 'active',
      year: 2023,
      sketchfabId: 'ddde39cb6b594adcbce09dc35e4d542e',
      scaleH: 4.1,
      scaleW: 27.0,
      facts: [
        { label: 'Lansiranje', value: '14. apr. 2023.' },
        { label: 'Dolazak', value: 'jul. 2031.' },
        { label: 'Cilj', value: 'Jupiter (Ganimed, Kalisto, Europa)' },
        { label: 'Masa', value: '6.070 kg' },
        { label: 'Dimenzije', value: '~4,1 x 4,4 m (raspon ~27 m)' },
        { label: 'Agencija', value: 'ESA' }
      ],
      description: 'JUICE je ESA-ina misija ka Jupiteru ciji je cilj istrazivanje tri ledena meseca: Ganimeda, Kalista i Evrope. Ovi meseci se smatraju potencijalno naseljivim jer ispod ledene kore skrivaju okeane tecne vode. Lansirana 2023. na pretposlednjoj misiji rakete Ariane 5, sonda ce do Jupitera stici 2031. U decembru 2034. ulazi u orbitu oko Ganimeda - prvi put da vestacki objekat orbira mesec druge planete.',
      capabilities: [
        'JANUS kamera za snimanje povrsina meseci',
        'RIME radar za sondiranje ispod leda',
        'GALA laserski visinomer',
        'MAJIS vidljivi i IC spektrometar',
        'J-MAG magnetometar',
        'SWI submilimetarski instrument'
      ],
      videos: [
        { title: 'Juice\'s Odyssey of Exploration', url: 'https://www.youtube.com/watch?v=Eq8ZOQ9h3D8', channel: 'ESA' }
      ],
      link: 'https://www.esa.int/Science_Exploration/Space_Science/Juice'
    },
    {
      group: 'Jupiter i Saturn',
      name: 'Europa Clipper',
      subtitle: 'NASA misija do Jupiterovog meseca Europa',
      status: 'active',
      year: 2024,
      sketchfabId: '5e88f1eb8db446a8a22577624ae4af03',
      scaleH: 5.0,
      scaleW: 30.5,
      facts: [
        { label: 'Lansiranje', value: '14. okt. 2024.' },
        { label: 'Dolazak na Jupiter', value: 'Apr. 2030.' },
        { label: 'Preletanja Europe', value: '49 planiranih' },
        { label: 'Masa', value: '~5.800 kg' },
        { label: 'Dimenzije', value: '~30,5 x 5,0 m (sa panelima)' },
        { label: 'Solarni paneli', value: '30,5 m raspon' },
        { label: 'Agencija', value: 'NASA JPL' }
      ],
      description: 'Europa Clipper je najmasivnija medjuplanetarna sonda koju je NASA ikada lansirala. Njen cilj je da utvrdi da li Jupiterov mesec Europa, ispod cije ledene kore se nalazi okean tecne vode, ima uslove pogodne za zivot. Tokom 49 bliskih preletanja, sonda ce koristiti radar za prodiranje kroz led, termalnu kameru i spektrometre za analizu hemijskog sastava povrsine.',
      capabilities: [
        'REASON ledeni radar',
        'EIS kamera za snimanje',
        'MISE mapiranje sastava povrsine',
        'Europa-UVS UV spektrograf',
        'E-THEMIS termalna kamera',
        'PIMS detektor plazme',
        'MASPEX maseni spektrometar',
        'Magnetometar'
      ],
      videos: [
        { title: 'The Insane Engineering of Europa Clipper', url: 'https://www.youtube.com/watch?v=SzKkBOUvsAY', channel: 'Real Engineering' }
      ],
      link: 'https://science.nasa.gov/mission/europa-clipper/'
    },
    {
      group: 'Venera',
      name: 'Venera 7',
      subtitle: 'Prva sonda koja je sletela na drugu planetu',
      status: 'retired',
      year: 1970,
      sketchfabId: 'fd464eedd93a41c98d2608faeb871cd0',
      scaleH: 2.5,
      scaleW: 1.8,
      facts: [
        { label: 'Lansiranje', value: '17. avg. 1970.' },
        { label: 'Sletanje na Veneru', value: '15. dec. 1970.' },
        { label: 'Prenos sa povrsine', value: '23 minuta' },
        { label: 'Izmerena temperatura', value: '475 °C' },
        { label: 'Masa', value: '1.180 kg' },
        { label: 'Agencija', value: 'IKI / Lavockin (SSSR)' }
      ],
      description: 'Venera 7 je 15. decembra 1970. postala prva letelica u istoriji koja je uspesno sletela na drugu planetu i prenela podatke nazad na Zemlju. Merenja su pokazala temperaturu od 475 °C i pritisak od oko 90 atmosfera. Ova misija je otvorila put za sve buduce sonde Venera programa.',
      capabilities: [
        'Termometar za merenje temperature povrsine',
        'Barometar za merenje atmosferskog pritiska',
        'Radiovisinski meraci',
        'Padobranski sistem za usporavanje',
        'Ojacana kapsula za ekstremne uslove'
      ],
      videos: [
        { title: 'The One-Second Success Story of Venera 7', url: 'https://www.youtube.com/watch?v=CVcjflM2ER4', channel: 'SciShow Space' }
      ],
      link: 'https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=1970-060A'
    },
    {
      group: 'Venera',
      name: 'Venera 13',
      subtitle: 'Prva sonda sa fotografijama povrsine Venere u boji',
      status: 'retired',
      year: 1981,
      sketchfabId: '8dabffdd60f24bcba9dc8ca57e73f620',
      scaleH: 3.9,
      scaleW: 2.7,
      facts: [
        { label: 'Lansiranje', value: '30. okt. 1981.' },
        { label: 'Sletanje na Veneru', value: '1. mar. 1982.' },
        { label: 'Trajanje na povrsini', value: '127 minuta' },
        { label: 'Temperatura povrsine', value: '457 °C' },
        { label: 'Pritisak', value: '89 atmosfera' },
        { label: 'Agencija', value: 'IKI / Lavockin (SSSR)' }
      ],
      description: 'Venera 13 je sovjetska sonda koja je 1982. poslala prve fotografije u boji sa povrsine Venere. Dizajnirana da izdrzi oko 32 minuta, funkcionisala je citavih 127 minuta na povrsini gde vladaju 457 °C i pritisak 89 puta veci od zemaljskog. Sonda je snimila i prvi zvuk sa druge planete - sumu venerinog vetra.',
      capabilities: [
        'Panoramske kamere u boji',
        'Rendgenska fluorescentna analiza tla',
        'Mikrofon za snimanje zvuka',
        'Busenje i uzorkovanje regolita',
        'Merenje temperature i pritiska',
        'Nefelometar za analizu oblaka'
      ],
      videos: [
        { title: 'The Soviet Venera Missions - What Did We Learn From Venus?', url: 'https://www.youtube.com/watch?v=bJ7EZBeOVPo', channel: 'Astrum' }
      ],
      link: 'https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=1981-106D'
    },
    {
      group: 'Venera',
      name: 'Magellan',
      subtitle: 'Radarsko mapiranje povrsine Venere',
      status: 'retired',
      year: 1989,
      sketchfabId: 'db1624dcec01452d8f0576e739b89dd8',
      scaleH: 4.6,
      scaleW: 3.7,
      facts: [
        { label: 'Lansiranje', value: '4. maj 1989.' },
        { label: 'Kraj misije', value: '13. okt. 1994.' },
        { label: 'Trajanje', value: '5 godina' },
        { label: 'Mapirana povrsina', value: '98% Venere' },
        { label: 'Masa', value: '1.035 kg' },
        { label: 'Agencija', value: 'NASA JPL' }
      ],
      description: 'Magellan je bila NASA-ina sonda koja je koristila radar sa sintetizovanom aperturom da mapira 98% povrsine Venere kroz debele oblake sumporne kiseline. Bila je prva planetarna sonda lansirana iz Space Shuttle-a. Otkrila je da je najmanje 85% Venerine povrsine prekriveno vulkanskim tokovima lava. Magellan je takodje prva testirala tehniku aerokocenja koristeci atmosferu planete za menjanje orbite. Misija je zavrsena kontrolisanim zaranjanjem u Venerinu atmosferu 1994.',
      capabilities: [
        'SAR radar sa sintetizovanom aperturom',
        'Visinomer za topografiju',
        'Radiometar za termalnu emisiju',
        'Gravitaciono merenje',
        'Aerokocenje u atmosferi Venere'
      ],
      videos: [
        { title: 'Magellan: Mapping Venus', url: 'https://www.youtube.com/watch?v=hYOm7Eb_0O0', channel: 'NASA JPL' }
      ],
      link: 'https://science.nasa.gov/mission/magellan/'
    },
    {
      group: 'Venera',
      name: 'VERITAS',
      subtitle: 'Radarski mapper Venere',
      status: 'planned',
      year: 2031,
      sketchfabId: null,
      scaleH: 3.0,
      scaleW: 8.0,
      facts: [
        { label: 'Planirano lansiranje', value: '~2031.' },
        { label: 'Cilj', value: 'Orbita oko Venere' },
        { label: 'Visina orbite', value: '~400 km' },
        { label: 'Rezolucija radara', value: '15-30 m' },
        { label: 'Topografska tacnost', value: '5 m vertikalno' },
        { label: 'Agencije', value: 'NASA JPL, DLR' }
      ],
      description: 'VERITAS (Venus Emissivity, Radio Science, InSAR, Topography, and Spectroscopy) je NASA-ina misija koja ce mapirati povrsinu Venere u visokoj rezoluciji pomocu radara. Leti u tandemu sa misijom DAVINCI i bice prvi americki orbiter oko Venere od 1990-ih. VERITAS ce otkriti da li je Venera i dalje vulkanski aktivna, da li ima tektoniku ploca i kako se njen razvojni put razlikovao od Zemljinog. Ime znaci \"istina\" na latinskom.',
      capabilities: [
        'VISAR sinteticki radar sa rezolucijom 15 m',
        'VEM spektrometar za emisivnost povrsine (DLR)',
        'Gravitacioni eksperiment (Ka-band)',
        'Aerobraking za formiranje orbite',
        'Globalno topografsko mapiranje Venere'
      ],
      videos: [
        { title: 'VERITAS: Exploring the Deep Truths of Venus', url: 'https://www.youtube.com/watch?v=ib2r9tODg0E', channel: 'NASA JPL' },
        { title: 'Why We Need VERITAS at Venus', url: 'https://www.youtube.com/watch?v=HnMXKgLH_qk', channel: 'The Planetary Society' }
      ],
      link: 'https://science.nasa.gov/mission/veritas/'
    },
    {
      group: 'Venera',
      name: 'DAVINCI',
      subtitle: 'Sonda za spustanje kroz atmosferu Venere',
      status: 'planned',
      year: 2029,
      sketchfabId: null,
      scaleH: 2.5,
      scaleW: 5.0,
      facts: [
        { label: 'Planirano lansiranje', value: 'jun. 2029' },
        { label: 'Cilj', value: 'Atmosfera i povrsina Venere' },
        { label: 'Precnik sonde', value: '~1 m (titanska sfera)' },
        { label: 'Region sletanja', value: 'Alpha Regio' },
        { label: 'Spustanje', value: 'Od 67 km do povrsine' },
        { label: 'Agencija', value: 'NASA GSFC' }
      ],
      description: 'DAVINCI (Deep Atmosphere Venus Investigation of Noble gases, Chemistry, and Imaging) je NASA-ina misija koja ce poslati orbiter i sfericnu sondu za spustanje kroz gustu atmosferu Venere. Sonda ce analizirati hemijski sastav atmosfere na razlicitim visinama, od 67 km do same povrsine - prvi put u 21. veku. Kroz safirni prozor na dnu sfera ce slikati Alpha Regio, jednu od najstarijih povrsina na Veneri. Misija ce otkriti da li je Venera nekada imala okean tecne vode.',
      capabilities: [
        'VMS maseni spektrometar za atmosferu',
        'VTLS podesivi laserski spektrometar',
        'VASI merenje pritiska, temperature i vetrova',
        'VenDI kamera za spustanje (safirni prozor)',
        'VfOx eksperiment za kiseonik u dubokoj atmosferi',
        'Orbitalni prelet sa UV mapiranjem oblaka'
      ],
      videos: [
        { title: 'DAVINCI Mission: Taking the Plunge Through Venus\' Atmosphere', url: 'https://www.youtube.com/watch?v=_j6Ro8JJnOY', channel: 'NASA Goddard' },
        { title: 'Exploring Venus with DAVINCI', url: 'https://www.youtube.com/watch?v=9Rs3xUElMMs', channel: 'NASA GSFC' }
      ],
      link: 'https://science.nasa.gov/mission/davinci/'
    },
    {
      group: 'Venera',
      name: 'Akatsuki',
      subtitle: 'JAXA klimatski orbiter oko Venere',
      status: 'retired',
      year: 2010,
      sketchfabId: '1c64cc97b3b9464d88d7918667d68cf6',
      scaleH: 1.4,
      scaleW: 1.0,
      facts: [
        { label: 'Lansiranje', value: '20. maj 2010.' },
        { label: 'Orbita', value: 'Venera (od dec. 2015.)' },
        { label: 'Kraj misije', value: 'Sep. 2025.' },
        { label: 'Masa', value: '517 kg' },
        { label: 'Dimenzije', value: '~1,0 x 1,4 m (telo)' },
        { label: 'Instrumenti', value: '5 kamera (UV do IR)' },
        { label: 'Agencija', value: 'JAXA' }
      ],
      description: 'Akatsuki je japanski klimatski orbiter koji je proucavao atmosferu Venere. Nakon neuspelog prvog pokusaja ulaska u orbitu 2010. godine, inzenjeri su ga pet godina kasnije uspesno uveli u orbitu koristeci manevarske motore - podvig koji je zadivio svet. Tokom osam godina aktivnog rada, Akatsuki je otkrio najveci planinski talas u Suncevom sistemu i razjasnio mehanizam super-rotacije Venerine atmosfere. Kontakt je izgubljen u aprilu 2024, a JAXA je zvanicno zavrsila operacije u septembru 2025.',
      capabilities: [
        'UVI ultravioletna kamera',
        'LIR termalna infracrvena kamera',
        'IR1 infracrvena kamera (1 mikron)',
        'IR2 infracrvena kamera (2 mikrona)',
        'LAC kamera za munje i airglow'
      ],
      videos: [
        { title: 'JAXA launches Venus Climate Orbiter Akatsuki on H-IIA', url: 'https://www.youtube.com/watch?v=WoVMGi_MhsU', channel: 'collectSPACE' },
        { title: 'Japan\'s Akatsuki Venus Orbiter Mission Concludes after 15 years', url: 'https://www.youtube.com/watch?v=LQcZjGFkRiE', channel: 'WION' }
      ],
      link: 'https://global.jaxa.jp/projects/sas/planet_c/'
    },
    {
      group: 'Merkur',
      name: 'BepiColombo',
      subtitle: 'Evropsko-japanska misija do Merkura',
      status: 'active',
      year: 2018,
      scaleH: 6.3,
      scaleW: 30.0,
      facts: [
        { label: 'Lansiranje', value: '20. okt. 2018.' },
        { label: 'Dolazak', value: 'nov. 2026.' },
        { label: 'Cilj', value: 'Merkur' },
        { label: 'Masa', value: '4.100 kg' },
        { label: 'Dimenzije', value: '~3,9 x 6,3 m (raspon ~30 m)' },
        { label: 'Agencija', value: 'ESA / JAXA' }
      ],
      description: 'BepiColombo je zajednicka misija ESA i JAXA agencija ka Merkuru. Sastoji se od dva orbitera: ESA-inog Mercury Planetary Orbiter (MPO) i JAXA-inog Mercury Magnetospheric Orbiter (Mio). Misija ce proucavati geolosku strukturu, magnetno polje, magnetosferu i egzosferu Merkura. Zbog problema sa potisnicima, dolazak je odlozen za novembar 2026.',
      capabilities: [
        'BELA laserski visinomer za topografiju',
        'SIMBIO-SYS kamera za snimanje povrsine',
        'MERTIS termalni spektrometar',
        'MPO-MAG magnetometar',
        'MIXS rendgenski spektrometar',
        'SERENA analizator cestica'
      ],
      videos: [
        { title: 'BepiColombo Launch Highlights', url: 'https://www.youtube.com/watch?v=6t4vtR7t9D8', channel: 'ESA' }
      ],
      link: 'https://www.esa.int/Science_Exploration/Space_Science/BepiColombo'
    },
    {
      group: 'Merkur',
      name: 'MESSENGER',
      subtitle: 'Prvi orbiter oko Merkura',
      status: 'retired',
      year: 2004,
      sketchfabId: '9ef3bc245c864d3dbc8dcc49dc5db75f',
      scaleH: 1.85,
      scaleW: 6.1,
      facts: [
        { label: 'Lansiranje', value: '3. avg. 2004.' },
        { label: 'Kraj misije', value: '30. apr. 2015.' },
        { label: 'Orbite oko Merkura', value: '~4.104' },
        { label: 'Fotografija', value: '~300.000' },
        { label: 'Masa', value: '1.093 kg' },
        { label: 'Agencija', value: 'NASA / APL' }
      ],
      description: 'MESSENGER je bila prva sonda koja je usla u orbitu oko Merkura, najblize planete Suncu. Posle sest godina putovanja i sest gravitacionih manevara stigla je u orbitu 2011. Otkrila je vodeni led u trajno zasenjenim kraterima na polovima Merkura uprkos temperaturama do 450 stepeni na osvetljenoj strani. Sonda je mapirala citavu povrsinu i otkrila da je Merkur tektonski aktivan i da ima asimetricno magnetno polje. Misija je zavrsena udarom u povrsinu Merkura 2015.',
      capabilities: [
        'MDIS kamera za snimanje u boji',
        'GRNS gama-zracni i neutronski spektrometar',
        'XRS rendgenski spektrometar',
        'MAG magnetometar',
        'MLA laserski visinomer',
        'MASCS atmosferski i povrsinski spektrometar'
      ],
      videos: [
        { title: 'MESSENGER: The First Spacecraft to Orbit Mercury', url: 'https://www.youtube.com/watch?v=MQjbWjJECdg', channel: 'NASA' },
        { title: 'MESSENGER\'s Last Day', url: 'https://www.youtube.com/watch?v=OXqDLbrU_Ok', channel: 'NASA Goddard' }
      ],
      link: 'https://science.nasa.gov/mission/messenger/'
    },
    {
      group: 'Merkur',
      name: 'Mariner 10',
      subtitle: 'Prvi prelet pored Merkura i prvi gravitacioni manevar',
      status: 'retired',
      year: 1973,
      sketchfabId: '4af07e60a13945f0b359f87468e9ae3e',
      scaleH: 2.4,
      scaleW: 7.7,
      facts: [
        { label: 'Lansiranje', value: '3. nov. 1973.' },
        { label: 'Kraj misije', value: '24. mar. 1975.' },
        { label: 'Preleti pored Merkura', value: '3' },
        { label: 'Min. udaljenost', value: '327 km' },
        { label: 'Masa', value: '474 kg' },
        { label: 'Agencija', value: 'NASA JPL' }
      ],
      description: 'Mariner 10 je bila prva sonda koja je posetila Merkur i prva koja je koristila gravitacioni manevar jedne planete da stigne do druge. Koristeci gravitaciju Venere u februaru 1974. promenila je putanju ka Merkuru i obavila tri prolaza. Snimila je oko 45% Merkurove povrsine i otkrila da planet ima iznenadujuce slabo ali prisutno magnetno polje i skoro nikakvu atmosferu. Bila je i prva misija koja je koristila solarni pritisak kao nacin navigacije u svemiru.',
      capabilities: [
        'Televizijske kamere za snimanje u boji',
        'IR radiometar za temperaturu povrsine',
        'UV spektrometar za atmosferu',
        'MAG magnetometar',
        'Nabojni detektor cestica',
        'Radio nauka za gravitaciono polje'
      ],
      videos: [
        { title: 'Mariner 10 - First Mission to Mercury', url: 'https://www.youtube.com/watch?v=DroINAcgKic', channel: 'NASA' }
      ],
      link: 'https://science.nasa.gov/mission/mariner-10/'
    },
    {
      group: 'Ostale',
      name: 'Dragonfly',
      subtitle: 'Rotokopter-lender za Saturnov mesec Titan',
      status: 'planned',
      year: 2028,
      sketchfabId: 'fa2d23cbce6642598f5e6e6f65b8b312',
      scaleH: 2.4,
      scaleW: 3.7,
      facts: [
        { label: 'Planirano lansiranje', value: 'Jul. 2028.' },
        { label: 'Dolazak na Titan', value: '~2034.' },
        { label: 'Masa', value: '450 kg' },
        { label: 'Domet leta', value: '~175 km ukupno' },
        { label: 'Trajanje misije', value: '~3,3 godine na Titanu' },
        { label: 'Agencija', value: 'NASA APL' }
      ],
      description: 'Dragonfly je revolucionarna NASA-ina misija koja ce poslati nuklearno napajani oktokopter na Saturnov mesec Titan. Koristeci gustu atmosferu i nisku gravitaciju Titana, dron ce leteti izmedju razlicitih lokacija, ukljucujuci dine i krater Selk. Ovo je prvi put da NASA salje viserotornu letelicu na drugo nebesko telo. Dragonfly ce analizirati organsku hemiju Titana i istrazivati predbioloske procese koji bi mogli otkriti tragove o nastanku zivota.',
      capabilities: [
        'DraMS maseni spektrometar za organiku',
        'DraGNS gama-zracni i neutronski spektrometar',
        'DraGMet meteoroloski senzori i seizmometar',
        'DragonCam panoramske i mikroskopske kamere',
        'Osam rotora za let u gustoj atmosferi',
        'MMRTG nuklearni generator'
      ],
      videos: [
        { title: 'The Science of Dragonfly', url: 'https://www.youtube.com/watch?v=flDMKJ6MjGM', channel: 'NASA' },
        { title: 'Dragonfly: NASA\'s New Mission to Titan', url: 'https://www.youtube.com/watch?v=A3S2NVHQEII', channel: 'Johns Hopkins APL' }
      ],
      link: 'https://science.nasa.gov/mission/dragonfly/'
    },
    {
      group: 'Ostale',
      name: 'Mariner 4',
      subtitle: 'Prvi uspesni prelet pored Marsa',
      status: 'retired',
      year: 1964,
      sketchfabId: '8fc4a395476647c8b03354521774e86b',
      scaleH: 2.89,
      scaleW: 6.88,
      facts: [
        { label: 'Lansiranje', value: '28. nov. 1964.' },
        { label: 'Prelet pored Marsa', value: '15. jul. 1965.' },
        { label: 'Min. udaljenost', value: '9.846 km' },
        { label: 'Fotografija', value: '22' },
        { label: 'Masa', value: '261 kg' },
        { label: 'Agencija', value: 'NASA JPL' }
      ],
      description: 'Mariner 4 je bila prva sonda koja je uspesno preletela Mars i poslala prve fotografije druge planete iz duboko svemira. Na 22 fotografije snimljene 15. jula 1965. Mars se pojavio kao mrtav svet prekriven kraterima - razocravajuce drugaciji od ocekivanih marsovskih kanala i vegetacije. Merenja su pokazala da Mars ima veoma retku atmosferu od samo 1% Zemljinog pritiska i nema magnetno polje. Ovi rezultati su preokrenuli naucno razumevanje Marsa i oblikovali sve buduce misije ka crvenoj planeti.',
      capabilities: [
        'Televizijska kamera sa magnetnim zapisom',
        'Kosmicki detektor prasine',
        'Gejger-Milerov detektor kosmickih zraka',
        'Jonizaciona komora za radijaciju',
        'MAG magnetometar sa Helmholcovim kalemom',
        'Radio nauka za atmosferu i jonosferu'
      ],
      videos: [
        { title: 'Mariner 4: First Flyby of Mars', url: 'https://www.youtube.com/watch?v=2CuHBKS3kTU', channel: 'NASA JPL' },
        { title: 'Five Ways Mariner 4 Changed Mars Exploration', url: 'https://www.youtube.com/watch?v=hj6jXg7oqx4', channel: 'NASA JPL' }
      ],
      link: 'https://science.nasa.gov/mission/mariner-4/'
    },
    {
      group: 'Ostale',
      name: 'MMX',
      subtitle: 'Istrazivanje Marsovih meseca - uzorkovanje Fobosa',
      status: 'planned',
      year: 2026,
      sketchfabId: null,
      scaleH: 4.0,
      scaleW: 14.0,
      facts: [
        { label: 'Planirano lansiranje', value: '~2026.' },
        { label: 'Povratak uzoraka', value: '~2031.' },
        { label: 'Cilj', value: 'Fobos i Deimos' },
        { label: 'Masa', value: '~4.200 kg' },
        { label: 'Uzorak sa Fobosa', value: '>10 g' },
        { label: 'Agencije', value: 'JAXA, NASA, ESA, CNES, DLR' }
      ],
      description: 'MMX (Martian Moons eXploration) je japanska misija koja ce istrazivati Marsove mesece Fobos i Deimos, i doneti uzorke sa Fobosa na Zemlju. Ovo je prvi pokusaj u istoriji da se vrati materijal iz Marsove sfere. Misija nosi i rover Idefix koji ce se spustiti na Fobos, kao i revolucionarnu 8K kameru za snimanje Marsa u ultra-visokoj rezoluciji. Cilj je razresiti misteriju porekla Marsovih meseca - da li su nastali udarom ili su zarobljeni asteroidi.',
      capabilities: [
        'TENGOO teleskopska kamera za geomorfologiju',
        'OROCHI hromatski radiometar',
        'MIRS infracrveni spektrometar',
        'LIDAR laserski visinomer',
        'Super Hi-Vision 4K/8K kamera',
        'Rover Idefix za povrsinu Fobosa',
        'Dva sistema za uzorkovanje'
      ],
      videos: [
        { title: 'MMX: Exploring the Moons of Mars', url: 'https://www.youtube.com/watch?v=5uKnIFKJxEI', channel: 'JAXA' },
        { title: 'Japan\'s MMX Mission to the Martian Moons', url: 'https://www.youtube.com/watch?v=Ij0G3TmVXlE', channel: 'The Planetary Society' }
      ],
      link: 'https://www.mmx.jaxa.jp/en/'
    },
    {
      group: 'Ostale',
      name: 'Tianwen-2',
      subtitle: 'Kineska misija za uzorkovanje asteroida',
      status: 'active',
      year: 2025,
      sketchfabId: null,
      scaleH: 3.0,
      scaleW: 6.0,
      facts: [
        { label: 'Lansiranje', value: '28. maj 2025.' },
        { label: 'Cilj', value: 'Asteroid Kamo\'oalewa' },
        { label: 'Povratak uzoraka', value: '~nov. 2027.' },
        { label: 'Masa', value: '~2.000 kg' },
        { label: 'Trajanje misije', value: '~10 godina' },
        { label: 'Agencija', value: 'CNSA' }
      ],
      description: 'Tianwen-2 je kineska misija za uzorkovanje asteroida i istrazivanje komete, lansirana maja 2025. Sonda ce prikupiti vise od 100 grama materijala sa asteroida Kamo\'oalewa - kvazi-satelita Zemlje precnika svega 40-100 metara. Nakon sto vrati uzorke na Zemlju 2027, nastavice ka kometi 311P/PanSTARRS, gde ce stici 2035. godine. To je treca drzava koja pokusava povratak uzoraka sa asteroida, posle Japana i SAD.',
      capabilities: [
        'Touch-and-go metoda uzorkovanja',
        'Sidrenje na asteroid sa 4 robotske ruke',
        'Kapsula za povratak uzoraka na Zemlju',
        'Solarno-elektricni pogon',
        '8 naucnih instrumenata',
        'Istrazivanje komete posle uzorkovanja'
      ],
      videos: [
        { title: 'China Launches Tianwen-2 Asteroid Sample Return Mission', url: 'https://www.youtube.com/watch?v=LnFVR9CIRXY', channel: 'SciNews' },
        { title: 'Tianwen-2 Launch - Full Coverage', url: 'https://www.youtube.com/watch?v=H9K6sdVJIoU', channel: 'CCTV' }
      ],
      link: 'https://en.wikipedia.org/wiki/Tianwen-2'
    },
    {
      group: 'Ostale',
      name: 'Sakigake',
      subtitle: 'ISAS - prva japanska medjuplanetarna sonda',
      status: 'retired',
      year: 1985,
      sketchfabId: null,
      scaleH: 0.7,
      scaleW: 1.4,
      facts: [
        { label: 'Lansiranje', value: '7. jan. 1985.' },
        { label: 'Prelaz pored Halejeve komete', value: '11. mar. 1986.' },
        { label: 'Rastojanje od komete', value: '6.990.000 km' },
        { label: 'Masa', value: '138 kg' },
        { label: 'Dimenzije', value: '~0,7 x 0,7 m (precnik ~1,4 m)' },
        { label: 'Gubitak kontakta', value: 'Nov. 1995.' },
        { label: 'Agencija', value: 'ISAS (Japan)' }
      ],
      description: 'Sakigake (jap. "izvidjac") je bila prva japanska medjuplanetarna sonda i prvi dubokosvemsirski aparat lansiran izvan SAD i SSSR. Lansirana 1985. kao testna misija za slozeniju sondu Suisei, Sakigake je merila solarni vetar i magnetno polje u blizini Halejeve komete. Tokom prolaska ESA-ine sonde Giotto kroz komu komete, Sakigake je sluzila kao referentna tacka za kalibraciju radio signala. Japan je ovom misijom postao treca zemlja sa medjuplanetarnom sposobnoscu.',
      capabilities: [
        'SOW instrument za solarni vetar',
        'IMF magnetometar za medjuplanetarno polje',
        'PWP analizator plazma talasa',
        'Referentna tacka za kalibraciju radio signala Giotto',
        'Testiranje nove Mu-3SII rakete'
      ],
      videos: [
        { title: 'The Halley Armada - Spacecraft Fleet to a Comet', url: 'https://www.youtube.com/watch?v=JlXpMfhFkpg', channel: 'Curious Droid' },
        { title: 'Halley\'s Comet 1986 - The Space Probes', url: 'https://www.youtube.com/watch?v=wSzKnVRj_lQ', channel: 'Vintage Space' }
      ],
      link: 'https://science.nasa.gov/mission/sakigake/'
    }
  ]
}
