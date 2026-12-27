<?php
require_once '../config/db.php';

$data = json_decode(file_get_contents("php://input"));

if (
    empty($data->employer_id) ||
    empty($data->category_id) ||
    empty($data->title) ||
    empty($data->description) ||
    empty($data->location)
) {
    http_response_code(400);
    echo json_encode(["status" => "error", "message" => "សូមបំពេញព័ត៌មានការងារឱ្យបានគ្រប់គ្រាន់!"]);
    exit();
}

$employer_id = $data->employer_id;
$category_id = $data->category_id;
$title = trim($data->title);
$description = trim($data->description);
$salary_range = !empty($data->salary_range) ? trim($data->salary_range) : 'Negotiable';
$location = trim($data->location);
$job_type = !empty($data->job_type) ? $data->job_type : 'Full-time';
$deadline = !empty($data->deadline) ? $data->deadline : null;

try {
    $stmt = $conn->prepare("
        INSERT INTO jobs (employer_id, category_id, title, description, salary_range, location, job_type, deadline) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    ");
    $stmt->execute([$employer_id, $category_id, $title, $description, $salary_range, $location, $job_type, $deadline]);

    http_response_code(201);
    echo json_encode([
        "status" => "success",
        "message" => "បង្ហោះប្រកាសការងារជោគជ័យ!",
        "job_id" => $conn->lastInsertId()
    ]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => "មានបញ្ហា៖ " . $e->getMessage()]);
}
