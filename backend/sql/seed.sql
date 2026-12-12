-- Boiler Sublease: seed data
-- Run AFTER schema.sql:  psql cs348 -f sql/seed.sql

BEGIN;

-- ── Students (9) ──────────────────────────────
INSERT INTO students (id, name, email) VALUES
  (1, 'Yashwant Datti',  'ydatti@purdue.edu'),
  (2, 'Emily Carter',    'ecarter@purdue.edu'),
  (3, 'Marcus Johnson',  'mjohnson@purdue.edu'),
  (4, 'Priya Patel',     'ppatel@purdue.edu'),
  (5, 'Daniel Kim',      'dkim@purdue.edu'),
  (6, 'Sofia Hernandez', 'shernandez@purdue.edu'),
  (7, 'Ethan Brooks',    'ebrooks@purdue.edu'),
  (8, 'Aisha Rahman',    'arahman@purdue.edu'),
  (9, 'Noah Wilson',     'nwilson@purdue.edu');

-- ── Areas (3, West Lafayette) ─────────────────
INSERT INTO areas (id, name) VALUES
  (1, 'Chauncey Village'),
  (2, 'The Levee'),
  (3, 'Discovery Park District');

-- ── Amenities (8) ─────────────────────────────
-- ('Balcony' is left out on purpose: add it live in the demo to show the checkboxes come from the DB)
INSERT INTO amenities (name) VALUES
  ('Air conditioning'),
  ('Dishwasher'),
  ('Gym'),
  ('In-unit laundry'),
  ('Parking'),
  ('Pets allowed'),
  ('Pool'),
  ('Utilities included');

-- ── Listings (15): every student has at least one ──
INSERT INTO listings (id, student_id, area_id, title, address, rent, bedrooms, bathrooms, furnished, available_from, available_to, description, status) VALUES
  ( 1, 1, 1, 'Spring 2027 2BR near Chauncey Square',    '102 N Chauncey Ave, Apt 4B',  825.00, 2, 2.0, TRUE,  '2027-01-05', '2027-05-10', 'Fully furnished, 5-minute walk to campus. Leaving for a co-op.',      'active'),
  ( 2, 1, 3, 'Summer studio in Discovery Park',          '1201 Endeavor Dr, Unit 210',  690.00, 0, 1.0, TRUE,  '2027-05-15', '2027-08-10', 'Quiet studio, perfect for a summer research position.',              'active'),
  ( 3, 2, 1, 'Cozy 1BR above State Street',              '134 W State St, Apt 2',       760.00, 1, 1.0, FALSE, '2027-01-05', '2027-05-10', 'Right above the shops on State St. Street parking only.',             'active'),
  ( 4, 3, 2, 'Riverfront 2BR at the Levee',              '350 Brown St, Apt 512',       950.00, 2, 2.0, TRUE,  '2027-05-15', '2027-08-10', 'River view, building gym and pool, garage parking included.',        'active'),
  ( 5, 4, 1, '4BR house off Northwestern',               '415 Northwestern Ave',       2200.00, 4, 2.0, FALSE, '2027-01-05', '2027-05-10', 'Whole house, great for a group of four. Backyard, pets OK.',         'active'),
  ( 6, 5, 2, 'Levee studio with river view',             '300 Brown St, Apt 308',       720.00, 0, 1.0, TRUE,  '2027-08-15', '2027-12-20', 'Fall semester sublease, utilities included.',                        'active'),
  ( 7, 6, 3, 'New 3BR townhome in Discovery Park',       '1350 Discovery Pkwy, Unit 12',1650.00, 3, 2.5, FALSE, '2027-05-15', '2027-08-10', 'Built in 2025, attached parking, in-unit washer/dryer.',             'active'),
  ( 8, 7, 1, '2BR walking distance to the Armory',       '220 S Chauncey Ave, Apt 1A',  880.00, 2, 1.0, FALSE, '2027-08-15', '2027-12-20', 'Ground floor, close to the Armory and CoRec.',                       'active'),
  ( 9, 8, 2, 'Furnished 1BR near Wabash Landing',        '350 Brown St, Apt 214',       810.00, 1, 1.0, TRUE,  '2027-01-05', '2027-05-10', 'Already subleased, thanks everyone!',                                'filled'),
  (10, 9, 3, 'Quiet 1BR for grad students',              '1201 Endeavor Dr, Unit 118',  780.00, 1, 1.0, FALSE, '2027-01-05', '2027-07-31', 'Long spring + summer sublease, parking spot included.',              'active'),
  (11, 2, 2, 'Summer 3BR with pool access',              '400 Brown St, Apt 701',      1500.00, 3, 2.0, TRUE,  '2027-05-15', '2027-08-10', 'Rooftop pool, gym, in-unit laundry. Great for interns.',              'active'),
  (12, 3, 1, 'Chauncey studio, utilities included',      '110 Andrew Pl, Apt 3',        640.00, 0, 1.0, TRUE,  '2027-05-15', '2027-08-10', 'Cheapest way to live next to campus this summer.',                   'active'),
  (13, 5, 3, 'Discovery Park 2BR, pets OK',              '1350 Discovery Pkwy, Unit 4', 1100.00, 2, 2.0, FALSE, '2027-08-15', '2027-12-20', 'Dog-friendly, fenced patio, assigned parking.',                       'active'),
  (14, 6, 1, 'Fall 1BR near the Union',                  '140 Grant St, Apt 5C',        795.00, 1, 1.0, FALSE, '2027-08-15', '2027-12-20', 'Already taken, keeping it up for reference.',                         'filled'),
  (15, 7, 2, 'Levee 2BR with parking',                   '300 Brown St, Apt 605',       990.00, 2, 2.0, FALSE, '2027-01-05', '2027-05-10', 'Covered parking spot and central AC.',                               'active');

-- ── Listing amenities ─────────────────────────
INSERT INTO listings_amenities (listing_id, amenity_name) VALUES
  (1, 'In-unit laundry'), (1, 'Dishwasher'), (1, 'Air conditioning'),
  (2, 'Gym'), (2, 'Utilities included'), (2, 'Air conditioning'),
  (3, 'Air conditioning'),
  (4, 'In-unit laundry'), (4, 'Parking'), (4, 'Gym'), (4, 'Pool'), (4, 'Dishwasher'),
  (5, 'Parking'), (5, 'Pets allowed'), (5, 'In-unit laundry'),
  (6, 'Gym'), (6, 'Pool'), (6, 'Utilities included'),
  (7, 'In-unit laundry'), (7, 'Parking'), (7, 'Dishwasher'), (7, 'Air conditioning'),
  (8, 'Dishwasher'),
  (9, 'Gym'), (9, 'Utilities included'),
  (10, 'Parking'), (10, 'Utilities included'),
  (11, 'Pool'), (11, 'Gym'), (11, 'In-unit laundry'), (11, 'Parking'),
  (12, 'Utilities included'),
  (13, 'Pets allowed'), (13, 'Parking'), (13, 'In-unit laundry'), (13, 'Dishwasher'),
  (14, 'Air conditioning'), (14, 'Dishwasher'),
  (15, 'Parking'), (15, 'Air conditioning');

-- ── Interested (saved listings; nobody saves their own) ──
INSERT INTO interested (student_id, listing_id) VALUES
  (1, 4), (1, 11),
  (2, 1), (2, 7),
  (3, 1), (3, 10),
  (4, 4), (4, 6), (4, 8),
  (5, 1),
  (6, 13),
  (7, 2),
  (8, 7),
  (9, 4), (9, 15);

-- ── Move the ID counters past the seeded rows ──
-- (we inserted explicit IDs, so without this the app's next INSERT would try id = 1 and fail)
SELECT setval(pg_get_serial_sequence('students', 'id'), (SELECT MAX(id) FROM students));
SELECT setval(pg_get_serial_sequence('areas',    'id'), (SELECT MAX(id) FROM areas));
SELECT setval(pg_get_serial_sequence('listings', 'id'), (SELECT MAX(id) FROM listings));

COMMIT;
