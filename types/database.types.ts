export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      campaigns: {
        Row: {
          id: string
          slug: string
          name: string
          type: 'presidencial' | 'congreso' | 'gobernacion' | 'alcaldia' | 'concejo'
          candidate_name: string
          party: string | null
          logo_url: string | null
          start_date: string
          election_date: string
          status: 'draft' | 'active' | 'archived'
          max_users: number
          max_electors: number
          settings: Json
          created_by: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          slug: string
          name: string
          type: 'presidencial' | 'congreso' | 'gobernacion' | 'alcaldia' | 'concejo'
          candidate_name: string
          party?: string | null
          logo_url?: string | null
          start_date: string
          election_date: string
          status?: 'draft' | 'active' | 'archived'
          max_users?: number
          max_electors?: number
          settings?: Json
          created_by?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          slug?: string
          name?: string
          type?: 'presidencial' | 'congreso' | 'gobernacion' | 'alcaldia' | 'concejo'
          candidate_name?: string
          party?: string | null
          logo_url?: string | null
          start_date?: string
          election_date?: string
          status?: 'draft' | 'active' | 'archived'
          max_users?: number
          max_electors?: number
          settings?: Json
          created_by?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      profiles: {
        Row: {
          id: string
          full_name: string
          avatar_url: string | null
          phone: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          full_name: string
          avatar_url?: string | null
          phone?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          full_name?: string
          avatar_url?: string | null
          phone?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      campaign_members: {
        Row: {
          id: string
          campaign_id: string
          user_id: string
          role: 'owner' | 'admin' | 'coordinador' | 'lider' | 'encuestador' | 'viewer'
          territory_id: string | null
          status: 'invited' | 'active' | 'suspended'
          invited_by: string | null
          invited_at: string | null
          joined_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          campaign_id: string
          user_id: string
          role: 'owner' | 'admin' | 'coordinador' | 'lider' | 'encuestador' | 'viewer'
          territory_id?: string | null
          status?: 'invited' | 'active' | 'suspended'
          invited_by?: string | null
          invited_at?: string | null
          joined_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          campaign_id?: string
          user_id?: string
          role?: 'owner' | 'admin' | 'coordinador' | 'lider' | 'encuestador' | 'viewer'
          territory_id?: string | null
          status?: 'invited' | 'active' | 'suspended'
          invited_by?: string | null
          invited_at?: string | null
          joined_at?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      // Agregar más tablas según necesites
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}