-- ============================================
-- SCHEMA DO BANCO DE DADOS - MARILÂNDIA FIGUEREDO
-- Execute este SQL no Editor SQL do Supabase Dashboard
-- ============================================

-- Habilitar extensões necessárias
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- --------------------------------------------
-- TABELA: appointments (Agendamentos)
-- --------------------------------------------
CREATE TABLE appointments (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,

  -- Dados do cliente
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,

  -- Preferências de agendamento
  preferred_date DATE NOT NULL,
  preferred_time TIME NOT NULL,
  property_interest TEXT,
  message TEXT,

  -- LGPD
  lgpd_consent BOOLEAN DEFAULT FALSE NOT NULL,

  -- Status do agendamento
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'cancelled', 'completed')),
  notes TEXT,

  -- Metadados
  user_agent TEXT,
  ip_address INET
);

-- Índices para performance
CREATE INDEX idx_appointments_created_at ON appointments(created_at DESC);
CREATE INDEX idx_appointments_status ON appointments(status);
CREATE INDEX idx_appointments_preferred_date ON appointments(preferred_date);

-- Trigger para updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_appointments_updated_at
  BEFORE UPDATE ON appointments
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- --------------------------------------------
-- TABELA: properties (Imóveis)
-- --------------------------------------------
CREATE TABLE properties (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,

  title TEXT NOT NULL,
  neighborhood TEXT NOT NULL,
  city TEXT NOT NULL DEFAULT 'São Paulo',
  price BIGINT NOT NULL, -- Armazenar em centavos (ex: 120000000 = R$ 1.200.000)
  bedrooms INT NOT NULL,
  bathrooms INT NOT NULL,
  area INT NOT NULL, -- m²
  parking INT NOT NULL DEFAULT 0,
  type TEXT NOT NULL CHECK (type IN ('apartment', 'house', 'penthouse')),
  image_url TEXT,
  featured BOOLEAN DEFAULT FALSE,
  status TEXT DEFAULT 'available' CHECK (status IN ('available', 'sold', 'rented')),

  -- Detalhes adicionais
  description TEXT,
  features JSONB DEFAULT '[]'::jsonb,
  coordinates JSONB -- { lat: -23.5505, lng: -46.6333 }
);

-- Índices
CREATE INDEX idx_properties_featured ON properties(featured) WHERE featured = true;
CREATE INDEX idx_properties_status ON properties(status);
CREATE INDEX idx_properties_type ON properties(type);
CREATE INDEX idx_properties_price ON properties(price);
CREATE INDEX idx_properties_city ON properties(city);

-- Trigger para updated_at
CREATE TRIGGER update_properties_updated_at
  BEFORE UPDATE ON properties
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- --------------------------------------------
-- ROW LEVEL SECURITY (RLS)
-- --------------------------------------------

-- Habilitar RLS
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE properties ENABLE ROW LEVEL SECURITY;

-- Políticas para appointments
-- Permitir inserção pública (formulário do site)
CREATE POLICY "Allow public insert appointments" ON appointments
  FOR INSERT WITH CHECK (true);

-- Permitir leitura apenas para usuários autenticados (admin)
CREATE POLICY "Allow authenticated read appointments" ON appointments
  FOR SELECT USING (auth.role() = 'authenticated');

-- Permitir update apenas para usuários autenticados (admin)
CREATE POLICY "Allow authenticated update appointments" ON appointments
  FOR UPDATE USING (auth.role() = 'authenticated');

-- Permitir delete apenas para usuários autenticados (admin)
CREATE POLICY "Allow authenticated delete appointments" ON appointments
  FOR DELETE USING (auth.role() = 'authenticated');

-- Políticas para properties
-- Leitura pública para imóveis disponíveis
CREATE POLICY "Allow public read available properties" ON properties
  FOR SELECT USING (status = 'available');

-- Leitura pública para imóveis disponíveis (já definida acima)
-- Admin pode gerenciar todos os imóveis (requer role 'admin' no JWT)
CREATE POLICY "Allow admin manage properties" ON properties
  FOR ALL USING (auth.jwt() ->> 'role' = 'admin');

-- Usuários autenticados podem ver todos os imóveis (incluindo não disponíveis)
CREATE POLICY "Allow authenticated read all properties" ON properties
  FOR SELECT USING (auth.role() = 'authenticated');

-- --------------------------------------------
-- DADOS INICIAIS (SEED)
-- --------------------------------------------

-- Inserir imóveis de exemplo
INSERT INTO properties (title, neighborhood, city, price, bedrooms, bathrooms, area, parking, type, image_url, featured, description, features) VALUES
(
  'Apartamento 3 quartos',
  'Vila Madalena',
  'São Paulo',
  120000000,
  3, 2, 110, 2,
  'apartment',
  '/properties/apt-vila-madalena.jpg',
  true,
  'Apartamento reformado, 3 quartos sendo 1 suíte, living para 2 ambientes, cozinha planejada, 2 vagas de garagem. Próximo ao metrô Vila Madalena.',
  '["Ar condicionado", "Armários planejados", "Varanda", "Portaria 24h", "Academia", "Salão de festas"]'::jsonb
),
(
  'Casa em condomínio fechado',
  'Alphaville',
  'Barueri',
  280000000,
  4, 3, 350, 4,
  'house',
  '/properties/casa-alphaville.jpg',
  true,
  'Casa térrea em condomínio de alto padrão, 4 suítes, living amplo, cozinha gourmet, piscina, área de lazer completa, 4 vagas.',
  '["Piscina", "Churrasqueira", "Quintal", "Sala de cinema", "Adega", "Automação residencial", "Segurança 24h"]'::jsonb
),
(
  'Cobertura duplex',
  'Moema',
  'São Paulo',
  350000000,
  4, 3, 280, 3,
  'penthouse',
  '/properties/cobertura-moema.jpg',
  true,
  'Cobertura duplex com vista panorâmica, 4 suítes, living para 3 ambientes, terraço com piscina e churrasqueira, 3 vagas.',
  '["Piscina privativa", "Terraço gourmet", "Vista panorâmica", "Elevador privativo", "Ar condicionado central", "Automação"]'::jsonb
),
(
  'Apartamento 2 quartos',
  'Pinheiros',
  'São Paulo',
  85000000,
  2, 1, 75, 1,
  'apartment',
  '/properties/apt-pinheiros.jpg',
  false,
  'Apartamento compacto e bem distribuído, 2 quartos, living, cozinha americana, 1 vaga. Ótima localização em Pinheiros.',
  '["Armários planejados", "Varanda", "Lavanderia", "Portaria 24h"]'::jsonb
),
(
  'Sobrado 3 suítes',
  'Granja Viana',
  'Cotia',
  165000000,
  3, 3, 220, 2,
  'house',
  '/properties/sobrado-granja.jpg',
  false,
  'Sobrado em condomínio fechado, 3 suítes, living para 2 ambientes, cozinha planejada, quintal, 2 vagas.',
  '["Quintal", "Churrasqueira", "Lavanderia", "Depósito", "Portaria 24h", "Quadra de tênis"]'::jsonb
),
(
  'Studio moderno',
  'Jardins',
  'São Paulo',
  65000000,
  1, 1, 45, 1,
  'apartment',
  '/properties/studio-jardins.jpg',
  false,
  'Studio moderno mobiliado, living integrado, cozinha compacta, 1 vaga. Ideal para investimento ou moradia executiva.',
  '["Mobiliado", "Ar condicionado", "Varanda", "Lavanderia coletiva", "Portaria 24h", "Academia"]'::jsonb
);

-- --------------------------------------------
-- FUNÇÕES AUXILIARES (SECURITY INVOKER - usa RLS do usuário)
-- --------------------------------------------

-- Função para buscar imóveis em destaque
CREATE OR REPLACE FUNCTION get_featured_properties()
RETURNS TABLE (
  id UUID,
  title TEXT,
  neighborhood TEXT,
  city TEXT,
  price BIGINT,
  bedrooms INT,
  bathrooms INT,
  area INT,
  parking INT,
  type TEXT,
  image_url TEXT,
  featured BOOLEAN,
  description TEXT
) LANGUAGE sql SECURITY INVOKER AS $$
  SELECT id, title, neighborhood, city, price, bedrooms, bathrooms, area, parking, type, image_url, featured, description
  FROM properties
  WHERE featured = true AND status = 'available'
  ORDER BY created_at DESC;
$$;

-- Função para buscar todos os imóveis disponíveis
CREATE OR REPLACE FUNCTION get_available_properties()
RETURNS TABLE (
  id UUID,
  title TEXT,
  neighborhood TEXT,
  city TEXT,
  price BIGINT,
  bedrooms INT,
  bathrooms INT,
  area INT,
  parking INT,
  type TEXT,
  image_url TEXT,
  featured BOOLEAN,
  description TEXT
) LANGUAGE sql SECURITY INVOKER AS $$
  SELECT id, title, neighborhood, city, price, bedrooms, bathrooms, area, parking, type, image_url, featured, description
  FROM properties
  WHERE status = 'available'
  ORDER BY featured DESC, created_at DESC;
$$;

-- --------------------------------------------
-- GRANT PERMISSIONS
-- --------------------------------------------

-- Permissões para o role anon (público)
GRANT USAGE ON SCHEMA public TO anon;
GRANT SELECT ON properties TO anon;
GRANT INSERT ON appointments TO anon;
GRANT EXECUTE ON FUNCTION get_featured_properties TO anon;
GRANT EXECUTE ON FUNCTION get_available_properties TO anon;

-- Permissões para o role authenticated (admin)
GRANT ALL ON ALL TABLES IN SCHEMA public TO authenticated;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO authenticated;
GRANT ALL ON ALL FUNCTIONS IN SCHEMA public TO authenticated;