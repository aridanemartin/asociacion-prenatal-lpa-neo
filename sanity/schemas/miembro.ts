import {defineField, defineType} from 'sanity'

// Una persona que forma parte de la asociación. Se añaden o se quitan
// desde el panel: crear una ficha para añadir, borrarla para quitar.
// Cada miembro tiene su propia página en /miembros/<dirección>.
export const miembro = defineType({
  name: 'miembro',
  title: 'Miembro de la asociación',
  type: 'document',
  fields: [
    defineField({
      name: 'nombre',
      title: 'Nombre y apellidos',
      type: 'string',
      validation: (r) => r.required().max(80).error('Escriba el nombre (máximo 80 letras).'),
    }),
    defineField({
      name: 'slug',
      title: 'Dirección de su página',
      type: 'slug',
      description: 'Pulse «Generar» para crearla a partir del nombre. No la cambie una vez publicada.',
      options: {source: 'nombre', maxLength: 90},
      validation: (r) => r.required().error('Pulse «Generar» para crear la dirección.'),
    }),
    defineField({
      name: 'cargo',
      title: 'Cargo o papel (opcional)',
      type: 'string',
      description: 'Por ejemplo: «Presidenta», «Matrona» o «Voluntaria».',
      validation: (r) => r.max(60).error('El cargo no puede pasar de 60 letras.'),
    }),
    defineField({
      name: 'grupo',
      title: 'Grupo dentro de la asociación (opcional)',
      type: 'string',
      options: {
        layout: 'radio',
        list: [
          {title: 'Junta directiva', value: 'Junta directiva'},
          {title: 'Equipo técnico', value: 'Equipo técnico'},
          {title: 'Voluntariado', value: 'Voluntariado'},
          {title: 'Socio o socia', value: 'Socio o socia'},
        ],
      },
      description: 'Ayuda a ordenar visualmente la lista de miembros en la web.',
    }),
    defineField({
      name: 'resumen',
      title: 'Resumen para la tarjeta (opcional)',
      type: 'text',
      rows: 2,
      description:
        'Una frase que la presente en la lista de miembros. Si lo deja vacío, se usa el comienzo de la biografía.',
      validation: (r) => r.max(180).error('El resumen no puede pasar de 180 letras.'),
    }),
    defineField({
      name: 'bio',
      title: 'Biografía (opcional)',
      type: 'text',
      rows: 10,
      description:
        'Su trayectoria y su papel en la asociación. Se muestra completa en su página. Deje una línea en blanco para empezar un párrafo nuevo.',
      validation: (r) => r.max(2000).error('La biografía no puede pasar de 2000 letras.'),
    }),
    defineField({
      name: 'foto',
      title: 'Foto (opcional)',
      type: 'foto',
      description: 'Retrato o foto de la persona. Si no tiene, puede dejarlo vacío.',
    }),
    defineField({
      name: 'email',
      title: 'Correo de contacto (opcional)',
      type: 'string',
      description:
        'Solo si quiere que otros profesionales puedan escribirle directamente. Se publica en la web.',
      validation: (r) => r.email().error('Escriba un correo electrónico válido.'),
    }),
    defineField({
      name: 'instagram',
      title: 'Instagram (opcional)',
      type: 'url',
      description: 'Dirección completa del perfil. Por ejemplo: https://www.instagram.com/nombre',
      validation: (r) => r.uri({scheme: ['http', 'https']}).error('La dirección debe empezar por https://'),
    }),
    defineField({
      name: 'twitter',
      title: 'X / Twitter (opcional)',
      type: 'url',
      description: 'Dirección completa del perfil. Por ejemplo: https://x.com/nombre',
      validation: (r) => r.uri({scheme: ['http', 'https']}).error('La dirección debe empezar por https://'),
    }),
    defineField({
      name: 'doctoralia',
      title: 'Doctoralia (opcional)',
      type: 'url',
      description: 'Dirección completa de su ficha. Por ejemplo: https://www.doctoralia.es/nombre-apellido/pediatra/las-palmas',
      validation: (r) => r.uri({scheme: ['http', 'https']}).error('La dirección debe empezar por https://'),
    }),
    defineField({
      name: 'linkedin',
      title: 'LinkedIn (opcional)',
      type: 'url',
      description: 'Dirección completa del perfil. Por ejemplo: https://www.linkedin.com/in/nombre',
      validation: (r) => r.uri({scheme: ['http', 'https']}).error('La dirección debe empezar por https://'),
    }),
    defineField({
      name: 'orden',
      title: 'Orden en la lista',
      type: 'number',
      description: '1 sale primero. Si lo deja vacío, se ordena por nombre.',
    }),
  ],
  orderings: [
    {
      title: 'Orden de la lista',
      name: 'ordenAsc',
      by: [
        {field: 'orden', direction: 'asc'},
        {field: 'nombre', direction: 'asc'},
      ],
    },
  ],
  preview: {
    select: {title: 'nombre', subtitle: 'cargo', media: 'foto.imagen'},
  },
})
