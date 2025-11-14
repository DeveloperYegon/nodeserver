-- Create the database if it doesn't already exist
CREATE DATABASE IF NOT EXISTS `nodejs_db`;

-- Switch to using the new database
USE `nodejs_db`;

-- Create the 'users' table
-- The Node.js script assumes this table exists with 'name' and 'email' columns
CREATE TABLE IF NOT EXISTS `users` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `name` VARCHAR(100) NOT NULL,
    `email` VARCHAR(100) NOT NULL UNIQUE,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Optional: Insert some sample data to verify the connection
INSERT INTO `users` (`name`, `email`) VALUES
('John Doe', 'john.doe@example.com'),
('Jane Smith', 'jane.smith@example.com');
