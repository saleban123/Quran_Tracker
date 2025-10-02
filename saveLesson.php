<?php
// Set content type to JSON
header('Content-Type: application/json');

// Enable error reporting for debugging
error_reporting(E_ALL);
ini_set('display_errors', 0); // Don't display errors in output

// Start output buffering to catch any unexpected output
ob_start();

try {
    include 'db.php';

    $data = json_decode(file_get_contents("php://input"));

if (!$data || !isset($data->student_id) || !isset($data->surah)) {
    echo json_encode(['success' => false, 'message' => 'Missing required fields']);
    exit;
}

$student_id = (int)$data->student_id;
$surah = trim($data->surah);
$date = date('Y-m-d');
$notes = isset($data->notes) ? trim($data->notes) : '';
$highlighted_words = isset($data->highlighted_words) ? $data->highlighted_words : [];

if (!$student_id || empty($surah)) {
    echo json_encode(['success' => false, 'message' => 'Student ID and Surah are required']);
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

// Insert lesson
$stmt = $conn->prepare("INSERT INTO lessons (student_id, surah, date, notes, created_at) VALUES (?, ?, ?, ?, NOW())");
$stmt->bind_param("isss", $student_id, $surah, $notes, $date);

if ($stmt->execute()) {
    $lesson_id = $conn->insert_id;
    
    // Store highlighted words in notes for now (simple solution)
    if (!empty($highlighted_words) && is_array($highlighted_words)) {
        $highlight_text = "\n\nHighlights:\n";
        foreach ($highlighted_words as $highlight) {
            if (isset($highlight->ayah_number) && isset($highlight->word_number) && isset($highlight->status)) {
                $status_text = $highlight->status === 'stutter' ? 'Stutter' : 'Mistake';
                $word_text = isset($highlight->word_text) ? $highlight->word_text : 'Word';
                $highlight_text .= "Ayah " . $highlight->ayah_number . ", Word " . $highlight->word_number . " (" . $word_text . "): " . $status_text . "\n";
            }
        }
        $notes .= $highlight_text;
        
        // Update the lesson with highlights in notes
        $update_stmt = $conn->prepare("UPDATE lessons SET notes = ? WHERE id = ?");
        $update_stmt->bind_param("si", $notes, $lesson_id);
        $update_stmt->execute();
        $update_stmt->close();
    }
    
    echo json_encode(['success' => true, 'message' => 'Lesson saved successfully']);
} else {
    echo json_encode(['success' => false, 'message' => 'Failed to save lesson: ' . $conn->error]);
}

$stmt->close();
$conn->close();

} catch (Exception $e) {
    // Clear any output buffer
    ob_clean();
    echo json_encode(['success' => false, 'message' => 'Server error: ' . $e->getMessage()]);
} finally {
    // Clean output buffer and ensure only JSON is sent
    $output = ob_get_clean();
    if (!empty($output)) {
        // If there's unexpected output, log it and send error
        error_log("Unexpected output in saveLesson.php: " . $output);
        echo json_encode(['success' => false, 'message' => 'Server error: Unexpected output']);
    }
}
?>