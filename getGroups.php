<?php
include 'db.php';

// Get teacher_id from session or request
session_start();
$teacher_id = isset($_SESSION['teacher_id']) ? $_SESSION['teacher_id'] : (isset($_GET['teacher_id']) ? (int)$_GET['teacher_id'] : 0);

if (!$teacher_id) {
    echo json_encode(['error' => 'Teacher not authenticated']);
    exit;
}

$stmt = $conn->prepare("SELECT * FROM groups WHERE teacher_id = ? ORDER BY name ASC");
$stmt->bind_param("i", $teacher_id);
$stmt->execute();
$result = $stmt->get_result();

$groups = [];
while ($row = $result->fetch_assoc()) {
    $groups[] = $row;
}

echo json_encode($groups);

$stmt->close();
$conn->close();
?>