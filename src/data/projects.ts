export type L = { lv: string; en: string };

export type Project = {
  id: string;
  title: L;
  years: string;
  result?: L;
  status?: L;
  summary: L;
  role?: L;
  learned?: L;
  tools: string[];
  links: { label: string; href: string }[];
  cover: string;
  images: { src: string; alt: L; contain?: boolean }[];
  models?: { file: string; label: L }[];
};

export const projects: Project[] = [
  {
    id: 'antweight',
    title: { lv: 'Antweight cīņu robots', en: 'Antweight combat robot' },
    years: '2024–',
    result: { lv: 'Top 16 Eiropā, RoboChallenge 2025', en: 'Top 16 in Europe, RoboChallenge 2025' },
    summary: {
      lv: 'Cīņu robots antweight klasē, kur robots drīkst svērt ne vairāk par 454 g. Svara limits nosaka gandrīz katru lēmumu: cik bieza var būt siena, kādu motoru var atļauties, cik lielu akumulatoru.',
      en: 'A combat robot for the antweight class, where the limit is 454 g. That limit drives almost every decision: how thick a wall can be, which motor fits the budget, how big the battery is.',
    },
    role: {
      lv: 'Projektēju konstrukciju un detaļas Fusion 360, izprintēju tās, saliku elektroniku un testēju robotu cīņās.',
      en: 'I designed the frame and parts in Fusion 360, printed them, wired the electronics and tested the robot in fights.',
    },
    learned: {
      lv: 'Ar to, ka detaļa strādā uz galda, nepietiek. Tai jāiztur sitieni sacensību tempā.',
      en: 'A part working on the bench is not enough. It also has to survive hits at competition pace.',
    },
    tools: ['Fusion 360', '3D printing', 'Electronics'],
    links: [{ label: 'Fusion 360 model', href: 'https://a360.co/4j2iNXR' }],
    cover: '/img1.jpg',
    images: [{ src: '/img1.jpg', alt: { lv: 'Antweight robots uz darbgalda', en: 'The antweight robot on the workbench' } }],
    models: [{ file: '/models/antweight.glb?v=f3f71a9a', label: { lv: 'Robota 3D modelis', en: '3D model of the robot' } }],
  },
  {
    id: 'fishstick',
    title: { lv: 'Fishstick PCB', en: 'Fishstick PCB' },
    years: '2026',
    status: { lv: 'Projektēts', en: 'Designed' },
    summary: {
      lv: 'Visa antweight robota elektronika vienā 20 × 30 mm plašu stekā, kas ir zemāks par 15 mm: divi piedziņas ESC, ieroča ESC un vadības plate ar USB-C. Strādā ar akumulatoru līdz 5S.',
      en: 'All the electronics for an antweight robot in one 20 × 30 mm board stack under 15 mm tall: two drive ESCs, a weapon ESC and a control board with USB-C. Runs on up to a 5S battery.',
    },
    role: {
      lv: 'Projektēju shēmas un plates KiCad 10. Shēmas un detaļu izvietojumu ģenerē mani Python skripti, celiņus velk Freerouting, un atlikušo izlaboju ar saviem rīkiem.',
      en: 'I designed the schematics and boards in KiCad 10. My Python scripts generate the schematics and place the parts, Freerouting routes the tracks, and I fix the rest with my own tools.',
    },
    learned: {
      lv: 'Divi ESC 20 mm platumā neizdevās savietot, tāpēc piedziņas plate ir 22 mm plata un sešu slāņu.',
      en: 'Two ESCs would not route in 20 mm, so the drive board ended up 22 mm wide with six layers.',
    },
    tools: ['KiCad 10', 'Python', 'Freerouting'],
    links: [{ label: 'Shēma / Schematic (PDF)', href: '/pcb/fishstick-control-schematic.pdf' }],
    cover: '/pcb/control-top.jpg',
    images: [
      { src: '/pcb/control-top.jpg', alt: { lv: 'Vadības plate', en: 'Control board' }, contain: true },
      { src: '/pcb/drive-bottom.jpg', alt: { lv: 'Piedziņas plate', en: 'Drive board' }, contain: true },
    ],
  },
  {
    id: 'folkrace',
    title: { lv: 'Folkrace roboti', en: 'Folkrace robots' },
    years: '2023–',
    result: { lv: 'Latvijas robotikas sacensības', en: 'Latvian robotics competitions' },
    summary: {
      lv: 'Autonomi roboti folkrace sacensībām, kur vairāki roboti brauc pa vienu trasi vienlaikus. Robotam pašam jāatrod ceļš ar sensoriem, tāpēc mehānika, elektronika un kods jāizstrādā kopā.',
      en: 'Autonomous robots for folkrace, where several robots drive the same track at once. The robot has to find its own way using sensors, so the mechanics, electronics and code get designed together.',
    },
    role: {
      lv: 'Projektēju detaļas Fusion 360, plānoju elektroniku, pievienoju sensorus un rakstu vadības programmu.',
      en: 'I design the parts in Fusion 360, plan the electronics, add the sensors and write the control program.',
    },
    learned: {
      lv: 'Mehānikai, elektronikai un vadības kodam jābūt uzticamiem kopā. Ja viens no tiem atsakās, robots ir ārā no brauciena.',
      en: 'The mechanics, electronics and control code have to be reliable together. If one of them fails, the robot is out of the race.',
    },
    tools: ['Fusion 360', '3D printing', 'Electronics', 'Programming', 'Sensors'],
    links: [
      { label: 'GitHub', href: 'https://github.com/Linards888/Folkrace' },
      { label: 'Fusion 360: v1', href: 'https://a360.co/3O1SIhj' },
      { label: 'Fusion 360: brushless', href: 'https://a360.co/4bVA5Ug' },
      { label: 'Fusion 360: FolkNEW', href: 'https://a360.co/47p1zAb' },
    ],
    cover: '/folkrace-robot.jpg',
    images: [
      { src: '/folkrace-robot.jpg', alt: { lv: 'FolkNEW robots', en: 'The FolkNEW robot' } },
      { src: '/traktors.jpg', alt: { lv: 'Kāpurķēžu robota renderis', en: 'Render of the tracked robot' } },
    ],
    models: [
      { file: '/models/FolkNEW.glb?v=fac67d54', label: { lv: 'FolkNEW', en: 'FolkNEW' } },
      { file: '/models/Traktors.glb?v=a607df4c', label: { lv: 'Traktors', en: 'Traktors' } },
    ],
  },
  {
    id: 'simulator',
    title: { lv: 'Braukšanas simulators', en: 'Driving simulator' },
    years: '2025–',
    status: { lv: 'Procesā', en: 'In progress' },
    summary: {
      lv: 'Paša būvēts braukšanas simulators ar stūri, pedāļiem un vadības elektroniku. Nākamais solis ir FPV kamera, lai ar VR brillēm varētu attālināti vadīt īstu mašīnu.',
      en: 'A home-built driving simulator with a wheel, pedals and control electronics. Next step is an FPV camera, so a real vehicle can be driven remotely through a VR headset.',
    },
    role: {
      lv: 'Projektēju 3D detaļas, savienoju elektroniku, konfigurēju vadību un plānoju VR daļu.',
      en: 'I designed the 3D parts, wired the electronics, set up the controls and am planning the VR part.',
    },
    learned: {
      lv: 'Pie fiziskām vadības ierīcēm precizitāte ir svarīgāka par ātrumu.',
      en: 'With physical controls, precision matters more than speed.',
    },
    tools: ['3D modelling', 'Electronics', 'Prototyping'],
    links: [],
    cover: '/img2.jpg',
    images: [{ src: '/img2.jpg', alt: { lv: 'Simulators ar stūri un monitoru', en: 'The simulator with wheel and monitor' } }],
  },
  {
    id: 'cnc',
    title: { lv: 'CNC frēzēšana un G-code', en: 'CNC milling and G-code' },
    years: '2024–',
    status: { lv: 'Mācos', en: 'Learning' },
    summary: {
      lv: 'Mācos frēzēt ar CNC un rakstīt G-code: kā materiāls uzvedas, kā izvēlēties instrumenta trajektoriju un apgriezienus.',
      en: 'Learning to mill on a CNC machine and write G-code: how materials behave, how to pick toolpaths and spindle speeds.',
    },
    role: {
      lv: 'Mācos pats: G-code sintakse, CAM programmēšana, kļūdu analīze pēc katra mēģinājuma.',
      en: 'Self-taught: G-code syntax, CAM programming, and working out what went wrong after each run.',
    },
    learned: {
      lv: 'Kļūda kodā uzreiz parādās detaļā.',
      en: 'A mistake in the code shows up straight away in the part.',
    },
    tools: ['CNC', 'G-code', 'CAM'],
    links: [],
    cover: '/milling.jpg',
    images: [
      { src: '/freze.jpg', alt: { lv: 'CNC frēze darbnīcā', en: 'CNC router in the workshop' } },
      { src: '/milling.jpg', alt: { lv: 'Frēze griež materiālu', en: 'End mill cutting material' } },
    ],
  },
  {
    id: 'LATA',
    title: { lv: 'LATA hakatons un ideju ģenerators', en: 'LATA hackathon and idea generator' },
    years: '2023',
    result: { lv: '3. vieta ideju ģeneratorā', en: '3rd place, idea generator' },
    summary: {
      lv: 'Latvijas Atvērto tehnoloģiju asociācijas atvērto datu hakatons, kur komandas īsā laikā izstrādā un prezentē risinājumu.',
      en: 'An open data hackathon run by the Latvian Open Technology Association, where teams build and pitch a solution in a short time.',
    },
    role: {
      lv: 'Strādāju pie idejas tehniskās un radošās daļas un prezentēju to. Komanda ieguva 3. vietu ideju ģeneratora kategorijā.',
      en: 'I worked on the technical and creative side of the idea and presented it. The team took 3rd place in the idea generator category.',
    },
    learned: {
      lv: 'Kā īsā laikā noslīpēt ideju un pārliecinoši izstāstīt tehnisku risinājumu.',
      en: 'How to sharpen an idea quickly and explain a technical solution with confidence.',
    },
    tools: ['Prototyping', 'Presenting'],
    links: [],
    cover: '/LATA_preview.jpg',
    images: [{ src: '/DatuHakatons_LATA.jpg', alt: { lv: 'Apbalvošana LATA hakatonā', en: 'Award ceremony at the LATA hackathon' } }],
  },
  {
    id: 'portfolio',
    title: { lv: 'Šī mājaslapa', en: 'This website' },
    years: '2025–',
    summary: {
      lv: 'Mans pirmais web projekts. Next.js lapa ar projektiem, CV un interaktīviem 3D modeļiem.',
      en: 'My first web project. A Next.js site with my projects, CV and interactive 3D models.',
    },
    role: {
      lv: 'Struktūra, saturs un kods.',
      en: 'Structure, content and code.',
    },
    learned: {
      lv: 'Arī mājaslapai vajag plānu pirms būvēšanas, tāpat kā robotam.',
      en: 'A website needs a plan before you build it, same as a robot.',
    },
    tools: ['Next.js', 'TypeScript', 'CSS', 'three.js'],
    links: [
      { label: 'GitHub', href: 'https://github.com/Linards888/Portfolio' },
      { label: 'linardsb.xyz', href: 'https://linardsb.xyz' },
    ],
    cover: '/PortfolioIMG.jpg',
    images: [],
  },
];
