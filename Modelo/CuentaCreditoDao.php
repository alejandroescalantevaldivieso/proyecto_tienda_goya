<?php

include __DIR__ . '/Conexion.php';

// FUNCTION FOR INSERTAR CUENTA CREDITO
function CuentaCreditoInsertar($CuentaCreditoCodigo, $CuentaCreditoLimite, $CuentaCreditoClienteCodigo) {
    global $cn;
    $Consulta = "{?=CALL Venta.spCuentaCreditoInsertar(?, ?, ?)}";
    $CuentaCreditoRetorno = 0;
    $Parametros = array(
        array(&$CuentaCreditoRetorno, SQLSRV_PARAM_OUT),
        $CuentaCreditoCodigo, $CuentaCreditoLimite, $CuentaCreditoClienteCodigo);
    $stmt = sqlsrv_prepare($cn, $Consulta, $Parametros);
    if (!sqlsrv_execute($stmt)) {
        return ObtenerErroresSQL();
    }
    return $CuentaCreditoRetorno; //1:Registro Exitoso ; 0:El Cliente no esta activo
}
// FUNCTION FOR MODIFICAR CUENTA CREDITO
function CuentaCreditoModificar($CuentaCreditoCodigo, $CuentaCreditoLimite, $CuentaCreditoSaldoDisponible, $CuentaCreditoClienteCodigo) {
    global $cn;
    $Consulta = "{?=CALL Venta.spCuentaCreditoModificar(?, ?,?,?)}";
    $CuentaCreditoRetorno = 0;
    $Parametros = array(
        array(&$CuentaCreditoRetorno, SQLSRV_PARAM_OUT),
        $CuentaCreditoCodigo, $CuentaCreditoLimite,
        $CuentaCreditoSaldoDisponible, $CuentaCreditoClienteCodigo);
    $stmt = sqlsrv_prepare($cn, $Consulta, $Parametros);
    if (!sqlsrv_execute($stmt)) {
        return ObtenerErroresSQL();
    }
    return $CuentaCreditoRetorno; //1:Modificacion exitosa ; 0:El cliente no esta activo ; -1: el limite es inferior al antiguo monto
}
// FUNCTION FOR ELIMINAR CUENTA CREDITO
function CuentaCreditoEliminar($CuentaCreditoCodigo, $CuentaCreditoClienteCodigo) {
    global $cn;
    $Consulta = "{? = CALL Venta.spCuentaCreditoEliminar(?,?)}";
    $CuentaCreditoRetorno = 0;
    $Parametros = array(
        array(&$CuentaCreditoRetorno, SQLSRV_PARAM_OUT),
        $CuentaCreditoCodigo,$CuentaCreditoClienteCodigo);
    $stmt = sqlsrv_prepare($cn, $Consulta, $Parametros);
    if (!sqlsrv_execute($stmt)) {
        return ObtenerErroresSQL();
    }
    return $CuentaCreditoRetorno;//1:Eliminacion exitosa ; -1:Cliente con deuda ; 0:El cliente no esta activo
}
// FUNCTION FOR RECUPERAR CUENTA CREDITO
function CuentaCreditoRecuperar($CuentaCreditoCodigo) {
    global $cn;
    $Consulta = "{CALL Venta.spCuentaCreditoRecuperar(?)}";
    $Parametros = array($CuentaCreditoCodigo);
    $stmt = sqlsrv_prepare($cn, $Consulta, $Parametros);
    if (!sqlsrv_execute($stmt)) {
        return ObtenerErroresSQL();
    }
    return 1;
}
// FUNCTION LISTAR CUENTA CREDITO
function CuentaCreditoListar() {
    global $cn;
    $Consulta = "{CALL Venta.spCuentaCreditoListar}";
    $stmt = sqlsrv_prepare($cn, $Consulta);
    if (!sqlsrv_execute($stmt)) {
        return ObtenerErroresSQL();
    }
    $CuentasCreditos = [];
    while ($CuentaCredito = sqlsrv_fetch_array($stmt, SQLSRV_FETCH_ASSOC)) {
        $CuentasCreditos[] = $CuentaCredito;
    }
    if(is_array($CuentasCreditos)){
        return $CuentasCreditos;
    }    
}
// FUNCTION LISTAR ELIMINADOS
function CuentaCreditoListarEliminados() {
    global $cn;
    $Consulta = "{CALL Venta.spCuentaCreditoListarEliminados}";
    $stmt = sqlsrv_prepare($cn, $Consulta);
    if (!sqlsrv_execute($stmt)) {
        return ObtenerErroresSQL();
    }
    $CuentasCreditos = [];
    while ($CuentaCredito = sqlsrv_fetch_array($stmt, SQLSRV_FETCH_ASSOC)) {
        $CuentasCreditos[] = $CuentaCredito;
    }
    if(is_array($CuentasCreditos)){
        return $CuentasCreditos;
    }
}
// OBTENER ULTIMO CODIGO
function CuentaCreditoUltimoCodigo() {
    global $cn;
    $Consulta = "{CALL Venta.spCuentaCreditoUltimoCodigo}";
    $stmt = sqlsrv_prepare($cn, $Consulta);
    if (!sqlsrv_execute($stmt)) {
        return ObtenerErroresSQL();
    }
    $CuentaCreditoCodigo = sqlsrv_fetch_array($stmt, SQLSRV_FETCH_ASSOC);
    if(is_array($CuentaCreditoCodigo)){
        return $CuentaCreditoCodigo;
    }
}


//FUNCIÓN PARA MOSTRAR LAS CUENTAS POR COBRAR
function CuentaCreditoPorCobrar() {
    //Traemos la conexion
    global $cn;
    //Consulta
    $Consulta = "{CALL Venta.spCuentaCreditoPorCobrar}";
    //Preparamos la consulta
    $stmt = sqlsrv_prepare($cn, $Consulta);
    //Validar que se ejecute sin errores
    if (!sqlsrv_execute($stmt)) {
        return ObtenerErroresSQL();
    }
    //Array para almacenar las filas
    $Filas = [];
    //Recorremos cada fila y la almacenamos 
    while ($Fila = sqlsrv_fetch_array($stmt, SQLSRV_FETCH_ASSOC)) {
        $Filas[] = $Fila;
    }
    //Validar que halla filas 
    If (is_array($Filas)) {
        return $Filas;
    } else {
        Return 0; //No hay Datos
    }
}
//FUNCIÓN PARA OBTENER TODAS LA COMPRAS DEL CLIENTE
function ListarComprasCliente($ClienteCodigo) {
    //Traemos la conexion
    global $cn;
    //Consulta
    $Consulta = "{CALL Venta.spVentaListarComprasCliente(?)}";
    //Parametros
    $Parametros = array($ClienteCodigo);
    //Preparamos la consulta
    $stmt = sqlsrv_prepare($cn, $Consulta, $Parametros);
    //Validamos que al ejecutar no halla errores
    if (!sqlsrv_execute($stmt)) {
        return ObtenerErroresSQL();
    }
    //Array para almacenar Filas
    $Filas = [];
    //Recorrer todas filas obtenidas para almacenarlas
    while ($Fila = sqlsrv_fetch_array($stmt, SQLSRV_FETCH_ASSOC)) {
        $Filas[] = $Fila;
    }
    //Validamos que el array tengo filas
    if (is_array($Filas)) {
        return $Filas;
    } else {
        return 0; //No hay datos
    }
}
//FUNCIÓN PARA OBTENER CUALQUIER ERROR DE SQLSERVER
function ObtenerErroresSQL() {
    //Obtenemos los errores
    $Errores = sqlsrv_errors();
    //Array para almacenar los errores ordenados
    $Mensaje = [];
    //Recorremos los errores y los almacenamos en el array
    foreach ($Errores as $Error) {
        $Mensaje[] = "Error {$Error['code']}: {$Error['message']}";
    }
    //retornar lo errores como string separadas
    return implode(" | ", $Mensaje);
}
