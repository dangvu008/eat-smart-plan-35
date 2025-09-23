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
    PostgrestVersion: "12.2.12 (cd3cf9e)"
  }
  public: {
    Tables: {
      cuisines: {
        Row: {
          country_code: string
          created_at: string | null
          description: string | null
          flag_emoji: string | null
          id: string
          name: string
        }
        Insert: {
          country_code: string
          created_at?: string | null
          description?: string | null
          flag_emoji?: string | null
          id: string
          name: string
        }
        Update: {
          country_code?: string
          created_at?: string | null
          description?: string | null
          flag_emoji?: string | null
          id?: string
          name?: string
        }
        Relationships: []
      }
      daily_menu_shopping_status: {
        Row: {
          created_at: string | null
          id: string
          menu_date: string
          notes: string | null
          shopping_completed_at: string | null
          status: string
          total_actual_cost: number | null
          total_estimated_cost: number | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          menu_date: string
          notes?: string | null
          shopping_completed_at?: string | null
          status?: string
          total_actual_cost?: number | null
          total_estimated_cost?: number | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          menu_date?: string
          notes?: string | null
          shopping_completed_at?: string | null
          status?: string
          total_actual_cost?: number | null
          total_estimated_cost?: number | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      daily_shopping_status: {
        Row: {
          created_at: string | null
          id: string
          menu_date: string
          shopping_completed_at: string | null
          status: string | null
          total_actual_cost: number | null
          total_estimated_cost: number | null
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          menu_date: string
          shopping_completed_at?: string | null
          status?: string | null
          total_actual_cost?: number | null
          total_estimated_cost?: number | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          menu_date?: string
          shopping_completed_at?: string | null
          status?: string | null
          total_actual_cost?: number | null
          total_estimated_cost?: number | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "daily_shopping_status_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      food_categories: {
        Row: {
          color: string | null
          created_at: string | null
          cuisine_id: string
          description: string | null
          icon: string | null
          id: string
          name: string
        }
        Insert: {
          color?: string | null
          created_at?: string | null
          cuisine_id: string
          description?: string | null
          icon?: string | null
          id: string
          name: string
        }
        Update: {
          color?: string | null
          created_at?: string | null
          cuisine_id?: string
          description?: string | null
          icon?: string | null
          id?: string
          name?: string
        }
        Relationships: [
          {
            foreignKeyName: "food_categories_cuisine_id_fkey"
            columns: ["cuisine_id"]
            isOneToOne: false
            referencedRelation: "cuisines"
            referencedColumns: ["id"]
          },
        ]
      }
      ingredient_price_suggestions: {
        Row: {
          avg_price: number
          category: string
          id: string
          ingredient_name: string
          last_updated: string | null
          max_price: number | null
          min_price: number | null
          region: string | null
          sample_count: number | null
          unit: string
        }
        Insert: {
          avg_price: number
          category: string
          id?: string
          ingredient_name: string
          last_updated?: string | null
          max_price?: number | null
          min_price?: number | null
          region?: string | null
          sample_count?: number | null
          unit: string
        }
        Update: {
          avg_price?: number
          category?: string
          id?: string
          ingredient_name?: string
          last_updated?: string | null
          max_price?: number | null
          min_price?: number | null
          region?: string | null
          sample_count?: number | null
          unit?: string
        }
        Relationships: []
      }
      ingredient_prices: {
        Row: {
          created_at: string | null
          id: string
          ingredient_id: string
          is_verified: boolean | null
          location: string | null
          notes: string | null
          price: number
          recorded_by: string | null
          recorded_date: string
          source: string | null
          unit_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          ingredient_id: string
          is_verified?: boolean | null
          location?: string | null
          notes?: string | null
          price: number
          recorded_by?: string | null
          recorded_date?: string
          source?: string | null
          unit_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          ingredient_id?: string
          is_verified?: boolean | null
          location?: string | null
          notes?: string | null
          price?: number
          recorded_by?: string | null
          recorded_date?: string
          source?: string | null
          unit_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ingredient_prices_ingredient_id_fkey"
            columns: ["ingredient_id"]
            isOneToOne: false
            referencedRelation: "ingredients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ingredient_prices_unit_id_fkey"
            columns: ["unit_id"]
            isOneToOne: false
            referencedRelation: "units"
            referencedColumns: ["id"]
          },
        ]
      }
      ingredients: {
        Row: {
          allergens: Json | null
          avg_price_per_unit: number | null
          category: string
          created_at: string | null
          default_unit_id: string | null
          display_name: string
          id: string
          is_perishable: boolean | null
          name: string
          nutrition_per_100g: Json | null
          shelf_life_days: number | null
          storage_tips: string | null
          subcategory: string | null
          tags: Json | null
          updated_at: string | null
        }
        Insert: {
          allergens?: Json | null
          avg_price_per_unit?: number | null
          category: string
          created_at?: string | null
          default_unit_id?: string | null
          display_name: string
          id?: string
          is_perishable?: boolean | null
          name: string
          nutrition_per_100g?: Json | null
          shelf_life_days?: number | null
          storage_tips?: string | null
          subcategory?: string | null
          tags?: Json | null
          updated_at?: string | null
        }
        Update: {
          allergens?: Json | null
          avg_price_per_unit?: number | null
          category?: string
          created_at?: string | null
          default_unit_id?: string | null
          display_name?: string
          id?: string
          is_perishable?: boolean | null
          name?: string
          nutrition_per_100g?: Json | null
          shelf_life_days?: number | null
          storage_tips?: string | null
          subcategory?: string | null
          tags?: Json | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ingredients_default_unit_id_fkey"
            columns: ["default_unit_id"]
            isOneToOne: false
            referencedRelation: "units"
            referencedColumns: ["id"]
          },
        ]
      }
      inventory: {
        Row: {
          category: string | null
          cost: number | null
          created_at: string | null
          expiry_date: string | null
          id: string
          location: string | null
          name: string
          notes: string | null
          purchase_date: string | null
          quantity: number
          unit: string
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          category?: string | null
          cost?: number | null
          created_at?: string | null
          expiry_date?: string | null
          id?: string
          location?: string | null
          name: string
          notes?: string | null
          purchase_date?: string | null
          quantity?: number
          unit: string
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          category?: string | null
          cost?: number | null
          created_at?: string | null
          expiry_date?: string | null
          id?: string
          location?: string | null
          name?: string
          notes?: string | null
          purchase_date?: string | null
          quantity?: number
          unit?: string
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "inventory_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      meal_plans: {
        Row: {
          created_at: string | null
          date: string
          description: string | null
          id: string
          meal_type: string
          notes: string | null
          recipe_id: string | null
          servings: number | null
          status: string | null
          title: string
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          date: string
          description?: string | null
          id?: string
          meal_type: string
          notes?: string | null
          recipe_id?: string | null
          servings?: number | null
          status?: string | null
          title: string
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          date?: string
          description?: string | null
          id?: string
          meal_type?: string
          notes?: string | null
          recipe_id?: string | null
          servings?: number | null
          status?: string | null
          title?: string
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "meal_plans_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      meal_shopping_items: {
        Row: {
          actual_price: number | null
          created_at: string | null
          daily_shopping_status_id: string | null
          estimated_price: number | null
          id: string
          ingredient_name: string
          is_purchased: boolean | null
          quantity: number
          recipe_id: string | null
          recipe_name: string | null
          unit: string
          updated_at: string | null
        }
        Insert: {
          actual_price?: number | null
          created_at?: string | null
          daily_shopping_status_id?: string | null
          estimated_price?: number | null
          id?: string
          ingredient_name: string
          is_purchased?: boolean | null
          quantity: number
          recipe_id?: string | null
          recipe_name?: string | null
          unit: string
          updated_at?: string | null
        }
        Update: {
          actual_price?: number | null
          created_at?: string | null
          daily_shopping_status_id?: string | null
          estimated_price?: number | null
          id?: string
          ingredient_name?: string
          is_purchased?: boolean | null
          quantity?: number
          recipe_id?: string | null
          recipe_name?: string | null
          unit?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "meal_shopping_items_daily_shopping_status_id_fkey"
            columns: ["daily_shopping_status_id"]
            isOneToOne: false
            referencedRelation: "daily_shopping_status"
            referencedColumns: ["id"]
          },
        ]
      }
      meals: {
        Row: {
          completed: boolean | null
          completed_at: string | null
          created_at: string | null
          id: string
          meal_date: string
          meal_plan_id: string | null
          meal_type: string
          notes: string | null
          recipe_id: string | null
          servings: number | null
          updated_at: string | null
        }
        Insert: {
          completed?: boolean | null
          completed_at?: string | null
          created_at?: string | null
          id?: string
          meal_date: string
          meal_plan_id?: string | null
          meal_type: string
          notes?: string | null
          recipe_id?: string | null
          servings?: number | null
          updated_at?: string | null
        }
        Update: {
          completed?: boolean | null
          completed_at?: string | null
          created_at?: string | null
          id?: string
          meal_date?: string
          meal_plan_id?: string | null
          meal_type?: string
          notes?: string | null
          recipe_id?: string | null
          servings?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "meals_meal_plan_id_fkey"
            columns: ["meal_plan_id"]
            isOneToOne: false
            referencedRelation: "meal_plans"
            referencedColumns: ["id"]
          },
        ]
      }
      recipe_ingredients: {
        Row: {
          created_at: string | null
          id: string
          ingredient_id: string
          is_optional: boolean | null
          notes: string | null
          order_index: number | null
          preparation: string | null
          quantity: number
          recipe_id: string
          unit_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          ingredient_id: string
          is_optional?: boolean | null
          notes?: string | null
          order_index?: number | null
          preparation?: string | null
          quantity: number
          recipe_id: string
          unit_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          ingredient_id?: string
          is_optional?: boolean | null
          notes?: string | null
          order_index?: number | null
          preparation?: string | null
          quantity?: number
          recipe_id?: string
          unit_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "recipe_ingredients_ingredient_id_fkey"
            columns: ["ingredient_id"]
            isOneToOne: false
            referencedRelation: "ingredients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recipe_ingredients_recipe_id_fkey"
            columns: ["recipe_id"]
            isOneToOne: false
            referencedRelation: "recipes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recipe_ingredients_unit_id_fkey"
            columns: ["unit_id"]
            isOneToOne: false
            referencedRelation: "units"
            referencedColumns: ["id"]
          },
        ]
      }
      recipe_reviews: {
        Row: {
          comment: string | null
          created_at: string | null
          id: string
          rating: number | null
          recipe_id: string | null
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          comment?: string | null
          created_at?: string | null
          id?: string
          rating?: number | null
          recipe_id?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          comment?: string | null
          created_at?: string | null
          id?: string
          rating?: number | null
          recipe_id?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "recipe_reviews_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      recipes: {
        Row: {
          category_id: string
          cook_time: number
          cost: number
          created_at: string | null
          cuisine_id: string
          currency: string
          description: string | null
          difficulty: string
          id: string
          image_url: string | null
          ingredients: Json
          instructions: Json
          is_popular: boolean
          meal_type: string
          name: string
          nutrition: Json
          prep_time: number
          region: string
          servings: number
          tags: Json
          updated_at: string | null
        }
        Insert: {
          category_id: string
          cook_time?: number
          cost?: number
          created_at?: string | null
          cuisine_id: string
          currency?: string
          description?: string | null
          difficulty?: string
          id: string
          image_url?: string | null
          ingredients?: Json
          instructions?: Json
          is_popular?: boolean
          meal_type?: string
          name: string
          nutrition?: Json
          prep_time?: number
          region?: string
          servings?: number
          tags?: Json
          updated_at?: string | null
        }
        Update: {
          category_id?: string
          cook_time?: number
          cost?: number
          created_at?: string | null
          cuisine_id?: string
          currency?: string
          description?: string | null
          difficulty?: string
          id?: string
          image_url?: string | null
          ingredients?: Json
          instructions?: Json
          is_popular?: boolean
          meal_type?: string
          name?: string
          nutrition?: Json
          prep_time?: number
          region?: string
          servings?: number
          tags?: Json
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "recipes_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "food_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recipes_cuisine_id_fkey"
            columns: ["cuisine_id"]
            isOneToOne: false
            referencedRelation: "cuisines"
            referencedColumns: ["id"]
          },
        ]
      }
      shopping_cost_statistics: {
        Row: {
          avg_cost_per_meal: number
          created_at: string | null
          id: string
          meal_count: number
          period_type: string
          period_value: string
          total_cost: number
          updated_at: string | null
          user_id: string
        }
        Insert: {
          avg_cost_per_meal?: number
          created_at?: string | null
          id?: string
          meal_count?: number
          period_type: string
          period_value: string
          total_cost?: number
          updated_at?: string | null
          user_id: string
        }
        Update: {
          avg_cost_per_meal?: number
          created_at?: string | null
          id?: string
          meal_count?: number
          period_type?: string
          period_value?: string
          total_cost?: number
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      shopping_lists: {
        Row: {
          created_at: string | null
          id: string
          items: Json
          status: string | null
          title: string
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          items?: Json
          status?: string | null
          title: string
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          items?: Json
          status?: string | null
          title?: string
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "shopping_lists_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      tag_categories: {
        Row: {
          color: string | null
          created_at: string | null
          description: string | null
          display_name: string
          icon: string | null
          id: string
          is_multiple_choice: boolean | null
          name: string
        }
        Insert: {
          color?: string | null
          created_at?: string | null
          description?: string | null
          display_name: string
          icon?: string | null
          id?: string
          is_multiple_choice?: boolean | null
          name: string
        }
        Update: {
          color?: string | null
          created_at?: string | null
          description?: string | null
          display_name?: string
          icon?: string | null
          id?: string
          is_multiple_choice?: boolean | null
          name?: string
        }
        Relationships: []
      }
      tags: {
        Row: {
          category_id: string
          color: string | null
          created_at: string | null
          description: string | null
          display_name: string
          icon: string | null
          id: string
          is_active: boolean | null
          name: string
          usage_count: number | null
        }
        Insert: {
          category_id: string
          color?: string | null
          created_at?: string | null
          description?: string | null
          display_name: string
          icon?: string | null
          id?: string
          is_active?: boolean | null
          name: string
          usage_count?: number | null
        }
        Update: {
          category_id?: string
          color?: string | null
          created_at?: string | null
          description?: string | null
          display_name?: string
          icon?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
          usage_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "tags_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "tag_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      units: {
        Row: {
          base_unit_id: string | null
          category: string
          conversion_factor: number | null
          created_at: string | null
          display_name: string
          id: string
          is_metric: boolean | null
          name: string
        }
        Insert: {
          base_unit_id?: string | null
          category: string
          conversion_factor?: number | null
          created_at?: string | null
          display_name: string
          id?: string
          is_metric?: boolean | null
          name: string
        }
        Update: {
          base_unit_id?: string | null
          category?: string
          conversion_factor?: number | null
          created_at?: string | null
          display_name?: string
          id?: string
          is_metric?: boolean | null
          name?: string
        }
        Relationships: [
          {
            foreignKeyName: "units_base_unit_id_fkey"
            columns: ["base_unit_id"]
            isOneToOne: false
            referencedRelation: "units"
            referencedColumns: ["id"]
          },
        ]
      }
      users: {
        Row: {
          avatar: string | null
          created_at: string | null
          dietary_restrictions: Json | null
          email: string
          favorite_recipes: Json | null
          id: string
          name: string | null
          preferences: Json | null
          role: string | null
          updated_at: string | null
        }
        Insert: {
          avatar?: string | null
          created_at?: string | null
          dietary_restrictions?: Json | null
          email: string
          favorite_recipes?: Json | null
          id?: string
          name?: string | null
          preferences?: Json | null
          role?: string | null
          updated_at?: string | null
        }
        Update: {
          avatar?: string | null
          created_at?: string | null
          dietary_restrictions?: Json | null
          email?: string
          favorite_recipes?: Json | null
          id?: string
          name?: string | null
          preferences?: Json | null
          role?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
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
