<!DOCTYPE>
<html lang="en">
    <head>      
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>GESTIONAR PRODUCTO</title>
        <link rel="stylesheet" href="../Css/Producto.css">
        <script src="../Js/Producto.js"></script>
    </head>
    <body>
        <h1>GESTIONAR PRODUCTO</h1>

        <!-- PANEL DE CONTROLES -->
        <div class="PControl">
            <label>Codigo:</label>
            <input id="txtCodigoP" type="text">
            <label>Nombre:</label>
            <input id="txtNombreP" type="text">
            <label>Precio Unitario:</label>
            <input id="txtPrecioUnitarioP" type="number" min="0.01" step="0.01"><br>
            <label>Descripción:</label>
            <input id="txtDescripcionP" type="text"><br>
            <label>Categoría:</label>
            <select id="cbxCategoriaP">
                <option value="">Seleccionar...</option>
            </select>
            <input id="txtCategoriaCodigoP" type="text" placeholder="Código" disabled>
        </div>

        <!-- PANEL DE BOTONES -->
        <div class="PBoton">
            <button id="btnRegistrar"><img src="../Imagen/Icon/AgregarUsuario.png">REGISTRAR</button>
            <button id="btnCancelar"><img src="../Imagen/Icon/Cancelar.png">CANCELAR</button>
            <button id="btnModificar"><img src="../Imagen/Icon/ActualizarUsuario.png">MODIFICAR</button>
            <button id="btnEliminar"><img src="../Imagen/Icon/Eliminar.png">ELIMINAR</button>
            <button id="btnEliminados"><img src="../Imagen/Icon/listaEliminado.png">ELIMINADOS</button>
        </div>

        <!-- PANEL DE TABLA PRODUCTO -->
        <div class="PTablaProducto">
            <input id="txtBuscarProducto" placeholder="Buscar por Código...">
            <table id="tblProducto" class="Tabla">
                <thead>
                    <tr>
                        <th>CODIGO</th>
                        <th>NOMBRE</th>
                        <th>PRECIO</th>
                        <th>DESCRIPCIÓN</th>
                        <th>CATEGORÍA</th>                        
                    </tr>
                </thead>
                <tbody>                   
                </tbody>
            </table>
        </div>

        <!-- PANEL DE TABLA PRODUCTO ELIMINADO -->
        <div class="PTablaProductoEliminado">
            <h1>LISTA DE PRODUCTOS ELIMINADOS</h1>
            <input id="txtBuscarProductoEliminado" placeholder="Buscar por Código...">
            <table id="tblProductoEliminado" class="Tabla">
                <thead>
                    <tr>
                        <th>CODIGO</th>
                        <th>NOMBRE</th>
                        <th>PRECIO</th>
                        <th>DESCRIPCIÓN</th>
                        <th>CATEGORÍA</th>                        
                    </tr>
                </thead>
                <tbody>                   
                </tbody>
            </table>
        </div>
    </body>
</html>
