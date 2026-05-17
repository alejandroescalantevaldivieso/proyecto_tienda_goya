<?php
include '../Modelo/CategoriaDao.php';

// Obtener los datos enviados
$Datos = json_decode(file_get_contents("php://input"), true);

// Validar los datos y la acción
if ($Datos && isset($Datos['Accion'])) {
    $Accion = $Datos['Accion'];

    // Usar switch para realizar la acción correspondiente
    switch ($Accion) {
        case "CategoriaRegistrar":
            $CategoriaCodigo = $Datos['CategoriaCodigo'];
            $CategoriaTipo = $Datos['CategoriaTipo'];
            $CategoriaDescripcion = $Datos['CategoriaDescripcion'];
            $Resultado = CategoriaRegistrar($CategoriaCodigo, $CategoriaTipo, $CategoriaDescripcion);
            if ($Resultado === 1) {
                echo json_encode(["sms" => "REGISTRO EXITOSO 👍"]);
                exit();
            } else {
                echo json_encode(["error" => $Resultado]);
                exit();
            }
            break;
        case "CategoriaModificar":
            $CategoriaCodigo = $Datos['CategoriaCodigo'];
            $CategoriaTipo = $Datos['CategoriaTipo'];
            $CategoriaDescripcion = $Datos['CategoriaDescripcion'];
            $Resultado = CategoriaModificar($CategoriaCodigo, $CategoriaTipo, $CategoriaDescripcion);
            if ($Resultado === 1) {
                echo json_encode(["sms" => "MODIFICACIÓN EXITOSA 👍"]);
                exit();
            } else {
                echo json_encode(["error" => $Resultado]);
                exit();
            }
            break;
        case "CategoriaEliminar":
            $CategoriaCodigo = $Datos['CategoriaCodigo'];
            $Resultado = CategoriaEliminar($CategoriaCodigo);
            if ($Resultado === 1) {
                echo json_encode(["sms" => "ELIMINACIÓN EXITOSA 👍"]);
                exit();
            } else {
                echo json_encode(["error" => $Resultado]);
                exit();
            }
            break;
        case "CategoriaRecuperar":
            $CategoriaCodigo = $Datos['CategoriaCodigo'];
            $Resultado = CategoriaRecuperar($CategoriaCodigo);
            if ($Resultado === 1) {
                echo json_encode(["sms" => "RECUPERACIÓN EXITOSA 👍"]);
                exit();
            } else {
                echo json_encode(["error" => $Resultado]);
                exit();
            }
            break;
        case "CategoriaListar":
            $Resultado = CategoriaListar();
            if (is_array($Resultado)) {
                echo json_encode(["sms" => $Resultado]);
                exit();
            } else {
                echo json_encode(["error" => $Resultado]);
                exit();
            }
            break;
        case "CategoriaListarEliminado":
            $Resultado = CategoriaListarEliminado();
            if (is_array($Resultado)) {
                echo json_encode(["sms" => $Resultado]);
                exit();
            } else {
                echo json_encode(["error" => $Resultado]);
                exit();
            }
            break;
        case "CategoriaUltimoCodigo":
            $Resultado = CategoriaUltimoCodigo();
            if (is_array($Resultado)) {
                echo json_encode(["sms" => $Resultado]);
                exit();
            } else {
                echo json_encode(["error" => $Resultado]);
                exit();
            }
            break;
        default:
            echo json_encode(["error" => "NO SE ENCONTRO UNA ACCIÓN EN Categoria.js"]);
            exit();
            break;
    }
} else {
    echo json_encode(["error" => "No se obtuvieron datos desde Categoria.js"]);
    exit();
}
