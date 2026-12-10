import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import { auth, googleProvider } from '../lib/firebase';
import { isSupabaseEnabled, supabase } from '../lib/supabase';

const ADMIN_EMAIL = 'kouyecarlos@gmail.com';

export interface AuthUser {
  uid: string;
  email: string | null;
  displayName: string | null;
  emailVerified: boolean;
}

export type AuthMode = 'supabase' | 'firebase';

interface AuthContextValue {
  authMode: AuthMode;
  user: AuthUser | null;
  authReady: boolean;
  isAdmin: boolean;
  authError: string | null;
  clearAuthError: () => void;
  signInWithEmailPassword: (email: string, password: string) => Promise<boolean>;
  signInWithGoogle: () => Promise<void>;
  signOutAdmin: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue>({
  authMode: isSupabaseEnabled ? 'supabase' : 'firebase',
  user: null,
  authReady: false,
  isAdmin: false,
  authError: null,
  clearAuthError: () => {},
  signInWithEmailPassword: async () => false,
  signInWithGoogle: async () => {},
  signOutAdmin: async () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const authMode: AuthMode = isSupabaseEnabled ? 'supabase' : 'firebase';
  const [user, setUser] = useState<AuthUser | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    if (authMode === 'supabase' && supabase) {
      let mounted = true;
      supabase.auth
        .getSession()
        .then(({ data }) => {
          if (!mounted) return;
          const sbUser = data.session?.user;
          setUser(
            sbUser
              ? {
                  uid: sbUser.id,
                  email: sbUser.email ?? null,
                  displayName:
                    (sbUser.user_metadata?.full_name as string | undefined) || null,
                  emailVerified: Boolean(sbUser.email_confirmed_at),
                }
              : null,
          );
          setAuthReady(true);
        })
        .catch(() => {
          if (mounted) {
            setUser(null);
            setAuthReady(true);
          }
        });

      const {
        data: { subscription },
      } = supabase.auth.onAuthStateChange((_event, session) => {
        if (!mounted) return;
        const sbUser = session?.user;
        setUser(
          sbUser
            ? {
                uid: sbUser.id,
                email: sbUser.email ?? null,
                displayName:
                  (sbUser.user_metadata?.full_name as string | undefined) || null,
                emailVerified: Boolean(sbUser.email_confirmed_at),
              }
            : null,
        );
        setAuthReady(true);
      });

      return () => {
        mounted = false;
        subscription.unsubscribe();
      };
    }

    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(
        firebaseUser
          ? {
              uid: firebaseUser.uid,
              email: firebaseUser.email,
              displayName: firebaseUser.displayName,
              emailVerified: firebaseUser.emailVerified,
            }
          : null,
      );
      setAuthReady(true);
    });
    return unsubscribe;
  }, [authMode]);

  const isAdmin =
    authMode === 'supabase'
      ? Boolean(user)
      : Boolean(user && user.email === ADMIN_EMAIL && user.emailVerified);

  const clearAuthError = () => setAuthError(null);

  const signInWithEmailPassword = async (email: string, password: string): Promise<boolean> => {
    setAuthError(null);
    if (!supabase) {
      setAuthError('Service d’authentification indisponible.');
      return false;
    }
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (error) {
        setAuthError('Identifiants invalides.');
        return false;
      }
      return true;
    } catch {
      setAuthError('Identifiants invalides.');
      return false;
    }
  };

  const signInWithGoogle = async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch {
      setAuthError('Connexion impossible pour le moment.');
    }
  };

  const signOutAdmin = async () => {
    setAuthError(null);
    if (authMode === 'supabase' && supabase) {
      await supabase.auth.signOut();
      return;
    }
    await signOut(auth);
  };

  return (
    <AuthContext.Provider
      value={{
        authMode,
        user,
        authReady,
        isAdmin,
        authError,
        clearAuthError,
        signInWithEmailPassword,
        signInWithGoogle,
        signOutAdmin,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
