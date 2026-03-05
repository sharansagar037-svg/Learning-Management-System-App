const prisma = require('../../utils/prisma');
const { normalizeYoutubeId } = require('../../utils/youtube');
const { assertCourseOwnerOrAdmin } = require('../courses/course.service');

async function createLesson(data, user) {
  const section = await prisma.section.findUnique({ where: { id: data.sectionId } });
  if (!section) {
    const err = new Error('Section not found');
    err.statusCode = 404;
    err.code = 'SECTION_NOT_FOUND';
    throw err;
  }

  await assertCourseOwnerOrAdmin(section.courseId, user);

  const youtubeVideoId = normalizeYoutubeId(data.youtubeVideoId);
  if (!youtubeVideoId) {
    const err = new Error('Invalid YouTube URL or video ID');
    err.statusCode = 400;
    err.code = 'INVALID_YOUTUBE_ID';
    throw err;
  }

  return prisma.lesson.create({
    data: {
      ...data,
      youtubeVideoId,
      duration: data.duration || 0
    }
  });
}

async function getLessonsBySection(sectionId) {
  return prisma.lesson.findMany({ where: { sectionId }, orderBy: { order: 'asc' } });
}

async function updateLesson(id, data, user) {
  const lesson = await prisma.lesson.findUnique({
    where: { id },
    include: { section: true }
  });

  if (!lesson) {
    const err = new Error('Lesson not found');
    err.statusCode = 404;
    err.code = 'LESSON_NOT_FOUND';
    throw err;
  }

  await assertCourseOwnerOrAdmin(lesson.section.courseId, user);

  const patch = { ...data };
  if (patch.youtubeVideoId) {
    const normalized = normalizeYoutubeId(patch.youtubeVideoId);
    if (!normalized) {
      const err = new Error('Invalid YouTube URL or video ID');
      err.statusCode = 400;
      err.code = 'INVALID_YOUTUBE_ID';
      throw err;
    }
    patch.youtubeVideoId = normalized;
  }

  return prisma.lesson.update({ where: { id }, data: patch });
}

async function deleteLesson(id, user) {
  const lesson = await prisma.lesson.findUnique({
    where: { id },
    include: { section: true }
  });

  if (!lesson) {
    const err = new Error('Lesson not found');
    err.statusCode = 404;
    err.code = 'LESSON_NOT_FOUND';
    throw err;
  }

  await assertCourseOwnerOrAdmin(lesson.section.courseId, user);
  return prisma.lesson.delete({ where: { id } });
}

module.exports = { createLesson, getLessonsBySection, updateLesson, deleteLesson };
