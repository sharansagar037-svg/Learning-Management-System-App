import { useEffect, useState } from 'react';
import CourseCard from '../components/CourseCard';
import api from '../api/axios';

export default function CourseListPage() {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');

  async function loadCourses() {
    const res = await api.get('/courses', { params: { search, category } });
    setCourses(res.data.data.items);
  }

  useEffect(() => {
    loadCourses();
  }, []);

  return (
    <main className="container-app py-8">
      <div className="mb-3">
        <h1 className="text-3xl font-bold">All Courses</h1>
        <p className="mt-1 text-sm text-slate-600">Discover structured learning paths from instructors.</p>
      </div>
      <div className="mb-6 grid gap-3 rounded-xl border border-slate-200 bg-white p-4 md:grid-cols-3">
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search courses" className="rounded-md border border-slate-300 p-2.5 text-sm" />
        <input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Filter by category" className="rounded-md border border-slate-300 p-2.5 text-sm" />
        <button onClick={loadCourses} className="btn-primary">Apply filters</button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </main>
  );
}
