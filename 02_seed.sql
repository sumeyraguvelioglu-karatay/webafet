INSERT INTO users (full_name, email, password_hash, role, institution)
VALUES
('Burak Güvelioğlu', 'supervisor@hacettepe.edu.tr', '$2b$10$5TmS6p5If5eROt13Pi8Umeip7v7Q6i6b7X0jrISFRCGDpa2BkLomq', 'supervisor', 'hacettepe.edu.tr'),
('Uzman Kullanıcı 1', 'uzman1@example.com', '$2b$10$5TmS6p5If5eROt13Pi8Umeip7v7Q6i6b7X0jrISFRCGDpa2BkLomq', 'expert', 'example.com'),
('Uzman Kullanıcı 2', 'uzman2@example.com', '$2b$10$5TmS6p5If5eROt13Pi8Umeip7v7Q6i6b7X0jrISFRCGDpa2BkLomq', 'expert', 'example.com'),
('Uzman Kullanıcı 3', 'uzman3@example.com', '$2b$10$5TmS6p5If5eROt13Pi8Umeip7v7Q6i6b7X0jrISFRCGDpa2BkLomq', 'expert', 'example.com')
ON CONFLICT (email) DO NOTHING;

INSERT INTO disaster_events (name, event_type, description, center_lat, center_lng, created_by)
VALUES
('Ankara Deprem Sonrası İzleme', 'Deprem', 'Deprem sonrası saha gözlem ve hasar izleme senaryosu', 39.9334, 32.8597, 1)
ON CONFLICT DO NOTHING;

INSERT INTO incident_types (disaster_event_id, title, category, description, created_by)
VALUES
(1, 'Açık Toplanma Alanı', 'beneficial', 'Vatandaş için güvenli toplanma alanı', 1),
(1, 'Acil Yardım Noktası', 'beneficial', 'Sahada aktif yardım noktası', 1),
(1, 'Yıkık Bina', 'harmful', 'Yıkım gözlemlenen bina', 1),
(1, 'Kapalı Yol', 'harmful', 'Ulaşıma kapalı yol hattı', 1)
ON CONFLICT DO NOTHING;

INSERT INTO observations_points (disaster_event_id, incident_type_id, title, description, status, created_by, geom) VALUES
(1, 3, 'Yıkık yapı - 1', 'Uzman 1 veri girişi', 'new', 2, ST_SetSRID(ST_MakePoint(32.8540,39.9310),4326)),
(1, 1, 'Toplanma alanı - 1', 'Uzman 1 veri girişi', 'new', 2, ST_SetSRID(ST_MakePoint(32.8570,39.9325),4326)),
(1, 2, 'Yardım noktası - 1', 'Uzman 1 veri girişi', 'new', 2, ST_SetSRID(ST_MakePoint(32.8610,39.9340),4326)),
(1, 3, 'Yıkık yapı - 2', 'Uzman 1 veri girişi', 'new', 2, ST_SetSRID(ST_MakePoint(32.8650,39.9360),4326)),
(1, 2, 'Yardım noktası - 2', 'Uzman 1 veri girişi', 'new', 2, ST_SetSRID(ST_MakePoint(32.8670,39.9375),4326)),

(1, 1, 'Toplanma alanı - 2', 'Uzman 2 veri girişi', 'new', 3, ST_SetSRID(ST_MakePoint(32.8500,39.9380),4326)),
(1, 3, 'Yıkık yapı - 3', 'Uzman 2 veri girişi', 'new', 3, ST_SetSRID(ST_MakePoint(32.8520,39.9395),4326)),
(1, 2, 'Yardım noktası - 3', 'Uzman 2 veri girişi', 'new', 3, ST_SetSRID(ST_MakePoint(32.8560,39.9400),4326)),
(1, 1, 'Toplanma alanı - 3', 'Uzman 2 veri girişi', 'new', 3, ST_SetSRID(ST_MakePoint(32.8590,39.9410),4326)),
(1, 3, 'Yıkık yapı - 4', 'Uzman 2 veri girişi', 'new', 3, ST_SetSRID(ST_MakePoint(32.8630,39.9420),4326)),

(1, 2, 'Yardım noktası - 4', 'Uzman 3 veri girişi', 'new', 4, ST_SetSRID(ST_MakePoint(32.8680,39.9430),4326)),
(1, 3, 'Yıkık yapı - 5', 'Uzman 3 veri girişi', 'new', 4, ST_SetSRID(ST_MakePoint(32.8700,39.9440),4326)),
(1, 1, 'Toplanma alanı - 4', 'Uzman 3 veri girişi', 'new', 4, ST_SetSRID(ST_MakePoint(32.8720,39.9450),4326)),
(1, 2, 'Yardım noktası - 5', 'Uzman 3 veri girişi', 'new', 4, ST_SetSRID(ST_MakePoint(32.8740,39.9460),4326)),
(1, 3, 'Yıkık yapı - 6', 'Uzman 3 veri girişi', 'new', 4, ST_SetSRID(ST_MakePoint(32.8760,39.9470),4326));

INSERT INTO observations_lines (disaster_event_id, title, description, created_by, geom) VALUES
(1, 'Kapalı Yol Hattı 1', 'Enkaz nedeniyle kapanan yol', 2,
 ST_SetSRID(ST_GeomFromText('LINESTRING(32.8500 39.9300, 32.8560 39.9340, 32.8620 39.9360)'),4326)),
(1, 'Riskli Ulaşım Hattı 2', 'Yol üzerinde hasar riski', 3,
 ST_SetSRID(ST_GeomFromText('LINESTRING(32.8640 39.9380, 32.8700 39.9420, 32.8760 39.9460)'),4326));

INSERT INTO observations_polygons (disaster_event_id, title, description, created_by, geom) VALUES
(1, 'Hasarlı Bölge A', 'Yoğun hasar görülen poligon alan', 2,
 ST_SetSRID(ST_GeomFromText('POLYGON((32.8530 39.9320, 32.8600 39.9320, 32.8600 39.9380, 32.8530 39.9380, 32.8530 39.9320))'),4326)),
(1, 'Müdahale Bölgesi B', 'Öncelikli müdahale bölgesi', 3,
 ST_SetSRID(ST_GeomFromText('POLYGON((32.8660 39.9390, 32.8750 39.9390, 32.8750 39.9470, 32.8660 39.9470, 32.8660 39.9390))'),4326));
