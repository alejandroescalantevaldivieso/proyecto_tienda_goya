<?php
include __DIR__ .'/Conexion.php';
//FUCNTION FOR VALIDAR USUARIO EN EL LOGIN
function UsuarioValidar($UsuarioNombre , $UsuarioContraseña){   
        global $cn;
        $Consulta = "{CALL Seguridad.spUsuarioValidarLogin(?,?)}";
        $Parametros = array($UsuarioNombre, $UsuarioContraseña);
        $stmt = sqlsrv_prepare($cn, $Consulta, $Parametros);
        if(!sqlsrv_execute($stmt)){
            return ObtenerErroresSQL();
        }       
        $Fila = sqlsrv_fetch_array($stmt, SQLSRV_FETCH_ASSOC);
        if ($Fila) {
            Return $Fila;            
        }else{
            Return "Credenciales Invalidas";           
        }                          
}

//FUNCTION FOR REGISTRAR UN USUARIO
function UsuarioRegistrar($UsuarioCodigo, $UsuarioNombre, $UsuarioContraseña, $UsuarioEmpleadoCodigo, $UsuarioRolCodigo){
    //Traer la conexion
    global $cn;
    //Consulta
    $Consulta = "{CALL Seguridad.spUsuarioInsertar(?,?,?,?,?)}";
    $Parametros = array($UsuarioCodigo, $UsuarioNombre, $UsuarioContraseña, $UsuarioEmpleadoCodigo, $UsuarioRolCodigo);
    //Preparar la consulta 
    $stmt = sqlsrv_prepare($cn, $Consulta, $Parametros);
    //Validar que al ejecutar no halla errores
    if(!sqlsrv_execute($stmt)){
        return ObtenerErroresSQL();
    }else{
        return 1;//Registro exitoso
    }    
}

//FUNCTION FOR MODIFICAR UN USUARIO
function UsuarioModificar($UsuarioCodigo, $UsuarioNombre, $UsuarioContraseña, $UsuarioEmpleadoCodigo, $UsuarioRolCodigo){
    //Traer la conexion
    global $cn;
    //Consulta
    $Consulta = "{CALL Seguridad.spUsuarioModificar(?,?,?,?,?)}";
    //Parametros
    $Parametros = array ($UsuarioCodigo, $UsuarioNombre, $UsuarioContraseña, $UsuarioEmpleadoCodigo, $UsuarioRolCodigo);
    //Preparar consulta
    $stmt = sqlsrv_prepare($cn, $Consulta, $Parametros);
    //Validar que no se obtenga errores
    if(!sqlsrv_execute($stmt)){
        return ObtenerErroresSQL();
    }else{
        return 1;//Modificacion exitosa
    }        
}

//FUNCTION FOR ELIMINAR UN USUARIO
function UsuarioEliminar($UsuarioCodigo){
    //Traer la conexion
    global $cn;
    //Consulta
    $Consulta = "{CALL Seguridad.spUsuarioEliminar(?)}";
    //Parametros
    $Parametros = array ($UsuarioCodigo);
    //Preparar consulta 
    $stmt = sqlsrv_prepare($cn, $Consulta, $Parametros);
    //Obtener  cualquier error
    if(!sqlsrv_execute($stmt)){
        return ObtenerErroresSQL();
    }else{
        return 1; //Eliminacion exitosa
    }
}

//FUNCTION FOR RECUPERAR USUARIO
function UsuarioRecuperar($UsuarioCodigo){
    //Traer la conexion
    global $cn;
    //Consulta
    $Consulta = "{CALL Seguridad.spUsuarioRecuperar(?)}";
    //Parametros 
    $Parametros = array($UsuarioCodigo);
    //Preparara consulta
    $stmt = sqlsrv_prepare($cn, $Consulta, $Parametros);
    //Obtener errores al ejecutar
    if(!sqlsrv_execute($stmt)){
        return ObtenerErroresSQL();
    }else{
        return 1;//Recuperacion exitosa
    }    
}

//FUNCTION FOR LISTAR USUARIOS
function UsuarioListar(){
    //Traer la conexion 
    global $cn;
    //Consulta 
    $Consulta = "{CALL Seguridad.spUsuarioListarActivos}";
    //Preparar la consulta sin parametros
    $stmt = sqlsrv_prepare($cn, $Consulta);
    //Obtener cualquier error
    if(!sqlsrv_execute($stmt)){
        return ObtenerErroresSQL();
    }
    //Array para capturar todas la filas con usuarios
    $Usuarios = [];
    //Recorrer todos lo usuarios para obtener un array asociativo
    while($Usuario = sqlsrv_fetch_array($stmt, SQLSRV_FETCH_ASSOC)){
        $Usuarios[] = $Usuario;
    }
    //Validamos que se obtenga un array
    if(is_array($Usuarios)){
        return $Usuarios;
    }
}

//FUNCTION FOR LISTAR USUARIOS ELIMINADOS
function UsuarioListarEliminado(){
    //Traer la conexion
    global $cn;
    //Consulta
    $Consulta = "{CALL Seguridad.spUsuarioListarInactivos}";
    //Preparar consulta
    $stmt = sqlsrv_prepare($cn, $Consulta);
    //Obtener errores al ejecutar la consulta preparada
    if(!sqlsrv_execute($stmt)){
        return ObtenerErroresSQL();
    }
    //Array para obtener los datos 
    $Usuarios =[];
    //Recorrer para obtener los datos de manera asociativa
    while($Usuario = sqlsrv_fetch_array($stmt, SQLSRV_FETCH_ASSOC)){
        $Usuarios[] = $Usuario;
    }
    //Validar que sea un array
    if(is_array($Usuarios)){
        return $Usuarios;
    }
}

//FUNCTION FOR OBTENER ULTIMO CODIGO DE USUARIO REGISTRADO
function UsuarioUltimoCodigo(){
    //Traer Conexion
    global $cn;
    //Consulta
    $Consulta = "{CALL Seguridad.spUsuarioUltimoCodigo}";
    //Preparar consulta 
    $stmt = sqlsrv_prepare($cn, $Consulta);
    //Obtener errores al ejecutar
    if(!sqlsrv_execute($stmt)){
        return ObtenerErroresSQL();
    }
    //array para el codigo
    $UsuarioCodigo = sqlsrv_fetch_array($stmt,SQLSRV_FETCH_ASSOC);
    if(is_array($UsuarioCodigo)){
        return $UsuarioCodigo;
    }
}

//FUNCTION FOR OBTERNER ERRORES
function ObtenerErroresSQL(){
    $Errores = sqlsrv_errors();
    if ($Errores) {
        $mensaje = [];
        foreach ($Errores as $Error) {
            $mensaje [] = "Error {$Error['code']}: {$Error['message']}";           
        }
        return implode(" | ", $mensaje);
    }
    return "Error Desconocido al ejecutar la consulta";
}

