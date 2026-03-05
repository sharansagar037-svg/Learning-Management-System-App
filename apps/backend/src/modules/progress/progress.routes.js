const express = require('express');
const validate = require('../../middleware/validate.middleware');
const { authRequired } = require('../../middleware/auth.middleware');
const { allowRoles } = require('../../middleware/role.middleware');
const controller = require('./progress.controller');
const { completeProgressSchema } = require('../../validators/progress.validator');

const router = express.Router();

router.post('/complete', authRequired, allowRoles('student'), validate(completeProgressSchema), controller.complete);
router.get('/:courseId/:studentId', authRequired, controller.getProgress);

module.exports = router;
