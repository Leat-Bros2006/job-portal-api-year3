<?php
require_once '../config/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(["status" => "error", "message" => "Method មិនត្រឹមត្រូវ!"]);
    exit();
}

$job_id = $_POST['job_id'] ?? '';
$seeker_id = $_POST['seeker_id'] ?? '';
$cover_letter = $_POST['cover_letter'] ?? '';

if (empty($job_id) || empty($seeker_id) || !isset($_FILES['cv'])) {
    http_response_code(400);
    echo json_encode(["status" => "error", "message" => "សូមបំពេញព័ត៌មាន និងភ្ជាប់ File CV (PDF)!"]);
    exit();
}

// ពិនិត្យប្រភេទ File (អនុញ្ញាតតែ PDF)
$file = $_FILES['cv'];
$ext = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
if ($ext !== 'pdf') {
    http_response_code(400);
    echo json_encode(["status" => "error", "message" => "សូម Upload តែ File ប្រភេទ PDF ប៉ុណ្ណោះ!"]);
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
        http_response_code(500);
        echo json_encode(["status" => "error", "message" => "មានបញ្ហា៖ " . $e->getMessage()]);
    }
} else {
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => "មិនអាច Upload File CV បានទេ!"]);
}
?>