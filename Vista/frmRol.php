<!DOCTYPE>
<html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>GESTIONAR ROL</title>
        <link rel="stylesheet" href="../Css/Rol.css">
        <script src="../Js/Rol.js"></script>
    </head>
    <body>
        <h1>GESTIONAR ROLES</h1>
        <!-- CONTROLES -->
        <div class="PanelControlRolGeneral">
            <label>Codigo:</label>
            <input id="txtCodigo" placeholder="Ingresa un codigo..." disabled="true">
            <label>Nombre:</label>
            <input id="txtNombre" placeholder="Ingresa un nombre..." disabled="true"><br>
            <label>Descripción:</label><br>
            <textarea id="txaDescripcion" placeholder="Ingresa una descripción" disabled="true"></textarea>
        </div>
        <!-- BOTONES -->
        <div class="PanelBotonRolGeneral">
            <button id="btnRegistrar"><img src="../Imagen/Icon/agregar.png">REGISTRAR</button>
            <button id="btnCancelar" disabled="true"><img src="../Imagen/Icon/Cancelar.png">CANCELAR</button>
            <button id="btnModificar"><img src="../Imagen/Icon/actualizar (1).png">MODIFICAR</button>
            <button id="btnEliminar"><img src="../Imagen/Icon/Eliminar.png">ELIMINAR</button>
            <button id="btnEliminados"><img src="../Imagen/Icon/listaEliminado.png">ELIMINADOS</button>
        </div>
        <!-- TABLAS -->        
            <!-- PANEL PARA TABLA DE ROL -->
            <div id="PtblRol" class="PanelTablaRol">
                <table id="tblRol" class="TablaRol">
                    <thead>
                        <tr>
                            <th>CODIGO DE ROL</th>
                            <th>NOMBRE DE ROL</th>
                            <th>DESCRIPCIÓN DE ROL</th>
                        </tr>
                    </thead>
                    <tbody>                        
                    </tbody>
                </table>
            </div>
            <!-- PANEL PARA TABLA DE ROLES ELIMINADOS -->
            <div id="PtblRolEliminado" class="PanelTablaRolEliminado">
                <h2>LISTA DE ROLES ELIMINADOS</h2>
                <table id="tblRolEliminado" class="TablaRol">
                    <thead>
                        <tr>
                            <th>CODIGO DE ROL</th>
                            <th>NOMBRE DE ROL</th>
                            <th>DESCRIPCIÓN DE ROL</th>
                        </tr>
                    </thead>
                    <tbody>
                    </tbody>
                </table>
            </div> 
            <!-- JAVASCRIPT -->
            <script>
            RolListar(); 
            RolListarEliminado();
            OcultarTabla(false,true);
            </script>
    </body>
</html>
