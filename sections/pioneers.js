window.SECTIONS = window.SECTIONS || {}
window.SECTIONS['pioneers'] = {
  title: 'Pioniri',
  items: [
    // --- Medjuzvezdani ---
    {
      group: 'Medjuzvezdani',
      name: 'Voyager 1',
      subtitle: 'Najudaljeniji vestacki objekat',
      status: 'yellow',
      year: 1977,
      modelUrl: 'models/voyager1.glb',
      scaleH: 3.7,
      scaleW: 5.0,
      facts: [
        { label: 'Lansiranje', value: '5. sep. 1977.' },
        { label: 'Udaljenost', value: '>24 mlrd km' },
        { label: 'Brzina', value: '61.500 km/h' },
        { label: 'Napajanje', value: 'Radizoizotopski gen.' },
        { label: 'Signal (kasnjenje)', value: '>23 sata' },
        { label: 'Agencija', value: 'NASA JPL' }
      ],
      description: 'Voyager 1 je najudaljeniji vestacki objekat koji je ikad napravio covek. Lansiran 1977, presao je heliopauzu i usao u medjuzvezdani prostor 2012. godine, ali tehnicko gledano nije napustio Suncev sistem - Ortov oblak, najudaljeniji deo Suncevog sistema, prostire se do oko 100.000 astronomskih jedinica, dok je Voyager 1 na oko 165 AU. I dalje salje podatke sa udaljenosti vece od 24 milijarde kilometara, ali signal putuje vise od 22 sata da stigne do Zemlje. Na brodu nosi zlatnu plocu sa pozdravom covecanstva namenjenu potencijalnim vandzemaljskim civilizacijama.',
      capabilities: [
        'Zlatna ploca sa pozdravom covecanstva',
        'PLS detektor plazme',
        'PWS talasni instrument',
        'MAG magnetometar',
        'CRS detektor kosmickih zraka',
        'Radizoizotopski termoelektricni generator'
      ],
      videos: [
        { title: 'Voyager Spacecraft: Humanity\'s Farthest Journey', url: 'https://www.youtube.com/watch?v=UVP2tLl0fDU', channel: 'NASA JPL' }
      ],
      link: 'https://science.nasa.gov/mission/voyager/'
    },
    {
      group: 'Medjuzvezdani',
      name: 'Voyager 2',
      subtitle: 'Jedina sonda kod Urana i Neptuna',
      status: 'yellow',
      year: 1977,
      modelUrl: 'models/voyager2.glb',
      scaleH: 3.7,
      scaleW: 5.0,
      facts: [
        { label: 'Lansiranje', value: '20. avg. 1977.' },
        { label: 'Udaljenost', value: '>20 mlrd km' },
        { label: 'Brzina', value: '55.300 km/h' },
        { label: 'Napajanje', value: 'Radizoizotopski gen.' },
        { label: 'Signal (kasnjenje)', value: '>19 sata' },
        { label: 'Agencija', value: 'NASA JPL' }
      ],
      description: 'Voyager 2 je jedina sonda koja je posetila sve cetiri spoljasnje planete - Jupiter, Saturn, Uran i Neptun. Lansirana 16 dana pre Voyagera 1, njena putanja je bila sporija ali bogatija naucnim otkricima. Usla je u medjuzvezdani prostor 2018. godine. Jedina je sonda koja je prikupila in-situ podatke o Uranu i Neptunu, koji jos uvek nisu ponovo poseceni.',
      capabilities: [
        'Zlatna ploca sa pozdravom covecanstva',
        'ISS kamera za snimanje (neaktivna)',
        'PLS detektor plazme',
        'UVS ultravioletni spektrometar',
        'MAG magnetometar',
        'CRS detektor kosmickih zraka'
      ],
      videos: [
        { title: 'Message to Voyager: Welcome to Interstellar Space', url: 'https://www.youtube.com/watch?v=lwW3ZNdaeU0', channel: 'NASA JPL' }
      ],
      link: 'https://science.nasa.gov/mission/voyager/'
    },
    {
      group: 'Medjuzvezdani',
      name: 'Pioneer 10',
      subtitle: 'Prva sonda koja je napustila unutrasnji Suncev sistem',
      status: 'retired',
      year: 1972,
      modelUrl: 'models/pioneer10.glb',
      scaleH: 2.9,
      scaleW: 2.7,
      facts: [
        { label: 'Lansiranje', value: '2. mar. 1972.' },
        { label: 'Prelet Jupitera', value: '4. dec. 1973.' },
        { label: 'Poslednji signal', value: '23. jan. 2003.' },
        { label: 'Udaljenost', value: '>19 mlrd km' },
        { label: 'Masa', value: '258 kg' },
        { label: 'Agencija', value: 'NASA Ames' }
      ],
      description: 'Pioneer 10 bio je prva sonda koja je prosla kroz asteroid-pojas, prva koja je izbliza posmatrala Jupiter i prva koja je napustila unutrasnji Suncev sistem. Na njoj se nalaze zlatne ploce sa pozdravnom porukom covecanstva - prvom namerno poslatom porukom ka zvezdama. Poslednji slab signal primljen je 2003. godine, ali sonda nastavlja putovanje kroz svemir u pravcu zvezde Aldebaran, do koje ce stici za oko 2 miliona godina.',
      capabilities: [
        'Imaging Photopolarimeter (IPP)',
        'Infrared Radiometer',
        'UV fotometar',
        'Geiger Tube Telescope',
        'Detektor meteorskih cestica',
        'Zlatna ploca sa porukom covecanstva'
      ],
      videos: [
        { title: 'Pioneer 10: Our First View into Outer Planets', url: 'https://www.youtube.com/watch?v=apuQh1Vve3I', channel: 'SciShow Space' }
      ],
      link: 'https://science.nasa.gov/mission/pioneer/'
    },
    {
      group: 'Medjuzvezdani',
      name: 'Pioneer 11',
      subtitle: 'Prva sonda kod Saturna i istrazivac Jupitera',
      status: 'retired',
      year: 1973,
      sketchfabId: 'ea9b95beafa648f18f09191132d5a8a3',
      scaleH: 2.9,
      scaleW: 2.7,
      facts: [
        { label: 'Lansiranje', value: '5. apr. 1973.' },
        { label: 'Prelet Jupitera', value: '3. dec. 1974.' },
        { label: 'Prelet Saturna', value: '1. sep. 1979.' },
        { label: 'Poslednji kontakt', value: '30. sep. 1995.' },
        { label: 'Masa', value: '259 kg' },
        { label: 'Agencija', value: 'NASA Ames' }
      ],
      description: 'Pioneer 11 je bila prva letelica koja je posetila Saturn, prolazeci na samo 21.000 km od oblaka. Pre toga je obavila blizak prelet Jupitera na svega 42.828 km. Otkrila je novi Saturnov prsten (F-prsten) i dodatni mesec. Sonda je nosila zlatnu plocicu sa porukom za vanzemaljsku civilizaciju. Poslednji signal primljen je 1995, a sonda nastavlja put ka sazvezdju Orao.',
      capabilities: [
        'Fotoelektricki fotometar za snimanje',
        'Ultraljubicasti fotometar',
        'Infracrveni radiometar',
        'Magnetometar',
        'Detektor kosmickih zraka',
        'Detektor meteoroida'
      ],
      videos: [
        { title: 'The Pioneer Missions - What Did We Learn?', url: 'https://www.youtube.com/watch?v=DyUaXYMqBrQ', channel: 'Astrum' }
      ],
      link: 'https://science.nasa.gov/mission/pioneer-11/'
    },
    // --- Svemirski pioniri ---
    {
      group: 'Svemirski pioniri',
      name: 'Sputnik 1',
      subtitle: 'Prvi vestacki satelit u istoriji covecanstva',
      status: 'retired',
      year: 1957,
      sketchfabId: '35f81881ca404ecf98f2a39220c2d506',
      scaleH: 0.58,
      scaleW: 0.58,
      facts: [
        { label: 'Lansiranje', value: '4. okt. 1957.' },
        { label: 'Kraj misije', value: '4. jan. 1958.' },
        { label: 'Period orbite', value: '96,2 minuta' },
        { label: 'Masa', value: '83,6 kg' },
        { label: 'Precnik', value: '58 cm' },
        { label: 'Agencija', value: 'OKB-1 (SSSR)' }
      ],
      description: 'Sputnik 1, lansiran 4. oktobra 1957, bio je prvi vestacki satelit koji je ikada obleteo Zemlju i time pokrenuo svemirsku eru. Njegova aluminijumska kugla precnika 58 cm sa cetiri antene emitovala je prepoznatljiv "bip-bip" signal koji su radioamateri sirom sveta mogli da cuju. Lansiranje je sokiralo Ameriku i pokrenulo svemirsku trku izmedju dva supersila.',
      capabilities: [
        'Radio predajnik na 20,005 MHz',
        'Radio predajnik na 40,002 MHz',
        'Merenje gustine gornje atmosfere',
        'Pracenje jonosfere radio signalima',
        'Cetiri antene duzine 2,4-2,9 m'
      ],
      videos: [
        { title: 'Sputnik: The World\'s First Satellite', url: 'https://www.youtube.com/watch?v=KXJfzQf0fSU', channel: 'Smithsonian NASM' }
      ],
      link: 'https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=1957-001B'
    },
    {
      group: 'Svemirski pioniri',
      name: 'Explorer 1',
      subtitle: 'Prvi americki satelit - otkrice Van Allenovih pojaseva',
      status: 'retired',
      year: 1958,
      sketchfabId: 'af6375620aaa43cb8ccf088c2f02ee1a',
      scaleH: 2.03,
      scaleW: 0.15,
      facts: [
        { label: 'Lansiranje', value: '31. jan. 1958.' },
        { label: 'Kraj misije', value: '23. maj 1958.' },
        { label: 'U orbiti do', value: '1970.' },
        { label: 'Masa', value: '13,97 kg' },
        { label: 'Duzina', value: '203 cm' },
        { label: 'Agencija', value: 'JPL / ABMA (SAD)' }
      ],
      description: 'Explorer 1 je bio prvi americki vestacki satelit, lansiran 31. januara 1958. kao odgovor na sovjetski Sputnik. Njegova najveca zasluga je otkrice pojaseva naelektrisanih cestica zarobljenih u Zemljinom magnetnom polju - danas poznatih kao Van Alenovi pojasevi. Dizajniran u rekordnom roku od 84 dana u laboratoriji JPL.',
      capabilities: [
        'Gajger-Milerov brojac kosmickih zraka',
        'Senzor temperature',
        'Mikrofon za detekciju mikrometeorita',
        'Merenje gustine atmosfere',
        'Radio predajnici na dve frekvencije'
      ],
      videos: [
        { title: 'Explorer 1: America\'s First Satellite', url: 'https://www.youtube.com/watch?v=hZ-GTfHbz4g', channel: 'NASA JPL' }
      ],
      link: 'https://science.nasa.gov/mission/explorer-1/'
    },
    // --- Sunce ---
    {
      group: 'Sunce',
      name: 'Parker Solar Probe',
      subtitle: 'Najbrzi i Suncu najblizi objekat',
      status: 'active',
      year: 2018,
      modelUrl: 'models/parker.glb',
      scaleH: 3.0,
      scaleW: 2.3,
      facts: [
        { label: 'Lansiranje', value: '12. avg. 2018.' },
        { label: 'Min. udaljenost od Sunca', value: '~6,1 mil. km' },
        { label: 'Maks. brzina', value: '~690.000 km/h' },
        { label: 'Temperatura stita', value: '~1.370 °C' },
        { label: 'Masa', value: '685 kg' },
        { label: 'Agencija', value: 'NASA APL' }
      ],
      description: 'Parker Solar Probe je najbrzi vestacki objekat koji je covek ikada napravio. Dostigla je brzinu od oko 690.000 km/h tokom perihela - blizeg prolaza pored Sunca. Zasticena toplotnim stitom od ugljenicnih kompozita, istrazuje Suncevu koronu i solarni vetar izbliza. Misija ima za cilj da odgovori na pitanje zasto je Sunceva korona (milion stepeni) znatno toplija od povrsine Sunca (6.000 stepeni).',
      capabilities: [
        'WISPR kamera za koronu',
        'FIELDS merenje elektricnih i magnetnih polja',
        'SWEAP analizator solarnog vetra',
        'IS-EPI energetski cesticni instrument',
        'Toplotni stit od ugljenicnog kompozita'
      ],
      videos: [
        { title: 'Parker Solar Probe - Mission Overview', url: 'https://www.youtube.com/watch?v=i_z19KPvV1w', channel: 'NASA Goddard' },
        { title: 'Why Won\'t it Melt? How NASA\'s Solar Probe will Survive the Sun', url: 'https://www.youtube.com/watch?v=TN6rZF5dSRg', channel: 'NASA Goddard' }
      ],
      link: 'https://science.nasa.gov/mission/parker-solar-probe/'
    },
    {
      group: 'Sunce',
      name: 'Solar Orbiter',
      subtitle: 'ESA/NASA - posmatranje Sunca izbliza',
      status: 'active',
      year: 2020,
      sketchfabId: '30650fe7bf624c8ca070efe9bd7d7a14',
      scaleH: 3.1,
      scaleW: 18.0,
      facts: [
        { label: 'Lansiranje', value: '10. feb. 2020.' },
        { label: 'Min. udaljenost od Sunca', value: '~42 mil. km' },
        { label: 'Instrumenti', value: '10 naucnih inst.' },
        { label: 'Masa', value: '1.800 kg' },
        { label: 'Dimenzije', value: '~18,0 x 3,1 m (sa panelima)' },
        { label: 'Toplotni stit', value: 'do 520 °C' },
        { label: 'Agencije', value: 'ESA, NASA' }
      ],
      description: 'Solar Orbiter je ESA/NASA misija koja posmatra Sunce sa najblize distance ikada postignute za solarnu observatoriju. Njen toplotni stit stiti 10 naucnih instrumenata na temperaturi do 520°C. Posebno je znacajna jer ce prvi put fotografisati polarne regione Sunca - oblast koja nikada ranije nije direktno posmatrana. Radi u tandemu sa Parker Solar Probe za kompletnu sliku Sunceve aktivnosti.',
      capabilities: [
        'EUI kamera za UV snimanje',
        'PHI polarimetrijski helioseizmicki snimac',
        'SPICE spektrometar',
        'SoloHI heliofericni snimac',
        'RPW radio talasni analizator',
        'SWA analizator solarnog vetra'
      ],
      videos: [
        { title: 'Solar Orbiter Trailer', url: 'https://www.youtube.com/watch?v=ZaDQRKd8ORg', channel: 'NASA Goddard' },
        { title: 'Solar Orbiter Launch Highlights', url: 'https://www.youtube.com/watch?v=6GTIqBFmD2Q', channel: 'European Space Agency, ESA' }
      ],
      link: 'https://www.esa.int/Science_Exploration/Space_Science/Solar_Orbiter'
    },
    {
      group: 'Sunce',
      name: 'Aditya-L1',
      subtitle: 'ISRO - prva indijska solarna observatorija',
      status: 'active',
      year: 2023,
      sketchfabId: 'e7087a081633443cb185f7c6d43e7357',
      scaleH: 2.4,
      scaleW: 1.2,
      facts: [
        { label: 'Lansiranje', value: '2. sep. 2023.' },
        { label: 'Pozicija', value: 'L1 tacka (1,5 mil. km)' },
        { label: 'Dolazak na L1', value: '6. jan. 2024.' },
        { label: 'Masa', value: '1.475 kg' },
        { label: 'Dimenzije', value: '~1,2 x 2,4 m (telo)' },
        { label: 'Instrumenti', value: '7 naucnih instrumenata' },
        { label: 'Agencija', value: 'ISRO' }
      ],
      description: 'Aditya-L1 je prva indijska svemirska observatorija posvecena proucavanju Sunca. Pozicionirana u halo orbiti oko Lagranzeove tacke L1, udaljena 1,5 miliona km od Zemlje, ima neprekinut pogled na Sunce bez pomracenja. Njena VELC koronografska kamera snima Suncenu koronu, dok SUIT instrument pravi slike u ultraljubicastom spektru. Misija proucava solarne vetove, koronalne izbacaje mase i njihov uticaj na svemirsku klimu oko Zemlje.',
      capabilities: [
        'VELC koronograf',
        'SUIT solarni UV teleskop',
        'ASPEX analizator solarnog vetra',
        'PAPA analizator energetskih cestica',
        'HEL1OS spektrometar visokih energija',
        'Magnetometar',
        'STEPS nadgledanje supratermickih cestica'
      ],
      videos: [
        { title: 'India launches its first mission to the Sun - BBC News', url: 'https://www.youtube.com/watch?v=cVYPUIpNVfc', channel: 'BBC News' },
        { title: 'India launches Aditya-L1 solar observatory, its 1st-ever sun probe', url: 'https://www.youtube.com/watch?v=zNyLjgIKcH0', channel: 'WION' }
      ],
      link: 'https://www.isro.gov.in/Aditya_L1.html'
    },
    {
      group: 'Sunce',
      name: 'Helios 1',
      subtitle: 'Nemacko-americka solarna sonda - blizak prelet Sunca',
      status: 'retired',
      year: 1974,
      scaleH: 2.1,
      scaleW: 2.7,
      facts: [
        { label: 'Lansiranje', value: '10. dec. 1974.' },
        { label: 'Min. udaljenost od Sunca', value: '46,5 mil. km (0,31 AU)' },
        { label: 'Kraj misije', value: '1986.' },
        { label: 'Masa', value: '370 kg' },
        { label: 'Maks. brzina', value: '~238.000 km/h' },
        { label: 'Agencije', value: 'NASA / DLR' }
      ],
      description: 'Helios 1 je bila zajednicka misija NASA-e i nemackog DLR-a za proucavanje Sunca izbliza. Pristupila je Suncu na 46,5 miliona km - daleko blize nego bilo koja prethodna sonda. Merila je solarni vetar, magnetna polja, kosmicke zrake i medjuplanetarnu prasinu. Zajedno sa Helios 2, drzala je rekord za najblizi objekat Suncu sve do Parker Solar Probe 2018.',
      capabilities: [
        'Analizator solarnog vetra',
        'Magnetometar za medjuplanetarna polja',
        'Detektor kosmickih zraka',
        'Detektor medjuplanetarne prasine',
        'Fotometar za zodijacko svetlo',
        'Eksperiment za prostiranje radija'
      ],
      videos: [
        { title: 'Helios - The Missions to the Sun', url: 'https://www.youtube.com/watch?v=b4YtTRb-c4g', channel: 'DLR' }
      ],
      link: 'https://science.nasa.gov/mission/helios-1/'
    },
    {
      group: 'Sunce',
      name: 'Helios 2',
      subtitle: 'Najblizi vestacki objekat Suncu pre Parker sonde',
      status: 'retired',
      year: 1976,
      scaleH: 2.1,
      scaleW: 2.7,
      facts: [
        { label: 'Lansiranje', value: '15. jan. 1976.' },
        { label: 'Min. udaljenost od Sunca', value: '43,4 mil. km (0,29 AU)' },
        { label: 'Kraj misije', value: 'mar. 1980.' },
        { label: 'Masa', value: '376 kg' },
        { label: 'Maks. brzina', value: '252.792 km/h' },
        { label: 'Agencije', value: 'NASA / DLR' }
      ],
      description: 'Helios 2 je bila najbrza i Suncu najbliza letelica sve do 2018, pristupivsi na samo 43,4 miliona km. Brzinom od 252.792 km/h postavila je rekord koji je vazio 42 godine dok ga Parker Solar Probe nije oborio. Podaci Heliosa 1 i 2 i dalje sluze naucnicima koji rade na prognozama svemirskog vremena.',
      capabilities: [
        'Analizator solarnog vetra sa visim razlaganjem',
        'Magnetometar za medjuplanetarna polja',
        'Detektor kosmickih zraka',
        'Detektor medjuplanetarne prasine',
        'Fotometar za zodijacko svetlo',
        'Poboljsana termalna zastita'
      ],
      videos: [
        { title: 'Helios - The Missions to the Sun', url: 'https://www.youtube.com/watch?v=b4YtTRb-c4g', channel: 'DLR' }
      ],
      link: 'https://science.nasa.gov/mission/helios-2/'
    },
    {
      group: 'Sunce',
      name: 'SOHO',
      subtitle: 'Solarna opservatorija - 30 godina posmatranja Sunca',
      status: 'active',
      year: 1995,
      sketchfabId: '8a5e8b79665a40e7a579b8961f58ab2a',
      scaleH: 4.3,
      scaleW: 9.5,
      facts: [
        { label: 'Lansiranje', value: '2. dec. 1995.' },
        { label: 'Lokacija', value: 'L1 tacka (1,5M km ka Suncu)' },
        { label: 'Masa', value: '1.850 kg' },
        { label: 'Dimenzije', value: '~4,3 x 9,5 m (sa panelima)' },
        { label: 'Otkrivenih kometa', value: '5.000+' },
        { label: 'Agencija', value: 'ESA / NASA' }
      ],
      description: 'SOHO (Solar and Heliospheric Observatory) je zajednicka misija ESA i NASA koja posmatra Sunce vec vise od 30 godina. Pozicioniran u Lagrandzovoj tacki L1, SOHO neprekidno prati solarnu aktivnost sa 12 naucnih instrumenata. Pored primarnog zadatka, SOHO je otkrio vise od 5.000 kometa. Preziveo je gubitak kontrole 1998. i nastavio rad daleko preko predvidjenog veka trajanja.',
      capabilities: [
        'LASCO - koronagraf za posmatranje korona',
        'EIT - teleskop za ekstremni ultraljubicasti',
        'MDI/HMI - Mihelsonijev Doplerov imejdzer',
        'UVCS - UV koronaalni spektrometar',
        'Neprekidno pracenje solarnog vetra',
        'Rano upozoravanje na koronalne izbacaje mase'
      ],
      videos: [
        { title: '25 Years of Sun from ESA/NASA\'s SOHO', url: 'https://www.youtube.com/watch?v=o-DHwNFDgOU', channel: 'NASA Goddard' }
      ],
      link: 'https://science.nasa.gov/mission/soho/'
    },
    {
      group: 'Sunce',
      name: 'STEREO',
      subtitle: 'Stereoskopsko posmatranje Sunca - prvi 3D prikaz zvezde',
      status: 'active',
      year: 2006,
      scaleH: 2.0,
      scaleW: 6.5,
      facts: [
        { label: 'Lansiranje', value: '26. okt. 2006.' },
        { label: 'Orbita', value: 'Heliocentricna (ispred Zemlje)' },
        { label: 'Masa', value: '619 kg (svaki)' },
        { label: 'Dimenzije', value: '~2 x 6,5 m (sa panelima)' },
        { label: 'Status', value: 'Aktivan samo STEREO-A' },
        { label: 'Agencija', value: 'NASA' }
      ],
      description: 'STEREO je misija sa dva svemirska broda koja je pruzila prvi stereoskopski pogled na Sunce u istoriji. Jedan je isao ispred Zemlje, drugi iza, i 2011. su bili na suprotnim stranama Sunca, omogucavajuci prvu 360-stepenu mapu nase zvezde. STEREO-B je izgubio kontakt 2014, ali STEREO-A nastavlja rad i pruza kljucne podatke za prognozu svemirskog vremena.',
      capabilities: [
        'SECCHI - cetiri teleskopa za snimanje Sunceve atmosfere',
        'IMPACT - merenje solarnog vetra i magnetnog polja',
        'PLASTIC - analizator plazme i supratermickih jona',
        'SWAVES - radio talasi i solarni bljeskovi',
        'Prvi 3D pogled na koronalne izbacaje mase',
        'Kompletna 360-stepena mapa Sunca (2011-2019)'
      ],
      videos: [
        { title: 'STEREO Watches the Active Sun', url: 'https://www.youtube.com/watch?v=26IY-kjxWW0', channel: 'NASA Goddard' }
      ],
      link: 'https://science.nasa.gov/mission/stereo/'
    },
    {
      group: 'Sunce',
      name: 'Ulises',
      subtitle: 'Prva sonda nad polovima Sunca',
      status: 'retired',
      year: 1990,
      scaleH: 3.0,
      scaleW: 3.3,
      facts: [
        { label: 'Lansiranje', value: '6. okt. 1990.' },
        { label: 'Kraj misije', value: '30. jun. 2009.' },
        { label: 'Orbita', value: 'Polarna heliocentricna' },
        { label: 'Masa', value: '371 kg' },
        { label: 'Dimenzije', value: '~3 x 3,3 m (telo)' },
        { label: 'Agencija', value: 'ESA / NASA' }
      ],
      description: 'Ulises je bio zajednicka ESA-NASA sonda koja je prva istrazila Sunce iznad njegovih polova. Koristila je gravitacioni manevar oko Jupitera da bi izasla iz ravni ekliptike. Za 18,5 godina rada Ulises je otkrio da solarni vetar sa polova duva brzinom od 750 km/s, dvostruko brze nego sa ekvatora, i da je magnetno polje na polovima Sunca mnogo slabije nego sto se mislilo.',
      capabilities: [
        'VHM/FGM - vektorski magnetometar',
        'SWOOPS - eksperiment za solarne ione i elektrone',
        'SWICS - kompozicija solarnog vetra',
        'URAP - radio i plazma talasi (72m dipol antena)',
        'GRB - detektor kosmickih gama bljeskova',
        'Tri kompletna preleta preko oba pola Sunca'
      ],
      videos: [
        { title: 'Ulysses: The Movie', url: 'https://www.youtube.com/watch?v=QeqbD17ESH4', channel: 'European Space Agency, ESA' }
      ],
      link: 'https://science.nasa.gov/mission/ulysses/'
    }
  ]
}
