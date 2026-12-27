<?php
require_once '../config/db.php';
require_once '../config/auth.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['status' => 'error', 'message' => 'Method not allowed']);
    exit();
}

$data = json_decode(file_get_contents('php://input'));
$email = strtolower(trim($data->email ?? ''));
$password = (string)($data->password ?? '');

if ($email === '' || $password === '') {
    http_response_code(400);
    echo json_encode(['status' => 'error', 'message' => 'សូមបញ្ចូល Email និង Password!']);
    exit();
}

try {
    $stmt = $conn->prepare(
        "SELECT id, name, email, password, role FROM users WHERE email = ? LIMIT 1"
    );
    $stmt->execute([$email]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$user || !password_verify($password, $user['password'])) {
        http_response_code(401);
        echo json_encode(['status' => 'error', 'message' => 'Email ឬ Password មិនត្រឹមត្រូវទេ!']);
        exit();
    }

    $token = createAuthToken($conn, (int)$user['id'], 7);

    echo json_encode([
        'status' => 'success',
        'message' => 'ចូលប្រើជោគជ័យ!',
        'token' => $token,
        'user' => [
            'id' => (int)$user['id'],
            'name' => $user['name'],
            'email' => $user['email'],
            'role' => $user['role'],
        ],
    ]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['status' => 'error', 'message' => 'Database error: ' . $e->getMessage()]);
}
