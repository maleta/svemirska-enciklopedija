window.SECTIONS = window.SECTIONS || {}
window.SECTIONS['telescopes'] = {
  title: 'Teleskopi',
  items: [
    {
      name: 'Džejms Veb',
      subtitle: 'Svemirski teleskop Džejms Veb (JWST)',
      modelUrl: 'models/jwst.glb',
      facts: [
        { label: 'Pokrenuto', value: 'Dec. 2021.' },
        { label: 'Lokacija', value: 'L2 tacka (1.5M km)' },
        { label: 'Ogledalo', value: '6,5 m precnik' },
        { label: 'Talasne duzine', value: 'Infracrveni spektar' },
        { label: 'Cena', value: '~10 mlrd USD' },
        { label: 'Agencije', value: 'NASA, ESA, CSA' }
      ],
      description: 'Svemirski teleskop Džejms Veb je najmoćniji teleskop ikada lansiran. Pozicioniran je u Lagranžovoj tacki L2, 1.5 miliona kilometara od Zemlje. Sa zlatnim šestougaonim segmentima ogledala precnika 6.5 metara, JWST promatra svemir u infracrvenom spektru, omogucavajuci nam da posmatramo prve galaksije nastale posle Velikog praska i atmosfere egzoplaneta.',
      link: 'https://science.nasa.gov/mission/webb/'
    },
    {
      name: 'Habl',
      subtitle: 'Svemirski teleskop Habl',
      modelUrl: 'models/hubble.glb',
      facts: [
        { label: 'Pokrenuto', value: 'Apr. 1990.' },
        { label: 'Orbita', value: '~547 km' },
        { label: 'Ogledalo', value: '2,4 m precnik' },
        { label: 'Servisiranja', value: '5 misija' },
        { label: 'Posmatranja', value: '>1,5 milion' },
        { label: 'Agencije', value: 'NASA, ESA' }
      ],
      description: 'Habl svemirski teleskop revolucionisao je nase razumevanje svemira od svog lansiranja 1990. godine. Unatoc pocetnoj grešci u ogledalu koja je ispravljena tokom prve servisne misije 1993, Habl je pruzio neke od najlepših slika svemira. Otkrio je da se ekspanzija svemira ubrzava i pomogao je da se utvrdi starost svemira na oko 13.8 milijardi godina.',
      link: 'https://science.nasa.gov/mission/hubble/'
    },
    {
      name: 'Čandra',
      subtitle: 'Rentgenski svemirski teleskop Čandra',
      modelUrl: 'models/chandra.glb',
      facts: [
        { label: 'Pokrenuto', value: 'Jul. 1999.' },
        { label: 'Orbita', value: '~133.000 km (elipsa)' },
        { label: 'Spektar', value: 'X-zraci (0.1-10 keV)' },
        { label: 'Ogledala', value: '4 ugnjezdena para' },
        { label: 'Masa', value: '4.800 kg' },
        { label: 'Agencija', value: 'NASA' }
      ],
      description: 'Rentgenski teleskop Čandra spada medu najtacnije svemirske observatorije. Posmatra svemir u X-zracima, sto mu omogucava da vidi fenomene koji su nevidljivi u vidljivom svetlu: crne rupe, ostatke supernova i vruce gasove u galaksijama. Njena elipticna orbita odvodi je cak do trecine udaljenosti do Meseca, daleko od Zemljinih radijacionih pojaseva.',
      link: 'https://chandra.si.edu/'
    },
    {
      name: 'Kepler',
      subtitle: 'Teleskop za otkrivanje egzoplaneta',
      modelUrl: 'models/kepler.glb',
      facts: [
        { label: 'Pokrenuto', value: 'Mar. 2009.' },
        { label: 'Penzionisan', value: 'Nov. 2018.' },
        { label: 'Otkrivenih egzoplaneta', value: '2.662+' },
        { label: 'Posmatranih zvezda', value: '>500.000' },
        { label: 'Masa', value: '1.052 kg' },
        { label: 'Agencija', value: 'NASA' }
      ],
      description: 'Svemirski teleskop Kepler promenio je nase razumevanje galaksije - otkrio je da su planete oko zvezda pravilo, a ne izuzetak. Koristio je tranzitnu metodu: meri sitne padove sjajnosti zvezde kada planeta prode ispred nje. Za 9 godina rada pronasao je vise od 2.600 potvrdenih egzoplaneta, ukljucujuci mnoge u "zoni pogodnoj za zivot". Penzionisan je kada mu je ponestalo goriva za orijentaciju.',
      link: 'https://science.nasa.gov/mission/kepler/'
    },
    {
      name: 'Gaia',
      subtitle: 'ESA - 3D mapa milijardu zvezda Mlecnog puta',
      facts: [
        { label: 'Pokrenuto', value: 'Dec. 2013.' },
        { label: 'Lokacija', value: 'L2 tacka (1.5M km)' },
        { label: 'Mapiranih zvezda', value: '>1,8 milijardi' },
        { label: 'Preciznost merenja', value: 'do 7 mikrolucsekundi' },
        { label: 'Masa', value: '2.030 kg' },
        { label: 'Agencija', value: 'ESA' }
      ],
      description: 'Gaia je ESA-in astrometrijski teleskop koji kreira najprecizniju trodimenzionalnu mapu Mlecnog puta. Meri polozaje, udaljenosti i kretanje vise od 1,8 milijardi zvezda sa neverovatnom tacnoscu - ekvivalentnom merenju promera novanice sa 15.000 km udaljenosti. Gajini katalozi revolucionisali su astrofiziku, otkrivajuci istoriju formiranja nase galaksije i praceci ostatke starih galaksija koje je Mlecni put "progutao".',
      link: 'https://sci.esa.int/web/gaia'
    }
  ]
}
