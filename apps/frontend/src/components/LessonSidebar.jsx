export default function LessonSidebar({ sections, currentLessonId, completedLessonIds, onSelectLesson }) {
  return (
    <aside className="w-full rounded-lg border border-slate-200 bg-white p-3 lg:w-80">
      <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-slate-600">Course content</h3>
      <div className="max-h-[65vh] space-y-3 overflow-auto">
        {sections.map((section) => (
          <div key={section.id}>
            <p className="mb-1 text-sm font-semibold text-slate-800">{section.order}. {section.title}</p>
            <div className="space-y-1">
              {section.lessons.map((lesson) => {
                const active = lesson.id === currentLessonId;
                const done = completedLessonIds.has(lesson.id);
                return (
                  <button
                    key={lesson.id}
                    onClick={() => onSelectLesson(lesson)}
                    className={`w-full rounded-md border px-2 py-2 text-left text-sm ${
                      active
                        ? 'border-brand bg-brand text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {lesson.order}. {lesson.title} {done ? '(Done)' : ''}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}
