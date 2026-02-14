-- Create waiting room table for matchmaking
CREATE TABLE IF NOT EXISTS waiting_room (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  peer_id TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  last_heartbeat TIMESTAMPTZ DEFAULT NOW()
);

-- Index for faster queries
CREATE INDEX IF NOT EXISTS idx_waiting_room_created_at ON waiting_room(created_at);
CREATE INDEX IF NOT EXISTS idx_waiting_room_heartbeat ON waiting_room(last_heartbeat);

-- Enable RLS
ALTER TABLE waiting_room ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert (join queue)
CREATE POLICY "Anyone can join waiting room" ON waiting_room
  FOR INSERT WITH CHECK (true);

-- Allow anyone to read (find partners)
CREATE POLICY "Anyone can read waiting room" ON waiting_room
  FOR SELECT USING (true);

-- Allow users to delete their own entry
CREATE POLICY "Anyone can delete from waiting room" ON waiting_room
  FOR DELETE USING (true);

-- Allow users to update heartbeat
CREATE POLICY "Anyone can update waiting room" ON waiting_room
  FOR UPDATE USING (true);

-- Function to clean up stale entries (older than 30 seconds)
CREATE OR REPLACE FUNCTION cleanup_stale_waiting_room()
RETURNS void AS $$
BEGIN
  DELETE FROM waiting_room
  WHERE last_heartbeat < NOW() - INTERVAL '30 seconds';
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;