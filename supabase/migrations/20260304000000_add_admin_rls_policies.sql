/*
  # Add Admin RLS Policies

  Add INSERT, UPDATE, DELETE policies for authenticated users on:
  - listings
  - listing_assets

  Add SELECT, UPDATE, DELETE policies for authenticated users on:
  - contact_requests

  Existing public SELECT/INSERT policies remain untouched.
*/

-- ═══ LISTINGS: Authenticated CRUD ═══

CREATE POLICY "Authenticated users can insert listings"
  ON listings
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update listings"
  ON listings
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete listings"
  ON listings
  FOR DELETE
  TO authenticated
  USING (true);

-- ═══ LISTING_ASSETS: Authenticated CRUD ═══

CREATE POLICY "Authenticated users can insert listing_assets"
  ON listing_assets
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update listing_assets"
  ON listing_assets
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete listing_assets"
  ON listing_assets
  FOR DELETE
  TO authenticated
  USING (true);

-- ═══ CONTACT_REQUESTS: Authenticated Read/Update/Delete ═══

CREATE POLICY "Authenticated users can read contact_requests"
  ON contact_requests
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can update contact_requests"
  ON contact_requests
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete contact_requests"
  ON contact_requests
  FOR DELETE
  TO authenticated
  USING (true);
