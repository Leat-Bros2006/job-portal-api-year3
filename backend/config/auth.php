<?php

function getBearerToken(): ?string
{
    $authHeader = '';

    if (!empty($_SERVER['HTTP_AUTHORIZATION'])) {
        $authHeader = $_SERVER['HTTP_AUTHORIZATION'];
    } elseif (!empty($_SERVER['REDIRECT_HTTP_AUTHORIZATION'])) {
        $authHeader = $_SERVER['REDIRECT_HTTP_AUTHORIZATION'];
    } elseif (function_exists('getallheaders')) {
        $headers = array_change_key_case(getallheaders(), CASE_LOWER);
        $authHeader = $headers['authorization'] ?? '';
    }

    if (preg_match('/Bearer\s+(\S+)/i', $authHeader, $matches)) {
        return $matches[1];
    }

    return null;
}

function createAuthToken(PDO $conn, int $userId, int $days = 7): string
{
    $days = max(1, (int)$days);
    $rawToken = bin2hex(random_bytes(32));
    $tokenHash = hash('sha256', $rawToken);

    $sql = "INSERT INTO api_tokens (user_id, token_hash, expires_at)
            VALUES (:user_id, :token_hash, DATE_ADD(NOW(), INTERVAL {$days} DAY))";
    $stmt = $conn->prepare($sql);
    $stmt->bindValue(':user_id', $userId, PDO::PARAM_INT);
    $stmt->bindValue(':token_hash', $tokenHash);
    $stmt->execute();

    return $rawToken;
}

function requireAuth(PDO $conn): array
{
    $rawToken = getBearerToken();
    if (!$rawToken) {
        http_response_code(401);
        echo json_encode([
            'status' => 'error',
            'message' => 'សូមចូលប្រើគណនីជាមុន! (Missing token)',
        ]);
        exit();
    }

    $tokenHash = hash('sha256', $rawToken);
    $sql = "SELECT u.id, u.name, u.email, u.role
            FROM api_tokens t
            JOIN users u ON t.user_id = u.id
            WHERE t.token_hash = :token_hash AND t.expires_at > NOW()
            LIMIT 1";
    $stmt = $conn->prepare($sql);
    $stmt->bindValue(':token_hash', $tokenHash);
    $stmt->execute();
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$user) {
        http_response_code(401);
        echo json_encode([
            'status' => 'error',
            'message' => 'សម័យប្រើប្រាស់បានផុតកំណត់ ឬ Token មិនត្រឹមត្រូវ!',
        ]);
        exit();
    }

    $user['id'] = (int)$user['id'];
    return $user;
}

function requireRole(PDO $conn, array $allowedRoles): array
{
    $user = requireAuth($conn);
    if (!in_array($user['role'], $allowedRoles, true)) {
        http_response_code(403);
        echo json_encode([
            'status' => 'error',
            'message' => 'អ្នកមិនមានសិទ្ធិធ្វើសកម្មភាពនេះទេ!',
        ]);
        exit();
    }
    return $user;
}

function revokeAuthToken(PDO $conn): void
{
    $rawToken = getBearerToken();
    if (!$rawToken) {
        return;
    }

    $tokenHash = hash('sha256', $rawToken);
    $stmt = $conn->prepare("DELETE FROM api_tokens WHERE token_hash = :token_hash");
    $stmt->bindValue(':token_hash', $tokenHash);
    $stmt->execute();
}
