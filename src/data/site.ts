export const site = {
  name: 'Lpa-Neo',
  tagline: 'Sociedad de Reanimación Neonatal de Las Palmas',
  description:
    'Lpa-Neo, Sociedad de Reanimación Neonatal de Las Palmas: formación continuada, investigación e intercambio de experiencias entre profesionales sanitarios para mejorar la atención al recién nacido.',
  // Buzón que recibe los mensajes de contacto (se muestra en /contacto).
  email: 'gruporcpneonatallaspalmas@gmail.com',
};

export const developer = { name: 'Aridane Martín', url: 'https://www.aridanemartin.dev' };

export type NavItem = { href: string; label: string; short: string };

export const home = {
  kicker: 'Sociedad de Reanimación Neonatal de Las Palmas',
  title: 'Bienvenidos a Lpa-Neo',
  intro:
    'Es un placer daros la bienvenida a la web de Lpa-Neo, un espacio creado con ilusión y compromiso para reunir a los profesionales sanitarios interesados en la reanimación y estabilización del recién nacido.',
  body: [
    'Nacemos con el propósito de promover la formación continuada, impulsar el conocimiento científico, fomentar la investigación y facilitar el intercambio de experiencias entre profesionales, con un objetivo común: mejorar la atención al recién nacido desde sus primeros instantes de vida.',
    'Creemos firmemente que la formación, el trabajo en equipo y la actualización permanente son fundamentales para afrontar con seguridad y excelencia uno de los momentos más importantes y delicados de la atención sanitaria: el nacimiento.',
    'Queremos que Lpa-Neo sea un punto de encuentro, colaboración y crecimiento, abierto a todos aquellos profesionales que comparten nuestra pasión por la neonatología y nuestro compromiso con los pacientes más pequeños y sus familias.',
    'Os invitamos a formar parte de este proyecto, a participar, aprender y compartir con nosotros.',
  ],
  motto: [
    'Porque cada nacimiento importa.',
    'Porque cada segundo cuenta.',
    'Porque cada vida merece la mejor oportunidad.',
  ],
  closing: '¡Bienvenidos a Lpa-Neo!',
  // PROVISIONAL: foto de grupo generada por IA. Sustitúyala por la foto real del
  // equipo con el mismo nombre en /public/img (o cambie aquí la ruta y la descripción).
  foto: {
    src: '/img/equipo.webp',
    alt: 'El equipo de Lpa-Neo en una sala de reanimación neonatal del hospital.',
    width: 1536,
    height: 1024,
  },
};

// Bloque «Quiénes somos» de la portada. Las dos primeras cifras se cuentan
// solas a partir de Sanity (miembros y ediciones anteriores con fotos); la
// tercera es fija.
export const equipo = {
  kicker: 'Quiénes somos',
  title: 'Un equipo que vive la sala de partos',
  intro:
    'Pediatras y neonatólogos que trabajamos cada día junto al recién nacido y compartimos lo que aprendemos en cada curso.',
  cifraFija: { valor: '1', texto: 'objetivo: el recién nacido' },
};
