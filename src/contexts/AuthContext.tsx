import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { AuthError, Session, User as SupabaseUser, Provider } from '@supabase/supabase-js';
import { Database } from '../types/supabase';

type Profile = Database['public']['Tables']['profiles']['Row'];
export type AppUser = SupabaseUser & Profile;

interface AuthContextType {
  user: AppUser | null;
  login: (credentials: { email: string, password: string }) => Promise<{ error: AuthError | null }>;
  signup: (credentials: { email: string, password: string, data: { full_name: string, phone: string } }) => Promise<{ error: AuthError | null }>;
  logout: () => Promise<{ error: AuthError | null }>;
  signInWithProvider: (provider: Provider) => Promise<{ error: AuthError | null }>;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<AppUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const getSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        await fetchAndSetUser(session);
      } else {
        setIsLoading(false);
      }
    };

    getSession();

    const { data: authListener } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (session) {
        await fetchAndSetUser(session);
      } else {
        setUser(null);
        setIsLoading(false);
      }
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  const fetchAndSetUser = async (session: Session) => {
    setIsLoading(true);
    const { data: profile, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', session.user.id)
      .single();

    if (error) {
      console.error('Error fetching profile:', error);
      setUser(null);
    } else if (profile) {
      setUser({ ...session.user, ...profile });
    }
    setIsLoading(false);
  };

  const login = async ({ email, password }: { email: string, password: string }) => {
    setIsLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setIsLoading(false);
    return { error };
  };

  const signup = async ({ email, password, data }: { email: string, password: string, data: { full_name: string, phone: string } }) => {
    setIsLoading(true);
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: data.full_name,
          phone: data.phone,
        },
        emailRedirectTo: `${window.location.origin}/dashboard`
      }
    });
    setIsLoading(false);
    return { error };
  };

  const logout = async () => {
    setIsLoading(true);
    const { error } = await supabase.auth.signOut();
    setIsLoading(false);
    return { error };
  };

  const signInWithProvider = async (provider: Provider) => {
    setIsLoading(true);
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${window.location.origin}/dashboard`,
      },
    });
    setIsLoading(false);
    return { error };
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, signInWithProvider, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};
