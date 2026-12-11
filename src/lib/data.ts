export type Subject = { id: string; name: string; en: string; lessons: number; progress: number; theme: string; icon: string };
export type Quiz = { title: string; subject: string; questions: number; difficulty: string; score: string };
export const mockSubjects: Subject[] = [
  { id: 'anatomy', name: 'التشريح', en: 'ANATOMY', lessons: 12, progress: 72, theme: 'from-teal-600 to-sky-900', icon: '✚' },
  { id: 'physio', name: 'وظائف الأعضاء', en: 'PHYSIOLOGY', lessons: 18, progress: 48, theme: 'from-amber-500 to-orange-600', icon: '♥' },
  { id: 'biochem', name: 'الكيمياء الحيوية', en: 'BIOCHEMISTRY', lessons: 10, progress: 30, theme: 'from-blue-400 to-indigo-700', icon: '⚗' },
  { id: 'histology', name: 'علم الأنسجة', en: 'HISTOLOGY', lessons: 14, progress: 12, theme: 'from-pink-400 to-rose-800', icon: '◉' },
  { id: 'embryology', name: 'علم الأجنة', en: 'EMBRYOLOGY', lessons: 9, progress: 0, theme: 'from-teal-500 to-cyan-900', icon: '✦' },
  { id: 'cell', name: 'الأحياء الخلوية', en: 'CELL BIOLOGY', lessons: 11, progress: 0, theme: 'from-blue-400 to-indigo-700', icon: '◌' },
];
export const mockQuizzes: Quiz[] = [
  { title: 'أساسيات التشريح', subject: 'التشريح', questions: 10, difficulty: 'متوسط', score: '86%' },
  { title: 'الجهاز القلبي الوعائي', subject: 'وظائف الأعضاء', questions: 15, difficulty: 'متقدم', score: '--' },
  { title: 'مراجعة الأسبوع', subject: 'متنوع', questions: 20, difficulty: 'سهل', score: '92%' },
];
export type StudentProgress = { completed: number; streak: number; lastVisited: string };
export const defaultProgress: StudentProgress = { completed: 12, streak: 7, lastVisited: new Date().toISOString() };
