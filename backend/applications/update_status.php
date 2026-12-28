<?php
require_once '../config/db.php';
require_once '../config/auth.php';

if (!in_array($_SERVER['REQUEST_METHOD'], ['POST', 'PUT'], true)) {
    http_response_code(405);
    echo json_encode(["status" => "error", "message" => "Method មិនត្រឹមត្រូវ!"]);
    exit();
}

// ផ្ទៀងផ្ទាត់ Token និងអនុញ្ញាតតែ employer ឬ admin ប៉ុណ្ណោះ
$authUser = requireRole($conn, ['employer', 'admin']);

$data = json_decode(file_get_contents("php://input"));

$application_id = isset($data->application_id) ? (int)$data->application_id : 0;
$status = trim($data->status ?? '');

if ($application_id <= 0 || $status === '') {
    http_response_code(400);
    echo json_encode(["status" => "error", "message" => "សូមបញ្ជូន application_id និង status!"]);
    exit();
}

if (!in_array($status, ['pending', 'accepted', 'rejected'], true)) {
    http_response_code(400);
    echo json_encode(["status" => "error", "message" => "Status មិនត្រឹមត្រូវ!"]);
    exit();
}

try {
    // ពិនិត្យថាពាក្យសុំមានពិត និងជាកម្មសិទ្ធិការងាររបស់ employer នេះ (បើមិនមែន admin)
    $check = $conn->prepare("
        SELECT j.employer_id
        FROM applications a
        JOIN jobs j ON a.job_id = j.id
        WHERE a.id = ?
        LIMIT 1
    ");
    $check->execute([$application_id]);
    $row = $check->fetch(PDO::FETCH_ASSOC);

    if (!$row) {
        http_response_code(404);
        echo json_encode(["status" => "error", "message" => "រកមិនឃើញពាក្យសុំនេះទេ!"]);
        exit();
    }

    if ($authUser['role'] !== 'admin' && (int)$row['employer_id'] !== $authUser['id']) {
        http_response_code(403);
        echo json_encode(["status" => "error", "message" => "អ្នកមិនមានសិទ្ធិកែប្រែពាក្យសុំនេះទេ!"]);
        exit();
    }

    $stmt = $conn->prepare("UPDATE applications SET status = ? WHERE id = ?");
    $stmt->execute([$status, $application_id]);

    echo json_encode(["status" => "success", "message" => "បានប្តូរស្ថានភាពទៅជា " . $status]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => "មានបញ្ហា៖ " . $e->getMessage()]);
}
