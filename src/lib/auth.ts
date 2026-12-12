import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, updatePassword, updateProfile, type User } from 'firebase/auth';
import { auth, firebaseEnabled } from './firebase';

export type AppUser = { uid: string; email: string; name: string; photoUrl?: string; isAdmin: boolean };
const ADMIN_EMAIL = 'admin@knooz.tibb';
async function mapUser(user: User): Promise<AppUser> { const token = await user.getIdTokenResult(); return { uid: user.uid, email: user.email ?? '', name: user.displayName ?? user.email?.split('@')[0] ?? 'طالب', photoUrl: user.photoURL ?? undefined, isAdmin: Boolean(token.claims.admin) || user.email === ADMIN_EMAIL }; }
export async function signIn(email: string, password: string): Promise<AppUser> { if (firebaseEnabled && auth) { const result = await signInWithEmailAndPassword(auth, email, password); return mapUser(result.user); } if (email && password.length >= 6) { const demo: AppUser = { uid: 'demo-student', email, name: email.split('@')[0], isAdmin: email === ADMIN_EMAIL }; localStorage.setItem('knooz-user', JSON.stringify(demo)); return demo; } throw new Error('استخدم بريداً صحيحاً وكلمة مرور من 6 أحرف على الأقل.'); }
export async function signUp(name: string, email: string, password: string): Promise<AppUser> { if (firebaseEnabled && auth) { const result = await createUserWithEmailAndPassword(auth, email, password); await updateProfile(result.user, { displayName: name }); return mapUser(result.user); } if (!name || !email || password.length < 6) throw new Error('أكمل البيانات واستخدم كلمة مرور من 6 أحرف على الأقل.'); const demo: AppUser = { uid: `demo-${Date.now()}`, email, name, isAdmin: false }; localStorage.setItem('knooz-user', JSON.stringify(demo)); return demo; }
export async function logOut() { if (firebaseEnabled && auth) await signOut(auth); localStorage.removeItem('knooz-user'); localStorage.removeItem('knooz-admin-session'); }
export function getStoredUser(): AppUser | null { try { return JSON.parse(localStorage.getItem('knooz-user') || 'null') as AppUser | null; } catch { return null; } }

export async function changePassword(password: string) { if (firebaseEnabled && auth?.currentUser) { await updatePassword(auth.currentUser, password); return; } if (password.length < 6) throw new Error('استخدم كلمة مرور من 6 أحرف على الأقل.'); localStorage.setItem('knooz-demo-password-updated', 'true'); }
