-- Seeding initial data for the user management system
USE user_management;

-- Insert default roles
INSERT INTO roles (name, description) VALUES
('admin', 'Administrator with full system access'),
('manager', 'Manager with limited administrative access'),
('user', 'Regular user with basic access');

-- Insert default permissions
INSERT INTO permissions (name, description) VALUES
('create_users', 'Can create new users'),
('read_users', 'Can view user information'),
('update_users', 'Can modify user information'),
('delete_users', 'Can delete users'),
('manage_roles', 'Can manage roles and permissions'),
('view_dashboard', 'Can access the dashboard');

-- Assign permissions to roles
-- Admin gets all permissions
INSERT INTO role_permissions (role_id, permission_id) 
SELECT r.id, p.id FROM roles r, permissions p WHERE r.name = 'admin';

-- Manager gets user management permissions
INSERT INTO role_permissions (role_id, permission_id) 
SELECT r.id, p.id FROM roles r, permissions p 
WHERE r.name = 'manager' AND p.name IN ('create_users', 'read_users', 'update_users', 'view_dashboard');

-- User gets basic permissions
INSERT INTO role_permissions (role_id, permission_id) 
SELECT r.id, p.id FROM roles r, permissions p 
WHERE r.name = 'user' AND p.name IN ('read_users', 'view_dashboard');

-- Updated to use full_name instead of first_name and last_name for consistency
-- Create default admin user (password: admin123)
INSERT INTO users (username, email, password_hash, full_name, role_id) 
SELECT 'admin', 'admin@example.com', '$2b$10$rQZ8kHWiZ8.qhJ5FtIcBKOXKQ7HxGZxDxJ5FtIcBKOXKQ7HxGZxDx', 'Administrador del Sistema', r.id 
FROM roles r WHERE r.name = 'admin';
