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
      flavors: {
        Row: {
          created_at: string | null
          id: string
          name_ar: string
          name_en: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          name_ar: string
          name_en: string
        }
        Update: {
          created_at?: string | null
          id?: string
          name_ar?: string
          name_en?: string
        }
        Relationships: []
      }
      order_items: {
        Row: {
          flavor_id: string | null
          id: string
          order_id: string
          price_at_purchase: number
          product_id: string | null
          quantity: number
          rental_datetime: string | null
          rental_duration: number | null
          rental_type: string | null
          shots: number | null
        }
        Insert: {
          flavor_id?: string | null
          id?: string
          order_id: string
          price_at_purchase: number
          product_id?: string | null
          quantity: number
          rental_datetime?: string | null
          rental_duration?: number | null
          rental_type?: string | null
          shots?: number | null
        }
        Update: {
          flavor_id?: string | null
          id?: string
          order_id?: string
          price_at_purchase?: number
          product_id?: string | null
          quantity?: number
          rental_datetime?: string | null
          rental_duration?: number | null
          rental_type?: string | null
          shots?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "order_items_flavor_id_fkey"
            columns: ["flavor_id"]
            referencedRelation: "flavors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_order_id_fkey"
            columns: ["order_id"]
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_product_id_fkey"
            columns: ["product_id"]
            referencedRelation: "products"
            referencedColumns: ["id"]
          }
        ]
      }
      orders: {
        Row: {
          created_at: string | null
          id: string
          payment_method: string | null
          status: string
          total_price: number
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          payment_method?: string | null
          status?: string
          total_price: number
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          payment_method?: string | null
          status?: string
          total_price?: number
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "orders_user_id_fkey"
            columns: ["user_id"]
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          }
        ]
      }
      products: {
        Row: {
          category_ar: string | null
          category_en: string | null
          created_at: string | null
          id: string
          image_url: string | null
          is_available: boolean | null
          name_ar: string
          name_en: string
          price: number
          type: string
        }
        Insert: {
          category_ar?: string | null
          category_en?: string | null
          created_at?: string | null
          id?: string
          image_url?: string | null
          is_available?: boolean | null
          name_ar: string
          name_en: string
          price: number
          type: string
        }
        Update: {
          category_ar?: string | null
          category_en?: string | null
          created_at?: string | null
          id?: string
          image_url?: string | null
          is_available?: boolean | null
          name_ar?: string
          name_en?: string
          price?: number
          type?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          full_name: string | null
          id: string
          phone: string | null
          role: string
          updated_at: string | null
        }
        Insert: {
          full_name?: string | null
          id: string
          phone?: string | null
          role?: string
          updated_at?: string | null
        }
        Update: {
          full_name?: string | null
          id?: string
          phone?: string | null
          role?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "profiles_id_fkey"
            columns: ["id"]
            referencedRelation: "users"
            referencedColumns: ["id"]
          }
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      handle_new_user: {
        Args: Record<PropertyKey, never>
        Returns: unknown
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
