const express = require('express');
const validate = require('../../middleware/validate.middleware');
const { authRequired } = require('../../middleware/auth.middleware');
const { allowRoles } = require('../../middleware/role.middleware');
const controller = require('./course.controller');
const { createCourseSchema, updateCourseSchema } = require('../../validators/course.validator');

const router = express.Router();

router.get('/', controller.listCourses);
router.get('/:id', controller.getCourse);
router.post('/', authRequired, allowRoles('instructor', 'admin'), validate(createCourseSchema), controller.createCourse);
router.put('/:id', authRequired, allowRoles('instructor', 'admin'), validate(updateCourseSchema), controller.updateCourse);
router.delete('/:id', authRequired, allowRoles('instructor', 'admin'), controller.deleteCourse);

module.exports = router;
