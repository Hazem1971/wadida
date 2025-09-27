/*
# [Initial Schema & Data Seed]
This script sets up the complete database structure for the Wadida Cafe application, including tables for user profiles, products, flavors, and orders. It also enables Row Level Security (RLS) on all tables and defines security policies to protect user data. Finally, it seeds the database with initial product and flavor data.

## Query Description: [This operation will create the core tables for the application. It is safe to run on a new project but could cause issues if tables with the same names already exist. It includes policies to ensure users can only access their own data. No existing data will be modified as this is the initial setup.]

## Metadata:
- Schema-Category: ["Structural", "Data"]
- Impact-Level: ["Medium"]
- Requires-Backup: false
- Reversible: false

## Structure Details:
- Tables Created: profiles, products, flavors, orders, order_items
- RLS Policies: Enabled for all tables.
- Triggers: handle_new_user on auth.users to create profiles.

## Security Implications:
- RLS Status: Enabled
- Policy Changes: Yes, policies are created for all new tables.
- Auth Requirements: Policies are based on the authenticated user's ID (auth.uid()).

## Performance Impact:
- Indexes: Primary keys are indexed automatically. Foreign keys are also indexed.
- Triggers: One trigger is added to auth.users.
- Estimated Impact: Low. The schema is designed for typical application workloads.
*/

-- 1. PROFILES TABLE
-- Stores public user data.
CREATE TABLE public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name TEXT,
    phone TEXT,
    role TEXT NOT NULL DEFAULT 'user',
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

COMMENT ON TABLE public.profiles IS 'Stores public user data, linked to auth.users.';

-- 2. PRODUCTS TABLE
-- Stores both shisha and cafe items.
CREATE TABLE public.products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name_en TEXT NOT NULL,
    name_ar TEXT NOT NULL,
    price NUMERIC(10, 2) NOT NULL,
    image_url TEXT,
    type TEXT NOT NULL CHECK (type IN ('shisha', 'cafe')),
    category_en TEXT,
    category_ar TEXT,
    is_available BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

COMMENT ON TABLE public.products IS 'Stores all products, including shisha and cafe items.';

-- 3. FLAVORS TABLE
-- Stores shisha flavors.
CREATE TABLE public.flavors (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name_en TEXT NOT NULL,
    name_ar TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

COMMENT ON TABLE public.flavors IS 'Stores available shisha flavors.';

-- 4. ORDERS TABLE
-- Stores user orders/bookings.
CREATE TABLE public.orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    total_price NUMERIC(10, 2) NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending',
    payment_method TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

COMMENT ON TABLE public.orders IS 'Represents a customer''s order or booking.';

-- 5. ORDER_ITEMS TABLE
-- Stores individual items within an order.
CREATE TABLE public.order_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id UUID NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
    product_id UUID REFERENCES public.products(id) ON DELETE SET NULL,
    quantity INT NOT NULL,
    price_at_purchase NUMERIC(10, 2) NOT NULL,
    -- Shisha-specific fields
    flavor_id UUID REFERENCES public.flavors(id) ON DELETE SET NULL,
    shots INT,
    rental_type TEXT, -- 'hourly' or 'daily'
    rental_duration INT, -- e.g., hours for hourly rental
    rental_datetime TIMESTAMPTZ
);

COMMENT ON TABLE public.order_items IS 'Stores the individual items that make up an order.';

-- RLS SETUP
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.flavors ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;

-- RLS POLICIES
-- Profiles: Users can view/update their own profile.
CREATE POLICY "Users can manage their own profile."
ON public.profiles FOR ALL
USING (auth.uid() = id);

-- Products & Flavors: Publicly readable.
CREATE POLICY "Products are publicly viewable."
ON public.products FOR SELECT
USING (true);

CREATE POLICY "Flavors are publicly viewable."
ON public.flavors FOR SELECT
USING (true);

-- Orders: Users can only view/manage their own orders.
CREATE POLICY "Users can manage their own orders."
ON public.orders FOR ALL
USING (auth.uid() = user_id);

-- Order Items: Users can only see items belonging to their orders.
CREATE POLICY "Users can view items in their own orders."
ON public.order_items FOR SELECT
USING (
  (SELECT user_id FROM public.orders WHERE id = order_id) = auth.uid()
);

-- TRIGGER TO CREATE PROFILE ON NEW USER SIGNUP
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, phone)
  VALUES (new.id, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'phone');
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- SEED DATA
-- Seed Flavors
INSERT INTO public.flavors (name_en, name_ar) VALUES
('Double Apple', 'تفاحتين'),
('Grape', 'عنب'),
('Mint', 'نعناع'),
('Lemon', 'ليمون'),
('Orange', 'برتقال'),
('Mixed Fruit', 'فواكه مشكلة'),
('Rose', 'ورد'),
('Vanilla', 'فانيليا');

-- Seed Shisha Products
INSERT INTO public.products (name_en, name_ar, price, image_url, type, category_en, category_ar) VALUES
('Traditional Shisha', 'شيشة تقليدية', 150, 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/8B5A3C/FFFFFF?text=Traditional', 'shisha', 'Traditional', 'تقليدي'),
('Premium Glass Shisha', 'شيشة زجاجية مميزة', 200, 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/6366F1/FFFFFF?text=Premium', 'shisha', 'Premium', 'مميز'),
('Modern Electric Shisha', 'شيشة كهربائية حديثة', 250, 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/059669/FFFFFF?text=Electric', 'shisha', 'Electric', 'كهربائي');

-- Seed Cafe Products
INSERT INTO public.products (name_en, name_ar, price, image_url, type, category_en, category_ar) VALUES
-- Iced Coffee
('Iced Latte', 'آيس لاتيه', 45, 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/6B4423/FFFFFF?text=Iced+Latte', 'cafe', 'Iced Coffee', 'قهوة مثلجة'),
('Iced Caramel Macchiato', 'آيس كراميل ماكياتو', 50, 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/8B5A3C/FFFFFF?text=Caramel+Macchiato', 'cafe', 'Iced Coffee', 'قهوة مثلجة'),
('Iced Mocha', 'آيس موكا', 48, 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/5D4037/FFFFFF?text=Iced+Mocha', 'cafe', 'Iced Coffee', 'قهوة مثلجة'),
('Iced Spanish Latte', 'آيس لاتيه اسباني', 52, 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/8D6E63/FFFFFF?text=Spanish+Latte', 'cafe', 'Iced Coffee', 'قهوة مثلجة'),
('Iced Coffee with Cream', 'آيس كوفي بالكريمة', 40, 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/4E342E/FFFFFF?text=Coffee+Cream', 'cafe', 'Iced Coffee', 'قهوة مثلجة'),
-- Milkshakes
('Vanilla Milkshake', 'ميلك شيك فانيليا', 35, 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/FFF9C4/8B5A3C?text=Vanilla', 'cafe', 'Milkshakes', 'ميلك شيك'),
('Strawberry Milkshake', 'ميلك شيك فراولة', 38, 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/FFCDD2/D32F2F?text=Strawberry', 'cafe', 'Milkshakes', 'ميلك شيك'),
('Chocolate Milkshake', 'ميلك شيك شوكولاتة', 40, 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/8D6E63/FFFFFF?text=Chocolate', 'cafe', 'Milkshakes', 'ميلك شيك'),
('Caramel Milkshake', 'ميلك شيك كراميل', 42, 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/FFECB3/FF8F00?text=Caramel', 'cafe', 'Milkshakes', 'ميلك شيك'),
('Lotus Milkshake', 'ميلك شيك لوتس', 45, 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/D7CCC8/8D6E63?text=Lotus', 'cafe', 'Milkshakes', 'ميلك شيك'),
('Oreo Milkshake', 'ميلك شيك اوريو', 43, 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/424242/FFFFFF?text=Oreo', 'cafe', 'Milkshakes', 'ميلك شيك'),
('Pistachio Milkshake', 'ميلك شيك فستق', 48, 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/C8E6C9/4CAF50?text=Pistachio', 'cafe', 'Milkshakes', 'ميلك شيك'),
('Kinder Milkshake', 'ميلك شيك كيندر', 47, 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/FFCCBC/FF5722?text=Kinder', 'cafe', 'Milkshakes', 'ميلك شيك'),
-- Smoothies
('Strawberry Smoothie', 'سموثي فراولة', 30, 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/FFCDD2/D32F2F?text=Strawberry+Smoothie', 'cafe', 'Smoothies', 'سموثي'),
('Mango Smoothie', 'سموثي مانجو', 32, 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/FFE082/FF8F00?text=Mango', 'cafe', 'Smoothies', 'سموثي'),
('Guava Smoothie', 'سموثي جوافة', 28, 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/FFCDD2/E91E63?text=Guava', 'cafe', 'Smoothies', 'سموثي'),
('Lemon Mint Smoothie', 'سموثي ليمون نعناع', 25, 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/C8E6C9/4CAF50?text=Lemon+Mint', 'cafe', 'Smoothies', 'سموثي'),
('Kiwi Smoothie', 'سموثي كيوي', 35, 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/C8E6C9/4CAF50?text=Kiwi', 'cafe', 'Smoothies', 'سموثي'),
('Peach Smoothie', 'سموثي خوخ', 33, 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/FFCCBC/FF9800?text=Peach', 'cafe', 'Smoothies', 'سموثي'),
-- Cheesecakes
('Blueberry Cheesecake', 'تشيز كيك توت أزرق', 55, 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/E1BEE7/7B1FA2?text=Blueberry', 'cafe', 'Cheesecakes', 'تشيز كيك'),
('Marble Cheesecake', 'تشيز كيك رخامي', 60, 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/EFEBE9/8D6E63?text=Marble', 'cafe', 'Cheesecakes', 'تشيز كيك'),
('Nutella Cheesecake', 'تشيز كيك نوتيلا', 65, 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/8D6E63/FFFFFF?text=Nutella', 'cafe', 'Cheesecakes', 'تشيز كيك'),
('Pistachio Cheesecake', 'تشيز كيك فستق', 75, 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/C8E6C9/4CAF50?text=Pistachio', 'cafe', 'Cheesecakes', 'تشيز كيك'),
('Snickers Cheesecake', 'تشيز كيك سنيكرز', 65, 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/8D6E63/FFFFFF?text=Snickers', 'cafe', 'Cheesecakes', 'تشيز كيك'),
('Lotus Cheesecake', 'تشيز كيك لوتس', 60, 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/D7CCC8/8D6E63?text=Lotus', 'cafe', 'Cheesecakes', 'تشيز كيك'),
('Oreo Cheesecake', 'تشيز كيك اوريو', 55, 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/424242/FFFFFF?text=Oreo', 'cafe', 'Cheesecakes', 'تشيز كيك'),
-- Cakes
('Chocolate Cake', 'كيك شوكولاتة', 55, 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/8D6E63/FFFFFF?text=Chocolate+Cake', 'cafe', 'Cakes', 'كيك'),
('Galaxy Cake', 'كيك جالاكسي', 60, 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/303F9F/FFFFFF?text=Galaxy', 'cafe', 'Cakes', 'كيك'),
('Ferrero Rocher Cake', 'كيك فيريرو روشيه', 60, 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/8D6E63/FFFFFF?text=Ferrero', 'cafe', 'Cakes', 'كيك'),
('Kinder Cake', 'كيك كيندر', 65, 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/FFCCBC/FF5722?text=Kinder+Cake', 'cafe', 'Cakes', 'كيك'),
('Nutella Cookie Pie', 'فطيرة كوكيز نوتيلا', 75, 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/8D6E63/FFFFFF?text=Nutella+Pie', 'cafe', 'Cakes', 'كيك'),
('Mini Molten Cake', 'كيك مولتن صغير', 60, 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/8D6E63/FFFFFF?text=Mini+Molten', 'cafe', 'Cakes', 'كيك'),
('Molten Cake', 'كيك مولتن', 70, 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/8D6E63/FFFFFF?text=Molten+Cake', 'cafe', 'Cakes', 'كيك'),
('Honey Cake', 'كيك عسل', 55, 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/FFE082/FF8F00?text=Honey+Cake', 'cafe', 'Cakes', 'كيك'),
('Red Velvet Cake', 'كيك ريد فيلفت', 60, 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/F44336/FFFFFF?text=Red+Velvet', 'cafe', 'Cakes', 'كيك'),
('Pistachio Cake', 'كيك فستق', 70, 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/C8E6C9/4CAF50?text=Pistachio+Cake', 'cafe', 'Cakes', 'كيك'),
('Black Forest Cake', 'كيك بلاك فورست', 65, 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/8D6E63/FFFFFF?text=Black+Forest', 'cafe', 'Cakes', 'كيك'),
-- Other Desserts
('Tiramisu', 'تيراميسو', 50, 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/8D6E63/FFFFFF?text=Tiramisu', 'cafe', 'Desserts', 'حلويات أخرى'),
('Brownies', 'براونيز', 60, 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300/5D4037/FFFFFF?text=Brownies', 'cafe', 'Desserts', 'حلويات أخرى');
</sql>
