<?php

include __DIR__ . '/Conexion.php';

function VentaObtenerUltimoRegistro() {
    //llamo a la conexion
    global $cn;
    //hago la consulta
    $Consulta = "{CALL Venta.spVentaListar}";
    //preparo la consulta con la conexion, consulta y parametros
    $stmt = sqlsrv_prepare($cn, $Consulta);
    //Verificar si tiene errores
    if (!sqlsrv_execute($stmt)) {
        return ObtenerErroresSQL();
    }
    //Variable para almacenar todas las filas
    $Filas = [];
    //Recorrer todas las filas y almacenarlas
    while ($Fila = sqlsrv_fetch_array($stmt, SQLSRV_FETCH_ASSOC)) {
        $Filas[] = $Fila;
    }
    //Verifivamos que halla un array
    if (is_array($Filas)) {
        return $Filas;
    } else {
        Return 0;
    }
}

function VentaEliminar($VentaCodigo){
    //Traemos la conexion
    global $cn;
    //Hacemos la consulta
    $Consulta = "{CALL Venta.spVentaEliminar(?)}";
    //Parametros
    $Parametros = array($VentaCodigo);
    //Preparamos la consulta
    $stmt = sqlsrv_prepare($cn, $Consulta, $Parametros);
    //Validar que este bien preparada
    if(!$stmt){
        return ObtenerErroresSQL();
    }
    //Validar que no halla errores al ejecutar
    if(!sqlsrv_execute($stmt)){
        return ObtenerErroresSQL();
    }else{
        Return 1;//La ejecucion fue exitosa
    }
}

function VentaConsultaCliente($ClienteNumeroDocumento) {
    //Traemos la conexion
    global $cn;
    //Hacemos la consulta
    $Consulta = "{CALL Venta.spVentaConsultarCliente(?)}";
    //Crear los parametros
    $Parametros = array($ClienteNumeroDocumento);
    //Preparamos la consulta
    $stmt = sqlsrv_prepare($cn, $Consulta, $Parametros);
    if (!$stmt) {
        return ObtenerErroresSQL();
    }
    //Verificamos que al ejecutar no halla errores
    if (!sqlsrv_execute($stmt)) {
        return ObtenerErroresSQL();
    }
    //verficamos que nos devuelva filas
    $Fila = sqlsrv_fetch_array($stmt, SQLSRV_FETCH_ASSOC);
    if (is_array($Fila)) {
        return $Fila;
    } else {
        return 0; //Cliente no se encontro
    }
}

//Consultar Producto con el stock
function ProductoBuscarConStock($ProductoCodigo) {
    //traemos la conexion
    global $cn;
    //Consulta
    $Consulta = "{CALL Inventario.spProductoBuscarConStock(?)}";
    //Parametros
    $Parametros = array($ProductoCodigo);
    //Preparamos la consulta
    $stmt = sqlsrv_prepare($cn, $Consulta, $Parametros);
    //Validad que se halla preparado bien la consulta
    if (!$stmt) {
        return ObtenerErroresSQL();
    }
    //Validamos que no halla errores al ejecutar la consulta preparada
    if (!sqlsrv_execute($stmt)) {
        return ObtenerErroresSQL();
    }
    //Obtenemos la fila
    $Fila = sqlsrv_fetch_array($stmt, SQLSRV_FETCH_ASSOC);
    //Validamos que tengamos la fila
    if (is_array($Fila)) {
        return $Fila;
    } else {
        return 0; //Producto no encontrado
    }
}

function VentaInsertar($VentaCodigo, $VentaTotal, $VentaTipoPago, $VentaEstadoPago, $VentaClienteCodigo, $VentaUsuarioCodigo) {
    //Traemos la conexion
    global $cn;
    //Creamos la consulta
    $Consulta = "{CALL Venta.SpVentaInsertar(?,?,?,?,?,?)}";
    //Creamos los parametros
    $Parametros = array(
        $VentaCodigo,
        $VentaTotal,
        $VentaTipoPago,
        $VentaEstadoPago,
        $VentaClienteCodigo,
        $VentaUsuarioCodigo
    );
    //Pramaramos la consulta
    $stmt = sqlsrv_prepare($cn, $Consulta, $Parametros);
    //Verificar que este bien preparada la consulta
    if (!$stmt) {
        return ObtenerErroresSQL();
    }    
    //Validar que no halla errores
    if (!sqlsrv_execute($stmt)) {
        return ObtenerErroresSQL();
    }else{
        //Retornamos 1 si esta todo bien
    Return 1;
    }    
}

function DetalleVentaInsertar($DetalleVentaCantidad, $DetalleVentaPrecioUnitario, $DetalleVentaSubTotal, $DetalleVentaVentaCodigo, $DetalleVentaProductoCodigo) {
    //Traemos la conexion
    global $cn;
    //Realizamos la consulta
    $Consulta = "{CALL Venta.SpDetalleVentaInsertar(?,?,?,?,?)}";
    //Creamos los parametros
    $Parametros = array
        (
        $DetalleVentaCantidad,
        $DetalleVentaPrecioUnitario,
        $DetalleVentaSubTotal,
        $DetalleVentaVentaCodigo,
        $DetalleVentaProductoCodigo
    );
    //Preparamos la consulta
    $stmt = sqlsrv_prepare($cn, $Consulta, $Parametros);
    //Validar que este bien preparada
    if(!$stmt){
        return ObtenerErroresSQL();
    }
    //Validar que ejecute sin errores
    if(!sqlsrv_execute($stmt)){
        return ObtenerErroresSQL();
    }else{
        return 1;//la inserccion fue exitosa
    }    
}

function VentaHistorialCompleto(){
    //Traer la conexion
    global $cn;
    //Realizar Consulta o query
    $Consulta = "{CALL Venta.spVentaHistorialCompleto}";
    //Preparar consulta
    $stmt = sqlsrv_prepare($cn, $Consulta);
    //Verificar que este bien preparada
    if(!$stmt){
        return ObtenerErroresSQL();
    }
    //Validar que no halla errores al ejecutar
    if(!sqlsrv_execute($stmt)){
        return ObtenerErroresSQL();
    }
    //Variable de tipo array para almacenar las filas 
    $Filas = [];
    //Obtener todas las filas y agregarlo al array filas
    //Se ejecuta mientras halla filas 
    while($Fila = sqlsrv_fetch_array($stmt, SQLSRV_FETCH_ASSOC)){
        $Filas[] = $Fila;
    }
    //Validar que halla filas 
    if(is_array($Filas)){
        return $Filas;
    }else{
        return 0; //No hay filas 
    }
}





function ObtenerErroresSQL() {
    //Obtener todos los errores que pueda haber
    $Errores = sqlsrv_errors();
    //Variable para almacenar los errores
    $Mensaje = [];
    //Recorrer los errores para obtenerlos ordenadamente
    foreach ($Errores As $Error) {
        $Mensaje [] = "Error {$Error['code']}: {$Error['message']}";
    }
    //convertir el array en string separandolo con |
    return implode(" | ", $Mensaje);
}
