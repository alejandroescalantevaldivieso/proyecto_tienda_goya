<?php

include __DIR__. './Conexion.php';

//FUNCIÓN PARA REGISTRAR UN PAGO A LA CUENTA DE CREDITO
function CreditoPagoInsertar($CreditoPagoMonto, $CreditoPagoMetodoPago, $CreditoPagoObservacion, $CreditoPagoVentaCodigo) {
    //Traemos la conexion
    global $cn;
    //Consulta
    $Consulta = "{CALL Venta.spCreditoPagoInsertar(?,?,?,?)}";
    
    //Parametros
    $Parametros = [
        [$CreditoPagoMonto, SQLSRV_PARAM_IN],
        [$CreditoPagoMetodoPago, SQLSRV_PARAM_IN],
        [$CreditoPagoObservacion, SQLSRV_PARAM_IN],
        [$CreditoPagoVentaCodigo, SQLSRV_PARAM_IN]        
    ];
    //Preparamos la consulta
    $stmt = sqlsrv_prepare($cn, $Consulta, $Parametros);
    //Validamos que al ejecutar no halla errores
    if(!sqlsrv_execute($stmt)){
        return ObtenerErroresSQL();
    }else{
        return 1;
    }
    
    
       
}

//FUNCIÓN PARA OBTENER CUALQUIER ERROR EN SQL SEVER
function ObtenerErroresSQL() {
    //Obtenemos los errores
    $Errores = sqlsrv_errors();
    //Array para almacenarlos
    $Mensaje = [];
    //Recorremos todos los errores y lo almacenamos
    foreach ($Errores as $Error) {
        $Mensaje[] = "Error {$Error['code']}: {$Error['message']}";
    }
    //Retornamos el array en text
    return implode(" | ", $Mensaje);
}
