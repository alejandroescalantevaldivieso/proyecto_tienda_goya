<?php
include __DIR__ . './Conexion.php';

// REGISTRAR PROVEEDOR
function ProveedorRegistrar($ProveedorCodigo, $ProveedorRazonSocial, $ProveedorDireccion, $ProveedorTelefono) {
    global $cn;
    $Consulta = "{CALL Seguridad.spProveedorInsertar(?, ?, ?, ?)}";
    $Parametros = array($ProveedorCodigo, $ProveedorRazonSocial, $ProveedorDireccion, $ProveedorTelefono);
    $stmt = sqlsrv_prepare($cn, $Consulta, $Parametros);
    if (!sqlsrv_execute($stmt)) {
        return ObtenerErroresSQL();
    } else {
        return 1;
    }
}
// MODIFICAR PROVEEDOR
function ProveedorModificar($ProveedorCodigo, $ProveedorRazonSocial, $ProveedorDireccion, $ProveedorTelefono) {
    global $cn;
    $Consulta = "{CALL Seguridad.spProveedorModificar(?, ?, ?, ?)}";
    $Parametros = array($ProveedorCodigo, $ProveedorRazonSocial, $ProveedorDireccion, $ProveedorTelefono);
    $stmt = sqlsrv_prepare($cn, $Consulta, $Parametros);
    if (!sqlsrv_execute($stmt)) {
        return ObtenerErroresSQL();
    } else {
        return 1;
    }
}
// ELIMINAR PROVEEDOR
function ProveedorEliminar($ProveedorCodigo) {
    global $cn;
    $Consulta = "{CALL Seguridad.spProveedorEliminar(?)}";
    $Parametros = array($ProveedorCodigo);
    $stmt = sqlsrv_prepare($cn, $Consulta, $Parametros);
    if (!sqlsrv_execute($stmt)) {
        return ObtenerErroresSQL();
    } else {
        return 1;
    }
}
// RECUPERAR PROVEEDOR
function ProveedorRecuperar($ProveedorCodigo) {
    global $cn;
    $Consulta = "{CALL Seguridad.spProveedorRecuperar(?)}";
    $Parametros = array($ProveedorCodigo);
    $stmt = sqlsrv_prepare($cn, $Consulta, $Parametros);
    if (!sqlsrv_execute($stmt)) {
        return ObtenerErroresSQL();
    } else {
        return 1;
    }
}
// LISTAR PROVEEDORES ACTIVOS
function ProveedorListar() {
    global $cn;
    $Consulta = "{CALL Seguridad.spProveedorListar}";
    $stmt = sqlsrv_prepare($cn, $Consulta);
    if (!sqlsrv_execute($stmt)) {
        return ObtenerErroresSQL();
    }
    $Proveedores = [];
    while ($Proveedor = sqlsrv_fetch_array($stmt, SQLSRV_FETCH_ASSOC)) {
        $Proveedores[] = $Proveedor;
    }
    if (is_array($Proveedores)) {
        return $Proveedores;
    }
}
// LISTAR PROVEEDORES ELIMINADOS
function ProveedorListarEliminado() {
    global $cn;
    $Consulta = "{CALL Seguridad.spProveedorListarEliminados}";
    $stmt = sqlsrv_prepare($cn, $Consulta);
    if (!sqlsrv_execute($stmt)) {
        return ObtenerErroresSQL();
    }
    $Proveedores = [];
    while ($Proveedor = sqlsrv_fetch_array($stmt, SQLSRV_FETCH_ASSOC)) {
        $Proveedores[] = $Proveedor;
    }
    if (is_array($Proveedores)) {
        return $Proveedores;
    }
}
// OBTENER ULTIMO CODIGO DE PROVEEDOR
function ProveedorUltimoCodigo() {
    global $cn;
    $Consulta = "{CALL Seguridad.spProveedorUltimoCodigo}";
    $stmt = sqlsrv_prepare($cn, $Consulta);
    if (!sqlsrv_execute($stmt)) {
        return ObtenerErroresSQL();
    }
    $ProveedorCodigo = sqlsrv_fetch_array($stmt, SQLSRV_FETCH_ASSOC);
    if (is_array($ProveedorCodigo)) {
        return $ProveedorCodigo;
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

