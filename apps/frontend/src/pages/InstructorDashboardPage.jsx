import { useEffect, useState } from 'react';
import api from '../api/axios';

export default function InstructorDashboardPage() {
  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState({
    title: '',
    description: '',
    thumbnail: '',
    category: '',
    totalDuration: 0
  });

  async function loadCourses() {
    const res = await api.get('/courses');
    setCourses(res.data.data.items);
  }

  useEffect(() => {
    loadCourses();
  }, []);

  async function createCourse(e) {
    e.preventDefault();
    await api.post('/courses', { ...form, totalDuration: Number(form.totalDuration) });
    setForm({ title: '', description: '', thumbnail: '', category: '', totalDuration: 0 });
    loadCourses();
  }

  return (
    <main className="container-app py-8">
      <h1 className="mb-2 text-3xl font-bold">Instructor Dashboard</h1>
      <p className="mb-4 text-sm text-slate-600">Create and manage courses with section-based curriculum.</p>
      <form onSubmit={createCourse} className="mb-6 grid gap-2 rounded-xl border border-slate-200 bg-white p-4 md:grid-cols-2">
        <input placeholder="Title" className="rounded-md border border-slate-300 p-2.5 text-sm" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <input placeholder="Category" className="rounded-md border border-slate-300 p-2.5 text-sm" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
        <input placeholder="Thumbnail URL" className="rounded-md border border-slate-300 p-2.5 text-sm" value={form.thumbnail} onChange={(e) => setForm({ ...form, thumbnail: e.target.value })} />
        <input placeholder="Duration" type="number" className="rounded-md border border-slate-300 p-2.5 text-sm" value={form.totalDuration} onChange={(e) => setForm({ ...form, totalDuration: e.target.value })} />
        <textarea placeholder="Description" className="rounded-md border border-slate-300 p-2.5 text-sm md:col-span-2" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <button className="btn-primary md:col-span-2">Create Course</button>
      </form>

      <div className="space-y-3">
        {courses.map((course) => (
          <div key={course.id} className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <p className="font-semibold text-ink">{course.title}</p>
            <p className="text-sm text-slate-600">{course.category}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
