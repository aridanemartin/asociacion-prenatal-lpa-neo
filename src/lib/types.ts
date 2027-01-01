export type Foto = {
  url: string;
  alt: string;
};

export type BloqueTexto = {
  _type: 'block';
  _key?: string;
  style?: string;
  listItem?: string;
  level?: number;
  children?: { text?: string; marks?: string[] }[];
};

export type BloqueFoto = {
  _type: 'foto';
  _key?: string;
  url: string;
  alt: string;
};

export type Bloque = BloqueTexto | BloqueFoto;

export type Pagina = {
  id: string;
  slug: string;
  titulo: string;
  resumen?: string;
  cuerpo: Bloque[];
  fotos: Foto[];
};

export type Curso = {
  id: string;
  slug: string;
  titulo: string;
  resumen: string;
  presentacion: string;
  aprendizajes: string[];
  modalidad?: string;
  duracion?: string;
  metodologia?: string;
  dirigidoA?: string;
  acreditacion?: string;
  plazas?: number;
  precio?: string;
  fechas?: string;
  emailInscripcion?: string;
  enlaceInscripcion?: string;
  foto?: Foto;
  fotos: Foto[];
  /** URL de la imagen para la vista previa al compartir el enlace (1200×630). */
  imagenCompartir?: string;
  destacado?: boolean;
  orden?: number;
};

export type Edicion = {
  id: string;
  /** Dirección de su galería: /ediciones/<slug>. */
  slug: string;
  titulo: string;
  /** Fecha ISO (2026-11-14). */
  fecha: string;
  lugar?: string;
  resumen?: string;
  curso?: { titulo: string; slug: string };
  fotos: Foto[];
};

export type Miembro = {
  id: string;
  nombre: string;
  /** Dirección de su página: /miembros/<slug>. */
  slug: string;
  cargo?: string;
  grupo?: string;
  /** Frase para la tarjeta (la del panel o el comienzo de la biografía). */
  resumen?: string;
  bio?: string;
  email?: string;
  doctoralia?: string;
  linkedin?: string;
  instagram?: string;
  twitter?: string;
  foto?: Foto;
  orden?: number;
};

export type Contacto = {
  email?: string;
  telefono?: string;
  direccion?: string;
  horario?: string;
  doctoralia?: string;
  linkedin?: string;
  instagram?: string;
  twitter?: string;
  facebook?: string;
};
