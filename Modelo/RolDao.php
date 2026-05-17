<?php
include __DIR__.'./Conexion.php';
//FUNCTION FOR INSERTAR ROL
function RolInsertar($RolCodigo, $RolNombre, $RolDescripción){
    //Conexion
    global $cn;
    $Consulta = "{CALL Seguridad.spRolInsertar(?,?,?,)}";
    $Parametros = array($RolCodigo, $RolNombre, $RolDescripción);
    $stmt = sqlsrv_prepare($cn, $Consulta,$Parametros);
    if(!sqlsrv_execute($stmt)){
        return ObtenerErroresSQL();
    }else{
        return 1; //Registro exitoso
    }    
}

//FUCTION FOR MODIFICAR
function RolModificar($RolCodigo, $RolNombre, $RolDescripción){
    //Conexion
    global $cn;
    $Consulta = "{CALL Seguridad.spRolModificar(?,?,?)}";
    $Parametros = array ($RolCodigo, $RolNombre, $RolDescripción);
    $stmt = sqlsrv_prepare($cn, $Consulta, $Parametros);
    if(!sqlsrv_execute($stmt)){
        return ObtenerErroresSQL();
    }else{
        return 1; //Modificación exitosa
    }    
}

//FUNCTION FOR ELIMINAR ROL
function RolEliminar($RolCodigo){
    //Conexion
    global $cn;
    $Consulta = "{CALL Seguridad.spRolEliminar(?)}";
    $Parametros = array($RolCodigo);
    $stmt = sqlsrv_prepare($cn, $Consulta, $Parametros);
    if(!sqlsrv_execute($stmt)){
        return ObtenerErroresSQL();
    }else{
        return 1; //Eliminación exitosa
    }
}

//FUNCTION FOR RECUPERAR ROL
function RolRecuperar($RolCodigo){
    //Conexion
    global $cn;
    $Consulta = "{CALL Seguridad.spRolRecuperar(?)}";
    $Parametros = array($RolCodigo);
    $stmt = sqlsrv_prepare($cn, $Consulta, $Parametros);
    if(!sqlsrv_execute($stmt)){
        return ObtenerErroresSQL();
    }else{
        return 1; //Recuperación de rol exitoso
    }
    
}

//FUNCTION FOR LISTAR ROL
function RolListar(){
    //Conexion
    global $cn;
    $Consulta = "{CaLL Seguridad.spRolListarActivos}";
    $stmt = sqlsrv_prepare($cn, $Consulta);
    if(!sqlsrv_execute($stmt)){
        return ObtenerErroresSQL();
    }
    $Roles = [];
    while ($Rol = sqlsrv_fetch_array($stmt, SQLSRV_FETCH_ASSOC)) {        
        $Roles[]=$Rol;
    }
    if(is_array($Roles)){
        return $Roles;
    }
}

//FUNCTION FOR LISTA ROL ELIMINADO
function RolListarEliminado(){
    //Conexion
    global $cn;
    $Consulta = "{CALL Seguridad.spRolListarInactivos}";
    $stmt = sqlsrv_prepare($cn, $Consulta);
    if(!sqlsrv_execute($stmt)){
       return ObtenerErroresSQL(); 
    }
    $Roles =[];
    while($Rol = sqlsrv_fetch_array($stmt,SQLSRV_FETCH_ASSOC)){
        $Roles[]=$Rol;
    }
    if(is_array($Roles)){
        return $Roles;
    }
}

//FUNCTION FOR OBTENER ULTIMO CODIGO
function RolUltimoCodigo(){
    //Conexion
    global $cn;
    //Consulta
    $Consulta = "{CALL Seguridad.spRolUlltimo}";
    $stmt = sqlsrv_prepare($cn, $Consulta);
    //Validar que al ejecutar no halla errores
    if(!sqlsrv_execute($stmt)){
        return ObtenerErroresSQL();
    }
    $Codigo = sqlsrv_fetch_array($stmt, SQLSRV_FETCH_ASSOC);
    if(is_array($Codigo)){
        return $Codigo;
    }
}

//FUNCTION FOR OBTENER ERRORES SQLSERVER
function ObtenerErroresSQL(){
    $Errores = sqlsrv_errors();
    $Mensaje = [];
    foreach($Errores as $Error){
        $Mensaje[] = "Error {$Error['code']}: {$Error['message']}";
    }
    return implode(" | ", $Mensaje);
}