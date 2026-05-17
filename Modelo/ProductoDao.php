<?php
include __DIR__ . './Conexion.php';

// REGISTRAR PRODUCTO
function ProductoRegistrar($ProductoCodigo, $ProductoNombre, $ProductoPrecioUnitario, $ProductoDescripcion, $ProductoCategoriaCodigo) {
    global $cn;
    $Consulta = "{CALL Inventario.spProductoInsertar(?, ?, ?, ?, ?)}";
    $Parametros = array($ProductoCodigo, $ProductoNombre, $ProductoPrecioUnitario, $ProductoDescripcion, $ProductoCategoriaCodigo);
    $stmt = sqlsrv_prepare($cn, $Consulta, $Parametros);
    if (!sqlsrv_execute($stmt)) {
        return ObtenerErroresSQL();
    } else {
        return 1;
    }
}
// MODIFICAR PRODUCTO
function ProductoModificar($ProductoCodigo, $ProductoNombre, $ProductoPrecioUnitario, $ProductoDescripcion, $ProductoCategoriaCodigo) {
    global $cn;
    $Consulta = "{CALL Inventario.spProductoModificar(?, ?, ?, ?, ?)}";
    $Parametros = array($ProductoCodigo, $ProductoNombre, $ProductoPrecioUnitario, $ProductoDescripcion, $ProductoCategoriaCodigo);
    $stmt = sqlsrv_prepare($cn, $Consulta, $Parametros);
    if (!sqlsrv_execute($stmt)) {
        return ObtenerErroresSQL();
    } else {
        return 1;
    }
}
// ELIMINAR PRODUCTO
function ProductoEliminar($ProductoCodigo) {
    global $cn;
    $Consulta = "{?=CALL Inventario.spProductoEliminar(?)}";
    $Retorno =0;
    $Parametros = array(
        array(&$Retorno, SQLSRV_PARAM_OUT),
        $ProductoCodigo);
    $stmt = sqlsrv_prepare($cn, $Consulta, $Parametros);
    if (!sqlsrv_execute($stmt)) {
        return ObtenerErroresSQL();
    } else {
        return $Retorno;
    }
}
// RECUPERAR PRODUCTO
function ProductoRecuperar($ProductoCodigo) {
    global $cn;
    $Consulta = "{CALL Inventario.spProductoRecuperar(?)}";
    $Parametros = array($ProductoCodigo);
    $stmt = sqlsrv_prepare($cn, $Consulta, $Parametros);
    if (!sqlsrv_execute($stmt)) {
        return ObtenerErroresSQL();
    } else {
        return 1;
    }
}
// LISTAR PRODUCTOS ACTIVOS
function ProductoListar() {
    global $cn;
    $Consulta = "{CALL Inventario.spProductoListar}";
    $stmt = sqlsrv_prepare($cn, $Consulta);
    if (!sqlsrv_execute($stmt)) {
        return ObtenerErroresSQL();
    }
    $Productos = [];
    while ($Producto = sqlsrv_fetch_array($stmt, SQLSRV_FETCH_ASSOC)) {
        $Productos[] = $Producto;
    }
    if(is_array($Productos)){
        return $Productos;
    }    
}
// LISTAR PRODUCTOS ELIMINADOS
function ProductoListarEliminado() {
    global $cn;
    $Consulta = "{CALL Inventario.spProductoListarEliminado}";
    $stmt = sqlsrv_prepare($cn, $Consulta);
    if (!sqlsrv_execute($stmt)) {
        return ObtenerErroresSQL();
    }
    $Productos = [];
    while ($Producto = sqlsrv_fetch_array($stmt, SQLSRV_FETCH_ASSOC)) {
        $Productos[] = $Producto;
    }
    if(is_array($Productos)){
        return $Productos;
    }
    
}
// OBTENER ULTIMO CODIGO DE PRODUCTO
function ProductoUltimoCodigo() {
    global $cn;
    $Consulta = "{CALL Inventario.spProductoUltimoCodigo}";
    $stmt = sqlsrv_prepare($cn, $Consulta);
    if (!sqlsrv_execute($stmt)) {
        return ObtenerErroresSQL();
    }
    $ProductoCodigo = sqlsrv_fetch_array($stmt, SQLSRV_FETCH_ASSOC);
    if(is_array($ProductoCodigo)){
         return $ProductoCodigo;
    }   
}
// FUNCION PARA ERRORES
function ObtenerErroresSQL() {
    $Errores = sqlsrv_errors();
    $Mensaje = [];
    foreach ($Errores as $Error) {
        $Mensaje[] = "Error {$Error['code']}: {$Error['message']}";
    }
    return implode(" | ", $Mensaje);
}


