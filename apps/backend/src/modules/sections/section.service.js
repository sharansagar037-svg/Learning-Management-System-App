const prisma = require('../../utils/prisma');
const { assertCourseOwnerOrAdmin } = require('../courses/course.service');

async function createSection(data, user) {
  await assertCourseOwnerOrAdmin(data.courseId, user);
  return prisma.section.create({ data });
}

async function getSectionsByCourse(courseId) {
  return prisma.section.findMany({
    where: { courseId },
    orderBy: { order: 'asc' },
    include: { lessons: { orderBy: { order: 'asc' } } }
  });
}

async function updateSection(id, data, user) {
  const section = await prisma.section.findUnique({ where: { id } });
  if (!section) {
    const err = new Error('Section not found');
    err.statusCode = 404;
    err.code = 'SECTION_NOT_FOUND';
    throw err;
  }

  await assertCourseOwnerOrAdmin(section.courseId, user);
  return prisma.section.update({ where: { id }, data });
}

async function deleteSection(id, user) {
  const section = await prisma.section.findUnique({ where: { id } });
  if (!section) {
    const err = new Error('Section not found');
    err.statusCode = 404;
    err.code = 'SECTION_NOT_FOUND';
    throw err;
  }

  await assertCourseOwnerOrAdmin(section.courseId, user);
  return prisma.section.delete({ where: { id } });
}

module.exports = { createSection, getSectionsByCourse, updateSection, deleteSection };
