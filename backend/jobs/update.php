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
$title = trim($data->title ?? '');
$description = trim($data->description ?? '');
$location = trim($data->location ?? '');
$category_id = isset($data->category_id) ? (int)$data->category_id : 1;
$salary_range = trim($data->salary_range ?? '');
$job_type = trim($data->job_type ?? 'Full-time');
$deadline = !empty($data->deadline) ? trim($data->deadline) : null;

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['status' => 'error', 'message' => 'Method not allowed']);
    exit();
}

$data = json_decode(file_get_contents('php://input'));

$id = isset($data->id) ? (int)$data->id : 0;
$title = trim($data->title ?? '');
$description = trim($data->description ?? '');
$location = trim($data->location ?? '');
$category_id = isset($data->category_id) ? (int)$data->category_id : 1;
$salary_range = trim($data->salary_range ?? '');
$job_type = trim($data->job_type ?? 'Full-time');
$deadline = !empty($data->deadline) ? trim($data->deadline) : null;
$employer_id = isset($data->employer_id) ? (int)$data->employer_id : 0;
$role = trim($data->role ?? 'employer');

if ($id <= 0 || $title === '' || $description === '' || $location === '') {
    http_response_code(400);
    echo json_encode(['status' => 'error', 'message' => 'សូមបំពេញព័ត៌មានចាំបាច់ឱ្យបានគ្រប់គ្រាន់!']);
    exit();
}

try {
    // ពិនិត្យថាការងារមានពិត និងជាកម្មសិទ្ធិរបស់ employer (បើមិនមែន admin)
    $checkSql = $role === 'admin'
        ? "SELECT id FROM jobs WHERE id = :id"
        : "SELECT id FROM jobs WHERE id = :id AND employer_id = :employer_id";
    $checkStmt = $conn->prepare($checkSql);
    $checkStmt->bindValue(':id', $id, PDO::PARAM_INT);
    if ($role !== 'admin') {
        if ($employer_id <= 0) {
            http_response_code(403);
            echo json_encode(['status' => 'error', 'message' => 'មិនមានសិទ្ធិកែប្រែការងារនេះទេ!']);
            exit();
        }
        $checkStmt->bindValue(':employer_id', $employer_id, PDO::PARAM_INT);
    }
    $checkStmt->execute();

    if (!$checkStmt->fetch()) {
        http_response_code(404);
        echo json_encode(['status' => 'error', 'message' => 'រកមិនឃើញការងារ ឬអ្នកគ្មានសិទ្ធិកែប្រែ!']);
        exit();
    }

    $sql = "UPDATE jobs
            SET category_id = :category_id,
                title = :title,
                description = :description,
                salary_range = :salary_range,
                location = :location,
                job_type = :job_type,
                deadline = :deadline
            WHERE id = :id";

    $stmt = $conn->prepare($sql);
    $stmt->bindValue(':id', $id, PDO::PARAM_INT);
    $stmt->bindValue(':category_id', $category_id, PDO::PARAM_INT);
    $stmt->bindValue(':title', $title);
    $stmt->bindValue(':description', $description);
    $stmt->bindValue(':salary_range', $salary_range);
    $stmt->bindValue(':location', $location);
    $stmt->bindValue(':job_type', $job_type);
    $stmt->bindValue(':deadline', $deadline, $deadline === null ? PDO::PARAM_NULL : PDO::PARAM_STR);
    $stmt->execute();

    echo json_encode(['status' => 'success', 'message' => 'កែប្រែប្រកាសការងារជោគជ័យ!']);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['status' => 'error', 'message' => 'Database error: ' . $e->getMessage()]);
}
