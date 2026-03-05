const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

const javaCurriculum = [
  {
    title: 'Java Foundations',
    lessons: [
      { title: 'Introduction to Java', youtubeVideoId: 'eIrMbAQSU34', duration: 12 },
      { title: 'Setting up JDK and IDE', youtubeVideoId: 'A74TOX803D0', duration: 14 },
      { title: 'Variables and Data Types', youtubeVideoId: 'GoXwIVyNvX0', duration: 16 },
      { title: 'Operators and Expressions', youtubeVideoId: 'zIdg7hkqNE0', duration: 13 },
      { title: 'Control Flow Basics', youtubeVideoId: 'ldYLYRNaucM', duration: 18 }
    ]
  },
  {
    title: 'Object-Oriented Java',
    lessons: [
      { title: 'Classes and Objects', youtubeVideoId: 'wN0x9eZLix4', duration: 17 },
      { title: 'Constructors and this Keyword', youtubeVideoId: 'BSVKUk58K6U', duration: 15 },
      { title: 'Inheritance in Java', youtubeVideoId: 'R7JvR2gR5p8', duration: 19 },
      { title: 'Polymorphism', youtubeVideoId: '4XTsAAHW_Tc', duration: 15 },
      { title: 'Abstraction and Interfaces', youtubeVideoId: '3hnyXREyR0I', duration: 20 }
    ]
  },
  {
    title: 'Core Java APIs',
    lessons: [
      { title: 'Strings and StringBuilder', youtubeVideoId: '0UgLx4yM69g', duration: 14 },
      { title: 'Arrays and ArrayList', youtubeVideoId: '2TofunAI6fU', duration: 17 },
      { title: 'Collections Framework', youtubeVideoId: 'VE_AAUxTUCY', duration: 22 },
      { title: 'Exception Handling', youtubeVideoId: '1XAfapkBQjk', duration: 16 },
      { title: 'File Handling Basics', youtubeVideoId: 'h90v5x1Yv5A', duration: 18 }
    ]
  },
  {
    title: 'Advanced Java Concepts',
    lessons: [
      { title: 'Generics', youtubeVideoId: 'K1iu1kXkVoA', duration: 18 },
      { title: 'Lambda Expressions', youtubeVideoId: 'fj23r4T7gWw', duration: 16 },
      { title: 'Streams API', youtubeVideoId: 't1-YZ6bF-g0', duration: 21 },
      { title: 'Multithreading Basics', youtubeVideoId: 'r_MbozD32eo', duration: 22 },
      { title: 'JDBC Introduction', youtubeVideoId: 'pU2A5A8xLqM', duration: 19 }
    ]
  },
  {
    title: 'Java Project Module',
    lessons: [
      { title: 'Project Planning', youtubeVideoId: 'sD9scg6a9L0', duration: 12 },
      { title: 'Building Service Layer', youtubeVideoId: 'uW7xjx8f9iQ', duration: 20 },
      { title: 'Database Integration', youtubeVideoId: 'Wf2m6k0fT5s', duration: 18 },
      { title: 'Testing and Debugging', youtubeVideoId: '5rY9C9Vf5fA', duration: 17 },
      { title: 'Final Deployment', youtubeVideoId: '8mAITcNt710', duration: 14 }
    ]
  }
];

const pythonCurriculum = [
  {
    title: 'Python Foundations',
    lessons: [
      { title: 'Introduction to Python', youtubeVideoId: 'rfscVS0vtbw', duration: 12 },
      { title: 'Installing Python and Tools', youtubeVideoId: 'kqtD5dpn9C8', duration: 13 },
      { title: 'Variables and Data Types', youtubeVideoId: 'OH86oLzVzzw', duration: 14 },
      { title: 'Operators and Expressions', youtubeVideoId: '6iF8Xb7Z3wQ', duration: 12 },
      { title: 'Conditionals and Loops', youtubeVideoId: 'DZwmZ8Usvnk', duration: 17 }
    ]
  },
  {
    title: 'Python Functions and OOP',
    lessons: [
      { title: 'Functions in Python', youtubeVideoId: 'NSbOtYzIQI0', duration: 16 },
      { title: 'Modules and Packages', youtubeVideoId: 'CqvZ3vGoGs0', duration: 15 },
      { title: 'Classes and Objects', youtubeVideoId: 'JeznW_7DlB0', duration: 18 },
      { title: 'Inheritance and Polymorphism', youtubeVideoId: 'RSl87lqOXDE', duration: 17 },
      { title: 'Error Handling', youtubeVideoId: 'NIWwJbo-9_8', duration: 14 }
    ]
  },
  {
    title: 'Data Structures in Python',
    lessons: [
      { title: 'Lists and Tuples', youtubeVideoId: 'ohCDWZgNIU0', duration: 14 },
      { title: 'Dictionaries and Sets', youtubeVideoId: 'daefaLgNkw0', duration: 15 },
      { title: 'List Comprehensions', youtubeVideoId: '3dt4OGnU5sM', duration: 13 },
      { title: 'Iterators and Generators', youtubeVideoId: 'bD05uGo_sVI', duration: 18 },
      { title: 'Working with JSON', youtubeVideoId: '9N6a-VLBa2I', duration: 12 }
    ]
  },
  {
    title: 'Python Web and DB Basics',
    lessons: [
      { title: 'HTTP and APIs Overview', youtubeVideoId: 'qbLc5a9jdXo', duration: 16 },
      { title: 'Flask Intro', youtubeVideoId: 'Z1RJmh_OqeA', duration: 20 },
      { title: 'FastAPI Intro', youtubeVideoId: '7t2alSnE2-I', duration: 18 },
      { title: 'SQLite with Python', youtubeVideoId: 'byHcYRpMgI4', duration: 17 },
      { title: 'MySQL Connector Basics', youtubeVideoId: 'x7SwgcpACng', duration: 15 }
    ]
  },
  {
    title: 'Python Project Module',
    lessons: [
      { title: 'Project Setup', youtubeVideoId: 'N4mEzFDjqtA', duration: 12 },
      { title: 'Implementing Core Features', youtubeVideoId: '9Os0o3wzS_I', duration: 21 },
      { title: 'Authentication Layer', youtubeVideoId: 'Yz2i-v3TnG4', duration: 18 },
      { title: 'Testing the Project', youtubeVideoId: 'aMzB7wX7LNo', duration: 16 },
      { title: 'Deployment Walkthrough', youtubeVideoId: 'gWf0M5G0SeQ', duration: 14 }
    ]
  }
];

function totalDuration(curriculum) {
  return curriculum.reduce((sum, section) => {
    return sum + section.lessons.reduce((s, lesson) => s + lesson.duration, 0);
  }, 0);
}

async function seedCourse(instructorId, courseData, curriculum) {
  const existing = await prisma.course.findFirst({
    where: { title: courseData.title, instructorId },
    select: { id: true }
  });

  let course;

  if (existing) {
    course = await prisma.course.update({
      where: { id: existing.id },
      data: {
        ...courseData,
        totalDuration: totalDuration(curriculum)
      }
    });

    await prisma.section.deleteMany({ where: { courseId: course.id } });
  } else {
    course = await prisma.course.create({
      data: {
        ...courseData,
        instructorId,
        totalDuration: totalDuration(curriculum)
      }
    });
  }

  for (let i = 0; i < curriculum.length; i += 1) {
    const sectionDef = curriculum[i];
    const section = await prisma.section.create({
      data: {
        courseId: course.id,
        title: sectionDef.title,
        order: i + 1
      }
    });

    for (let j = 0; j < sectionDef.lessons.length; j += 1) {
      const lessonDef = sectionDef.lessons[j];
      await prisma.lesson.create({
        data: {
          sectionId: section.id,
          title: lessonDef.title,
          order: j + 1,
          youtubeVideoId: lessonDef.youtubeVideoId,
          duration: lessonDef.duration
        }
      });
    }
  }
}

async function main() {
  const rounds = Number(process.env.BCRYPT_ROUNDS || 12);
  const password = await bcrypt.hash('Password@123', rounds);

  const users = [
    { name: 'Admin User', email: 'admin@lms.com', role: 'admin' },
    { name: 'Instructor User', email: 'instructor@lms.com', role: 'instructor' },
    { name: 'Student User', email: 'student@lms.com', role: 'student' }
  ];

  for (const user of users) {
    await prisma.user.upsert({
      where: { email: user.email },
      update: {
        name: user.name,
        role: user.role
      },
      create: { ...user, password }
    });
  }

  const instructor = await prisma.user.findUnique({ where: { email: 'instructor@lms.com' } });

  await seedCourse(
    instructor.id,
    {
      title: 'Java Masterclass',
      description:
        'Structured Java program from fundamentals to project delivery with section-wise progression.',
      thumbnail: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&w=1200&q=80',
      category: 'Programming'
    },
    javaCurriculum
  );

  await seedCourse(
    instructor.id,
    {
      title: 'Python Masterclass',
      description:
        'Complete Python learning path covering basics, OOP, APIs, databases, and capstone project.',
      thumbnail: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&w=1200&q=80',
      category: 'Programming'
    },
    pythonCurriculum
  );

  console.log('Seed complete: users + Java/Python courses with 5 sections and 5 lessons each.');
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
