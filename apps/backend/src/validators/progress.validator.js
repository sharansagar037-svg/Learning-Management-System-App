const { z } = require('zod');

const completeProgressSchema = z.object({
  courseId: z.number().int().positive(),
  lessonId: z.number().int().positive()
});

module.exports = { completeProgressSchema };
