export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      activity_events: {
        Row: {
          created_at: string
          event_type: string
          id: string
          ip: string | null
          metadata: NonNullable<Json>
          session_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_type: string
          id?: string
          ip?: string | null
          metadata?: NonNullable<Json>
          session_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          event_type?: string
          id?: string
          ip?: string | null
          metadata?: NonNullable<Json>
          session_id?: string
          user_id?: string
        }
        Relationships: []
      }
      audit_section_notes: {
        Row: {
          audit_id: string
          body: string
          owner_id: string
          section_key: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          audit_id: string
          body: string
          owner_id: string
          section_key: string
          updated_at?: string
        }
        Update: {
          audit_id?: string
          body?: string
          owner_id?: string
          section_key?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "audit_section_notes_audit_id_fkey"
            columns: ["audit_id"]
            isOneToOne: false
            referencedRelation: "audits"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_section_summaries: {
        Row: {
          audit_id: string
          owner_id: string
          section_key: string
          summary_text: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          audit_id: string
          owner_id: string
          section_key: string
          summary_text: string
          updated_at?: string
        }
        Update: {
          audit_id?: string
          owner_id?: string
          section_key?: string
          summary_text?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "audit_section_summaries_audit_id_fkey"
            columns: ["audit_id"]
            isOneToOne: false
            referencedRelation: "audits"
            referencedColumns: ["id"]
          },
        ]
      }
      audits: {
        Row: {
          created_at: string
          id: string
          name: string
          owner_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          owner_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          owner_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      business_briefs: {
        Row: {
          average_deal_size: string
          business_name: string
          created_at: string
          goal_amount: number | null
          goal_by: string | null
          goal_notes: string
          goal_period: string | null
          how_you_sell: string
          id: string
          ideal_client: string
          owner_id: string
          sales_cycle: string
          updated_at: string
          website: string
          whos_selling: string
          your_offer: string
        }
        ComputedFields: never
        Insert: {
          average_deal_size?: string
          business_name?: string
          created_at?: string
          goal_amount?: number | null
          goal_by?: string | null
          goal_notes?: string
          goal_period?: string | null
          how_you_sell?: string
          id?: string
          ideal_client?: string
          owner_id: string
          sales_cycle?: string
          updated_at?: string
          website?: string
          whos_selling?: string
          your_offer?: string
        }
        Update: {
          average_deal_size?: string
          business_name?: string
          created_at?: string
          goal_amount?: number | null
          goal_by?: string | null
          goal_notes?: string
          goal_period?: string | null
          how_you_sell?: string
          id?: string
          ideal_client?: string
          owner_id?: string
          sales_cycle?: string
          updated_at?: string
          website?: string
          whos_selling?: string
          your_offer?: string
        }
        Relationships: []
      }
      coaching_messages: {
        Row: {
          body: string
          created_at: string
          id: string
          owner_id: string
          sender_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          id?: string
          owner_id: string
          sender_id: string
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          owner_id?: string
          sender_id?: string
        }
        Relationships: []
      }
      coaching_notifications: {
        Row: {
          email_queued_at: string | null
          last_message_id: string
          last_notified_at: string
          owner_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          email_queued_at?: string | null
          last_message_id: string
          last_notified_at: string
          owner_id: string
          updated_at?: string
        }
        Update: {
          email_queued_at?: string | null
          last_message_id?: string
          last_notified_at?: string
          owner_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      coaching_tasks: {
        Row: {
          created_at: string
          created_by: string | null
          done: boolean
          done_at: string | null
          id: string
          owner_id: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          done?: boolean
          done_at?: string | null
          id?: string
          owner_id: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          done?: boolean
          done_at?: string | null
          id?: string
          owner_id?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      content_review_assets: {
        Row: {
          audit_id: string
          body_text: string | null
          category: string
          created_at: string
          id: string
          input_type: string
          owner_id: string
          review_status: string
          storage_path: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          audit_id: string
          body_text?: string | null
          category: string
          created_at?: string
          id?: string
          input_type: string
          owner_id: string
          review_status?: string
          storage_path?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          audit_id?: string
          body_text?: string | null
          category?: string
          created_at?: string
          id?: string
          input_type?: string
          owner_id?: string
          review_status?: string
          storage_path?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "content_review_assets_audit_id_fkey"
            columns: ["audit_id"]
            isOneToOne: false
            referencedRelation: "audits"
            referencedColumns: ["id"]
          },
        ]
      }
      content_review_notes: {
        Row: {
          asset_id: string
          author_id: string | null
          body: string
          created_at: string
          id: string
          owner_id: string
          source: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          asset_id: string
          author_id?: string | null
          body: string
          created_at?: string
          id?: string
          owner_id: string
          source?: string
          status?: string
          updated_at?: string
        }
        Update: {
          asset_id?: string
          author_id?: string | null
          body?: string
          created_at?: string
          id?: string
          owner_id?: string
          source?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "content_review_notes_asset_id_fkey"
            columns: ["asset_id"]
            isOneToOne: false
            referencedRelation: "content_review_assets"
            referencedColumns: ["id"]
          },
        ]
      }
      daily_log_entries: {
        Row: {
          calls_made: number
          connects: number
          created_at: string
          emails_sent: number
          entry_date: string
          id: string
          meetings_booked: number
          mit_done: boolean
          mood: string | null
          owner_id: string
          revenue: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          calls_made?: number
          connects?: number
          created_at?: string
          emails_sent?: number
          entry_date: string
          id?: string
          meetings_booked?: number
          mit_done?: boolean
          mood?: string | null
          owner_id: string
          revenue?: number
          updated_at?: string
        }
        Update: {
          calls_made?: number
          connects?: number
          created_at?: string
          emails_sent?: number
          entry_date?: string
          id?: string
          meetings_booked?: number
          mit_done?: boolean
          mood?: string | null
          owner_id?: string
          revenue?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      owner_settings: {
        Row: {
          currency: string | null
          owner_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          currency?: string | null
          owner_id: string
          updated_at?: string
        }
        Update: {
          currency?: string | null
          owner_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          account_status: string
          created_at: string
          email: string
          full_name: string | null
          id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          account_status?: string
          created_at?: string
          email: string
          full_name?: string | null
          id: string
          updated_at?: string
        }
        Update: {
          account_status?: string
          created_at?: string
          email?: string
          full_name?: string | null
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      resources: {
        Row: {
          category: string | null
          created_at: string
          description: string | null
          file_name: string
          file_path: string
          file_size: number
          id: string
          title: string
          updated_at: string
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string
          description?: string | null
          file_name: string
          file_path: string
          file_size?: number
          id?: string
          title: string
          updated_at?: string
          uploaded_by?: string | null
        }
        Update: {
          category?: string | null
          created_at?: string
          description?: string | null
          file_name?: string
          file_path?: string
          file_size?: number
          id?: string
          title?: string
          updated_at?: string
          uploaded_by?: string | null
        }
        Relationships: []
      }
      respondent_sessions: {
        Row: {
          completed_at: string | null
          consent: Json | null
          created_at: string
          expires_at: string | null
          id: string
          owner_id: string
          payload: NonNullable<Json>
          respondent_email: string | null
          respondent_name: string | null
          result: Json | null
          status: string
          token: string
          tool_key: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          consent?: Json | null
          created_at?: string
          expires_at?: string | null
          id?: string
          owner_id: string
          payload?: NonNullable<Json>
          respondent_email?: string | null
          respondent_name?: string | null
          result?: Json | null
          status?: string
          token: string
          tool_key: string
          updated_at?: string
        }
        Update: {
          completed_at?: string | null
          consent?: Json | null
          created_at?: string
          expires_at?: string | null
          id?: string
          owner_id?: string
          payload?: NonNullable<Json>
          respondent_email?: string | null
          respondent_name?: string | null
          result?: Json | null
          status?: string
          token?: string
          tool_key?: string
          updated_at?: string
        }
        Relationships: []
      }
      salescode_results: {
        Row: {
          created_at: string
          draft_answers: NonNullable<Json>
          has_unsubmitted_changes: boolean
          owner_id: string
          submitted_answers: Json | null
          submitted_at: string | null
          traits: Json | null
          type_code: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          draft_answers?: NonNullable<Json>
          has_unsubmitted_changes?: boolean
          owner_id: string
          submitted_answers?: Json | null
          submitted_at?: string | null
          traits?: Json | null
          type_code?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          draft_answers?: NonNullable<Json>
          has_unsubmitted_changes?: boolean
          owner_id?: string
          submitted_answers?: Json | null
          submitted_at?: string | null
          traits?: Json | null
          type_code?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      selling_systems_audit_activity: {
        Row: {
          audit_id: string
          draft_answers: Json | null
          has_unsubmitted_changes: boolean
          owner_id: string
          submitted_answers: Json | null
          submitted_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          audit_id: string
          draft_answers?: Json | null
          has_unsubmitted_changes?: boolean
          owner_id: string
          submitted_answers?: Json | null
          submitted_at?: string | null
          updated_at?: string
        }
        Update: {
          audit_id?: string
          draft_answers?: Json | null
          has_unsubmitted_changes?: boolean
          owner_id?: string
          submitted_answers?: Json | null
          submitted_at?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ssa_activity_audit_id_fkey"
            columns: ["audit_id"]
            isOneToOne: true
            referencedRelation: "audits"
            referencedColumns: ["id"]
          },
        ]
      }
      selling_systems_audit_alignment: {
        Row: {
          audit_id: string
          draft_answers: Json | null
          has_unsubmitted_changes: boolean
          owner_id: string
          submitted_answers: Json | null
          submitted_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          audit_id: string
          draft_answers?: Json | null
          has_unsubmitted_changes?: boolean
          owner_id: string
          submitted_answers?: Json | null
          submitted_at?: string | null
          updated_at?: string
        }
        Update: {
          audit_id?: string
          draft_answers?: Json | null
          has_unsubmitted_changes?: boolean
          owner_id?: string
          submitted_answers?: Json | null
          submitted_at?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ssa_alignment_audit_id_fkey"
            columns: ["audit_id"]
            isOneToOne: true
            referencedRelation: "audits"
            referencedColumns: ["id"]
          },
        ]
      }
      selling_systems_audit_conversion: {
        Row: {
          audit_id: string
          draft_answers: Json | null
          has_unsubmitted_changes: boolean
          owner_id: string
          submitted_answers: Json | null
          submitted_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          audit_id: string
          draft_answers?: Json | null
          has_unsubmitted_changes?: boolean
          owner_id: string
          submitted_answers?: Json | null
          submitted_at?: string | null
          updated_at?: string
        }
        Update: {
          audit_id?: string
          draft_answers?: Json | null
          has_unsubmitted_changes?: boolean
          owner_id?: string
          submitted_answers?: Json | null
          submitted_at?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ssa_conversion_audit_id_fkey"
            columns: ["audit_id"]
            isOneToOne: true
            referencedRelation: "audits"
            referencedColumns: ["id"]
          },
        ]
      }
      selling_systems_audit_messaging: {
        Row: {
          audit_id: string
          draft_answers: Json | null
          has_unsubmitted_changes: boolean
          owner_id: string
          submitted_answers: Json | null
          submitted_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          audit_id: string
          draft_answers?: Json | null
          has_unsubmitted_changes?: boolean
          owner_id: string
          submitted_answers?: Json | null
          submitted_at?: string | null
          updated_at?: string
        }
        Update: {
          audit_id?: string
          draft_answers?: Json | null
          has_unsubmitted_changes?: boolean
          owner_id?: string
          submitted_answers?: Json | null
          submitted_at?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ssa_messaging_audit_id_fkey"
            columns: ["audit_id"]
            isOneToOne: true
            referencedRelation: "audits"
            referencedColumns: ["id"]
          },
        ]
      }
      selling_systems_audit_pipeline: {
        Row: {
          audit_id: string
          draft_answers: Json | null
          has_unsubmitted_changes: boolean
          owner_id: string
          submitted_answers: Json | null
          submitted_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          audit_id: string
          draft_answers?: Json | null
          has_unsubmitted_changes?: boolean
          owner_id: string
          submitted_answers?: Json | null
          submitted_at?: string | null
          updated_at?: string
        }
        Update: {
          audit_id?: string
          draft_answers?: Json | null
          has_unsubmitted_changes?: boolean
          owner_id?: string
          submitted_answers?: Json | null
          submitted_at?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ssa_pipeline_audit_id_fkey"
            columns: ["audit_id"]
            isOneToOne: true
            referencedRelation: "audits"
            referencedColumns: ["id"]
          },
        ]
      }
      selling_systems_audit_process: {
        Row: {
          audit_id: string
          draft_answers: Json | null
          has_unsubmitted_changes: boolean
          owner_id: string
          submitted_answers: Json | null
          submitted_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          audit_id: string
          draft_answers?: Json | null
          has_unsubmitted_changes?: boolean
          owner_id: string
          submitted_answers?: Json | null
          submitted_at?: string | null
          updated_at?: string
        }
        Update: {
          audit_id?: string
          draft_answers?: Json | null
          has_unsubmitted_changes?: boolean
          owner_id?: string
          submitted_answers?: Json | null
          submitted_at?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ssa_process_audit_id_fkey"
            columns: ["audit_id"]
            isOneToOne: true
            referencedRelation: "audits"
            referencedColumns: ["id"]
          },
        ]
      }
      sop_folders: {
        Row: {
          created_at: string
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
        }
        Relationships: []
      }
      sops: {
        Row: {
          created_at: string
          description: string | null
          file_name: string
          file_path: string
          file_size: number
          folder_id: string | null
          id: string
          title: string
          updated_at: string
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          file_name: string
          file_path: string
          file_size: number
          folder_id?: string | null
          id?: string
          title: string
          updated_at?: string
          uploaded_by?: string | null
        }
        Update: {
          created_at?: string
          description?: string | null
          file_name?: string
          file_path?: string
          file_size?: number
          folder_id?: string | null
          id?: string
          title?: string
          updated_at?: string
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sops_folder_id_fkey"
            columns: ["folder_id"]
            isOneToOne: false
            referencedRelation: "sop_folders"
            referencedColumns: ["id"]
          },
        ]
      }
      sosa_answers: {
        Row: {
          created_at: string
          estimates: NonNullable<Json>
          marker: string | null
          owner_id: string
          question_id: string
          updated_at: string
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          estimates?: NonNullable<Json>
          marker?: string | null
          owner_id: string
          question_id: string
          updated_at?: string
          value?: NonNullable<Json>
        }
        Update: {
          created_at?: string
          estimates?: NonNullable<Json>
          marker?: string | null
          owner_id?: string
          question_id?: string
          updated_at?: string
          value?: NonNullable<Json>
        }
        Relationships: []
      }
      sosa_submissions: {
        Row: {
          created_at: string
          owner_id: string
          submitted_at: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          owner_id: string
          submitted_at?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          owner_id?: string
          submitted_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
      }
      tracked_videos: {
        Row: {
          first_seen_at: string
          published_at: string | null
          resolved_at: string | null
          thumbnail_url: string | null
          title: string | null
          video_id: string
          view_count: number | null
          views_updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          first_seen_at?: string
          published_at?: string | null
          resolved_at?: string | null
          thumbnail_url?: string | null
          title?: string | null
          video_id: string
          view_count?: number | null
          views_updated_at?: string | null
        }
        Update: {
          first_seen_at?: string
          published_at?: string | null
          resolved_at?: string | null
          thumbnail_url?: string | null
          title?: string | null
          video_id?: string
          view_count?: number | null
          views_updated_at?: string | null
        }
        Relationships: []
      }
      tracker_events: {
        Row: {
          booking_id: string | null
          created_at: string
          event_type: string
          id: string
          referrer: string | null
          source_type: string | null
          source_value: string | null
          visitor_id: string
        }
        ComputedFields: never
        Insert: {
          booking_id?: string | null
          created_at?: string
          event_type: string
          id?: string
          referrer?: string | null
          source_type?: string | null
          source_value?: string | null
          visitor_id: string
        }
        Update: {
          booking_id?: string | null
          created_at?: string
          event_type?: string
          id?: string
          referrer?: string | null
          source_type?: string | null
          source_value?: string | null
          visitor_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      watch_first_lesson_progress: {
        Row: {
          created_at: string
          id: string
          lesson_id: string
          owner_id: string
          updated_at: string
          watched_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          lesson_id: string
          owner_id: string
          updated_at?: string
          watched_at?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          lesson_id?: string
          owner_id?: string
          updated_at?: string
          watched_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "watch_first_lesson_progress_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "watch_first_lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      watch_first_lessons: {
        Row: {
          body_markdown: string | null
          created_at: string
          id: string
          is_published: boolean
          sort_order: number
          title: string
          updated_at: string
          video_embed_url: string | null
        }
        ComputedFields: never
        Insert: {
          body_markdown?: string | null
          created_at?: string
          id?: string
          is_published?: boolean
          sort_order?: number
          title: string
          updated_at?: string
          video_embed_url?: string | null
        }
        Update: {
          body_markdown?: string | null
          created_at?: string
          id?: string
          is_published?: boolean
          sort_order?: number
          title?: string
          updated_at?: string
          video_embed_url?: string | null
        }
        Relationships: []
      }
      will_ai_canonical_facts: {
        Row: {
          created_at: string
          fact_key: string
          fact_text: string
          id: string
          is_active: boolean
          label: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          fact_key: string
          fact_text: string
          id?: string
          is_active?: boolean
          label: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          fact_key?: string
          fact_text?: string
          id?: string
          is_active?: boolean
          label?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      will_ai_chunks: {
        Row: {
          chunk_type: string
          content: string
          created_at: string
          embedding: string | null
          end_seconds: number | null
          id: string
          image_storage_path: string | null
          page_number: number | null
          section_label: string | null
          source_id: string
          start_seconds: number | null
        }
        ComputedFields: never
        Insert: {
          chunk_type: string
          content: string
          created_at?: string
          embedding?: string | null
          end_seconds?: number | null
          id?: string
          image_storage_path?: string | null
          page_number?: number | null
          section_label?: string | null
          source_id: string
          start_seconds?: number | null
        }
        Update: {
          chunk_type?: string
          content?: string
          created_at?: string
          embedding?: string | null
          end_seconds?: number | null
          id?: string
          image_storage_path?: string | null
          page_number?: number | null
          section_label?: string | null
          source_id?: string
          start_seconds?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "will_ai_chunks_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "will_ai_sources"
            referencedColumns: ["id"]
          },
        ]
      }
      will_ai_conversations: {
        Row: {
          created_at: string
          id: string
          owner_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          owner_id: string
        }
        Update: {
          created_at?: string
          id?: string
          owner_id?: string
        }
        Relationships: []
      }
      will_ai_conversations_archive: {
        Row: {
          archived_at: string
          created_at: string
          id: string
          owner_email: string | null
          owner_id: string
          owner_name: string | null
        }
        ComputedFields: never
        Insert: {
          archived_at?: string
          created_at: string
          id: string
          owner_email?: string | null
          owner_id: string
          owner_name?: string | null
        }
        Update: {
          archived_at?: string
          created_at?: string
          id?: string
          owner_email?: string | null
          owner_id?: string
          owner_name?: string | null
        }
        Relationships: []
      }
      will_ai_messages: {
        Row: {
          cited_chunk_ids: NonNullable<Json>
          content: string
          conversation_id: string
          created_at: string
          id: string
          owner_id: string
          role: string
          used_fact_keys: string[]
          used_fallback: boolean
        }
        ComputedFields: never
        Insert: {
          cited_chunk_ids?: NonNullable<Json>
          content: string
          conversation_id: string
          created_at?: string
          id?: string
          owner_id: string
          role: string
          used_fact_keys?: string[]
          used_fallback?: boolean
        }
        Update: {
          cited_chunk_ids?: NonNullable<Json>
          content?: string
          conversation_id?: string
          created_at?: string
          id?: string
          owner_id?: string
          role?: string
          used_fact_keys?: string[]
          used_fallback?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "will_ai_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "will_ai_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      will_ai_messages_archive: {
        Row: {
          archived_at: string
          cited_chunk_ids: NonNullable<Json>
          content: string
          conversation_id: string
          created_at: string
          id: string
          owner_id: string
          role: string
          used_fact_keys: string[]
          used_fallback: boolean
        }
        ComputedFields: never
        Insert: {
          archived_at?: string
          cited_chunk_ids?: NonNullable<Json>
          content: string
          conversation_id: string
          created_at: string
          id: string
          owner_id: string
          role: string
          used_fact_keys?: string[]
          used_fallback?: boolean
        }
        Update: {
          archived_at?: string
          cited_chunk_ids?: NonNullable<Json>
          content?: string
          conversation_id?: string
          created_at?: string
          id?: string
          owner_id?: string
          role?: string
          used_fact_keys?: string[]
          used_fallback?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "will_ai_messages_archive_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "will_ai_conversations_archive"
            referencedColumns: ["id"]
          },
        ]
      }
      will_ai_settings: {
        Row: {
          id: number
          owner_access_enabled: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          id?: number
          owner_access_enabled?: boolean
          updated_at?: string
        }
        Update: {
          id?: number
          owner_access_enabled?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      will_ai_sources: {
        Row: {
          author: string | null
          created_at: string
          duration_seconds: number | null
          error_message: string | null
          external_id: string | null
          external_url: string | null
          failed_pages: NonNullable<Json>
          id: string
          last_completed_page: number
          sop_id: string | null
          source_type: string
          status: string
          storage_path: string | null
          title: string
          total_pages: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author?: string | null
          created_at?: string
          duration_seconds?: number | null
          error_message?: string | null
          external_id?: string | null
          external_url?: string | null
          failed_pages?: NonNullable<Json>
          id?: string
          last_completed_page?: number
          sop_id?: string | null
          source_type: string
          status?: string
          storage_path?: string | null
          title: string
          total_pages?: number | null
          updated_at?: string
        }
        Update: {
          author?: string | null
          created_at?: string
          duration_seconds?: number | null
          error_message?: string | null
          external_id?: string | null
          external_url?: string | null
          failed_pages?: NonNullable<Json>
          id?: string
          last_completed_page?: number
          sop_id?: string | null
          source_type?: string
          status?: string
          storage_path?: string | null
          title?: string
          total_pages?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "will_ai_sources_sop_id_fkey"
            columns: ["sop_id"]
            isOneToOne: false
            referencedRelation: "sops"
            referencedColumns: ["id"]
          },
        ]
      }
      will_ai_youtube_quota: {
        Row: {
          cycle_start: string
          id: number
          monthly_limit: number
          updated_at: string
          used: number
        }
        ComputedFields: never
        Insert: {
          cycle_start?: string
          id?: number
          monthly_limit?: number
          updated_at?: string
          used?: number
        }
        Update: {
          cycle_start?: string
          id?: number
          monthly_limit?: number
          updated_at?: string
          used?: number
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      delete_email: {
        Args: { message_id: number; queue_name: string }
        Returns: boolean
      }
      email_queue_dispatch: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      enqueue_email: {
        Args: { payload: Json; queue_name: string }
        Returns: number
      }
      get_active_canonical_facts: {
        Args: Record<PropertyKey, never>
        Returns: {
          fact_key: string
          fact_text: string
        }[]
      }
      get_coaching_inbox: {
        Args: Record<PropertyKey, never>
        Returns: {
          awaiting_reply: boolean
          awaiting_since: string
          email: string
          full_name: string
          last_message_at: string
          last_message_body: string
          owner_id: string
          tasks_done: number
          tasks_total: number
        }[]
      }
      get_coaching_sender_names: {
        Args: Record<PropertyKey, never>
        Returns: {
          full_name: string
          id: string
        }[]
      }
      get_ingest_cron_token: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_elevated: { Args: { _user_id: string }; Returns: boolean }
      match_will_ai_chunks: {
        Args: { match_count?: number; query_embedding: string }
        Returns: {
          chunk_type: string
          content: string
          distance: number
          id: string
          image_storage_path: string
          page_number: number
          section_label: string
          source_id: string
        }[]
      }
      move_to_dlq: {
        Args: {
          dlq_name: string
          message_id: number
          payload: Json
          source_queue: string
        }
        Returns: number
      }
      persist_will_ai_turn: {
        Args: {
          p_assistant_message: string
          p_cited_chunk_ids: string[]
          p_conversation_id: string
          p_owner_id: string
          p_used_fact_keys?: string[]
          p_used_fallback: boolean
          p_user_message: string
        }
        Returns: {
          assistant_cited_chunk_ids: Json
          assistant_content: string
          assistant_created_at: string
          assistant_id: string
          assistant_used_fact_keys: string[]
          assistant_used_fallback: boolean
          conversation_id: string
          user_created_at: string
          user_id: string
        }[]
      }
      read_email_batch: {
        Args: { batch_size: number; queue_name: string; vt: number }
        Returns: {
          message: Json
          msg_id: number
          read_ct: number
        }[]
      }
      requeue_will_ai_ingestion: {
        Args: { old_msg_id: number; queue_name: string; source_id: string }
        Returns: number
      }
      reserve_youtube_quota: { Args: { requested: number }; Returns: number }
      set_coaching_task_done: {
        Args: { _done: boolean; _task_id: string }
        Returns: undefined
      }
      will_ai_ingestion_dispatch: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
    }
    Enums: {
      app_role: "owner" | "admin" | "mentor"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["owner", "admin", "mentor"],
    },
  },
} as const
