<?php

include '../Modelo/EmpleadoDao.php';
//Obtener el json 
$Datos = json_decode(file_get_contents("php://input"), true);
//Validamos que halla datos y una accion
if ($Datos && isset($Datos['Accion'])) {
    //Obtenemos la accion
    $Accion = $Datos['Accion'];
    //Operamos de acuerdo a cada caso
    switch ($Accion) {
        case "EmpleadoInsertar":
            $EmpleadoCodigo = $Datos['EmpleadoCodigo'];
            $EmpleadoNombre = $Datos['EmpleadoNombre'];
            $EmpleadoApellidoPaterno = $Datos['EmpleadoApellidoPaterno'];
            $EmpleadoApellidoMaterno = $Datos['EmpleadoApellidoMaterno'];
            $EmpleadoFechaNacimiento = $Datos['EmpleadoFechaNacimiento'];
            $EmpleadoNumeroTelefono = $Datos['EmpleadoNumeroTelefono'];
            $EmpleadoCorreo = $Datos['EmpleadoCorreo'];
            $EmpleadoTipoDocumento = $Datos['EmpleadoTipoDocumento'];
            $EmpleadoNumeroDocumento = $Datos['EmpleadoNumeroDocumento'];
            $Respuesta = EmpleadoInsertar($EmpleadoCodigo, $EmpleadoNombre, $EmpleadoApellidoPaterno, $EmpleadoApellidoMaterno, $EmpleadoFechaNacimiento, $EmpleadoNumeroTelefono, $EmpleadoCorreo, $EmpleadoTipoDocumento, $EmpleadoNumeroDocumento);
            if ($Respuesta === 1) {
                echo json_encode(["sms" => "Registro Exitoso 👍"]);
                exit();
            } else {
                echo json_encode(["error" => $Respuesta]);
                exit();
            }
            break;
        case "EmpleadoListarActivo":
            //Ejecutar la function y obtener la respuesta
            $Respuesta = EmpleadoListarActivo();
            if (is_array($Respuesta)) {
                echo json_encode(["sms" => $Respuesta]);
                exit();
            } else if ($Respuesta === 0) {
                echo json_encode(["sms1" => "No hay datos"]);
                exit();
            } else {
                echo json_encode(["error" => $Respuesta]);
                exit();
            }
            break;
        case "EmpleadoModificar":
            $EmpleadoCodigo = $Datos['EmpleadoCodigo'];
            $EmpleadoNombre = $Datos['EmpleadoNombre'];
            $EmpleadoApellidoPaterno = $Datos['EmpleadoApellidoPaterno'];
            $EmpleadoApellidoMaterno = $Datos['EmpleadoApellidoMaterno'];
            $EmpleadoFechaNacimiento = $Datos['EmpleadoFechaNacimiento'];
            $EmpleadoNumeroTelefono = $Datos['EmpleadoNumeroTelefono'];
            $EmpleadoCorreo = $Datos['EmpleadoCorreo'];
            $EmpleadoTipoDocumento = $Datos['EmpleadoTipoDocumento'];
            $EmpleadoNumeroDocumento = $Datos['EmpleadoNumeroDocumento'];
            $Respuesta = EmpleadoModificar($EmpleadoCodigo, $EmpleadoNombre, $EmpleadoApellidoPaterno, $EmpleadoApellidoMaterno, $EmpleadoFechaNacimiento, $EmpleadoNumeroTelefono, $EmpleadoCorreo, $EmpleadoTipoDocumento, $EmpleadoNumeroDocumento);
            if ($Respuesta === 1) {
                echo json_encode(["sms" => "Modificación exitosa 👍"]);
                exit();
            } else {
                echo json_encode(["error" => $Respuesta]);
                exit();
            }
            break;
        case "EmpleadoEliminar":
            $EmpleadoCodigo = $Datos['EmpleadoCodigo'];
            $Respuesta = EmpleadoEliminar($EmpleadoCodigo);
            if ($Respuesta === 1) {
                echo json_encode(["sms" => "Eliminación exitosa 👍"]);
                exit();
            } else {
                echo json_encode(["error" => $Respuesta]);
                exit();
            }
            break;
        case "EmpleadoUltimo":
            $Respuesta = EmpleadoUltimo();
            if (is_array($Respuesta)) {
                echo json_encode(["sms" => $Respuesta]);
                exit();
            } else {
                echo json_encode(["error" => $Respuesta]);
                exit();
            }
            break;
        case "EmpleadoListarInactivos":
            $Respuesta = EmpleadoListarInactivos();
            if (is_array($Respuesta)) {
                echo json_encode(["sms" => $Respuesta]);
                exit();
                }else {
                echo json_encode(["error" => $Respuesta]);
                exit();
            }
            break;
        case "EmpleadoRecuperar":
            $EmpleadoCodigo = $Datos['EmpleadoCodigo'];
            $Respuesta = EmpleadoRecuperar($EmpleadoCodigo);
            if ($Respuesta === 1) {
                echo json_encode(["sms" => "Recuperación exitosa 👍"]);
                exit();
            } else {
                echo json_encode(["error" => $Respuesta]);
                exit();
            }
            break;
        default :
            echo json_encode(["error" => "No hay una accion"]);
            exit();
            break;
    }
} else {
    echo json_decode(["error" => "No hay Datos"]);
    exit;
}

