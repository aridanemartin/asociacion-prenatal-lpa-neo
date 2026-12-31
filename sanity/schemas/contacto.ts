import {defineField, defineType} from 'sanity'

// Datos de contacto de la asociación. Solo existe una ficha: no se crea ni se borra.
export const contacto = defineType({
  name: 'contacto',
  title: 'Datos de contacto',
  type: 'document',
  fields: [
    defineField({
      name: 'email',
      title: 'Correo electrónico',
      type: 'string',
      description: 'El correo al que quieren recibir los mensajes de la web. Por ejemplo: gruporcpneonatallaspalmas@gmail.com',
      validation: (r) => r.required().email().error('Escriba un correo electrónico válido.'),
    }),
    defineField({
      name: 'telefono',
      title: 'Teléfono (opcional)',
      type: 'string',
      description: 'Escriba el número tal como quiere que aparezca. Por ejemplo: 613 11 85 29.',
    }),
    defineField({
      name: 'direccion',
      title: 'Dónde estamos (opcional)',
      type: 'string',
      description: 'Calle, número y localidad. Por ejemplo: «Calle Mayor 4, Las Palmas de Gran Canaria».',
    }),
    defineField({
      name: 'horario',
      title: 'Horario de atención (opcional)',
      type: 'text',
      rows: 4,
      description: 'Escriba los días y las horas, uno por línea. Por ejemplo: «Martes de 17:00 a 19:00».',
    }),
    defineField({
      name: 'doctoralia',
      title: 'Doctoralia (opcional)',
      type: 'url',
      description: 'Dirección completa, empezando por https://. Por ejemplo: https://www.doctoralia.es/clinicas/nombre',
      validation: (r) => r.uri({scheme: ['http', 'https']}).error('La dirección debe empezar por https://'),
    }),
    defineField({
      name: 'linkedin',
      title: 'LinkedIn (opcional)',
      type: 'url',
      description: 'Dirección completa, empezando por https://. Por ejemplo: https://www.linkedin.com/company/nombre',
      validation: (r) => r.uri({scheme: ['http', 'https']}).error('La dirección debe empezar por https://'),
    }),
    defineField({
      name: 'instagram',
      title: 'Instagram (opcional)',
      type: 'url',
      description: 'Dirección completa del perfil, empezando por https://. Por ejemplo: https://www.instagram.com/nombre',
      validation: (r) => r.uri({scheme: ['http', 'https']}).error('La dirección debe empezar por https://'),
    }),
    defineField({
      name: 'twitter',
      title: 'X / Twitter (opcional)',
      type: 'url',
      description: 'Dirección completa, empezando por https://. Por ejemplo: https://x.com/nombre',
      validation: (r) => r.uri({scheme: ['http', 'https']}).error('La dirección debe empezar por https://'),
    }),
    defineField({
      name: 'facebook',
      title: 'Facebook (opcional)',
      type: 'url',
      description: 'Dirección completa de la página, empezando por https://.',
      validation: (r) => r.uri({scheme: ['http', 'https']}).error('La dirección debe empezar por https://'),
    }),
  ],
  preview: {
    select: {title: 'email', subtitle: 'telefono'},
    prepare: ({title, subtitle}) => ({title: title ?? 'Datos de contacto', subtitle}),
  },
})
