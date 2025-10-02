-- Fix admin password to be properly hashed
USE quran_tracker;

UPDATE teachers 
SET password = '$2y$10$.7rtJhlBpOvVek2NFTUr3OvYBernQDxdKAWXywEXMXLVYThY1SqYi'
WHERE email = 'admin@qurantracker.com' OR email = 'admin@ajr.com';




