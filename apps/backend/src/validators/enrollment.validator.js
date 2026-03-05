const { z } = require('zod');

const enrollSchema = z.object({
  courseId: z.number().int().positive()
});

module.exports = { enrollSchema };
