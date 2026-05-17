<?php

include '../Modelo/CuentaCreditoDao.php';
//Obtener los datos que son mandados del fetch
$Datos = json_decode(file_get_contents("php://input"), true);
//Verificar que se obtuvo datos y si tiene una accion
if ($Datos && isset($Datos['Accion'])) {
    //Obtenemos la accion
    $Accion = $Datos['Accion'];
    //Usamos switch para realizar una accion por cada caso
    switch ($Accion) {
        case "CuentaCreditoInsertar":
            $CuentaCreditoCodigo = $Datos["CuentaCreditoCodigo"];
            $CuentaCreditoLimite = $Datos["CuentaCreditoLimite"];
            $CuentaCreditoClienteCodigo = $Datos["CuentaCreditoClienteCodigo"];
            $Resultado = CuentaCreditoInsertar($CuentaCreditoCodigo, $CuentaCreditoLimite, $CuentaCreditoClienteCodigo);
            if ($Resultado === 1) {
                echo json_encode(["sms" => "REGISTRO EXITOSO👍"]);
                exit();
            } else if ($Resultado === 0) {
                echo json_encode(["sms1" => "CLIENTE NO ACTIVO"]); // Cliente no activo
                exit();
            } else {
                echo json_encode(["error" => $Resultado]);
                exit();
            }
            break;
        case "CuentaCreditoModificar":
            $CuentaCreditoCodigo = $Datos["CuentaCreditoCodigo"];
            $CuentaCreditoLimite = $Datos["CuentaCreditoLimite"];
            $CuentaCreditoSaldoDisponible = $Datos["CuentaCreditoSaldoDisponible"];
            $CuentaCreditoClienteCodigo = $Datos["CuentaCreditoClienteCodigo"];
            $Resultado = CuentaCreditoModificar($CuentaCreditoCodigo, $CuentaCreditoLimite, $CuentaCreditoSaldoDisponible, $CuentaCreditoClienteCodigo);
            if ($Resultado === 1) {
                echo json_encode(["sms" => "MODIFICACIÓN EXITOSA 👍"]);
                exit();
            } else if ($Resultado === 0) {
                echo json_encode(["sms1" => "EL CLIENTE NO ESTA ACTIVO⚠️"]); // Cliente no activo
                exit();
            } else if ($Resultado === -1) {
                echo json_encode(["sms2" => "NO PUEDES INGRESAR UN LIMITE MENOR AL ANTERIOR⚠️"]); // Limite menor al saldo anterior
                exit();
            } else {
                echo json_encode(["error" => $Resultado]);
                exit();
            }
            break;
        case "CuentaCreditoEliminar":
            $CuentaCreditoCodigo = $Datos["CuentaCreditoCodigo"];
            $CuentaCreditoClienteCodigo = $Datos["CuentaCreditoClienteCodigo"];
            $Resultado = CuentaCreditoEliminar($CuentaCreditoCodigo, $CuentaCreditoClienteCodigo);
            if ($Resultado === 1) {
                echo json_encode(["sms" => "ELIMINACIÓN EXITOSA👍"]);
                exit();
            } else if ($Resultado === 0) {
                echo json_encode(["sms1" => "EL CLIENTE DE LA CUENTA NO ESTA ACTIVO⚠️"]); // Cliente no activo
                exit();
            } else if ($Resultado === -1) {
                echo json_encode(["sms2" => "LA CUENTA TIENE DEUDA⚠️"]); // Cliente con deuda
                exit();
            } else {
                echo json_encode(["error" => $Resultado]);
                exit();
            }
            break;
        case "CuentaCreditoRecuperar":
            $CuentaCreditoCodigo = $Datos["CuentaCreditoCodigo"];
            $Resultado = CuentaCreditoRecuperar($CuentaCreditoCodigo);
            if ($Resultado === 1) {
                echo json_encode(["sms" => "RECUPERACIÓN EXITOSA👍"]);
                exit();
            } else {
                echo json_encode(["error" => $Resultado]);
                exit();
            }
            break;
        case "CuentaCreditoListar":
            $Resultado = CuentaCreditoListar();
            if (is_array($Resultado)) {
                echo json_encode(["sms" => $Resultado]);
                exit();
            }else {
                echo json_encode(["error" => $Resultado]);
                exit();
            }
            break;
        case "CuentaCreditoListarEliminados":
            $Resultado = CuentaCreditoListarEliminados();
            if (is_array($Resultado)) {
                echo json_encode(["sms" => $Resultado]);
                exit();
            }else {
                echo json_encode(["error" => $Resultado]);
                exit();
            }
            break;
        case "CuentaCreditoUltimoCodigo":
            $Resultado = CuentaCreditoUltimoCodigo();
            if (is_array($Resultado)) {
                echo json_encode(["sms" => $Resultado]);
                exit();
            }else if($Resultado === null){
                 echo json_encode(["sms1" => "NO HAY DATOS"]);
                exit();
            }    else {
            
                echo json_encode(["error" => $Resultado]);
                exit();
            }
            break;

        case "CuentaCreditoPorCobrar":
            $Resultado = CuentaCreditoPorCobrar();
            if (is_array($Resultado)) {
                echo json_encode(["sms" => $Resultado]);
                exit();
            } else if ($Resultado === 0) {
                echo json_encode(["error" => "NO hay Datos"]);
                exit();
            } else {
                echo json_encode(["error" => $Resultado]);
                exit();
            }
            break;
        case "ListarComprasCliente":
            //Obtenemos los datos
            $ClienteCodigo = $Datos['ClienteCodigo'];
            //Obtemos el return de la function
            $Resultado = ListarComprasCliente($ClienteCodigo);
            if (is_array($Resultado)) {
                echo json_encode(["sms" => $Resultado]);
                exit();
            } else if ($Resultado === 0) {
                echo json_encode(["error" => "No hay datos"]);
                exit();
            } else {
                echo json_encode(["error" => $Resultado]);
                exit();
            }
            break;
        default:
            echo json_encode(["error" => "No se envio una Accion"]);
            exit();
            break;
    }
} else {
    echo json_encode(["error" => "No se obtuvo ningun json"]);
    exit();
}