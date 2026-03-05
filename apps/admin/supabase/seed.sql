-- Seed data for Welcome to Madrid

-- 1. NEIGHBORHOODS
INSERT INTO "neighborhoods" (name, zone, description, vibe, rent_min, rent_max, score_family, score_transport, score_nightlife, score_green, amenities, images, status) VALUES
('Malasaña', 'madrid_center', '<p>Le quartier branché et alternatif de Madrid. Berceau de la Movida, c''est aujourd''hui un mélange de boutiques vintage, de cafés de spécialité et d''une vie nocturne trépidante.</p>', 'Trendy, Alternative, Vibrant', 1100, 1700, 2, 4, 5, 2, '["Boutiques vintage", "Plaza del Dos de Mayo", "Cafés branchés"]', '["https://images.unsplash.com/photo-1539037116277-4db20889f2d4?q=80&w=1000"]', 'available'),
('Salamanca', 'madrid_center', '<p>Le quartier le plus chic et exclusif de Madrid. Grandes avenues, bâtiments hauts de plafond et boutiques de luxe (le Golden Mile). Très sûr et prestigieux.</p>', 'Elegant, Luxury, Safe', 1600, 3000, 4, 5, 3, 4, '["Boutiques de luxe", "IE Business School", "Restaurants étoilés"]', '["https://images.unsplash.com/photo-1543783230-278385b5ef5a?q=80&w=1000"]', 'available'),
('Chamberí', 'madrid_center', '<p>Un quartier traditionnel et résidentiel très prisé des familles madrilènes. Ambiance chaleureuse, excellents restaurants de tapas et rues paisibles.</p>', 'Traditional, Upscale, Cozy', 1300, 2200, 5, 5, 3, 3, '["Calle Ponzano", "Musée Sorolla", "Parque Santander"]', '["https://images.unsplash.com/photo-1558434023-162799307c3e?q=80&w=1000"]', 'available'),
('Retiro', 'madrid_center', '<p>Le quartier bordant le célèbre parc du même nom. Très calme, résidentiel et bourgeois. Idéal pour ceux qui cherchent la proximité du poumon vert de la ville.</p>', 'Quiet, Prestigious, Green', 1400, 2500, 5, 4, 2, 5, '["Parc du Retiro", "Marché d''Ibiza", "Écoles de prestige"]', '["https://images.unsplash.com/photo-1574526683832-236b7095360f?q=80&w=1000"]', 'available'),
('La Latina', 'madrid_center', '<p>Le cœur historique de Madrid. Célèbre pour ses rues étroites, ses places médiévales et ses bars à tapas. Très animé le dimanche avec le marché du Rastro.</p>', 'Historic, Lively, Authentic', 1000, 1600, 2, 4, 5, 2, '["El Rastro", "Cava Baja", "Mercado de la Cebada"]', '["https://images.unsplash.com/photo-1543783230-278385b5ef5a?q=80&w=1000"]', 'available'),
('Lavapiés', 'madrid_center', '<p>Le quartier le plus cosmopolite et multiculturel. Un mélange d''art, de gastronomie du monde entier et d''esprit bohème. Très central et dynamique.</p>', 'Multicultural, Edgy, Bohemian', 900, 1500, 2, 4, 4, 2, '["Musée Reina Sofia", "La Casa Encendida", "Cuisines du monde"]', '["https://images.unsplash.com/photo-1539037116277-4db20889f2d4?q=80&w=1000"]', 'available'),
('Chueca', 'madrid_center', '<p>Le quartier LGBTQ+ friendly, extrêmement vivant et ouvert. Connu pour ses boutiques de mode, ses places ensoleillées et sa vie nocturne sans fin.</p>', 'Inclusive, Trendy, Lively', 1200, 1800, 2, 5, 5, 2, '["Marché de San Antón", "Plaza de Chueca", "Boutiques de créateurs"]', '["https://images.unsplash.com/photo-1543783230-278385b5ef5a?q=80&w=1000"]', 'available'),
('Arganzuela', 'madrid_center', '<p>Quartier en plein essor grâce à Madrid Río, l''immense parc qui longe le fleuve. Idéal pour les sportifs et les familles cherchant des espaces ouverts.</p>', 'Active, Developing, Modern', 1100, 1800, 4, 4, 2, 5, '["Madrid Río", "Matadero Madrid", "Centre commercial Plaza Río 2"]', '["https://images.unsplash.com/photo-1558434023-162799307c3e?q=80&w=1000"]', 'available'),
('Pozuelo de Alarcón', 'suburb', '<p>La commune la plus riche d''Espagne. Offre une qualité de vie exceptionnelle, de grands espaces verts et les meilleures écoles internationales.</p>', 'Wealthy, Safe, Green', 2000, 5000, 5, 2, 1, 5, '["Écoles internationales", "Business Parks", "Shopping Malls"]', '["https://images.unsplash.com/photo-1539037116277-4db20889f2d4?q=80&w=1000"]', 'available'),
('Alcobendas', 'suburb', '<p>Accueille le quartier ultra-exclusif de La Moraleja. Très prisé des expatriés de haut niveau et des célébrités pour son intimité et ses services.</p>', 'Exclusive, Elite, Gated', 2500, 6000, 5, 2, 1, 5, '["La Moraleja", "Clubs de golf", "Sécurité privée"]', '["https://images.unsplash.com/photo-1543783230-278385b5ef5a?q=80&w=1000"]', 'available'),
('Tetuán', 'madrid_center', '<p>Un quartier en pleine transformation, mélange de zones résidentielles calmes et d''artères commerciales dynamiques comme Bravo Murillo. Plus abordable.</p>', 'Diverse, Developing, Lively', 900, 1400, 3, 5, 3, 2, '["Bravo Murillo", "Marché de Tetuán", "AZCA"]', '["https://images.unsplash.com/photo-1558434023-162799307c3e?q=80&w=1000"]', 'available'),
('Chamartín', 'madrid_center', '<p>Le quartier des affaires (CTBA) mais aussi de zones résidentielles huppées. Très bien connecté avec la gare de Chamartín.</p>', 'Business, Upscale, Well-connected', 1400, 2600, 4, 5, 2, 3, '["Gare de Chamartín", "Santiago Bernabéu", "Auditorium National"]', '["https://images.unsplash.com/photo-1574526683832-236b7095360f?q=80&w=1000"]', 'available'),
('Moncloa-Aravaca', 'madrid_center', '<p>Quartier étudiant par excellence, proche de la cité universitaire. Offre de grands espaces verts comme la Casa de Campo.</p>', 'Student, Green, Historic', 1100, 2000, 4, 5, 4, 5, '["Casa de Campo", "Temple de Debod", "Université Complutense"]', '["https://images.unsplash.com/photo-1543783230-278385b5ef5a?q=80&w=1000"]', 'available'),
('Usera', 'madrid_center', '<p>Le quartier chinois de Madrid, très authentique, offrant une richesse culturelle et gastronomique unique au sud du fleuve.</p>', 'Authentic, Multicultural, Culinary', 800, 1300, 3, 4, 2, 3, '["Chinatown", "Parc de Pradolongo", "Bibliothèque publique"]', '["https://images.unsplash.com/photo-1539037116277-4db20889f2d4?q=80&w=1000"]', 'available'),
('Carabanchel', 'madrid_center', '<p>Ancien quartier ouvrier devenu le nouveau repaire des artistes madrilènes (le Brooklyn de Madrid). Très vivant et abordable.</p>', 'Artistic, Booming, Community-focused', 850, 1400, 4, 4, 3, 4, '["Isola", "Vistalegre", "Galeries d''art"]', '["https://images.unsplash.com/photo-1558434023-162799307c3e?q=80&w=1000"]', 'available'),
('Barajas', 'suburb', '<p>Calme et résidentiel, à proximité immédiate de l''aéroport et du parc Juan Carlos I. Ambiance de village.</p>', 'Quiet, Residential, Near-airport', 1000, 1600, 4, 4, 1, 5, '["Parc Juan Carlos I", "Aéroport Barajas", "Plaza de Barajas"]', '["https://images.unsplash.com/photo-1574526683832-236b7095360f?q=80&w=1000"]', 'available'),
('Hortaleza', 'suburb', '<p>Quartier familial avec de nombreux services, très apprécié pour son calme et sa proximité avec les parcs d''affaires du nord.</p>', 'Family, Quiet, Modern', 1100, 1800, 5, 3, 1, 4, '["Centre commercial Gran Vía de Hortaleza", "Parcs", "Écoles"]', '["https://images.unsplash.com/photo-1543783230-278385b5ef5a?q=80&w=1000"]', 'available'),
('Fuencarral-El Pardo', 'suburb', '<p>Le plus grand district, incluant des zones très modernes comme Las Tablas et Sanchinarro, prisées des jeunes familles travaillant dans la tech.</p>', 'Tech-hub, Modern, Spacious', 1200, 2000, 5, 3, 1, 5, '["Las Tablas", "Sanchinarro", "Siège Telefónica"]', '["https://images.unsplash.com/photo-1539037116277-4db20889f2d4?q=80&w=1000"]', 'available'),
('Moratalaz', 'suburb', '<p>Un quartier résidentiel paisible avec de nombreux parcs, connu pour son design urbain en forme de "V" et son ambiance de quartier de toute la vie.</p>', 'Quiet, Residential, Green', 900, 1500, 5, 4, 1, 4, '["Parc de la Cuña Verde", "Design urbain unique", "Zones piétonnes"]', '["https://images.unsplash.com/photo-1558434023-162799307c3e?q=80&w=1000"]', 'available'),
('Ciudad Lineal', 'madrid_center', '<p>Un long quartier qui traverse plusieurs zones, offrant un mélange de quartiers pavillonnaires comme Arturo Soria et de zones plus populaires.</p>', 'Linear, Diverse, Mixed', 1000, 2500, 4, 4, 2, 4, '["Arturo Soria", "Centre commercial Alcalá Norte", "Espaces verts"]', '["https://images.unsplash.com/photo-1574526683832-236b7095360f?q=80&w=1000"]', 'available'),
('Villa de Vallecas', 'suburb', '<p>Un quartier en pleine expansion avec le nouveau développement de l''Ensanche de Vallecas, attirant de nombreuses jeunes familles.</p>', 'Expansive, Modern, Youthful', 850, 1400, 5, 3, 1, 4, '["Ensanche de Vallecas", "IKEA", "Parc de la Gavia"]', '["https://images.unsplash.com/photo-1543783230-278385b5ef5a?q=80&w=1000"]', 'available'),
('Puente de Vallecas', 'madrid_center', '<p>L''un des quartiers les plus authentiques et populaires de Madrid, offrant une vue imprenable sur la ville depuis le parc des Siete Tetas.</p>', 'Authentic, Popular, Scenic', 750, 1200, 3, 4, 3, 3, '["Parc des Siete Tetas", "Marché de Puente de Vallecas", "Ambiance ouvrière"]', '["https://images.unsplash.com/photo-1539037116277-4db20889f2d4?q=80&w=1000"]', 'available'),
('Latina District', 'madrid_center', '<p>À ne pas confondre avec le quartier de La Latina, ce district englobe des zones résidentielles comme Aluche et Lucero, très bien desservies.</p>', 'Residential, Connected, Affordable', 800, 1400, 4, 5, 2, 4, '["Parc Aluche", "Connexion Metro/Cercanías", "Marchés locaux"]', '["https://images.unsplash.com/photo-1558434023-162799307c3e?q=80&w=1000"]', 'available');

-- =============================================================================
-- 6. TEST & PLACEHOLDER DATA (For thorough QA)
-- =============================================================================

-- Partners in various states
INSERT INTO "partners" (company_name, description, email, status, subscription_plan, subscription_status, credit_balance, categories, zones, languages) VALUES
('[TEST] Partner PRO (Approved)', 'Fiche de test pour un partenaire validé en plan PRO.', 'test-pro@example.com', 'available', 'pro', 'active', 5000, '["autres"]', '["madrid_center"]', '["fr"]'),
('[TEST] Partner STARTER (Approved)', 'Fiche de test pour un partenaire validé en plan STARTER.', 'test-starter@example.com', 'available', 'starter', 'active', 100, '["autres"]', '["madrid_center"]', '["fr"]'),
('[TEST] Partner PENDING (Draft)', 'Fiche de test en attente de validation par l''admin.', 'test-pending@example.com', 'draft', 'free', 'active', 0, '["autres"]', '["madrid_center"]', '["fr"]'),
('[TEST] Partner SUSPENDED', 'Fiche de test suspendue (ne doit pas être visible au public).', 'test-suspended@example.com', 'suspended', 'pro', 'active', 500, '["autres"]', '["madrid_center"]', '["fr"]');

-- Events for testing capacity and dates
INSERT INTO "events" (title, description, event_date, location, event_type, max_capacity, rsvp_count, status) VALUES
('[TEST] Event FULL', 'Événement complet pour tester le bouton RSVP bloqué.', CURRENT_TIMESTAMP + INTERVAL '1 month', 'Testing Lab', 'networking', 10, 10, 'available'),
('[TEST] Event PAST', 'Événement passé pour tester l''archivage automatique.', CURRENT_TIMESTAMP - INTERVAL '1 month', 'Historical Lab', 'culture', 100, 50, 'available');

-- Bons Plans for testing expiration
INSERT INTO "bon_plans" (title, description, category, valid_from, valid_until, status) VALUES
('[TEST] Bon Plan EXPIRED', 'Offre expirée pour tester le filtrage.', 'autres', CURRENT_DATE - INTERVAL '1 month', CURRENT_DATE - INTERVAL '1 day', 'available');

-- 2. PARTNERS (REAL-ISH)
INSERT INTO "partners" (company_name, description, email, phone, website, categories, zones, languages, status, subscription_plan, subscription_status, credit_balance) VALUES
('Mudanzas Castellana', '<p>Experts en déménagements internationaux et locaux. Nous gérons tout de A à Z : emballage, transport et montage.</p>', 'contact@mudanzascastellana.es', '+34 912 345 678', 'https://www.mudanzascastellana.es', '["demenagement"]', '["madrid_center", "suburb"]', '["es", "en", "fr"]', 'available', 'pro', 'active', 1000),
('Madrid Counsel Gestoría', '<p>Spécialistes de l''expatriation. Nous vous aidons pour l''obtention de votre NIE, l''empadronamiento et vos déclarations fiscales.</p>', 'info@madridcounsel.com', '+34 913 456 789', 'https://www.madridcounsel.com', '["juridique_fiscal"]', '["madrid_center"]', '["es", "fr", "en"]', 'available', 'pro', 'active', 500),
('Sanitas Expat', '<p>L''assurance santé leader en Espagne avec un réseau de médecins parlant français et anglais.</p>', 'expats@sanitas.es', '+34 900 123 456', 'https://www.sanitas.es', '["sante", "assurance_banque"]', '["madrid_center", "suburb"]', '["es", "en", "fr"]', 'available', 'pro', 'active', 2000),
('Maid in Madrid', '<p>Services de ménage et repassage à domicile. Personnel de confiance vérifié et assuré.</p>', 'hola@maidinmadrid.com', '+34 600 000 000', 'https://www.maidinmadrid.com', '["menage"]', '["madrid_center"]', '["es", "en"]', 'available', 'starter', 'active', 100),
('FiberMadrid', '<p>Installation rapide de la fibre optique et forfaits mobiles adaptés aux nouveaux arrivants.</p>', 'ventas@fibermadrid.es', '+34 915 678 901', 'https://www.fibermadrid.es', '["internet_telecom"]', '["madrid_center", "suburb"]', '["es", "en"]', 'available', 'pro', 'active', 300),
('L''École de Madrid', '<p>Soutien scolaire et cours d''espagnol intensifs pour toute la famille. Méthode adaptée aux francophones.</p>', 'contact@ecolemadrid.com', '+34 916 789 012', 'https://www.ecolemadrid.com', '["education", "cours_traduction"]', '["madrid_center"]', '["fr", "es"]', 'available', 'pro', 'active', 400);

-- 3. CHECKLIST TEMPLATES
INSERT INTO "checklist_templates" (title, description, category, target_profiles, steps, status) VALUES
('Installation Administrative', 'Les étapes indispensables pour être en règle dès votre arrivée.', 'administratif', '["solo", "couple", "famille", "salarie"]', '[
  {"order": 1, "title": "Obtenir le NIE", "description": "Le numéro d''identité étranger, indispensable pour tout (contrat de travail, logement, banque)."},
  {"order": 2, "title": "Empadronamiento", "description": "S''enregistrer à la mairie de votre quartier de résidence."},
  {"order": 3, "title": "Ouvrir un compte bancaire", "description": "Nécessaire pour les prélèvements (loyer, factures)."},
  {"order": 4, "title": "Numéro de sécurité sociale", "description": "Indispensable pour travailler et avoir accès aux soins publics."}
]', 'available'),
('Trouver son Logement', 'Guide étape par étape pour louer un appartement à Madrid.', 'logement', '["solo", "couple", "famille"]', '[
  {"order": 1, "title": "Définir budget et zone", "description": "Utilisez notre guide des quartiers pour choisir."},
  {"order": 2, "title": "Préparer le dossier", "description": "Contrat de travail, 3 dernières fiches de paie, pièce d''identité."},
  {"order": 3, "title": "Visites et réactivité", "description": "Le marché madrilène va très vite, soyez prêt à décider le jour même."},
  {"order": 4, "title": "Signature et dépôt", "description": "Vérifiez bien le contrat et payez la caution (fianza)."}
]', 'available'),
('Digital Nomad à Madrid', 'Spécialement conçu pour les travailleurs à distance s''installant sous le nouveau visa nomade numérique.', 'administratif', '["digital_nomad", "freelance"]', '[
  {"order": 1, "title": "Visa Nomade Numérique", "description": "Vérifiez les critères d''éligibilité et rassemblez les documents (contrats, revenus)."},
  {"order": 2, "title": "Obtention du NIE", "description": "Le sésame indispensable pour votre installation légale."},
  {"order": 3, "title": "Choisir son Coworking", "description": "Impact Hub, The Shed Co ou La Industrial pour réseauter."},
  {"order": 4, "title": "Assurance Santé Spécifique", "description": "Doit couvrir 100% des soins sans carence pour le visa."}
]', 'available');

-- 4. BONS PLANS
INSERT INTO "bon_plans" (title, description, category, valid_from, valid_until, conditions, status) VALUES
('-10% sur votre déménagement', '<p>Bénéficiez d''une réduction exclusive sur votre déménagement vers ou depuis Madrid avec Mudanzas Castellana.</p>', 'demenagement', CURRENT_DATE, CURRENT_DATE + INTERVAL '1 year', 'Valable pour tout devis supérieur à 1000€.', 'available'),
('Frais de dossier offerts', '<p>Madrid Counsel vous offre les frais de dossier pour toute demande de NIE groupée (famille).</p>', 'juridique_fiscal', CURRENT_DATE, CURRENT_DATE + INTERVAL '6 months', 'Mentionnez Welcome to Madrid lors du premier contact.', 'available'),
('1 mois de ménage offert', '<p>Pour tout contrat annuel, Maid in Madrid vous offre le premier mois de service.</p>', 'menage', CURRENT_DATE, CURRENT_DATE + INTERVAL '3 months', 'Offre réservée aux nouveaux clients.', 'available');

-- 5. EVENTS
INSERT INTO "events" (title, description, event_date, location, event_type, max_capacity, status) VALUES
('Apéro de Bienvenue', '<p>Venez rencontrer d''autres francophones fraîchement arrivés à Madrid. Échange de conseils et networking dans une ambiance décontractée.</p>', CURRENT_TIMESTAMP + INTERVAL '1 week', 'Chueca, Plaza de Pedro Zerolo', 'apero', 50, 'available'),
('Atelier NIE & Impôts', '<p>Une session d''information gratuite pour comprendre les démarches administratives et fiscales en Espagne.</p>', CURRENT_TIMESTAMP + INTERVAL '2 weeks', 'Coworking Salamanca', 'networking', 30, 'available'),
('Pique-nique au Retiro', '<p>Sortie conviviale en famille ou entre amis au parc du Retiro. Apportez vos boissons et vos tapas !</p>', CURRENT_TIMESTAMP + INTERVAL '3 weeks', 'Parc du Retiro, près du Palais de Cristal', 'enfants', 100, 'available');
