<?php
include __DIR__. './Conexion.php';
//FUNCTION FOR REGISTRAR CLIENTE
function ClienteRegistrar($ClienteCodigo, $ClienteNombre, $ClienteApellidoPaterno, $ClienteApellidoMaterno, $ClienteNumeroTelefono, $ClienteFechaNacimiento, $ClienteDireccion, $ClienteTipoDocumento, $ClienteNumeroDocumento) {
    global $cn;
    $Consulta = "{CALL Seguridad.spClienteInsertar(?,?,?,?,?,?,?,?,?)}";
    $Parametros = array(
        $ClienteCodigo,
        $ClienteNombre,
        $ClienteApellidoPaterno,
        $ClienteApellidoMaterno,
        $ClienteNumeroTelefono,
        $ClienteFechaNacimiento,
        $ClienteDireccion,
        $ClienteTipoDocumento,
        $ClienteNumeroDocumento);
    $stmt = sqlsrv_prepare($cn, $Consulta, $Parametros);
    if(!sqlsrv_execute($stmt)){
        return ObtenerErroresSQL();
    }else{
        return 1;//Registro Exitoso;
    }    
}

//FUNCTION FOR MODIFICAR CLIENTE
function ClienteModificar($ClienteCodigo, $ClienteNombre, $ClienteApellidoPaterno, $ClienteApellidoMaterno, $ClienteNumeroTelefono, $ClienteFechaNacimiento, $ClienteDireccion, $ClienteTipoDocumento, $ClienteNumeroDocumento){
    global $cn;
    $Consulta = "{CALL  Seguridad.spClienteModificar(?,?,?,?,?,?,?,?,?)}";
    $Parametros = array(
        $ClienteCodigo,
        $ClienteNombre,
        $ClienteApellidoPaterno,
        $ClienteApellidoMaterno,
        $ClienteNumeroTelefono,
        $ClienteFechaNacimiento,
        $ClienteDireccion,
        $ClienteTipoDocumento,
        $ClienteNumeroDocumento);
    $stmt = sqlsrv_prepare($cn, $Consulta, $Parametros);
    if(!sqlsrv_execute($stmt)){
        return ObtenerErroresSQL();
    }else{
        return 1; //Modificación Exitosa;
    }
}

//FUNCTION FOR ELIMINAR CLIENTE
function ClienteEliminar($ClienteCodigo){
    global $cn;
    $Consulta = "{? = CALL Seguridad.spClienteEliminar(?)}";
    //Variable para capturar el valor de retorno del procedure
    $ClienteRetorno = 0;
    //Parametros para la consulta preparada
    $Parametros = array(
        array(&$ClienteRetorno,SQLSRV_PARAM_OUT),
        $ClienteCodigo
    );
    //Preparar la consutla 
    $stmt = sqlsrv_prepare($cn, $Consulta, $Parametros);
    //Obtenemos el error
    if(!sqlsrv_execute($stmt)){
        return ObtenerErroresSQL();
    }else{
        return $ClienteRetorno;//1: Se elimina   ; 2: no se elimina porque tiene cuenta de credito creada y esta activa
    }    
}
//FUNCTION FOR RECUPERAR CLIENTE
function ClienteRecuperar($ClienteCodigo){
    //Traer conexion 
    global $cn;
    $Consulta = "{CALL Seguridad.spClienteRecuperar(?)}";
    $Parametros = array($ClienteCodigo);
    $stmt = sqlsrv_prepare($cn, $Consulta, $Parametros);
    if(!sqlsrv_execute($stmt)){
        return ObtenerErroresSQL();
    }else{
        return 1; //Recuperacion exitosa 
    }
}
//FUNCTION FOR LIST CLIENTE
function ClienteListar(){
    global $cn;
    $Consulta = "{CALL Seguridad.spClienteListarActivos}";
    $stmt = sqlsrv_prepare($cn, $Consulta);
    if(!sqlsrv_execute($stmt)){
        return ObtenerErroresSQL();
    }
    $Clientes = [];
    while($Cliente = sqlsrv_fetch_array($stmt, SQLSRV_FETCH_ASSOC)){
        $Clientes[]=$Cliente;
    }
    if(is_array($Clientes)){
        return $Clientes;
    }
}
//FUNCTION FOR LIST CLIENT DELETE
function ClienteListarEliminado(){
    global $cn;
    $Consulta = "{CALL Seguridad.spClienteListarInactivos}";
    $stmt = sqlsrv_prepare($cn, $Consulta);
    if(!sqlsrv_execute($stmt)){
        return ObtenerErroresSQL();
    }
    $Clientes = [];
    while($Cliente = sqlsrv_fetch_array($stmt,SQLSRV_FETCH_ASSOC)){
        $Clientes[]=$Cliente;
    }
    if(is_array($Clientes)){
        return $Clientes;
    }
}
//FUNCTION FOR OBTENER ULTIMO CODIGO
function ClienteUltimoCodigo(){
    global $cn;
    $Consulta = "{CALL Seguridad.spClienteUltimoCodigo}";
    $stmt = sqlsrv_prepare($cn, $Consulta);
    if(!sqlsrv_execute($stmt)){
        return ObtenerErroresSQL();         
    }
    $ClienteCodigo = sqlsrv_fetch_array($stmt,SQLSRV_FETCH_ASSOC);
    if(is_array($ClienteCodigo)){
        return $ClienteCodigo;
    }
}
//FUNCTION FOR OBTENER ERRORES SQL
function ObtenerErroresSQL() {
    $Errores = sqlsrv_errors();
    $Mensaje = [];
    foreach ($Errores as $Error) {
        $Mensaje[] = "Error {$Error['code']}: {$Error['message']}";
    }
    return implode(" | ", $Mensaje);
}
