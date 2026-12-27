<?php
require_once '../config/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['status' => 'error', 'message' => 'Method not allowed']);
    exit();
}

$data = json_decode(file_get_contents('php://input'));

$name = trim($data->name ?? '');
$email = strtolower(trim($data->email ?? ''));
$password = (string)($data->password ?? '');
$confirmPassword = $data->confirm_password ?? null;
$role = trim($data->role ?? 'seeker');

$errors = [];

$nameLen = function_exists('mb_strlen') ? mb_strlen($name, 'UTF-8') : strlen($name);
if ($name === '' || $nameLen < 2) {
    $errors['name'] = 'សូមបញ្ចូលឈ្មោះយ៉ាងតិច 2 តួអក្សរ!';
}

if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors['email'] = 'ទម្រង់អ៊ីមែលមិនត្រឹមត្រូវទេ!';
}

if (strlen($password) < 6) {
    $errors['password'] = 'លេខសម្ងាត់ត្រូវមានយ៉ាងតិច 6 តួអក្សរ!';
}

if ($confirmPassword !== null && $password !== (string)$confirmPassword) {
    $errors['confirmPassword'] = 'លេខសម្ងាត់ទាំងពីរមិនដូចគ្នាទេ!';
}

if (!in_array($role, ['seeker', 'employer'], true)) {
    http_response_code(400);
    echo json_encode(['status' => 'error', 'message' => 'តួនាទីមិនត្រឹមត្រូវទេ!']);
    exit();
}

if (!empty($errors)) {
    http_response_code(422);
    echo json_encode([
        'status' => 'error',
        'message' => reset($errors),
        'errors' => $errors,
    ]);
    exit();
}

try {
    $check = $conn->prepare("SELECT id FROM users WHERE email = ? LIMIT 1");
    $check->execute([$email]);
    if ($check->fetch()) {
        http_response_code(409);
        echo json_encode([
            'status' => 'error',
            'message' => 'អ៊ីមែលនេះមានអ្នកចុះឈ្មោះរួចហើយ!',
            'errors' => ['email' => 'អ៊ីមែលនេះមានអ្នកចុះឈ្មោះរួចហើយ!'],
        ]);
        exit();
    }

    $hashedPassword = password_hash($password, PASSWORD_DEFAULT);

    $stmt = $conn->prepare(
        "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)"
    );
    $stmt->execute([$name, $email, $hashedPassword, $role]);

    http_response_code(201);
    echo json_encode([
        'status' => 'success',
        'message' => 'ចុះឈ្មោះជោគជ័យ!',
    ]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['status' => 'error', 'message' => 'Database error: ' . $e->getMessage()]);
}
