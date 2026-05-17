<?php

include '../Modelo/ProveedorDao.php';

//Obtener el json 
$Datos = json_decode(file_get_contents("php://input"), true);

//Validamos que haya datos y una accion
if ($Datos && isset($Datos['Accion'])) {
    $Accion = $Datos['Accion'];

    switch ($Accion) {

        case "ProveedorRegistrar":
            $ProveedorCodigo = $Datos['ProveedorCodigo'];
            $ProveedorRazonSocial = $Datos['ProveedorRazonSocial'];
            $ProveedorDireccion = $Datos['ProveedorDireccion'];
            $ProveedorTelefono = $Datos['ProveedorTelefono'];
            $Respuesta = ProveedorRegistrar($ProveedorCodigo, $ProveedorRazonSocial, $ProveedorDireccion, $ProveedorTelefono);
            if ($Respuesta === 1) {
                echo json_encode(["sms" => "Registro exitoso 👍"]);
                exit();
            } else {
                echo json_encode(["error" => $Respuesta]);
                exit();
            }
            break;
        case "ProveedorModificar":
            $ProveedorCodigo = $Datos['ProveedorCodigo'];
            $ProveedorRazonSocial = $Datos['ProveedorRazonSocial'];
            $ProveedorDireccion = $Datos['ProveedorDireccion'];
            $ProveedorTelefono = $Datos['ProveedorTelefono'];
            $Respuesta = ProveedorModificar($ProveedorCodigo, $ProveedorRazonSocial, $ProveedorDireccion, $ProveedorTelefono);
            if ($Respuesta === 1) {
                echo json_encode(["sms" => "Modificación exitosa 👍"]);
                exit();
            } else {
                echo json_encode(["error" => $Respuesta]);
                exit();
            }
            break;
        case "ProveedorEliminar":
            $ProveedorCodigo = $Datos['ProveedorCodigo'];
            $Respuesta = ProveedorEliminar($ProveedorCodigo);
            if ($Respuesta === 1) {
                echo json_encode(["sms" => "Eliminación exitosa 👍"]);
                exit();
            } else {
                echo json_encode(["error" => $Respuesta]);
                exit();
            }
            break;
        case "ProveedorRecuperar":
            $ProveedorCodigo = $Datos['ProveedorCodigo'];
            $Respuesta = ProveedorRecuperar($ProveedorCodigo);
            if ($Respuesta === 1) {
                echo json_encode(["sms" => "Recuperación exitosa 👍"]);
                exit();
            } else {
                echo json_encode(["error" => $Respuesta]);
                exit();
            }
            break;
        case "ProveedorListar":
            $Respuesta = ProveedorListar();
            if (is_array($Respuesta)) {
                echo json_encode(["sms" => $Respuesta]);
                exit();
            } else {
                echo json_encode(["error" => $Respuesta]);
                exit();
            }
            break;
        case "ProveedorListarEliminado":
            $Respuesta = ProveedorListarEliminado();
            if (is_array($Respuesta)) {
                echo json_encode(["sms" => $Respuesta]);
                exit();
            } else {
                echo json_encode(["error" => $Respuesta]);
                exit();
            }
            break;
        case "ProveedorUltimoCodigo":
            $Respuesta = ProveedorUltimoCodigo();
            if (is_array($Respuesta)) {
                echo json_encode(["sms" => $Respuesta]);
                exit();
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

