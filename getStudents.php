<?php
include 'db.php';

// Get teacher_id from session or request
session_start();
$teacher_id = isset($_SESSION['teacher_id']) ? $_SESSION['teacher_id'] : (isset($_GET['teacher_id']) ? (int)$_GET['teacher_id'] : 0);

if (!$teacher_id) {
    echo json_encode(['error' => 'Teacher not authenticated']);
    exit;
}

$stmt = $conn->prepare("SELECT s.*, g.name as group_name FROM students s LEFT JOIN groups g ON s.group_id = g.id WHERE s.teacher_id = ? ORDER BY s.name ASC");
$stmt->bind_param("i", $teacher_id);
$stmt->execute();
$result = $stmt->get_result();

$students = [];
while ($row = $result->fetch_assoc()) {
    $students[] = $row;
}

echo json_encode($students);

$stmt->close();
$conn->close();
?>