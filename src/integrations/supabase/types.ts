export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18";
  };
  public: {
    Tables: {
      complaint_submissions: {
        Row: {
          affected_component: string | null;
          bike_usable: string | null;
          category: string;
          chassis_number: string | null;
          city: string;
          created_at: string;
          dealer_city: string | null;
          dealer_inspected: string | null;
          dealer_name: string | null;
          description: string;
          email: string | null;
          error_code: string | null;
          full_name: string;
          id: string;
          inspection_details: string | null;
          issue_date: string | null;
          issue_frequency: string | null;
          mobile: string;
          model: string | null;
          odometer_km: number | null;
          order_number: string | null;
          outcome: string | null;
          preferred_contact: string;
          preferred_language: string | null;
          previous_reference: string | null;
          purchase_date: string | null;
          reference_number: string;
          reported_before: string;
          safety_incident: string | null;
          serial_number: string | null;
          subject: string;
          whatsapp: string | null;
        };
        Insert: {
          affected_component?: string | null;
          bike_usable?: string | null;
          category: string;
          chassis_number?: string | null;
          city: string;
          created_at?: string;
          dealer_city?: string | null;
          dealer_inspected?: string | null;
          dealer_name?: string | null;
          description: string;
          email?: string | null;
          error_code?: string | null;
          full_name: string;
          id?: string;
          inspection_details?: string | null;
          issue_date?: string | null;
          issue_frequency?: string | null;
          mobile: string;
          model?: string | null;
          odometer_km?: number | null;
          order_number?: string | null;
          outcome?: string | null;
          preferred_contact: string;
          preferred_language?: string | null;
          previous_reference?: string | null;
          purchase_date?: string | null;
          reference_number: string;
          reported_before?: string;
          safety_incident?: string | null;
          serial_number?: string | null;
          subject: string;
          whatsapp?: string | null;
        };
        Update: {
          affected_component?: string | null;
          bike_usable?: string | null;
          category?: string;
          chassis_number?: string | null;
          city?: string;
          created_at?: string;
          dealer_city?: string | null;
          dealer_inspected?: string | null;
          dealer_name?: string | null;
          description?: string;
          email?: string | null;
          error_code?: string | null;
          full_name?: string;
          id?: string;
          inspection_details?: string | null;
          issue_date?: string | null;
          issue_frequency?: string | null;
          mobile?: string;
          model?: string | null;
          odometer_km?: number | null;
          order_number?: string | null;
          outcome?: string | null;
          preferred_contact?: string;
          preferred_language?: string | null;
          previous_reference?: string | null;
          purchase_date?: string | null;
          reference_number?: string;
          reported_before?: string;
          safety_incident?: string | null;
          serial_number?: string | null;
          subject?: string;
          whatsapp?: string | null;
        };
        Relationships: [];
      };
      contact_enquiries: {
        Row: {
          created_at: string;
          email: string | null;
          enquiry_type: string | null;
          id: string;
          message: string;
          model: string | null;
          name: string;
          phone: string;
        };
        Insert: {
          created_at?: string;
          email?: string | null;
          enquiry_type?: string | null;
          id?: string;
          message: string;
          model?: string | null;
          name: string;
          phone: string;
        };
        Update: {
          created_at?: string;
          email?: string | null;
          enquiry_type?: string | null;
          id?: string;
          message?: string;
          model?: string | null;
          name?: string;
          phone?: string;
        };
        Relationships: [];
      };
      dealer_applications: {
        Row: {
          after_sales_willing: string;
          brand_names: string | null;
          business_name: string | null;
          city: string;
          covered_area_sqft: number | null;
          created_at: string;
          current_business_activity: string;
          email: string;
          experience_years: string;
          frontage_ft: number | null;
          full_name: string;
          heard_about: string | null;
          id: string;
          investment_budget: string;
          investment_readiness: string;
          launch_timeline: string;
          maps_link: string | null;
          mobile_whatsapp: string;
          monthly_sales: number | null;
          other_brands: string | null;
          preferred_area: string;
          property_status: string | null;
          province: string;
          receive_updates: boolean;
          role: string;
          showroom_address: string | null;
          showroom_location_status: string;
          technician_availability: string;
          why_partner: string | null;
          workshop_space: string;
        };
        Insert: {
          after_sales_willing: string;
          brand_names?: string | null;
          business_name?: string | null;
          city: string;
          covered_area_sqft?: number | null;
          created_at?: string;
          current_business_activity: string;
          email: string;
          experience_years: string;
          frontage_ft?: number | null;
          full_name: string;
          heard_about?: string | null;
          id?: string;
          investment_budget: string;
          investment_readiness: string;
          launch_timeline: string;
          maps_link?: string | null;
          mobile_whatsapp: string;
          monthly_sales?: number | null;
          other_brands?: string | null;
          preferred_area: string;
          property_status?: string | null;
          province: string;
          receive_updates?: boolean;
          role: string;
          showroom_address?: string | null;
          showroom_location_status: string;
          technician_availability: string;
          why_partner?: string | null;
          workshop_space: string;
        };
        Update: {
          after_sales_willing?: string;
          brand_names?: string | null;
          business_name?: string | null;
          city?: string;
          covered_area_sqft?: number | null;
          created_at?: string;
          current_business_activity?: string;
          email?: string;
          experience_years?: string;
          frontage_ft?: number | null;
          full_name?: string;
          heard_about?: string | null;
          id?: string;
          investment_budget?: string;
          investment_readiness?: string;
          launch_timeline?: string;
          maps_link?: string | null;
          mobile_whatsapp?: string;
          monthly_sales?: number | null;
          other_brands?: string | null;
          preferred_area?: string;
          property_status?: string | null;
          province?: string;
          receive_updates?: boolean;
          role?: string;
          showroom_address?: string | null;
          showroom_location_status?: string;
          technician_availability?: string;
          why_partner?: string | null;
          workshop_space?: string;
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

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    keyof DefaultSchema["Enums"] | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    keyof DefaultSchema["CompositeTypes"] | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  public: {
    Enums: {},
  },
} as const;
