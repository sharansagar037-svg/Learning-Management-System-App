import { useEffect, useState } from 'react';
import api from '../api/axios';

export function useProgress(courseId, studentId) {
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!courseId || !studentId) return;

    setLoading(true);
    api
      .get(`/progress/${courseId}/${studentId}`)
      .then((res) => setProgress(res.data.data))
      .catch(() => setProgress(null))
      .finally(() => setLoading(false));
  }, [courseId, studentId]);

  return { progress, loading, setProgress };
}
