import {defineField, defineType} from 'sanity'

/** Image with focal-point cropping and an optional description for accessibility and SEO. */
export const photo = defineType({
  name: 'photo',
  title: 'Photo',
  type: 'image',
  options: {hotspot: true},
  fields: [
    defineField({
      name: 'alt',
      title: 'Description de la photo',
      description:
        'Facultatif. Décrivez en quelques mots ce que montre la photo (ex. « Mur en pierre sèche restauré à Figeac »). Utile pour Google et les personnes malvoyantes.',
      type: 'string',
    }),
  ],
})
