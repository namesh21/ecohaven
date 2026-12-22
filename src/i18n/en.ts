import type { Dict } from './es';

// English content for international donors and partners.
export const en: Dict = {
  lang: 'en',
  org: {
    name: 'EcoHaven International Foundation',
    shortName: 'EcoHaven',
    acronym: 'EH-I',
    tagline: 'Ecological restoration and agroecology with rural communities in Colombia',
    nit: 'Tax ID (NIT) 901.856.014-5',
    registry: 'Bucaramanga Chamber of Commerce · Reg. 05-516109-48',
    supervision: 'Oversight: Legal Secretariat — Government of Santander',
    address: 'Carrera 15A # 57A-105, Barrio El Reposo, Floridablanca, Santander, Colombia',
    email: 'ecohaveninternational@gmail.com',
    phone: '+57 310 296 9949',
    whatsapp: '573102969949',
    whatsappText: 'Hello, I would like to support the EcoHaven International Foundation.',
    legalRep: 'Jhon David Caballero Torres',
    deputyRep: 'María Marleny Torres Barrero',
  },
  nav: {
    about: 'About us',
    aboutHref: '/en/about/',
    contactHref: '/en/contact/',
    projects: 'Projects',
    program: 'Raíces Program',
    transparency: 'Transparency',
    team: 'Team',
    contact: 'Contact',
    cta: 'Support',
    switchLabel: 'ES',
    home: '/en/',
    support: '/en/donate/',
    switchHref: '/',
  },
  ui: {
    photoPending: 'Photo needed',
    docPending: 'Coming soon',
    download: 'Download PDF',
  },
  hero: {
    photo: { src: '', alt: 'Farming family on a Raíces Program farm in Santander', need: 'Founder or a family working on a farm in Santander. Landscape, natural light, real people.' },
    eyebrow: 'Colombia · Registered nonprofit · NIT 901.856.014-5',
    title: 'We restore ecosystems and grow livelihoods alongside rural communities.',
    subtitle:
      'EcoHaven International combines native-species reforestation, environmental education and agroecological farming, so that conservation also brings income to rural families.',
    primaryCta: 'Explore the Raíces Program',
    secondaryCta: 'See our field work',
    metaLeft: 'Nonprofit established in 2024',
    metaRight: 'Santander · Putumayo · Huila',
  },
  metrics: [
    { value: '1,700+', label: 'Native trees planted in Vereda Tesalia, Orito (Putumayo)' },
    { value: '~1,000', label: 'Native oak seeds donated to environmental nurseries (Neiva, Huila)' },
    { value: '3', label: 'Colombian departments with documented work: Santander, Putumayo and Huila' },
    { value: '2024', label: 'Year registered as a nonprofit in Santander' },
  ],
  projectsSection: {
    eyebrow: 'Field evidence',
    title: 'Documented actions, backed by institutional partners.',
    subtitle:
      'Every intervention combines careful native-species selection, soil management and work with local communities and public institutions.',
    photoNote: 'Field photos coming soon',
    items: [
      {
        tag: 'Reforestation · Putumayo',
        location: 'Vereda Tesalia, Orito · Oct 21–22, 2025',
        title: '1,700 native trees planted on degraded land',
        description:
          'Technical support on species selection (abarco, guácimo, chaparro, mango and papaya), soil management and community training, together with Humanitarian Demining Battalion No. 5.',
        proof: 'BIDEH5 official letter · Ref. 2025870033468773',
        visual: '1,700',
        photo: { src: '', alt: 'Native tree planting day in Vereda Tesalia, Orito', need: 'Planting day in Orito (21–22 Oct 2025): people planting, seedlings, the land.' },
      },
      {
        tag: 'Nurseries · Huila',
        location: 'Tenerife military base, Neiva · Oct 10, 2025',
        title: 'Around 1,000 native oak seeds donated',
        description:
          'Native plant material delivered to environmental nurseries that restore land cleared through humanitarian demining.',
        proof: 'BIDEH5 official letter · Ref. 2025870033153043',
        visual: '1,000',
        photo: { src: '', alt: 'Native oak seeds delivered in Neiva', need: 'Seed delivery in Neiva (10 Oct 2025): the seeds, the nursery or the hand-over.' },
      },
      {
        tag: 'Education · Santander',
        location: 'Floridablanca and partner municipalities · Ongoing',
        title: 'Environmental training and sustainable land management',
        description:
          'Training on protecting water sources, waste management and farming practices that work with local biodiversity.',
        proof: 'Corporate purpose · Bucaramanga Chamber of Commerce',
        visual: 'EDU',
        photo: { src: '', alt: 'Environmental training with the community in Santander', need: 'A real training session with date and place. Without a record, remove this card.' },
      },
    ],
  },
  program: {
    eyebrow: 'Raíces Program · pilot in preparation',
    title: 'The land is there. What is missing is the means to plant it.',
    intro:
      'In rural Santander, many families have land and the will to farm it, but no money for seeds, tools or the months it takes to bring in a first harvest. The Raíces Program is our agroecological pilot to change that.',
    modelTitle: 'How it works',
    model: [
      {
        num: '01',
        title: 'Revolving input fund',
        desc: 'We provide seeds, seedlings and tools. After the harvest, each family pays the value back in produce or cash, and that return funds the next family.',
      },
      {
        num: '02',
        title: 'Harvest pre-sales',
        desc: 'Consumers, restaurants and cafés pay in advance for produce boxes and coffee. The money arrives when it is needed most: at planting time.',
      },
      {
        num: '03',
        title: 'Training and support',
        desc: 'Agroecology, organic fertilizers and selling skills, with technical and academic partners, so each family can farm without relying on expensive inputs.',
      },
    ],
    goalLabel: 'Pilot goal',
    goal: '10 families in 12 months',
    goalNote: 'This is a target, not a result yet. We will publish outcomes here as they come in.',
    ladderTitle: 'What your gift does (approximate amounts in COP)',
    ladder: [
      { amount: 'COP 50,000', desc: 'Seeds for one family garden' },
      { amount: 'COP 200,000', desc: 'Basic farming tools' },
      { amount: 'COP 1,000,000', desc: 'One family fully supported by the revolving fund' },
    ],
    cta: 'Support the pilot',
  },
  team: {
    eyebrow: 'The people behind EcoHaven',
    title: 'Real names and faces behind every planting.',
    intro: 'The foundation is the responsibility of specific people. These are the people who lead it and answer for it.',
    people: [
      { name: 'Founder name', role: 'Founder', bio: 'Pending: 3 or 4 first-person sentences on why they started the foundation.', pending: true, photo: { src: '', alt: 'Portrait of the founder', need: 'Portrait in natural light, ideally in the field.' } },
      { name: 'Jhon David Caballero Torres', role: 'Legal representative', bio: '', pending: false, photo: { src: '', alt: 'Portrait of Jhon David Caballero Torres', need: 'Portrait in natural light.' } },
      { name: 'María Marleny Torres Barrero', role: 'Deputy legal representative', bio: '', pending: false, photo: { src: '', alt: 'Portrait of María Marleny Torres Barrero', need: 'Portrait in natural light.' } },
    ],
    boardNote: 'Board of directors: names and roles pending.',
  },
  governance: {
    eyebrow: 'Governance & transparency',
    title: 'Legal standing you can verify.',
    subtitle:
      'We operate as a registered Colombian nonprofit (ESAL), with up-to-date commercial registration, tax ID (RUT) and beneficial ownership filings. Financial statements for 2024–2025 are available on request.',
    records: [
      { label: 'Legal name', value: 'Fundación EcoHaven International (EH-I)' },
      { label: 'Tax ID', value: 'NIT 901.856.014-5 (DIAN)' },
      { label: 'Commercial registry', value: '05-516109-48 · Bucaramanga Chamber of Commerce' },
      { label: 'Oversight', value: 'Legal Secretariat — Government of Santander' },
      { label: 'Legal representative', value: 'Jhon David Caballero Torres (deputy: María Marleny Torres Barrero)' },
      { label: 'Financial statements', value: '2024 and 2025 · available on request' },
    ],
    docsTitle: 'Public documents',
    docs: [
      { label: 'Certificate of existence and legal representation', href: '' },
      { label: 'Tax registration (RUT)', href: '' },
      { label: 'Financial statements 2024', href: '' },
      { label: 'Financial statements 2025', href: '' },
      { label: 'Annual report 2025', href: '' },
      { label: 'Personal data policy', href: '' },
    ],
  },
  cta: {
    eyebrow: 'Get involved',
    title: 'Donate, pre-order a harvest, or bring your company on board as a partner.',
    primary: 'Ways to support',
    whatsapp: 'Message us on WhatsApp',
  },
  support: {
    metaTitle: 'Support',
    metaDescription:
      'Ways to support the EcoHaven International Foundation: donations, harvest pre-sales, corporate partnerships and volunteering.',
    eyebrow: 'Support the mission',
    title: 'Every gift becomes trees in the ground and families farming.',
    intro:
      'Choose how you want to take part. We reply personally by WhatsApp or email, and every donation comes with a written receipt.',
    ways: [
      {
        title: 'Individual donation',
        desc: 'Bank transfer to our institutional Bancolombia account, or via Nequi from Colombia. Message us and we will send the payment details and your receipt.',
        cta: 'Request payment details',
        kind: 'whatsapp',
      },
      {
        title: 'Harvest pre-sales',
        desc: 'Pre-order agroecological produce boxes or coffee grown by Raíces families. You pay now and receive during the season.',
        cta: 'Join the pre-sale',
        kind: 'whatsapp',
      },
      {
        title: 'Companies and partners',
        desc: 'Cash or in-kind donations (seeds, organic inputs, tools), corporate volunteering, and sponsoring pilot families.',
        cta: 'Email the team',
        kind: 'email',
      },
      {
        title: 'Volunteering and technical partnerships',
        desc: 'Universities, agricultural professionals and organizations that want to share expertise in planting, nurseries and training.',
        cta: 'Propose a partnership',
        kind: 'email',
      },
    ],
    trustTitle: 'How we handle your gift',
    trust: [
      'Bank account held in the foundation’s name (NIT 901.856.014-5), never a personal account.',
      'Donation receipt signed by the legal representative.',
      '2024 and 2025 financial statements available on request.',
    ],
    emailSubject: 'I want to support EcoHaven',
  },
  footer: {
    aboutTitle: 'EcoHaven International Foundation',
    aboutText:
      'A Colombian nonprofit established on July 22, 2024, working on environmental protection, native-species reforestation, ecological education and agroecological farming.',
    linksTitle: 'Explore',
    links: [
      { label: 'About us', href: '/en/about/' },
      { label: 'Field projects', href: '/en/#proyectos' },
      { label: 'Raíces Program', href: '/en/#raices' },
      { label: 'Transparency', href: '/en/#transparencia' },
      { label: 'Support', href: '/en/donate/' },
      { label: 'Contact', href: '/en/contact/' },
    ],
    contactTitle: 'Headquarters & contact',
    copyright: '© 2026 EcoHaven International Foundation (EH-I) · NIT 901.856.014-5',
  },
};
