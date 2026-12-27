<?php
// អនុញ្ញាតឱ្យ React (CORS) អាចហៅ API នេះបាន
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

$host = "localhost";
$db_name = "job_portal_db";
$username = "root";
$password = ""; // XAMPP លំនាំដើមអត់មាន Password ទេ

try {
    $conn = new PDO("mysql:host=$host;dbname=$db_name;charset=utf8mb4", $username, $password);
    // កំណត់ឱ្យបង្ហាញ Error ច្បាស់លាស់ពេលមានបញ្ហា SQL
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        "status" => "error",
        "message" => "ការភ្ជាប់ Database បរាជ័យ៖ " . $e->getMessage()
    ]);
    exit();
}
?>