import { createBrowserRouter } from 'react-router';
import { SplashScreen } from './pages/SplashScreen';
import { LoginScreen } from './pages/LoginScreen';
import { TeacherLayout } from './layouts/TeacherLayout';
import { AdminLayout } from './layouts/AdminLayout';
import { TeacherDashboard } from './pages/teacher/TeacherDashboard';
import { UploadExam } from './pages/teacher/UploadExam';
import { ResultsAnalytics } from './pages/teacher/ResultsAnalytics';
import { StudentPerformance } from './pages/teacher/StudentPerformance';
import { AIRecommendations } from './pages/teacher/AIRecommendations';
import { AdminDashboard } from './pages/admin/AdminDashboard';

export const router = createBrowserRouter([
  { path: '/', Component: SplashScreen },
  { path: '/login', Component: LoginScreen },
  {
    path: '/teacher',
    Component: TeacherLayout,
    children: [
      { index: true, Component: TeacherDashboard },
      { path: 'upload', Component: UploadExam },
      { path: 'results', Component: ResultsAnalytics },
      { path: 'students', Component: StudentPerformance },
      { path: 'recommendations', Component: AIRecommendations },
    ],
  },
  {
    path: '/admin',
    Component: AdminLayout,
    children: [{ index: true, Component: AdminDashboard }],
  },
]);
