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
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      achievements: {
        Row: {
          criteria: NonNullable<Json>
          description: string
          icon: string | null
          id: string
          name: string
          points: number
          slug: string
        }
        ComputedFields: never
        Insert: {
          criteria?: NonNullable<Json>
          description: string
          icon?: string | null
          id?: string
          name: string
          points?: number
          slug: string
        }
        Update: {
          criteria?: NonNullable<Json>
          description?: string
          icon?: string | null
          id?: string
          name?: string
          points?: number
          slug?: string
        }
        Relationships: []
      }
      advent_doors: {
        Row: {
          content: string
          day: number
          image_url: string | null
          reward_points: number
          surprise_type: string
          title: string
        }
        ComputedFields: never
        Insert: {
          content: string
          day: number
          image_url?: string | null
          reward_points?: number
          surprise_type: string
          title: string
        }
        Update: {
          content?: string
          day?: number
          image_url?: string | null
          reward_points?: number
          surprise_type?: string
          title?: string
        }
        Relationships: []
      }
      advent_progress: {
        Row: {
          day: number
          opened_at: string
          user_id: string
          year: number
        }
        ComputedFields: never
        Insert: {
          day: number
          opened_at?: string
          user_id: string
          year?: number
        }
        Update: {
          day?: number
          opened_at?: string
          user_id?: string
          year?: number
        }
        Relationships: [
          {
            foreignKeyName: "advent_progress_day_fkey"
            columns: ["day"]
            isOneToOne: false
            referencedRelation: "advent_doors"
            referencedColumns: ["day"]
          },
          {
            foreignKeyName: "advent_progress_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      card_template_favourites: {
        Row: {
          created_at: string
          template_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          template_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          template_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "card_template_favourites_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "card_templates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "card_template_favourites_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      card_templates: {
        Row: {
          background_url: string | null
          category: string
          default_background_color: string
          default_font: string
          default_message: string
          default_text_color: string
          id: string
          is_active: boolean
          name: string
          slug: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          background_url?: string | null
          category?: string
          default_background_color?: string
          default_font?: string
          default_message?: string
          default_text_color?: string
          id?: string
          is_active?: boolean
          name: string
          slug: string
          sort_order?: number
        }
        Update: {
          background_url?: string | null
          category?: string
          default_background_color?: string
          default_font?: string
          default_message?: string
          default_text_color?: string
          id?: string
          is_active?: boolean
          name?: string
          slug?: string
          sort_order?: number
        }
        Relationships: []
      }
      christmas_cards: {
        Row: {
          background_color: string
          created_at: string
          font: string
          id: string
          image_url: string | null
          is_public: boolean
          message: string
          photo_url: string | null
          recipient_name: string | null
          share_id: string
          template_id: string | null
          text_color: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          background_color?: string
          created_at?: string
          font?: string
          id?: string
          image_url?: string | null
          is_public?: boolean
          message?: string
          photo_url?: string | null
          recipient_name?: string | null
          share_id?: string
          template_id?: string | null
          text_color?: string
          title?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          background_color?: string
          created_at?: string
          font?: string
          id?: string
          image_url?: string | null
          is_public?: boolean
          message?: string
          photo_url?: string | null
          recipient_name?: string | null
          share_id?: string
          template_id?: string | null
          text_color?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "christmas_cards_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "card_templates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "christmas_cards_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      community_posts: {
        Row: {
          author_id: string | null
          body: string
          created_at: string
          id: string
          image_url: string | null
          is_published: boolean
          section: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author_id?: string | null
          body: string
          created_at?: string
          id?: string
          image_url?: string | null
          is_published?: boolean
          section: string
          title: string
          updated_at?: string
        }
        Update: {
          author_id?: string | null
          body?: string
          created_at?: string
          id?: string
          image_url?: string | null
          is_published?: boolean
          section?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "community_posts_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      game_favourites: {
        Row: {
          created_at: string
          game_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          game_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          game_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "game_favourites_game_id_fkey"
            columns: ["game_id"]
            isOneToOne: false
            referencedRelation: "games"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "game_favourites_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      game_scores: {
        Row: {
          created_at: string
          difficulty: string
          duration_seconds: number | null
          game_id: string
          id: string
          score: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          difficulty: string
          duration_seconds?: number | null
          game_id: string
          id?: string
          score: number
          user_id: string
        }
        Update: {
          created_at?: string
          difficulty?: string
          duration_seconds?: number | null
          game_id?: string
          id?: string
          score?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "game_scores_game_id_fkey"
            columns: ["game_id"]
            isOneToOne: false
            referencedRelation: "games"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "game_scores_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      games: {
        Row: {
          badge: string | null
          category: string
          description: string | null
          difficulties: string[]
          id: string
          image_url: string | null
          is_active: boolean
          name: string
          play_count: number
          rating: number | null
          slug: string
          sort_order: number
          tagline: string | null
        }
        ComputedFields: never
        Insert: {
          badge?: string | null
          category?: string
          description?: string | null
          difficulties?: string[]
          id?: string
          image_url?: string | null
          is_active?: boolean
          name: string
          play_count?: number
          rating?: number | null
          slug: string
          sort_order?: number
          tagline?: string | null
        }
        Update: {
          badge?: string | null
          category?: string
          description?: string | null
          difficulties?: string[]
          id?: string
          image_url?: string | null
          is_active?: boolean
          name?: string
          play_count?: number
          rating?: number | null
          slug?: string
          sort_order?: number
          tagline?: string | null
        }
        Relationships: []
      }
      gift_categories: {
        Row: {
          icon: string | null
          id: string
          name: string
          slug: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          icon?: string | null
          id?: string
          name: string
          slug: string
          sort_order?: number
        }
        Update: {
          icon?: string | null
          id?: string
          name?: string
          slug?: string
          sort_order?: number
        }
        Relationships: []
      }
      gifts: {
        Row: {
          badge: string | null
          category_id: string | null
          created_at: string
          currency: string
          description: string | null
          external_url: string | null
          id: string
          image_url: string | null
          interests: string[]
          is_active: boolean
          name: string
          price: number | null
          provider: string | null
          provider_product_id: string | null
          rating: number | null
          recipients: string[]
          review_count: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          badge?: string | null
          category_id?: string | null
          created_at?: string
          currency?: string
          description?: string | null
          external_url?: string | null
          id?: string
          image_url?: string | null
          interests?: string[]
          is_active?: boolean
          name: string
          price?: number | null
          provider?: string | null
          provider_product_id?: string | null
          rating?: number | null
          recipients?: string[]
          review_count?: number
          updated_at?: string
        }
        Update: {
          badge?: string | null
          category_id?: string | null
          created_at?: string
          currency?: string
          description?: string | null
          external_url?: string | null
          id?: string
          image_url?: string | null
          interests?: string[]
          is_active?: boolean
          name?: string
          price?: number | null
          provider?: string | null
          provider_product_id?: string | null
          rating?: number | null
          recipients?: string[]
          review_count?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "gifts_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "gift_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      group_invitations: {
        Row: {
          created_at: string
          email: string
          expires_at: string
          group_id: string
          id: string
          invited_by: string
          status: string
          token: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          expires_at?: string
          group_id: string
          id?: string
          invited_by: string
          status?: string
          token?: string
        }
        Update: {
          created_at?: string
          email?: string
          expires_at?: string
          group_id?: string
          id?: string
          invited_by?: string
          status?: string
          token?: string
        }
        Relationships: [
          {
            foreignKeyName: "group_invitations_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "secret_santa_groups"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "group_invitations_invited_by_fkey"
            columns: ["invited_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      group_members: {
        Row: {
          gift_preferences: string | null
          group_id: string
          joined_at: string
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          gift_preferences?: string | null
          group_id: string
          joined_at?: string
          role?: string
          user_id: string
        }
        Update: {
          gift_preferences?: string | null
          group_id?: string
          joined_at?: string
          role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "group_members_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "secret_santa_groups"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "group_members_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      newsletter_subscribers: {
        Row: {
          created_at: string
          email: string
          id: string
          source: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          source?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          source?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "newsletter_subscribers_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          body: string | null
          created_at: string
          id: string
          link: string | null
          read_at: string | null
          title: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          created_at?: string
          id?: string
          link?: string | null
          read_at?: string | null
          title: string
          type: string
          user_id: string
        }
        Update: {
          body?: string | null
          created_at?: string
          id?: string
          link?: string | null
          read_at?: string | null
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          bio: string | null
          created_at: string
          display_name: string
          email_notifications: boolean
          id: string
          location: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          display_name?: string
          email_notifications?: boolean
          id: string
          location?: string | null
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          display_name?: string
          email_notifications?: boolean
          id?: string
          location?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      secret_santa_assignments: {
        Row: {
          created_at: string
          giver_id: string
          group_id: string
          receiver_id: string
          revealed_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          giver_id: string
          group_id: string
          receiver_id: string
          revealed_at?: string | null
        }
        Update: {
          created_at?: string
          giver_id?: string
          group_id?: string
          receiver_id?: string
          revealed_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "secret_santa_assignments_giver_id_fkey"
            columns: ["giver_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "secret_santa_assignments_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "secret_santa_groups"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "secret_santa_assignments_receiver_id_fkey"
            columns: ["receiver_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      secret_santa_groups: {
        Row: {
          budget: number | null
          created_at: string
          currency: string
          description: string | null
          exchange_date: string | null
          id: string
          invite_code: string
          join_deadline: string | null
          name: string
          owner_id: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          budget?: number | null
          created_at?: string
          currency?: string
          description?: string | null
          exchange_date?: string | null
          id?: string
          invite_code?: string
          join_deadline?: string | null
          name: string
          owner_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          budget?: number | null
          created_at?: string
          currency?: string
          description?: string | null
          exchange_date?: string | null
          id?: string
          invite_code?: string
          join_deadline?: string | null
          name?: string
          owner_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "secret_santa_groups_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_achievements: {
        Row: {
          achievement_id: string
          earned_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          achievement_id: string
          earned_at?: string
          user_id: string
        }
        Update: {
          achievement_id?: string
          earned_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_achievements_achievement_id_fkey"
            columns: ["achievement_id"]
            isOneToOne: false
            referencedRelation: "achievements"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_achievements_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      wishlists: {
        Row: {
          created_at: string
          gift_id: string
          id: string
          note: string | null
          priority: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          gift_id: string
          id?: string
          note?: string | null
          priority?: number
          user_id: string
        }
        Update: {
          created_at?: string
          gift_id?: string
          id?: string
          note?: string | null
          priority?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "wishlists_gift_id_fkey"
            columns: ["gift_id"]
            isOneToOne: false
            referencedRelation: "gifts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wishlists_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      advent_door_is_open: { Args: { door_day: number }; Returns: boolean }
      award_achievements: { Args: { target_user: string }; Returns: undefined }
      draw_secret_santa: {
        Args: { min_members?: number; target_group: string }
        Returns: number
      }
      game_leaderboard: {
        Args: { max_rows?: number }
        Returns: {
          avatar_url: string
          display_name: string
          place: number
          total_score: number
          user_id: string
        }[]
      }
      is_group_member: { Args: { target_group: string }; Returns: boolean }
      is_group_owner: { Args: { target_group: string }; Returns: boolean }
      join_group: { Args: { code: string }; Returns: string }
      my_points: {
        Args: Record<PropertyKey, never>
        Returns: {
          place: number
          players: number
          points: number
        }[]
      }
      open_advent_door: {
        Args: { door_day: number }
        Returns: {
          content: string
          day: number
          image_url: string | null
          reward_points: number
          surprise_type: string
          title: string
        }
        SetofOptions: {
          from: "*"
          to: "advent_doors"
          isOneToOne: true
          isSetofReturn: false
        }
      }
    }
    Enums: {
      [_ in never]: never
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
    Enums: {},
  },
} as const
