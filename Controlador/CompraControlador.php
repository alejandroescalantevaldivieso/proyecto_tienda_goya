<?php

include '../Modelo/CompraDao.php';

// Obtener el JSON
$Datos = json_decode(file_get_contents("php://input"), true);

// Validamos que haya datos y una acción
if ($Datos && isset($Datos['Accion'])) {
    $Accion = $Datos['Accion'];

    switch ($Accion) {
        case "CompraRegistrar":
            $CompraCodigo = $Datos['CompraCodigo'];
            $CompraTotal = $Datos['CompraTotal'];
            $CompraProveedorCodigo = $Datos['CompraProveedorCodigo'];
            $CompraUsuarioCodigo = $Datos['CompraUsuarioCodigo'];
            $Respuesta = CompraRegistrar($CompraCodigo, $CompraTotal, $CompraProveedorCodigo, $CompraUsuarioCodigo);
            if ($Respuesta === 1) {
                echo json_encode(["sms" => "Compra registrada correctamente 👍"]);
                exit();
            } else {
                echo json_encode(["error" => $Respuesta]);
                exit();
            }
            break;
        case "CompraUltimoCodigo":
            $Respuesta = CompraUltimoCodigo();
            if (is_array($Respuesta)) {
                echo json_encode(["sms" => $Respuesta]);
                exit();
            } else if ($Respuesta===null) {
                echo json_encode(["sms1" => "No hay datos"]);
            } else {
                echo json_encode(["error" => $Respuesta]);
                exit();
            }
            break;
        default:
            echo json_encode(["error" => "No hay una acción válida"]);
            exit();
            break;
    }
} else {
    echo json_encode(["error" => "No hay Datos"]);
    exit();
}

