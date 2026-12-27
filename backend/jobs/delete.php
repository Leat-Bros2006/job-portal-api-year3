<?php
require_once '../config/db.php';
require_once '../config/auth.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['status' => 'error', 'message' => 'Method not allowed']);
    exit();
}

$authUser = requireRole($conn, ['employer', 'admin']);
$employer_id = $authUser['id'];
$role = $authUser['role'];

$data = json_decode(file_get_contents('php://input'));
$id = isset($data->id) ? (int)$data->id : 0;

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['status' => 'error', 'message' => 'Method not allowed']);
    exit();
}

$data = json_decode(file_get_contents('php://input'));

$id = isset($data->id) ? (int)$data->id : 0;
$employer_id = isset($data->employer_id) ? (int)$data->employer_id : 0;
$role = trim($data->role ?? 'employer');

if ($id <= 0) {
    http_response_code(400);
    echo json_encode(['status' => 'error', 'message' => 'Invalid job ID']);
    exit();
}

try {
    $checkSql = $role === 'admin'
        ? "SELECT id FROM jobs WHERE id = :id"
        : "SELECT id FROM jobs WHERE id = :id AND employer_id = :employer_id";
    $checkStmt = $conn->prepare($checkSql);
    $checkStmt->bindValue(':id', $id, PDO::PARAM_INT);
    if ($role !== 'admin') {
        $checkStmt->bindValue(':employer_id', $employer_id, PDO::PARAM_INT);
    }
    $checkStmt->execute();

    if (!$checkStmt->fetch()) {
        http_response_code(404);
        echo json_encode(['status' => 'error', 'message' => 'រកមិនឃើញការងារ ឬអ្នកគ្មានសិទ្ធិលុប!']);
        exit();
    }

    $conn->beginTransaction();

    // លុបពាក្យសុំដែលភ្ជាប់នឹងការងារនេះជាមុន ដើម្បីកុំឱ្យជាប់ Foreign Key Error
    $delApps = $conn->prepare("DELETE FROM applications WHERE job_id = :job_id");
    $delApps->bindValue(':job_id', $id, PDO::PARAM_INT);
    $delApps->execute();

    $delJob = $conn->prepare("DELETE FROM jobs WHERE id = :id");
    $delJob->bindValue(':id', $id, PDO::PARAM_INT);
    $delJob->execute();

    $conn->commit();

    echo json_encode(['status' => 'success', 'message' => 'លុបប្រកាសការងារជោគជ័យ!']);
} catch (PDOException $e) {
    if ($conn->inTransaction()) {
        $conn->rollBack();
    }
    http_response_code(500);
    echo json_encode(['status' => 'error', 'message' => 'Database error: ' . $e->getMessage()]);
}
