<?php
require_once '../config/db.php';
require_once '../config/auth.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    http_response_code(405);
    echo json_encode(["status" => "error", "message" => "Method មិនត្រឹមត្រូវ!"]);
    exit();
}

// ផ្ទៀងផ្ទាត់ Token ដើម្បីដឹងថាអ្នកណាកំពុងទាញទិន្នន័យ
$authUser = requireAuth($conn);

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

    if ($authUser['role'] === 'seeker') {
        $sql .= " AND a.seeker_id = ?";
        $params[] = $authUser['id'];
    } elseif ($authUser['role'] === 'employer') {
        $sql .= " AND j.employer_id = ?";
        $params[] = $authUser['id'];
    } elseif ($authUser['role'] === 'admin') {
        $employer_id = isset($_GET['employer_id']) ? (int)$_GET['employer_id'] : 0;
        $seeker_id = isset($_GET['seeker_id']) ? (int)$_GET['seeker_id'] : 0;

        if ($employer_id > 0) {
            $sql .= " AND j.employer_id = ?";
            $params[] = $employer_id;
        } elseif ($seeker_id > 0) {
            $sql .= " AND a.seeker_id = ?";
            $params[] = $seeker_id;
        }
    } else {
        http_response_code(403);
        echo json_encode(["status" => "error", "message" => "អ្នកមិនមានសិទ្ធិមើលទិន្នន័យនេះទេ!"]);
        exit();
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
