<?php

include __DIR__ . './Conexion.php';

// FUNCTION PARA REGISTRAR DETALLE DE COMPRA
function DetalleCompraInsertar($DetalleCompraCodigo, $DetalleCompraCantidad, $DetalleCompraPrecioUnitario, $DetalleCompraCompraCodigo, $DetalleCompraProductoCodigo) {
    global $cn;
    $Consulta = "{CALL Inventario.SpDetalleCompraInsertar(?,?,?,?,?)}";
    $Parametros = array(
        $DetalleCompraCodigo,
        $DetalleCompraCantidad,
        $DetalleCompraPrecioUnitario,
        $DetalleCompraCompraCodigo,
        $DetalleCompraProductoCodigo
    );
    $stmt = sqlsrv_prepare($cn, $Consulta, $Parametros);
    if (!sqlsrv_execute($stmt)) {
        return ObtenerErroresSQL();
    } else {
        return 1;
    }
}
// FUNCTION PARA OBTENER ERRORES SQL
function ObtenerErroresSQL() {
    $Errores = sqlsrv_errors();
    $Mensaje = [];
    foreach ($Errores as $Error) {
        $Mensaje[] = "Error {$Error['code']}: {$Error['message']}";
    }
    return implode(" | ", $Mensaje);
}

