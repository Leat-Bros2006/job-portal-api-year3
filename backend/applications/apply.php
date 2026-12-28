<?php
require_once '../config/db.php';
require_once '../config/auth.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(["status" => "error", "message" => "Method មិនត្រឹមត្រូវ!"]);
    exit();
}

// ផ្ទៀងផ្ទាត់ Token និងអនុញ្ញាតតែគណនី seeker ប៉ុណ្ណោះ
$authUser = requireRole($conn, ['seeker']);
$seeker_id = $authUser['id'];

$job_id = isset($_POST['job_id']) ? (int)$_POST['job_id'] : 0;
$cover_letter = trim($_POST['cover_letter'] ?? '');

if ($job_id <= 0 || !isset($_FILES['cv']) || $_FILES['cv']['error'] !== UPLOAD_ERR_OK) {
    http_response_code(400);
    echo json_encode(["status" => "error", "message" => "សូមបំពេញព័ត៌មាន និងភ្ជាប់ File CV (PDF)!"]);
    exit();
}

// ពិនិត្យប្រភេទ និងទំហំ File (អនុញ្ញាតតែ PDF មិនលើស 5MB)
$file = $_FILES['cv'];
$ext = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
if ($ext !== 'pdf') {
    http_response_code(400);
    echo json_encode(["status" => "error", "message" => "សូម Upload តែ File ប្រភេទ PDF ប៉ុណ្ណោះ!"]);
    exit();
}

if ($file['size'] > 5 * 1024 * 1024) {
    http_response_code(400);
    echo json_encode(["status" => "error", "message" => "File CV ធំពេក! សូមប្រើ File ទំហំមិនលើស 5MB ។"]);
    exit();
}

try {
    // 1. ពិនិត្យថាការងារនេះមានពិតក្នុង Database
    $jobCheck = $conn->prepare("SELECT id FROM jobs WHERE id = ? LIMIT 1");
    $jobCheck->execute([$job_id]);
    if (!$jobCheck->fetch()) {
        http_response_code(404);
        echo json_encode(["status" => "error", "message" => "រកមិនឃើញការងារនេះទេ!"]);
        exit();
    }

    // 2. ការពារកុំឱ្យអ្នកដដែលដាក់ពាក្យលើការងារដដែលជាន់គ្នា
    $dupCheck = $conn->prepare("SELECT id FROM applications WHERE job_id = ? AND seeker_id = ? LIMIT 1");
    $dupCheck->execute([$job_id, $seeker_id]);
    if ($dupCheck->fetch()) {
        http_response_code(409);
        echo json_encode(["status" => "error", "message" => "អ្នកបានដាក់ពាក្យសម្រាប់ការងារនេះរួចហើយ!"]);
        exit();
    }
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => "មានបញ្ហា៖ " . $e->getMessage()]);
    exit();
}

// បង្កើតឈ្មោះ File ថ្មីកុំឱ្យជាន់គ្នា
$upload_dir = '../uploads/cvs/';
if (!is_dir($upload_dir)) {
    mkdir($upload_dir, 0777, true);
}
$new_filename = 'cv_' . $seeker_id . '_' . time() . '.pdf';
$target_path = $upload_dir . $new_filename;
$db_path = 'uploads/cvs/' . $new_filename;

if (move_uploaded_file($file['tmp_name'], $target_path)) {
    try {
        $stmt = $conn->prepare("
            INSERT INTO applications (job_id, seeker_id, cv_file_path, cover_letter) 
            VALUES (?, ?, ?, ?)
        ");
        $stmt->execute([$job_id, $seeker_id, $db_path, $cover_letter]);

        http_response_code(201);
        echo json_encode([
            "status" => "success",
            "message" => "ដាក់ពាក្យការងារជោគជ័យ!",
            "cv_path" => $db_path
        ]);
    } catch (PDOException $e) {
        if (file_exists($target_path)) {
            unlink($target_path);
        }
        http_response_code(500);
        echo json_encode(["status" => "error", "message" => "មានបញ្ហា៖ " . $e->getMessage()]);
    }
} else {
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => "មិនអាច Upload File CV បានទេ!"]);
}
