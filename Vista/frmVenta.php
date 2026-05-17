
<!DOCTYPE HTML>
<html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Venta</title>
        <link rel="stylesheet" href="../Css/Venta.css"/>
        <script src="../Js/Venta.js"></script>
    </head>
    <body>
        <div class="PanelPadre">            
            <h1>NUEVA VENTA</h1>
            <!-- PANEL DE CLIENTE -->
            <div class="PanelCliente">
                <h2>Cliente</h2>
                <label id="lbTipoVenta">Tipo de Venta</label><br>

                <input id="rContado" name="TypoVenta" type="radio" value="Contado" onclick="ElegirTipoVenta()">
                <label>Contado</label>

                <input id="rCredito" name="TypoVenta" type="radio" value="Credito" onclick="ElegirTipoVenta()">
                <label>Credito</label><br>

                <!-- PANEL DE BUSCAR CLIENTE -->
                <div id="pBuscarCliente" class="PanelBuscarCliente">
                    <label for="txtBuscarCliente">Documento del cliente:</label><br>
                    <input id="txtBuscarCliente" placeholder="Ingresa el N° de Documento del cliente">
                    <button id="btnBuscarCliente" onclick="VentaConsultaCliente()">BUSCAR</button>
                </div>               

                <!-- PANEL DE DATOS DEL CLIENTE -->
                <div id="pDatosCliente" class="PanelDatosCliente">
                    <label>Información del Cliente</label><br>
                    
                    <label for="txtCodigoC">Codigo:</label>
                    <input id="txtCodigoC" disabled="true"><br>
                    
                    <label for="txtNombreC">Nombre:</label>
                    <input id="txtNombreC" disabled="true"><br>

                    <label for="txtDocumentoC">Documento:</label>
                    <input id="txtDocumentoC" disabled="true">

                    <label for="txtTelefonoC">Telefono:</label>
                    <input id="txtTelefonoC" disabled="true"><br>

                    <label for="txtDireccionC">Dirección:</label>
                    <input id="txtDireccionC" disabled="true"><br>

                    <label for="txtLimiteCredito">Limite de Crédito:</label>
                    <input id="txtLimiteCredito" disabled="true"><br>

                    <label for="txtCreditoDisponible">Crédito Disponible:</label>
                    <input id="txtCreditoDisponible" disabled="true">
                </div>                
            </div>
            <!-- PANEL DE VENTA -->
            <div class="PanelVenta">
                <h2>Venta</h2> 
                <label for="txtCodigoVenta">Codigo de venta:</label><br>
                <input id="txtCodigoVenta" type="text" disabled="true"><br>

                <label for="txtFechaVenta">Fecha:</label><br>
                <input id="txtFechaVenta" type="text" disabled="true"><br>

                <label for="txtUsuarioCodigo">Usuario:</label><br>
                <input id="txtUsuarioCodigo" type="text" disabled="true"><br>
            </div>  
            <!-- PANEL DE PRODUCTO -->
            <div class="PanelProducto">
                <h2>Productos</h2>   
                <!-- PANEL PARA BUSCAR PRODUCTO -->
                <div class="PanelBuscarProducto">
                    <label for="txtBuscarProducto">Buscar Producto:</label><br>
                    <input id="txtBuscarProducto" Type="text" placeholder="Ingresa el codigo del producto Ej: PRO0001">
                    <button id="btnAgregarProducto" onclick="ProductoBuscarConStock()">AGREGAR</button>
                </div>
                <!-- TABLA DE PRODCTOS -->
                <table id="tblProducto">
                    <thead>
                        <tr>
                            <th>CODIGO</th>                           
                            <th>NOMBRE</th>
                            <th>STOCK</th>
                            <th>PRECIO UNIDAD</th>
                            <th>CANTIDAD</th>
                            <th>SUB TOTAL</th>     
                        </tr>
                    </thead>
                    <tbody>                        
                    </tbody>
                </table>
            </div>
            <!-- PANEL DE RESUMEN DE VENTA -->
            <div class="PanelResumenVenta">
                <h2>Resumen de Venta</h2> 
                <label id="lbTotal">TOTAL</label>
                <label for="txtTotal">s/</label>
                <input id="txtTotal" type="text" disabled="true"><br>
                <div class="GrupoBotonesResumenVenta">
                    <button id="btnProcesarVenta"  onclick="VentaRegistrar()" ><img src="../Imagen/Icon/aprobado.png">PROCESAR<br> VENTA</button>
                    <button id="btnLimpiar" onclick="VentaLimpiar()"><img src="../Imagen/Icon/actualizar (1).png">LIMPIAR</button>
                    <button id="btnCancelar" onclick="VentaCancelar()"><img src="../Imagen/Icon/borrar.png">CANCELAR</button>
                </div>

            </div>

        </div>


        <script>
            // OCULTAR ELEMENTOS AL INICIAR 
            document.getElementById("pBuscarCliente").classList.add("Ocultar");
            document.getElementById("pDatosCliente").classList.add("Ocultar");
            //Mostrar datos
            let Fecha = window.parent.document.getElementById("biTxtFecha").value;
            document.getElementById("txtFechaVenta").value = Fecha;
            let Usuario = window.parent.document.getElementById("biTxtUsuarioCodigo").value;
            document.getElementById("txtUsuarioCodigo").value = Usuario;
            ObtenerUltimoRegistro();
        </script>
    </body>
</html>
