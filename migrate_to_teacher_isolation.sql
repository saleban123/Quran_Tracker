-- Migration script to add teacher isolation to existing database
-- Run this AFTER backing up your data!

USE quran_tracker;

-- Add teacher_id columns to existing tables
ALTER TABLE groups ADD COLUMN teacher_id INT NOT NULL DEFAULT 1 AFTER id;
ALTER TABLE students ADD COLUMN teacher_id INT NOT NULL DEFAULT 1 AFTER id;
ALTER TABLE lessons ADD COLUMN teacher_id INT NOT NULL DEFAULT 1 AFTER id;
ALTER TABLE homework ADD COLUMN teacher_id INT NOT NULL DEFAULT 1 AFTER id;

-- Add foreign key constraints
ALTER TABLE groups ADD FOREIGN KEY (teacher_id) REFERENCES teachers(id) ON DELETE CASCADE;
ALTER TABLE students ADD FOREIGN KEY (teacher_id) REFERENCES teachers(id) ON DELETE CASCADE;
ALTER TABLE lessons ADD FOREIGN KEY (teacher_id) REFERENCES teachers(id) ON DELETE CASCADE;
ALTER TABLE homework ADD FOREIGN KEY (teacher_id) REFERENCES teachers(id) ON DELETE CASCADE;

-- Update existing data to belong to admin teacher (ID 1)
-- This assumes admin teacher has ID 1, adjust if different
UPDATE groups SET teacher_id = 1 WHERE teacher_id = 1;
UPDATE students SET teacher_id = 1 WHERE teacher_id = 1;
UPDATE lessons SET teacher_id = 1 WHERE teacher_id = 1;
UPDATE homework SET teacher_id = 1 WHERE teacher_id = 1;

-- Remove default values (now that data is migrated)
ALTER TABLE groups ALTER COLUMN teacher_id DROP DEFAULT;
ALTER TABLE students ALTER COLUMN teacher_id DROP DEFAULT;
ALTER TABLE lessons ALTER COLUMN teacher_id DROP DEFAULT;
ALTER TABLE homework ALTER COLUMN teacher_id DROP DEFAULT;




