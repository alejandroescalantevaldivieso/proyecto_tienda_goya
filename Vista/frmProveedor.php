<!DOCTYPE>
<html lang="es">
<head>
    <meta charset="UTF-8">    
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Formulario Proveedor</title>
    <link rel="stylesheet" href="../Css/Proveedor.css">
    <script src="../Js/Proveedor.js"></script>
</head>
<body>
    <h1>GESTIÓN DE PROVEEDORES</h1>

    <!-- PANEL DE CONTROLES -->
    <div class="PControl">
        <label>CÓDIGO:</label>
        <input id="txtCodigoPr" disabled>

        <label>RAZÓN SOCIAL:</label>
        <input id="txtRazonSocialPr" type="text" maxlength="50">

        <label>DIRECCIÓN:</label>
        <input id="txtDireccionPr" type="text" maxlength="50"><br>

        <label>TELÉFONO:</label>
        <input id="txtTelefonoPr" type="text" maxlength="9">
    </div>

    <!-- PANEL DE BOTONES -->
    <div class="PBoton">
        <button id="btnRegistrar"><img src="../Imagen/Icon/AgregarUsuario.png">REGISTRAR</button>
        <button id="btnCancelar"><img src="../Imagen/Icon/Cancelar.png">CANCELAR</button>
        <button id="btnModificar"><img src="../Imagen/Icon/ActualizarUsuario.png">MODIFICAR</button>
        <button id="btnEliminar"><img src="../Imagen/Icon/eliminar.png">ELIMINAR</button>
        <button id="btnEliminados"><img src="../Imagen/Icon/listaEliminado.png">ELIMINADOS</button>
    </div>

    <!-- PANEL DE TABLA DE PROVEEDORES ACTIVOS -->
    <div class="PTablaProveedor">
        <input id="txtBuscarProveedor" placeholder="Buscar por Código....">
        <table id="tblProveedor" class="Tabla">
            <thead>
                <tr>
                    <th>CÓDIGO</th>
                    <th>RAZÓN SOCIAL</th>
                    <th>DIRECCIÓN</th>
                    <th>TELÉFONO</th>                    
                </tr>
            </thead>
            <tbody>
                <!-- Filas llenadas por JS -->
            </tbody>
        </table>
    </div>

    <!-- PANEL DE TABLA DE PROVEEDORES ELIMINADOS -->
    <div class="PTablaProveedorEliminado">
        <h1>LISTA DE PROVEEDORES ELIMINADOS</h1>
        <input id="txtBuscarProveedorEliminado" placeholder="Buscar por Código....">
        <table id="tblProveedorEliminado" class="Tabla">
            <thead>
                <tr>
                    <th>CÓDIGO</th>
                    <th>RAZÓN SOCIAL</th>
                    <th>DIRECCIÓN</th>
                    <th>TELÉFONO</th>                    
                </tr>
            </thead>
            <tbody>
                <!-- Filas llenadas por JS -->
            </tbody>
        </table>
    </div>
</body>
</html>
