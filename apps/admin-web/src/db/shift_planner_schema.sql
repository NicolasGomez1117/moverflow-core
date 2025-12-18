-- Shift Planner Database Schema

-- Ensure the profiles table exists (if not already created)
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  first_name TEXT,
  last_name TEXT,
  email TEXT UNIQUE,
  phone TEXT,
  role TEXT CHECK (role IN ('admin', 'mover', 'customer')),
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create the shifts table
CREATE TABLE IF NOT EXISTS shifts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  mover_id UUID REFERENCES profiles(id) NOT NULL,
  date DATE NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create an index for faster queries by date
CREATE INDEX IF NOT EXISTS shifts_date_idx ON shifts(date);

-- Create an index for faster queries by mover
CREATE INDEX IF NOT EXISTS shifts_mover_id_idx ON shifts(mover_id);

-- Create a unique constraint to prevent duplicate shifts for the same mover on the same day
ALTER TABLE shifts ADD CONSTRAINT unique_mover_date_shift UNIQUE (mover_id, date, start_time, end_time);

-- Create RLS (Row Level Security) policies
-- Enable RLS on the shifts table
ALTER TABLE shifts ENABLE ROW LEVEL SECURITY;

-- Create policy for admins (can see and manage all shifts)
CREATE POLICY admin_shifts_policy ON shifts 
  FOR ALL 
  TO authenticated 
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid() AND profiles.role = 'admin'
    )
  );

-- Create policy for movers (can only see their own shifts)
CREATE POLICY mover_shifts_policy ON shifts 
  FOR SELECT 
  TO authenticated 
  USING (
    mover_id = auth.uid() OR
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid() AND profiles.role = 'admin'
    )
  );

-- Create functions for easier access
-- Function to get shifts for a specific week
CREATE OR REPLACE FUNCTION get_shifts_for_week(start_date DATE, end_date DATE)
RETURNS SETOF shifts AS $$
BEGIN
  RETURN QUERY
  SELECT *
  FROM shifts
  WHERE date >= start_date AND date <= end_date
  ORDER BY date, start_time;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to get shifts for a specific mover
CREATE OR REPLACE FUNCTION get_shifts_for_mover(mover_uuid UUID, start_date DATE, end_date DATE)
RETURNS SETOF shifts AS $$
BEGIN
  RETURN QUERY
  SELECT *
  FROM shifts
  WHERE mover_id = mover_uuid AND date >= start_date AND date <= end_date
  ORDER BY date, start_time;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
