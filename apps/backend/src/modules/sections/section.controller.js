const { ok } = require('../../utils/apiResponse');
const service = require('./section.service');

async function createSection(req, res, next) {
  try {
    const section = await service.createSection(req.body, req.user);
    return ok(res, section, 'Section created', 201);
  } catch (err) {
    return next(err);
  }
}

async function getSections(req, res, next) {
  try {
    const data = await service.getSectionsByCourse(Number(req.params.courseId));
    return ok(res, data, 'Sections list');
  } catch (err) {
    return next(err);
  }
}

async function updateSection(req, res, next) {
  try {
    const data = await service.updateSection(Number(req.params.id), req.body, req.user);
    return ok(res, data, 'Section updated');
  } catch (err) {
    return next(err);
  }
}

async function deleteSection(req, res, next) {
  try {
    await service.deleteSection(Number(req.params.id), req.user);
    return ok(res, null, 'Section deleted');
  } catch (err) {
    return next(err);
  }
}

module.exports = { createSection, getSections, updateSection, deleteSection };
