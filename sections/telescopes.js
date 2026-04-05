window.SECTIONS = window.SECTIONS || {}
window.SECTIONS['telescopes'] = {
  title: 'Teleskopi',
  items: [
    {
      group: 'Opticki i infracrveni',
      name: 'Dzejms Veb',
      subtitle: 'Svemirski teleskop Dzejms Veb (JWST)',
      status: 'active',
      year: 2021,
      modelUrl: 'models/jwst.glb',
      scaleH: 12,
      scaleW: 21,
      facts: [
        { label: 'Lansiranje', value: '25. dec. 2021.' },
        { label: 'Lokacija', value: 'L2 tacka (1,5M km)' },
        { label: 'Ogledalo', value: '6,5 m precnik' },
        { label: 'Talasne duzine', value: 'Infracrveni spektar' },
        { label: 'Cena', value: '~10 mlrd USD' },
        { label: 'Agencije', value: 'NASA, ESA, CSA' }
      ],
      description: 'Svemirski teleskop Dzejms Veb je najmocniji teleskop ikada lansiran. Pozicioniran je u Lagrandzovoj tacki L2, 1,5 miliona kilometara od Zemlje. Sa zlatnim sestougaonim segmentima ogledala precnika 6,5 metara, JWST promatra svemir u infracrvenom spektru, omogucavajuci nam da posmatramo prve galaksije nastale posle Velikog praska i atmosfere egzoplaneta.',
      capabilities: [
        'NIRCam - kamera za blizi infracrveni',
        'NIRSpec - spektrograf za 100+ objekata istovremeno',
        'MIRI - srednji infracrveni instrument',
        'FGS/NIRISS - precizno navodjenje i spektroskopija',
        'Suncobran od 5 slojeva velicine teniskog terena',
        'Ogledalo od 18 sestougaonih segmenata'
      ],
      videos: [
        { title: 'The Insane Engineering of James Webb Telescope', url: 'https://www.youtube.com/watch?v=aICaAEXDJQQ', channel: 'Real Engineering' },
        { title: 'How Does The James Webb Space Telescope Work? - Smarter Every Day 262', url: 'https://www.youtube.com/watch?v=4P8fKd0IVOs', channel: 'SmarterEveryDay' }
      ],
      link: 'https://science.nasa.gov/mission/webb/'
    },
    {
      group: 'Opticki i infracrveni',
      name: 'Habl',
      subtitle: 'Svemirski teleskop Habl',
      status: 'yellow',
      year: 1990,
      modelUrl: 'models/hubble.glb',
      scaleH: 4.2,
      scaleW: 13.2,
      facts: [
        { label: 'Lansiranje', value: '24. apr. 1990.' },
        { label: 'Orbita', value: '~547 km' },
        { label: 'Ogledalo', value: '2,4 m precnik' },
        { label: 'Servisiranja', value: '5 misija' },
        { label: 'Posmatranja', value: '>1,5 milion' },
        { label: 'Agencije', value: 'NASA, ESA' }
      ],
      description: 'Habl svemirski teleskop revolucionisao je nase razumevanje svemira od svog lansiranja 1990. godine. Uprkos pocetnoj gresci u ogledalu koja je ispravljena tokom prve servisne misije 1993, Habl je pruzio neke od najlepsih slika svemira. Otkrio je da se ekspanzija svemira ubrzava i pomogao je da se utvrdi starost svemira na oko 13,8 milijardi godina.',
      capabilities: [
        'WFC3 - sirokougaona kamera',
        'COS - kosmicki spektrograf',
        'ACS - napredna kamera za preglede',
        'STIS - spektrograf za snimanje',
        'Posmatranja u UV vidljivom i bliskom IR spektru'
      ],
      videos: [
        { title: 'Hubble - Eye in the Sky (mini-serija)', url: 'https://www.youtube.com/watch?v=IrXbPEKLW54', channel: 'NASA Goddard' }
      ],
      link: 'https://science.nasa.gov/mission/hubble/'
    },
    {
      group: 'Rendgen i gama',
      name: 'Candra',
      subtitle: 'Rentgenski svemirski teleskop Candra',
      status: 'active',
      year: 1999,
      modelUrl: 'models/chandra.glb',
      scaleH: 4.0,
      scaleW: 11.8,
      facts: [
        { label: 'Lansiranje', value: '23. jul. 1999.' },
        { label: 'Orbita', value: 'Elipticna, 10.000-140.000 km' },
        { label: 'Spektar', value: 'X-zraci (0,1-10 keV)' },
        { label: 'Ogledala', value: '4 ugnjezdena para' },
        { label: 'Masa', value: '4.800 kg' },
        { label: 'Agencija', value: 'NASA' }
      ],
      description: 'Rentgenski teleskop Candra spada medju najtacnije svemirske observatorije. Posmatra svemir u X-zracima, sto mu omogucava da vidi fenomene koji su nevidljivi u vidljivom svetlu: crne rupe, ostatke supernova i vruce gasove u galaksijama. Njegova elipticna orbita odvodi ga cak do trecine udaljenosti do Meseca, daleko od Zemljinih radijacionih pojaseva.',
      capabilities: [
        'ACIS - CCD spektrometar za snimanje',
        'HRC - kamera visoke rezolucije',
        'HETG - transmisioni resetkasti spektrometar',
        'LETG - nisko-energetski spektrometar',
        'Rezolucija od 0.5 lucnih sekundi u X-zracima'
      ],
      videos: [
        { title: 'New Images With NASA\'s Chandra X-ray Observatory', url: 'https://www.youtube.com/watch?v=nJEjUvCsfDw', channel: 'Chandra X-ray Observatory' },
        { title: 'NASA\'s Chandra, Webb Combine for Arresting Views', url: 'https://www.youtube.com/watch?v=6xc68OF2Dqw', channel: 'Chandra X-ray Observatory' }
      ],
      link: 'https://chandra.si.edu/'
    },
    {
      group: 'Lovci planeta',
      name: 'Kepler',
      subtitle: 'Teleskop za otkrivanje egzoplaneta',
      status: 'retired',
      year: 2009,
      modelUrl: 'models/kepler.glb',
      scaleH: 2.7,
      scaleW: 4.7,
      facts: [
        { label: 'Lansiranje', value: '7. mar. 2009.' },
        { label: 'Kraj misije', value: '30. okt. 2018.' },
        { label: 'Otkrivenih egzoplaneta', value: '2.662+' },
        { label: 'Posmatranih zvezda', value: '>500.000' },
        { label: 'Masa', value: '1.052 kg' },
        { label: 'Agencija', value: 'NASA' }
      ],
      description: 'Svemirski teleskop Kepler promenio je nase razumevanje galaksije - otkrio je da su planete oko zvezda pravilo, a ne izuzetak. Koristio je tranzitnu metodu: meri sitne padove sjajnosti zvezde kada planeta prodje ispred nje. Za 9 godina rada pronasao je vise od 2.600 potvrdjenih egzoplaneta, ukljucujuci mnoge u "zoni pogodnoj za zivot". Penzionisan je kada mu je ponestalo goriva za orijentaciju.',
      capabilities: [
        'Fotometar sa 42 CCD senzora',
        'Tranzitna metoda za detekciju egzoplaneta',
        'Vidno polje od 115 kvadratnih stepeni',
        'Simultano posmatranje 150.000+ zvezda',
        'K2 prosirena misija sa novim poljima'
      ],
      videos: [
        { title: 'The Legacy of NASA\'s Kepler Space Telescope: More Planets Than Stars', url: 'https://www.youtube.com/watch?v=3yij1rJOefM', channel: 'NASA Ames' }
      ],
      link: 'https://science.nasa.gov/mission/kepler/'
    },
    {
      group: 'Lovci planeta',
      name: 'Gaia',
      subtitle: 'ESA - 3D mapa milijardu zvezda Mlecnog puta',
      status: 'retired',
      year: 2013,
      sketchfabId: 'c3d9d079a6eb4759ae912931d5db19ed',
      scaleH: 3.5,
      scaleW: 10,
      facts: [
        { label: 'Lansiranje', value: '19. dec. 2013.' },
        { label: 'Lokacija', value: 'L2 tacka (1,5M km)' },
        { label: 'Mapiranih zvezda', value: '>1,8 milijardi' },
        { label: 'Preciznost merenja', value: 'do ~10 mikrolucnih sekundi' },
        { label: 'Masa', value: '2.030 kg' },
        { label: 'Agencija', value: 'ESA' }
      ],
      description: 'Gaia je ESA-in astrometrijski teleskop koji kreira najprecizniju trodimenzionalnu mapu Mlecnog puta. Meri polozaje, udaljenosti i kretanje vise od 1,8 milijardi zvezda sa neverovatnom tacnoscu - ekvivalentnom merenju precnika novanice sa 15.000 km udaljenosti. Gajini katalozi revolucionisali su astrofiziku, otkrivajuci istoriju formiranja nase galaksije i praceci ostatke starih galaksija koje je Mlecni put "progutao".',
      capabilities: [
        'Dva teleskopa sa zajednickom fokalnom ravni',
        'Astrometrijski instrument za pozicije zvezda',
        'Fotometri za boje i temperaturu',
        'RVS spektrometar za radijalne brzine',
        'Preciznost od 7 mikrolucnih sekundi'
      ],
      videos: [
        { title: 'Gaia astronomical revolution', url: 'https://www.youtube.com/watch?v=Q_SnUBqXTEs', channel: 'European Space Agency, ESA' }
      ],
      link: 'https://sci.esa.int/web/gaia'
    },
    {
      group: 'Lovci planeta',
      name: 'TESS',
      subtitle: 'Lovac egzoplaneta - pregled 200.000 zvezda',
      status: 'active',
      year: 2018,
      sketchfabId: 'c977a396d0f845479040e08fd14b839d',
      scaleH: 1.5,
      scaleW: 3.7,
      facts: [
        { label: 'Lansiranje', value: '18. apr. 2018.' },
        { label: 'Orbita', value: 'Elipticna, period 13,7 dana' },
        { label: 'Masa', value: '362 kg' },
        { label: 'Dimenzije', value: '~1,5 x 3,7 m (sa panelima)' },
        { label: 'Instrument', value: '4 sirokougaone kamere (10,5 cm)' },
        { label: 'Agencija', value: 'NASA' }
      ],
      description: 'TESS (Transiting Exoplanet Survey Satellite) je NASA-in svemirski teleskop posvecen otkrivanju egzoplaneta oko najsjajnijih i najblizih zvezda. Koristi tranzitnu metodu - meri pad sjajnosti zvezde kada planeta prodje ispred nje. Cetiri sirokougaone kamere pokrivaju 85% neba, a do sada je TESS otkrio vise od 7.000 kandidata za egzoplanete i potvrdio stotine novih svetova. Naslednik je legendarnog Keplera, ali posmatra zvezde 30 do 100 puta sjajnije.',
      capabilities: [
        'Cetiri sirokougaone CCD kamere',
        'Vidno polje od 24x96 stepeni po sektoru',
        'Pokriva 85% celokupnog neba',
        'Tranzitna fotometrija za detekciju planeta',
        'Visoko elipticna orbita u rezonanci 2:1 sa Mesecom',
        'Otkriveno 7.000+ kandidata za egzoplanete'
      ],
      videos: [
        { title: 'NASA\'s New Planet Hunter: TESS', url: 'https://www.youtube.com/watch?v=Q4KjvPIbgMI', channel: 'NASA Goddard' }
      ],
      link: 'https://science.nasa.gov/mission/tess/'
    },
    {
      group: 'Opticki i infracrveni',
      name: 'Euklid',
      subtitle: 'Istrazivac tamnog svemira - mapa milijardi galaksija',
      status: 'active',
      year: 2023,
      sketchfabId: 'b9f2c0f6ed6045d3bb67be5692587364',
      scaleH: 4.7,
      scaleW: 3.7,
      facts: [
        { label: 'Lansiranje', value: '1. jul. 2023.' },
        { label: 'Lokacija', value: 'L2 tacka (1,5M km)' },
        { label: 'Masa', value: '2.000 kg' },
        { label: 'Dimenzije', value: '~4,7 x 3,7 m' },
        { label: 'Instrument', value: 'VIS kamera + NISP spektrometar' },
        { label: 'Agencija', value: 'ESA' }
      ],
      description: 'Euklid je ESA-in svemirski teleskop dizajniran da istrazi tamni svemir - tamnu materiju i tamnu energiju koje cine 95% svemira. Sa ogledalom precnika 1,2 metra i dva instrumenta (vidljiva kamera od 600 megapiksela i blisko-infracrveni spektrometar), Euklid kreira najvecu 3D mapu svemira posmatrajuci milijarde galaksija do 10 milijardi svetlosnih godina daleko. Nalazi se u L2 Lagrandzovoj tacki zajedno sa Vebom i Gaiom.',
      capabilities: [
        'VIS - kamera za vidljivo svetlo sa 600 megapiksela',
        'NISP - blisko-infracrveni spektrometar i fotometar',
        'Ogledalo precnika 1,2 metra',
        'Pokriva vise od trecine neba',
        'Merenje oblika milijardi galaksija (gravitaciono socivljenje)',
        'Precizno mapiranje distribucije tamne materije'
      ],
      videos: [
        { title: 'Euclid in a Nutshell', url: 'https://www.youtube.com/watch?v=U60LhdfgDGk', channel: 'European Space Agency, ESA' },
        { title: 'Euclid: Gate to the Dark', url: 'https://www.youtube.com/watch?v=6okN7LXCFMc', channel: 'European Space Agency, ESA' }
      ],
      link: 'https://sci.esa.int/web/euclid'
    },
    {
      group: 'Rendgen i gama',
      name: 'Fermi',
      subtitle: 'Gama-zracni svemirski teleskop',
      status: 'active',
      year: 2008,
      scaleH: 2.8,
      scaleW: 2.5,
      facts: [
        { label: 'Lansiranje', value: '11. jun. 2008.' },
        { label: 'Orbita', value: '550 km (kruzna)' },
        { label: 'Masa', value: '4.303 kg' },
        { label: 'Dimenzije', value: '~2,8 x 2,5 m (telo)' },
        { label: 'Instrument', value: 'LAT + GBM (8 keV - 300 GeV)' },
        { label: 'Agencija', value: 'NASA' }
      ],
      description: 'Fermi gama-zracni svemirski teleskop posmatra svemir u najenergetskijem obliku svetlosti - gama-zracima. Imenovan po fizicaru Enriku Fermiju, nosi dva instrumenta: LAT (Large Area Telescope) koji skenira celo nebo svaka tri sata, i GBM (Gamma-ray Burst Monitor) koji detektuje iznenadne bljeskove gama-zraka. Fermi je otkrio hiljade novih izvora gama-zraka, ukljucujuci pulsare, blazare i misterioze Fermijeve mehure iznad i ispod nase galaksije.',
      capabilities: [
        'LAT - teleskop za gama-zrake visoke energije (20 MeV - 300 GeV)',
        'GBM - monitor za bljeskove gama-zraka (8 keV - 40 MeV)',
        'Pregled celog neba svaka 3 sata',
        'Detekcija hiljada pulsara i blazara',
        'Otkrice Fermijevih mehurova u Mlecnom putu',
        'Posmatranje gravitacionih talasa u gama-zracima'
      ],
      videos: [
        { title: 'Fermi\'s 14-Year Time-Lapse of the Gamma-Ray Sky', url: 'https://www.youtube.com/watch?v=hYrpkYgcmHI', channel: 'NASA Goddard' }
      ],
      link: 'https://science.nasa.gov/mission/fermi/'
    },
    {
      group: 'Rendgen i gama',
      name: 'XMM-Njutn',
      subtitle: 'Najsnaznije rentgensko ogledalo u orbiti',
      status: 'active',
      year: 1999,
      sketchfabId: 'cd53b781d479466ebceb388bc3169cc5',
      scaleH: 10.8,
      scaleW: 16.16,
      facts: [
        { label: 'Lansiranje', value: '10. dec. 1999.' },
        { label: 'Orbita', value: 'Elipticna, 7.000-114.000 km' },
        { label: 'Masa', value: '3.764 kg' },
        { label: 'Dimenzije', value: '~10,8 x 16,16 m' },
        { label: 'Instrument', value: '3 EPIC kamere + 2 RGS + OM' },
        { label: 'Agencija', value: 'ESA' }
      ],
      description: 'XMM-Newton je najveci naucni satelit ikada izgradjen u Evropi i najsnaznije rentgensko ogledalo u orbiti. Sa tri teleskopa koji sadrze ukupno vise od 170 ultratankih cilindricnih ogledala, XMM-Newton ima najvecu efektivnu povrsinu za prikupljanje X-zraka ikada postignuta. Za vise od 25 godina rada, otkrio je milione novih rentgenskih izvora, proucavajuci crne rupe, neutronske zvezde i vruce gasove u jatima galaksija.',
      capabilities: [
        'Tri EPIC kamere za rendgensko snimanje',
        'Dva RGS spektrometra za visoku rezoluciju',
        'Opticki monitor za istovremeno UV/vidljivo posmatranje',
        'Najveca efektivna povrsina za X-zrake',
        '170+ ultratankih ugnjezdenih cilindricnih ogledala',
        'Neprekidna posmatranja do 40 sati (elipticna orbita)'
      ],
      videos: [
        { title: 'XMM-Newton: 25 Years of X-ray Discoveries', url: 'https://www.youtube.com/watch?v=pNsKaEjJMHo', channel: 'European Space Agency, ESA' }
      ],
      link: 'https://sci.esa.int/web/xmm-newton'
    },
    {
      group: 'Rendgen i gama',
      name: 'IXPE',
      subtitle: 'Prva misija za polarizaciju kosmickih X-zraka',
      status: 'active',
      year: 2021,
      scaleH: 5.2,
      scaleW: 2.7,
      facts: [
        { label: 'Lansiranje', value: '9. dec. 2021.' },
        { label: 'Orbita', value: '600 km (ekvatorijalna)' },
        { label: 'Masa', value: '330 kg' },
        { label: 'Dimenzije', value: '~5,2 x 2,7 m (sa panelima)' },
        { label: 'Instrument', value: '3 teleskopa (2-8 keV)' },
        { label: 'Agencija', value: 'NASA / ASI' }
      ],
      description: 'IXPE (Imaging X-ray Polarimetry Explorer) je prva svemirska misija posvecena merenju polarizacije kosmickih X-zraka. Tri identicna teleskopa sa inovativnim detektorima mere ne samo energiju i pravac X-zraka, vec i njihovu polarizaciju - pravac oscilovanja svetlosti. Ovo otkriva geometriju i fiziku ekstremnih objekata poput crnih rupa, magnetara i ostataka supernova.',
      capabilities: [
        'Tri identicna rendgenska teleskopa',
        'Polarimetrijski detektori osetljivi na gas',
        'Merenje polarizacije X-zraka u opsegu 2-8 keV',
        'Razvlacivi stap od 4 metra za fokalnu duzinu',
        'Ugaona rezolucija manja od 0,5 lucnih minuta',
        'Vremenska rezolucija od 20 mikrosekundi'
      ],
      videos: [
        { title: 'NASA EDGE: Imaging X-ray Polarimetry Explorer', url: 'https://www.youtube.com/watch?v=JGij0x0PA_Q', channel: 'NASA' }
      ],
      link: 'https://ixpe.msfc.nasa.gov/'
    },
    {
      group: 'Rendgen i gama',
      name: 'XRISM',
      subtitle: 'Rendgenska spektroskopija sa neverovatnom preciznoscu',
      status: 'active',
      year: 2023,
      scaleH: 8.0,
      scaleW: 9.0,
      facts: [
        { label: 'Lansiranje', value: '7. sep. 2023.' },
        { label: 'Orbita', value: '550 km, nagib 31 stepen' },
        { label: 'Masa', value: '2.300 kg' },
        { label: 'Dimenzije', value: '~8 x 9 m (sa panelima)' },
        { label: 'Instrument', value: 'Resolve + Xtend (do 12 keV)' },
        { label: 'Agencija', value: 'JAXA / NASA / ESA' }
      ],
      description: 'XRISM (X-Ray Imaging and Spectroscopy Mission) je japansko-americki rendgenski teleskop koji donosi revolucionarnu preciznost u spektroskopiji X-zraka. Njegov Resolve instrument je mikrokalorimetar hladjen tecnim helijumom na temperaturi od samo 0,05 stepeni iznad apsolutne nule, sto mu omogucava da meri energiju pojedinacnih fotona X-zraka sa neverovatnom tacnoscu.',
      capabilities: [
        'Resolve - mikrokalorimetar hladjen na 50 milikelvinova',
        'Xtend - sirokougaona rendgenska CCD kamera',
        'Energetska rezolucija 30 puta bolja od CCD-a',
        'Detekcija X-zraka do 12.000 elektronvolti',
        'Fokalna duzina 5,6 metara po teleskopu',
        'Precizna merenja temperature i brzine kosmickog gasa'
      ],
      videos: [
        { title: 'XRISM: Exploring the Hidden X-ray Cosmos', url: 'https://www.youtube.com/watch?v=XmVsWZGaEFA', channel: 'NASA Goddard' }
      ],
      link: 'https://www.xrism.jaxa.jp/en/'
    },
    {
      group: 'Opticki i infracrveni',
      name: 'SPHEREx',
      subtitle: 'Kosmicki kartograf - mapa celog neba u 102 boje',
      status: 'active',
      year: 2025,
      scaleH: 2.6,
      scaleW: 3.2,
      facts: [
        { label: 'Lansiranje', value: '11. mar. 2025.' },
        { label: 'Orbita', value: '700 km (suncano-sinhrona)' },
        { label: 'Masa', value: '502 kg' },
        { label: 'Dimenzije', value: '~2,6 x 3,2 m' },
        { label: 'Instrument', value: 'Spektrofotometar (0,75-5 um)' },
        { label: 'Agencija', value: 'NASA' }
      ],
      description: 'SPHEREx je NASA-in najnoviji svemirski teleskop koji mapira celo nebo u 102 infracrvene boje. Za razliku od bilo kog prethodnog pregleda neba, SPHEREx kombinuje siroko polje sa spektroskopijom, prikupljajuci podatke o vise od 450 miliona galaksija i 100 miliona zvezda. Istrazuje poreklo svemira, formiranje galaksija i rasprostranjenost vode i organskih molekula.',
      capabilities: [
        'Spektrofotometar za blisko infracrveno (0,75-5 um)',
        'Pregled celog neba u 102 talasne duzine',
        'Trostruko ogledalo precnika 20 cm',
        'Mapa celog neba svakih 6 meseci',
        '450+ miliona galaksija u katalogu',
        '6 HgCdTe detektorskih nizova (2K x 2K)'
      ],
      videos: [
        { title: 'SPHEREx and PUNCH Missions Launch Highlights', url: 'https://www.youtube.com/watch?v=9F3MkGSIBIU', channel: 'NASA Jet Propulsion Laboratory' }
      ],
      link: 'https://science.nasa.gov/mission/spherex/'
    },
    {
      group: 'Rendgen i gama',
      name: 'Ajnstajn Proba',
      subtitle: 'Lobster-oci za nadzor rendgenskog neba',
      status: 'active',
      year: 2024,
      scaleH: 3.4,
      scaleW: 3.0,
      facts: [
        { label: 'Lansiranje', value: '9. jan. 2024.' },
        { label: 'Orbita', value: '600 km, nagib 29 stepeni' },
        { label: 'Masa', value: '1.450 kg' },
        { label: 'Dimenzije', value: '~3,4 x 3 m' },
        { label: 'Instrument', value: 'WXT (lobster-eye) + FXT' },
        { label: 'Agencija', value: 'CAS / ESA / MPE' }
      ],
      description: 'Ajnstajn Proba (Einstein Probe) je kineski rendgenski teleskop razvijen u saradnji sa ESA-om koji koristi revolucionarnu "lobster-eye" (jastogovo oko) optiku. Inspirisana ocima jastoga, sirokougaona optika se sastoji od stotina hiljada kvadratnih cevica koje usmeravaju X-zrake, pokrivajuci jedanaestinu neba u jednom kadru. Za samo tri orbite moze pregledati skoro celo nocno nebo, otkrivajuci prolazne kosmicke dogadjaje.',
      capabilities: [
        'WXT - sirokougaoni teleskop sa lobster-eye optikom',
        'FXT - fokusni teleskop za detaljno pracenje (Wolter-I)',
        'Vidno polje od 3.600 kvadratnih stepeni',
        'Pregled skoro celog nocnog neba za 3 orbite',
        'Detekcija tranzijentnih rendgenskih izvora u realnom vremenu',
        'Otkriveno 60+ potvrdenih tranzijentnih dogadjaja'
      ],
      videos: [
        { title: 'Einstein Probe: Lobster-Eye X-ray Mission', url: 'https://www.youtube.com/watch?v=F1R3L3UBmZY', channel: 'European Space Agency, ESA' }
      ],
      link: 'https://www.cosmos.esa.int/web/einstein-probe'
    },
    {
      group: 'Rendgen i gama',
      name: 'AstroSat',
      subtitle: 'Indijska visezracna svemirska opservatorija',
      status: 'active',
      year: 2015,
      scaleH: 1.96,
      scaleW: 1.75,
      facts: [
        { label: 'Lansiranje', value: '28. sep. 2015.' },
        { label: 'Orbita', value: '650 km, nagib 6 stepeni' },
        { label: 'Masa', value: '1.515 kg' },
        { label: 'Dimenzije', value: '~1,96 x 1,75 x 1,30 m' },
        { label: 'Instrument', value: 'UVIT + SXT + LAXPC + CZTI + SSM' },
        { label: 'Agencija', value: 'ISRO' }
      ],
      description: 'AstroSat je prva indijska svemirska opservatorija posvecena astronomiji, sposobna da istovremeno posmatra u ultraljubicastom, vidljivom, mekim i tvrdim X-zracima. Sa pet naucnih instrumenata na jednoj platformi, AstroSat je jedinstven po mogucnosti simultanog visezracnog posmatranja. Za deceniju rada podaci su korisceni od strane vise od 1.500 naucnika iz 43 zemlje.',
      capabilities: [
        'UVIT - dva UV teleskopa precnika 38 cm',
        'SXT - teleskop za meke X-zrake (0,3-8 keV)',
        'LAXPC - 3 proporcionalna brojaca (3-80 keV, 8.000 cm2)',
        'CZTI - kadmijum-cink-teluridni imejdzer (10-150 keV)',
        'SSM - monitor za skeniranje neba',
        'Simultano posmatranje u UV, vidljivom i X-zracima'
      ],
      videos: [
        { title: 'PSLV-C30 / ASTROSAT Mission', url: 'https://www.youtube.com/watch?v=F3G-SvGOEMU', channel: 'ISRO Official' }
      ],
      link: 'https://www.isro.gov.in/AstroSat.html'
    },
    {
      group: 'Opticki i infracrveni',
      name: 'Spitzer',
      subtitle: 'Infracrveni svemirski teleskop - poslednji od Velikih opservatorija',
      status: 'retired',
      year: 2003,
      sketchfabId: 'cf7859160b3e485db98eb1964331d663',
      scaleH: 4.0,
      scaleW: 2.0,
      facts: [
        { label: 'Lansiranje', value: '25. avg. 2003.' },
        { label: 'Kraj misije', value: '30. jan. 2020.' },
        { label: 'Orbita', value: 'Heliocentricna (iza Zemlje)' },
        { label: 'Masa', value: '950 kg' },
        { label: 'Dimenzije', value: '~4 x 2 m' },
        { label: 'Agencija', value: 'NASA' }
      ],
      description: 'Spitzer svemirski teleskop bio je cetvrti i poslednji u NASA-inoj seriji Velikih opservatorija. Posmatrao je svemir u infracrvenom spektru, otkrivajuci objekte skrivene iza oblaka kosmicke prasine. Najpoznatije otkrice je sistem TRAPPIST-1 sa sedam planeta velicine Zemlje. Za 16 godina rada, Spitzer je otkrio i prethodno nepoznat prsten Saturna i neke od najudaljenijih galaksija u svemiru.',
      capabilities: [
        'IRAC - infracrvena kamera (3,6-8,0 um)',
        'IRS - infracrveni spektrograf (5,3-38 um)',
        'MIPS - multiband fotometar (24-160 um)',
        'Kriogeno hladjenje na 5,5 K (tecni helijum)',
        'Otkrice 7 planeta sistema TRAPPIST-1',
        'Posmatranje kroz oblake kosmicke prasine'
      ],
      videos: [
        { title: 'NASA\'s Spitzer Space Telescope: Unveiling the Universe', url: 'https://www.youtube.com/watch?v=VOrl2QlPCMI', channel: 'NASA Jet Propulsion Laboratory' }
      ],
      link: 'https://science.nasa.gov/mission/spitzer/'
    },
    {
      group: 'Opticki i infracrveni',
      name: 'Plank',
      subtitle: 'Najpreciznija mapa kosmickog mikrotalasnog zracenja',
      status: 'retired',
      year: 2009,
      scaleH: 4.2,
      scaleW: 4.2,
      facts: [
        { label: 'Lansiranje', value: '14. maj 2009.' },
        { label: 'Kraj misije', value: '23. okt. 2013.' },
        { label: 'Orbita', value: 'L2 tacka (1,5M km)' },
        { label: 'Masa', value: '1.900 kg' },
        { label: 'Dimenzije', value: '~4,2 x 4,2 m' },
        { label: 'Agencija', value: 'ESA' }
      ],
      description: 'Plank je bio ESA-in svemirski teleskop koji je kreirao najprecizniju mapu kosmickog mikrotalasnog zracenja (CMB) - najstarije svetlosti u svemiru, emitovane samo 380.000 godina posle Velikog praska. Podaci su otkrili "skoro savrsen svemir" - potvrdili standardni model kosmologije. Plank je precizno odredio starost svemira na 13,8 milijardi godina.',
      capabilities: [
        'LFI - niskofrekventni instrument (30-70 GHz)',
        'HFI - visokofrekventni instrument (100-857 GHz)',
        'Primarno ogledalo 1,9 x 1,5 m',
        'Hladjenje detektora na 0,1 K (-273,05 C)',
        'Pet kompletnih pregleda celog neba',
        'Precizno merenje polarizacije CMB-a'
      ],
      videos: [
        { title: 'The Legacy of Planck', url: 'https://www.youtube.com/watch?v=S85Nticmi3Q', channel: 'European Space Agency, ESA' }
      ],
      link: 'https://sci.esa.int/web/planck'
    },
    {
      group: 'Opticki i infracrveni',
      name: 'WISE / NEOWISE',
      subtitle: 'Infracrveni lovac asteroida - mapa celog neba',
      status: 'retired',
      year: 2009,
      scaleH: 2.85,
      scaleW: 2.0,
      facts: [
        { label: 'Lansiranje', value: '14. dec. 2009.' },
        { label: 'Kraj misije', value: '8. avg. 2024.' },
        { label: 'Orbita', value: '525 km (polarna)' },
        { label: 'Masa', value: '661 kg' },
        { label: 'Dimenzije', value: '~2,85 x 2 x 1,73 m' },
        { label: 'Agencija', value: 'NASA' }
      ],
      description: 'WISE je bio NASA-in infracrveni teleskop koji je mapirao celo nebo u cetiri talasne duzine. Posle primarne misije 2011, ponovo je aktiviran kao NEOWISE za lov na asteroide i komete blizu Zemlje. Za vise od decenije otkrio je preko 3.000 objekata u blizini Zemlje. Upalio je i kometu C/2020 F3 NEOWISE koja je 2020. bila vidljiva golim okom.',
      capabilities: [
        'Infracrveni teleskop precnika 40 cm',
        'Cetiri detektora (3,4 / 4,6 / 12 / 22 um)',
        'Kriogeno hladjenje cvrstim vodonikom',
        'Kompletna mapa celog neba u infracrvenom',
        'Detekcija 3.000+ objekata blizu Zemlje',
        '1,45 miliona infracrvenih merenja 44.000+ objekata'
      ],
      videos: [
        { title: 'Farewell to NEOWISE: NASA\'s Asteroid-Hunting Telescope', url: 'https://www.youtube.com/watch?v=b3j4wz31gIM', channel: 'NASA Jet Propulsion Laboratory' }
      ],
      link: 'https://science.nasa.gov/mission/neowise/'
    },
    {
      group: 'Rendgen i gama',
      name: 'Spektr-RG',
      subtitle: 'Rendgenska opservatorija - mapa celog neba u X-zracima',
      status: 'yellow',
      year: 2019,
      sketchfabId: '97f9ed4cee41407ba7c0073720e1c8c8',
      scaleH: 4.1,
      scaleW: 3.8,
      facts: [
        { label: 'Lansiranje', value: '13. jul. 2019.' },
        { label: 'Lokacija', value: 'L2 tacka (1,5M km)' },
        { label: 'Masa', value: '2.712 kg' },
        { label: 'Dimenzije', value: '~4,1 x 3,8 m' },
        { label: 'Instrumenti', value: 'eROSITA + ART-XC' },
        { label: 'Agencija', value: 'Roskosmos / DLR' }
      ],
      description: 'Spektr-RG je rusko-nemacka rendgenska opservatorija sa dva teleskopa: nemackim eROSITA i ruskim ART-XC. Do 2022. je zavrsila cetiri pregleda neba, ali je eROSITA stavljen u rezim mirovanja nakon ruske invazije na Ukrajinu. Ruski ART-XC nastavlja ogranicen rad. Podaci eROSITA su vec otkrili preko milion novih rendgenskih izvora.',
      capabilities: [
        'eROSITA - 7 rendgenskih ogledala sa 54 ljuske svako',
        'ART-XC - rendgenski teleskop (4-30 keV)',
        'Fokalna duzina eROSITA: 1,6 m',
        'Detekcija oko 100.000 jata galaksija',
        'Mapa milion+ novih rendgenskih izvora',
        'Cetiri kompletna pregleda celog neba'
      ],
      videos: [
        { title: 'The eROSITA X-ray Telescope - On the Hunt for Dark Energy', url: 'https://www.youtube.com/watch?v=JbDJUoikec0', channel: 'Max Planck Society' }
      ],
      link: 'https://www.mpe.mpg.de/eROSITA'
    },
    {
      group: 'Rendgen i gama',
      name: 'Kompton (CGRO)',
      subtitle: 'Gama-zracna opservatorija - druga Velika opservatorija',
      status: 'retired',
      year: 1991,
      scaleH: 9.1,
      scaleW: 21.3,
      facts: [
        { label: 'Lansiranje', value: '5. apr. 1991.' },
        { label: 'Kraj misije', value: '4. jun. 2000.' },
        { label: 'Orbita', value: '450 km (kruzna)' },
        { label: 'Masa', value: '16.300 kg' },
        { label: 'Dimenzije', value: '~9,1 x 21,3 m (sa panelima)' },
        { label: 'Agencija', value: 'NASA' }
      ],
      description: 'Komptonova gama-zracna opservatorija bila je najtezi naucni satelit ikada lansiran u to vreme - 16,3 tone. Kao druga u seriji NASA-inih Velikih opservatorija, nosila je cetiri instrumenta koji su pokrivali sest redova velicine energetskog spektra gama-zraka. Za devet godina otkrio je preko 2.600 bljeskova gama-zraka i nove klase aktivnih galaksija zvane blazare.',
      capabilities: [
        'BATSE - detektor bljeskova gama-zraka (8 modula)',
        'OSSE - orijentisani scintilacioni spektrometar',
        'COMPTEL - Komptonov teleskop za snimanje (1-30 MeV)',
        'EGRET - energetski gama teleskop (20 MeV - 30 GeV)',
        'Pokrivanje sest redova velicine energija (20 keV - 30 GeV)',
        'Detekcija 2.600+ bljeskova gama-zraka'
      ],
      videos: [
        { title: '1991: STS-37 Atlantis, Gamma Ray Observatory', url: 'https://www.youtube.com/watch?v=syLEQgfi99Q', channel: 'NASA' }
      ],
      link: 'https://science.nasa.gov/mission/cgro/'
    },
    {
      group: 'Opticki i infracrveni',
      name: 'Hersel',
      subtitle: 'Najveci infracrveni svemirski teleskop pre Veba',
      status: 'retired',
      year: 2009,
      scaleH: 7.5,
      scaleW: 4.0,
      facts: [
        { label: 'Lansiranje', value: '14. maj 2009.' },
        { label: 'Kraj misije', value: '29. apr. 2013.' },
        { label: 'Orbita', value: 'L2 tacka (1,5M km)' },
        { label: 'Masa', value: '3.400 kg' },
        { label: 'Dimenzije', value: '~7,5 x 4 m' },
        { label: 'Agencija', value: 'ESA' }
      ],
      description: 'Hersel je bio najveci infracrveni svemirski teleskop do lansiranja Veba 2021. Sa ogledalom precnika 3,5 metra posmatrao je svemir u dalekom infracrvenom i submilimetarskom spektru. Lansiran zajedno sa Plankom na istoj raketi, za cetiri godine napravio je vise od 35.000 naucnih posmatranja. Otkrio je vodu u planetarnim sistemima u nastajanju i mapirao formiranje zvezda.',
      capabilities: [
        'PACS - fotometar i spektrometar (55-210 um)',
        'SPIRE - spektralni i fotometrijski prijemnik (194-672 um)',
        'HIFI - heterodinski instrument za daleki infracrveni',
        'Primarno ogledalo precnika 3,5 m (najvece u svemiru do JWST)',
        'Kriogeno hladjenje tecnim helijumom (2.300 litara)',
        '35.000+ naucnih posmatranja za 4 godine'
      ],
      videos: [
        { title: 'Herschel and Its Legacy', url: 'https://www.youtube.com/watch?v=_Q6pb77aX-U', channel: 'European Space Agency, ESA' }
      ],
      link: 'https://science.nasa.gov/mission/herschel-space-observatory/'
    },
    {
      group: 'Opticki i infracrveni',
      name: 'Nancy Grace Roman',
      subtitle: 'Sirokougaoni infracrveni svemirski teleskop',
      status: 'planned',
      year: 2027,
      sketchfabId: 'e7e33aaa0fc241d38598266139d70eb0',
      scaleH: 4.0,
      scaleW: 12.7,
      facts: [
        { label: 'Planirano lansiranje', value: '~2026/2027.' },
        { label: 'Lokacija', value: 'L2 tacka (1,5M km)' },
        { label: 'Ogledalo', value: '2,4 m precnik' },
        { label: 'Vidno polje', value: '100x vece od Habla' },
        { label: 'Masa', value: '4.166 kg' },
        { label: 'Agencija', value: 'NASA GSFC' }
      ],
      description: 'Nancy Grace Roman svemirski teleskop je NASA-in nastupajuci flegship teleskop koji ce imati isto ostro ogledalo kao Habl, ali sa vidnim poljem 100 puta vecim. Zavrsen je novembra 2025. i trebalo bi da bude lansiran 2026. ili 2027. godine na Lagrandzovu tacku L2. Roman ce istrazivati tamnu energiju, otkrivati egzoplanete metodom gravitacionog socivlenja i direktnim snimanjem, te slikati milijardu galaksija tokom petogodisnje misije.',
      capabilities: [
        'WFI sirokougaona kamera od 300 megapiksela',
        'Coronagraph za direktno snimanje egzoplaneta',
        'Infracrvena posmatranja bliska Hablovoj rezoluciji',
        'Gravitaciono mikrosocivljenje za egzoplanete',
        'Mapiranje tamne energije i tamne materije'
      ],
      videos: [
        { title: 'Nancy Grace Roman Space Telescope: Widening Our Cosmic View', url: 'https://www.youtube.com/watch?v=m-XFMhMUi5A', channel: 'NASA Goddard' },
        { title: 'Introducing NASA\'s Roman Space Telescope', url: 'https://www.youtube.com/watch?v=Rf8LyF2pYIM', channel: 'NASA Goddard' }
      ],
      link: 'https://science.nasa.gov/mission/roman-space-telescope/'
    }
  ]
}
