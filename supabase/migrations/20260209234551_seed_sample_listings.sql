/*
  # Seed Sample Listings Data

  This migration adds sample property listings for demonstration purposes.

  1. Sample Listings (8 properties)
    - Mix of Active and Sold properties
    - Realistic Orange County addresses
    - Price range: $850K - $2.8M
    - Various property sizes and configurations

  2. Sample Listing Assets
    - Cover images and gallery images for each listing
    - High-quality Pexels stock photos
*/

INSERT INTO listings (slug, address, city, state, zip_code, status, price, bedrooms, bathrooms, square_feet, description, sold_date)
VALUES
  (
    '123-ocean-view-drive',
    '123 Ocean View Drive',
    'Newport Beach',
    'CA',
    '92660',
    'active',
    2850000,
    5,
    4.5,
    4200,
    'Stunning oceanfront property with panoramic views of the Pacific. This meticulously designed residence features an open floor plan, chef''s kitchen with top-of-the-line appliances, and a primary suite with private balcony overlooking the water.

The outdoor living space includes a heated infinity pool, spa, and multiple entertaining areas. Smart home technology throughout with premium finishes at every turn.

Located in one of Newport Beach''s most prestigious neighborhoods with easy access to world-class dining, shopping, and beaches.',
    NULL
  ),
  (
    '456-hillcrest-lane',
    '456 Hillcrest Lane',
    'Irvine',
    'CA',
    '92618',
    'active',
    1495000,
    4,
    3,
    2800,
    'Welcome to this beautifully updated home in the heart of Irvine''s award-winning school district. This single-story gem offers an ideal floor plan for modern living with high ceilings, abundant natural light, and seamless indoor-outdoor flow.

The backyard oasis features mature landscaping, a covered patio perfect for entertaining, and a sparkling pool. Recent updates include new flooring, fresh paint, and updated bathrooms.

Minutes from Irvine Spectrum, major freeways, and top-rated schools.',
    NULL
  ),
  (
    '789-coastal-blvd',
    '789 Coastal Boulevard',
    'Laguna Beach',
    'CA',
    '92651',
    'sold',
    2250000,
    4,
    3.5,
    3100,
    'Architectural masterpiece perched above the Laguna coastline with breathtaking ocean views from nearly every room. This contemporary home seamlessly blends indoor and outdoor living with floor-to-ceiling windows and multiple decks.

Features include a gourmet kitchen, home office, wine cellar, and three-car garage. The primary suite is a true retreat with a spa-like bathroom and private terrace.

Walk to downtown Laguna''s world-famous galleries, restaurants, and beaches.',
    '2024-01-15'
  ),
  (
    '234-palm-court',
    '234 Palm Court',
    'Costa Mesa',
    'CA',
    '92627',
    'active',
    1125000,
    3,
    2.5,
    2100,
    'Charming Spanish-style home in one of Costa Mesa''s most sought-after neighborhoods. This well-maintained property offers timeless character with modern updates throughout.

The spacious living room features a wood-burning fireplace and beamed ceilings. The private backyard is perfect for outdoor entertaining with mature fruit trees and a detached studio/guest house.

Close to South Coast Plaza, beaches, and the vibrant Westside Costa Mesa dining scene.',
    NULL
  ),
  (
    '567-sunset-ridge',
    '567 Sunset Ridge',
    'Huntington Beach',
    'CA',
    '92648',
    'sold',
    1650000,
    4,
    3,
    2650,
    'Stunning coastal contemporary in the coveted Sunset Beach area. This meticulously maintained home offers an open concept design with soaring ceilings and abundant natural light.

The gourmet kitchen features quartz countertops, custom cabinetry, and high-end appliances. The spacious primary suite includes a walk-in closet and spa-inspired bathroom.

Just steps from the sand with easy access to downtown Huntington Beach and PCH.',
    '2024-02-28'
  ),
  (
    '890-vineyard-circle',
    '890 Vineyard Circle',
    'Tustin',
    'CA',
    '92780',
    'active',
    985000,
    4,
    2.5,
    2400,
    'Beautiful family home in Tustin''s established Tustin Ranch community. This well-designed floor plan offers spacious rooms, a large bonus room, and plenty of storage.

The updated kitchen opens to a family room with fireplace - perfect for everyday living and entertaining. The backyard features a covered patio, built-in BBQ, and room for a pool.

Top-rated Tustin Unified schools, parks, and the Tustin Market Place shopping nearby.',
    NULL
  ),
  (
    '321-bayview-terrace',
    '321 Bayview Terrace',
    'Dana Point',
    'CA',
    '92629',
    'sold',
    1875000,
    3,
    2.5,
    2200,
    'Elegant single-level living with stunning harbor and ocean views. This beautifully appointed home features an open floor plan designed for effortless entertaining.

High-end finishes include hardwood floors, custom built-ins, and designer lighting. The gourmet kitchen boasts a large center island and premium appliances.

Walking distance to Dana Point Harbor, world-class restaurants, and the famous Strand Beach.',
    '2023-11-20'
  ),
  (
    '654-seaview-estate',
    '654 Seaview Estate',
    'San Clemente',
    'CA',
    '92672',
    'active',
    2195000,
    5,
    4,
    3800,
    'Spectacular estate property with panoramic ocean and coastline views. This impressive residence offers luxurious living with high ceilings, premium materials, and thoughtful design throughout.

The main level features a grand living room, formal dining, gourmet kitchen, and primary suite with ocean-view terrace. Downstairs includes additional bedrooms, a media room, and direct access to the rear yard.

Set in a quiet cul-de-sac with easy beach access and minutes to downtown San Clemente''s charming shops and restaurants.',
    NULL
  );

INSERT INTO listing_assets (listing_id, url, type, is_cover, "order")
SELECT id, 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1600', 'image', true, 0
FROM listings WHERE slug = '123-ocean-view-drive'
UNION ALL
SELECT id, 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1600', 'image', false, 1
FROM listings WHERE slug = '123-ocean-view-drive'
UNION ALL
SELECT id, 'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=1600', 'image', false, 2
FROM listings WHERE slug = '123-ocean-view-drive'
UNION ALL
SELECT id, 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=1600', 'image', false, 3
FROM listings WHERE slug = '123-ocean-view-drive';

INSERT INTO listing_assets (listing_id, url, type, is_cover, "order")
SELECT id, 'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=1600', 'image', true, 0
FROM listings WHERE slug = '456-hillcrest-lane'
UNION ALL
SELECT id, 'https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=1600', 'image', false, 1
FROM listings WHERE slug = '456-hillcrest-lane'
UNION ALL
SELECT id, 'https://images.pexels.com/photos/1648776/pexels-photo-1648776.jpeg?auto=compress&cs=tinysrgb&w=1600', 'image', false, 2
FROM listings WHERE slug = '456-hillcrest-lane';

INSERT INTO listing_assets (listing_id, url, type, is_cover, "order")
SELECT id, 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1600', 'image', true, 0
FROM listings WHERE slug = '789-coastal-blvd'
UNION ALL
SELECT id, 'https://images.pexels.com/photos/1454806/pexels-photo-1454806.jpeg?auto=compress&cs=tinysrgb&w=1600', 'image', false, 1
FROM listings WHERE slug = '789-coastal-blvd'
UNION ALL
SELECT id, 'https://images.pexels.com/photos/2251247/pexels-photo-2251247.jpeg?auto=compress&cs=tinysrgb&w=1600', 'image', false, 2
FROM listings WHERE slug = '789-coastal-blvd'
UNION ALL
SELECT id, 'https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg?auto=compress&cs=tinysrgb&w=1600', 'image', false, 3
FROM listings WHERE slug = '789-coastal-blvd';

INSERT INTO listing_assets (listing_id, url, type, is_cover, "order")
SELECT id, 'https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg?auto=compress&cs=tinysrgb&w=1600', 'image', true, 0
FROM listings WHERE slug = '234-palm-court'
UNION ALL
SELECT id, 'https://images.pexels.com/photos/1668860/pexels-photo-1668860.jpeg?auto=compress&cs=tinysrgb&w=1600', 'image', false, 1
FROM listings WHERE slug = '234-palm-court';

INSERT INTO listing_assets (listing_id, url, type, is_cover, "order")
SELECT id, 'https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&w=1600', 'image', true, 0
FROM listings WHERE slug = '567-sunset-ridge'
UNION ALL
SELECT id, 'https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg?auto=compress&cs=tinysrgb&w=1600', 'image', false, 1
FROM listings WHERE slug = '567-sunset-ridge'
UNION ALL
SELECT id, 'https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=1600', 'image', false, 2
FROM listings WHERE slug = '567-sunset-ridge';

INSERT INTO listing_assets (listing_id, url, type, is_cover, "order")
SELECT id, 'https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=1600', 'image', true, 0
FROM listings WHERE slug = '890-vineyard-circle'
UNION ALL
SELECT id, 'https://images.pexels.com/photos/1643384/pexels-photo-1643384.jpeg?auto=compress&cs=tinysrgb&w=1600', 'image', false, 1
FROM listings WHERE slug = '890-vineyard-circle';

INSERT INTO listing_assets (listing_id, url, type, is_cover, "order")
SELECT id, 'https://images.pexels.com/photos/2157685/pexels-photo-2157685.jpeg?auto=compress&cs=tinysrgb&w=1600', 'image', true, 0
FROM listings WHERE slug = '321-bayview-terrace'
UNION ALL
SELECT id, 'https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=1600', 'image', false, 1
FROM listings WHERE slug = '321-bayview-terrace'
UNION ALL
SELECT id, 'https://images.pexels.com/photos/2440471/pexels-photo-2440471.jpeg?auto=compress&cs=tinysrgb&w=1600', 'image', false, 2
FROM listings WHERE slug = '321-bayview-terrace';

INSERT INTO listing_assets (listing_id, url, type, is_cover, "order")
SELECT id, 'https://images.pexels.com/photos/1438832/pexels-photo-1438832.jpeg?auto=compress&cs=tinysrgb&w=1600', 'image', true, 0
FROM listings WHERE slug = '654-seaview-estate'
UNION ALL
SELECT id, 'https://images.pexels.com/photos/2089698/pexels-photo-2089698.jpeg?auto=compress&cs=tinysrgb&w=1600', 'image', false, 1
FROM listings WHERE slug = '654-seaview-estate'
UNION ALL
SELECT id, 'https://images.pexels.com/photos/1457847/pexels-photo-1457847.jpeg?auto=compress&cs=tinysrgb&w=1600', 'image', false, 2
FROM listings WHERE slug = '654-seaview-estate'
UNION ALL
SELECT id, 'https://images.pexels.com/photos/2082087/pexels-photo-2082087.jpeg?auto=compress&cs=tinysrgb&w=1600', 'image', false, 3
FROM listings WHERE slug = '654-seaview-estate';