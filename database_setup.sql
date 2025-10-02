-- Quranic Student Tracker Database Setup
-- Run this SQL script to create all necessary tables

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

-- Groups table
CREATE TABLE IF NOT EXISTS groups (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Students table
CREATE TABLE IF NOT EXISTS students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    group_id INT NOT NULL,
    current_surah INT DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (group_id) REFERENCES groups(id) ON DELETE CASCADE
);

-- Lessons table
CREATE TABLE IF NOT EXISTS lessons (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT NOT NULL,
    surah INT NOT NULL,
    date DATE NOT NULL,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
);

-- Lesson highlights table (for tracking mistakes/stutters)
CREATE TABLE IF NOT EXISTS lesson_highlights (
    id INT AUTO_INCREMENT PRIMARY KEY,
    lesson_id INT NOT NULL,
    ayah_number INT NOT NULL,
    status ENUM('stutter', 'mistake') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (lesson_id) REFERENCES lessons(id) ON DELETE CASCADE
);

-- Homework table
CREATE TABLE IF NOT EXISTS homework (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT NOT NULL,
    description TEXT NOT NULL,
    due_date DATE NOT NULL,
    completed BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
);

-- Insert sample teacher (password: admin123)
INSERT INTO teachers (name, email, password) VALUES 
('Admin Teacher', 'admin@qurantracker.com', 'admin123')
ON DUPLICATE KEY UPDATE name = name;

-- Insert sample groups
INSERT INTO groups (name) VALUES 
('Beginner Group'),
('Intermediate Group'),
('Advanced Group')
ON DUPLICATE KEY UPDATE name = name;

-- Insert sample students
INSERT INTO students (name, email, group_id) VALUES 
('Ahmed Hassan', 'ahmed.parent@email.com', 1),
('Fatima Ali', 'fatima.parent@email.com', 1),
('Omar Ibrahim', 'omar.parent@email.com', 2),
('Aisha Mohammed', 'aisha.parent@email.com', 2),
('Yusuf Ahmed', 'yusuf.parent@email.com', 3)
ON DUPLICATE KEY UPDATE name = name;

-- Insert sample lessons
INSERT INTO lessons (student_id, surah, date, notes) VALUES 
(1, 1, CURDATE(), 'Good recitation, minor stutters on verse 3'),
(1, 2, CURDATE() - INTERVAL 1 DAY, 'Excellent progress, memorized first 3 verses'),
(2, 1, CURDATE(), 'Needs more practice with pronunciation'),
(3, 112, CURDATE(), 'Perfect recitation of Surah Ikhlas'),
(4, 1, CURDATE() - INTERVAL 2 DAY, 'Good effort, continue practicing')
ON DUPLICATE KEY UPDATE notes = notes;

-- Insert sample homework
INSERT INTO homework (student_id, description, due_date) VALUES 
(1, 'Memorize verses 4-7 of Surah Al-Fatiha', CURDATE() + INTERVAL 3 DAY),
(2, 'Practice pronunciation of difficult words in Surah Al-Fatiha', CURDATE() + INTERVAL 2 DAY),
(3, 'Review Surah Ikhlas and prepare for Surah Al-Falaq', CURDATE() + INTERVAL 5 DAY),
(4, 'Continue practicing Surah Al-Fatiha daily', CURDATE() + INTERVAL 1 DAY),
(5, 'Memorize the complete Surah Al-Kawthar', CURDATE() + INTERVAL 7 DAY)
ON DUPLICATE KEY UPDATE description = description;

-- Create indexes for better performance
CREATE INDEX idx_students_group_id ON students(group_id);
CREATE INDEX idx_lessons_student_id ON lessons(student_id);
CREATE INDEX idx_lessons_date ON lessons(date);
CREATE INDEX idx_homework_student_id ON homework(student_id);
CREATE INDEX idx_homework_due_date ON homework(due_date);
CREATE INDEX idx_lesson_highlights_lesson_id ON lesson_highlights(lesson_id);
