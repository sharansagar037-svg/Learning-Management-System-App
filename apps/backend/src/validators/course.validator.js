const { z } = require('zod');

const createCourseSchema = z.object({
  title: z.string().min(3),
  description: z.string().min(10),
  thumbnail: z.string().url(),
  category: z.string().min(2),
  totalDuration: z.number().int().nonnegative().optional()
});

const updateCourseSchema = createCourseSchema.partial();

module.exports = { createCourseSchema, updateCourseSchema };
