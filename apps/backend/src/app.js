const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const { corsOrigin } = require('./config/env');

const authRoutes = require('./modules/auth/auth.routes');
const courseRoutes = require('./modules/courses/course.routes');
const sectionRoutes = require('./modules/sections/section.routes');
const lessonRoutes = require('./modules/lessons/lesson.routes');
const enrollmentRoutes = require('./modules/enrollments/enrollment.routes');
const progressRoutes = require('./modules/progress/progress.routes');
const userController = require('./modules/users/user.controller');
const { authRequired } = require('./middleware/auth.middleware');
const { allowRoles } = require('./middleware/role.middleware');
const { notFound, errorHandler } = require('./middleware/error.middleware');

const app = express();

app.use(helmet());
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin(origin, callback) {
      const allowed = corsOrigin
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean)
        .map((item) => item.replace(/\/$/, ''));

      const normalizedOrigin = (origin || '').replace(/\/$/, '');
      const isVercelPreview = /^https:\/\/[a-zA-Z0-9-]+\.vercel\.app$/.test(normalizedOrigin);

      if (!origin || allowed.includes(normalizedOrigin) || isVercelPreview) {
        callback(null, true);
        return;
      }
      callback(new Error('CORS blocked'));
    },
    credentials: true
  })
);
app.use(morgan('dev'));

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});

app.get('/health', (_req, res) => res.json({ success: true, message: 'LMS API running' }));

app.use('/api/auth', authLimiter, authRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/sections', sectionRoutes);
app.use('/api/lessons', lessonRoutes);
app.use('/api/enroll', enrollmentRoutes);
app.use('/api/enrollments', enrollmentRoutes);
app.use('/api/progress', progressRoutes);
app.get('/api/users', authRequired, allowRoles('admin'), userController.listUsers);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
