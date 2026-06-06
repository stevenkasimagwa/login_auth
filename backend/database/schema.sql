-- =====================================================
-- Login Authentication System - Database Schema
-- =====================================================
-- Project: Full-Stack Learning Project
-- Database Name: login_db
-- Created: 2026
-- =====================================================

-- Create the database (if not exists)
CREATE DATABASE IF NOT EXISTS login_db;

-- Select the database
USE login_db;

-- =====================================================
-- Users Table
-- =====================================================
-- Stores user credentials and profile information
-- Note: Passwords are stored in plaintext (for educational purposes only)
-- In production, use bcrypt or similar hashing algorithms

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    `Full Name` VARCHAR(300) NOT NULL,
    Email VARCHAR(300) NOT NULL UNIQUE,
    Password VARCHAR(300) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- Table Indexes
-- =====================================================
-- Index on Email for faster login queries
CREATE INDEX idx_email ON users(Email);

-- =====================================================
-- Sample Data (Optional - for testing)
-- =====================================================
-- Uncomment to insert test users during development
-- INSERT INTO users (`Full Name`, Email, Password) 
-- VALUES ('John Doe', 'john@example.com', 'password123');
-- INSERT INTO users (`Full Name`, Email, Password) 
-- VALUES ('Jane Smith', 'jane@example.com', 'password456');

-- =====================================================
-- Table Structure Documentation
-- =====================================================
/*
COLUMNS:
  - id: Unique identifier for each user (auto-incremented)
  - Full Name: User's full name (max 300 characters, required)
  - Email: User's email address (max 300 characters, required, must be unique)
  - Password: User's password (max 300 characters, required)
  - created_at: Timestamp when the user account was created
  - updated_at: Timestamp of the last profile update

CONSTRAINTS:
  - PRIMARY KEY: id (ensures uniqueness)
  - UNIQUE: Email (prevents duplicate email registrations)
  - NOT NULL: Full Name, Email, Password (required fields)

INDEXES:
  - idx_email: For optimized login queries by email
*/

-- =====================================================
-- Query Examples
-- =====================================================
/*
-- Get user by email (used during login)
SELECT * FROM users WHERE Email = 'user@example.com';

-- Get user by id
SELECT * FROM users WHERE id = 1;

-- Count total users
SELECT COUNT(*) FROM users;

-- Get all users with pagination
SELECT * FROM users ORDER BY created_at DESC LIMIT 10 OFFSET 0;

-- Update user profile
UPDATE users SET `Full Name` = 'Updated Name' WHERE Email = 'user@example.com';

-- Delete user account
DELETE FROM users WHERE id = 1;
*/
