-- Insert categories
INSERT INTO categories (name_en, name_ar) VALUES
('Hot Drinks', 'المشروبات الساخنة'),
('Cold Drinks', 'المشروبات الباردة'),
('Cakes & Desserts', 'الكيك والحلويات'),
('Sandwiches', 'الساندويتشات')
ON CONFLICT DO NOTHING;

-- Get category IDs for reference
DO $$
DECLARE
    hot_drinks_id UUID;
    cold_drinks_id UUID;
    cakes_id UUID;
    sandwiches_id UUID;
BEGIN
    SELECT id INTO hot_drinks_id FROM categories WHERE name_en = 'Hot Drinks';
    SELECT id INTO cold_drinks_id FROM categories WHERE name_en = 'Cold Drinks';
    SELECT id INTO cakes_id FROM categories WHERE name_en = 'Cakes & Desserts';
    SELECT id INTO sandwiches_id FROM categories WHERE name_en = 'Sandwiches';

    -- Insert products
    INSERT INTO products (name_en, name_ar, description_en, description_ar, price, image_url, category_id) VALUES
    -- Hot Drinks
    ('Espresso', 'إسبريسو', 'Rich and bold espresso shot', 'جرعة إسبريسو غنية وقوية', 25.00, '/espresso-coffee-cup.png', hot_drinks_id),
    ('Cappuccino', 'كابتشينو', 'Classic cappuccino with steamed milk and foam', 'كابتشينو كلاسيكي مع الحليب المبخر والرغوة', 35.00, '/cappuccino-coffee-with-foam-art.jpg', hot_drinks_id),
    ('Latte', 'لاتيه', 'Smooth latte with steamed milk', 'لاتيه ناعم مع الحليب المبخر', 40.00, '/latte-coffee-with-milk-art.jpg', hot_drinks_id),
    ('Turkish Coffee', 'قهوة تركية', 'Traditional Turkish coffee', 'قهوة تركية تقليدية', 30.00, '/turkish-coffee-traditional.jpg', hot_drinks_id),
    
    -- Cold Drinks
    ('Iced Coffee', 'قهوة مثلجة', 'Refreshing iced coffee', 'قهوة مثلجة منعشة', 35.00, '/assets/drinks/drink2.jpeg', cold_drinks_id),
    ('Berry Smoothie', 'عصير التوت', 'Fresh berry smoothie', 'عصير التوت الطازج', 45.00, '/assets/drinks/drink1.jpeg', cold_drinks_id),
    ('Fresh Orange Juice', 'عصير برتقال طازج', 'Freshly squeezed orange juice', 'عصير برتقال طازج معصور', 25.00, '/fresh-orange-juice.jpg', cold_drinks_id),
    ('Lemonade', 'ليمونادة', 'Fresh lemonade with mint', 'ليمونادة طازجة مع النعناع', 20.00, '/assets/drinks/drink3.jpeg', cold_drinks_id),
    
    -- Cakes & Desserts
    ('Chocolate Bundt Cake', 'كيك الشوكولاتة', 'Rich chocolate bundt cake with vanilla ice cream', 'كيك الشوكولاتة الغني مع آيس كريم الفانيليا', 65.00, '/assets/cakes/cake1.jpeg', cakes_id),
    ('Strawberry Tart', 'تارت الفراولة', 'Fresh strawberry tart with cream', 'تارت الفراولة الطازجة مع الكريمة', 55.00, '/assets/cakes/cake2.jpeg', cakes_id),
    ('Cheesecake', 'تشيز كيك', 'Classic New York style cheesecake', 'تشيز كيك نيويورك الكلاسيكي', 60.00, '/classic-cheesecake-slice.jpg', cakes_id),
    ('Tiramisu', 'تيراميسو', 'Italian tiramisu with coffee and mascarpone', 'تيراميسو إيطالي مع القهوة والماسكاربوني', 70.00, '/italian-tiramisu-dessert.jpg', cakes_id),
    
    -- Sandwiches
    ('Club Sandwich', 'كلوب ساندويتش', 'Triple layer club sandwich with chicken', 'كلوب ساندويتش ثلاث طبقات مع الدجاج', 85.00, '/club-sandwich-triple-layer.jpg', sandwiches_id),
    ('Grilled Chicken', 'دجاج مشوي', 'Grilled chicken sandwich with vegetables', 'ساندويتش دجاج مشوي مع الخضار', 75.00, '/grilled-chicken-sandwich.jpg', sandwiches_id),
    ('Tuna Sandwich', 'ساندويتش تونة', 'Fresh tuna sandwich with lettuce', 'ساندويتش تونة طازجة مع الخس', 65.00, '/tuna-sandwich-fresh.jpg', sandwiches_id),
    ('Vegetarian Wrap', 'راب نباتي', 'Healthy vegetarian wrap with hummus', 'راب نباتي صحي مع الحمص', 55.00, '/vegetarian-wrap-hummus.jpg', sandwiches_id)
    ON CONFLICT DO NOTHING;

    -- Insert rooms
    INSERT INTO rooms (name_en, name_ar, description_en, description_ar, capacity, price_full_day, price_half_day, image_url, amenities_en, amenities_ar) VALUES
    ('Executive Lounge', 'صالة تنفيذية', 'Elegant executive lounge with modern furniture and city view', 'صالة تنفيذية أنيقة مع أثاث حديث وإطلالة على المدينة', 8, 500.00, 300.00, '/assets/rooms/room1.jpeg', 
     ARRAY['WiFi', 'TV', 'Air Conditioning', 'Coffee Machine', 'Whiteboard'], 
     ARRAY['واي فاي', 'تلفزيون', 'تكييف', 'ماكينة قهوة', 'سبورة بيضاء']),
    
    ('Cozy Meeting Room', 'غرفة اجتماعات مريحة', 'Comfortable meeting room with natural light and premium seating', 'غرفة اجتماعات مريحة مع إضاءة طبيعية ومقاعد فاخرة', 6, 400.00, 250.00, '/assets/rooms/room2.jpeg',
     ARRAY['WiFi', 'Projector', 'Air Conditioning', 'Sound System', 'Natural Light'],
     ARRAY['واي فاي', 'بروجيكتور', 'تكييف', 'نظام صوتي', 'إضاءة طبيعية']),
    
    ('Creative Studio', 'استوديو إبداعي', 'Modern creative studio with flexible seating and brainstorming tools', 'استوديو إبداعي حديث مع مقاعد مرنة وأدوات العصف الذهني', 12, 600.00, 350.00, '/modern-creative-meeting-room-with-flexible-seating.jpg',
     ARRAY['WiFi', 'Interactive Whiteboard', 'Flexible Seating', 'Art Supplies', 'Coffee Station'],
     ARRAY['واي فاي', 'سبورة تفاعلية', 'مقاعد مرنة', 'أدوات فنية', 'محطة قهوة'])
    ON CONFLICT DO NOTHING;
END $$;
