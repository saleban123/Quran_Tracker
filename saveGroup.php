<?php
include 'db.php';

// Get teacher_id from session or request
session_start();
$teacher_id = isset($_SESSION['teacher_id']) ? $_SESSION['teacher_id'] : (isset($_POST['teacher_id']) ? (int)$_POST['teacher_id'] : 0);

if (!$teacher_id) {
    echo json_encode(['success' => false, 'message' => 'Teacher not authenticated']);
    exit;
}

$data = json_decode(file_get_contents('php://input'));

if (!$data || !isset($data->name) || empty(trim($data->name))) {
    echo json_encode(['success' => false, 'message' => 'Group name is required']);
    exit;
}

$name = trim($data->name);

// Check if group already exists for this teacher
$stmt = $conn->prepare("SELECT id FROM groups WHERE name = ? AND teacher_id = ?");
$stmt->bind_param("si", $name, $teacher_id);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows > 0) {
    echo json_encode(['success' => false, 'message' => 'Group with this name already exists']);
    exit;
}

// Insert new group
$stmt = $conn->prepare("INSERT INTO groups (teacher_id, name, created_at) VALUES (?, ?, NOW())");
$stmt->bind_param("is", $teacher_id, $name);

if ($stmt->execute()) {
    echo json_encode(['success' => true, 'message' => 'Group created successfully']);
} else {
    echo json_encode(['success' => false, 'message' => 'Failed to create group']);
}

$stmt->close();
$conn->close();
?>
