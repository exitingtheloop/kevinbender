/*
  # Create Real Estate Agent Website Schema

  1. New Tables
    - `listings`
      - `id` (uuid, primary key)
      - `slug` (text, unique) - URL-friendly identifier
      - `address` (text) - Street address or property title
      - `city` (text) - City name
      - `state` (text, default 'CA') - State abbreviation
      - `zip_code` (text) - ZIP code
      - `status` (text) - Property status: active, sold, or pending
      - `price` (integer, nullable) - Price in dollars
      - `bedrooms` (integer, nullable) - Number of bedrooms
      - `bathrooms` (numeric, nullable) - Number of bathrooms (allows decimals like 2.5)
      - `square_feet` (integer, nullable) - Square footage
      - `description` (text) - Property description
      - `sold_date` (date, nullable) - Date when property was sold
      - `created_at` (timestamptz) - Record creation timestamp
      - `updated_at` (timestamptz) - Record update timestamp

    - `listing_assets`
      - `id` (uuid, primary key)
      - `listing_id` (uuid, foreign key) - Reference to listings table
      - `url` (text) - Asset URL
      - `type` (text) - Asset type (currently only 'image')
      - `is_cover` (boolean) - Whether this is the cover image
      - `order` (integer) - Display order
      - `created_at` (timestamptz) - Record creation timestamp

    - `contact_requests`
      - `id` (uuid, primary key)
      - `name` (text) - Contact's name
      - `email` (text) - Contact's email
      - `phone` (text, nullable) - Contact's phone
      - `message` (text, nullable) - Contact message
      - `interest` (text, nullable) - Type of interest (Buying, Selling, etc.)
      - `listing_id` (uuid, nullable) - Reference to specific listing if applicable
      - `created_at` (timestamptz) - Record creation timestamp
      - `status` (text) - Request status, default 'new'

  2. Security
    - Enable RLS on all tables
    - Public read access for listings and listing_assets
    - Public insert access for contact_requests (lead capture)
*/

-- Create listings table
CREATE TABLE IF NOT EXISTS listings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  address TEXT NOT NULL,
  city TEXT NOT NULL,
  state TEXT DEFAULT 'CA',
  zip_code TEXT NOT NULL,
  status TEXT CHECK (status IN ('active', 'sold', 'pending')) NOT NULL,
  price INTEGER,
  bedrooms INTEGER,
  bathrooms NUMERIC,
  square_feet INTEGER,
  description TEXT NOT NULL,
  sold_date DATE,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Create listing_assets table
CREATE TABLE IF NOT EXISTS listing_assets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  listing_id UUID REFERENCES listings(id) ON DELETE CASCADE,
  url TEXT NOT NULL,
  type TEXT CHECK (type = 'image') NOT NULL,
  is_cover BOOLEAN DEFAULT false,
  "order" INTEGER NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Create contact_requests table
CREATE TABLE IF NOT EXISTS contact_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  message TEXT,
  interest TEXT,
  listing_id UUID REFERENCES listings(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT now(),
  status TEXT DEFAULT 'new'
);

-- Enable RLS
ALTER TABLE listings ENABLE ROW LEVEL SECURITY;
ALTER TABLE listing_assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_requests ENABLE ROW LEVEL SECURITY;

-- Public read policies for listings
CREATE POLICY "Public can read listings" 
  ON listings 
  FOR SELECT 
  USING (true);

-- Public read policies for listing_assets
CREATE POLICY "Public can read listing_assets" 
  ON listing_assets 
  FOR SELECT 
  USING (true);

-- Public insert policy for contact_requests (lead capture)
CREATE POLICY "Public can insert contact_requests" 
  ON contact_requests 
  FOR INSERT 
  WITH CHECK (true);

-- Create index for common queries
CREATE INDEX IF NOT EXISTS idx_listings_status ON listings(status);
CREATE INDEX IF NOT EXISTS idx_listings_slug ON listings(slug);
CREATE INDEX IF NOT EXISTS idx_listing_assets_listing_id ON listing_assets(listing_id);