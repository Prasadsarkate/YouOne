-- Add is_connected field to track active connections
ALTER TABLE waiting_room ADD COLUMN IF NOT EXISTS is_connected BOOLEAN DEFAULT false;

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_waiting_room_is_connected ON waiting_room(is_connected);

-- Update the cleanup function to also consider connection state
CREATE OR REPLACE FUNCTION cleanup_stale_waiting_room()
RETURNS void AS $$
BEGIN
  -- Remove stale entries (older than 30 seconds) OR connected users (older than 5 seconds)
  DELETE FROM waiting_room
  WHERE (last_heartbeat < NOW() - INTERVAL '30 seconds')
     OR (is_connected = true AND last_heartbeat < NOW() - INTERVAL '5 seconds');
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;