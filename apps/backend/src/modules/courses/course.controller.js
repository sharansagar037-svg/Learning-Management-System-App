const { ok } = require('../../utils/apiResponse');
const service = require('./course.service');

async function listCourses(req, res, next) {
  try {
    const data = await service.listCourses(req.query);
    return ok(res, data, 'Courses list');
  } catch (err) {
    return next(err);
  }
}

async function getCourse(req, res, next) {
  try {
    const data = await service.getCourseById(Number(req.params.id));
    return ok(res, data, 'Course details');
  } catch (err) {
    return next(err);
  }
}

async function createCourse(req, res, next) {
  try {
    const data = await service.createCourse(req.body, req.user);
    return ok(res, data, 'Course created', 201);
  } catch (err) {
    return next(err);
  }
}

async function updateCourse(req, res, next) {
  try {
    const data = await service.updateCourse(Number(req.params.id), req.body, req.user);
    return ok(res, data, 'Course updated');
  } catch (err) {
    return next(err);
  }
}

async function deleteCourse(req, res, next) {
  try {
    await service.deleteCourse(Number(req.params.id), req.user);
    return ok(res, null, 'Course deleted');
  } catch (err) {
    return next(err);
  }
}

module.exports = { listCourses, getCourse, createCourse, updateCourse, deleteCourse };
