<?php
include '../Modelo/ProductoDao.php';

// OBTENER DATOS DEL JS
$Datos = json_decode(file_get_contents("php://input"), true);

// VALIDAR ACCION
if ($Datos && isset($Datos['Accion'])) {
    $Accion = $Datos['Accion'];

    // VALIDAR ACCIONES
    switch ($Accion) {
        case "ProductoRegistrar":
            $ProductoCodigo = $Datos['ProductoCodigo'];
            $ProductoNombre = $Datos['ProductoNombre'];
            $ProductoPrecioUnitario = $Datos['ProductoPrecioUnitario'];
            $ProductoDescripcion = $Datos['ProductoDescripcion'];
            $ProductoCategoriaCodigo = $Datos['ProductoCategoriaCodigo'];
            $Resultado = ProductoRegistrar($ProductoCodigo, $ProductoNombre, $ProductoPrecioUnitario, $ProductoDescripcion, $ProductoCategoriaCodigo);
            if ($Resultado === 1) {
                echo json_encode(["sms" => "REGISTRO EXITOSO 👍"]);
                exit();
            } else {
                echo json_encode(["error" => $Resultado]);
                exit();
            }
            break;
        case "ProductoModificar":
            $ProductoCodigo = $Datos['ProductoCodigo'];
            $ProductoNombre = $Datos['ProductoNombre'];
            $ProductoPrecioUnitario = $Datos['ProductoPrecioUnitario'];
            $ProductoDescripcion = $Datos['ProductoDescripcion'];
            $ProductoCategoriaCodigo = $Datos['ProductoCategoriaCodigo'];
            $Resultado = ProductoModificar($ProductoCodigo, $ProductoNombre, $ProductoPrecioUnitario, $ProductoDescripcion, $ProductoCategoriaCodigo);
            if ($Resultado === 1) {
                echo json_encode(["sms" => "MODIFICACIÓN EXITOSA 👍"]);
                exit();
            } else {
                echo json_encode(["error" => $Resultado]);
                exit();
            }
            break;
        case "ProductoEliminar":
            $ProductoCodigo = $Datos['ProductoCodigo'];
            $Resultado = ProductoEliminar($ProductoCodigo);
            if ($Resultado === 1) {
                echo json_encode(["sms" => "ELIMINACIÓN EXITOSA 👍"]);
                exit();
            }else if ($Resultado === 0) {
                echo json_encode(["sms1" => "NO SE PUEDE ELIMINAR AUN HAY STOCK DEL PRODUCTO⚠️"]);
                exit();
            }else {
                echo json_encode(["error" => $Resultado]);
                exit();
            }
            break;
        case "ProductoRecuperar":
            $ProductoCodigo = $Datos['ProductoCodigo'];
            $Resultado = ProductoRecuperar($ProductoCodigo);
            if ($Resultado === 1) {
                echo json_encode(["sms" => "RECUPERACIÓN EXITOSA 👍"]);
                exit();
            } else {
                echo json_encode(["error" => $Resultado]);
                exit();
            }
            break;
        case "ProductoListar":
            $Resultado = ProductoListar();
            if (is_array($Resultado)) {
                echo json_encode(["sms" => $Resultado]);
                exit();
            } else {
                echo json_encode(["error" => $Resultado]);
                exit();
            }
            break;
        case "ProductoListarEliminado":
            $Resultado = ProductoListarEliminado();
            if (is_array($Resultado)) {
                echo json_encode(["sms" => $Resultado]);
                exit();
            } else {
                echo json_encode(["error" => $Resultado]);
                exit();
            }
            break;
        case "ProductoUltimoCodigo":
            $Resultado = ProductoUltimoCodigo();
            if (is_array($Resultado)) {
                echo json_encode(["sms" => $Resultado]);
                exit();
            } else {
                echo json_encode(["error" => $Resultado]);
                exit();
            }
            break;
        default:
            echo json_encode(["error" => "NO SE ENCONTRO UNA ACCIÓN EN Producto.js"]);
            exit();
            break;
    }
} else {
    echo json_encode(["error" => "NO SE OBTUVIERON DATOS DESDE Producto.js"]);
    exit();
}

