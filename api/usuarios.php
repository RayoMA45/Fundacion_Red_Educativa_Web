<?php
// api/usuarios.php
// Ya recibe $ruta, $metodo, $datos y $conn desde api/index.php
$ruta = $ruta ?? "";
$metodo = $metodo ?? $_SERVER["REQUEST_METHOD"];
$datos = $datos ?? [];

switch ($ruta) {
    case "usuarios/registro":
        if ($metodo !== "POST") {
            http_response_code(405);
            echo json_encode(["ok" => false, "mensaje" => "Usa POST para registrar."]);
            exit;
        }

        $nombre = trim($datos["nombre"] ?? "");
        $email = trim($datos["email"] ?? "");
        $password = $datos["password"] ?? "";

        if ($nombre === "" || $email === "" || $password === "") {
            echo json_encode(["ok" => false, "mensaje" => "Completa todos los campos."]);
            exit;
        }

        $hash = password_hash($password, PASSWORD_DEFAULT);
        $stmt = $conn->prepare("INSERT INTO usuarios (nombre, email, password) VALUES (?, ?, ?)");
        $stmt->bind_param("sss", $nombre, $email, $hash);

        if ($stmt->execute()) {
            echo json_encode(["ok" => true, "mensaje" => "Usuario registrado correctamente."]);
        } else {
            echo json_encode(["ok" => false, "mensaje" => "El correo ya existe o hubo un error."]);
        }
        $stmt->close();
        break;

    case "usuarios/login":
        if ($metodo !== "POST") {
            http_response_code(405);
            echo json_encode(["ok" => false, "mensaje" => "Usa POST para iniciar sesión."]);
            exit;
        }

        $email = trim($datos["email"] ?? "");
        $password = $datos["password"] ?? "";

        if ($email === "" || $password === "") {
            echo json_encode(["ok" => false, "mensaje" => "Completa todos los campos."]);
            exit;
        }

        $stmt = $conn->prepare("SELECT id, nombre, password FROM usuarios WHERE email = ? LIMIT 1");
        $stmt->bind_param("s", $email);
        $stmt->execute();
        $res = $stmt->get_result();

        if ($res->num_rows === 1) {
            $user = $res->fetch_assoc();
            if (password_verify($password, $user["password"])) {
                session_regenerate_id(true);
                $_SESSION["usuario_id"] = $user["id"];
                $_SESSION["usuario_nombre"] = $user["nombre"];

                echo json_encode([
                    "ok" => true,
                    "mensaje" => "Bienvenido, " . $user["nombre"],
                    "usuario" => [
                        "id" => $user["id"],
                        "nombre" => $user["nombre"]
                    ]
                ]);
                $stmt->close();
                break;
            }
        }

        $stmt->close();
        echo json_encode(["ok" => false, "mensaje" => "Correo o contraseña incorrectos."]);
        break;

    case "usuarios/logout":
        session_unset();
        session_destroy();
        echo json_encode(["ok" => true, "mensaje" => "Sesión cerrada."]);
        break;

    case "usuarios/sesion":
        if (isset($_SESSION["usuario_id"])) {
            echo json_encode([
                "ok" => true,
                "usuario" => [
                    "id" => $_SESSION["usuario_id"],
                    "nombre" => $_SESSION["usuario_nombre"]
                ]
            ]);
        } else {
            echo json_encode(["ok" => false, "mensaje" => "Sin sesión activa."]);
        }
        break;

    default:
        http_response_code(404);
        echo json_encode(["ok" => false, "mensaje" => "Endpoint de usuarios no encontrado: " . $ruta]);
        break;
}