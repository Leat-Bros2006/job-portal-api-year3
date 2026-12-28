<?php
require_once '../config/db.php';

$search = isset($_GET['search']) ? trim($_GET['search']) : '';
$category_id = isset($_GET['category_id']) ? trim($_GET['category_id']) : '';
$employer_id = isset($_GET['employer_id']) ? trim($_GET['employer_id']) : '';
$job_type = isset($_GET['job_type']) ? trim($_GET['job_type']) : '';

// កាត់ទំព័រតែពេល Frontend ផ្ញើ page ឬ limit មក (កុំឱ្យប៉ះពាល់ទំព័រ Admin / Companies ដែលទាញទាំងអស់)
$usePagination = isset($_GET['page']) || isset($_GET['limit']);
$page = isset($_GET['page']) ? max(1, (int)$_GET['page']) : 1;
$limit = isset($_GET['limit']) ? max(1, min(100, (int)$_GET['limit'])) : 6;
$offset = ($page - 1) * $limit;

try {
    $baseFrom = "
        FROM jobs j
        JOIN users u ON j.employer_id = u.id
        JOIN categories c ON j.category_id = c.id
        WHERE 1=1
    ";

    $params = [];

    if (!empty($search)) {
        $baseFrom .= " AND (j.title LIKE ? OR j.location LIKE ? OR u.name LIKE ?)";
        $searchTerm = "%$search%";
        $params[] = $searchTerm;
        $params[] = $searchTerm;
        $params[] = $searchTerm;
    }

    if (!empty($category_id)) {
        $baseFrom .= " AND j.category_id = ?";
        $params[] = $category_id;
    }

    if (!empty($employer_id)) {
        $baseFrom .= " AND j.employer_id = ?";
        $params[] = $employer_id;
    }

    // គាំទ្រការច្រោះទម្រង់ការងារ (ឧ. job_type=Full-time ឬ job_type=Full-time,Remote)
    if (!empty($job_type)) {
        $types = array_values(array_filter(array_map('trim', explode(',', $job_type))));
        if (!empty($types)) {
            $placeholders = implode(',', array_fill(0, count($types), '?'));
            $baseFrom .= " AND j.job_type IN ($placeholders)";
            foreach ($types as $t) {
                $params[] = $t;
            }
        }
    }

    // 1. រាប់ចំនួនការងារសរុបតាមលក្ខខណ្ឌ Filter
    $countStmt = $conn->prepare("SELECT COUNT(*) " . $baseFrom);
    $countStmt->execute($params);
    $total = (int)$countStmt->fetchColumn();

    // 2. ទាញបញ្ជីការងារ
    $sql = "
        SELECT 
            j.id, j.employer_id, j.category_id, j.title, j.description, j.salary_range, j.location, j.job_type, j.deadline, j.created_at,
            u.name AS company_name,
            c.name AS category_name
        " . $baseFrom . "
        ORDER BY j.created_at DESC
    ";

    if ($usePagination) {
        $sql .= " LIMIT $limit OFFSET $offset";
    }

    $stmt = $conn->prepare($sql);
    $stmt->execute($params);
    $jobs = $stmt->fetchAll(PDO::FETCH_ASSOC);

    $totalPages = $usePagination ? (int)ceil($total / $limit) : 1;

    echo json_encode([
        "status" => "success",
        "total" => $total,
        "pagination" => [
            "page" => $usePagination ? $page : 1,
            "limit" => $usePagination ? $limit : $total,
            "total" => $total,
            "total_pages" => max(1, $totalPages)
        ],
        "data" => $jobs
    ]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => "មានបញ្ហា៖ " . $e->getMessage()]);
}
