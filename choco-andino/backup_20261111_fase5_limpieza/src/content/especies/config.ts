import { defineCollection, z } from 'astro:content';

const especiesCollection = defineCollection({
  type: 'content',
  schema: z.object({
    nombre: z.string(),
    nombreCientifico: z.string(),
    categoria: z.string(),
    estadoConservacion: z.string(),
    habitat: z.string(),
    alimentacion: z.string(),
    imagen: z.string(),
    altImagen: z.string(),
  }),
});

export const collections = {
  'especies': especiesCollection,
};