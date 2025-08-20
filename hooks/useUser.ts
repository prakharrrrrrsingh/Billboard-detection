import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Tables } from '../lib/supabase';

export interface User extends Tables<'users'> {
  // Add any additional computed properties
}

export function useUser(userId: string) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadUser = async () => {
    try {
      setLoading(true);
      const { data, error: supabaseError } = await supabase
        .from('users')
        .select('*')
        .eq('id', userId)
        .single();

      if (supabaseError) {
        throw supabaseError;
      }

      setUser(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load user');
    } finally {
      setLoading(false);
    }
  };

  const updateUserPoints = async (pointsToAdd: number) => {
    if (!user) return;

    try {
      const { data, error: supabaseError } = await supabase
        .from('users')
        .update({
          points: user.points + pointsToAdd,
          total_reports: user.total_reports + 1,
        })
        .eq('id', userId)
        .select()
        .single();

      if (supabaseError) {
        throw supabaseError;
      }

      setUser(data);
    } catch (err) {
      console.error('Failed to update user points:', err);
    }
  };

  useEffect(() => {
    if (userId) {
      loadUser();
    }
  }, [userId]);

  return {
    user,
    loading,
    error,
    loadUser,
    updateUserPoints,
  };
}