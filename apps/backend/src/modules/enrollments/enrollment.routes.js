const express = require('express');
const validate = require('../../middleware/validate.middleware');
const { authRequired } = require('../../middleware/auth.middleware');
const { allowRoles } = require('../../middleware/role.middleware');
const controller = require('./enrollment.controller');
const { enrollSchema } = require('../../validators/enrollment.validator');

const router = express.Router();

router.post('/', authRequired, allowRoles('student'), validate(enrollSchema), controller.enroll);
router.get('/:studentId', authRequired, controller.getEnrollments);

module.exports = router;
