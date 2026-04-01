window.SECTIONS = window.SECTIONS || {}
window.SECTIONS['stations'] = {
  title: 'Stanice',
  items: [
    {
      name: 'ISS',
      subtitle: 'Medjunarodna svemirska stanica',
      modelUrl: 'models/iss.glb',
      facts: [
        { label: 'Orbita', value: '~408 km' },
        { label: 'Posada', value: '7 astronauta' },
        { label: 'Brzina', value: '27.600 km/h' },
        { label: 'Masa', value: '420.000 kg' },
        { label: 'Pokrenuta', value: '1998.' },
        { label: 'Agencije', value: 'NASA, Roscosmos, ESA, JAXA, CSA' }
      ],
      description: 'Medjunarodna svemirska stanica (ISS) je najveca svemirska konstrukcija ikada izgradjena. Orbitira oko Zemlje na visini od oko 408 kilometara, obilazeći planetu svakih 90 minuta. Stanicu zajednicki koriste pet svemirskih agencija iz 15 drzava. Od 2000. godine kontinuirano je nastanjena i sluz̃i kao laboratorija za istrazivanje u uslovima mikrogravitacije.',
      link: 'https://science.nasa.gov/station/'
    },
    {
      name: 'Tiangong',
      subtitle: 'Kineska svemirska stanica',
      sketchfabId: '68e7ba8008c64e23aa15bd2c0cde80ea',
      facts: [
        { label: 'Orbita', value: '~390 km' },
        { label: 'Posada', value: '3 taikonauta' },
        { label: 'Masa', value: '~100.000 kg' },
        { label: 'Pokrenuta', value: '2021.' },
        { label: 'Agencija', value: 'CNSA' },
        { label: 'Moduli', value: '3 (Tianhe, Wentian, Mengtian)' }
      ],
      description: 'Kineska svemirska stanica Tiangong (Nebeski palac) predstavlja ambiciozni korak Kine u svemirskim istrazivanjima. Stanica se sastoji od tri modula i kontinuirano je nastanjena od 2022. godine. Kina planira da Tiangong opstane do 2035. i da postane centar za medjunarodnu naucnu saradnju.',
      link: 'https://www.spacechina.com/n25/index.html'
    },
    {
      name: 'Mir',
      subtitle: 'Prva modularna svemirska stanica',
      sketchfabId: '87422b9d29d842fbb5341207ce97016f',
      facts: [
        { label: 'Orbita', value: '~350 km' },
        { label: 'Period rada', value: '1986-2001.' },
        { label: 'Masa', value: '130.000 kg' },
        { label: 'Ukupno poseta', value: '28 ekspedicija' },
        { label: 'Agencija', value: 'Sovjet / Rusija' },
        { label: 'Rekord boravka', value: '437 dana (Polyakov)' }
      ],
      description: 'Svemirska stanica Mir bila je revolucionarno dostignuce Sovetskog Saveza, a potom i Rusije. Bila je prva modularna svemirska stanica ikad izgradjena i sluzila je kao dom za kosmonaute pune 15 godina. Na njoj je postavljen rekord najduzeg neprekidnog boravka u svemiru - 437 dana, koji je ostvario Valerij Poljakow 1994-1995. godine. Kontrolisano je potopljena u Tihom okeanu 2001. godine.',
      link: 'https://www.nasa.gov/history/mir/'
    }
  ]
}
