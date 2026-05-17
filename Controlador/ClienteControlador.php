<?php

include '../Modelo/ClienteDao.php';
//Obtener los datos enviados 
$Datos = json_decode(file_get_contents("php://input"), true);
//Validar los datos y una accion
if ($Datos && isset($Datos['Accion'])) {
    //Obtener la accion
    $Accion = $Datos['Accion'];
    //Usar switch para realizar acciones por cada caso 
    switch ($Accion) {
        case"ClienteRegistrar":
            $ClienteCodigo = $Datos['ClienteCodigo'];
            $ClienteNombre = $Datos['ClienteNombre'];
            $ClienteApellidoPaterno = $Datos['ClienteApellidoPaterno'];
            $ClienteApellidoMaterno = $Datos['ClienteApellidoMaterno'];
            $ClienteNumeroTelefono = $Datos['ClienteNumeroTelefono'];
            $ClienteFechaNacimiento = $Datos['ClienteFechaNacimiento'];
            $ClienteDireccion = $Datos['ClienteDireccion'];
            $ClienteTipoDocumento = $Datos['ClienteTipoDocumento'];
            $ClienteNumeroDocumento = $Datos['ClienteNumeroDocumento'];
            $Resultado = ClienteRegistrar($ClienteCodigo, $ClienteNombre, $ClienteApellidoPaterno, $ClienteApellidoMaterno, $ClienteNumeroTelefono, $ClienteFechaNacimiento, $ClienteDireccion, $ClienteTipoDocumento, $ClienteNumeroDocumento);
            if ($Resultado === 1) {
                echo json_encode(["sms" => "REGISTRO EXITOSO 👍"]);
                exit();
            } else {
                echo json_encode(["error" => $Resultado]);
                exit();
            }
            break;
        case"ClienteModificar":
            $ClienteCodigo = $Datos['ClienteCodigo'];
            $ClienteNombre = $Datos['ClienteNombre'];
            $ClienteApellidoPaterno = $Datos['ClienteApellidoPaterno'];
            $ClienteApellidoMaterno = $Datos['ClienteApellidoMaterno'];
            $ClienteNumeroTelefono = $Datos['ClienteNumeroTelefono'];
            $ClienteFechaNacimiento = $Datos['ClienteFechaNacimiento'];
            $ClienteDireccion = $Datos['ClienteDireccion'];
            $ClienteTipoDocumento = $Datos['ClienteTipoDocumento'];
            $ClienteNumeroDocumento = $Datos['ClienteNumeroDocumento'];
            $Resultado = ClienteModificar($ClienteCodigo, $ClienteNombre, $ClienteApellidoPaterno, $ClienteApellidoMaterno, $ClienteNumeroTelefono, $ClienteFechaNacimiento, $ClienteDireccion, $ClienteTipoDocumento, $ClienteNumeroDocumento);
            if ($Resultado === 1) {
                echo json_encode(["sms" => "MODIFICACIÓN EXITOSA 👍"]);
                exit();
            } else {
                echo json_encode(["error" => $Resultado]);
                exit();
            }
            break;
        case"ClienteEliminar":
            $ClienteCodigo = $Datos['ClienteCodigo'];
            $Resultado = ClienteEliminar($ClienteCodigo);
            if($Resultado===1){
                echo json_encode(["sms"=> "ELIMINACIÓN EXITOSA 👍"]);
                exit();
            }else if($Resultado===0){
                echo json_encode(["sms1"=> "NO SE PUEDE ELIMINAR AL CLIENTE PORQUE \n TIENE UNA CUENTA DE CREDITO A SU NOMBRE⚠️"]);
                exit();                
            }else{
                echo json_encode(["error"=>$Resultado]);
                exit();
            }
            break;
        case"ClienteRecuperar":
            $ClienteCodigo = $Datos['ClienteCodigo'];
            $Resultado = ClienteRecuperar($ClienteCodigo);
            if($Resultado===1){
                echo json_encode(["sms" => "RECUPERACIÓN EXITOSA👍"]);
                exit();
            }else{
                echo json_encode(["error" => $Resultado]);
                exit();
            }
            break;
        case"ClienteListar":
            $Resultado = ClienteListar();
            if (is_array($Resultado)) {
                echo json_encode(["sms" => $Resultado]);
                exit();
            } else {
                echo json_encode(["error" => $Resultado]);
                exit();
            }
            break;
        case"ClienteListarEliminado":
            $Resultado = ClienteListarEliminado();
            if(is_array($Resultado)){
                echo json_encode(["sms"=> $Resultado]);
                exit();
            }else{
                echo json_encode(["error" => $Resultado]);
                exit();
            }
            break;
        case"ClienteUltimoCodigo":
            $Resultado = ClienteUltimoCodigo();
            if (is_array($Resultado)) {
                echo json_encode(["sms" => $Resultado]);
                exit();
            } else {
                echo json_encode(["error", $Resultado]);
                exit();
            }
            break;
        default :
            echo json_encode(["error" => "NO SE ENCONTRO UNA ACCION EN CLIENTE.JS"]);
            exit();
            break;
    }
} else {
    echo json_encode(["error" => "No se obuvieron datos del Cliente.js"]);
    exit();
}


