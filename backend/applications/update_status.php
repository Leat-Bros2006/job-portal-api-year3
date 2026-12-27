<?php
require_once '../config/db.php';

$data = json_decode(file_get_contents("php://input"));

if (empty($data->application_id) || empty($data->status)) {
    http_response_code(400);
    echo json_encode(["status" => "error", "message" => "សូមបញ្ជូន application_id និង status!"]);
    exit();
}

if (!in_array($data->status, ['pending', 'accepted', 'rejected'])) {
    http_response_code(400);
    echo json_encode(["status" => "error", "message" => "Status មិនត្រឹមត្រូវ!"]);
    exit();
}

try {
    $stmt = $conn->prepare("UPDATE applications SET status = ? WHERE id = ?");
    $stmt->execute([$data->status, $data->application_id]);

    echo json_encode(["status" => "success", "message" => "បានប្តូរស្ថានភាពទៅជា " . $data->status]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => "មានបញ្ហា៖ " . $e->getMessage()]);
}
?>