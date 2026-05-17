<!DOCTYPE>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Gestionar Cuenta Credito</title>
    <link rel="stylesheet" href="../Css/CuentaCredito.css">
    <script src="../Js/CuentaCredito.js"></script>
</head>
<body>
    <h1>GESTIONAR CUENTAS DE CREDITO</h1>

    <!-- PANEL DE CONTROLES -->
    <div class="PanelControl">
        <label>Codigo:</label>
        <input id="txtCodigoCC">
        <label>Limite:</label>
        <input id="txtLimiteCC" type="number" min="1" placeholder="Ingrese el limite de credito...">
        <label>Saldo Disponible:</label>
        <input id="txtSaldoDisponibleCC"><br>

        <!-- CLIENTE -->
        <label>Cod. Cliente:</label>
        <input id="txtCodigoC">
        <label>Nombre:</label>
        <input id="txtNombreC">
        <label>Documento:</label>
        <input id="txtNumeroDocumentoC"><br>
        <button id="btnBuscarCliente" ><img src="../Imagen/Icon/Buscar.png">BUSCAR CLIENTE</button><br>

        <!-- DIV FLOTANTE CLIENTE -->
        <div class="PanelDatosClienteOcultar">
            <div class="ContenidoInternoPDC">
                <input id="txtBuscarCliente" placeholder="Buscar cliente...">
                <button id="btnSeleccionarCliente"><img src="../Imagen/Icon/Seleccionar-Usuario.png">SELECCIONAR</button>
                <table id="tblCliente" class="Tabla">
                    <thead>
                        <tr>
                            <th>CODIGO</th>
                            <th>NOMBRE COMPLETO</th>
                            <th>TIPO DOCUMENTO</th>
                            <th>N°. DOCUMENTO</th>
                        </tr>
                    </thead>
                    <tbody>                        
                    </tbody>
                </table>
            </div>
        </div>
    </div>

    <!-- PANEL DE BOTONES -->
    <div class="PanelBoton">
        <button id="btnRegistrar"><img src="../Imagen/Icon/AgregarUsuario.png">REGISTRAR</button>
        <button id="btnCancelar"><img src="../Imagen/Icon/Cancelar.png">CANCELAR</button>
        <button id="btnModificar"><img src="../Imagen/Icon/ActualizarUsuario.png">MODIFICAR</button>
        <button id="btnEliminar"><img src="../Imagen/Icon/EliminarUsuario.png">ELIMINAR</button>
        <button id="btnEliminados"><img src="../Imagen/Icon/Eliminados.png">ELIMINADOS</button>
    </div>

    <!-- TABLA DE ACTIVAS -->
    <div class="PanelTablaCuentaCredito">
        <input id="txtBuscarCuentaCredito" placeholder="Buscar Por Codigo Cliente...">
        <table id="tblCuentaCredito" class="Tabla">
            <thead>
                <tr>
                    <th>CODIGO</th>
                    <th>FECHA DE CREACIÓN</th>
                    <th>LIMITE</th>
                    <th>SALDO DISPONIBLE</th>
                    <th>CODIGO CLIENTE</th>
                </tr>
            </thead>
            <tbody></tbody>
        </table>
    </div>

    <!-- TABLA DE INACTIVAS -->
    <div class="PanelTablaCuentaCreditoEliminado">
        <h1>CUENTAS DE CREDITO INACTIVAS</h1>
        <table id="tblCuentaCreditoEliminado" class="Tabla">
            <thead>
                <tr>
                    <th>CODIGO</th>
                    <th>FECHA DE CREACIÓN</th>
                    <th>LIMITE</th>
                    <th>SALDO DISPONIBLE</th>
                    <th>CODIGO CLIENTE</th>
                </tr>
            </thead>
            <tbody></tbody>
        </table>
    </div>
</body>
</html>
