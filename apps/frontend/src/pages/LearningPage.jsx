import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../hooks/useAuth';
import { useProgress } from '../hooks/useProgress';
import LessonSidebar from '../components/LessonSidebar';
import ProgressBar from '../components/ProgressBar';
import YouTubePlayer from '../components/YouTubePlayer';

function flattenLessons(sections) {
  return sections.flatMap((s) => s.lessons.map((l) => ({ ...l, sectionTitle: s.title })));
}

export default function LearningPage() {
  const { courseId } = useParams();
  const { user } = useAuth();
  const [course, setCourse] = useState(null);
  const [currentLesson, setCurrentLesson] = useState(null);
  const { progress, setProgress } = useProgress(Number(courseId), user?.id);

  useEffect(() => {
    async function init() {
      await api.get(`/enrollments/${user.id}`);
      const courseRes = await api.get(`/courses/${courseId}`);
      const data = courseRes.data.data;
      setCourse(data);
      const all = flattenLessons(data.sections);
      setCurrentLesson(all[0] || null);
    }

    if (user?.id) {
      init().catch(() => {
        setCourse(null);
      });
    }
  }, [courseId, user]);

  useEffect(() => {
    if (!course || !progress) return;
    const all = flattenLessons(course.sections);
    if (!all.length) return;
    const preferred = all.find((l) => l.id === progress.nextLessonId) || all[0];
    setCurrentLesson((prev) => prev || preferred);
  }, [course, progress]);

  const allLessons = useMemo(() => (course ? flattenLessons(course.sections) : []), [course]);
  const completedSet = useMemo(() => new Set(progress?.completedLessonIds || []), [progress]);

  async function markComplete() {
    if (!currentLesson) return;
    const res = await api.post('/progress/complete', {
      courseId: Number(courseId),
      lessonId: currentLesson.id
    });
    setProgress(res.data.data);
  }

  function move(direction) {
    if (!currentLesson) return;
    const idx = allLessons.findIndex((l) => l.id === currentLesson.id);
    const nextIndex = direction === 'next' ? idx + 1 : idx - 1;
    if (nextIndex >= 0 && nextIndex < allLessons.length) {
      setCurrentLesson(allLessons[nextIndex]);
    }
  }

  if (!course) return <main className="container-app py-8 text-sm text-slate-600">Loading learning content...</main>;

  return (
    <main className="container-app py-8">
      <div className="mb-4 rounded-lg border border-slate-200 bg-white p-4">
        <h1 className="text-2xl font-bold text-ink">{course.title}</h1>
        <div className="mt-3">
          <ProgressBar percentage={progress?.percentage || 0} />
        </div>
      </div>

      <div className="flex flex-col gap-4 lg:flex-row">
        <section className="flex-1 space-y-3 rounded-lg border border-slate-200 bg-white p-4">
          {currentLesson ? (
            <>
              <YouTubePlayer videoId={currentLesson.youtubeVideoId} onEnded={markComplete} />
              <h2 className="text-xl font-semibold">{currentLesson.title}</h2>
              <p className="text-sm text-slate-600">Section: {currentLesson.sectionTitle}</p>
              <div className="flex gap-2">
                <button onClick={() => move('prev')} className="btn-outline">Previous</button>
                <button onClick={markComplete} className="btn-primary">Mark Complete</button>
                <button onClick={() => move('next')} className="btn-outline">Next</button>
              </div>
            </>
          ) : (
            <p>No lessons found for this course.</p>
          )}
        </section>

        <LessonSidebar
          sections={course.sections}
          currentLessonId={currentLesson?.id}
          completedLessonIds={completedSet}
          onSelectLesson={setCurrentLesson}
        />
      </div>
    </main>
  );
}
