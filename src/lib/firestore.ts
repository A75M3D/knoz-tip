import { addDoc, collection, doc, getDocs, orderBy, query, setDoc, limit, type DocumentData } from 'firebase/firestore';
import { db, firebaseEnabled } from './firebase';

export type MaterialInput = { name: string; description: string; videoUrl: string; pdfUrl: string; imageUrl: string; lessons: number; free: boolean; price: number; currency: 'SDG' | 'USD' };
export type ExamInput = { title: string; subject: string; durationMinutes: number; questions: number; maxScore: number; items?: Array<{ text: string; type: 'single' | 'multiple'; options: string[]; correct: number[] }> };
export type LeaderboardEntry = { id: string; name: string; avatar?: string; progress: number; score: number; streak: number };

export async function saveStudentProgress(uid: string, progress: number) {
  if (!db || !firebaseEnabled) return false;
  await setDoc(doc(db, 'users', uid), { progress: Number(progress), updatedAt: new Date().toISOString() }, { merge: true });
  return true;
}
export async function createMaterial(input: MaterialInput) {
  if (!db || !firebaseEnabled) return false;
  await addDoc(collection(db, 'materials'), { ...input, lessons: Number(input.lessons), createdAt: new Date().toISOString(), published: true });
  return true;
}
export async function createExam(input: ExamInput) {
  if (!db || !firebaseEnabled) return false;
  await addDoc(collection(db, 'exams'), { ...input, durationMinutes: Number(input.durationMinutes), questions: Number(input.questions), maxScore: Number(input.maxScore), createdAt: new Date().toISOString(), published: true });
  return true;
}
export async function getLeaderboard(): Promise<LeaderboardEntry[]> {
  if (!db || !firebaseEnabled) return [];
  const snapshot = await getDocs(query(collection(db, 'leaderboard'), orderBy('progress', 'desc'), limit(10)));
  return snapshot.docs.map((item) => ({ id: item.id, ...(item.data() as Omit<LeaderboardEntry, 'id'>) }));
}
export function average(values: number[]) { return values.length ? Math.round(values.reduce((sum, value) => sum + value, 0) / values.length) : 0; }
export function highest(values: number[]) { return values.length ? Math.max(...values) : 0; }
export function isFirestoreReady() { return firebaseEnabled && Boolean(db); }
export async function getResultStats() {
  if (!db || !firebaseEnabled) return { average: 89, highest: 98, activeStudents: 128 };
  const snapshot = await getDocs(collection(db, 'results'));
  const scores = snapshot.docs.map((item) => Number(item.data().score ?? 0)).filter((score) => Number.isFinite(score));
  return { average: average(scores), highest: highest(scores), activeStudents: new Set(snapshot.docs.map((item) => item.data().userId).filter(Boolean)).size };
}
export function asData<T extends DocumentData>(data: DocumentData) { return data as T; }
