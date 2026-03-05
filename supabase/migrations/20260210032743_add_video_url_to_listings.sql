/*
  # Add Video URL Column to Listings

  1. Schema Changes
    - Add `video_url` (text, nullable) column to `listings` table
    - This allows each listing to have an optional background video for the hero section

  2. Data Updates
    - Update existing listings with placeholder video URLs
    - 7 listings will receive video URLs, 1 will remain with image-only hero
*/

-- Add video_url column
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'listings' AND column_name = 'video_url'
  ) THEN
    ALTER TABLE listings ADD COLUMN video_url TEXT;
  END IF;
END $$;

-- Update listings with video URLs
UPDATE listings SET video_url = 'https://s3.us-west-1.wasabisys.com/epicpoolsvideos/marywood.mp4'
WHERE slug = '123-ocean-view-drive';

UPDATE listings SET video_url = 'https://s3.us-west-1.wasabisys.com/epicpoolsvideos/drakesbay.mp4'
WHERE slug = '456-hillcrest-lane';

UPDATE listings SET video_url = 'https://s3.us-west-1.wasabisys.com/epicpoolsvideos/portseabourne.mp4'
WHERE slug = '789-coastal-blvd';

UPDATE listings SET video_url = 'https://s3.us-west-1.wasabisys.com/epicpoolsvideos/15skyranch.mp4'
WHERE slug = '234-palm-court';

UPDATE listings SET video_url = 'https://s3.us-west-1.wasabisys.com/epicpoolsvideos/miramonte.mp4'
WHERE slug = '567-sunset-ridge';

UPDATE listings SET video_url = 'https://s3.us-west-1.wasabisys.com/epicpoolsvideos/columnar.mp4'
WHERE slug = '890-vineyard-circle';

UPDATE listings SET video_url = 'https://s3.us-west-1.wasabisys.com/epicpoolsvideos/ridgepark.mp4'
WHERE slug = '321-bayview-terrace';