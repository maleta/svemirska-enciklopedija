window.SECTIONS = window.SECTIONS || {}
window.SECTIONS['moon'] = {
  title: 'Mesec',
  items: [
    // === Sletanja ===
    {
      group: 'Sletanja',
      name: 'Chang\'e 4',
      subtitle: 'Prvo sletanje na daleku stranu Meseca',
      status: 'active',
      year: 2018,
      sketchfabId: null,
      scaleH: 3.8,
      scaleW: 4.2,
      facts: [
        { label: 'Lansiranje', value: '7. dec. 2018.' },
        { label: 'Sletanje', value: '3. jan. 2019.' },
        { label: 'Lokacija', value: 'Krater Von Karman, daleka strana Meseca' },
        { label: 'Masa', value: '1.200 kg (lender)' },
        { label: 'Rover', value: 'Yutu-2 (Zecica od zada 2)' },
        { label: 'Agencija', value: 'CNSA' }
      ],
      description: 'Chang\'e 4 je kineska misija koja je prva u istoriji sletela na daleku stranu Meseca 3. januara 2019. Lender je spusten u krater Von Karman unutar ogromnog bazena Juzni pol-Aitken. Za komunikaciju sa Zemljom koristi satelit-rele Queqiao u orbiti oko Lagranzeove tacke L2. Misija je otkrila materijal iz Mesecevog plasta na povrsini i uspesno proklijala seme pamuka - prvi bioloski eksperiment na Mesecu.',
      capabilities: [
        'Panoramska kamera za snimanje terena',
        'Lunar Penetrating Radar za podpovrsinu',
        'Vidljivi i blisko-IC spektrometar',
        'Niskofrekventni radio spektrometar',
        'Bioloski eksperiment sa semenjem',
        'Komunikacija preko Queqiao satelita-relea'
      ],
      videos: [
        { title: 'China\'s Chang\'e-4 Moon Landing: Descent Video', url: 'https://www.youtube.com/watch?v=gljEGNkdYLo', channel: 'SciNews' },
        { title: 'Why China\'s Landing on the Far Side of the Moon Matters', url: 'https://www.youtube.com/watch?v=WDvVJGiJMtQ', channel: 'Seeker' }
      ],
      link: 'https://www.cnsa.gov.cn'
    },
    {
      group: 'Sletanja',
      name: 'SLIM',
      subtitle: 'Japanski "Moon Sniper" - precizno sletanje na Mesec',
      status: 'retired',
      year: 2023,
      sketchfabId: null,
      scaleH: 2.4,
      scaleW: 2.7,
      facts: [
        { label: 'Lansiranje', value: '6. sep. 2023.' },
        { label: 'Sletanje', value: '19. jan. 2024.' },
        { label: 'Lokacija', value: 'Krater Shioli, More Nektara' },
        { label: 'Preciznost sletanja', value: '~55 m od cilja' },
        { label: 'Masa', value: '700 kg (mokra)' },
        { label: 'Agencija', value: 'JAXA' }
      ],
      description: 'SLIM (Smart Lander for Investigating Moon) je japanski lender poznat kao "Moon Sniper" zbog neverovatne preciznosti sletanja. Sleteo je 19. januara 2024. sa greskom od ~55 metara od ciljane tacke, sto je i dalje unutar cilja od 100 m - prvi "pinpoint" landing na Mesecu ikada. Japan je time postao peta drzava koja je sletela na Mesec. Lender je zavrsio nagnut na 90 stepeni, ali je i dalje obavio naucne zadatke kada su solarni paneli ponovo bili osvetljeni.',
      capabilities: [
        'Multi-Band Camera (MBC) za analizu minerala',
        'Navigacija zasnovana na prepoznavanju kratera',
        'LEV-1 mini rover (skakac)',
        'LEV-2 sferni mikro-rover (SORA-Q)',
        'Autonomno izbegavanje prepreka pri sletanju',
        'Precizna navigacija sa greskom ispod 100 m'
      ],
      videos: [
        { title: 'Japan Lands on Moon! SLIM Moon Sniper Mission Explained', url: 'https://www.youtube.com/watch?v=muK6gFtv7_o', channel: 'Scott Manley' },
        { title: 'SLIM\'s Pinpoint Moon Landing Succeeds!', url: 'https://www.youtube.com/watch?v=XuJ-KDR7yqo', channel: 'SciNews' }
      ],
      link: 'https://global.jaxa.jp/projects/sas/slim/'
    },
    {
      group: 'Sletanja',
      name: 'Odysseus (IM-1)',
      subtitle: 'Prvi komercijalni lender na Mesecu',
      status: 'retired',
      year: 2024,
      sketchfabId: null,
      scaleH: 4.0,
      scaleW: 1.6,
      facts: [
        { label: 'Lansiranje', value: '15. feb. 2024.' },
        { label: 'Sletanje', value: '22. feb. 2024.' },
        { label: 'Lokacija', value: 'Krater Malapert A, juzni pol Meseca' },
        { label: 'Masa', value: '1.908 kg (mokra)' },
        { label: 'Visina', value: '4,0 m' },
        { label: 'Agencija', value: 'Intuitive Machines / NASA CLPS' }
      ],
      description: 'Odysseus je Nova-C lender kompanije Intuitive Machines koji je 22. februara 2024. postao prvi komercijalni letelica koja je sletela na Mesec i prvi americki lender od Apola 17 iz 1972. Sleteo je blizu juznog pola Meseca u krateru Malapert A, ali se nakrivio pod uglom od 30 stepeni. Uprkos tome, svih sest NASA instrumenata je funkcionisalo. Misija je trajala do 29. februara kada je nastupila lunarna noc.',
      capabilities: [
        'EagleCam izbacivi kamera sistem',
        'SCALPSS kamera za proucavanje efekata mlaza',
        'NDL navigacioni Doplerov lidar',
        'ROLSES radio teleskop za lunarnu povrsinu',
        'LN-1 navigacioni demonstrator',
        'Laserski retroreflektor'
      ],
      videos: [
        { title: 'Odysseus Moon Lander Touches Down on Lunar Surface', url: 'https://www.youtube.com/watch?v=5jYnJKqCb3U', channel: 'Wall Street Journal' },
        { title: 'The First Private Moon Landing: Everything You Need to Know', url: 'https://www.youtube.com/watch?v=4-6-1pYMYCg', channel: 'Primal Space' }
      ],
      link: 'https://www.intuitivemachines.com/im-1'
    },
    {
      group: 'Sletanja',
      name: 'Blue Ghost',
      subtitle: 'Firefly komercijalni lender - CLPS program',
      status: 'retired',
      year: 2025,
      sketchfabId: null,
      scaleH: 2.0,
      scaleW: 3.5,
      facts: [
        { label: 'Lansiranje', value: '15. jan. 2025.' },
        { label: 'Sletanje', value: '2. mar. 2025.' },
        { label: 'Lokacija', value: 'Mare Crisium (More Kriza), Mesec' },
        { label: 'Masa', value: '~625 kg (suva)' },
        { label: 'Broj instrumenata', value: '10 NASA eksperimenata' },
        { label: 'Agencija', value: 'Firefly Aerospace / NASA CLPS' }
      ],
      description: 'Blue Ghost je lunarnilender kompanije Firefly Aerospace koji je 2. marta 2025. uspesno sleteo u oblast Mare Crisium. Postao je prva privatna kompanija koja je izvrsila potpuno uspesan soft-landing na Mesec, bez prevrtanja ili naginjanja. Lender je radio 14 dana tokom lunarnog dana, noseci deset NASA eksperimenata. Snimio je prvi HD video sletanja na Mesec i prvi totalni pomracaj Sunca vidjeno sa lunarne povrsine.',
      capabilities: [
        'SCALPSS 1.1 kamera za proucavanje regolita',
        'LMS lunarni magnetski sondiranje',
        'LISTER sonda za merenje toplotnog fluksa',
        'Stereo kamere za HD snimanje sletanja',
        'LETS detektor neutronskog zracenja',
        'GNC sistem za preciznu navigaciju'
      ],
      videos: [
        { title: 'Blue Ghost Lunar Lander: First HD Moon Landing Footage', url: 'https://www.youtube.com/watch?v=nj5MOR-GKWI', channel: 'Firefly Aerospace' },
        { title: 'Blue Ghost Moon Landing - Complete Mission Overview', url: 'https://www.youtube.com/watch?v=R3ZTGBEZTXI', channel: 'SciNews' }
      ],
      link: 'https://fireflyspace.com/missions/blue-ghost-mission-1/'
    },
    {
      group: 'Sletanja',
      name: 'Luna 9',
      subtitle: 'Prvo meko sletanje na Mesec u istoriji',
      status: 'retired',
      year: 1966,
      sketchfabId: 'ba03f46f5a6f4187842d041706850518',
      scaleH: 1.5,
      scaleW: 1.5,
      facts: [
        { label: 'Lansiranje', value: '31. jan. 1966.' },
        { label: 'Sletanje', value: '3. feb. 1966.' },
        { label: 'Lokacija', value: 'Oceanus Procellarum (Okean oluja)' },
        { label: 'Masa', value: '99 kg (kapsula na povrsini)' },
        { label: 'Trajanje', value: '3 dana na povrsini' },
        { label: 'Agencija', value: 'SSSR (OKB-1 / Lavockin)' }
      ],
      description: 'Luna 9 je sovjetska sonda koja je 3. februara 1966. ostvarila prvo meko sletanje na Mesec u istoriji covecenstva. Kapsula tezine 99 kg spustila se u Okean oluja i otvorila cetiri latice za stabilizaciju. Sedam sati nakon sletanja poslala je prvih devet fotografija lunarne povrsine, ukljucujuci pet panorama. Misija je dokazala da je povrsina Meseca cvrsta i da lender nece potonuti u prasinu - kljucna informacija za buduci Apollo program.',
      capabilities: [
        'Panoramska kamera za snimanje povrsine',
        'Detektor radijacije',
        'Cetiri latice za stabilizaciju na povrsini',
        'Hemijska baterija za napajanje',
        'Radio predajnik za slanje slika',
        'Amortizeri za ublazavanje udara pri sletanju'
      ],
      videos: [
        { title: 'Luna 9 - The First Soft Landing on the Moon', url: 'https://www.youtube.com/watch?v=yaSB5Kxlm5M', channel: 'Astrum' }
      ],
      link: 'https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=1966-006A'
    },
    {
      group: 'Sletanja',
      name: 'Luna 16',
      subtitle: 'Prvo robotsko vracanje uzoraka sa Meseca',
      status: 'retired',
      year: 1970,
      sketchfabId: null,
      scaleH: 3.96,
      scaleW: 3.96,
      facts: [
        { label: 'Lansiranje', value: '12. sep. 1970.' },
        { label: 'Sletanje', value: '20. sep. 1970.' },
        { label: 'Povratak uzoraka', value: '24. sep. 1970.' },
        { label: 'Masa uzorka', value: '101 g lunarnog tla' },
        { label: 'Lokacija', value: 'Mare Fecunditatis (More plodnosti)' },
        { label: 'Agencija', value: 'SSSR (Lavockin)' }
      ],
      description: 'Luna 16 je sovjetska misija koja je 1970. godine prva u istoriji robotski prikupila uzorke sa Meseca i vratila ih na Zemlju - bez ljudske posade. Sonda je sletela u More plodnosti, busilicom izvadila 101 gram lunarnog regolita do dubine od 35 cm, a zatim je ascender poleteo sa povrsine i vratio kapsulu u Kazahstan. Analiza je pokazala da je materijal slican bazaltu koji je doneo Apollo 12. Ovi uzorci su jedini mesecevi kameni u privatnom vlasnistvu.',
      capabilities: [
        'Automatska busilica za dubinu do 35 cm',
        'Hermeticka kapsula za uzorke',
        'Ascender za uzletanje sa Meseca',
        'Autonomno sletanje bez pomoci sa Zemlje',
        'Povratna kapsula sa padobranom',
        'Televizijska kamera za dokumentovanje'
      ],
      videos: [
        { title: 'Luna 16: How the Soviets Stole Moon Rocks', url: 'https://www.youtube.com/watch?v=bGd7GQKQ-JY', channel: 'Astrum' }
      ],
      link: 'https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=1970-072A'
    },
    {
      group: 'Sletanja',
      name: 'Chang\'e 5',
      subtitle: 'Kineska misija povratka uzoraka sa Meseca',
      status: 'retired',
      year: 2020,
      scaleH: 5.0,
      scaleW: 5.2,
      facts: [
        { label: 'Lansiranje', value: '23. nov. 2020.' },
        { label: 'Kraj misije', value: '16. dec. 2020.' },
        { label: 'Cilj', value: 'Mesec (Oceanus Procellarum)' },
        { label: 'Masa', value: '8.200 kg' },
        { label: 'Dimenzije', value: '~5,0 x 5,2 m (4 modula)' },
        { label: 'Agencija', value: 'CNSA' }
      ],
      description: 'Chang\'e 5 je kineska robotska misija koja je prikupila 1.731 gram lunarnog materijala i vratila ga na Zemlju - prvi povratak mesecevog tla od sovjetske Lune 24 iz 1976. Sastojala se od cetiri modula: orbitera, povratne kapsule, lendera i ascendera. Uzorci iz Oceanus Procellarum stari su oko 2 milijarde godina - znatno mladji od Apollo uzoraka.',
      capabilities: [
        'Busenje do 2 m dubine',
        'Mehanicka kaskica za povrsinske uzorke',
        'PCAM panoramska kamera',
        'LRPR radar za sondiranje regolita',
        'LMS mineroloski spektrometar',
        'Automatsko dokiranje u lunarnoj orbiti'
      ],
      videos: [
        { title: 'China\'s Chang\'e 5 Moon Landing and Sample Collection', url: 'https://www.youtube.com/watch?v=PCtK7BWMK-c', channel: 'SciNews' }
      ],
      link: 'https://www.cnsa.gov.cn'
    },
    {
      group: 'Sletanja',
      name: 'Chang\'e 6',
      subtitle: 'Prva misija povratka uzoraka sa daleke strane Meseca',
      status: 'retired',
      year: 2024,
      sketchfabId: 'adb040629d854f8dbec71d297d627c6f',
      scaleH: 5.0,
      scaleW: 5.2,
      facts: [
        { label: 'Lansiranje', value: '3. maj 2024.' },
        { label: 'Kraj misije', value: '25. jun. 2024.' },
        { label: 'Cilj', value: 'Mesec (daleka strana - Juzni pol-Aitken)' },
        { label: 'Masa', value: '8.200 kg' },
        { label: 'Dimenzije', value: '~5,0 x 5,2 m (4 modula)' },
        { label: 'Agencija', value: 'CNSA' }
      ],
      description: 'Chang\'e 6 je istorijska kineska misija koja je prva u istoriji prikupila uzorke sa daleke strane Meseca. Lender je sleteo u krater Apolon unutar Juznog pol-Aitken bazena i prikupio 1.935 grama materijala. Analiza uzoraka je otkrila dva vulkanska dogadjaja na dalekoj strani Meseca - pre 2,8 i 4,2 milijarde godina.',
      capabilities: [
        'Busenje za podpovrsinske uzorke',
        'Mehanicka kaskica za povrsinski regolit',
        'LCAM kamera za sletanje',
        'Mineroloski spektrometar',
        'Detektor radona',
        'Automatski transfer uzoraka u orbiti'
      ],
      videos: [
        { title: 'China\'s Chang\'e 6 Far Side Moon Landing', url: 'https://www.youtube.com/watch?v=rfDLfJoHgeU', channel: 'SciNews' }
      ],
      link: 'https://www.cnsa.gov.cn'
    },
    {
      group: 'Sletanja',
      name: 'Chandrayaan-3',
      subtitle: 'ISRO - Indija na juznom polu Meseca',
      status: 'retired',
      year: 2023,
      sketchfabId: 'f0d0af01c27d4dd58fc05082bad0348a',
      scaleH: 1.2,
      scaleW: 2.0,
      facts: [
        { label: 'Lansiranje', value: '14. jul. 2023.' },
        { label: 'Sletanje', value: '23. avg. 2023.' },
        { label: 'Lokacija', value: 'Juzni pol Meseca' },
        { label: 'Masa', value: '3.900 kg (ukupno)' },
        { label: 'Dimenzije', value: 'Lander: ~2,0 x 2,0 x 1,2 m' },
        { label: 'Rover', value: 'Pragyan (26 kg)' },
        { label: 'Agencija', value: 'ISRO' }
      ],
      description: 'Chandrayaan-3 je misija kojom je Indija postala cetvrta zemlja koja je sletela na Mesec i prva koja je sletela blizu juznog pola. Vikram lander i Pragyan rover su radili 14 dana, potvrdivsi prisustvo sumpora i drugih elemenata u tlu juznog pola. Propulzioni modul ostaje u orbiti kao komunikacioni rele i nastavlja naucna posmatranja Meseca i Zemlje.',
      capabilities: [
        'Pragyan rover sa alfa spektrometrom',
        'RAMBHA Langmuirova sonda',
        'ILSA sejsmograf',
        'ChaSTE termalni eksperiment',
        'SHAPE spektrometar'
      ],
      videos: [
        { title: 'Chandrayaan-3 Mission Soft-landing LIVE Telecast', url: 'https://www.youtube.com/watch?v=DLA_64yz8Ss', channel: 'ISRO Official' }
      ],
      link: 'https://www.isro.gov.in/Chandrayaan3.html'
    },
    {
      group: 'Sletanja',
      name: 'Beresheet',
      subtitle: 'Prva privatna misija sletanja na Mesec (neuspesno)',
      status: 'retired',
      year: 2019,
      scaleH: 1.5,
      scaleW: 2.3,
      facts: [
        { label: 'Lansiranje', value: '22. feb. 2019.' },
        { label: 'Pokusaj sletanja', value: '11. apr. 2019.' },
        { label: 'Ishod', value: 'Pad na povrsinu' },
        { label: 'Masa', value: '585 kg' },
        { label: 'Dimenzije', value: '~1,5 x 2,3 m' },
        { label: 'Organizacija', value: 'SpaceIL / IAI (Izrael)' }
      ],
      description: 'Beresheet je bila prva privatno finansirana misija koja je pokusala sletanje na Mesec. Tokom spustanja otkazao je ziroskop sto je dovelo do gasenja glavnog motora - sonda je udarila u povrsinu brzinom od oko 500 km/h. Uprkos neuspehu, Izrael je postao sedma zemlja koja je dostigla lunarnu orbitu.',
      capabilities: [
        'Laserski retroreflektor (NASA)',
        'Magnetometar za merenje lunarnih anomalija',
        'Kamera za snimanje povrsine',
        'Vremenska kapsula sa digitalnim arhivom',
        'Komunikacioni sistem sa Zemljom'
      ],
      videos: [
        { title: 'Israel\'s Beresheet Spacecraft Crashes Into Moon', url: 'https://www.youtube.com/watch?v=_S8Rpr-SNGY', channel: 'Wall Street Journal' }
      ],
      link: 'https://science.nasa.gov/mission/beresheet/'
    },
    {
      group: 'Sletanja',
      name: 'Peregrine Mission One',
      subtitle: 'Komercijalni lunarni lender - Astrobotic',
      status: 'retired',
      year: 2024,
      sketchfabId: 'ba9e688d99a54b2abee0ea12583d9492',
      scaleH: 1.9,
      scaleW: 2.5,
      facts: [
        { label: 'Lansiranje', value: '8. jan. 2024.' },
        { label: 'Kraj misije', value: '18. jan. 2024.' },
        { label: 'Masa', value: '1.283 kg' },
        { label: 'Nosivost', value: '90 kg korisnog tereta' },
        { label: 'Uzrok neuspeha', value: 'Curenje goriva' },
        { label: 'Agencija', value: 'Astrobotic / NASA CLPS' }
      ],
      description: 'Peregrine Mission One bio je prvi komercijalni lunarni lender kompanije Astrobotic, lansiran u okviru NASA-inog programa CLPS. Trebalo je da bude prvi americki lender na Mesecu od Apollo 17 misije 1972. godine. Medutim, ubrzo nakon odvajanja od rakete Vulcan Centaur doslo je do curenja goriva koje je onemogucilo sletanje. Nakon sest dana, letelica je usmerena u Zemljinu atmosferu gde je izgorela iznad Tihog okeana 18. januara 2024.',
      capabilities: [
        'Sistem za precizno sletanje na Mesec',
        'Solarne celije sa litijum-jonskom baterijom',
        '5 NASA naucnih instrumenata',
        'Kapacitet za 20+ komercijalnih tereta',
        'Cetiri noge za sletanje'
      ],
      videos: [
        { title: 'Vulcan Cert-1 Launch with Astrobotic Peregrine', url: 'https://www.youtube.com/watch?v=mUCR6GN2jLo', channel: 'United Launch Alliance' },
        { title: 'What Happened to Astrobotic\'s Peregrine Lunar Lander?', url: 'https://www.youtube.com/watch?v=pXWOl7vKbwI', channel: 'Scott Manley' }
      ],
      link: 'https://www.astrobotic.com/astrobotics-peregrine-launches-to-the-moon/'
    },
    // === Roveri ===
    {
      group: 'Roveri',
      name: 'Yutu-2',
      subtitle: 'Rover na dalekoj strani Meseca - deo misije Chang\'e 4',
      status: 'active',
      year: 2019,
      sketchfabId: null,
      scaleH: 1.5,
      scaleW: 1.0,
      facts: [
        { label: 'Pocetak rada', value: '3. jan. 2019.' },
        { label: 'Lokacija', value: 'Krater Von Karman, daleka strana' },
        { label: 'Masa', value: '140 kg' },
        { label: 'Predjena razdaljina', value: '>1.500 m' },
        { label: 'Dizajnirani vek', value: '3 meseca (radi 6+ godina)' },
        { label: 'Agencija', value: 'CNSA' }
      ],
      description: 'Yutu-2 (Zecica od zada 2) je kineski lunarni rover koji istrazuje daleku stranu Meseca kao deo misije Chang\'e 4. Postavljen na povrsinu 3. januara 2019, dizajniran je da radi samo tri meseca, ali je i dalje aktivan nakon vise od sest godina. Oborio je rekord duzine rada lunarnog rovera koji je drzao sovjetski Lunokhod 1 (321 dan). Rover je otkrio materijal iz dubine Mesecevog plasta i napravio detaljne analize regolita na neistrazenom terenu.',
      capabilities: [
        'Panoramska kamera za navigaciju i snimanje',
        'Lunar Penetrating Radar do dubine 40 m',
        'Vidljivi i blisko-IC spektrometar (VNIS)',
        'Neutralni atomski detektor (ASAN)',
        'Sest tockova sa nezavisnim pogonom',
        'Solarne celije za napajanje'
      ],
      videos: [
        { title: 'Yutu-2: Six Years Driving on the Moon\'s Far Side', url: 'https://www.youtube.com/watch?v=WCxSiS_wBSE', channel: 'Space.com' },
        { title: 'China\'s Jade Rabbit 2 Rover Exploring the Far Side of the Moon', url: 'https://www.youtube.com/watch?v=8V-gYluuwbw', channel: 'SciNews' }
      ],
      link: 'https://www.cnsa.gov.cn'
    },
    {
      group: 'Roveri',
      name: 'Lunokhod 1',
      subtitle: 'Prvi rover na drugom nebeskom telu',
      status: 'retired',
      year: 1970,
      sketchfabId: '3f5a5f02ad53447b9dff335e42d2469c',
      scaleH: 1.35,
      scaleW: 2.15,
      facts: [
        { label: 'Lansiranje', value: '10. nov. 1970.' },
        { label: 'Sletanje (Luna 17)', value: '17. nov. 1970.' },
        { label: 'Kraj rada', value: '14. sep. 1971.' },
        { label: 'Predjena razdaljina', value: '10,54 km' },
        { label: 'Masa', value: '756 kg' },
        { label: 'Agencija', value: 'SSSR (Lavockin)' }
      ],
      description: 'Lunokhod 1 je prvi rover koji se ikada kretao po povrsini drugog nebeskog tela. Dopremljen na Mesec sondom Luna 17, sleteo je u More kisa 17. novembra 1970. Dizajniran za 90 dana rada, funkcionisao je neverovatnih 322 dana. Tim od petoro operatera na Zemlji upravljao je roverom u realnom vremenu sa kasnjenjem signala od samo 1,3 sekunde. Presao je 10,5 km, snimio 20.000 televizijskih slika i 206 panorama.',
      capabilities: [
        'Dve televizijske kamere za upravljanje',
        'RIFMA rendgenski fluorescencni spektrometar',
        'Penetrometar za cvrstocu tla',
        'Kosmicki detektor zracenja',
        'Laserski retroreflektor (francuski)',
        'Poklopac sa solarnim celijama i radioizotopski grejac'
      ],
      videos: [
        { title: 'Lunokhod: The Soviet Moon Rovers', url: 'https://www.youtube.com/watch?v=kHJCDADMJgI', channel: 'Curious Droid' },
        { title: 'The First Rover on Another World - Lunokhod 1', url: 'https://www.youtube.com/watch?v=6D_hpMFXNQI', channel: 'Astrum' }
      ],
      link: 'https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=1970-095A'
    },
    {
      group: 'Roveri',
      name: 'Lunokhod 2',
      subtitle: 'Sovjetski lunarni rover - rekorder u predjenom putu',
      status: 'retired',
      year: 1973,
      sketchfabId: 'd7419015501640998bc5d00ca4c0f9f4',
      scaleH: 1.35,
      scaleW: 2.15,
      facts: [
        { label: 'Lansiranje', value: '8. jan. 1973.' },
        { label: 'Sletanje (Luna 21)', value: '15. jan. 1973.' },
        { label: 'Kraj rada', value: '10. maj 1973.' },
        { label: 'Predjena razdaljina', value: '42,1 km' },
        { label: 'Masa', value: '840 kg' },
        { label: 'Agencija', value: 'SSSR (Lavockin)' }
      ],
      description: 'Lunokhod 2 je drugi sovjetski rover na Mesecu, dopremljen sondom Luna 21 u januar 1973. Bio je poboljsana verzija Lunokhoda 1, sa trecim navigacionim kamerom i boljom pokretljivoscu. Presao je rekordnih 42,1 km - rekord koji je stajao sve do 2014. kada ga je oborio marsovski rover Opportunity. Misija je zavrsena u maju 1973. kada je poklopac rovera okrznuo zid kratera i prosuo prasinu na radijatore, izazivajuci pregrevanje.',
      capabilities: [
        'Tri televizijske kamere za navigaciju',
        'RIFMA rendgenski spektrometar (poboljsan)',
        'Magnetometar za merenje magnetnog polja',
        'Fotodetektori za merenje vidljivog svetla',
        'Astrofotometar za posmatranje neba',
        'Laserski retroreflektor (francuski)'
      ],
      videos: [
        { title: 'Lunokhod: The Soviet Moon Rovers', url: 'https://www.youtube.com/watch?v=kHJCDADMJgI', channel: 'Curious Droid' }
      ],
      link: 'https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=1973-001A'
    },
    {
      group: 'Roveri',
      name: 'VIPER',
      subtitle: 'Lunarni rover za istrazivanje leda - otkazan',
      status: 'retired',
      year: 2024,
      sketchfabId: null,
      scaleH: 1.5,
      scaleW: 1.5,
      facts: [
        { label: 'Status', value: 'Otkazan jul. 2024.' },
        { label: 'Planirano lansiranje', value: '~2025.' },
        { label: 'Masa', value: '447 kg (rover)' },
        { label: 'Dimenzije', value: '1,5 x 1,5 x 2,5 m' },
        { label: 'Cena projekta', value: '~450 mil. USD' },
        { label: 'Agencija', value: 'NASA Ames' }
      ],
      description: 'VIPER (Volatiles Investigating Polar Exploration Rover) bio je NASA-in lunarni rover namenjen istrazivanju vodenog leda na juznom polu Meseca. Rover velicine golf-kolica bio je potpuno sastavljen i testiran kada je NASA otkazala misiju u julu 2024. zbog budzetskih ogranicenja, sto je izazvalo ostre kritike naucne zajednice. U septembru 2025. NASA je dodelila ugovor kompaniji Blue Origin za moguce lansiranje rovera u buducnosti.',
      capabilities: [
        'NSS neutronski spektrometar',
        'NIRVSS blisko-infracrveni spektrometar',
        'MSolo maseni spektrometar',
        'TRIDENT busilica od 1 metar',
        'Voznja u trajnoj senci na Mesecu'
      ],
      videos: [
        { title: 'VIPER: NASA\'s Lunar Ice-Hunting Rover', url: 'https://www.youtube.com/watch?v=VTxOSCuASgM', channel: 'NASA' },
        { title: 'NASA Cancels VIPER Moon Rover After Spending $450M', url: 'https://www.youtube.com/watch?v=5mPSVMz3vUc', channel: 'Scott Manley' }
      ],
      link: 'https://science.nasa.gov/mission/viper/'
    },
    // === Orbiteri ===
    {
      group: 'Orbiteri',
      name: 'Lunar Reconnaissance Orbiter',
      subtitle: 'NASA - detaljno mapiranje Meseca',
      status: 'active',
      year: 2009,
      sketchfabId: 'e29627e1574042feab23a0b57ff54cfd',
      scaleH: 2.8,
      scaleW: 4.0,
      facts: [
        { label: 'Lansiranje', value: '18. jun. 2009.' },
        { label: 'Orbita', value: 'Mesec (~50 km)' },
        { label: 'Rezolucija kamere', value: 'do 50 cm/px' },
        { label: 'Masa', value: '1.916 kg' },
        { label: 'Dimenzije', value: '~4,0 x 2,8 m (sa panelom)' },
        { label: 'Agencija', value: 'NASA GSFC' }
      ],
      description: 'Lunar Reconnaissance Orbiter (LRO) je najdetaljniji kartograf Meseca. Njegove kamere su snimile celokupnu povrsinu u rezoluciji od 50 cm - dovoljno da se vide tragovi koraka astronauta programa Apollo. LRO je pronasao vodeni led u trajno zasenjenim kraterima na polovima i mapirao temperaturu, radijaciju i teren za buduce lunarne misije programa Artemis.',
      capabilities: [
        'LROC kamera (50 cm/px)',
        'LOLA laserski visinomer',
        'Mini-RF radar',
        'Diviner termalni radiometar',
        'LAMP UV spektrograf',
        'CRaTER detektor kosmickih zraka'
      ],
      videos: [
        { title: 'Tour of the Moon in 4K', url: 'https://www.youtube.com/watch?v=nr5Pj6GQL2o', channel: 'NASA Goddard' }
      ],
      link: 'https://science.nasa.gov/mission/lro/'
    },
    {
      group: 'Orbiteri',
      name: 'Chandrayaan-1',
      subtitle: 'ISRO - prvi indijski lunarni orbiter, otkrio vodu',
      status: 'retired',
      year: 2008,
      sketchfabId: null,
      scaleH: 1.5,
      scaleW: 1.5,
      facts: [
        { label: 'Lansiranje', value: '22. okt. 2008.' },
        { label: 'Orbita', value: 'Mesec (~100 km)' },
        { label: 'Kraj misije', value: '28. avg. 2009.' },
        { label: 'Masa', value: '1.380 kg' },
        { label: 'Dimenzije', value: '~1,5 x 1,5 x 1,5 m' },
        { label: 'Instrumenti', value: '11 (5 indijskih, 6 stranih)' },
        { label: 'Agencija', value: 'ISRO' }
      ],
      description: 'Chandrayaan-1 je prva indijska lunarna misija i misija koja je promenila nase razumevanje Meseca. Njen NASA instrument Moon Mineralogy Mapper (M3) potvrdio je prisustvo vodenog leda na Mesecevoj povrsini - jedno od najznacajnijih otkrica u istoriji lunarne nauke. Moon Impact Probe (MIP) je namerno udaren u povrsinu blizu juznog pola, detektujuci vodu deset meseci pre NASA-inog M3 instrumenta. Misija je trajala 312 dana umesto planiranih dve godine, ali je ispunila vecinu naucnih ciljeva.',
      capabilities: [
        'TMC terenska kamera (5 m/px)',
        'HySI hiperspektralni imager',
        'NASA M3 mineroloski spektrometar',
        'Mini-SAR radar za vodeni led',
        'Moon Impact Probe (MIP)',
        'CIXS rendgenski spektrometar',
        'SIR-2 blisko-infracrveni spektrometar'
      ],
      videos: [
        { title: 'India\'s Giant Leap to the Moon: Unveiling Chandrayaan-1', url: 'https://www.youtube.com/watch?v=E6HqjLS7h_4', channel: 'Atomic Analyzer' },
        { title: 'Chandrayaan discovers water on moon', url: 'https://www.youtube.com/watch?v=JRVuGsGnWw4', channel: 'NDTV' }
      ],
      link: 'https://www.isro.gov.in/Chandrayaan-1.html'
    },
    {
      group: 'Orbiteri',
      name: 'CAPSTONE',
      subtitle: 'Izvidjac orbite za buducu stanicu Gateway',
      status: 'active',
      year: 2022,
      scaleH: 0.34,
      scaleW: 0.34,
      facts: [
        { label: 'Lansiranje', value: '28. jun. 2022.' },
        { label: 'Ulazak u orbitu', value: '14. nov. 2022.' },
        { label: 'Orbita', value: 'NRHO (skoro-pravolinijska halo)' },
        { label: 'Masa', value: '25 kg' },
        { label: 'Velicina', value: '12U CubeSat (~34 x 34 x 61 cm)' },
        { label: 'Agencija', value: 'NASA / Advanced Space' }
      ],
      description: 'CAPSTONE je mali CubeSat koji je prvi vestacki objekat u skoro-pravolinijskoj halo orbiti (NRHO) oko Meseca - istoj orbiti planiranoj za stanicu Gateway. Lansiran Rocket Lab-ovom raketom iz Novog Zelanda, postavsi najmanji teret ikada poslan ka Mesecu. Testira stabilnost orbite i navigaciju za buducu lunarnu infrastrukturu.',
      capabilities: [
        'CAPS jednosmerni raspon za navigaciju',
        'Testiranje NRHO orbitalne stabilnosti',
        'Autonomna navigacija Chip-Scale Atomic Clock',
        'Crosslink sa Lunar Reconnaissance Orbiter',
        'Verifikacija komunikacija za Gateway'
      ],
      videos: [
        { title: 'CAPSTONE: Flying a New Orbit Around the Moon', url: 'https://www.youtube.com/watch?v=bS65vJhBW0w', channel: 'NASA' }
      ],
      link: 'https://www.nasa.gov/smallspacecraft/capstone/'
    },
    {
      group: 'Orbiteri',
      name: 'Clementine',
      subtitle: 'NASA/DoD - prva kompletna mapa Meseca',
      status: 'retired',
      year: 1994,
      sketchfabId: '50b585eadd4a496fa20d525e3dd5cba5',
      scaleH: 1.1,
      scaleW: 1.1,
      facts: [
        { label: 'Lansiranje', value: '25. jan. 1994.' },
        { label: 'Kraj misije', value: '7. maj 1994.' },
        { label: 'Orbita', value: 'Mesec (feb-maj 1994.)' },
        { label: 'Masa', value: '424 kg' },
        { label: 'Dimenzije', value: '~1,14 x 1,88 m' },
        { label: 'Fotografija', value: '1.600.000 digitalnih slika' },
        { label: 'Agencije', value: 'NASA, BMDO (DoD)' }
      ],
      description: 'Clementine je bila zajednicka misija NASA-e i Ministarstva odbrane SAD koja je 1994. napravila prvu kompletnu mapu Meseceve povrsine, ukljucujuci polarne regione. Tokom dva meseca u lunarnoj orbiti, njeni senzori su snimili 1,6 miliona digitalnih slika u vise spektralnih opsega. Clementine je prva pronasla indikacije vodenog leda na dnu trajno zasenjenih kratera na juznom polu Meseca. Misija je zavrsena kada je kvar kompjutera izazvao nekontrolisano okretanje letelice brzinom od 80 obrtaja u minutu.',
      capabilities: [
        'UV/Vis kamera za multispektralno snimanje',
        'NIR blisko-infracrvena kamera',
        'LWIR termo-infracrvena kamera',
        'HiRes kamera visoke rezolucije',
        'LIDAR laserski visinomer',
        'Detektor naelektrisanih cestica'
      ],
      videos: [
        { title: 'Clementine Mission to the Moon', url: 'https://www.youtube.com/watch?v=OdVTU3dBNHI', channel: 'NASA' },
        { title: '30 Years Ago: Clementine Changes Our View of the Moon', url: 'https://www.youtube.com/watch?v=1Z1xwXrP5gE', channel: 'NASA Goddard' }
      ],
      link: 'https://science.nasa.gov/mission/clementine/'
    },
    {
      group: 'Orbiteri',
      name: 'Lunar Prospector',
      subtitle: 'NASA - potvrda vodenog leda na polovima Meseca',
      status: 'retired',
      year: 1998,
      sketchfabId: null,
      scaleH: 1.4,
      scaleW: 1.2,
      facts: [
        { label: 'Lansiranje', value: '7. jan. 1998.' },
        { label: 'Kraj misije', value: '31. jul. 1999.' },
        { label: 'Trajanje', value: '19 meseci' },
        { label: 'Orbita', value: 'Mesec (~100 km, polarna)' },
        { label: 'Masa', value: '296 kg' },
        { label: 'Dimenzije', value: '~1,4 x 1,2 m (precnik)' },
        { label: 'Agencija', value: 'NASA Ames' }
      ],
      description: 'Lunar Prospector je NASA-ina misija iz programa Discovery koja je 19 meseci krstila Mesecom u niskoj polarnoj orbiti. Njeni instrumenti su potvrdili prisustvo vodenog leda na oba pola Meseca - procenjeno na oko 300 miliona tona mesanog u regolitu. Neutronski spektrometar je detektovao vodonik u trajno zasenjenim kraterima, sto je bio kljucan dokaz za buducu lunarnu kolonizaciju. Misija je zavrsena namernim udarom u krater Shoemaker na juznom polu 1999. godine.',
      capabilities: [
        'Neutronski spektrometar za detekciju vodonika',
        'Gama-zracni spektrometar za hemijski sastav',
        'Magnetometar i elektronski reflektometar',
        'Alfa-cesticni spektrometar',
        'Doplerov eksperiment za gravitaciju'
      ],
      videos: [
        { title: 'Lunar Prospector - NASA Discovery Mission', url: 'https://www.youtube.com/watch?v=6-07v4bEdBs', channel: 'NASA' },
        { title: 'Searching for Water on the Moon', url: 'https://www.youtube.com/watch?v=7z8gSkeMssg', channel: 'NASA Goddard' }
      ],
      link: 'https://science.nasa.gov/mission/lunar-prospector/'
    },
    {
      group: 'Orbiteri',
      name: 'GRAIL',
      subtitle: 'NASA - gravitaciona mapa Meseca najviseg razlaganja',
      status: 'retired',
      year: 2011,
      sketchfabId: null,
      scaleH: 0.6,
      scaleW: 0.8,
      facts: [
        { label: 'Lansiranje', value: '10. sep. 2011.' },
        { label: 'Kraj misije', value: '17. dec. 2012.' },
        { label: 'Trajanje', value: '15 meseci' },
        { label: 'Orbita', value: 'Mesec (~55 km, polarna)' },
        { label: 'Masa', value: '~202 kg (svaka)' },
        { label: 'Imena letelica', value: 'Ebb i Flow' },
        { label: 'Agencija', value: 'NASA JPL' }
      ],
      description: 'GRAIL (Gravity Recovery and Interior Laboratory) je NASA-ina misija koja je koristila dve letelice u tandemu - Ebb i Flow - za kreiranje najpreciznije gravitacione mape bilo kog nebeskog tela. Merenjem promena rastojanja izmedju dve sonde sa tacnoscu od jednog mikrometra, GRAIL je otkrio da je Meseceva kora tanja nego sto se ranije mislilo (34-43 km). Mesto udara sondi na kraju misije nazvano je po astronautkinji Sally Ride. Imena letelica su predlozili ucenici cetvrtog razreda iz Montane.',
      capabilities: [
        'LGRS laserski sistem za merenje rastojanja',
        'MoonKAM edukaciona kamera',
        'RSB radio-naucni eksperiment',
        'Ultra-precizno merenje gravitacije (1 mikrometar)',
        'Mapiranje podpovrsinskih masenih koncentracija'
      ],
      videos: [
        { title: 'GRAIL\'s Gravity Tour of the Moon', url: 'https://www.youtube.com/watch?v=UIKJyRBXLMg', channel: 'NASA Jet Propulsion Laboratory' },
        { title: 'GRAIL Returns Unique Moon Video', url: 'https://www.youtube.com/watch?v=GQaLnuqBhSc', channel: 'NASA Jet Propulsion Laboratory' }
      ],
      link: 'https://science.nasa.gov/mission/grail/'
    },
    {
      group: 'Orbiteri',
      name: 'LADEE',
      subtitle: 'NASA - istrazivanje lunarne egzosfere i prasine',
      status: 'retired',
      year: 2013,
      sketchfabId: null,
      scaleH: 1.5,
      scaleW: 2.4,
      facts: [
        { label: 'Lansiranje', value: '7. sep. 2013.' },
        { label: 'Orbita', value: 'Mesec (~20-60 km)' },
        { label: 'Kraj misije', value: '18. apr. 2014.' },
        { label: 'Masa', value: '383 kg' },
        { label: 'Dimenzije', value: '~2,4 x 1,5 m (telo)' },
        { label: 'Raketa', value: 'Minotaur V' },
        { label: 'Agencija', value: 'NASA Ames' }
      ],
      description: 'LADEE (Lunar Atmosphere and Dust Environment Explorer) je NASA-ina misija koja je istrazivala ultra-tanku atmosferu Meseca i lunarnu prasinu. Leteci na samo 20-60 km iznad povrsine, LADEE je otkrio da mikrometeoriti koji udaraju u povrsinu podizu oblak sitne prasine, i da su helijum, neon i argon najzastupljeniji gasovi u lunarnoj egzosferi. Misija je takodje testirala revolucionarni laserski komunikacioni sistem koji je postigao brzinu prenosa od 622 Mbit/s sa Meseca.',
      capabilities: [
        'UVS ultraljubicasti/vidljivi spektrometar',
        'NMS neutralni maseni spektrometar',
        'LDEX detektor lunarne prasine',
        'LLCD laserski komunikacioni sistem',
        'Modularni dizajn letelice'
      ],
      videos: [
        { title: 'NASA Completes LADEE Mission with Planned Impact on Moon\'s Surface', url: 'https://www.youtube.com/watch?v=n5JThUpGTQY', channel: 'NASA Ames Research Center' },
        { title: 'NASA\'s LADEE Spacecraft Begins Science Operations', url: 'https://www.youtube.com/watch?v=bCKxGxF8zhE', channel: 'NASA Ames Research Center' }
      ],
      link: 'https://science.nasa.gov/mission/ladee/'
    },
    {
      group: 'Orbiteri',
      name: 'Kaguya (SELENE)',
      subtitle: 'JAXA - japanski lunarni orbiter sa HDTV kamerom',
      status: 'retired',
      year: 2007,
      sketchfabId: null,
      scaleH: 2.1,
      scaleW: 2.1,
      facts: [
        { label: 'Lansiranje', value: '14. sep. 2007.' },
        { label: 'Orbita', value: 'Mesec (~100 km)' },
        { label: 'Kraj misije', value: '10. jun. 2009.' },
        { label: 'Masa', value: '~3.020 kg' },
        { label: 'Dimenzije', value: '~2,1 x 2,1 x 4,8 m' },
        { label: 'Instrumenti', value: '14 naucnih instrumenata' },
        { label: 'Agencija', value: 'JAXA' }
      ],
      description: 'Kaguya (SELENE) je bila najveca i najslozenija lunarna misija od programa Apollo. Nosila je 14 naucnih instrumenata i dva mala satelita (Okina i Ouna) za radio-nauku. Najpoznatija je po HDTV kameri razvijenoj sa NHK-om, koja je snimila prve HD snimke "izlaska Zemlje" iznad lunarnog horizonta od vremena Apollo misija. Kaguya je detaljno mapirala gravitaciono polje, mineroloski sastav i topografiju celokupne povrsine Meseca.',
      capabilities: [
        'HDTV kamera (sa NHK-om)',
        'TC kamera terena (10 m/px)',
        'MI multispektralni imager',
        'LALT laserski visinomer',
        'Gama-zracni spektrometar',
        'Magnetometar / plazma analizator',
        'Dva mala satelita (Okina, Ouna)'
      ],
      videos: [
        { title: 'KAGUYA taking "Full Earth-rise" by HDTV (Apr. 5, 2008)', url: 'https://www.youtube.com/watch?v=H1KWtG66lEQ', channel: 'JAXA' },
        { title: 'Earthset Glare Viewed by JAXA Kaguya Spacecraft', url: 'https://www.youtube.com/watch?v=ArcAcL5Kxvc', channel: 'The Planetary Society' }
      ],
      link: 'https://global.jaxa.jp/projects/sat/selene/'
    },
    {
      group: 'Orbiteri',
      name: 'Danuri (KPLO)',
      subtitle: 'Prvi korejski lunarni orbiter',
      status: 'active',
      year: 2022,
      sketchfabId: null,
      scaleH: 1.8,
      scaleW: 6.3,
      facts: [
        { label: 'Lansiranje', value: '4. avg. 2022.' },
        { label: 'Orbita', value: 'Mesec (~100 km)' },
        { label: 'Masa', value: '678 kg' },
        { label: 'Dimenzije', value: '~6,3 x 1,8 m (sa panelima)' },
        { label: 'Raketa', value: 'SpaceX Falcon 9' },
        { label: 'NASA instrument', value: 'ShadowCam' },
        { label: 'Agencija', value: 'KARI' }
      ],
      description: 'Danuri, poznat i kao Korea Pathfinder Lunar Orbiter (KPLO), je prva lunarna misija Juzne Koreje. Lansiran na SpaceX Falcon 9 raketi, Danuri je stigao u orbitu oko Meseca u decembru 2022. nakon cetvoromesecnog putovanja. Nosi sest naucnih instrumenata, ukljucujuci NASA-in ShadowCam koji snima trajno zasenjene kratere u potrazi za vodenim ledom. Danuri je uspesno testirao i eksperimentalni "svemirski internet" slanjem video snimaka ka Zemlji.',
      capabilities: [
        'LUTI kamera visoke rezolucije',
        'PolCam polarimetricka kamera',
        'KMAG magnetometar',
        'KGRS gama-zracni spektrometar',
        'NASA ShadowCam za zasenjene kratere',
        'DTNPL svemirski internet eksperiment'
      ],
      videos: [
        { title: 'KPLO Mission', url: 'https://www.youtube.com/watch?v=_gECJWqtJbs', channel: 'SpaceX' },
        { title: 'Meet Danuri! Korea Pathfinder Lunar Orbiter that SpaceX will launch', url: 'https://www.youtube.com/watch?v=DnH8GBaM-z0', channel: 'VideoFromSpace' }
      ],
      link: 'https://www.kari.re.kr/eng/sub03_07_01.do'
    },
    {
      group: 'Orbiteri',
      name: 'Luna 2',
      subtitle: 'SSSR - prvi objekat koji je dostigao Mesec',
      status: 'retired',
      year: 1959,
      sketchfabId: 'ee7a48014dd14fe8aa14c005171bbaf8',
      scaleH: 0.8,
      scaleW: 0.8,
      facts: [
        { label: 'Lansiranje', value: '12. sep. 1959.' },
        { label: 'Udar u Mesec', value: '14. sep. 1959.' },
        { label: 'Trajanje leta', value: '~33,5 sati' },
        { label: 'Mesto udara', value: 'Mare Imbrium' },
        { label: 'Masa', value: '390 kg' },
        { label: 'Brzina udara', value: '~3,3 km/s' },
        { label: 'Agencija', value: 'OKB-1 (SSSR)' }
      ],
      description: 'Luna 2 je bio prvi vestacki objekat koji je dostigao povrsinu drugog nebeskog tela. Lansirana 12. septembra 1959. godine, sonda je udarila u Mesec nakon 33,5 sati leta brzinom od 3,3 km/s, u oblasti izmedju kratera Arhimed, Aristil i Autolikus. Pre udara, sonda je izbacila dve metalne sfere sa ugraviranim SSSR grbom i datumom lansiranja. Sovjetski premijer Nikita Hruscov poklonio je repliku ovih grba americkom predsedniku Ajzenhaueru tokom svoje posete SAD.',
      capabilities: [
        'Scintilacioni brojaci za kosmicke zrake',
        'Magnetometar za merenje Mesecevog polja',
        'Detektor mikrometeoriita',
        'Natrijumska oblak eksperiment za pracenje',
        'Jonske zamke za solarni vetar',
        'Cerimonijalne oznake (SSSR grbovi)'
      ],
      videos: [
        { title: 'Luna 2: The First Object to Reach the Moon', url: 'https://www.youtube.com/watch?v=Bz5OG4HZzQM', channel: 'Vintage Space' },
        { title: 'Soviet Space Program - Luna Missions', url: 'https://www.youtube.com/watch?v=QsGxrBAfSpo', channel: 'Curious Droid' }
      ],
      link: 'https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=1959-014A'
    }
  ]
}
