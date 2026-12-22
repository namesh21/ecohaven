// Contenido en español. Lo marcado con TODO lo debe confirmar o enviar la fundación antes de publicar.
// Para poner una foto: copiarla en /public/fotos/ y escribir su ruta en `src`, por ejemplo '/fotos/orito-1.jpg'.
import type { HomeContent, Page, Photo, UiStrings } from './types';
import { org } from './org';

const foto = (alt: string, need: string): Photo => ({ src: '', alt, need });

export const ui: UiStrings = {
  photoPending: 'Foto pendiente',
  docPending: 'Disponible pronto',
  download: 'Descargar PDF',
  home: 'Inicio',
  menu: 'Menú',
  skip: 'Saltar al contenido',
  readMore: 'Ver más',
  allProjects: 'Ver todas las acciones',
  switchLabel: 'EN',
  switchName: 'English',
  footerAbout: 'Entidad sin ánimo de lucro constituida el 22 de julio de 2024 en Colombia. Reforestación con especies nativas, educación ambiental y producción agroecológica con comunidades rurales.',
  footerNav: 'Explora',
  footerContact: 'Sede y contacto',
  footerLegal: 'Información legal',
  sitemap: 'Mapa del sitio',
  whatsapp: 'WhatsApp',
  email: 'Correo',
  address: 'Dirección',
  pendingPerson: 'Pendiente',
  creditPrefix: 'Foto',
};

export const home: HomeContent = {
  seoTitle: 'Fundación EcoHaven International: restauración y agroecología en Santander',
  description: 'Fundación colombiana sin ánimo de lucro (NIT 901.856.014-5). Reforestamos con especies nativas y acompañamos a familias campesinas de Santander a producir con agroecología.',
  hero: {
    eyebrow: 'Fundación colombiana · NIT 901.856.014-5',
    h1: 'En Santander hay familias con tierra y sin con qué sembrar.',
    lead: 'Con el Programa Raíces entregamos semillas, herramientas y acompañamiento, y cada familia devuelve el apoyo después de la cosecha para que llegue a la siguiente.',
    action: { label: 'Apadrina una familia', to: 'sponsor' },
    photo: foto('Familia campesina sembrando en una finca de Santander', 'Portada: una familia o el fundador trabajando en una finca de Santander. Horizontal, luz natural.'),
  },
  metrics: [
    { value: '1.700', label: 'árboles nativos sembrados', source: 'Orito, Putumayo · oct 2025' },
    { value: '1.000', label: 'semillas de roble donadas', source: 'Neiva, Huila · oct 2025' },
    { value: '3', label: 'departamentos con acciones', source: 'Santander, Putumayo y Huila' },
  ],
  programs: { title: 'Qué hacemos', intro: 'Tres programas, cada uno con su página, sus metas y sus resultados.', items: ['raices', 'reforestation', 'education'] },
  regions: { title: 'Dónde trabajamos', intro: 'Sede en Floridablanca y acciones documentadas en tres departamentos.', items: ['santander', 'putumayo', 'huila'] },
  field: { title: 'Desde el territorio', intro: 'Cada acción tiene fecha, lugar y el oficio que la respalda.', all: { label: 'Ver todas las acciones', to: 'projects' } },
  support: {
    title: 'Tu aporte va a una cuenta a nombre de la fundación.',
    text: 'Nunca a cuentas personales. Cada donación recibe una constancia firmada por el representante legal.',
    action: { label: 'Apoya', to: 'support' },
    second: { label: 'Ver transparencia', to: 'transparency' },
  },
};

export const pages: Page[] = [
  {
    key: 'about', navLabel: 'Quiénes somos',
    seoTitle: 'Quiénes somos | Fundación EcoHaven International',
    description: 'Fundación sin ánimo de lucro de Floridablanca, Santander, constituida en 2024. Restauración ecológica, educación ambiental y agroecología con comunidades rurales.',
    eyebrow: 'Quiénes somos',
    h1: 'Una fundación de Santander que siembra con las familias del campo.',
    lead: 'EcoHaven International nació en 2024 en Floridablanca para unir dos cosas que casi siempre van separadas: cuidar la tierra y que la tierra dé de comer a quien la trabaja.',
    hero: foto('Paisaje rural de Santander', 'Paisaje de las fincas del piloto en Santander, con personas trabajando.'),
    blocks: [
      { kind: 'prose', title: 'Por qué existimos', paragraphs: [
        'En zonas rurales de Colombia hay familias con tierra y ganas de producir, pero sin dinero para semillas, herramientas ni el tiempo que tarda una primera cosecha. Al mismo tiempo, hay suelos degradados que necesitan especies nativas para recuperarse.',
        'La fundación trabaja en esos dos frentes: reforestación con especies nativas y producción agroecológica que genere ingresos a las familias.',
        // TODO: historia del fundador en primera persona (3 o 4 frases)
      ] },
      { kind: 'facts', title: 'La fundación en datos', items: [
        { label: 'Constitución', value: '22 de julio de 2024' },
        { label: 'Sede', value: 'Floridablanca, Santander' },
        { label: 'NIT', value: org.nit },
        { label: 'Registro', value: `${org.registry} · ${org.registryChamber}` },
      ] },
      { kind: 'cards', title: 'Conoce más', items: [
        { title: 'Equipo y gobierno', text: 'Quién dirige la fundación y responde por ella.', to: 'team' },
        { title: 'Transparencia', text: 'Datos legales, documentos y cómo usamos cada aporte.', to: 'transparency' },
        { title: 'Qué hacemos', text: 'Programa Raíces, reforestación nativa y educación ambiental.', to: 'programs' },
      ] },
    ],
  },
  {
    key: 'team', parent: 'about', navLabel: 'Equipo y gobierno',
    seoTitle: 'Equipo y junta directiva | Fundación EcoHaven International',
    description: 'Las personas que dirigen la Fundación EcoHaven International y responden por ella: fundador, representación legal y junta directiva.',
    eyebrow: 'Equipo y gobierno',
    h1: 'Personas con nombre y rostro detrás de cada siembra.',
    lead: 'La fundación es responsabilidad de personas concretas. Aquí presentamos a quienes la dirigen y responden legalmente por ella.',
    hero: foto('Equipo de la fundación en campo', 'Foto del equipo junto, en campo.'),
    blocks: [
      { kind: 'people', items: [
        // TODO: nombre, cargo, foto y biografía del fundador o fundadora
        { name: 'Nombre del fundador o fundadora', role: 'Fundador/a', bio: 'Pendiente: 3 o 4 frases en primera persona sobre por qué creó la fundación.', pending: true, photo: foto('Retrato del fundador o fundadora', 'Retrato con luz natural, de preferencia en campo.') },
        { name: org.legalRep, role: 'Representante legal', photo: foto(`Retrato de ${org.legalRep}`, 'Retrato con luz natural.') },
        { name: org.deputyRep, role: 'Representante legal suplente', photo: foto(`Retrato de ${org.deputyRep}`, 'Retrato con luz natural.') },
      ], note: 'Junta directiva: pendiente de nombres y cargos.' },
    ],
  },
  {
    key: 'programs', navLabel: 'Qué hacemos',
    seoTitle: 'Qué hacemos: agroecología, reforestación y educación ambiental | EcoHaven',
    description: 'Los programas de la Fundación EcoHaven International: Programa Raíces de agroecología, reforestación con especies nativas y educación ambiental.',
    eyebrow: 'Qué hacemos',
    h1: 'Restaurar la tierra y que la tierra dé ingresos.',
    lead: 'Cada programa tiene su página, con lo que hacemos, dónde, con quién y qué resultados se han documentado.',
    hero: foto('Plántulas nativas en un vivero', 'Plántulas o semillas nativas, de cerca.'),
    blocks: [
      { kind: 'cards', tall: true, items: [
        { title: 'Programa Raíces', text: 'Agroecología con familias campesinas de Santander. Piloto en preparación.', to: 'raices', photo: foto('Huerta agroecológica', 'Huerta o cultivo de una familia del piloto.') },
        { title: 'Reforestación nativa', text: 'Siembra de especies nativas en áreas degradadas, con aliados institucionales.', to: 'reforestation', photo: foto('Siembra de árboles nativos', 'Personas sembrando árboles nativos.') },
        { title: 'Educación ambiental', text: 'Formación en cuidado del agua, residuos y prácticas productivas.', to: 'education', photo: foto('Capacitación ambiental', 'Una capacitación real con fecha y lugar.') },
      ] },
    ],
  },
  {
    key: 'raices', parent: 'programs', navLabel: 'Programa Raíces',
    seoTitle: 'Programa Raíces: agroecología con familias campesinas en Santander',
    description: 'Piloto agroecológico de la Fundación EcoHaven en Santander: fondo rotativo de semillas y herramientas, preventa de cosecha y formación. Meta: 10 familias en 12 meses.',
    eyebrow: 'Programa Raíces · piloto en preparación',
    h1: 'Tierra hay. Lo que falta es con qué sembrar.',
    lead: 'En zonas rurales de Santander hay familias con tierra y ganas de producir, pero sin dinero para semillas, herramientas ni el tiempo que tarda una primera cosecha. Raíces es nuestro piloto para cambiar eso.',
    hero: foto('Familia del Programa Raíces en su finca', 'Una familia en su finca, de cuerpo entero, con el cultivo detrás.'),
    blocks: [
      { kind: 'steps', title: 'Cómo funciona', items: [
        { title: 'Fondo rotativo de insumos', text: 'Entregamos semillas, plántulas y herramientas. Cada familia devuelve su valor en producto o dinero después de la cosecha, y ese retorno financia a la siguiente familia.' },
        { title: 'Preventa de cosecha', text: 'Consumidores, restaurantes y cafés pagan por adelantado canastas y café. El dinero llega cuando más se necesita: al momento de sembrar.' },
        { title: 'Formación y acompañamiento', text: 'Agroecología, abonos orgánicos y comercialización, con aliados técnicos y educativos, para producir sin depender de insumos caros.' },
      ] },
      { kind: 'facts', title: 'Meta del piloto', items: [
        { label: 'Familias', value: '10' },
        { label: 'Plazo', value: '12 meses' },
        { label: 'Lugar', value: 'Santander' }, // TODO: municipio de las fincas
        { label: 'Estado', value: 'En preparación' },
      ] },
      { kind: 'notice', text: 'Es una meta, no un resultado. Publicaremos aquí los avances de cada familia a medida que ocurran.' },
      // TODO: confirmar valores de referencia con la fundación
      { kind: 'ladder', title: 'Qué hace tu aporte (valores de referencia en pesos)', items: [
        { amount: '$50.000', text: 'Semillas para la huerta de una familia' },
        { amount: '$200.000', text: 'Herramientas básicas de trabajo' },
        { amount: '$1.000.000', text: 'Una familia completa en el fondo rotativo' },
      ] },
      { kind: 'cta', title: 'Apadrina una familia del piloto', text: 'Recibes noticias y fotos de la familia durante la temporada.', action: { label: 'Apadrina una familia', to: 'sponsor' } },
    ],
  },
  {
    key: 'reforestation', parent: 'programs', navLabel: 'Reforestación nativa',
    seoTitle: 'Reforestación con especies nativas en Colombia | Fundación EcoHaven',
    description: 'Siembra de árboles nativos en áreas degradadas de Putumayo y Huila con acompañamiento técnico, manejo de suelos y aliados institucionales.',
    eyebrow: 'Reforestación nativa',
    h1: 'Especies nativas para recuperar suelos degradados.',
    lead: 'Seleccionamos especies del lugar, preparamos el suelo y sembramos con la comunidad y con instituciones públicas. Cada acción queda documentada.',
    hero: foto('Árboles nativos recién sembrados', 'Jornada de siembra: personas, plántulas y terreno.'),
    blocks: [
      { kind: 'steps', title: 'Cómo lo hacemos', items: [
        { title: 'Selección técnica de especies', text: 'Especies nativas adaptadas a cada zona, como abarco, guácimo y chaparro en Orito.' },
        { title: 'Manejo de suelos', text: 'Preparación del terreno para que las plántulas sobrevivan los primeros meses.' },
        { title: 'Trabajo con la comunidad', text: 'Capacitación a quienes viven en la zona, que son quienes cuidan lo sembrado.' },
      ] },
      { kind: 'projects', title: 'Acciones documentadas', only: ['projectOrito', 'projectNeiva'] },
    ],
  },
  {
    key: 'education', parent: 'programs', navLabel: 'Educación ambiental',
    seoTitle: 'Educación ambiental en Santander | Fundación EcoHaven International',
    description: 'Formación en conservación de fuentes hídricas, manejo de residuos y prácticas productivas compatibles con la biodiversidad local.',
    eyebrow: 'Educación ambiental',
    h1: 'Formación para cuidar el agua, el suelo y lo que se produce.',
    lead: 'La educación ambiental es parte del objeto social de la fundación: conservación de fuentes hídricas, manejo de residuos y prácticas productivas compatibles con la biodiversidad local.',
    hero: foto('Capacitación ambiental con la comunidad', 'Una capacitación real con fecha y lugar.'),
    blocks: [
      { kind: 'cards', title: 'Temas de formación', items: [
        { title: 'Fuentes hídricas', text: 'Cómo proteger nacimientos y quebradas en las fincas.' },
        { title: 'Residuos', text: 'Separación y aprovechamiento de residuos en el campo.' },
        { title: 'Producción y biodiversidad', text: 'Prácticas productivas que conviven con el bosque y el suelo.' },
      ] },
      // TODO: publicar aquí las capacitaciones realizadas, con fecha, lugar y fotos
      { kind: 'notice', text: 'Pronto publicaremos aquí cada capacitación realizada, con fecha, lugar y participantes.' },
    ],
  },
  {
    key: 'regions', navLabel: 'Dónde trabajamos',
    seoTitle: 'Dónde trabajamos: Santander, Putumayo y Huila | Fundación EcoHaven',
    description: 'Territorios donde trabaja la Fundación EcoHaven International: sede y piloto agroecológico en Santander, reforestación en Putumayo y viveros en Huila.',
    eyebrow: 'Dónde trabajamos',
    h1: 'Santander, Putumayo y Huila.',
    lead: 'La sede está en Floridablanca. El piloto agroecológico es en Santander, y hay acciones de reforestación documentadas en Putumayo y Huila.',
    hero: foto('Montañas de Santander', 'Paisaje de Santander.'),
    blocks: [
      { kind: 'cards', tall: true, items: [
        { title: 'Santander', text: 'Sede de la fundación y fincas del Programa Raíces.', to: 'santander', photo: foto('Finca en Santander', 'Finca del piloto en Santander.') },
        { title: 'Putumayo', text: '1.700 árboles nativos sembrados en Vereda Tesalia, Orito.', to: 'putumayo', photo: foto('Siembra en Orito, Putumayo', 'Siembra en Orito, octubre de 2025.') },
        { title: 'Huila', text: 'Cerca de 1.000 semillas de roble para viveros en Neiva.', to: 'huila', photo: foto('Semillas de roble en Neiva', 'Semillas o vivero en Neiva.') },
      ] },
    ],
  },
  {
    key: 'santander', parent: 'regions', navLabel: 'Santander',
    seoTitle: 'Fundación ambiental en Santander: agroecología en Floridablanca y fincas rurales',
    description: 'La Fundación EcoHaven International tiene sede en Floridablanca, Santander, donde prepara el Programa Raíces con familias campesinas.',
    eyebrow: 'Territorios · Santander',
    h1: 'Santander: la sede y el piloto agroecológico.',
    lead: 'Desde Floridablanca coordinamos el Programa Raíces con familias campesinas que tienen tierra y quieren producir con agroecología.',
    hero: foto('Fincas del piloto en Santander', 'Vista de las fincas del piloto.'),
    blocks: [
      { kind: 'facts', items: [
        { label: 'Sede', value: 'Floridablanca' },
        { label: 'Fincas del piloto', value: 'Municipio por confirmar' }, // TODO: municipio
        { label: 'Programa', value: 'Programa Raíces' },
        { label: 'Supervisión', value: 'Gobernación de Santander' },
      ] },
      { kind: 'cards', title: 'En este territorio', items: [
        { title: 'Programa Raíces', text: 'Fondo rotativo, preventa de cosecha y formación para 10 familias.', to: 'raices' },
        { title: 'Educación ambiental', text: 'Formación en agua, residuos y producción.', to: 'education' },
      ] },
    ],
  },
  {
    key: 'putumayo', parent: 'regions', navLabel: 'Putumayo',
    seoTitle: 'Reforestación en Orito, Putumayo | Fundación EcoHaven International',
    description: 'Siembra de 1.700 árboles nativos en Vereda Tesalia, Orito (Putumayo), en octubre de 2025, con el Batallón de Desminado Humanitario N.º 5.',
    eyebrow: 'Territorios · Putumayo',
    h1: 'Putumayo: 1.700 árboles nativos en Orito.',
    lead: 'En octubre de 2025 acompañamos la siembra en áreas degradadas de Vereda Tesalia, en articulación con el Batallón de Desminado Humanitario N.º 5.',
    hero: foto('Siembra en Vereda Tesalia, Orito', 'Jornada de siembra en Orito, 21 y 22 de octubre de 2025.'),
    blocks: [{ kind: 'projects', title: 'Acciones en Putumayo', only: ['projectOrito'] }],
  },
  {
    key: 'huila', parent: 'regions', navLabel: 'Huila',
    seoTitle: 'Viveros y semillas nativas en Neiva, Huila | Fundación EcoHaven',
    description: 'Donación de cerca de 1.000 semillas nativas de roble a viveros ambientales en Neiva (Huila), en octubre de 2025.',
    eyebrow: 'Territorios · Huila',
    h1: 'Huila: semillas de roble para viveros en Neiva.',
    lead: 'En octubre de 2025 entregamos material vegetal nativo para viveros que recuperan zonas intervenidas por el desminado humanitario.',
    hero: foto('Semillas de roble en Neiva', 'Entrega de semillas en Neiva, 10 de octubre de 2025.'),
    blocks: [{ kind: 'projects', title: 'Acciones en Huila', only: ['projectNeiva'] }],
  },
  {
    key: 'projects', navLabel: 'Acciones',
    seoTitle: 'Acciones en territorio | Fundación EcoHaven International',
    description: 'Acciones documentadas de la Fundación EcoHaven International, con fecha, lugar, aliados y el oficio que las respalda.',
    eyebrow: 'Acciones en territorio',
    h1: 'Lo que ya hicimos, con fecha y respaldo.',
    lead: 'Cada acción tiene su página con lugar, fecha, especies, aliados y el número de radicado del oficio que la confirma.',
    hero: foto('Jornada de siembra', 'Foto de una jornada de siembra.'),
    blocks: [{ kind: 'projects' }],
  },
  {
    key: 'projectOrito', parent: 'projects', navLabel: 'Siembra en Orito',
    date: '2025-10-21', dateLabel: '21 y 22 de octubre de 2025', place: 'Vereda Tesalia, Orito (Putumayo)',
    seoTitle: 'Siembra de 1.700 árboles nativos en Orito, Putumayo (2025)',
    description: 'El 21 y 22 de octubre de 2025 la Fundación EcoHaven acompañó la siembra de 1.700 árboles nativos en Vereda Tesalia, Orito, con el Batallón de Desminado Humanitario N.º 5.',
    eyebrow: 'Reforestación · Putumayo',
    h1: 'Siembra de 1.700 árboles nativos en áreas degradadas de Orito.',
    lead: 'Acompañamiento técnico en selección de especies, manejo de suelos y capacitación comunitaria, en articulación con el Batallón de Desminado Humanitario N.º 5.',
    hero: foto('Siembra de árboles nativos en Orito', 'Jornada del 21 y 22 de octubre de 2025: personas sembrando.'),
    blocks: [
      { kind: 'facts', title: 'Ficha de la acción', items: [
        { label: 'Fecha', value: '21 y 22 de octubre de 2025' },
        { label: 'Lugar', value: 'Vereda Tesalia, Orito, Putumayo' },
        { label: 'Árboles', value: '1.700 nativos' },
        { label: 'Especies', value: 'Abarco, guácimo, chaparro, mango y papaya' },
        { label: 'Aliado', value: 'Batallón de Desminado Humanitario N.º 5' },
        { label: 'Respaldo', value: 'Oficio BIDEH5, radicado 2025870033468773' },
      ] },
      { kind: 'cta', title: 'Más siembras como esta necesitan apoyo', action: { label: 'Apoya', to: 'support' } },
    ],
  },
  {
    key: 'projectNeiva', parent: 'projects', navLabel: 'Semillas en Neiva',
    date: '2025-10-10', dateLabel: '10 de octubre de 2025', place: 'Cantón Militar Tenerife, Neiva (Huila)',
    seoTitle: 'Donación de 1.000 semillas de roble para viveros en Neiva, Huila (2025)',
    description: 'El 10 de octubre de 2025 la Fundación EcoHaven donó cerca de 1.000 semillas nativas de roble a viveros ambientales en Neiva para recuperar zonas intervenidas por el desminado humanitario.',
    eyebrow: 'Viveros · Huila',
    h1: 'Cerca de 1.000 semillas nativas de roble para viveros en Neiva.',
    lead: 'Entrega de material vegetal nativo para fortalecer viveros ambientales destinados a recuperar zonas intervenidas por el desminado humanitario.',
    hero: foto('Semillas nativas de roble', 'Entrega de semillas del 10 de octubre de 2025.'),
    blocks: [
      { kind: 'facts', title: 'Ficha de la acción', items: [
        { label: 'Fecha', value: '10 de octubre de 2025' },
        { label: 'Lugar', value: 'Cantón Militar Tenerife, Neiva, Huila' },
        { label: 'Material', value: 'Cerca de 1.000 semillas nativas de roble' },
        { label: 'Destino', value: 'Viveros ambientales' },
        { label: 'Respaldo', value: 'Oficio BIDEH5, radicado 2025870033153043' },
      ] },
      { kind: 'cta', title: 'Ayúdanos a llevar más semillas nativas', action: { label: 'Apoya', to: 'support' } },
    ],
  },
  {
    key: 'news', navLabel: 'Noticias', noindex: true,
    seoTitle: 'Noticias | Fundación EcoHaven International',
    description: 'Novedades de la Fundación EcoHaven International desde el territorio.',
    eyebrow: 'Noticias',
    h1: 'Bitácora de campo.',
    lead: 'Actualizaciones cortas, con fecha y foto, de lo que pasa en cada programa y territorio.',
    hero: foto('Trabajo en campo', 'Cualquier foto reciente de trabajo en campo.'),
    blocks: [
      { kind: 'notice', text: 'Las primeras noticias se publican en enero. Mientras tanto, estas son las acciones más recientes.' },
      { kind: 'projects' },
    ],
  },
  {
    key: 'transparency', navLabel: 'Transparencia',
    seoTitle: 'Transparencia: datos legales y documentos | Fundación EcoHaven International',
    description: `NIT ${org.nit}, matrícula ${org.registry} de la ${org.registryChamber}, vigilancia de la Gobernación de Santander, representación legal y documentos públicos de la fundación.`,
    eyebrow: 'Transparencia',
    h1: 'Datos legales y documentos que puedes verificar.',
    lead: 'Operamos como Entidad Sin Ánimo de Lucro en Colombia, con registro mercantil, RUT y registro de beneficiarios finales vigentes.',
    hero: foto('Equipo de la fundación', 'Foto del equipo o de la sede.'),
    blocks: [
      { kind: 'facts', title: 'Datos legales', items: [
        { label: 'Razón social', value: `${org.name} (${org.acronym})` },
        { label: 'NIT', value: `${org.nit} (DIAN)` },
        { label: 'Registro mercantil', value: `${org.registry} · ${org.registryChamber}` },
        { label: 'Vigilancia y control', value: 'Secretaría Jurídica, Gobernación de Santander' },
        { label: 'Representante legal', value: org.legalRep },
        { label: 'Suplente', value: org.deputyRep },
      ] },
      // TODO: subir los PDF a /public/documentos/ y escribir su ruta en href
      { kind: 'docs', title: 'Documentos públicos', items: [
        { label: 'Certificado de existencia y representación legal' },
        { label: 'RUT' },
        { label: 'Estados financieros 2024' },
        { label: 'Estados financieros 2025' },
        { label: 'Informe de gestión 2025' },
        { label: 'Política de tratamiento de datos personales' },
      ] },
      { kind: 'checks', title: 'Cómo usamos tu aporte', items: [
        `Cuenta bancaria a nombre de la fundación (NIT ${org.nit}), nunca de personas naturales.`,
        'Constancia de donación firmada por el representante legal.',
        'Los estados financieros de cada año se publican en esta página.',
      ] },
    ],
  },
  {
    key: 'support', navLabel: 'Apoya',
    seoTitle: 'Dona a la Fundación EcoHaven International',
    description: 'Formas de apoyar a la Fundación EcoHaven International: donación, apadrinar una familia del Programa Raíces, preventa de cosecha, empresas y voluntariado.',
    eyebrow: 'Apoya',
    h1: 'Cada aporte se convierte en árboles sembrados y familias produciendo.',
    lead: 'Elige cómo quieres participar. Respondemos personalmente por WhatsApp o correo y enviamos una constancia de cada donación.',
    hero: foto('Familia sembrando', 'Una familia sembrando, mirando a la cámara.'),
    blocks: [
      { kind: 'ways', items: [
        { title: 'Apadrina una familia', text: 'Acompaña a una familia del Programa Raíces durante una temporada completa.', action: { label: 'Conocer cómo', to: 'sponsor' } },
        { title: 'Donación', text: 'Transferencia a la cuenta institucional en Bancolombia o por Nequi. Te enviamos los datos y la constancia.', action: { label: 'Pedir datos de pago', channel: 'whatsapp' } },
        { title: 'Preventa de cosecha', text: 'Compra por adelantado canastas o café de las familias del Programa Raíces.', action: { label: 'Unirme a la preventa', channel: 'whatsapp' } },
        { title: 'Empresas y aliados', text: 'Donaciones en dinero o en especie, voluntariado corporativo y patrocinio de familias.', action: { label: 'Ver opciones', to: 'companies' } },
      ] },
      { kind: 'checks', title: 'Transparencia con tu aporte', items: [
        `Cuenta a nombre de la fundación (NIT ${org.nit}).`,
        'Constancia de cada donación.',
        'Documentos y estados financieros en la página de Transparencia.',
      ] },
    ],
  },
  {
    key: 'sponsor', parent: 'support', navLabel: 'Apadrina una familia',
    seoTitle: 'Apadrina una familia del Programa Raíces | Fundación EcoHaven',
    description: 'Apadrina a una familia campesina de Santander en el Programa Raíces: semillas, herramientas y acompañamiento durante una temporada, con noticias y fotos de la cosecha.',
    eyebrow: 'Apadrina una familia',
    h1: 'Acompaña a una familia desde la siembra hasta la cosecha.',
    lead: 'Tu aporte cubre semillas, herramientas y acompañamiento de una familia del Programa Raíces. Durante la temporada recibes noticias y fotos de su finca.',
    hero: foto('Familia del Programa Raíces', 'Retrato de una familia del piloto en su finca.'),
    blocks: [
      { kind: 'steps', title: 'Qué pasa con tu aporte', items: [
        { title: 'La familia recibe insumos', text: 'Semillas, plántulas y herramientas del fondo rotativo.' },
        { title: 'Siembra con acompañamiento', text: 'Formación en agroecología y abonos orgánicos.' },
        { title: 'Cosecha y retorno', text: 'La familia devuelve el valor después de la cosecha y el fondo apoya a la siguiente familia.' },
      ] },
      // TODO: confirmar valores de referencia con la fundación
      { kind: 'ladder', title: 'Valores de referencia en pesos', items: [
        { amount: '$50.000', text: 'Semillas para la huerta de una familia' },
        { amount: '$200.000', text: 'Herramientas básicas de trabajo' },
        { amount: '$1.000.000', text: 'Una familia completa en el fondo rotativo' },
      ] },
      { kind: 'cta', title: 'Escríbenos y te contamos cómo apadrinar', action: { label: 'Apadrinar por WhatsApp', channel: 'whatsapp' } },
    ],
  },
  {
    key: 'companies', parent: 'support', navLabel: 'Empresas',
    seoTitle: 'Alianzas con empresas | Fundación EcoHaven International',
    description: 'Cómo pueden aliarse las empresas con la Fundación EcoHaven: patrocinio de familias, donaciones en especie, preventa de cosecha y voluntariado corporativo.',
    eyebrow: 'Empresas y aliados',
    h1: 'Tu empresa puede patrocinar familias y siembras con nombre propio.',
    lead: 'Trabajamos con empresas que quieren apoyar la producción rural y la restauración en Colombia con resultados que se pueden mostrar.',
    hero: foto('Voluntariado en campo', 'Grupo de voluntarios en una jornada de siembra.'),
    blocks: [
      { kind: 'cards', items: [
        { title: 'Patrocinio de familias', text: 'Tu empresa financia una o varias familias del Programa Raíces y recibe el seguimiento de cada una.' },
        { title: 'Donación en especie', text: 'Semillas, bioinsumos y herramientas para el fondo rotativo.' },
        { title: 'Preventa corporativa', text: 'Canastas y café de las familias para tus equipos o clientes.' },
        { title: 'Voluntariado corporativo', text: 'Jornadas de siembra y trabajo en finca con tu equipo.' },
      ] },
      { kind: 'cta', title: 'Conversemos sobre una alianza', action: { label: 'Escribir al equipo', channel: 'email' } },
    ],
  },
  {
    key: 'contact', navLabel: 'Contacto',
    seoTitle: 'Contacto | Fundación EcoHaven International',
    description: `Contacta a la Fundación EcoHaven International en Floridablanca, Santander: WhatsApp ${org.phone}, correo y dirección.`,
    eyebrow: 'Contacto',
    h1: 'Hablemos.',
    lead: 'Para donar, apadrinar, proponer una alianza o ser voluntario, escríbenos. Respondemos personalmente.',
    hero: foto('Sede de la fundación', 'Foto de la sede o del equipo.'),
    blocks: [{ kind: 'contact' }],
  },
  {
    key: 'faq', navLabel: 'Preguntas frecuentes',
    seoTitle: 'Preguntas frecuentes sobre donaciones | Fundación EcoHaven International',
    description: 'Respuestas sobre cómo donar a la Fundación EcoHaven, a nombre de quién está la cuenta, constancias, voluntariado y dónde trabajamos.',
    eyebrow: 'Preguntas frecuentes',
    h1: 'Lo que más nos preguntan.',
    lead: 'Si tu pregunta no está aquí, escríbenos por WhatsApp o correo.',
    hero: foto('Trabajo en campo', 'Cualquier foto de trabajo en campo.'),
    blocks: [
      { kind: 'faq', items: [
        { q: '¿La fundación está registrada legalmente?', a: `Sí. Es una Entidad Sin Ánimo de Lucro con NIT ${org.nit} y matrícula ${org.registry} de la ${org.registryChamber}, vigilada por la Gobernación de Santander.` },
        { q: '¿A nombre de quién está la cuenta para donar?', a: 'A nombre de la fundación, en Bancolombia, y también recibimos por Nequi. Nunca pedimos donaciones a cuentas personales.' },
        { q: '¿Recibo constancia de mi donación?', a: 'Sí. Cada donación recibe una constancia firmada por el representante legal.' },
        { q: '¿Puedo donar desde fuera de Colombia?', a: 'Sí. Escríbenos y te indicamos la forma más sencilla según tu país.' },
        { q: '¿Cómo puedo ser voluntario?', a: 'Escríbenos contando qué sabes hacer y en qué zona estás. Buscamos apoyo en siembras, viveros y formación.' },
        { q: '¿Dónde trabaja la fundación?', a: 'La sede está en Floridablanca, Santander. Hay acciones documentadas en Putumayo y Huila.' },
      ] },
    ],
  },
  {
    key: 'privacy', navLabel: 'Política de datos', noindex: true,
    seoTitle: 'Política de tratamiento de datos personales | Fundación EcoHaven',
    description: 'Política de tratamiento de datos personales de la Fundación EcoHaven International.',
    eyebrow: 'Información legal',
    h1: 'Política de tratamiento de datos personales.',
    lead: 'Cómo recogemos, usamos y protegemos los datos de donantes, voluntarios y personas que nos contactan.',
    hero: foto('Sede de la fundación', 'Opcional en esta página.'),
    // TODO: texto de la política aprobado por la fundación (Ley 1581 de 2012)
    blocks: [{ kind: 'notice', text: 'Texto en preparación. Para consultas sobre tus datos, escríbenos al correo de la fundación.' }],
  },
];
