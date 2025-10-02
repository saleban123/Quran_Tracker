<?php
include 'db.php';

$student_id = isset($_GET['student_id']) ? (int)$_GET['student_id'] : 0;
$page = isset($_GET['page']) ? (int)$_GET['page'] : 1;
$limit = isset($_GET['limit']) ? (int)$_GET['limit'] : 5;

if (!$student_id) {
    echo json_encode([]);
    exit;
}

// Calculate offset
$offset = ($page - 1) * $limit;

// Get total count for pagination
$count_stmt = $conn->prepare("SELECT COUNT(*) as total FROM lessons WHERE student_id = ?");
$count_stmt->bind_param("i", $student_id);
$count_stmt->execute();
$total_result = $count_stmt->get_result();
$total_lessons = $total_result->fetch_assoc()['total'];
$count_stmt->close();

// Get paginated lessons
$stmt = $conn->prepare("
    SELECT l.*, s.name as student_name 
    FROM lessons l 
    JOIN students s ON l.student_id = s.id 
    WHERE l.student_id = ? 
    ORDER BY l.date DESC, l.created_at DESC
    LIMIT ? OFFSET ?
");
$stmt->bind_param("iii", $student_id, $limit, $offset);
$stmt->execute();
$result = $stmt->get_result();

$lessons = [];
while ($row = $result->fetch_assoc()) {
    $lessons[] = $row;
}

// Check if there are more lessons
$hasMore = ($offset + $limit) < $total_lessons;

// Return paginated response
echo json_encode([
    'lessons' => $lessons,
    'hasMore' => $hasMore,
    'total' => $total_lessons,
    'page' => $page,
    'limit' => $limit
]);

$stmt->close();
$conn->close();
?>
