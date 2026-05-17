<!DOCTYPE>
<html lang="en">
    <head>      
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>GESTIONAR CLIENTE</title>
        <link rel="stylesheet" href="../Css/Cliente.css">
        <script src="../Js/Cliente.js"></script>
    </head>
    <body>
        <h1>GESTIONAR CLIENTE</h1>
        <!-- PANEL DE CONTROLES -->
        <div class="PControl">
            <label>Codigo:</label>
            <input id="txtCodigoC" type="text">
            <label>Nombre:</label>
            <input id="txtNombreC" type="text">
            <label>Apellido Paterno:</label>
            <input id="txtApellidoPaternoC" type="text">
            <label>Apellido Materno:</label>
            <input id="txtApellidoMaternoC" type="text"><br>
            <label>Telefono:</label>
            <input id="txtTelefonoC" type="number" min="1">
            <label>Fecha Nacimiento:</label>
            <input id="dtFechaNacimientoC" type="date">
            <label>Dirección:</label>
            <input id="txtDireccionC" type="email"><br>
            <label>Tipo Documento:</label>
            <select id="cbxTipoDocumentoC">
                <option value="">Seleccionar</option>
                <option value="Pasaporte">PASAPORTE</option>
                <option value="Dni">DNI</option>
            </select>    
            <label>N° Documento</label>
            <input id="txtNumeroDocumentoC" type="number" min="1" minlength="10">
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
        <div class="PTablaCliente">
            <table id="tblCliente" class="Tabla">
                <thead>
                    <tr>
                        <th>CODIGO</th>
                        <th>NOMBRE</th>
                        <th>APELLIDO PATERNO</th>
                        <th>APELLIDO MATERNO</th>
                        <th>TELEFONO</th>
                        <th>NACIMIENTO</th>
                        <th>DIRECCIÓN</th>
                        <th>T.DOCUMENTO</th>
                        <th>N°.DOCUMENTO</th>                        
                    </tr>
                </thead>
                <tbody>                   
                </tbody>
            </table>
        </div>
        <div class="PTablaClienteEliminado">
            <h1>LISTA DE CLIENTE ELIMINADOS</h1>
            <table id="tblClienteEliminado" class="Tabla">
                <thead>
                    <tr>
                        <th>CODIGO</th>
                        <th>NOMBRE</th>
                        <th>APELLIDO PATERNO</th>
                        <th>APELLIDO MATERNO</th>
                        <th>TELEFONO</th>
                        <th>NACIMIENTO</th>
                        <th>DIRECCIÓN</th>
                        <th>T.DOCUMENTO</th>
                        <th>N°.DOCUMENTO</th>                        
                    </tr>
                </thead>
                <tbody>
                </tbody>
            </table>
        </div>
    </body>
</htm>
