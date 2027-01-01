import {defineField, defineType} from 'sanity'
import {fotosField} from './foto'

// Una edición ya celebrada de un curso, con su galería de fotos.
// Aparece en la portada, en la sección «Ediciones pasadas», y tiene
// su propia página en /ediciones/<dirección>.
export const edicion = defineType({
  name: 'edicion',
  title: 'Edición anterior',
  type: 'document',
  fields: [
    defineField({
      name: 'titulo',
      title: 'Nombre de la edición',
      type: 'string',
      description: 'Por ejemplo: «Edición de noviembre de 2026».',
      validation: (r) => r.required().max(80).error('Escriba un nombre (máximo 80 letras).'),
    }),
    defineField({
      name: 'slug',
      title: 'Dirección de su galería',
      type: 'slug',
      description: 'Pulse «Generar» para crearla a partir del nombre. No la cambie una vez publicada.',
      options: {source: 'titulo', maxLength: 90},
      validation: (r) => r.required().error('Pulse «Generar» para crear la dirección.'),
    }),
    defineField({
      name: 'fecha',
      title: 'Fecha en que se celebró',
      type: 'date',
      description: 'Sirve para ordenar las ediciones: la más reciente sale primero.',
      options: {dateFormat: 'D [de] MMMM [de] YYYY'},
      validation: (r) => r.required().error('Elija la fecha de la edición.'),
    }),
    defineField({
      name: 'curso',
      title: 'Curso (opcional)',
      type: 'reference',
      to: [{type: 'curso'}],
      description: 'El curso al que pertenece esta edición.',
    }),
    defineField({
      name: 'lugar',
      title: 'Lugar (opcional)',
      type: 'string',
      description: 'Por ejemplo: «Hospital Materno Infantil, Las Palmas».',
    }),
    defineField({
      name: 'resumen',
      title: 'Unas palabras sobre la edición (opcional)',
      type: 'text',
      rows: 3,
      description: 'Se muestra al principio de su galería.',
      validation: (r) => r.max(400).error('El texto no puede pasar de 400 letras.'),
    }),
    fotosField(
      'Fotos de la edición. La primera se usa como portada en la página de inicio.',
      'Fotos de la edición',
      40,
    ),
  ],
  orderings: [
    {title: 'Más recientes primero', name: 'fechaDesc', by: [{field: 'fecha', direction: 'desc'}]},
  ],
  preview: {
    select: {title: 'titulo', subtitle: 'fecha', media: 'fotos.0.imagen'},
  },
})
