-- Ajr (اجر) Database Setup - Multi-Teacher Isolated
-- Run this SQL script to create all necessary tables with proper teacher isolation

CREATE DATABASE IF NOT EXISTS quran_tracker;
USE quran_tracker;

-- Teachers table
CREATE TABLE IF NOT EXISTS teachers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Groups table - NOW WITH TEACHER ISOLATION
CREATE TABLE IF NOT EXISTS groups (
    id INT AUTO_INCREMENT PRIMARY KEY,
    teacher_id INT NOT NULL,
    name VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (teacher_id) REFERENCES teachers(id) ON DELETE CASCADE
);

-- Students table - NOW WITH TEACHER ISOLATION
CREATE TABLE IF NOT EXISTS students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    teacher_id INT NOT NULL,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    group_id INT NOT NULL,
    current_surah INT DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (teacher_id) REFERENCES teachers(id) ON DELETE CASCADE,
    FOREIGN KEY (group_id) REFERENCES groups(id) ON DELETE CASCADE
);

-- Lessons table - NOW WITH TEACHER ISOLATION
CREATE TABLE IF NOT EXISTS lessons (
    id INT AUTO_INCREMENT PRIMARY KEY,
    teacher_id INT NOT NULL,
    student_id INT NOT NULL,
    surah INT NOT NULL,
    date DATE NOT NULL,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (teacher_id) REFERENCES teachers(id) ON DELETE CASCADE,
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
);

-- Homework table - NOW WITH TEACHER ISOLATION
CREATE TABLE IF NOT EXISTS homework (
    id INT AUTO_INCREMENT PRIMARY KEY,
    teacher_id INT NOT NULL,
    student_id INT NOT NULL,
    description TEXT NOT NULL,
    due_date DATE NOT NULL,
    completed BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (teacher_id) REFERENCES teachers(id) ON DELETE CASCADE,
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
);

-- Insert sample teacher (password: admin123)
-- IMPORTANT: Change these credentials in production!
INSERT INTO teachers (name, email, password) VALUES 
('Admin Teacher', 'admin@ajr.com', '$2y$10$.7rtJhlBpOvVek2NFTUr3OvYBernQDxdKAWXywEXMXLVYThY1SqYi')
ON DUPLICATE KEY UPDATE name = name;

-- Insert sample groups FOR ADMIN TEACHER
INSERT INTO groups (teacher_id, name) VALUES 
(1, 'Beginner Group'),
(1, 'Intermediate Group'),
(1, 'Advanced Group')
ON DUPLICATE KEY UPDATE name = name;

-- Insert sample students FOR ADMIN TEACHER
INSERT INTO students (teacher_id, name, email, group_id, current_surah) VALUES 
(1, 'Ahmed Hassan', 'ahmed@example.com', 1, 1),
(1, 'Fatima Ali', 'fatima@example.com', 1, 2),
(1, 'Omar Khalil', 'omar@example.com', 2, 5),
(1, 'Aisha Mohammed', 'aisha@example.com', 2, 3),
(1, 'Yusuf Ibrahim', 'yusuf@example.com', 3, 10)
ON DUPLICATE KEY UPDATE name = name;




