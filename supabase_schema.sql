-- Create clients table
CREATE TABLE clients (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  name TEXT NOT NULL,
  phone TEXT,
  birth_date DATE,
  notes TEXT,
  user_id UUID REFERENCES auth.users(id)
);

-- Create sessions table
CREATE TABLE sessions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  client_id UUID REFERENCES clients(id) ON DELETE CASCADE NOT NULL,
  session_number INTEGER NOT NULL,
  content TEXT NOT NULL,
  counselor_opinion TEXT,
  date DATE NOT NULL
);

-- Enable RLS
ALTER TABLE clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE sessions ENABLE ROW LEVEL SECURITY;

-- Create policies (assuming users can only see their own clients)
-- If there's no auth yet, you can use anon access or simply bypass RLS for development.

CREATE POLICY "Users can manage their own clients" 
ON clients FOR ALL 
USING (auth.uid() = user_id);

CREATE POLICY "Users can manage sessions for their clients" 
ON sessions FOR ALL 
USING (
  client_id IN (SELECT id FROM clients WHERE user_id = auth.uid())
);
