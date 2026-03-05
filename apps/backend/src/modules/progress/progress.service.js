const prisma = require('../../utils/prisma');
const enrollmentService = require('../enrollments/enrollment.service');

async function completeLesson(courseId, lessonId, userId) {
  const enrolled = await enrollmentService.isEnrolled(userId, courseId);
  if (!enrolled) {
    const err = new Error('Enroll in course before tracking progress');
    err.statusCode = 403;
    err.code = 'NOT_ENROLLED';
    throw err;
  }

  const lesson = await prisma.lesson.findUnique({
    where: { id: lessonId },
    include: { section: true }
  });

  if (!lesson || lesson.section.courseId !== courseId) {
    const err = new Error('Lesson not found in this course');
    err.statusCode = 404;
    err.code = 'LESSON_NOT_FOUND';
    throw err;
  }

  await prisma.progress.upsert({
    where: { studentId_lessonId: { studentId: userId, lessonId } },
    update: { status: 'completed', completedAt: new Date(), courseId },
    create: { studentId: userId, courseId, lessonId, status: 'completed' }
  });

  return getProgress(courseId, userId, { id: userId, role: 'student' });
}

async function getProgress(courseId, studentId, requester) {
  if (requester.role !== 'admin' && requester.id !== studentId) {
    const err = new Error('Forbidden');
    err.statusCode = 403;
    err.code = 'FORBIDDEN';
    throw err;
  }

  const sections = await prisma.section.findMany({
    where: { courseId },
    orderBy: { order: 'asc' },
    include: { lessons: { orderBy: { order: 'asc' } } }
  });

  const lessonList = sections.flatMap((s) => s.lessons);
  const lessonIds = lessonList.map((l) => l.id);

  const completed = lessonIds.length
    ? await prisma.progress.findMany({
        where: { studentId, lessonId: { in: lessonIds } },
        select: { lessonId: true, completedAt: true }
      })
    : [];

  const completedSet = new Set(completed.map((c) => c.lessonId));
  const completedLessons = completed.length;
  const totalLessons = lessonIds.length;
  const percentage = totalLessons === 0 ? 0 : Math.round((completedLessons / totalLessons) * 100);

  const nextLesson = lessonList.find((l) => !completedSet.has(l.id)) || lessonList[lessonList.length - 1] || null;

  return {
    courseId,
    studentId,
    totalLessons,
    completedLessons,
    percentage,
    completedLessonIds: Array.from(completedSet),
    nextLessonId: nextLesson ? nextLesson.id : null
  };
}

module.exports = { completeLesson, getProgress };
