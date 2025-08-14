/*
  # Create consultations table

  1. New Tables
    - `consultations`
      - `id` (uuid, primary key)
      - `created_at` (timestamp with timezone)
      - `name` (text)
      - `email` (text)
      - `service` (text)
      - `company_name` (text)
      - `problems` (text)
      - `additional_info` (text, nullable)

  2. Security
    - Enable RLS on `consultations` table
    - Add policy for inserting new consultations
*/

CREATE TABLE IF NOT EXISTS consultations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz DEFAULT now(),
  name text NOT NULL,
  email text NOT NULL,
  service text NOT NULL,
  company_name text NOT NULL,
  problems text NOT NULL,
  additional_info text
);

-- Enable Row Level Security
ALTER TABLE consultations ENABLE ROW LEVEL SECURITY;

-- Create policy to allow anyone to insert consultations
CREATE POLICY "Allow anonymous consultation submissions" ON consultations
  FOR INSERT
  TO anon
  WITH CHECK (true);