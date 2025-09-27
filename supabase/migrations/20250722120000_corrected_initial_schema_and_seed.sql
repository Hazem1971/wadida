/*
# [Initial Schema & Seed Data - Corrected]
This script sets up the initial database schema for the Wadida Cafe application and seeds it with initial data for products and flavors. This corrected version removes invalid XML tags that caused the previous migration to fail.

## Query Description: This operation creates all necessary tables (profiles, products, flavors, orders, order_items), sets up row-level security policies, creates a trigger to handle new user profiles, and inserts initial data. This is a foundational script for the application and is safe to run on a new database. It's intended for initial setup.

## Metadata:
- Schema-Category: "Structural"
- Impact-Level: "High"
- Requires-Backup: false
- Reversible: false

## Structure Details:
- Tables Created: profiles, products, flavors, orders, order_items
- Functions Created: handle_new_user()
- Triggers Created: on_auth_user_created
- RLS Policies: Enabled and configured for all new tables.

## Security Implications:
- RLS Status: Enabled on all application tables.
- Policy Changes: Yes, policies are created to restrict data access to the appropriate users.
- Auth Requirements: Policies are linked to `auth.uid()`.

## Performance Impact:
- Indexes: Primary keys are created, which include indexes. No other custom indexes are added.
- Triggers: One trigger is added to the `auth.users` table.
- Estimated Impact: Low, as this is for initial setup.
*/

-- Create profiles table to store user data
CREATE TABLE public.profiles (
    id uuid NOT NULL PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name text,
    phone text,
    role text NOT NULL DEFAULT 'user',
    updated_at timestamp with time zone
);
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
COMMENT ON TABLE public.profiles IS 'Stores public profile information for each user.';

-- Create products table for shisha and cafe items
CREATE TABLE public.products (
    id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    created_at timestamp with time zone DEFAULT now(),
    name_en text NOT NULL,
    name_ar text NOT NULL,
    price real NOT NULL,
    type text NOT NULL, -- 'shisha' or 'cafe'
    category_en text,
    category_ar text,
    image_url text,
    is_available boolean DEFAULT true
);
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
COMMENT ON TABLE public.products IS 'Stores all sellable products, including shisha and cafe items.';

-- Create flavors table for shisha
CREATE TABLE public.flavors (
    id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    created_at timestamp with time zone DEFAULT now(),
    name_en text NOT NULL,
    name_ar text NOT NULL
);
ALTER TABLE public.flavors ENABLE ROW LEVEL SECURITY;
COMMENT ON TABLE public.flavors IS 'Stores available shisha flavors.';

-- Create orders table
CREATE TABLE public.orders (
    id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    created_at timestamp with time zone DEFAULT now(),
    user_id uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
    total_price real NOT NULL,
    status text NOT NULL DEFAULT 'pending', -- e.g., pending, confirmed, delivered, canceled
    payment_method text
);
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
COMMENT ON TABLE public.orders IS 'Represents a single customer order.';

-- Create order_items table
CREATE TABLE public.order_items (
    id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    order_id uuid NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
    product_id uuid REFERENCES public.products(id) ON DELETE SET NULL,
    quantity integer NOT NULL,
    price_at_purchase real NOT NULL,
    -- Shisha specific details
    flavor_id uuid REFERENCES public.flavors(id) ON DELETE SET NULL,
    shots integer,
    rental_type text,
    rental_duration integer, -- e.g., hours for hourly
    rental_datetime timestamp with time zone
);
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
COMMENT ON TABLE public.order_items IS 'Stores individual items within an order.';

-- Function to create a profile for a new user
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, phone, role)
  VALUES (
    new.id,
    new.raw_user_meta_data->>'full_name',
    new.raw_user_meta_data->>'phone',
    'user'
  );
  RETURN new;
END;
$$;

-- Trigger to call the function on new user creation
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- RLS Policies
-- Profiles
CREATE POLICY "Users can view their own profile." ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can insert their own profile." ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Users can update their own profile." ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- Products & Flavors (Publicly readable)
CREATE POLICY "Products are publicly viewable." ON public.products FOR SELECT USING (true);
CREATE POLICY "Flavors are publicly viewable." ON public.flavors FOR SELECT USING (true);

-- Orders
CREATE POLICY "Users can view their own orders." ON public.orders FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create their own orders." ON public.orders FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Order Items
CREATE POLICY "Users can view items in their own orders." ON public.order_items FOR SELECT USING (
  auth.uid() = (SELECT user_id FROM public.orders WHERE id = order_id)
);
CREATE POLICY "Users can create items for their own orders." ON public.order_items FOR INSERT WITH CHECK (
  auth.uid() = (SELECT user_id FROM public.orders WHERE id = order_id)
);

-- Seed Flavors
INSERT INTO public.flavors (name_en, name_ar) VALUES
('Grape Mint', 'عنب نعناع'),
('Lemon Mint', 'ليمون نعناع'),
('Double Apple', 'تفاحتين'),
('Watermelon', 'بطيخ'),
('Blueberry', 'توت أزرق'),
('Peach', 'خوخ'),
('Gum', 'علكة'),
('Orange', 'برتقال');

-- Seed Shisha Products
INSERT INTO public.products (name_en, name_ar, price, type, image_url) VALUES
('Traditional Shisha', 'شيشة تقليدية', 150, 'shisha', 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x200/8B5A3C/FFFFFF?text=Traditional+Shisha'),
('Modern Shisha', 'شيشة مودرن', 200, 'shisha', 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x200/3d4a59/FFFFFF?text=Modern+Shisha'),
('Khalil Mamoon', 'خليل مأمون', 175, 'shisha', 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x200/c0a080/FFFFFF?text=Khalil+Mamoon');

-- Seed Cafe Products
INSERT INTO public.products (name_en, name_ar, price, type, category_en, category_ar, image_url) VALUES
-- Iced Coffee
('Iced Latte', 'آيس لاتيه', 40, 'cafe', 'Iced Coffee', 'قهوة مثلجة', 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x200/d1c4e9/000000?text=Iced+Latte'),
('Iced Caramel Macchiato', 'آيس كراميل ماكياتو', 50, 'cafe', 'Iced Coffee', 'قهوة مثلجة', 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x200/e6b8a2/000000?text=Caramel+Macchiato'),
('Iced Mocha', 'آيس موكا', 45, 'cafe', 'Iced Coffee', 'قهوة مثلجة', 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x200/8d6e63/FFFFFF?text=Iced+Mocha'),
('Iced Spanish Latte', 'آيس سبانش لاتيه', 55, 'cafe', 'Iced Coffee', 'قهوة مثلجة', 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x200/f5e1da/000000?text=Spanish+Latte'),
('Iced Coffee with Cream', 'قهوة مثلجة بالكريمة', 45, 'cafe', 'Iced Coffee', 'قهوة مثلجة', 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x200/fff8e1/000000?text=Iced+Coffee+Cream'),
-- Milkshakes
('Vanilla Milkshake', 'ميلك شيك فانيلا', 35, 'cafe', 'Milkshakes', 'ميلك شيك', 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x200/f3e5f5/000000?text=Vanilla+Shake'),
('Strawberry Milkshake', 'ميلك شيك فراولة', 40, 'cafe', 'Milkshakes', 'ميلك شيك', 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x200/fce4ec/000000?text=Strawberry+Shake'),
('Chocolate Milkshake', 'ميلك شيك شوكولاتة', 40, 'cafe', 'Milkshakes', 'ميلك شيك', 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x200/795548/FFFFFF?text=Chocolate+Shake'),
('Caramel Milkshake', 'ميلك شيك كراميل', 45, 'cafe', 'Milkshakes', 'ميلك شيك', 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x200/ffe0b2/000000?text=Caramel+Shake'),
('Lotus Milkshake', 'ميلك شيك لوتس', 50, 'cafe', 'Milkshakes', 'ميلك شيك', 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x200/c5a78f/000000?text=Lotus+Shake'),
('Oreo Milkshake', 'ميلك شيك أوريو', 45, 'cafe', 'Milkshakes', 'ميلك شيك', 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x200/263238/FFFFFF?text=Oreo+Shake'),
('Pistachio Milkshake', 'ميلك شيك فستق', 55, 'cafe', 'Milkshakes', 'ميلك شيك', 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x200/a5d6a7/000000?text=Pistachio+Shake'),
('Kinder Milkshake', 'ميلك شيك كيندر', 50, 'cafe', 'Milkshakes', 'ميلك شيك', 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x200/ffcc80/000000?text=Kinder+Shake'),
-- Smoothies
('Strawberry Smoothie', 'سموثي فراولة', 40, 'cafe', 'Smoothies', 'مشروبات السموثي', 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x200/ef9a9a/000000?text=Strawberry+Smoothie'),
('Mango Smoothie', 'سموثي مانجو', 45, 'cafe', 'Smoothies', 'مشروبات السموثي', 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x200/ffcc80/000000?text=Mango+Smoothie'),
('Guava Smoothie', 'سموثي جوافة', 40, 'cafe', 'Smoothies', 'مشروبات السموثي', 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x200/e6ee9c/000000?text=Guava+Smoothie'),
('Lemon Mint Smoothie', 'سموثي ليمون نعناع', 35, 'cafe', 'Smoothies', 'مشروبات السموثي', 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x200/c8e6c9/000000?text=Lemon+Mint'),
('Kiwi Smoothie', 'سموثي كيوي', 45, 'cafe', 'Smoothies', 'مشروبات السموثي', 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x200/81c784/000000?text=Kiwi+Smoothie'),
('Peach Smoothie', 'سموثي خوخ', 45, 'cafe', 'Smoothies', 'مشروبات السموثي', 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x200/ffab91/000000?text=Peach+Smoothie'),
-- Cheesecakes
('Blueberry Cheesecake', 'تشيز كيك توت أزرق', 55, 'cafe', 'Cheesecakes', 'تشيز كيك', 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x200/9fa8da/000000?text=Blueberry+Cheesecake'),
('Marble Cheesecake', 'تشيز كيك ماربل', 60, 'cafe', 'Cheesecakes', 'تشيز كيك', 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x200/e0e0e0/000000?text=Marble+Cheesecake'),
('Nutella Cheesecake', 'تشيز كيك نوتيلا', 65, 'cafe', 'Cheesecakes', 'تشيز كيك', 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x200/795548/FFFFFF?text=Nutella+Cheesecake'),
('Pistachio Cheesecake', 'تشيز كيك فستق', 75, 'cafe', 'Cheesecakes', 'تشيز كيك', 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x200/a5d6a7/000000?text=Pistachio+Cheesecake'),
('Snickers Cheesecake', 'تشيز كيك سنيكرز', 65, 'cafe', 'Cheesecakes', 'تشيز كيك', 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x200/5d4037/FFFFFF?text=Snickers+Cheesecake'),
('Lotus Cheesecake', 'تشيز كيك لوتس', 60, 'cafe', 'Cheesecakes', 'تشيز كيك', 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x200/c5a78f/000000?text=Lotus+Cheesecake'),
('Oreo Cheesecake', 'تشيز كيك أوريو', 55, 'cafe', 'Cheesecakes', 'تشيز كيك', 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x200/424242/FFFFFF?text=Oreo+Cheesecake'),
-- Cakes
('Chocolate Cake', 'كيك شوكولاتة', 55, 'cafe', 'Cakes', 'كيك', 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x200/3e2723/FFFFFF?text=Chocolate+Cake'),
('Galaxy Cake', 'كيك جالاكسي', 60, 'cafe', 'Cakes', 'كيك', 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x200/5d4037/FFFFFF?text=Galaxy+Cake'),
('Ferrero Rocher Cake', 'كيك فيريرو روشيه', 60, 'cafe', 'Cakes', 'كيك', 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x200/bf8f4e/000000?text=Ferrero+Cake'),
('Kinder Cake', 'كيك كيندر', 65, 'cafe', 'Cakes', 'كيك', 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x200/ff9800/000000?text=Kinder+Cake'),
('Nutella Cookie Pie', 'فطيرة كوكيز نوتيلا', 75, 'cafe', 'Cakes', 'كيك', 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x200/8d6e63/FFFFFF?text=Nutella+Pie'),
('Mini Molten Cake', 'ميني مولتن كيك', 60, 'cafe', 'Cakes', 'كيك', 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x200/4e342e/FFFFFF?text=Mini+Molten'),
('Molten Cake', 'مولتن كيك', 70, 'cafe', 'Cakes', 'كيك', 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x200/4e342e/FFFFFF?text=Molten+Cake'),
('Honey Cake', 'كيكة العسل', 55, 'cafe', 'Cakes', 'كيك', 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x200/ffb300/000000?text=Honey+Cake'),
('Red Velvet Cake', 'كيكة ريد فيلفيت', 60, 'cafe', 'Cakes', 'كيك', 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x200/c62828/FFFFFF?text=Red+Velvet'),
('Pistachio Cake', 'كيكة الفستق', 70, 'cafe', 'Cakes', 'كيك', 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x200/8bc34a/000000?text=Pistachio+Cake'),
('Black Forest Cake', 'كيكة بلاك فورست', 65, 'cafe', 'Cakes', 'كيك', 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x200/212121/FFFFFF?text=Black+Forest'),
-- Other Desserts
('Tiramisu', 'تيراميسو', 50, 'cafe', 'Other Desserts', 'حلويات أخرى', 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x200/a1887f/000000?text=Tiramisu'),
('Brownies', 'براونيز', 60, 'cafe', 'Other Desserts', 'حلويات أخرى', 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/300x200/5d4037/FFFFFF?text=Brownies');
