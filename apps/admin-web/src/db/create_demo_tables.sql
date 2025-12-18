-- Function to execute SQL dynamically
CREATE OR REPLACE FUNCTION exec_sql(sql text) RETURNS void AS $$
BEGIN
  EXECUTE sql;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to create profiles_demo table
CREATE OR REPLACE FUNCTION create_profiles_demo_table() RETURNS void AS $$
BEGIN
  CREATE TABLE IF NOT EXISTS profiles_demo (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    first_name TEXT,
    last_name TEXT,
    email TEXT UNIQUE,
    phone TEXT,
    role TEXT CHECK (role IN ('admin', 'mover', 'customer')),
    avatar_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to create shifts_demo table
CREATE OR REPLACE FUNCTION create_shifts_demo_table() RETURNS void AS $$
BEGIN
  CREATE TABLE IF NOT EXISTS shifts_demo (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    mover_id UUID REFERENCES profiles_demo(id) NOT NULL,
    date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
  );
  
  -- Create an index for faster queries by date
  CREATE INDEX IF NOT EXISTS shifts_demo_date_idx ON shifts_demo(date);
  
  -- Create an index for faster queries by mover
  CREATE INDEX IF NOT EXISTS shifts_demo_mover_id_idx ON shifts_demo(mover_id);
  
  -- Create a unique constraint to prevent duplicate shifts for the same mover on the same day
  ALTER TABLE shifts_demo DROP CONSTRAINT IF EXISTS unique_mover_date_shift_demo;
  ALTER TABLE shifts_demo ADD CONSTRAINT unique_mover_date_shift_demo UNIQUE (mover_id, date, start_time, end_time);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
