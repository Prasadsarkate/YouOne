-- Insert a default admin user (Password: admin123)
-- The password hash is generated using PHP's password_hash('admin123', PASSWORD_DEFAULT)
INSERT INTO users (username, email, password_hash, role, is_verified) 
VALUES 
('admin', 'admin@chatyou.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin', 1);
