<!DOCTYPE>
<html lang="en">
    <head> 
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>GESTIONAR EMPLEADO</title>
        <link rel="stylesheet" href="../Css/Empleado.css">
        <script src="../Js/Empleado.js"></script>
    </head>
    <body>  
        <h1>GESTIONAR EMPLEADOS</h1>
        <!-- PANEL PARA DATOS DEL EMPLEADO -->
        <div class="PDatosEmpleado">
            <label for="txtCodigoE">Codigo</label>
            <input id="txtCodigoE" type="text" placeholder="Ingresa el codigo...." disabled="true">

            <label for="txtNombreE">Nombre</label>
            <input id="txtNombreE" type="text" placeholder="Ingresa el nombre...." disabled="true">

            <label for="txtApellidoPaternoE">Apellido Paterno</label>
            <input id="txtApellidoPaternoE" type="text" placeholder="Ingresa el primer apellido...." disabled="true"><br>

            <label for="txtApellidoMaternoE">Apellido Materno</label>
            <input id="txtApellidoMaternoE" type="text" placeholder="Ingresa el segundo apellido...." disabled="true">

            <label for="dtFechaNacimientoE">Fecha Nacimiento</label>
            <input id="dtFechaNacimientoE" type="date" disabled="true">

            <label for="txtTelefonoE">Telefono</label>
            <input id="txtTelefonoE" type="number" min="1" placeholder="Ingresa en telefono...." disabled="true"><br>

            <label>Correo</label>
            <input id="txtCorreo" type="email" placeholder="Ingresa el correo" disabled="true">

            <label>Tipo Documento</label>
            <select id="cbxTipoDocumento" disabled="true">
                <option value="">Selecciona</option>
                <option value="Dni">DNI</option>
                <option value="Pasaporte">PASAPORTE</option>
            </select>

            <label>N° Documento</label>
            <input id="txtNumeroDocumento" type="number" min="1" placeholder="Ingresa en N° de documento" disabled="true">
        </div>
        <!-- PANEL PARA BOTONES -->
        <div class="PBoton">
            <button id="btnRegistrar" onclick="EmpleadoInsertar()" ><img src="../Imagen/Icon/AgregarUsuario.png">REGISTRAR</button>
            <button id="btnCancelar" onclick="EmpleadoCancelar()" disabled="true"><img src="../Imagen/Icon/Cancelar.png">CANCELAR</button>
            <button id="btnModificar" onclick="EmpleadoModificar()"><img src="../Imagen/Icon/ActualizarUsuario.png">MODIFICAR</button>
            <button id="btnEliminar" onclick="EmpleadoEliminar()"><img src="../Imagen/Icon/EliminarUsuario.png">ELIMINAR</button>
            <button id="btnEliminados" onclick="EmpleadoRecuperar()"><img src="../Imagen/Icon/Eliminados.png">ELIMINADOS</button>
        </div>
        <!-- PANEL PARA TABLAS -->        
        <div class="PTablaEmpleado">            
            <input id="txtBuscarEmpleado" type="text" placeholder="Ingresa nombre del empleado...">
            <button id="btnBuscarEmpleado"><img src="../Imagen/Icon/Buscar.png"></button>           
            <table id="tblEmpleado" class="Tabla">
                <thead>
                    <tr>
                        <th>CODIGO</th>
                        <th>NOMBRE</th>
                        <th>APELLIDO PARTERNO</th>
                        <th>APELLIDO MATERNO</th>
                        <th>NACIMIENTO</th>
                        <th>TELEFONO</th>
                        <th>CORREO</th>
                        <th>T. DOCUMENTO</th>
                        <th>N° DOCUMENTO</th>
                    </tr>
                </thead>                
                <tbody>                                      
                </tbody>
            </table>
        </div>
        <div class="PTablaEmpleadoEliminado">
            <h1>LISTA DE EMPLEADOS ELIMINADOS</h1><br>
            <input id="txtBuscarEmpleadoEliminado" type="text" placeholder="Ingresa nombre del empleado...">
            <button id="btnBuscarEmpleadoEliminado"><img src="../Imagen/Icon/Buscar.png"></button> 
            <table id="tblEmpleadoEliminado" class="Tabla">
                <thead>
                    <tr>
                        <th>CODIGO</th>
                        <th>NOMBRE</th>
                        <th>APELLIDO PARTERNO</th>
                        <th>APELLIDO MATERNO</th>
                        <th>NACIMIENTO</th>
                        <th>TELEFONO</th>
                        <th>CORREO</th>
                        <th>T. DOCUMENTO</th>
                        <th>N° DOCUMENTO</th>
                    </tr>
                </thead>
                <tbody>                     
                </tbody>
            </table>
        </div>
        <!-- JAVASCRIPT -->
        <script>
            OcultarTabla(false, true);
            EmpleadoListarActivo(); 
            EmpleadoListarInactivos();
        </script>
    </body>
</html>

