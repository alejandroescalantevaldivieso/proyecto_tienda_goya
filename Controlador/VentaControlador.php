<?php

include '../Modelo/VentaDao.php';
//Obtenemos el json
$Datos = json_decode(file_get_contents("php://input"), true);
//verificamos que obtenemos un json y tenga la accion
if ($Datos && isset($Datos['Accion'])) {
    //Obtenemos la accion
    $Accion = $Datos['Accion'];
    switch ($Accion) {
        case "UltimoRegistro":
            $Registros = VentaObtenerUltimoRegistro();
            if (is_array($Registros)) {
                $UltimoRegistro = end($Registros);
                $UltimoCodigo = $UltimoRegistro['VentaCodigo'];
                $Numero = (int) substr($UltimoCodigo, 3);
                $Siguiente = $Numero + 1;
                $CodigoNuevo = "VEN" . str_pad($Siguiente, 4, "0", STR_PAD_LEFT);
                echo json_encode(["sms" => $CodigoNuevo]);
                Exit();
            } else if ($Registros === 0) {
                echo json_encode(["sms1" => "VEN0001"]);
                Exit();
            } else {
                echo json_encode(["error" => $Registros]);
                Exit();
            }
            break;
        case "ConsultaCliente";
            //Obtenemos los datos
            $ClienteNumeroDocumento = $Datos['ClienteNumeroDocumento'];
            //Obtenemos lo que nos retorna la funcion
            $Cliente = VentaConsultaCliente($ClienteNumeroDocumento);
            //Validar que sea un array
            if (is_array($Cliente)) {
                echo json_encode(["sms" => $Cliente]);
                Exit();
            } else if ($Cliente === 0) {//Validar que no se encontro el cliente
                echo json_encode(["sms1" => "Cliente no encontrado"]);
                Exit();
            } else {//validad cualqueir otro error
                echo json_encode(["error" => $Cliente]);
                Exit();
            }
            break;
        case "ProductoBuscarConStock":
            $ProductoCodigo = $Datos['ProductoCodigo'];
            $Producto = ProductoBuscarConStock($ProductoCodigo);
            if (is_array($Producto)) {
                echo json_encode(["sms" => $Producto]);
                Exit();
            } else if ($Producto === 0) {
                echo json_encode(["sms1" => "Producto no encontrado"]);
                Exit();
            } else {
                echo json_encode(["error" => $Producto]);
                Exit();
            }
            break;
        case "VentaRegistrar":
            //Obtenemos los datos
            $VentaCodigo = $Datos['VentaCodigo'];
            $VentaTotal = $Datos['VentaTotal'];
            $VentaTipoPago = $Datos['VentaTipoPago'];
            $VentaEstadoPago = $Datos['VentaEstadoPago'];
            $VentaClienteCodigo = $Datos['VentaClienteCodigo'];
            $VentaUsuarioCodigo = $Datos['VentaUsuarioCodigo'];
            //Mandamos los datos como parametro a la consulta
            $Resultado = VentaInsertar($VentaCodigo, $VentaTotal, $VentaTipoPago, $VentaEstadoPago, $VentaClienteCodigo, $VentaUsuarioCodigo);
            If ($Resultado === 1) {
                echo json_encode(["sms" => "Venta Registrada"]);
                Exit();
            } else {
                echo json_encode(["error" => $Resultado]);
                Exit();
            }
            break;
        case "DetalleVentaInsertar":
            //Obtenemos los datos
            $DetalleVentaCantidad = $Datos['DetalleVentaCantidad'];
            $DetalleVentaPrecioUnitario = $Datos['DetalleVentaPrecioUnitario'];
            $DetalleVentaSubTotal = $Datos['DetalleVentaSubTotal'];
            $DetalleVentaVentaCodigo = $Datos['DetalleVentaVentaCodigo'];
            $DetalleVentaProductoCodigo = $Datos['DetalleVentaProductoCodigo'];
            //Enviamos los parametros a la consulta 
            //Obtenemos el resultado
            $Resultado = DetalleVentaInsertar($DetalleVentaCantidad, $DetalleVentaPrecioUnitario, $DetalleVentaSubTotal, $DetalleVentaVentaCodigo, $DetalleVentaProductoCodigo);
            if ($Resultado === 1) {
                echo json_encode(["sms" => "Registro Exitoso"]);
                exit();
            } else {
                echo json_encode(["error" => $Resultado]);
                exit();
            }
            break;
        case "VentaEliminar":
            $VentaCodigo = $Datos['VentaCodigo'];
            $Respuesta = VentaEliminar($VentaCodigo);
            if ($Respuesta === 1) {
                echo json_encode(["sms" => "Se Elimino la venta por no tener productos agregados"]);
                exit();
            } else {
                echo json_encode(["error" => $Respuesta]);
                exit();
            }
            break;
        case "VentaHistorialCompleto":
            //Obtenemos el Array con las filas
            $Filas = VentaHistorialCompleto();
            //Validar que no me retorne 0 
            if($Filas === 0){
                //No hay filas
                echo json_encode(['error' => "NO hay nada en el historial"]);
                exit();
            }else if(is_array($Filas)){
                echo json_encode(['sms' => $Filas]);
                exit();
            }else{                
                echo json_encode(['error' => $Filas]);
                exit();
            }
            break;        
        default:
            echo json_encode(["error" => "Accion invalida"]);
            Exit();
            Break;
    }
}