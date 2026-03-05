const express = require('express');
const validate = require('../../middleware/validate.middleware');
const { authRequired } = require('../../middleware/auth.middleware');
const { allowRoles } = require('../../middleware/role.middleware');
const controller = require('./lesson.controller');
const { createLessonSchema, updateLessonSchema } = require('../../validators/lesson.validator');

const router = express.Router();

router.post('/', authRequired, allowRoles('instructor', 'admin'), validate(createLessonSchema), controller.createLesson);
router.get('/:sectionId', controller.getLessons);
router.put('/:id', authRequired, allowRoles('instructor', 'admin'), validate(updateLessonSchema), controller.updateLesson);
router.delete('/:id', authRequired, allowRoles('instructor', 'admin'), controller.deleteLesson);

module.exports = router;
