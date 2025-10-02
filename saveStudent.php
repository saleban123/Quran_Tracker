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

if (!$data || !isset($data->name) || !isset($data->email) || !isset($data->group)) {
    echo json_encode(['success' => false, 'message' => 'Missing required fields']);
    exit;
}

$name = trim($data->name);
$email = trim($data->email);
$group_id = (int)$data->group;

if (empty($name) || empty($email) || !$group_id) {
    echo json_encode(['success' => false, 'message' => 'All fields are required']);
    exit;
}

// Validate email format
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode(['success' => false, 'message' => 'Invalid email format']);
    exit;
}

// Check if student already exists with this email for this teacher
$stmt = $conn->prepare("SELECT id FROM students WHERE email = ? AND teacher_id = ?");
$stmt->bind_param("si", $email, $teacher_id);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows > 0) {
    echo json_encode(['success' => false, 'message' => 'Student with this email already exists']);
    exit;
}

// Check if group exists and belongs to this teacher
$stmt = $conn->prepare("SELECT id FROM groups WHERE id = ? AND teacher_id = ?");
$stmt->bind_param("ii", $group_id, $teacher_id);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 0) {
    echo json_encode(['success' => false, 'message' => 'Group not found']);
    exit;
}

// Insert student
$stmt = $conn->prepare("INSERT INTO students (teacher_id, name, email, group_id, created_at) VALUES (?, ?, ?, ?, NOW())");
$stmt->bind_param("issi", $teacher_id, $name, $email, $group_id);

if ($stmt->execute()) {
    echo json_encode(['success' => true, 'message' => 'Student added successfully']);
} else {
    echo json_encode(['success' => false, 'message' => 'Failed to add student']);
}

$stmt->close();
$conn->close();
?>