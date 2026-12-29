<?php
$ruta = $ruta ?? "";
$metodo = $metodo ?? $_SERVER["REQUEST_METHOD"];
$datos = $datos ?? [];

switch ($ruta) {
    case "contacto/crear":
        if ($metodo !== "POST") {
            http_response_code(405);
            echo json_encode(["ok" => false, "mensaje" => "Usa POST para enviar contacto."]);
            exit;
        }

        $nombre = trim($datos["nombre"] ?? "");
        $correo = trim($datos["correo"] ?? "");
        $telefono = trim($datos["telefono"] ?? "");
        $motivo = trim($datos["motivo"] ?? "");
        $comentario = isset($datos["comentario"]) && trim($datos["comentario"]) !== ""
            ? trim($datos["comentario"])
            : null;

        if ($nombre === "" || $correo === "" || $telefono === "" || $motivo === "") {
            echo json_encode(["ok" => false, "mensaje" => "Completa nombre, correo, teléfono y motivo."]);
            exit;
        }

        $stmt = $conn->prepare("INSERT INTO contacto (nombre, correo, telefono, motivo, comentario) VALUES (?, ?, ?, ?, ?)");
        $stmt->bind_param("sssss", $nombre, $correo, $telefono, $motivo, $comentario);

        if ($stmt->execute()) {
            echo json_encode([
                "ok" => true,
                "mensaje" => "Mensaje enviado correctamente.",
                "id" => $stmt->insert_id
            ]);
        } else {
            http_response_code(500);
            echo json_encode(["ok" => false, "mensaje" => "Error al guardar el mensaje."]);
        }
        $stmt->close();
        break;

    case "contacto/listar":
        // Protegido: solo el administrador con sesión iniciada puede ver los mensajes
        if (!isset($_SESSION["usuario_id"])) {
            http_response_code(401);
            echo json_encode(["ok" => false, "mensaje" => "No autorizado."]);
            exit;
        }

        $res = $conn->query("SELECT id, nombre, correo, telefono, motivo, comentario, fecha_registro, estado FROM contacto ORDER BY fecha_registro DESC");
        $mensajes = [];
        while ($row = $res->fetch_assoc()) {
            $mensajes[] = $row;
        }
        echo json_encode(["ok" => true, "datos" => $mensajes]);
        break;

    case "contacto/eliminar":
        if (!isset($_SESSION["usuario_id"])) {
            http_response_code(401);
            echo json_encode(["ok" => false, "mensaje" => "No autorizado."]);
            exit;
        }

        $id = intval($datos["id"] ?? 0);
        if ($id <= 0) {
            echo json_encode(["ok" => false, "mensaje" => "ID inválido."]);
            exit;
        }

        $stmt = $conn->prepare("DELETE FROM contacto WHERE id = ?");
        $stmt->bind_param("i", $id);
        $ok = $stmt->execute();
        $stmt->close();

        echo json_encode(["ok" => $ok, "mensaje" => $ok ? "Mensaje eliminado." : "No se pudo eliminar."]);
        break;

        case "contacto/estado":
        if ($metodo !== "POST" && $metodo !== "PUT") {
            http_response_code(405);
            echo json_encode(["ok" => false, "mensaje" => "Usa POST o PUT para actualizar el estado."]);
            exit;
        }
        if (!isset($_SESSION["usuario_id"])) {
            http_response_code(401);
            echo json_encode(["ok" => false, "mensaje" => "No autorizado."]);
            exit;
        }

        $id = intval($datos["id"] ?? 0);
        $estado = $datos["estado"] ?? "";

        if ($id <= 0 || !in_array($estado, ["nuevo", "atendido"], true)) {
            http_response_code(400);
            echo json_encode(["ok" => false, "mensaje" => "ID o estado inválido."]);
            exit;
        }

        $stmt = $conn->prepare("UPDATE contacto SET estado = ? WHERE id = ?");
        $stmt->bind_param("si", $estado, $id);
        $ok = $stmt->execute();
        $stmt->close();

        if ($ok) {
            echo json_encode(["ok" => true, "mensaje" => "Estado actualizado."]);
        } else {
            http_response_code(500);
            echo json_encode(["ok" => false, "mensaje" => "No se pudo actualizar el estado."]);
        }
        break;
}