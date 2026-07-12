-- =======================================================
-- WOODCRAFT FURNITURE - SUPABASE SCHEMA V2 (MASTER UPDATE)
-- =======================================================

-- IMPORTANT: This will drop existing tables to recreate them with the new schema. 
-- Do not run this in a production environment where you need to preserve data without a migration script!
DROP TABLE IF EXISTS order_items CASCADE;
DROP TABLE IF EXISTS orders CASCADE;
DROP TABLE IF EXISTS wishlist CASCADE;
DROP TABLE IF EXISTS reviews CASCADE;
DROP TABLE IF EXISTS products CASCADE;
DROP TABLE IF EXISTS categories CASCADE;

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Categories Table (Phase 4 Foundation)
CREATE TABLE categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL UNIQUE,
    slug TEXT NOT NULL UNIQUE,
    description TEXT,
    image_url TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 2. Products Table (Phase 1 Detailed Schema)
CREATE TABLE products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    description TEXT,
    short_description TEXT,
    price DECIMAL(10,2) NOT NULL,
    original_price DECIMAL(10,2), -- To show discounts/strike-through
    category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
    stock INTEGER DEFAULT 0,
    featured BOOLEAN DEFAULT false,
    rating DECIMAL(3,2) DEFAULT 0,
    images TEXT[] DEFAULT '{}', -- Array of image URLs
    specifications JSONB DEFAULT '{}', -- Flexible key-value pairs
    dimensions TEXT,
    material TEXT,
    color TEXT,
    warranty TEXT,
    delivery_time TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- =======================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- =======================================================

ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- Categories RLS
-- Anyone can read categories
CREATE POLICY "Categories are viewable by everyone" ON categories FOR SELECT USING (true);
-- Only Admins can modify categories
CREATE POLICY "Admins can insert categories" ON categories FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND role = 'admin')
);
CREATE POLICY "Admins can update categories" ON categories FOR UPDATE USING (
    EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND role = 'admin')
);
CREATE POLICY "Admins can delete categories" ON categories FOR DELETE USING (
    EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND role = 'admin')
);

-- Products RLS
-- Anyone can read active products
CREATE POLICY "Products are viewable by everyone" ON products FOR SELECT USING (true);
-- Only Admins can modify products
CREATE POLICY "Admins can insert products" ON products FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND role = 'admin')
);
CREATE POLICY "Admins can update products" ON products FOR UPDATE USING (
    EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND role = 'admin')
);
CREATE POLICY "Admins can delete products" ON products FOR DELETE USING (
    EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND role = 'admin')
);

-- =======================================================
-- SEED DATA (Dummy Data)
-- =======================================================

-- Insert Categories
INSERT INTO categories (name, slug, description) VALUES
('Designer Wooden Sofas', 'designer-wooden-sofas', 'Premium crafted wooden sofas'),
('Designer Wooden Doors', 'designer-wooden-doors', 'Solid wood main doors'),
('Wooden Chairs', 'wooden-chairs', 'Comfortable dining and study chairs'),
('Dining Tables', 'dining-tables', 'Spacious family dining tables'),
('TV Units', 'tv-units', 'Modern wooden entertainment centers'),
('Wooden Beds', 'wooden-beds', 'Sturdy and elegant beds'),
('Wardrobes', 'wardrobes', 'Spacious wooden storage'),
('Wooden Benches', 'wooden-benches', 'Indoor and outdoor benches');

-- Insert Products
INSERT INTO products (name, slug, description, short_description, price, original_price, category_id, stock, featured, rating, images, material, color, warranty, delivery_time) 
VALUES
(
    'Majestic Royal Sofa', 
    'majestic-royal-sofa', 
    'Designer wooden sofa with premium velvet upholstery. Crafted from solid mahogany wood, this sofa brings timeless elegance and supreme comfort to your living room. Features hand-carved detailing and high-density foam cushions.', 
    'Premium handcrafted 3-seater sofa in mahogany.', 
    1169.99, 1299.99, 
    (SELECT id FROM categories WHERE slug = 'designer-wooden-sofas'),
    15, true, 4.9, 
    ARRAY['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'], 
    'Mahogany Wood', 'Royal Blue', '5 Years', '7-10 Days'
),
(
    'Heritage Teak Door', 
    'heritage-teak-door', 
    'Solid teak wood designer main door. Perfect for a grand entrance.', 
    'Heavy-duty solid teak main door.', 
    899.00, 899.00, 
    (SELECT id FROM categories WHERE slug = 'designer-wooden-doors'),
    5, true, 4.8, 
    ARRAY['https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'], 
    'Teak Wood', 'Natural Walnut', '10 Years', '15 Days'
),
(
    'Ergonomic Study Chair', 
    'ergonomic-study-chair', 
    'Comfortable wooden chair with perfect lumbar support for long working hours.', 
    'Classic wooden study chair.', 
    127.00, 149.50, 
    (SELECT id FROM categories WHERE slug = 'wooden-chairs'),
    40, false, 4.7, 
    ARRAY['https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'], 
    'Oak Wood', 'Light Oak', '2 Years', '3-5 Days'
),
(
    'King Size Platform Bed', 
    'king-size-platform-bed', 
    'Sturdy solid wood platform bed with headboard. Does not require a box spring.', 
    'Minimalist solid wood king bed.', 
    799.20, 999.00, 
    (SELECT id FROM categories WHERE slug = 'wooden-beds'),
    10, true, 4.8, 
    ARRAY['https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'], 
    'Sheesham Wood', 'Dark Espresso', '5 Years', '10-12 Days'
);
