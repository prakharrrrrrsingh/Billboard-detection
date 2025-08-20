import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Tables } from '../lib/supabase';

export interface Report extends Tables<'reports'> {
  // Add any additional computed properties
}

export function useReports() {
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadReports = async () => {
    try {
      setLoading(true);
      const { data, error: supabaseError } = await supabase
        .from('reports')
        .select('*')
        .order('created_at', { ascending: false });

      if (supabaseError) {
        throw supabaseError;
      }

      setReports(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load reports');
    } finally {
      setLoading(false);
    }
  };

  const submitReport = async (reportData: {
    imageUri: string;
    latitude: number;
    longitude: number;
    violations: Array<{
      type: string;
      confidence: number;
      description: string;
      severity: string;
    }>;
  }) => {
    try {
      // In a real implementation, we would upload the image to storage first
      const imageUrl = reportData.imageUri;
      
      const { data, error: supabaseError } = await supabase
        .from('reports')
        .insert({
          user_id: 'mock-user-id', // Would get from auth
          image_url: imageUrl,
          latitude: reportData.latitude,
          longitude: reportData.longitude,
          violation_type: reportData.violations[0]?.type || 'Unknown',
          ai_confidence: reportData.violations[0]?.confidence || 0,
          description: reportData.violations.map(v => v.description).join('; '),
          status: 'pending',
        })
        .select()
        .single();

      if (supabaseError) {
        throw supabaseError;
      }

      await loadReports();
      return data;
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Failed to submit report');
    }
  };

  useEffect(() => {
    loadReports();
  }, []);

  return {
    reports,
    loading,
    error,
    loadReports,
    submitReport,
  };
}