import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <main>
      <section className="border-b bg-[#1c1d1f] text-white">
        <div className="container-app grid gap-8 py-16 md:grid-cols-2 md:py-24">
          <div>
            <h1 className="text-4xl font-bold leading-tight md:text-5xl">Skills that drive your career forward</h1>
            <p className="mt-4 max-w-xl text-sm text-slate-200 md:text-base">
              Structured, progress-based learning with instructor curated paths and embedded YouTube lessons.
            </p>
            <Link to="/courses" className="mt-7 inline-block rounded-md bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-brandDark">
              Start Learning
            </Link>
          </div>
          <div className="rounded-xl border border-white/15 bg-white/10 p-6 backdrop-blur">
            <p className="text-sm font-semibold text-slate-300">What you get</p>
            <ul className="mt-4 space-y-3 text-sm text-slate-100">
              <li>Role-based LMS for students and instructors</li>
              <li>Course, section, and lesson sequencing</li>
              <li>YouTube lesson playback with completion tracking</li>
              <li>Progress resume from last incomplete lesson</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="container-app py-10">
        <h2 className="text-2xl font-bold">Top categories</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {['Development', 'Data Science', 'Design', 'Business'].map((cat) => (
            <div key={cat} className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
              <p className="font-semibold">{cat}</p>
              <p className="mt-1 text-sm text-slate-600">Curated learning tracks and practical lessons.</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
