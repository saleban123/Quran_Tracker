<?php
include 'db.php';

$data = json_decode(file_get_contents('php://input'));

// Debug logging
error_log('Login attempt: ' . json_encode($data));

if (!$data || !isset($data->email) || !isset($data->password)) {
    echo json_encode(['success' => false, 'message' => 'Missing email or password']);
    exit;
}

$email = $data->email;
$password = $data->password;

$stmt = $conn->prepare('SELECT * FROM teachers WHERE email=?');
$stmt->bind_param('s', $email);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows > 0) {
    $teacher = $result->fetch_assoc();
    $stored_password = $teacher['password'];
    
    // Check if password is hashed (starts with $2y$) or plain text
    if (strpos($stored_password, '$2y$') === 0) {
        // Password is hashed, use password_verify
        $success = password_verify($password, $stored_password);
    } else {
        // Password is plain text, use direct comparison (for backward compatibility)
        $success = ($password === $stored_password);
    }
    
    if ($success) {
        // Start session and store teacher info
        session_start();
        $_SESSION['teacher_id'] = $teacher['id'];
        $_SESSION['teacher_name'] = $teacher['name'];
        $_SESSION['teacher_email'] = $teacher['email'];
    }
} else {
    $success = false;
}

error_log('Login result: ' . ($success ? 'success' : 'failed'));

if ($success) {
    echo json_encode([
        'success' => true, 
        'message' => 'Login successful',
        'teacher_id' => $teacher['id'],
        'teacher_name' => $teacher['name']
    ]);
} else {
    echo json_encode(['success' => false, 'message' => 'Invalid credentials']);
}

$stmt->close();
$conn->close();
?>