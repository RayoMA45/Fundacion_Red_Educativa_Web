<?php

ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

header("Content-Type: application/json; charset=UTF-8");
require_once "conexion.php";

// Leer los datos enviados en formato JSON desde JS
$datos = json_decode(file_get_contents("php://input"), true);

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $nombre = isset($datos["nombre"]) ? trim($datos["nombre"]) : "";

    if ($nombre === "") {
        echo json_encode(["ok" => false, "mensaje" => "El nombre no puede estar vacío."]);
        exit;
    }

    // Consulta preparada (segura contra inyección SQL)
    $stmt = $conn->prepare("INSERT INTO pruebas (nombre) VALUES (?)");
    $stmt->bind_param("s", $nombre);

    if ($stmt->execute()) {
        echo json_encode(["ok" => true, "mensaje" => "Guardado correctamente: " . $nombre]);
    } else {
        echo json_encode(["ok" => false, "mensaje" => "Error al guardar: " . $stmt->error]);
    }

    $stmt->close();
} else {
    // Si entras por GET (por ejemplo directo desde el navegador), lista lo que hay guardado
    $resultado = $conn->query("SELECT id, nombre, fecha FROM pruebas ORDER BY id DESC");
    $registros = [];

    while ($fila = $resultado->fetch_assoc()) {
        $registros[] = $fila;
    }

    echo json_encode(["ok" => true, "datos" => $registros]);
}

$conn->close();
?>