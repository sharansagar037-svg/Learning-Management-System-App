import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../hooks/useAuth';

export default function CourseDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const [course, setCourse] = useState(null);
  const [enrolled, setEnrolled] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get(`/courses/${id}`),
      user?.role === 'student' ? api.get(`/enrollments/${user.id}`) : Promise.resolve({ data: { data: [] } })
    ])
      .then(([courseRes, enrollmentRes]) => {
        setCourse(courseRes.data.data);
        const isEnrolled = enrollmentRes.data.data.some((e) => e.courseId === Number(id));
        setEnrolled(isEnrolled);
      })
      .catch(() => {
        setCourse(null);
      })
      .finally(() => setLoading(false));
  }, [id, user]);

  const totalLessons = useMemo(() => {
    if (!course?.sections) return 0;
    return course.sections.reduce((acc, section) => acc + section.lessons.length, 0);
  }, [course]);

  async function enroll() {
    await api.post('/enroll', { courseId: Number(id) });
    setEnrolled(true);
  }

  if (loading) return <main className="container-app py-8 text-sm text-slate-600">Loading...</main>;
  if (!course) return <main className="container-app py-8 text-sm text-slate-600">Course not found</main>;

  return (
    <main>
      <section className="bg-[#1c1d1f] py-10 text-white">
        <div className="container-app grid gap-6 lg:grid-cols-[2fr_1fr]">
          <div>
            <h1 className="text-3xl font-bold">{course.title}</h1>
            <p className="mt-3 max-w-3xl text-sm text-slate-200">{course.description}</p>
            <p className="mt-5 text-sm text-slate-300">Instructor: {course.instructor?.name}</p>
            <p className="text-sm text-slate-300">Total Lessons: {totalLessons}</p>
            <p className="text-sm text-slate-300">Total Duration: {course.totalDuration} minutes</p>
          </div>
          <div className="rounded-lg border border-white/15 bg-white/10 p-4">
            <img src={course.thumbnail} alt={course.title} className="h-48 w-full rounded-md object-cover" />
            <div className="mt-4">
              {user?.role === 'student' && !enrolled && (
                <button onClick={enroll} className="w-full rounded-md bg-brand px-4 py-2 font-semibold text-white hover:bg-brandDark">
                  Enroll now
                </button>
              )}
              {user?.role === 'student' && enrolled && (
                <Link to={`/learn/${course.id}`} className="inline-block w-full rounded-md bg-brand px-4 py-2 text-center font-semibold text-white hover:bg-brandDark">
                  Continue learning
                </Link>
              )}
              {!user && <p className="text-sm text-slate-200">Login as student to enroll.</p>}
            </div>
          </div>
        </div>
      </section>

      <section className="container-app py-8">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="mb-3 text-xl font-semibold">Course content</h2>
          <p className="mb-5 text-sm text-slate-600">{course.sections.length} sections - {totalLessons} lessons</p>
          <div className="space-y-3">
            {course.sections.map((section) => (
              <div key={section.id} className="rounded-lg border border-slate-200 p-4">
                <p className="font-semibold">{section.order}. {section.title}</p>
                <ul className="mt-2 ml-4 list-disc text-sm text-slate-600">
                  {section.lessons.map((lesson) => (
                    <li key={lesson.id}>{lesson.order}. {lesson.title}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
