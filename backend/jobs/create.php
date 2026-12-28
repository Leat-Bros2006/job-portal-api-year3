<?php
require_once '../config/db.php';
require_once '../config/auth.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode([
        'status' => 'error',
        'message' => 'Method not allowed'
    ]);
    exit();
}

// ផ្ទៀងផ្ទាត់ Token និងអនុញ្ញាតតែ employer ឬ admin ប៉ុណ្ណោះ
$authUser = requireRole($conn, ['employer', 'admin']);
$employer_id = $authUser['id'];

$data = json_decode(file_get_contents('php://input'));

$title = trim($data->title ?? '');
$description = trim($data->description ?? '');
$location = trim($data->location ?? '');
$category_id = isset($data->category_id) ? (int)$data->category_id : 1;
$salary_range = trim($data->salary_range ?? '');
$job_type = trim($data->job_type ?? '');
if ($job_type === '') {
    $job_type = 'Full-time';
}
$deadline = !empty($data->deadline) ? trim($data->deadline) : null;

// ពិនិត្យទិន្នន័យចាំបាច់
if ($title === '' || $description === '' || $location === '') {
    http_response_code(400);
    echo json_encode([
        'status' => 'error',
        'message' => 'សូមបំពេញចំណងជើង ការពិពណ៌នា និងទីតាំងការងារ!'
    ]);
    exit();
}

if ($category_id <= 0) {
    http_response_code(400);
    echo json_encode([
        'status' => 'error',
        'message' => 'សូមជ្រើសរើសប្រភេទការងារ (Category) ឱ្យបានត្រឹមត្រូវ!'
    ]);
    exit();
}

try {
    $sql = "INSERT INTO jobs (employer_id, category_id, title, description, location, salary_range, job_type, deadline)
            VALUES (:employer_id, :category_id, :title, :description, :location, :salary_range, :job_type, :deadline)";

    $stmt = $conn->prepare($sql);
    $stmt->bindValue(':employer_id', $employer_id, PDO::PARAM_INT);
    $stmt->bindValue(':category_id', $category_id, PDO::PARAM_INT);
    $stmt->bindValue(':title', $title);
    $stmt->bindValue(':description', $description);
    $stmt->bindValue(':location', $location);
    $stmt->bindValue(':salary_range', $salary_range);
    $stmt->bindValue(':job_type', $job_type);
    $stmt->bindValue(
        ':deadline',
        $deadline,
        $deadline === null ? PDO::PARAM_NULL : PDO::PARAM_STR
    );
    $stmt->execute();

    http_response_code(201);
    echo json_encode([
        'status' => 'success',
        'message' => 'បង្ហោះការងារថ្មីបានជោគជ័យ!',
        'id' => (int)$conn->lastInsertId()
    ]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        'status' => 'error',
        'message' => 'Database error: ' . $e->getMessage()
    ]);
}
