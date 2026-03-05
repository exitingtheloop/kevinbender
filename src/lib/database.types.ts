export interface Database {
  public: {
    Tables: {
      listings: {
        Row: {
          id: string;
          slug: string;
          address: string;
          city: string;
          state: string;
          zip_code: string;
          status: 'active' | 'sold' | 'pending';
          price: number | null;
          bedrooms: number | null;
          bathrooms: number | null;
          square_feet: number | null;
          description: string;
          sold_date: string | null;
          video_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          address: string;
          city: string;
          state: string;
          zip_code: string;
          status: 'active' | 'sold' | 'pending';
          price?: number | null;
          bedrooms?: number | null;
          bathrooms?: number | null;
          square_feet?: number | null;
          description: string;
          sold_date?: string | null;
          video_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          slug?: string;
          address?: string;
          city?: string;
          state?: string;
          zip_code?: string;
          status?: 'active' | 'sold' | 'pending';
          price?: number | null;
          bedrooms?: number | null;
          bathrooms?: number | null;
          square_feet?: number | null;
          description?: string;
          sold_date?: string | null;
          video_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: '';
            columns: [];
            isOneToOne: false;
            referencedRelation: '';
            referencedColumns: [];
          },
        ];
      };
      listing_assets: {
        Row: {
          id: string;
          listing_id: string;
          url: string;
          type: 'image';
          is_cover: boolean;
          order: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          listing_id: string;
          url: string;
          type: 'image';
          is_cover?: boolean;
          order: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          listing_id?: string;
          url?: string;
          type?: 'image';
          is_cover?: boolean;
          order?: number;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'listing_assets_listing_id_fkey';
            columns: ['listing_id'];
            isOneToOne: false;
            referencedRelation: 'listings';
            referencedColumns: ['id'];
          },
        ];
      };
      contact_requests: {
        Row: {
          id: string;
          name: string;
          email: string;
          phone: string | null;
          message: string | null;
          interest: string | null;
          listing_id: string | null;
          created_at: string;
          status: string;
        };
        Insert: {
          id?: string;
          name: string;
          email: string;
          phone?: string | null;
          message?: string | null;
          interest?: string | null;
          listing_id?: string | null;
          created_at?: string;
          status?: string;
        };
        Update: {
          id?: string;
          name?: string;
          email?: string;
          phone?: string | null;
          message?: string | null;
          interest?: string | null;
          listing_id?: string | null;
          created_at?: string;
          status?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'contact_requests_listing_id_fkey';
            columns: ['listing_id'];
            isOneToOne: false;
            referencedRelation: 'listings';
            referencedColumns: ['id'];
          },
        ];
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
}

export type Listing = Database['public']['Tables']['listings']['Row'];
export type ListingAsset = Database['public']['Tables']['listing_assets']['Row'];

export interface ListingWithDetails extends Listing {
  listing_assets: ListingAsset[];
}
