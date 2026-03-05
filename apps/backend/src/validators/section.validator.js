const { z } = require('zod');

const createSectionSchema = z.object({
  courseId: z.number().int().positive(),
  title: z.string().min(2),
  order: z.number().int().positive()
});

const updateSectionSchema = z.object({
  title: z.string().min(2).optional(),
  order: z.number().int().positive().optional()
});

module.exports = { createSectionSchema, updateSectionSchema };
