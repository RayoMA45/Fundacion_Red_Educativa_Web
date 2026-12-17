<?php
$host = "localhost"; // En Hostinger casi siempre es localhost
$usuario = "admin2";
$password = "RayoBM95";
$base_datos = "example_db";

$conn = new mysqli($host, $usuario, $password, $base_datos);

if ($conn->connect_error) {
    die(json_encode([
        "ok" => false,
        "mensaje" => "Error de conexión: " . $conn->connect_error
    ]));
}

$conn->set_charset("utf8mb4");
?>