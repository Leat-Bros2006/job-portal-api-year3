<?php
require_once '../config/db.php';

$employer_id = $_GET['employer_id'] ?? '';
$seeker_id = $_GET['seeker_id'] ?? '';

try {
    $sql = "
        SELECT 
            a.id, a.job_id, a.cv_file_path, a.cover_letter, a.status, a.applied_at,
            j.title AS job_title,
            u.name AS seeker_name, u.email AS seeker_email
        FROM applications a
        JOIN jobs j ON a.job_id = j.id
        JOIN users u ON a.seeker_id = u.id
        WHERE 1=1
    ";
    $params = [];

    if (!empty($employer_id)) {
        $sql .= " AND j.employer_id = ?";
        $params[] = $employer_id;
    } elseif (!empty($seeker_id)) {
        $sql .= " AND a.seeker_id = ?";
        $params[] = $seeker_id;
    }

    $sql .= " ORDER BY a.applied_at DESC";

    $stmt = $conn->prepare($sql);
    $stmt->execute($params);
    $apps = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode(["status" => "success", "data" => $apps]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => "មានបញ្ហា៖ " . $e->getMessage()]);
}
?>