const { ok } = require('../../utils/apiResponse');
const service = require('./enrollment.service');

async function enroll(req, res, next) {
  try {
    const data = await service.enroll(req.body.courseId, req.user.id);
    return ok(res, data, 'Enrollment successful', 201);
  } catch (err) {
    return next(err);
  }
}

async function getEnrollments(req, res, next) {
  try {
    const data = await service.getEnrollments(Number(req.params.studentId), req.user);
    return ok(res, data, 'Enrollments fetched');
  } catch (err) {
    return next(err);
  }
}

module.exports = { enroll, getEnrollments };
