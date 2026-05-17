<?php

include '../Modelo/DetalleCompraDao.php';

//Obtener el json 
$Datos = json_decode(file_get_contents("php://input"), true);

//Validamos que haya datos y una acción
if ($Datos && isset($Datos['Accion'])) {
    $Accion = $Datos['Accion'];
    switch ($Accion) {
        case "DetalleCompraInsertar":
            $DetalleCompraCodigo = $Datos['DetalleCompraCodigo'];
            $DetalleCompraCantidad = $Datos['DetalleCompraCantidad'];
            $DetalleCompraPrecioUnitario = $Datos['DetalleCompraPrecioUnitario'];
            $DetalleCompraCompraCodigo = $Datos['DetalleCompraCompraCodigo'];
            $DetalleCompraProductoCodigo = $Datos['DetalleCompraProductoCodigo'];

            $Respuesta = DetalleCompraInsertar(
                $DetalleCompraCodigo,
                $DetalleCompraCantidad,
                $DetalleCompraPrecioUnitario,
                $DetalleCompraCompraCodigo,
                $DetalleCompraProductoCodigo
            );

            if ($Respuesta === 1) {
                echo json_encode(["sms" => "Detalle registrado correctamente 👍"]);
                exit();
            } else {
                echo json_encode(["error" => $Respuesta]);
                exit();
            }
            break;
        default:
            echo json_encode(["error" => "Acción no válida"]);
            exit();
            break;
    }
} else {
    echo json_encode(["error" => "No se enviaron datos"]);
    exit();
}

