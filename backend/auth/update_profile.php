<?php
require_once '../config/db.php';
require_once '../config/auth.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(["status" => "error", "message" => "Method មិនត្រឹមត្រូវ!"]);
    exit();
}

// អនុញ្ញាតគ្រប់គណនីដែលបាន Login (seeker, employer, admin)
$authUser = requireRole($conn, ['seeker', 'employer', 'admin']);
$userId = $authUser['id'];

$data = json_decode(file_get_contents("php://input"), true);
$name = trim($data['name'] ?? '');
$email = trim($data['email'] ?? '');

if ($name === '' || $email === '') {
    http_response_code(400);
    echo json_encode(["status" => "error", "message" => "សូមបំពេញឈ្មោះ និងអ៊ីមែលឱ្យបានគ្រប់គ្រាន់!"]);
    exit();
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(["status" => "error", "message" => "ទម្រង់អ៊ីមែលមិនត្រឹមត្រូវទេ!"]);
    exit();
}

try {
    // ពិនិត្យកុំឱ្យអ៊ីមែលថ្មីជាន់ជាមួយគណនីអ្នកដទៃ
    $checkStmt = $conn->prepare("SELECT id FROM users WHERE email = ? AND id != ? LIMIT 1");
    $checkStmt->execute([$email, $userId]);
    if ($checkStmt->fetch()) {
        http_response_code(409);
        echo json_encode(["status" => "error", "message" => "អ៊ីមែលនេះមានអ្នកប្រើប្រាស់រួចហើយ!"]);
        exit();
    }

    // កែប្រែទិន្នន័យ
    $updateStmt = $conn->prepare("UPDATE users SET name = ?, email = ? WHERE id = ?");
    $updateStmt->execute([$name, $email, $userId]);

    // ទាញទិន្នន័យថ្មីត្រឡប់ទៅ Frontend
    $userStmt = $conn->prepare("SELECT id, name, email, role FROM users WHERE id = ? LIMIT 1");
    $userStmt->execute([$userId]);
    $updatedUser = $userStmt->fetch(PDO::FETCH_ASSOC);

    echo json_encode([
        "status" => "success",
        "message" => "កែប្រែព័ត៌មានគណនីជោគជ័យ!",
        "user" => $updatedUser
    ]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => "មានបញ្ហា៖ " . $e->getMessage()]);
}
