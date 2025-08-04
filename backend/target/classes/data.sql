-- Sample data for testing
-- Passwords are BCrypt encoded "password123"

INSERT INTO users (email, password, name, role, created_at) VALUES
('manager@company.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'John Manager', 'MANAGER', NOW()),
('employee1@company.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Alice Employee', 'EMPLOYEE', NOW()),
('employee2@company.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Bob Employee', 'EMPLOYEE', NOW()),
('employee3@company.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Carol Employee', 'EMPLOYEE', NOW());

-- Sample tasks
INSERT INTO tasks (title, description, status, priority, assignee_id, creator_id, due_date, created_at, updated_at) VALUES
('Complete Project Documentation', 'Update the project documentation with latest changes', 'PENDING', 'HIGH', 2, 1, NOW() + INTERVAL '7 days', NOW(), NOW()),
('Review Code Changes', 'Review the recent code changes in the main branch', 'IN_PROGRESS', 'MEDIUM', 3, 1, NOW() + INTERVAL '3 days', NOW(), NOW()),
('Setup Development Environment', 'Help new team members setup their development environment', 'COMPLETED', 'LOW', 4, 1, NOW() + INTERVAL '1 day', NOW(), NOW()),
('Bug Fix in Login Module', 'Fix the authentication issue in the login module', 'PENDING', 'URGENT', 2, 1, NOW() + INTERVAL '2 days', NOW(), NOW());

-- Sample polls
INSERT INTO polls (title, question, creator_id, active, created_at) VALUES
('Team Lunch Preference', 'What type of cuisine would you prefer for the team lunch?', 1, true, NOW()),
('Meeting Time Preference', 'What time works best for the weekly team meeting?', 1, true, NOW()),
('Office Decoration Theme', 'What theme should we use for office decoration this month?', 1, false, NOW());

-- Sample poll options
INSERT INTO poll_options (option_text, poll_id) VALUES
('Italian', 1),
('Chinese', 1),
('Mexican', 1),
('Indian', 1),
('Monday 10 AM', 2),
('Tuesday 2 PM', 2),
('Wednesday 11 AM', 2),
('Holiday Theme', 3),
('Nature Theme', 3),
('Tech Theme', 3);

-- Sample poll votes
INSERT INTO poll_votes (poll_id, option_id, user_id, created_at) VALUES
(1, 1, 2, NOW()),
(1, 3, 3, NOW()),
(1, 1, 4, NOW()),
(2, 5, 2, NOW()),
(2, 6, 3, NOW()),
(2, 5, 4, NOW()),
(3, 8, 2, NOW()),
(3, 9, 3, NOW()),
(3, 10, 4, NOW()); 