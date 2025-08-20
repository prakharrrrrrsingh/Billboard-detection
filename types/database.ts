export interface Database {
  public: {
    Tables: {
      billboards: {
        Row: {
          id: string;
          name: string;
          latitude: number;
          longitude: number;
          permitted: boolean;
          max_width: number;
          max_height: number;
          license_number: string;
          expiry_date: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          latitude: number;
          longitude: number;
          permitted?: boolean;
          max_width: number;
          max_height: number;
          license_number: string;
          expiry_date: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          latitude?: number;
          longitude?: number;
          permitted?: boolean;
          max_width?: number;
          max_height?: number;
          license_number?: string;
          expiry_date?: string;
          created_at?: string;
        };
      };
      reports: {
        Row: {
          id: string;
          user_id: string;
          image_url: string;
          latitude: number;
          longitude: number;
          violation_type: string;
          ai_confidence: number;
          description: string;
          status: 'pending' | 'verified' | 'rejected';
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          image_url: string;
          latitude: number;
          longitude: number;
          violation_type: string;
          ai_confidence: number;
          description: string;
          status?: 'pending' | 'verified' | 'rejected';
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          image_url?: string;
          latitude?: number;
          longitude?: number;
          violation_type?: string;
          ai_confidence?: number;
          description?: string;
          status?: 'pending' | 'verified' | 'rejected';
          created_at?: string;
        };
      };
      users: {
        Row: {
          id: string;
          email: string;
          points: number;
          total_reports: number;
          verified_reports: number;
          created_at: string;
        };
        Insert: {
          id: string;
          email: string;
          points?: number;
          total_reports?: number;
          verified_reports?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          points?: number;
          total_reports?: number;
          verified_reports?: number;
          created_at?: string;
        };
      };
    };
  };
}