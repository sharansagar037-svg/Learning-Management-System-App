const { ok } = require('../../utils/apiResponse');
const service = require('./progress.service');

async function complete(req, res, next) {
  try {
    const data = await service.completeLesson(req.body.courseId, req.body.lessonId, req.user.id);
    return ok(res, data, 'Lesson marked completed');
  } catch (err) {
    return next(err);
  }
}

async function getProgress(req, res, next) {
  try {
    const data = await service.getProgress(Number(req.params.courseId), Number(req.params.studentId), req.user);
    return ok(res, data, 'Progress fetched');
  } catch (err) {
    return next(err);
  }
}

module.exports = { complete, getProgress };
