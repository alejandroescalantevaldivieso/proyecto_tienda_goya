<?php
include __DIR__ . './Conexion.php';

// REGISTRAR CATEGORIA
function CategoriaRegistrar($CategoriaCodigo, $CategoriaTipo, $CategoriaDescripcion) {
    global $cn;
    $Consulta = "{CALL Inventario.spCategoriaInsertar(?, ?, ?)}";
    $Parametros = array($CategoriaCodigo, $CategoriaTipo, $CategoriaDescripcion);
    $stmt = sqlsrv_prepare($cn, $Consulta, $Parametros);
    if (!sqlsrv_execute($stmt)) {
        return ObtenerErroresSQL();
    } else {
        return 1;
    }
}
// MODIFICAR CATEGORIA
function CategoriaModificar($CategoriaCodigo, $CategoriaTipo, $CategoriaDescripcion) {
    global $cn;
    $Consulta = "{CALL Inventario.spCategoriaModificar(?, ?, ?)}";
    $Parametros = array($CategoriaCodigo, $CategoriaTipo, $CategoriaDescripcion);
    $stmt = sqlsrv_prepare($cn, $Consulta, $Parametros);
    if (!sqlsrv_execute($stmt)) {
        return ObtenerErroresSQL();
    } else {
        return 1;
    }
}
// ELIMINAR CATEGORIA
function CategoriaEliminar($CategoriaCodigo) {
    global $cn;
    $Consulta = "{CALL Inventario.spCategoriaEliminar(?)}";
    $Parametros = array($CategoriaCodigo);
    $stmt = sqlsrv_prepare($cn, $Consulta, $Parametros);
    if (!sqlsrv_execute($stmt)) {
        return ObtenerErroresSQL();
    } else {
        return 1;
    }
}
// RECUPERAR CATEGORIA
function CategoriaRecuperar($CategoriaCodigo) {
    global $cn;
    $Consulta = "{CALL Inventario.spCategoriaRecuperar(?)}";
    $Parametros = array($CategoriaCodigo);
    $stmt = sqlsrv_prepare($cn, $Consulta, $Parametros);
    if (!sqlsrv_execute($stmt)) {
        return ObtenerErroresSQL();
    } else {
        return 1;
    }
}
// LISTAR CATEGORIAS 
function CategoriaListar() {
    global $cn;
    $Consulta = "{CALL Inventario.spCategoriaListar}";
    $stmt = sqlsrv_prepare($cn, $Consulta);
    if (!sqlsrv_execute($stmt)) {
        return ObtenerErroresSQL();
    }
    $Categorias = [];
    while ($Categoria = sqlsrv_fetch_array($stmt, SQLSRV_FETCH_ASSOC)) {
        $Categorias[] = $Categoria;
    }
    return $Categorias;
}
// LISTAR CATEGORIAS ELIMINADAS
function CategoriaListarEliminado() {
    global $cn;
    $Consulta = "{CALL Inventario.spCategoriaListarEliminado}";
    $stmt = sqlsrv_prepare($cn, $Consulta);
    if (!sqlsrv_execute($stmt)) {
        return ObtenerErroresSQL();
    }
    $Categorias = [];
    while ($Categoria = sqlsrv_fetch_array($stmt, SQLSRV_FETCH_ASSOC)) {
        $Categorias[] = $Categoria;
    }
    return $Categorias;
}
// OBTENER ULTIMO CODIGO
function CategoriaUltimoCodigo() {
    global $cn;
    $Consulta = "{?=CALL Inventario.spCategoriaUltimoCodigo}";
    $CategoriaCodigoRetorno = 0;
    $Parametros = array(
        array(&$CategoriaCodigoRetorno, SQLSRV_PARAM_OUT)        
    );
    $stmt = sqlsrv_prepare($cn, $Consulta , $Parametros);
    if (!sqlsrv_execute($stmt)) {
        return ObtenerErroresSQL();
    }
    $CategoriaCodigo = sqlsrv_fetch_array($stmt, SQLSRV_FETCH_ASSOC);
    return $CategoriaCodigo;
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

