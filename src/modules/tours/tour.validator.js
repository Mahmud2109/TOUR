const z = require("zod");

const tourCreateSchema = z.object({
  en: z.object({
    title: z.string(),
    description: z.string(),
  }),
  ru: z.object({
    title: z.string(),
    description: z.string(),
  }),
  it: z.object({
    title: z.string(),
    description: z.string(),
  }),
  fr: z.object({
    title: z.string(),
    description: z.string(),
  }),
  image: z.string(),
});

const tourUpdateSchema = z.object({
  en: z.object({
    title: z.string(),
    description: z.string(),
  }).optional(),
  ru: z.object({
    title: z.string(),
    description: z.string(),
  }).optional(),
  it: z.object({
    title: z.string(),
    description: z.string(),
  }).optional(),
  fr: z.object({
    title: z.string(),
    description: z.string(),
  }).optional(),
  image: z.string().optional(),
});

module.exports = { tourCreateSchema, tourUpdateSchema };