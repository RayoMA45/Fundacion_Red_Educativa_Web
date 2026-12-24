<?php
session_start();
header("Content-Type: application/json; charset=UTF-8");
require_once "conexion.php";

$ruta = trim($_GET["ruta"] ?? "", "/");
$metodo = $_SERVER["REQUEST_METHOD"];
$datos = json_decode(file_get_contents("php://input"), true) ?? [];

// Separa la primera parte de la ruta: "usuarios/login" -> "usuarios"
$modulo = explode("/", $ruta)[0] ?? "";

switch ($modulo) {
    case "usuarios":
        require_once "usuarios.php";
        break;

    case "noticias":
        require_once "noticias.php";
        break;

    case "contacto":
        require_once "contacto.php";
        break;

    default:
        http_response_code(404);
        echo json_encode(["ok" => false, "mensaje" => "Ruta no encontrada: " . $ruta]);
        break;
}

$conn->close();