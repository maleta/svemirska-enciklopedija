window.SECTIONS = window.SECTIONS || {}
window.SECTIONS['stations'] = {
  title: 'Stanice',
  items: [
    {
      name: 'ISS',
      subtitle: 'Medjunarodna svemirska stanica',
      status: 'active',
      year: 1998,
      modelUrl: 'models/iss.glb',
      scaleH: 20,
      scaleW: 109,
      facts: [
        { label: 'Lansiranje', value: '20. nov. 1998.' },
        { label: 'Orbita', value: '~408 km' },
        { label: 'Posada', value: '7 astronauta' },
        { label: 'Brzina', value: '27.600 km/h' },
        { label: 'Masa', value: '420.000 kg' },
        { label: 'Agencije', value: 'NASA, Roscosmos, ESA, JAXA, CSA' }
      ],
      description: 'Medjunarodna svemirska stanica (ISS) je najveca svemirska konstrukcija ikada izgradjena. Orbitira oko Zemlje na visini od oko 408 kilometara, obilazeci planetu svakih 90 minuta. Stanicu zajednicki koriste pet svemirskih agencija iz 15 drzava. Od 2000. godine kontinuirano je nastanjena i sluzi kao laboratorija za istrazivanje u uslovima mikrogravitacije.',
      capabilities: [
        'Mikrogravitaciona laboratorija',
        'Cupola posmatracki modul',
        'ECLSS sistem za reciklazu',
        'Canadarm2 robotska ruka',
        'Naucni eksperimenti u mikrogravitaciji',
        'ISS pracenje u realnom vremenu'
      ],
      videos: [
        { title: 'How does the International Space Station work?', url: 'https://www.youtube.com/watch?v=oLrOnEmy_GA', channel: 'Jared Owen' },
        { title: 'The International Space Station: Together is the Future', url: 'https://www.youtube.com/watch?v=NtrVwX1ncqk', channel: 'NASA' }
      ],
      link: 'https://science.nasa.gov/station/'
    },
    {
      name: 'Tiangong',
      subtitle: 'Kineska svemirska stanica',
      status: 'active',
      year: 2021,
      sketchfabId: '68e7ba8008c64e23aa15bd2c0cde80ea',
      scaleH: 4.2,
      scaleW: 17,
      facts: [
        { label: 'Lansiranje', value: '29. apr. 2021.' },
        { label: 'Orbita', value: '~390 km' },
        { label: 'Posada', value: '3 taikonauta' },
        { label: 'Masa', value: '~77.000 kg' },
        { label: 'Agencija', value: 'CNSA' },
        { label: 'Moduli', value: '3 (Tianhe, Wentian, Mengtian)' }
      ],
      description: 'Kineska svemirska stanica Tiangong (Nebeski palac) predstavlja ambiciozni korak Kine u svemirskim istrazivanjima. Stanica se sastoji od tri modula i kontinuirano je nastanjena od 2022. godine. Kina planira da Tiangong opstane do 2035. i da postane centar za medjunarodnu naucnu saradnju.',
      capabilities: [
        'Wentian naucni laboratorijski modul',
        'Mengtian eksperimentalni modul',
        'Robotska ruka duzine 10m',
        'Staklenik za uzgajanje biljaka',
        'Taikonautski treninzi u mikrogravitaciji'
      ],
      videos: [
        { title: 'Shenzhou-18 Crew Records Video Showcasing Life, Work in Space', url: 'https://www.youtube.com/watch?v=IMoomWmIkww', channel: 'CCTV Video News Agency' }
      ],
      link: 'https://www.spacechina.com/n25/index.html'
    },
    {
      name: 'Mir',
      subtitle: 'Prva modularna svemirska stanica',
      status: 'retired',
      year: 1986,
      sketchfabId: '87422b9d29d842fbb5341207ce97016f',
      scaleH: 4.2,
      scaleW: 13,
      facts: [
        { label: 'Lansiranje', value: '19. feb. 1986.' },
        { label: 'Kraj misije', value: '23. mar. 2001.' },
        { label: 'Masa', value: '130.000 kg' },
        { label: 'Ukupno poseta', value: '28 ekspedicija' },
        { label: 'Agencija', value: 'Sovjet / Rusija' },
        { label: 'Rekord boravka', value: '437 dana (Polyakov)' }
      ],
      description: 'Svemirska stanica Mir bila je revolucionarno dostignuce Sovetskog Saveza, a potom i Rusije. Bila je prva modularna svemirska stanica ikad izgradjena i sluzila je kao dom za kosmonaute pune 15 godina. Na njoj je postavljen rekord najduzeg neprekidnog boravka u svemiru - 437 dana, koji je ostvario Valerij Poljakow 1994-1995. godine. Kontrolisano je potopljena u Tihom okeanu 2001. godine.',
      capabilities: [
        'Prva modularna svemirska stanica',
        'Kvant astrofizicki modul',
        'Kristall laboratorija za materijale',
        'Priroda modul za posmatranje Zemlje',
        'Dugotrajni boravci u svemiru (do 437 dana)'
      ],
      videos: [
        { title: 'The Hot Mess That Was the Mir Space Station', url: 'https://www.youtube.com/watch?v=ePnCXu7aTBw', channel: 'SciShow Space' }
      ],
      link: 'https://www.nasa.gov/history/mir/'
    }
  ]
}
