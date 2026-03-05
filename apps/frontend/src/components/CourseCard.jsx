import { Link } from 'react-router-dom';

export default function CourseCard({ course, onEnroll }) {
  return (
    <article className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <img src={course.thumbnail} alt={course.title} className="h-44 w-full object-cover" />
      <div className="p-4">
        <h3 className="line-clamp-2 text-base font-bold">{course.title}</h3>
        <p className="mt-1 text-xs text-slate-600">by {course.instructor?.name || 'Instructor'}</p>
        <p className="mt-2 line-clamp-2 text-sm text-slate-700">{course.description}</p>
        <div className="mt-4 flex items-center justify-between gap-2">
          <Link to={`/courses/${course.id}`} className="text-sm font-semibold text-brand">
            View details
          </Link>
          {onEnroll && (
            <button onClick={() => onEnroll(course.id)} className="btn-primary">
              Enroll
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
