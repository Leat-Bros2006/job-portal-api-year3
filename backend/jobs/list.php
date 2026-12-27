<?php
require_once '../config/db.php';

$search = isset($_GET['search']) ? trim($_GET['search']) : '';
$category_id = isset($_GET['category_id']) ? trim($_GET['category_id']) : '';
$employer_id = isset($_GET['employer_id']) ? trim($_GET['employer_id']) : ''; // <-- ទី ១

try {
    $sql = "
        SELECT 
            j.id, j.employer_id, j.category_id, j.title, j.description, j.salary_range, j.location, j.job_type, j.deadline, j.created_at,
            u.name AS company_name,
            c.name AS category_name
        FROM jobs j
        JOIN users u ON j.employer_id = u.id
        JOIN categories c ON j.category_id = c.id
        WHERE 1=1
    "; // <-- ទី ២៖ បន្ថែម j.employer_id, j.category_id,

    $params = [];

    if (!empty($search)) {
        $sql .= " AND (j.title LIKE ? OR j.location LIKE ? OR u.name LIKE ?)";
        $searchTerm = "%$search%";
        $params[] = $searchTerm;
        $params[] = $searchTerm;
        $params[] = $searchTerm;
    }

    if (!empty($category_id)) {
        $sql .= " AND j.category_id = ?";
        $params[] = $category_id;
    }

    // <-- ទី ៣៖ ច្រោះការងារតាម employer_id
    if (!empty($employer_id)) {
        $sql .= " AND j.employer_id = ?";
        $params[] = $employer_id;
    }

    $sql .= " ORDER BY j.created_at DESC";

    $stmt = $conn->prepare($sql);
    $stmt->execute($params);
    $jobs = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode([
        "status" => "success",
        "total" => count($jobs),
        "data" => $jobs
    ]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => "មានបញ្ហា៖ " . $e->getMessage()]);
}
