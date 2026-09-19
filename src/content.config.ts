import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders'; // Новый метод загрузки файлов в Astro

const postsCollection = defineCollection({
  // Указываем базовый лоадер для поиска файлов .mdoc
  loader: glob({ pattern: '**/[^_]*.mdoc', base: "./src/content/posts" }),
  schema: z.object({
    // title: z.string(),
    // Если внутри first-post.mdoc вверху (во frontmatter) есть другие поля 
    // (например, date, description, image), добавьте их сюда как z.string() или z.number()
  }),
});

export const collections = {
  'posts': postsCollection,
};
