// Contenido en español. Los campos marcados con TODO deben confirmarse con la fundación antes de publicar.
export const es = {
  lang: 'es',
  org: {
    name: 'Fundación EcoHaven International',
    shortName: 'EcoHaven',
    acronym: 'EH-I',
    tagline: 'Restauración ecológica y agroecología con comunidades rurales en Colombia',
    nit: 'NIT 901.856.014-5',
    registry: 'Cámara de Comercio de Bucaramanga · Matrícula 05-516109-48',
    supervision: 'Inspección y Vigilancia: Secretaría Jurídica — Gobernación de Santander',
    address: 'Carrera 15A # 57A-105, Barrio El Reposo, Floridablanca, Santander, Colombia',
    email: 'ecohaveninternational@gmail.com', // TODO: migrar a un correo con dominio propio
    phone: '+57 310 296 9949',
    whatsapp: '573102969949',
    whatsappText: 'Hola, quiero apoyar a la Fundación EcoHaven International.',
    legalRep: 'Jhon David Caballero Torres',
    deputyRep: 'María Marleny Torres Barrero',
  },
  nav: {
    about: 'Quiénes somos',
    aboutHref: '/es/nosotros/',
    contactHref: '/es/contacto/',
    projects: 'Proyectos',
    program: 'Programa Raíces',
    transparency: 'Transparencia',
    team: 'Equipo',
    contact: 'Contacto',
    cta: 'Apoyar',
    switchLabel: 'EN',
    home: '/',
    support: '/es/donaciones/',
    switchHref: '/en/',
  },
  ui: {
    photoPending: 'Foto pendiente',
    docPending: 'Disponible pronto',
    download: 'Descargar PDF',
  },
  hero: {
    // TODO: poner la foto en /public/fotos/ y escribir aquí su ruta, p. ej. '/fotos/hero.jpg'
    photo: { src: '', alt: 'Familia campesina en una finca del Programa Raíces en Santander', need: 'Fundador o una familia trabajando en una finca de Santander. Horizontal, luz natural, personas reales.' },
    eyebrow: 'Colombia · Entidad sin ánimo de lucro · NIT 901.856.014-5',
    title: 'Restauramos ecosistemas y sembramos medios de vida junto a las comunidades rurales.',
    subtitle:
      'EcoHaven International une reforestación con especies nativas, educación ambiental y producción agroecológica para que la conservación también genere ingresos a las familias del campo.',
    primaryCta: 'Conocer el Programa Raíces',
    secondaryCta: 'Ver acciones en territorio',
    metaLeft: 'ESAL constituida en 2024',
    metaRight: 'Santander · Putumayo · Huila',
  },
  metrics: [
    { value: '1.700+', label: 'Árboles nativos sembrados en Vereda Tesalia, Orito (Putumayo)' },
    { value: '~1.000', label: 'Semillas nativas de roble donadas a viveros ambientales (Neiva, Huila)' },
    { value: '3', label: 'Departamentos con acciones documentadas: Santander, Putumayo y Huila' },
    { value: '2024', label: 'Año de constitución como entidad sin ánimo de lucro en Santander' },
  ],
  projectsSection: {
    eyebrow: 'Evidencia en territorio',
    title: 'Acciones documentadas y respaldadas por aliados institucionales.',
    subtitle:
      'Cada intervención combina selección técnica de especies nativas, manejo de suelos y trabajo con comunidades locales e instituciones públicas.',
    photoNote: 'Registro fotográfico en preparación',
    items: [
      {
        tag: 'Reforestación · Putumayo',
        location: 'Vereda Tesalia, Orito · 21–22 oct 2025',
        title: 'Siembra de 1.700 árboles nativos en áreas degradadas',
        description:
          'Acompañamiento técnico en selección de especies (abarco, guácimo, chaparro, mango y papaya), manejo de suelos y capacitación comunitaria, en articulación con el Batallón de Desminado Humanitario N.º 5.',
        proof: 'Oficio BIDEH5 · Rad. 2025870033468773',
        visual: '1.700',
        photo: { src: '', alt: 'Jornada de siembra de árboles nativos en Vereda Tesalia, Orito', need: 'Jornada de siembra en Orito (21–22 oct 2025): personas sembrando, plántulas, terreno.' },
      },
      {
        tag: 'Viveros · Huila',
        location: 'Cantón Militar Tenerife, Neiva · 10 oct 2025',
        title: 'Donación de cerca de 1.000 semillas nativas de roble',
        description:
          'Entrega de material vegetal nativo para fortalecer viveros ambientales destinados a recuperar zonas intervenidas por el desminado humanitario.',
        proof: 'Oficio BIDEH5 · Rad. 2025870033153043',
        visual: '1.000',
        photo: { src: '', alt: 'Entrega de semillas nativas de roble en Neiva', need: 'Entrega de semillas en Neiva (10 oct 2025): las semillas, el vivero o la entrega.' },
      },
      {
        tag: 'Educación · Santander',
        location: 'Floridablanca y municipios aliados · Permanente',
        title: 'Capacitación ambiental y gestión territorial sostenible',
        description:
          'Formación en conservación de fuentes hídricas, manejo de residuos y prácticas productivas compatibles con la biodiversidad local.',
        proof: 'Objeto social · Cámara de Comercio de Bucaramanga',
        visual: 'EDU',
        photo: { src: '', alt: 'Capacitación ambiental con la comunidad en Santander', need: 'Una capacitación real con fecha y lugar. Sin registro, conviene quitar esta tarjeta.' },
      },
    ],
  },
  program: {
    eyebrow: 'Programa Raíces · piloto en preparación',
    title: 'Tierra hay. Lo que falta es con qué sembrar.',
    intro:
      'En zonas rurales de Santander hay familias con tierra y ganas de producir, pero sin dinero para semillas, herramientas ni el tiempo que tarda una primera cosecha. El Programa Raíces es nuestro piloto agroecológico para cambiar eso.',
    modelTitle: 'Cómo funciona',
    model: [
      {
        num: '01',
        title: 'Fondo rotativo de insumos',
        desc: 'Entregamos semillas, plántulas y herramientas. Cada familia devuelve su valor en producto o dinero después de la cosecha, y ese retorno financia a la siguiente familia.',
      },
      {
        num: '02',
        title: 'Preventa de cosecha',
        desc: 'Consumidores, restaurantes y cafés pagan por adelantado canastas y café. El dinero llega cuando más se necesita: al momento de sembrar.',
      },
      {
        num: '03',
        title: 'Formación y acompañamiento',
        desc: 'Agroecología, abonos orgánicos y comercialización, con apoyo de aliados técnicos y educativos, para que cada familia produzca sin depender de insumos caros.',
      },
    ],
    goalLabel: 'Meta del piloto',
    goal: '10 familias en 12 meses',
    goalNote: 'Meta en preparación: publicaremos aquí los resultados a medida que se generen.',
    ladderTitle: 'Qué hace tu aporte (valores de referencia)',
    ladder: [
      { amount: '$50.000', desc: 'Semillas para la huerta de una familia' },
      { amount: '$200.000', desc: 'Herramientas básicas de trabajo' },
      { amount: '$1.000.000', desc: 'Una familia completa en el fondo rotativo' },
    ],
    cta: 'Quiero apoyar el piloto',
  },
  team: {
    eyebrow: 'Quiénes hacen EcoHaven',
    title: 'Personas con nombre y rostro detrás de cada siembra.',
    intro: 'La fundación es responsabilidad de personas concretas. Aquí presentamos a quienes la dirigen y responden por ella.',
    // TODO: completar nombre, cargo, foto y biografía del fundador o fundadora y de la junta directiva
    people: [
      { name: 'Nombre del fundador o fundadora', role: 'Fundador/a', bio: 'Pendiente: 3 o 4 frases en primera persona sobre por qué creó la fundación.', pending: true, photo: { src: '', alt: 'Retrato del fundador o fundadora', need: 'Retrato con luz natural, de preferencia en campo.' } },
      { name: 'Jhon David Caballero Torres', role: 'Representante legal', bio: '', pending: false, photo: { src: '', alt: 'Retrato de Jhon David Caballero Torres', need: 'Retrato con luz natural.' } },
      { name: 'María Marleny Torres Barrero', role: 'Representante legal suplente', bio: '', pending: false, photo: { src: '', alt: 'Retrato de María Marleny Torres Barrero', need: 'Retrato con luz natural.' } },
    ],
    boardNote: 'Junta directiva: pendiente de nombres y cargos.',
  },
  governance: {
    eyebrow: 'Gobernanza y transparencia',
    title: 'Respaldo jurídico y trazabilidad institucional verificable.',
    subtitle:
      'Operamos como Entidad Sin Ánimo de Lucro (ESAL) en Colombia, con registro mercantil, RUT y registro de beneficiarios finales vigentes. Los estados financieros 2024–2025 están disponibles a solicitud.',
    records: [
      { label: 'Razón social', value: 'Fundación EcoHaven International (EH-I)' },
      { label: 'Identificación tributaria', value: 'NIT 901.856.014-5 (DIAN)' },
      { label: 'Registro mercantil', value: '05-516109-48 · C.C. Bucaramanga' },
      { label: 'Vigilancia y control', value: 'Secretaría Jurídica — Gobernación de Santander' },
      { label: 'Representación legal', value: 'Jhon David Caballero Torres (supl. María Marleny Torres Barrero)' },
      { label: 'Estados financieros', value: '2024 y 2025 · disponibles a solicitud' },
    ],
    docsTitle: 'Documentos públicos',
    // TODO: subir los PDF a /public/documentos/ y escribir aquí su ruta
    docs: [
      { label: 'Certificado de existencia y representación legal', href: '' },
      { label: 'RUT', href: '' },
      { label: 'Estados financieros 2024', href: '' },
      { label: 'Estados financieros 2025', href: '' },
      { label: 'Informe de gestión 2025', href: '' },
      { label: 'Política de tratamiento de datos personales', href: '' },
    ],
  },
  cta: {
    eyebrow: 'Súmate',
    title: 'Dona, compra la cosecha por adelantado o trae a tu empresa como aliada.',
    primary: 'Ver formas de apoyar',
    whatsapp: 'Escribir por WhatsApp',
  },
  support: {
    metaTitle: 'Apoyar',
    metaDescription:
      'Formas de apoyar a la Fundación EcoHaven International: donaciones, preventa de cosecha, alianzas con empresas y voluntariado.',
    eyebrow: 'Apoyar la misión',
    title: 'Cada aporte se convierte en árboles sembrados y familias produciendo.',
    intro:
      'Elige cómo quieres participar. Respondemos personalmente por WhatsApp o correo y te enviamos una constancia de cada donación.',
    ways: [
      {
        title: 'Donación individual',
        desc: 'Transferencia a la cuenta institucional en Bancolombia o por Nequi. Escríbenos y te enviamos los datos de pago y la constancia de tu aporte.',
        cta: 'Pedir datos de pago',
        kind: 'whatsapp',
      },
      {
        title: 'Preventa de cosecha',
        desc: 'Compra por adelantado canastas agroecológicas o café de las familias del Programa Raíces. Pagas hoy, recibes durante la temporada.',
        cta: 'Unirme a la preventa',
        kind: 'whatsapp',
      },
      {
        title: 'Empresas y aliados',
        desc: 'Donaciones en dinero o en especie (semillas, bioinsumos, herramientas), voluntariado corporativo y patrocinio de familias del piloto.',
        cta: 'Escribir al equipo',
        kind: 'email',
      },
      {
        title: 'Voluntariado y alianzas técnicas',
        desc: 'Universidades, profesionales del agro y organizaciones que quieran sumar conocimiento en siembras, viveros y formación.',
        cta: 'Proponer una alianza',
        kind: 'email',
      },
    ],
    trustTitle: 'Transparencia con tu aporte',
    trust: [
      'Cuenta bancaria a nombre de la fundación (NIT 901.856.014-5), nunca de personas naturales.',
      'Constancia de donación firmada por el representante legal.',
      'Estados financieros 2024 y 2025 disponibles a solicitud.',
    ],
    emailSubject: 'Quiero apoyar a EcoHaven',
  },
  footer: {
    aboutTitle: 'Fundación EcoHaven International',
    aboutText:
      'Entidad sin ánimo de lucro constituida el 22 de julio de 2024 en Colombia, dedicada a la protección ambiental, la reforestación con especies nativas, la educación ecológica y la producción agroecológica.',
    linksTitle: 'Navegación',
    links: [
      { label: 'Quiénes somos', href: '/es/nosotros/' },
      { label: 'Proyectos en territorio', href: '/#proyectos' },
      { label: 'Programa Raíces', href: '/#raices' },
      { label: 'Transparencia', href: '/#transparencia' },
      { label: 'Apoyar', href: '/es/donaciones/' },
      { label: 'Contacto', href: '/es/contacto/' },
    ],
    contactTitle: 'Sede y contacto',
    copyright: '© 2026 Fundación EcoHaven International (EH-I) · NIT 901.856.014-5',
  },
};

export type Dict = typeof es;
