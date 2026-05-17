<!DOCTYPE>
<html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>GestionarUsuario</title>
        <link rel="stylesheet" href="../Css/Usuario.css">
        <script src="../Js/Usuario.js"></script>
    </head>
    <body>
        <h1>GESTIONAR USUARIOS</h1>
        <!-- PANEL PARA CONTROLES -->
        <div class="PanelControl">
            <label for="txtCodigoU">Codigo:</label>
            <input id="txtCodigoU" disabled="true">
            <label for="txtNombreU">Nombre:</label>
            <input id="txtNombreU" placeholder="Ingresa el nombre de usuario...">
            <label for="txtContraseñaU">Contraseña</label>
            <input id="txtContraseñaU" type="password" placeholder="Ingresa la contrañse"><br>
            <!-- DATOS DE EMPLEADO -->
            <label>Cod de empleado:</label>
            <input id="txtCodigoE" disabled="true">
            <label>Nombre:</label>
            <input id="txtNombreE" disabled="true">
            <label>N°.Documento:</label>
            <input id="txtNumeroDocumentoE" disabled="true"><br>
            <button id="btnBuscarEmpleado" disabled="true"><img src="../Imagen/Icon/Buscar.png">BUSCAR EMLEADO</button><br>
            <!-- DATOS DEL EMPLEADO -->
            <div class="PanelDatosEmpleado">  
                <div class="ContenidoInternoPDE">
                    <input id="txtBuscarEmpleado"> 
                    <button id="btnSeleccionar"><img src="../Imagen/Icon/Seleccionar-Usuario.png">SELECCIONAR</button>
                    <table id="tblEmpleado" class="Tabla"><!-- TABLA DE EMPLEADOS -->
                        <thead>
                            <tr>
                                <th>CODIGO</th>
                                <th>NOMBRE COMPLETO</th>
                                <th>N°.DOCUMENTO</th>                            
                            </tr> 
                        </thead>
                        <tbody>                        
                        </tbody>
                    </table>  
                </div>                                                                 
            </div>

            <label>Rol:</label>
            <select id="cbxRol">
                <option value="">Selecciona un Rol</option>                
            </select>
            <label>Codigo rol:</label>
            <input id ="txtCodigoR" disabled="true">
        </div>
        <!-- PANEL PARA BOTONES -->
        <div class="PanelBoton">
            <button id="btnRegistrar"><img src="../Imagen/Icon/AgregarUsuario.png">REGISTRAR</button>
            <button id="btnCancelar"><img src="../Imagen/Icon/Cancelar.png">CANCELAR</button>
            <button id="btnModificar"><img src="../Imagen/Icon/ActualizarUsuario.png">MODIFICAR</button>
            <button id="btnEliminar"><img src="../Imagen/Icon/EliminarUsuario.png">ELIMINAR</button>
            <button id="btnEliminados"><img src="../Imagen/Icon/Eliminados.png">ELIMINADOS</button>
        </div>
        <!-- PANEL PARA TABLAS -->
        <div class="PanelTablaUsuario"><!-- PANEL PARA TABLA USUARIO -->
            <table id="tblUsuario" class="Tabla">
                <thead>
                    <tr>
                        <th>CODIGO</th>
                        <th>NOMBRE</th>
                        <th>CONTRASEÑA</th>
                        <th>CODIGO EMPLEADO</th>
                        <th>CODIGO DE ROL</th>                       
                    </tr>
                </thead>
                <tbody>                    
                </tbody>
            </table>
        </div>
        <div class="PanelTablaUsuarioEliminado"><!-- PANEL PARA TABLA USUARIO ELIMINADO -->
            <h1>LISTA DE USUARIO ELIMINADOS</h1>
            <table id="tblUsuarioEliminado" class="Tabla">
                <thead>
                    <tr>
                        <th>CODIGO</th>
                        <th>NOMBRE</th>
                        <th>CONTRASEÑA</th>
                        <th>CODIGO EMPLEADO</th>
                        <th>CODIGO ROL</th>
                    </tr>
                </thead>
                <tbody>                    
                </tbody>
            </table>
        </div>
    </body>
</html>

