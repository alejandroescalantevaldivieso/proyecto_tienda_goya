<!DOCTYPE>
<html lang="en">
    <head>      
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>GESTIONAR CATEGORIA</title>
        <link rel="stylesheet" href="../Css/Categoria.css">
        <script src="../Js/Categoria.js"></script>
    </head>
    <body>
        <h1>GESTIONAR CATEGORIA</h1>
        <!-- PANEL DE CONTROLES -->
        <div class="PControl">
            <label>Codigo:</label>
            <input id="txtCodigoCa" type="text">
            <label>Tipo:</label>
            <input id="txtTipoCa" type="text">
            <label>Descripción:</label>
            <input id="txtDescripcionCa" type="text">
        </div>

        <!-- PANEL DE BOTONES -->
        <div class="PBoton">
            <button id="btnRegistrar"><img src="../Imagen/Icon/AgregarUsuario.png">REGISTRAR</button>
            <button id="btnCancelar"><img src="../Imagen/Icon/Cancelar.png">CANCELAR</button>
            <button id="btnModificar"><img src="../Imagen/Icon/ActualizarUsuario.png">MODIFICAR</button>
            <button id="btnEliminar"><img src="../Imagen/Icon/Eliminar.png">ELIMINAR</button>
            <button id="btnEliminados"><img src="../Imagen/Icon/listaEliminado.png">ELIMINADOS</button>
        </div>

        <!-- PANEL DE TABLAS -->
        <div class="PTablaCategoria">
            <input id="txtBuscarCategoria" placeholder="Buscar por Codigo....">
            <table id="tblCategoria" class="Tabla">
                <thead>
                    <tr>
                        <th>CODIGO</th>
                        <th>TIPO</th>
                        <th>DESCRIPCIÓN</th>                        
                    </tr>
                </thead>
                <tbody>                   
                </tbody>
            </table>
        </div>
        <div class="PTablaCategoriaEliminado">
            <h1>LISTA DE CATEGORIAS ELIMINADAS</h1>
            <input id="txtBuscarCategoriaEliminado" placeholder="Buscar Por Codigo....">
            <table id="tblCategoriaEliminado" class="Tabla">
                <thead>
                    <tr>
                        <th>CODIGO</th>
                        <th>TIPO</th>
                        <th>DESCRIPCIÓN</th>                        
                    </tr>
                </thead>
                <tbody>
                </tbody>
            </table>
        </div>
    </body>
</html>
