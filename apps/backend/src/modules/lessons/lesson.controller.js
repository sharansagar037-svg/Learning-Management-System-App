const { ok } = require('../../utils/apiResponse');
const service = require('./lesson.service');

async function createLesson(req, res, next) {
  try {
    const lesson = await service.createLesson(req.body, req.user);
    return ok(res, lesson, 'Lesson created', 201);
  } catch (err) {
    return next(err);
  }
}

async function getLessons(req, res, next) {
  try {
    const data = await service.getLessonsBySection(Number(req.params.sectionId));
    return ok(res, data, 'Lessons list');
  } catch (err) {
    return next(err);
  }
}

async function updateLesson(req, res, next) {
  try {
    const lesson = await service.updateLesson(Number(req.params.id), req.body, req.user);
    return ok(res, lesson, 'Lesson updated');
  } catch (err) {
    return next(err);
  }
}

async function deleteLesson(req, res, next) {
  try {
    await service.deleteLesson(Number(req.params.id), req.user);
    return ok(res, null, 'Lesson deleted');
  } catch (err) {
    return next(err);
  }
}

module.exports = { createLesson, getLessons, updateLesson, deleteLesson };
