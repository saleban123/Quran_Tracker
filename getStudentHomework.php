<?php
header('Content-Type: application/json');
include 'db.php';

$student_id = isset($_GET['student_id']) ? (int)$_GET['student_id'] : 0;

if (!$student_id) {
    echo json_encode([]);
    exit;
}

$stmt = $conn->prepare("
    SELECT h.*, s.name as student_name 
    FROM homework h 
    JOIN students s ON h.student_id = s.id 
    WHERE h.student_id = ? 
    ORDER BY h.due_date ASC
");
$stmt->bind_param("i", $student_id);
$stmt->execute();
$result = $stmt->get_result();

$homework = [];
while ($row = $result->fetch_assoc()) {
    $homework[] = $row;
}

echo json_encode($homework);

$stmt->close();
$conn->close();
?>

