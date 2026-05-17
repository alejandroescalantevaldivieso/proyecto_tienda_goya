<?php
include '../Modelo/CreditoPagoDao.php';
$Datos = json_decode(file_get_contents("php://input"), true);

//Validar que halla datos y una accion
if ($Datos && isset($Datos['Accion'])) {
    //Obtenemos la acción
    $Accion = $Datos['Accion'];
    //switch para cada caso de la acción
    switch ($Accion) {
        case "CreditoPagoInsertar":
            $CreditoPagoMonto = $Datos['CreditoPagoMonto'];
            $CreditoPagoMetodoPago = $Datos['CreditoPagoMetodoPago'];
            $CreditoPagoObservacion = $Datos['CreditoPagoObservacion'];
            $CreditoPagoVentaCodigo = $Datos['CreditoPagoVentaCodigo'];
            //Obtenemos una respuesta de la function
            $Respuesta = CreditoPagoInsertar($CreditoPagoMonto, $CreditoPagoMetodoPago, $CreditoPagoObservacion, $CreditoPagoVentaCodigo);
            if ($Respuesta === 1) {
                echo json_encode(["sms" => "Deuda Pagada"]);
                exit();
            }else {
                echo json_encode(["error" => $Respuesta]);
                exit();
            }
            break;
        default:
            echo json_encode(["error" => "No se obtuvo una accion"]);
            exit();
            break;
    }
} else {
    echo json_encode(["error" => "No se obtuvo un json"]);
    exit();
}

