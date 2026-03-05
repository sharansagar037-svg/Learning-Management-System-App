const express = require('express');
const validate = require('../../middleware/validate.middleware');
const { authRequired } = require('../../middleware/auth.middleware');
const { allowRoles } = require('../../middleware/role.middleware');
const controller = require('./section.controller');
const { createSectionSchema, updateSectionSchema } = require('../../validators/section.validator');

const router = express.Router();

router.post('/', authRequired, allowRoles('instructor', 'admin'), validate(createSectionSchema), controller.createSection);
router.get('/:courseId', controller.getSections);
router.put('/:id', authRequired, allowRoles('instructor', 'admin'), validate(updateSectionSchema), controller.updateSection);
router.delete('/:id', authRequired, allowRoles('instructor', 'admin'), controller.deleteSection);

module.exports = router;
