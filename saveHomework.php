<?php
header('Content-Type: application/json');
include 'db.php';

$data = json_decode(file_get_contents('php://input'));

if (!$data || !isset($data->student_id) || !isset($data->description) || !isset($data->due_date)) {
    echo json_encode(['success' => false, 'message' => 'Missing required fields']);
    exit;
}

$student_id = (int)$data->student_id;
$description = trim($data->description);
$due_date = $data->due_date;

if (!$student_id || empty($description) || empty($due_date)) {
    echo json_encode(['success' => false, 'message' => 'Student ID, description, and due date are required']);
    exit;
}

// Check if student exists
$stmt = $conn->prepare("SELECT id FROM students WHERE id = ?");
$stmt->bind_param("i", $student_id);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 0) {
    echo json_encode(['success' => false, 'message' => 'Student not found']);
    exit;
}

// Insert homework
$stmt = $conn->prepare("INSERT INTO homework (student_id, description, due_date, created_at) VALUES (?, ?, ?, NOW())");
$stmt->bind_param("iss", $student_id, $description, $due_date);

if ($stmt->execute()) {
    echo json_encode(['success' => true, 'message' => 'Homework added successfully']);
} else {
    echo json_encode(['success' => false, 'message' => 'Failed to add homework: ' . $conn->error]);
}

$stmt->close();
$conn->close();
?>

