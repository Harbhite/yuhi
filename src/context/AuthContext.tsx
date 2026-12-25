import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut as firebaseSignOut,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import { auth, db, googleProvider, testConnection } from '../lib/firebase';
import { OperationType, handleFirestoreError } from '../lib/firestoreErrors';
import { UnionRole, UnionUserProfile } from '../types/uisu';

const BOOTSTRAP_ADMIN_EMAIL = 'theharbystud@gmail.com';
const OFFICER_ROLES: UnionRole[] = [
  'src_rep',
  'house_officer',
  'executive',
  'treasurer',
  'press_editor',
  'admin',
];

interface AuthContextValue {
  user: User | null;
  profile: UnionUserProfile | null;
  authReady: boolean;
  authError: string | null;
  isOfficer: boolean;
  isAdmin: boolean;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

async function ensureUserProfile(firebaseUser: User): Promise<UnionUserProfile> {
  const ref = doc(db, 'users', firebaseUser.uid);
  const isBootstrap =
    firebaseUser.emailVerified && firebaseUser.email === BOOTSTRAP_ADMIN_EMAIL;

  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      const data = snap.data() as {
        uid: string;
        displayName: string;
        role: UnionRole;
        hallOrFaculty?: string;
      };
      return {
        uid: data.uid,
        displayName: data.displayName,
        role: isBootstrap ? 'admin' : data.role,
        hallOrFaculty: data.hallOrFaculty,
      };
    }

    const newProfile = {
      uid: firebaseUser.uid,
      displayName: (firebaseUser.displayName || 'UI Student').slice(0, 120),
      role: (isBootstrap ? 'admin' : 'student') as UnionRole,
      hallOrFaculty: '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    await setDoc(ref, newProfile);
    return {
      uid: newProfile.uid,
      displayName: newProfile.displayName,
      role: newProfile.role,
      hallOrFaculty: '',
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `users/${firebaseUser.uid}`);
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UnionUserProfile | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    void testConnection();
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      setAuthError(null);
      if (!nextUser) {
        setProfile(null);
        setAuthReady(true);
        return;
      }
      try {
        const p = await ensureUserProfile(nextUser);
        setProfile(p);
      } catch (err) {
        console.error('Profile sync failed:', err);
        setProfile({
          uid: nextUser.uid,
          displayName: nextUser.displayName || 'UI Student',
          role:
            nextUser.emailVerified && nextUser.email === BOOTSTRAP_ADMIN_EMAIL
              ? 'admin'
              : 'student',
        });
      } finally {
        setAuthReady(true);
      }
    });
    return unsubscribe;
  }, []);

  const signInWithGoogle = async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Sign-in cancelled or failed.';
      setAuthError(msg);
    }
  };

  const signOut = async () => {
    await firebaseSignOut(auth);
  };

  const refreshProfile = async () => {
    if (!auth.currentUser) return;
    const p = await ensureUserProfile(auth.currentUser);
    setProfile(p);
  };

  const isAdmin = profile?.role === 'admin';
  const isOfficer = !!profile && OFFICER_ROLES.includes(profile.role);

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        authReady,
        authError,
        isOfficer,
        isAdmin,
        signInWithGoogle,
        signOut,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
