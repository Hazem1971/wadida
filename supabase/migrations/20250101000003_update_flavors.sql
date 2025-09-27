/*
          # [Operation Name]
          Update Shisha Flavors

          ## Query Description: [This script updates the list of available shisha flavors. It first removes all existing flavors and any corresponding order items that reference them due to the CASCADE option. This is a destructive operation for test order data but necessary to update the core flavor list. It then inserts the new, updated list of flavors.]
          
          ## Metadata:
          - Schema-Category: "Data"
          - Impact-Level: "Medium"
          - Requires-Backup: true
          - Reversible: false
          
          ## Structure Details:
          - Truncates: public.flavors, public.order_items (due to cascade)
          - Inserts into: public.flavors
          
          ## Security Implications:
          - RLS Status: Unchanged
          - Policy Changes: No
          - Auth Requirements: None
          
          ## Performance Impact:
          - Indexes: Unchanged
          - Triggers: Unchanged
          - Estimated Impact: Low. The operation is fast but will lock the tables momentarily.
          */

-- Use CASCADE to remove dependent records in order_items
TRUNCATE public.flavors CASCADE;

-- Insert the new list of shisha flavors
INSERT INTO public.flavors (name_en, name_ar) VALUES
('Biscuits', 'بسكويت'),
('Blue Mist', 'بلو ميست'),
('Blueberry', 'توت أزرق'),
('Cappuccino', 'كابتشينو'),
('Chamomile Honey', 'بابونج بالعسل'),
('Apple', 'تفاح'),
('Lemon', 'ليمون'),
('Melon', 'شمام'),
('Mint', 'نعناع'),
('Strawberry', 'فراولة'),
('Vanilla Dreams', 'أحلام الفانيليا'),
('Watermelon', 'بطيخ');
