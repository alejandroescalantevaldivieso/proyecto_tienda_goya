<?php
include '../Modelo/RolDao.php';
$Datos = json_decode(file_get_contents("php://input"), true);
if ($Datos && isset($Datos['Accion'])) {
    $Accion = $Datos['Accion'];
    switch ($Accion) {
        case "RolListar":
            $Resultado = RolListar();
            if (is_array($Resultado)) {
                echo json_encode(["sms" => $Resultado]);
                exit();
            } else {
                echo json_encode(["error" => $Resultado]);
                exit();
            }
            break;
        case "RolInsertar":
            $RolCodigo = $Datos['RolCodigo'];
            $RolNombre = $Datos['RolNombre'];
            $RolDescripción = $Datos['RolDescripcion'];
            $Resultado = RolInsertar($RolCodigo, $RolNombre, $RolDescripción);
            if ($Resultado === 1) {
                echo json_encode(["sms" => "Registro exitoso 👍"]);
                exit();
            } else {
                echo json_encode(["error" => $Resultado]);
                exit();
            }
            break;
        case "RolUltimoCodigo":
            $Resultado = RolUltimoCodigo();
            if (is_array($Resultado)) {
                echo json_encode(["sms" => $Resultado]);
                exit();
            } else {
                echo json_encode(["error" => $Resultado]);
                exit();
            }
            break;
        case"RolModificar":
            $RolCodigo = $Datos['RolCodigo'];
            $RolNombre = $Datos['RolNombre'];
            $RolDescripción = $Datos['RolDescripcion'];
            $Resultado = RolModificar($RolCodigo, $RolNombre, $RolDescripción);
            if ($Resultado === 1) {
                echo json_encode(["sms" => "Modificación Exitosa 👍"]);
                exit();
            } else {
                echo json_encode(["error" => $Resultado]);
                exit();
            }
            break;
        case"RolEliminar":
            $RolCodigo = $Datos['RolCodigo'];
            $Resultado = RolEliminar($RolCodigo);
            if ($Resultado === 1) {
                echo json_encode(["sms" => "Eliminación Exitosa 👍"]);
                exit();
            } else {
                echo json_encode(["error" => $Resultado]);
                exit();
            }
            break;
        case"RolListarEliminado":
            $Resultado = RolListarEliminado();
            if (is_array($Resultado)) {
                echo json_encode(["sms" => $Resultado]);
                exit();
            } else {
                echo json_encode(["error" => $Resultado]);
                exit();
            }
            break;
        case"RolRecuperar":
            $RolCodigo = $Datos['RolCodigo'];
            $Resultado = RolRecuperar($RolCodigo);
            if($Resultado === 1){
                echo json_encode(["sms" => "Recuperación Exitosa 👍"]);
                exit();
            }else{
                echo json_encode(["error" => $Resultado]);
                exit();
            }
            break;
        default:
            echo json_encode(["error" => "No se encontro la acción "]);
            exit();
            break;
    }
} else {
    echo json_encode(["error" => "No hay datos"]);
}