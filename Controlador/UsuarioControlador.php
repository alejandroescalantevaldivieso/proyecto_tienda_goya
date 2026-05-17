<?php

include '../Modelo/UsuarioDao.php';
session_start();
$Datos = json_decode(file_get_contents("php://input"), true); //obtenemos el json 

if ($Datos && isset($Datos["Accion"])) {
    $Accion = $Datos["Accion"]; //obtenemos la accion 
    switch ($Accion) {
        Case "Iniciar":
            //Obtenemos los datos del json
            $UsuarioNombre = $Datos["UsuarioNombre"];
            $UsuarioContraseña = $Datos["UsuarioContraseña"];
            
            //Ejecutamos la funcion con los parametros para obtener los datos
            $Usuario = UsuarioValidar($UsuarioNombre, $UsuarioContraseña);

            //Validamos que obtuvimos un usuario
            if (is_array($Usuario)) {
                $_SESSION['UsuarioCodigo'] = $Usuario['UsuarioCodigo'];
                $_SESSION['UsuarioNombre'] = $Usuario['UsuarioNombre'];
                $_SESSION['UsuarioRolNombre'] = $Usuario['RolNombre'];
                $sms = "Bienvenido al sistema";
                echo json_encode(["sms" => $sms]);
                Exit();
                break;
            } else {
                echo json_encode(["error" => $Usuario]);
                Exit();
                break;
            }
            break;
        case "UsuarioListar":
            $Resultado = UsuarioListar();
            if (is_array($Resultado)) {
                echo json_encode(["sms" => $Resultado]);
                exit();
            } else {
                echo json_encode(["error" => $Resultado]);
                exit();
            }
            break;
        case"UsuarioUltimoCodigo":
            $Resultado = UsuarioUltimoCodigo();
            if (is_array($Resultado)) {
                echo json_encode(["sms" => $Resultado]);
                exit();
            } else {
                echo json_encode(["error" => $Resultado]);
                exit();
            }
            break;
        case"UsuarioRegistrar":
            $UsuarioCodigo = $Datos['UsuarioCodigo'];
            $UsuarioNombre = $Datos['UsuarioNombre'];
            $UsuarioContraseña = $Datos['UsuarioContraseña'];
            $UsuarioEmpleadoCodigo = $Datos['UsuarioEmpleadoCodigo'];
            $UsuarioRolCodigo = $Datos['UsuarioRolCodigo'];
            $Resultado = UsuarioRegistrar($UsuarioCodigo, $UsuarioNombre, $UsuarioContraseña, $UsuarioEmpleadoCodigo, $UsuarioRolCodigo);
            if ($Resultado === 1) {
                echo json_encode(["sms" => "Registro exitoso 👍️"]);
                exit();
            } else {
                echo json_encode(["error" => $Resultado]);
                exit();
            }
            break;
        case"UsuarioModificar";
            $UsuarioCodigo = $Datos['UsuarioCodigo'];
            $UsuarioNombre = $Datos['UsuarioNombre'];
            $UsuarioContraseña = $Datos['UsuarioContraseña'];
            $UsuarioEmpleadoCodigo = $Datos['UsuarioEmpleadoCodigo'];
            $UsuarioRolCodigo = $Datos['UsuarioRolCodigo'];
            $Resultado = UsuarioModificar($UsuarioCodigo, $UsuarioNombre, $UsuarioContraseña, $UsuarioEmpleadoCodigo, $UsuarioRolCodigo);
            if ($Resultado === 1) {
                echo json_encode(["sms" => "Modificacion Exitosa 👍"]);
                exit();
            } else {
                echo json_encode(["error" => $Resultado]);
                exit();
            }
            break;
        case"UsuarioEliminar":
            $UsuarioCodigo = $Datos['UsuarioCodigo'];
            $Resultado = UsuarioEliminar($UsuarioCodigo);
            if ($Resultado === 1) {
                echo json_encode(["sms" => "Eliminación Exitosa 👍"]);
                exit();
            } else {
                echo json_encode(["error" => $Resultado]);
                exit();
            }
            break;
        case"UsuarioListarEliminado":
            $Resultado = UsuarioListarEliminado();
            if (is_array($Resultado)) {
                echo json_encode(["sms" => $Resultado]);
                exit();
            } else {
                echo json_encode(["error" => $Resultado]);
                exit();
            }
            break;
        case"UsuarioRecuperar":
            $UsuarioCodigo = $Datos['UsuarioCodigo'];
            $Resultado = UsuarioRecuperar($UsuarioCodigo);
            if($Resultado===1){
                echo json_encode(["sms" => "Recuperarción Exitosa 👍"]);
                exit();
            }else{
                echo json_encode(["error" => $Resultado]);
                exit();
            }
            break;
        default :
            echo json_encode(["error" => "Accion no valida"]);
            exit();
            break;
    }
}

