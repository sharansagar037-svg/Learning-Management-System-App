const prisma = require('../../utils/prisma');
const { parsePagination } = require('../../utils/pagination');

async function listCourses(query) {
  const { page, limit, skip } = parsePagination(query);
  const where = {
    ...(query.search
      ? {
          OR: [
            { title: { contains: query.search } },
            { description: { contains: query.search } }
          ]
        }
      : {}),
    ...(query.category ? { category: query.category } : {})
  };

  const [items, total] = await Promise.all([
    prisma.course.findMany({
      where,
      skip,
      take: limit,
      orderBy: { createdAt: 'desc' },
      include: {
        instructor: { select: { id: true, name: true, email: true } },
        _count: { select: { sections: true, enrollments: true } }
      }
    }),
    prisma.course.count({ where })
  ]);

  return { items, page, limit, total };
}

async function getCourseById(id) {
  const course = await prisma.course.findUnique({
    where: { id },
    include: {
      instructor: { select: { id: true, name: true, email: true } },
      sections: {
        orderBy: { order: 'asc' },
        include: {
          lessons: { orderBy: { order: 'asc' } }
        }
      }
    }
  });

  if (!course) {
    const err = new Error('Course not found');
    err.statusCode = 404;
    err.code = 'COURSE_NOT_FOUND';
    throw err;
  }

  return course;
}

async function createCourse(data, user) {
  return prisma.course.create({
    data: {
      ...data,
      instructorId: user.id,
      totalDuration: data.totalDuration || 0
    }
  });
}

async function assertCourseOwnerOrAdmin(courseId, user) {
  const course = await prisma.course.findUnique({ where: { id: courseId } });
  if (!course) {
    const err = new Error('Course not found');
    err.statusCode = 404;
    err.code = 'COURSE_NOT_FOUND';
    throw err;
  }

  if (user.role !== 'admin' && course.instructorId !== user.id) {
    const err = new Error('Forbidden: not course owner');
    err.statusCode = 403;
    err.code = 'FORBIDDEN';
    throw err;
  }

  return course;
}

async function updateCourse(id, data, user) {
  await assertCourseOwnerOrAdmin(id, user);
  return prisma.course.update({ where: { id }, data });
}

async function deleteCourse(id, user) {
  await assertCourseOwnerOrAdmin(id, user);
  return prisma.course.delete({ where: { id } });
}

module.exports = {
  listCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
  assertCourseOwnerOrAdmin
};
