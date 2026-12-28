<?php
require_once '../config/db.php';
require_once '../config/auth.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(["status" => "error", "message" => "Method មិនត្រឹមត្រូវ!"]);
    exit();
}

$authUser = requireRole($conn, ['seeker', 'employer', 'admin']);
$userId = $authUser['id'];

$data = json_decode(file_get_contents("php://input"), true);
$currentPassword = $data['current_password'] ?? '';
$newPassword = $data['new_password'] ?? '';
$confirmPassword = $data['confirm_password'] ?? '';

if ($currentPassword === '' || $newPassword === '' || $confirmPassword === '') {
    http_response_code(400);
    echo json_encode(["status" => "error", "message" => "សូមបំពេញប្រអប់លេខសម្ងាត់ទាំងអស់!"]);
    exit();
}

if (strlen($newPassword) < 6) {
    http_response_code(400);
    echo json_encode(["status" => "error", "message" => "លេខសម្ងាត់ថ្មីត្រូវមានយ៉ាងតិច ៦ តួអក្សរ!"]);
    exit();
}

if ($newPassword !== $confirmPassword) {
    http_response_code(400);
    echo json_encode(["status" => "error", "message" => "ការបញ្ជាក់លេខសម្ងាត់ថ្មីមិនត្រូវគ្នាទេ!"]);
    exit();
}

if ($currentPassword === $newPassword) {
    http_response_code(400);
    echo json_encode(["status" => "error", "message" => "លេខសម្ងាត់ថ្មីមិនត្រូវដូចលេខសម្ងាត់បច្ចុប្បន្នទេ!"]);
    exit();
}

try {
    $stmt = $conn->prepare("SELECT password FROM users WHERE id = ? LIMIT 1");
    $stmt->execute([$userId]);
    $row = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$row || !password_verify($currentPassword, $row['password'])) {
        http_response_code(400);
        echo json_encode(["status" => "error", "message" => "លេខសម្ងាត់បច្ចុប្បន្នមិនត្រឹមត្រូវទេ!"]);
        exit();
    }

    $hashedPassword = password_hash($newPassword, PASSWORD_DEFAULT);
    $updateStmt = $conn->prepare("UPDATE users SET password = ? WHERE id = ?");
    $updateStmt->execute([$hashedPassword, $userId]);

    echo json_encode([
        "status" => "success",
        "message" => "ផ្លាស់ប្តូរលេខសម្ងាត់ជោគជ័យ!"
    ]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => "មានបញ្ហា៖ " . $e->getMessage()]);
}
