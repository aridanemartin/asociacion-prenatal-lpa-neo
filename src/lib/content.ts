import { createClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';
import { projectId, dataset } from '../../sanity/env';
import { cursosEjemplo } from '../data/cursos-ejemplo';
import type { Contacto, Curso, Edicion, Foto, Miembro, Pagina } from './types';

export type { Bloque, BloqueFoto, BloqueTexto, Contacto, Curso, Edicion, Foto, Miembro, Pagina } from './types';

// Todo el contenido se lee del panel de Sanity (en /admin) al compilar la web.
const client = createClient({ projectId, dataset, apiVersion: '2025-01-01', useCdn: false });

const builder = createImageUrlBuilder({ projectId, dataset });

/** Imagen de Sanity tal cual se guarda (con el recorte y el punto de interés que se elijan en el panel). */
type ImagenSanity = { asset: { _ref: string }; crop?: unknown; hotspot?: unknown };

/**
 * Imagen para la vista previa al compartir un enlace (Open Graph): 1200×630 en JPG,
 * que es el tamaño y formato que mejor aceptan WhatsApp, Facebook, LinkedIn y X.
 * Se recorta alrededor del punto de interés elegido en el panel.
 */
const ogImageUrl = (imagen: ImagenSanity) =>
  builder.image(imagen).width(1200).height(630).fit('crop').format('jpg').quality(80).url();

/** Consulta Sanity y da un error claro cuando el panel no responde. */
async function fetchSanity<T>(recurso: string, query: string, params: Record<string, unknown> = {}): Promise<T> {
  try {
    return await client.fetch<T>(query, params);
  } catch (e) {
    throw new Error(`No se pudo leer ${recurso} del panel (Sanity, proyecto ${projectId}): ${(e as Error).message}`);
  }
}

const PHOTO = `{ "url": imagen.asset->url, "alt": descripcion }`;
const PHOTOS = `fotos[defined(imagen.asset)]${PHOTO}`;
// Texto enriquecido con cada foto intercalada resuelta a su URL.
const BODY = `cuerpo[]{
  _type, _key, style, listItem, level, children, markDefs,
  "url": select(_type == "foto" => imagen.asset->url),
  "alt": select(_type == "foto" => descripcion)
}`;

/** Redimensiona la foto en el CDN de Sanity y la sirve en un formato moderno. */
export const imageUrl = (foto: Foto, width = 1200) =>
  foto.url.includes('cdn.sanity.io') ? `${foto.url}?w=${width}&auto=format` : foto.url;

const PAGE = `{
  "id": _id, "slug": slug.current, titulo, resumen,
  "cuerpo": ${BODY},
  "fotos": coalesce(${PHOTOS}, [])
}`;

export async function getPages(): Promise<Pagina[]> {
  return fetchSanity<Pagina[]>(
    'las páginas de la web',
    `*[_type == "pagina" && defined(slug.current)] | order(coalesce(orden, 9999) asc, titulo asc) ${PAGE}`,
  );
}

export async function getPage(slug: string): Promise<Pagina | null> {
  return fetchSanity<Pagina | null>(
    `la página «${slug}»`,
    `*[_type == "pagina" && slug.current == $slug][0] ${PAGE}`,
    { slug },
  );
}

const CURSO = `{
  "id": _id, "slug": slug.current, titulo, resumen, presentacion,
  aprendizajes, modalidad, duracion, metodologia, dirigidoA, acreditacion,
  plazas, precio, fechas, emailInscripcion, enlaceInscripcion, destacado, orden,
  "foto": select(defined(foto.imagen.asset) => foto${PHOTO}),
  "fotos": coalesce(${PHOTOS}, []),
  // Imagen al compartir: la elegida para redes; si no hay, el cartel; si no, la primera foto.
  "imagenCompartir": coalesce(
    select(defined(imagenCompartir.asset) => imagenCompartir{asset, crop, hotspot}),
    select(defined(foto.imagen.asset) => foto.imagen{asset, crop, hotspot}),
    fotos[defined(imagen.asset)][0].imagen{asset, crop, hotspot}
  )
}`;

/** El curso tal como llega de Sanity: la imagen para compartir aún no es una URL. */
type CursoSanity = Omit<Curso, 'imagenCompartir'> & { imagenCompartir?: ImagenSanity | null };

const normalizarCurso = ({ imagenCompartir, ...curso }: CursoSanity): Curso => ({
  ...curso,
  imagenCompartir: imagenCompartir ? ogImageUrl(imagenCompartir) : undefined,
  foto: curso.foto ?? undefined,
  fotos: curso.fotos ?? [],
  aprendizajes: (curso.aprendizajes ?? []).filter(Boolean),
});

export async function getCursos(): Promise<Curso[]> {
  const cursos = await fetchSanity<CursoSanity[]>(
    'los cursos y formaciones',
    `*[_type == "curso" && defined(slug.current)] | order(coalesce(orden, 9999) asc, titulo asc) ${CURSO}`,
  );

  // Mientras no haya cursos publicados se muestra el curso de ejemplo.
  if (cursos.length === 0) return cursosEjemplo;

  return cursos.map(normalizarCurso);
}

/**
 * Cursos activos: los marcados en el panel como «Mostrar en la portada».
 * Se enseñan en la portada y al final de la galería de cada edición pasada.
 */
export const cursosActivos = (cursos: Curso[]) => cursos.filter((curso) => curso.destacado !== false);

export async function getCurso(slug: string): Promise<Curso | null> {
  const curso = await fetchSanity<CursoSanity | null>(
    `el curso «${slug}»`,
    `*[_type == "curso" && slug.current == $slug][0] ${CURSO}`,
    { slug },
  );

  if (curso) return normalizarCurso(curso);
  return cursosEjemplo.find((item) => item.slug === slug) ?? null;
}

/** Ediciones ya celebradas, de la más reciente a la más antigua. */
export async function getEdiciones(): Promise<Edicion[]> {
  const ediciones = await fetchSanity<(Omit<Edicion, 'curso' | 'lugar' | 'resumen'> & {
    curso: Edicion['curso'] | null;
    lugar: string | null;
    resumen: string | null;
  })[]>(
    'las ediciones anteriores',
    `*[_type == "edicion" && defined(slug.current)] | order(fecha desc) {
      "id": _id, "slug": slug.current, titulo, fecha, lugar, resumen,
      "curso": curso->{ titulo, "slug": slug.current },
      "fotos": coalesce(${PHOTOS}, [])
    }`,
  );

  return ediciones.map((edicion) => ({
    ...edicion,
    curso: edicion.curso ?? undefined,
    lugar: edicion.lugar ?? undefined,
    resumen: edicion.resumen ?? undefined,
  }));
}

const MIEMBRO = `{
  "id": _id, "slug": slug.current, nombre, cargo, grupo, resumen, bio, email, doctoralia, linkedin, instagram, twitter, orden,
  "foto": select(defined(foto.imagen.asset) => foto${PHOTO})
}`;

type MiembroSanity = Omit<Miembro, 'slug' | 'resumen' | 'foto'> & {
  slug?: string | null;
  resumen?: string | null;
  foto?: Foto | null;
};

/** Dirección a partir del nombre, para fichas a las que aún no se les generó una. */
const slugify = (texto: string) =>
  texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

/** Resumen de la tarjeta: el escrito en el panel o, si falta, el comienzo de la biografía. */
const resumir = (bio?: string, max = 160) => {
  const texto = (bio ?? '').replace(/\s+/g, ' ').trim();
  if (!texto) return undefined;
  const frase = texto.match(/^.+?[.!?](?=\s|$)/)?.[0] ?? texto;
  if (frase.length <= max) return frase;
  return `${frase.slice(0, max).replace(/\s+\S*$/, '')}…`;
};

export async function getMiembros(): Promise<Miembro[]> {
  const miembros = await fetchSanity<MiembroSanity[]>(
    'los miembros de la asociación',
    `*[_type == "miembro"] | order(coalesce(orden, 9999) asc, nombre asc) ${MIEMBRO}`,
  );

  return miembros.map(({ slug, resumen, foto, ...miembro }) => ({
    ...miembro,
    slug: slug || slugify(miembro.nombre),
    resumen: resumen?.trim() || resumir(miembro.bio),
    foto: foto ?? undefined,
  }));
}

export const getContact = () =>
  fetchSanity<Contacto | null>(
    'los datos de contacto',
    `*[_id == "contacto"][0]{ email, telefono, direccion, horario, doctoralia, linkedin, instagram, twitter, facebook }`,
  );

/** Mantiene los saltos de línea (se usa en los horarios). */
/** Iniciales para el círculo de los miembros sin foto. */
export const iniciales = (nombre: string) =>
  nombre
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte[0]?.toUpperCase() ?? '')
    .join('');

export const splitLines = (text?: string) => (text ?? '').split('\n').map((line) => line.trim()).filter(Boolean);
