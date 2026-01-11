USE health_university;

-- Insertion des utilisateurs admin
-- Mot de passe: Admin@2024 et azerty123
INSERT INTO users (email, password, role) VALUES
('admin@healthuniversity.edu', '$2b$10$XHaDqeSCrpqjwVDevAf3hOqXEou/zW0HK2vTtbF93K5H7REn6mn4K', 'ADMIN'),
('iufmes@gmail.com', '$2b$10$jUJItA7s3jJeyQRskNpuqOdpQ815f3/riDp1dpr2ZEr1Dhy80itS.', 'ADMIN')
ON DUPLICATE KEY UPDATE password=VALUES(password);

-- Insertion des programmes
INSERT INTO programs (name, slug, description, duration, degree, imageUrl, isActive) VALUES 
('Médecine Générale', 'medecine-generale', 'Formation complète en médecine générale avec stages hospitaliers et cliniques.', '6 ans', 'Doctorat en Médecine', '/images/programs/medecine.jpg', TRUE),
('Sciences Infirmières', 'sciences-infirmieres', 'Programme axé sur les soins infirmiers avancés et les pratiques cliniques modernes.', '3 ans', 'Licence en Sciences Infirmières', '/images/programs/nursing.jpg', TRUE),
('Pharmacie Clinique', 'pharmacie-clinique', 'Expertise en pharmacologie, préparation pharmaceutique et conseil aux patients.', '5 ans', 'Doctorat en Pharmacie', '/images/programs/pharmacy.jpg', TRUE),
('Kinésithérapie', 'kinesitherapie', 'Formation en rééducation fonctionnelle et réhabilitation physique.', '4 ans', 'Master en Kinésithérapie', '/images/programs/physio.jpg', TRUE)
ON DUPLICATE KEY UPDATE name=VALUES(name);


