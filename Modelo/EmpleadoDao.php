<?php

include __DIR__ . './Conexion.php';

//FUNCTION PARA INSERTAR UN EMPLEADO
function EmpleadoInsertar($EmpleadoCodigo, $EmpleadoNombre, $EmpleadoApellidoPaterno, $EmpleadoApellidoMaterno, $EmpleadoFechaNacimiento, $EmpleadoNumeroTelefono, $EmpleadoCorreo, $EmpleadoTipoDocumento, $EmpleadoNumeroDocumento) {
    //Traer la conexion
    global $cn;
    //Realizar la consulta
    $Consulta = "{CALL Seguridad.spEmpleadoInsertar(?,?,?,?,?,?,?,?,?)}";
    //Obtener los parametros
    $Parametros = array(
        $EmpleadoCodigo,
        $EmpleadoNombre,
        $EmpleadoApellidoPaterno,
        $EmpleadoApellidoMaterno,
        $EmpleadoFechaNacimiento,
        $EmpleadoNumeroTelefono,
        $EmpleadoCorreo,
        $EmpleadoTipoDocumento,
        $EmpleadoNumeroDocumento);
    //Preparar la consulta
    $stmt = sqlsrv_prepare($cn, $Consulta, $Parametros);
    //Validar que no halla errores al ejecutar
    if (!sqlsrv_execute($stmt)) {
        return ObtenerErroresSQL();
    } else {
        return 1;//Registro exitoso
    }
}

//FUNCTION PARA MODIFICAR UN EMPLEADO
function EmpleadoModificar($EmpleadoCodigo, $EmpleadoNombre, $EmpleadoApellidoPaterno, $EmpleadoApellidoMaterno, $EmpleadoFechaNacimiento, $EmpleadoNumeroTelefono, $EmpleadoCorreo, $EmpleadoTipoDocumento, $EmpleadoNumeroDocumento) {
    //Traer la conexion
    global $cn;
    //Realizar la consulta
    $Consulta = "{CALL Seguridad.spEmpleadoModificar(?,?,?,?,?,?,?,?,?)}";
    //Obtener los parametros
    $Parametros = array(
        $EmpleadoCodigo,
        $EmpleadoNombre,
        $EmpleadoApellidoPaterno,
        $EmpleadoApellidoMaterno,
        $EmpleadoFechaNacimiento,
        $EmpleadoNumeroTelefono,
        $EmpleadoCorreo,
        $EmpleadoTipoDocumento,
        $EmpleadoNumeroDocumento
    );
    //Preparar la consulta
    $stmt = sqlsrv_prepare($cn, $Consulta, $Parametros);
    //Validar que no halla errores al ejecutar 
    if(!sqlsrv_execute($stmt)){
        return ObtenerErroresSQL();
    }else{
        return 1;//Modificacion exitosa
    }
}

//FUNCTION PARA ELIMINAR UN EMPLEADO
function EmpleadoEliminar($EmpleadoCodigo){
    //Traer la conexion
    global $cn;
    //Realizar la consulta
    $Consulta = "{CALL Seguridad.spEmpleadoEliminar(?)}";
    //Obtener los parametros
    $Parametros = array($EmpleadoCodigo);
    //Preparar la consulta
    $stmt = sqlsrv_prepare($cn, $Consulta, $Parametros);
    //Validar que no halla errores al ejecutar la consulta
    if(!sqlsrv_execute($stmt)){
        return ObtenerErroresSQL();
    }else{
        return 1;//Eliminacion exitosa
    }    
}

//FUNCTION LISTAR EMPLEADOS NO ELIMINADOS
function EmpleadoListarActivo(){
    //Traemos la conexion
    global $cn;
    //Realizamos la consulta 
    $Consulta = "{CALL Seguridad.spEmpleadoListarActivos}";
    //Preparamos la consulta
    $stmt = sqlsrv_prepare($cn, $Consulta);
    //Validamos que no halla error al ejecutar
    if(!sqlsrv_execute($stmt)){
        return ObtenerErroresSQL();
    }
    //Array para obtener los datos
    $Empleados = [];
    while($Empleado = sqlsrv_fetch_array($stmt, SQLSRV_FETCH_ASSOC)){
        $Empleados[] = $Empleado;
    }
    //Validar que halla datos en el array
    if(is_array($Empleados)){
        return $Empleados;
    }else{
        return 0;//No hay datos
    }
}

//FUNCTION PARA LISTAR EMPLEADO ELIMINADOS
function EmpleadoListarInactivos(){
    //Traer la conexion
    global $cn;
    //Realizar la consulta
    $Consulta = "{CALL Seguridad.spEmpleadoListarInactivos}";
    //Preparar la consulta
    $stmt = sqlsrv_prepare($cn, $Consulta);
    //Validar que no halla errores al ejecutar 
    if(!sqlsrv_execute($stmt)){
        return ObtenerErroresSQL();
    }
    //Array para almacenar todos los empleado eliminados
    $Empleados = [];
    //Recorrer todos los empleados para almacenarlos
    while($Empleado = sqlsrv_fetch_array($stmt, SQLSRV_FETCH_ASSOC)){
        $Empleados[]=$Empleado;
    }
    //Validamos que halla datos el array
    if(is_array($Empleados)){
        return $Empleados;
    }
}

//FUNCTION PARA RECUPERAR EMPLEADOS ELIMINADOS
function EmpleadoRecuperar($EmpleadoCodigo){
    //Traer la conexion
    global $cn;
    //Realizar la consulta
    $Consulta = "{CALL Seguridad.spEmpleadoRecuperar(?)}";
    //Obtener los parametros
    $Parametros = array($EmpleadoCodigo);
    //Preparar la consulta
    $stmt = sqlsrv_prepare($cn, $Consulta, $Parametros);
    //Validar que no halla erros al ejecutar
    if(!sqlsrv_execute($stmt)){
        return ObtenerErroresSQL();
    }else{
        return 1;//Recuperacion exitosa 
    }
    
}

//FUNCTION FOR OBTENER ULTIMO CODIGO DE EMPLEADO REGISTRADO
function EmpleadoUltimo(){
    global $cn;
    $Consulta = "{CALL Seguridad.spEmpleadoUltimo}";
    $stmt = sqlsrv_prepare($cn, $Consulta);
    if(!sqlsrv_execute($stmt)){
        return ObtenerErroresSQL();
    }
    $EmpleadoCodigo = sqlsrv_fetch_array($stmt,SQLSRV_FETCH_ASSOC);
    if(is_array($EmpleadoCodigo)){
        return $EmpleadoCodigo;
    }
}

//FUNCTION PARA CAPTURAR ERRORES DE SQL
function ObtenerErroresSQL() {
    //Capturar cualquier error
    $Errores = sqlsrv_errors();
    //Variable para almacenar errores en orden
    $Mensaje = [];
    //Recorrer cada error
    foreach ($Errores as $Error) {
        $Mensaje[] = "Error {$Error['code']}: {$Error['message']}";
    }
    //Retornar los errores separados en texto
    return implode(" | ", $Mensaje);
}
