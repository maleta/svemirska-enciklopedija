window.SECTIONS = window.SECTIONS || {}
window.SECTIONS['probes'] = {
  title: 'Sonde',
  items: [
    {
      name: 'Cassini',
      subtitle: 'Cassini-Huygens - misija do Saturna',
      modelUrl: 'models/cassini.glb',
      facts: [
        { label: 'Lansiranje', value: '15. okt. 1997.' },
        { label: 'Kraj misije', value: 'Sep. 2017.' },
        { label: 'Trajanje', value: '20 godina' },
        { label: 'Orbite oko Saturna', value: '294' },
        { label: 'Masa', value: '5.700 kg' },
        { label: 'Agencije', value: 'NASA, ESA, ASI' }
      ],
      description: 'Sonda Cassini-Huygens bila je jedna od najambicioznijih svemirskih misija. Provela je 13 godina u orbiti oko Saturna, otkrila nova prstena i proucila Titanovu atmosferu gde je sletela Huygens sonda. Pronasla je subpovrsinski okean slane vode na Enceladusu - jednom od najuzbudljivijih mesta za potencijalni vandzemaljski zivot. Misija je zavrsena kontrolisanim zaranjanjem u Saturn 2017. da bi se zastitili meseci od kontaminacije.',
      link: 'https://science.nasa.gov/mission/cassini/'
    },
    {
      name: 'Juno',
      subtitle: 'Istrativac Jupiterove unutrasnjosti',
      modelUrl: 'models/juno.glb',
      facts: [
        { label: 'Lansiranje', value: '5. avg. 2011.' },
        { label: 'Orbita', value: 'Jupiter (od 2016.)' },
        { label: 'Period orbite', value: '~38 dana' },
        { label: 'Masa', value: '3.625 kg' },
        { label: 'Napajanje', value: 'Solarne celije' },
        { label: 'Agencija', value: 'NASA JPL' }
      ],
      description: 'Juno je NASA-ina sonda koja orbira Jupiter od 2016. godine. Njen zadatak je da istrazi unutrasnjost Jupitera - njegovu masu, gravitaciono polje, magnetosferu i atmosferu. Juno je otkrila da Jupiterova atmosfera seže znatno dublje nego sto se mislilo, i da polarne regije izgledaju dramaticno drugacije od ekvatorijalnih. Posebno je fascinantne slike jupiterovih obojenih oblacnih pojaseva koje je poslala u visokoj rezoluciji.',
      link: 'https://science.nasa.gov/mission/juno/'
    },
    {
      name: 'Parker Solar Probe',
      subtitle: 'Najbrzi i Suncu najblizi objekat',
      modelUrl: 'models/parker.glb',
      facts: [
        { label: 'Lansiranje', value: '12. avg. 2018.' },
        { label: 'Min. udaljenost od Sunca', value: '~6.1 mil. km' },
        { label: 'Maks. brzina', value: '~690.000 km/h' },
        { label: 'Temperatura stita', value: '~1.370 °C' },
        { label: 'Masa', value: '685 kg' },
        { label: 'Agencija', value: 'NASA APL' }
      ],
      description: 'Parker Solar Probe je najbrzi vestacki objekat koji je covek ikada napravio. Dostigla je brzinu od oko 690.000 km/h tokom perihela - blizeg prolaza pored Sunca. Zasticena toplotnim stitsm od ugljenicnih kompozita, istrazuje Suncˇevu koronu i solarni vetar izbliza. Misija ima za cilj da odgovori na pitanje zasto je Suncˇeva korona (milion stepeni) znatno toplija od povrsine Sunca (6.000 stepeni).',
      link: 'https://science.nasa.gov/mission/parker-solar-probe/'
    },
    {
      name: 'OSIRIS-REx',
      subtitle: 'Uzorkovanje asteroida Bennu',
      modelUrl: 'models/osiris-rex.glb',
      facts: [
        { label: 'Lansiranje', value: '8. sep. 2016.' },
        { label: 'Kontakt sa Bennuom', value: '20. okt. 2020.' },
        { label: 'Povratak uzoraka', value: '24. sep. 2023.' },
        { label: 'Masa uzorka', value: '>60 g (primarni cilj)' },
        { label: 'Masa sonde', value: '2.110 kg' },
        { label: 'Agencija', value: 'NASA GSFC' }
      ],
      description: 'OSIRIS-REx je NASA-ina sonda koja je uspesno uzorkovala asteroid Bennu i donela materijal na Zemlju 2023. godine - prvi put da je SAD to postigla. Uzorci primitivnog asteroida stari su oko 4,5 milijardi godina i mogu otkriti tajne nastanka Suncevog sistema. Sama sonda, preimenovana u OSIRIS-APEX, nastavila je putovanje ka asteroidu Apophis koji ce proci blizu Zemlje 2029. godine.',
      link: 'https://science.nasa.gov/mission/osiris-rex/'
    }
  ]
}
