-- Starter navigation only. Never replace merchant-authored categories.
INSERT INTO entries(id,kind,slug,data,visible,featured,sort_order) VALUES
('0ed0e601-d70c-4c77-9f56-000000000001','categories','skin-care','{"name_ar":"العناية بالبشرة","name_en":"Skin care"}'::jsonb,true,false,10),
('0ed0e601-d70c-4c77-9f56-000000000002','categories','hair-care','{"name_ar":"العناية بالشعر","name_en":"Hair care"}'::jsonb,true,false,20),
('0ed0e601-d70c-4c77-9f56-000000000003','categories','mother-baby','{"name_ar":"الأم والطفل","name_en":"Mother & baby"}'::jsonb,true,false,30),
('0ed0e601-d70c-4c77-9f56-000000000004','categories','oral-care','{"name_ar":"الفم والأسنان","name_en":"Oral care"}'::jsonb,true,false,40),
('0ed0e601-d70c-4c77-9f56-000000000005','categories','sun-care','{"name_ar":"الوقاية من الشمس","name_en":"Sun care"}'::jsonb,true,false,50),
('0ed0e601-d70c-4c77-9f56-000000000006','categories','vitamins','{"name_ar":"الفيتامينات","name_en":"Vitamins"}'::jsonb,true,false,60),
('0ed0e601-d70c-4c77-9f56-000000000007','categories','personal-care','{"name_ar":"العناية الشخصية","name_en":"Personal care"}'::jsonb,true,false,70),
('0ed0e601-d70c-4c77-9f56-000000000008','categories','devices','{"name_ar":"الأجهزة الطبية","name_en":"Health devices"}'::jsonb,true,false,80),
('0ed0e601-d70c-4c77-9f56-000000000009','categories','first-aid','{"name_ar":"الإسعافات الأولية","name_en":"First aid"}'::jsonb,true,false,90),
('0ed0e601-d70c-4c77-9f56-000000000010','categories','makeup','{"name_ar":"مستحضرات التجميل","name_en":"Makeup"}'::jsonb,true,false,100),
('0ed0e601-d70c-4c77-9f56-000000000011','categories','mens-care','{"name_ar":"العناية بالرجال","name_en":"Men’s care"}'::jsonb,true,false,110),
('0ed0e601-d70c-4c77-9f56-000000000012','categories','fragrance','{"name_ar":"العطور","name_en":"Fragrance"}'::jsonb,true,false,120)
ON CONFLICT DO NOTHING;
