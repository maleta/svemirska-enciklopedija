window.SECTIONS = window.SECTIONS || {}
window.SECTIONS['smallbodies'] = {
  title: 'Mala tela',
  items: [
    {
      group: 'Asteroidi',
      name: 'OSIRIS-REx',
      subtitle: 'Uzorkovanje asteroida Bennu / OSIRIS-APEX',
      status: 'active',
      year: 2016,
      modelUrl: 'models/osiris-rex.glb',
      scaleH: 3.2,
      scaleW: 6.2,
      facts: [
        { label: 'Lansiranje', value: '8. sep. 2016.' },
        { label: 'Kontakt sa Bennuom', value: '20. okt. 2020.' },
        { label: 'Povratak uzoraka', value: '24. sep. 2023.' },
        { label: 'Masa uzorka', value: '121,6 g' },
        { label: 'Masa sonde', value: '2.110 kg' },
        { label: 'Agencija', value: 'NASA GSFC' }
      ],
      description: 'OSIRIS-REx je NASA-ina sonda koja je uspesno uzorkovala asteroid Bennu i donela materijal na Zemlju 2023. godine - prvi put da je SAD to postigla. Uzorci primitivnog asteroida stari su oko 4,6 milijardi godina i mogu otkriti tajne nastanka Suncevog sistema. Sama sonda, preimenovana u OSIRIS-APEX, nastavila je putovanje ka asteroidu Apophis koji ce proci blizu Zemlje 2029. godine.',
      capabilities: [
        'OCAMS tri-kamera sistem',
        'OLA laserski visinomer',
        'OTES termalni spektrometar',
        'OVIRS vidljivi i IC spektrometar',
        'REXIS rendgenski spektrometar',
        'TAGSAM mehanizam za uzorkovanje'
      ],
      videos: [
        { title: 'OSIRIS-REx Touches Asteroid Bennu', url: 'https://www.youtube.com/watch?v=xj0O-fLSV7c', channel: 'NASA Goddard' },
        { title: 'To Bennu and Back: OSIRIS-REx Mission Overview', url: 'https://www.youtube.com/watch?v=j7-zQT01v9A', channel: 'OSIRIS-REx Mission' }
      ],
      link: 'https://science.nasa.gov/mission/osiris-rex/'
    },
    {
      group: 'Asteroidi',
      name: 'Hayabusa2',
      subtitle: 'Japanski istrazivac asteroida Rjugu',
      status: 'active',
      year: 2014,
      sketchfabId: '01fc108faf24417f92edf496876e25e8',
      scaleH: 1.25,
      scaleW: 6.0,
      facts: [
        { label: 'Lansiranje', value: '3. dec. 2014.' },
        { label: 'Povratak uzoraka', value: '6. dec. 2020.' },
        { label: 'Cilj', value: 'Asteroid Rjugu (prosirena: 1998 KY26)' },
        { label: 'Masa', value: '609 kg' },
        { label: 'Dimenzije', value: '~1,0 x 1,6 x 1,25 m (raspon ~6 m)' },
        { label: 'Agencija', value: 'JAXA' }
      ],
      description: 'Hayabusa2 je japanska sonda koja je uspesno prikupila uzorke sa asteroida Rjugu i vratila ih na Zemlju 2020. - oko 5,4 grama materijala starog 4,6 milijardi godina. Bila je prva misija koja je stvorila vestacki krater na asteroidu, koristeci bakarni projektil za pristup podpovrsinskom materijalu. Nakon povratka uzoraka, sonda nastavlja produzenu misiju ka asteroidu 1998 KY26, gde stize 2031.',
      capabilities: [
        'ONC kamera za navigaciju i snimanje',
        'TIR termalni infracrveni imager',
        'NIRS3 blisko-IC spektrometar',
        'LIDAR laserski visinomer',
        'SCI impaktni uredjaj za krater',
        'MINERVA-II mini roveri'
      ],
      videos: [
        { title: 'Hayabusa2 Reentry and Capsule Recovery', url: 'https://www.youtube.com/watch?v=bMwSFnMehDY', channel: 'JAXA' }
      ],
      link: 'https://www.hayabusa2.jaxa.jp/en/'
    },
    {
      group: 'Asteroidi',
      name: 'DART',
      subtitle: 'Test preusmeravanja asteroida kinetickim udarom',
      status: 'retired',
      year: 2021,
      sketchfabId: '076d822556334467aa358882cdc47899',
      scaleH: 2.6,
      scaleW: 18.0,
      facts: [
        { label: 'Lansiranje', value: '24. nov. 2021.' },
        { label: 'Kraj misije', value: '26. sep. 2022.' },
        { label: 'Cilj', value: 'Asteroid Dimorfos (Didimos sistem)' },
        { label: 'Masa', value: '610 kg' },
        { label: 'Dimenzije', value: '~1,8 x 1,9 x 2,6 m (raspon ~18 m)' },
        { label: 'Agencija', value: 'NASA / APL' }
      ],
      description: 'DART (Double Asteroid Redirection Test) je bila prva misija u istoriji posvecena testiranju planetarne odbrane. Sonda je namerno udarila u asteroid Dimorfos brzinom od 22.530 km/h. Udar je skratio Dimorfosovu orbitu za 32 minuta - daleko iznad minimalnog kriterijuma uspeha od 73 sekunde. Time je dokazano da je kineticki udar prakticna tehnika za preusmeravanje opasnih asteroida.',
      capabilities: [
        'DRACO kamera za navigaciju i snimanje',
        'NEXT-C jonski motor',
        'ROSA fleksibilni solarni paneli',
        'Autonomna navigacija do cilja',
        'LICIACube prateci CubeSat (ASI)'
      ],
      videos: [
        { title: 'DART\'s Final Images Before Asteroid Impact', url: 'https://www.youtube.com/watch?v=4RA8Tfa6Sck', channel: 'NASA' }
      ],
      link: 'https://science.nasa.gov/mission/dart/'
    },
    {
      group: 'Asteroidi',
      name: 'Hera',
      subtitle: 'Misija planetarne odbrane - istraga udara u Dimorfos',
      status: 'active',
      year: 2024,
      scaleH: 2.2,
      scaleW: 11.4,
      facts: [
        { label: 'Lansiranje', value: '7. okt. 2024.' },
        { label: 'Dolazak', value: 'dec. 2026.' },
        { label: 'Cilj', value: 'Asteroid Dimorfos (Didimos sistem)' },
        { label: 'Masa', value: '1.128 kg' },
        { label: 'Dimenzije', value: '~2,2 x 2,2 m (raspon ~11,4 m)' },
        { label: 'Agencija', value: 'ESA' }
      ],
      description: 'Hera je ESA-ina misija planetarne odbrane koja istrazuje posledice udara NASA-ine sonde DART u asteroid Dimorfos 2022. godine. Cilj je detaljno prouciti krater i promenu orbite izazvanu udarom, kako bi se tehnika kinetickog udara potvrdila kao pouzdana metoda odbrane Zemlje od opasnih asteroida. Hera nosi dva CubeSat satelita - Milani i Juventas. Stize do Dimorfosa krajem 2026.',
      capabilities: [
        'AFC kamera za snimanje povrsine asteroida',
        'PALT laserski visinomer',
        'Hiperspektralni imager',
        'Milani CubeSat za analizu prasine',
        'Juventas CubeSat sa radarom za unutrasnjost',
        'Termalni infracrveni imager'
      ],
      videos: [
        { title: 'Hera Planetary Defence Mission: Solving Asteroid Mysteries', url: 'https://www.youtube.com/watch?v=wXMv-ZU-3zc', channel: 'ESA' }
      ],
      link: 'https://www.esa.int/Space_Safety/Hera'
    },
    {
      group: 'Asteroidi',
      name: 'NEAR Shoemaker',
      subtitle: 'Prvi orbiter i lender na asteroidu Eros',
      status: 'retired',
      year: 1996,
      sketchfabId: 'cc98b52c345a4123aed32a2116cb420b',
      scaleH: 2.8,
      scaleW: 6.5,
      facts: [
        { label: 'Lansiranje', value: '17. feb. 1996.' },
        { label: 'Kraj misije', value: '28. feb. 2001.' },
        { label: 'Cilj', value: 'Asteroid 433 Eros' },
        { label: 'Fotografija', value: '~160.000' },
        { label: 'Masa', value: '805 kg' },
        { label: 'Agencija', value: 'NASA / APL' }
      ],
      description: 'NEAR Shoemaker je bila prva sonda koja je orbitirala asteroid i prva koja je sletela na njega. Nazvana po geologu Eugenu Shoemakeru, usla je u orbitu oko asteroida Eros 14. februara 2000. Tokom godinu dana u orbiti vratila je 10 puta vise podataka nego sto je planirano, ukljucujuci 160.000 fotografija. Sletanje 12. februara 2001. nije bilo planirano ali je uspesno izvedeno - sonda je prezivela i nastavila da salje podatke sa povrsine jos dve nedelje.',
      capabilities: [
        'MSI visekanalna kamera',
        'NIS blisko-IC spektrograf',
        'XGRS rendgenski i gama spektrometar',
        'MAG magnetometar',
        'NLR laserski visinomer',
        'Radio nauka za gravitaciono polje'
      ],
      videos: [
        { title: 'NEAR Shoemaker: First Spacecraft to Orbit an Asteroid', url: 'https://www.youtube.com/watch?v=xuJE71GAOFU', channel: 'NASA' },
        { title: 'NEAR Mission at Eros', url: 'https://www.youtube.com/watch?v=5VwQ_o7FHQQ', channel: 'Johns Hopkins APL' }
      ],
      link: 'https://science.nasa.gov/mission/near-shoemaker/'
    },
    {
      group: 'Asteroidi',
      name: 'Genesis',
      subtitle: 'Misija povratka uzoraka solarnog vetra',
      status: 'retired',
      year: 2001,
      sketchfabId: 'd936896e8ca6475585d2399034bc2eca',
      scaleH: 2.3,
      scaleW: 7.9,
      facts: [
        { label: 'Lansiranje', value: '8. avg. 2001.' },
        { label: 'Kraj misije', value: '8. sep. 2004.' },
        { label: 'Lokacija', value: 'Lagranzeova tacka L1' },
        { label: 'Trajanje prikupljanja', value: '886 dana' },
        { label: 'Masa', value: '636 kg' },
        { label: 'Agencija', value: 'NASA JPL' }
      ],
      description: 'Genesis je bila NASA-ina misija za prikupljanje cestica solarnog vetra i njihov povratak na Zemlju - prvi povratak uzoraka izvan Meseceve orbite od programa Apollo. Sonda je boravila u Lagranzeovoj tacki L1 gde je 886 dana prikupljala cestice na ultra-cistim kolektorima od safira, dijamanta i silicijuma. Pri povratku 2004. padobran se nije otvorio i kapsula se zarinula u pustinju Jutaha brzinom od 310 km/h. Uprkos padu naucnici su uspeli da spasu dovoljno materijala za sve kljucne analize.',
      capabilities: [
        'Kolektori od ultra-cistog safira i silicijuma',
        'Dijamantski kolektor za plemenite gasove',
        'Koncentrator solarnog vetra',
        'Jonski monitor za solarni vetar',
        'Elektronski monitor za solarni vetar',
        'Povratna kapsula sa padobranskim sistemom'
      ],
      videos: [
        { title: 'Genesis: Capturing the Sun', url: 'https://www.youtube.com/watch?v=rVvxJOFmjeg', channel: 'NASA JPL' }
      ],
      link: 'https://science.nasa.gov/mission/genesis/'
    },
    {
      group: 'Asteroidi',
      name: 'Lucy',
      subtitle: 'NASA - istrazivanje trojanskih asteroida Jupitera',
      status: 'active',
      year: 2021,
      sketchfabId: 'bc3dc59eceb74b43a02cc2d51b5a0be5',
      scaleH: 4.0,
      scaleW: 15.8,
      facts: [
        { label: 'Lansiranje', value: '16. okt. 2021.' },
        { label: 'Trajanje misije', value: '12 godina' },
        { label: 'Ciljnih asteroida', value: '11' },
        { label: 'Masa', value: '1.550 kg' },
        { label: 'Dimenzije', value: '~15,8 x 4,0 m (sa panelima)' },
        { label: 'Solarni paneli', value: '2x 7,3 m precnik' },
        { label: 'Agencija', value: 'NASA GSFC' }
      ],
      description: 'Lucy je prva misija do trojanskih asteroida Jupitera - drevnih relikvija iz formiranja Suncevog sistema koji dele orbitu sa Jupiterom. Tokom 12 godina, Lucy ce posetiti 11 asteroida, sto je vise nego bilo koja prethodna misija. Naucnici veruju da trojanski asteroidi cuvaju "fosile" iz ranih dana Suncevog sistema, otuda ime po cuvenom fosilnom skeletu australopitekusa.',
      capabilities: [
        'L\'Ralph multispektralni imager',
        'L\'LORRI kamera visoke rezolucije',
        'L\'TES termalni spektrometar',
        'TTCam terminalni kamera za pracenje',
        'Dva solarna panela precnika 7.3m'
      ],
      videos: [
        { title: 'Lucy Launch Trailer', url: 'https://www.youtube.com/watch?v=xp0dlo6HieQ', channel: 'NASA Goddard' },
        { title: 'Lucy\'s Journey: Episode 3 - The Trojan Asteroids', url: 'https://www.youtube.com/watch?v=XbZBsjvjK0k', channel: 'NASA Goddard' }
      ],
      link: 'https://science.nasa.gov/mission/lucy/'
    },
    {
      group: 'Asteroidi',
      name: 'Psyche',
      subtitle: 'NASA - misija do metalnog asteroida',
      status: 'active',
      year: 2023,
      sketchfabId: '6c79ce3f22c8427987f5a9bbfd106236',
      scaleH: 7.1,
      scaleW: 24.8,
      facts: [
        { label: 'Lansiranje', value: '13. okt. 2023.' },
        { label: 'Dolazak', value: 'Avg. 2029.' },
        { label: 'Ciljni asteroid', value: '(16) Psyche' },
        { label: 'Precnik asteroida', value: '~226 km' },
        { label: 'Masa sonde', value: '2.747 kg' },
        { label: 'Dimenzije', value: '~24,8 x 7,1 m (sa panelima)' },
        { label: 'Agencija', value: 'NASA JPL' }
      ],
      description: 'Psyche je misija do istoimenog metalnog asteroida koji bi mogao biti ogoljeno jezgro protoplanete iz ranog Suncevog sistema. Asteroid (16) Psyche je jedan od najmasivnijih objekata u asteroid-pojasu i pretezno je sastavljen od gvozdja i nikla - slicno Zemljinom jezgru. Ovo je prvi put da cemo izbliza proucavati metalno nebesko telo, sto nam moze otkriti kako su se formirale planete.',
      capabilities: [
        'Multispektralni imager',
        'Gama-zracni i neutronski spektrometar',
        'Magnetometar',
        'DSOC laserska komunikacija sa Zemljom',
        'X-band radarski sistem za gravitaciju'
      ],
      videos: [
        { title: 'Psyche Mission Launches From Kennedy Space Center (Highlights)', url: 'https://www.youtube.com/watch?v=AwCiHscmEQE', channel: 'NASA Jet Propulsion Laboratory' }
      ],
      link: 'https://science.nasa.gov/mission/psyche/'
    },
    {
      group: 'Asteroidi',
      name: 'Dawn',
      subtitle: 'NASA - prvi orbiter dva nebeska tela',
      status: 'retired',
      year: 2007,
      sketchfabId: '08b7d6e0734749c091f28f6ae6d34e6b',
      scaleH: 1.7,
      scaleW: 19.7,
      facts: [
        { label: 'Lansiranje', value: '27. sep. 2007.' },
        { label: 'Orbita Veste', value: 'Jul. 2011 - sep. 2012.' },
        { label: 'Orbita Cerere', value: 'Mar. 2015 - nov. 2018.' },
        { label: 'Masa', value: '1.218 kg' },
        { label: 'Dimenzije', value: '~19,7 x 1,7 m (sa panelima)' },
        { label: 'Pogon', value: 'Jonski motori (ksenon)' },
        { label: 'Agencija', value: 'NASA JPL' }
      ],
      description: 'Dawn je prva svemirska sonda koja je orbitirala dva razlicita nebeska tela - asteroid Vestu i patuljsku planetu Cereru. Koristeci revolucionarni jonski pogon, Dawn je putovao kroz asteroidni pojas i detaljno mapirao oba sveta. Na Cereri je otkrio misteriozne svetle tacke u krateru Occator, koje su se ispostavile kao naslage soli iz podzemnog okeana slane vode. Misija je zavrsena u novembru 2018. kada je nestalo goriva za kontrolu orijentacije.',
      capabilities: [
        'Kamera za snimanje (FC)',
        'VIR spektrometar (vidljivi i IR)',
        'GRaND detektor gama zraka i neutrona',
        'Jonski pogonski sistem (3 motora)',
        'Gravitaciono mapiranje'
      ],
      videos: [
        { title: 'What NASA\'s Dawn Saw on Ceres and Vesta Stunned Me', url: 'https://www.youtube.com/watch?v=yrBUVSNIoOk', channel: 'Astrum' },
        { title: 'Dusk for Dawn: NASA Mission to the Asteroid Belt', url: 'https://www.youtube.com/watch?v=ltvGIXa-GRo', channel: 'NASA Jet Propulsion Laboratory' }
      ],
      link: 'https://science.nasa.gov/mission/dawn/'
    },
    {
      group: 'Komete',
      name: 'Rosetta',
      subtitle: 'Prva sonda u orbiti komete + Philae lender',
      status: 'retired',
      year: 2004,
      sketchfabId: 'efc8f4d2773f45a0b91757453f3e3cb4',
      scaleH: 2.0,
      scaleW: 32.0,
      facts: [
        { label: 'Lansiranje', value: '2. mar. 2004.' },
        { label: 'Kraj misije', value: '30. sep. 2016.' },
        { label: 'Cilj', value: 'Kometa 67P/Curjumov-Gerasimenko' },
        { label: 'Masa', value: '2.900 kg' },
        { label: 'Dimenzije', value: '~2,8 x 2,0 m (raspon ~32 m)' },
        { label: 'Agencija', value: 'ESA' }
      ],
      description: 'Rosetta je ESA-ina sonda koja je napravila istoriju kao prva misija u orbiti oko komete i prva koja je spustila lender na njenu povrsinu. Njen lender Philae je 12. novembra 2014. izvrsio prvo sletanje na kometu u istoriji. Rosetta je otkrila organske molekule, molekularni kiseonik i aminokiseline na kometi. Misija je zavrsena kontrolisanim udarom u kometu 2016.',
      capabilities: [
        'OSIRIS kamera visokog razlaganja',
        'ROSINA maseni spektrometar',
        'VIRTIS vidljivi i IC spektrometar',
        'MIRO mikrotalasni instrument',
        'CONSERT radar za jezgro komete',
        'Philae lender sa 10 instrumenata'
      ],
      videos: [
        { title: 'Rosetta\'s Ongoing Science', url: 'https://www.youtube.com/watch?v=KinazVWZ3Ag', channel: 'ESA' }
      ],
      link: 'https://www.esa.int/Science_Exploration/Space_Science/Rosetta'
    },
    {
      group: 'Komete',
      name: 'Stardust',
      subtitle: 'Prva misija povratka kometarne prasine na Zemlju',
      status: 'retired',
      year: 1999,
      sketchfabId: 'df4e8e4eb4af487998220bea8e10a9db',
      scaleH: 1.7,
      scaleW: 4.8,
      facts: [
        { label: 'Lansiranje', value: '7. feb. 1999.' },
        { label: 'Kraj misije', value: '15. jan. 2006.' },
        { label: 'Cilj', value: 'Kometa Wild 2 (81P/Wild)' },
        { label: 'Masa', value: '385 kg' },
        { label: 'Dimenzije', value: '~1,7 x 0,66 m (raspon ~4,8 m)' },
        { label: 'Agencija', value: 'NASA JPL' }
      ],
      description: 'Stardust je bila NASA-ina misija za prikupljanje prasine komete Wild 2 i medjuzvezdanih cestica. Koristila je aerogel - najlaksu cvstu supstancu na svetu - za "meko hvatanje" krhkih cestica pri brzini od 6 km/s. Kapsula sa uzorcima se vratila na Zemlju 2006. Analiza je otkrila aminokiselinu glicin - gradivni blok zivota - po prvi put na kometi.',
      capabilities: [
        'Aerogel kolektor za meko hvatanje cestica',
        'Navigaciona kamera (NavCam)',
        'CIDA analizator sastava prasine',
        'DFM monitor fluksa prasine',
        'Povratna kapsula za uzorak (SRC)',
        'Dinamicki stit za zastitu od cestica'
      ],
      videos: [
        { title: 'Stardust: How Do We Bring a Comet Home?', url: 'https://www.youtube.com/watch?v=qFI3X9wKBhY', channel: 'NASA JPL' }
      ],
      link: 'https://science.nasa.gov/mission/stardust/'
    },
    {
      group: 'Komete',
      name: 'Deep Impact',
      subtitle: 'Udar u kometu Tempel 1 - prvi pogled ispod povrsine',
      status: 'retired',
      year: 2005,
      sketchfabId: 'c41819875c344e3e99efe79b9fd6164f',
      scaleH: 2.0,
      scaleW: 2.8,
      facts: [
        { label: 'Lansiranje', value: '12. jan. 2005.' },
        { label: 'Udar u kometu', value: '4. jul. 2005.' },
        { label: 'Cilj', value: 'Kometa 9P/Tempel 1' },
        { label: 'Brzina udara', value: '37.000 km/h' },
        { label: 'Masa', value: '973 kg (impaktor 372 kg)' },
        { label: 'Agencija', value: 'NASA JPL' }
      ],
      description: 'Deep Impact je bila NASA-ina misija koja je lansirala bakarni impaktor mase 372 kg u kometu Tempel 1 brzinom od 37.000 km/h - prvi namerni udar u kometu u istoriji. Eksplozija je stvorila krater velicine fudbalskog terena i izbacila materijal iz unutrasnjosti komete koji je analiziran sa proletece sonde. Otkriven je vodeni led, organski molekuli i fina prasina ispod povrsine. Sonda je nastavila rad kao EPOXI misija i preletela kometu Hartley 2 pre nego sto je kontakt izgubljen 2013.',
      capabilities: [
        'HRI teleskop visokog razlaganja',
        'MRI teleskop srednjeg razlaganja',
        'IC spektrometar za sastav materijala',
        'Bakarni impaktor od 372 kg',
        'ITS navigaciona kamera impaktora',
        'Autonomna navigacija do mete'
      ],
      videos: [
        { title: 'Deep Impact: One-Way Trip to Tempel', url: 'https://www.youtube.com/watch?v=MZcLPW6v9aw', channel: 'NASA JPL' },
        { title: 'Deep Impact: Mission Highlights', url: 'https://www.youtube.com/watch?v=_LDYG2I1MWk', channel: 'NASA' }
      ],
      link: 'https://science.nasa.gov/mission/deep-impact-epoxi/'
    },
    {
      group: 'Komete',
      name: 'Giotto',
      subtitle: 'Prvi bliski prelet pored Halejeve komete',
      status: 'retired',
      year: 1985,
      sketchfabId: null,
      scaleH: 1.85,
      scaleW: 1.86,
      facts: [
        { label: 'Lansiranje', value: '2. jul. 1985.' },
        { label: 'Kraj misije', value: '23. jul. 1992.' },
        { label: 'Min. udaljenost', value: '596 km od jezgra komete' },
        { label: 'Brzina prolaza', value: '245.000 km/h' },
        { label: 'Masa', value: '960 kg' },
        { label: 'Agencija', value: 'ESA' }
      ],
      description: 'Giotto je bila prva evropska misija u duboki svemir i prva sonda koja je snimila jezgro komete izbliza. Prosla je na samo 596 km od jezgra Halejeve komete 14. marta 1986. brzinom od 245.000 km/h. Otkrila je da je jezgro tamno poput uglja, nepravilnog oblika i aktivno samo na osvetljenoj strani. Sonda je prezivela udar cestica komete koje su ostetile kameru ali ne i ostale instrumente. Reaktivirana je 1992. za prelet pored komete Grigg-Skjellerup na udaljenosti od 200 km.',
      capabilities: [
        'HMC Halejeva visekanalna kamera',
        'NMS maseni spektrometar neutralnih cestica',
        'IMS jonski maseni spektrometar',
        'DID detektor udara prasine',
        'OPE opticki senzor za prasinu',
        'MAG magnetometar'
      ],
      videos: [
        { title: 'Giotto - ESA\'s First Deep Space Mission', url: 'https://www.youtube.com/watch?v=SNXHFzEM_bI', channel: 'ESA' }
      ],
      link: 'https://www.esa.int/Science_Exploration/Space_Science/Giotto'
    },
    {
      group: 'Komete',
      name: 'Comet Interceptor',
      subtitle: 'Presretanje dinamicki nove komete',
      status: 'planned',
      year: 2029,
      sketchfabId: null,
      scaleH: 3.0,
      scaleW: 5.0,
      facts: [
        { label: 'Planirano lansiranje', value: '~2029.' },
        { label: 'Lokacija cekanja', value: 'L2 tacka' },
        { label: 'Masa', value: '~975 kg (ukupno)' },
        { label: 'Broj letelica', value: '3 (maticna + 2 sonde)' },
        { label: 'Cilj', value: 'Dinamicki nova kometa' },
        { label: 'Agencije', value: 'ESA, JAXA' }
      ],
      description: 'Comet Interceptor je ESA-ina misija koja ce presresti kometu koja nikada ranije nije posetila unutrasnji Suncevi sistem. Za razliku od prethodnih misija (Rosetta, Giotto), cilj je pristinski objekat iz Oortovog oblaka ili cak medjuzvezdani objekat. Letelica ce cekati na L2 tacki do tri godine dok se ne pronadje pogodna kometa. Tri modula ce se razdvojiti i istovremeno posmatrati kometu iz razlicitih uglova, kreirajuci 3D profil njene okoline.',
      capabilities: [
        'Tri nezavisna modula za multiugaonu observaciju',
        'Analiza sastava gasne kome',
        'Merenje prasine, magnetnog polja i plazme',
        'COMPLIMENT sistem za svetlosnu instrumentaciju',
        'Japanski B2 modul (JAXA)',
        'Cekanje na L2 do 3 godine za pravu kometu'
      ],
      videos: [
        { title: 'Comet Interceptor: ESA\'s New Mission', url: 'https://www.youtube.com/watch?v=qSJrJqMnEAg', channel: 'European Space Agency' },
        { title: 'Comet Interceptor Spacecraft Animation', url: 'https://www.youtube.com/watch?v=3qlJFCErwkE', channel: 'ESA' }
      ],
      link: 'https://www.esa.int/Science_Exploration/Space_Science/Comet_Interceptor'
    },
    {
      group: 'Prelet',
      name: 'New Horizons',
      subtitle: 'Putovanje do Plutona i Kuiperovog pojasa',
      status: 'active',
      year: 2006,
      modelUrl: 'models/new-horizons.glb',
      scaleH: 0.7,
      scaleW: 2.2,
      facts: [
        { label: 'Lansiranje', value: '19. jan. 2006.' },
        { label: 'Prelet Plutona', value: '14. jul. 2015.' },
        { label: 'Brzina', value: '~58.000 km/h' },
        { label: 'Udaljenost', value: '>8 mlrd km' },
        { label: 'Masa', value: '478 kg' },
        { label: 'Agencija', value: 'NASA APL' }
      ],
      description: 'New Horizons je jedina sonda koja je posetila Pluton. Tokom proleta jula 2015, otkrila je srcoliki region bele ravnice od azotnog leda koji je odmah nazvan "Tombaugh Regio" po otkrivacu Plutona. Sonda je pokazala da je Pluton geoloski aktivan i ima planine visoke do 3.500 metara. Sada nastavlja putovanje kroz Kuiperov pojas, istrazujuci primitivne objekte na rubu Suncevog sistema.',
      capabilities: [
        'Ralph kamera (MVIC + LEISA)',
        'LORRI teleskop-kamera visoke rezolucije',
        'Alice UV spektrometar',
        'SWAP solarni vetar analizator',
        'PEPSSI energetski cesticni instrument',
        'REX radio eksperiment'
      ],
      videos: [
        { title: 'The Year of Pluto - New Horizons Documentary', url: 'https://www.youtube.com/watch?v=EJxwWpaGoJs', channel: 'NASA' }
      ],
      link: 'https://science.nasa.gov/mission/new-horizons/'
    }
  ]
}
