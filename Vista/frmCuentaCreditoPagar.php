<!DOCTYPE>
<html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>CUENTA POR PAGAR</title>
        <link rel="stylesheet" href="../Css/CuentaPorPagar.css">
        <script src="../Js/CuentaCredito.js"></script>
    </head>
    <body>  
        <!-- PANEL GENERAL -->
        <div class="PanelGeneral">
            <h2>PAGAR CUENTAS</h2>
            <!-- PANEL PARA el cliente  -->
            <div class="PanelCliente">
                <h2>CLIENTE</h2>
                <label>TIPO DE PAGOS DE CUENTA</label><br>
                
                <label for="rParte">Por parte</label>
                <input id="rParte" type="radio" name="TypoPago" value="Parte" >
                
                <label for="rCompleto">Completo</label>
                <input id="rCompleto" type="radio" name="TypoPago" value="Completo">
                
                <!-- PANEL PARA BUSCAR AL CLIENTE -->
                <div  id="pBuscarCliente" class="PanelBuscarCliente">
                    <label>DOCUMENTO DEL CLIENTE</label><br>
                    <input id="txtBuscarCliente" placeholder="Ingresa el N° de documento">
                    <button id="btnBuscarCliente" onclick="ConsultaCliente()">BUSCAR</button>

                </div>
                <!-- PANEL PARA MOSTRAR LOS DATOS DEL CLIENTE -->
                <div id="pDatosCliente" class="PanelMostrarDatosCiente">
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
            <!-- PANEL PARA PAGAR POR PARTES -->
            <div class="PanelPagar">
                <h2>PAGAR POR PARTES</h2>
                <div class="P1PanelPagar">
                    <label for="txtMonto">Monto:</label>
                    <input id="txtMonto" type="number" min="1" disabled="true">
                    
                    <label for="txtMetodoPago">Metodo de pago:</label>
                    <select id="cbxMetodoPago" name="MetodoPago" disabled="true">
                        <option value="">Selecciona</option>
                        <option value="Yape">Yape</option>
                        <option value="Efectivo">Efectivo</option>
                    </select><br>
                    
                    <label for="txaObservaciones">Observaciones:</label><br>
                    <textarea id="txaObservaciones" name="comentario" rows="6" disabled="true"></textarea><br>
                    
                    <label for="txtCodigoVenta">Codigo de venta:</label>
                    <input id="txtCodigoVenta" disabled="true">
                    
                    <label for="txtTotalVenta">Total de venta:</label>
                    <input id="txtTotalVenta" disabled="true">                  
                </div>
                <div class="P2PanelPagar">
                    <button id="btnPagarCompleto" onclick="PagarCompleto()">PAGAR COMPLETO</button>
                    <button id="btnPagarParte" onclick="PagarPorParte()">PAGAR PARTE</button>
                    <div class="P1P2PanelPagar">
                        <label for="txtTotalPagar">TOTAL A PAGAR:</label>
                        <input id="txtTotalPagar" type="number" min="1" disabled="true">
                    </div>

                </div>
            </div>           
            <!-- PANEL PARA MOSTRAR LAS COMPRAS DE CLIENTE -->
            <div class="PanelVentas">
                <h2>COMPRAS DEL CLIENTE</h2>
                <table id="tblCuentaPorPagar">
                    <thead>
                        <tr>
                            <th>CODIGO VENTA</th>
                            <th>TOTAL VENTA</th>
                            <th>FECHA VENTA</th>
                            <th>TIPO PAGO</th>
                            <th>ESTADO PAGO</th>
                        </tr>
                    </thead>
                    <tbody>                        
                    </tbody>
                </table>
            </div>            
        </div>
        <!-- JAVASCRIPT -->
        <script>
             document.getElementById("pDatosCliente").classList.add("Ocultar");
             setInterval(CalcularTotalVentas, 1000);
        </script>
    </body>
</html>
