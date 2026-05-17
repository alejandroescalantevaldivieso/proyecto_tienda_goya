<?php

include __DIR__ . './Conexion.php';
// FUNCTION PARA REGISTRAR COMPRA
function CompraRegistrar($CompraCodigo, $CompraTotal, $CompraProveedorCodigo, $CompraUsuarioCodigo) {
    global $cn;
    $Consulta = "{CALL Inventario.SpCompraInsertar(?,?,?,?)}";
    $Parametros = array(
        $CompraCodigo,
        $CompraTotal,
        $CompraProveedorCodigo,
        $CompraUsuarioCodigo        
    );
    $stmt = sqlsrv_prepare($cn, $Consulta, $Parametros);
    if (!sqlsrv_execute($stmt)) {
        return ObtenerErroresSQL();
    } else {
        return 1;
    }
}

// FUNCTION PARA OBTENER ÚLTIMO CÓDIGO DE COMPRA
function CompraUltimoCodigo() {
    global $cn;
    $Consulta = "{CALL Inventario.SpCompraUltimoCodigo}";
    $stmt = sqlsrv_prepare($cn, $Consulta);
    if (!sqlsrv_execute($stmt)) {
        return ObtenerErroresSQL();
    }
    $Resultado = sqlsrv_fetch_array($stmt, SQLSRV_FETCH_ASSOC);
    if (is_array($Resultado)) {
        return $Resultado;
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

