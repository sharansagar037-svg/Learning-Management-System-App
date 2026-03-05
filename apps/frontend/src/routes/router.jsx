import { createBrowserRouter } from 'react-router-dom';
import App from '../App';
import HomePage from '../pages/HomePage';
import CourseListPage from '../pages/CourseListPage';
import CourseDetailPage from '../pages/CourseDetailPage';
import LoginPage from '../pages/LoginPage';
import SignupPage from '../pages/SignupPage';
import LearningPage from '../pages/LearningPage';
import InstructorDashboardPage from '../pages/InstructorDashboardPage';
import AdminDashboardPage from '../pages/AdminDashboardPage';
import NotFoundPage from '../pages/NotFoundPage';
import ProtectedRoute from '../components/ProtectedRoute';
import RoleGuard from '../components/RoleGuard';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'courses', element: <CourseListPage /> },
      { path: 'courses/:id', element: <CourseDetailPage /> },
      { path: 'login', element: <LoginPage /> },
      { path: 'signup', element: <SignupPage /> },
      {
        element: <ProtectedRoute />,
        children: [
          {
            element: <RoleGuard roles={['student']} />,
            children: [{ path: 'learn/:courseId', element: <LearningPage /> }]
          },
          {
            element: <RoleGuard roles={['instructor']} />,
            children: [{ path: 'instructor', element: <InstructorDashboardPage /> }]
          },
          {
            element: <RoleGuard roles={['admin']} />,
            children: [{ path: 'admin', element: <AdminDashboardPage /> }]
          }
        ]
      },
      { path: '*', element: <NotFoundPage /> }
    ]
  }
]);

export default router;
