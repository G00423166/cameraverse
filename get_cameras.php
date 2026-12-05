<?php
 
require_once 'database.php';
 
header('Content-Type: application/json');
 
try {
 
    $sql = "SELECT * FROM products";
 
    $stmt = $conn->prepare($sql);
 
    $stmt->execute();
//tells PHP to return the results as associative arrays.$cameras[0]['product_name']
    $cameras = $stmt->fetchAll(PDO::FETCH_ASSOC);
// converts to json text
    echo json_encode([
        "status" => "success",
        "data" => $cameras
    ]);
 
} catch (PDOException $e) {
 
    http_response_code(500);
 
    echo json_encode([
        "status" => "error",
        "message" => "Unable to retrieve cameras."
    ]);
 
}
 
?>