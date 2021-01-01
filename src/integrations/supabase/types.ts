export type Database = {
  public: {
    Tables: {
      products: {
        Row: {
          created_at: string | null;
          id: string;
          name: string;
          quantity: number;
          user_id: string;
        };
        Insert: {
          created_at?: string | null;
          id: string;
          name: string;
          quantity?: number;
          user_id: string;
        };
        Update: {
          created_at?: string | null;
          id?: string;
          name?: string;
          quantity?: number;
          user_id?: string;
        };
        Relationships: [];
      };
      profiles: {
        Row: {
          avatar_url: string | null;
          id: string;
          updated_at: string | null;
          username: string | null;
        };
        Insert: {
          avatar_url?: string | null;
          id: string;
          updated_at?: string | null;
          username?: string | null;
        };
        Update: {
          avatar_url?: string | null;
          id?: string;
          updated_at?: string | null;
          username?: string | null;
        };
        Relationships: [];
      };
      needles: {
        Row: {
          id: string;
          blank: string;
          shank: number;
          created_at: string | null;
        };
        Insert: {
          id?: string;
          blank: string;
          shank: number;
          created_at?: string | null;
        };
        Update: {
          id?: string;
          blank?: string;
          shank?: number;
          created_at?: string | null;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};