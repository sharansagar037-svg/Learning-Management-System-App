const prisma = require('../../utils/prisma');

async function enroll(courseId, userId) {
  try {
    return await prisma.enrollment.create({
      data: { courseId, studentId: userId }
    });
  } catch (err) {
    if (err.code === 'P2002') {
      const conflict = new Error('Already enrolled in this course');
      conflict.statusCode = 409;
      conflict.code = 'ALREADY_ENROLLED';
      throw conflict;
    }
    throw err;
  }
}

async function getEnrollments(studentId, requester) {
  if (requester.role !== 'admin' && requester.id !== studentId) {
    const err = new Error('Forbidden');
    err.statusCode = 403;
    err.code = 'FORBIDDEN';
    throw err;
  }

  return prisma.enrollment.findMany({
    where: { studentId },
    include: {
      course: {
        include: { instructor: { select: { id: true, name: true } } }
      }
    },
    orderBy: { enrolledAt: 'desc' }
  });
}

async function isEnrolled(studentId, courseId) {
  const item = await prisma.enrollment.findUnique({ where: { studentId_courseId: { studentId, courseId } } });
  return !!item;
}

module.exports = { enroll, getEnrollments, isEnrolled };
