const { z } = require('zod');

const createLessonSchema = z.object({
  sectionId: z.number().int().positive(),
  title: z.string().min(2),
  order: z.number().int().positive(),
  youtubeVideoId: z.string().min(11),
  duration: z.number().int().nonnegative().optional()
});

const updateLessonSchema = z.object({
  title: z.string().min(2).optional(),
  order: z.number().int().positive().optional(),
  youtubeVideoId: z.string().min(11).optional(),
  duration: z.number().int().nonnegative().optional()
});

module.exports = { createLessonSchema, updateLessonSchema };
