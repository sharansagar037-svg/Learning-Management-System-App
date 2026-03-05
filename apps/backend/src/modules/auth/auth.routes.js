const express = require('express');
const validate = require('../../middleware/validate.middleware');
const { signupSchema, loginSchema } = require('../../validators/auth.validator');
const { authRequired } = require('../../middleware/auth.middleware');
const controller = require('./auth.controller');

const router = express.Router();

router.post('/signup', validate(signupSchema), controller.signup);
router.post('/login', validate(loginSchema), controller.login);
router.post('/logout', controller.logout);
router.get('/me', authRequired, controller.me);

module.exports = router;
