<!DOCTYPE>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Formulario Compra</title>
    <link rel="stylesheet" href="../Css/Compra.css">
    <script src="../Js/Compra.js"></script>
</head>
<body>
    <div class="PanelPadre">
        <h1>NUEVA COMPRA</h1>

        <!-- PANEL DE PROVEEDOR -->
        <div class="PanelProveedor">
            <h2>Proveedor</h2>
            <label for="cbxProveedor">Proveedor:</label>
            <select id="cbxProveedor"></select>
            <input id="txtCodigoProveedor">
        </div>

        <!-- PANEL DE COMPRA -->
        <div class="PanelCompra">
            <h2>Compra</h2>
            <label for="txtCodigoCompra">Código de Compra:</label><br>
            <input id="txtCodigoCompra"><br>

            <label for="txtFechaCompra">Fecha:</label><br>
            <input id="txtFechaCompra"><br>

            <label for="txtUsuarioCodigo">Usuario:</label><br>
            <input id="txtUsuarioCodigo" ><br>
        </div>

        <!-- PANEL DE PRODUCTO -->
        <div class="PanelProducto">
            <h2>Productos</h2>
            <div class="PanelBuscarProducto">
                <label for="txtBuscarProducto">Buscar Producto:</label>
                <input id="txtBuscarProducto" placeholder="Ingrese el código del producto">
                <button id="btnAgregarProducto">AGREGAR</button>
            </div>

            <table id="tblProducto">
                <thead>
                    <tr>
                        <th>CÓDIGO</th>
                        <th>NOMBRE</th>
                        <th>PRECIO UNITARIO</th>
                        <th>CANTIDAD</th>
                        <th>SUB TOTAL</th>
                        <th>ELIMINAR</th>
                    </tr>
                </thead>
                <tbody>
                    <!-- Filas dinámicas -->
                </tbody>
            </table>
        </div>

        <!-- PANEL DE RESUMEN DE COMPRA -->
        <div class="PanelResumenCompra">
            <h2>Resumen de Compra</h2>
            <label id="lbTotal">TOTAL</label>
            <label for="txtTotal">s/</label>
            <input id="txtTotal" type="text"><br>

            <div class="GrupoBotonesResumenCompra">
                <button id="btnProcesarCompra"><img src="../Imagen/Icon/aprobado.png">PROCESAR</button>
                <button id="btnLimpiar"><img src="../Imagen/Icon/actualizar (1).png">LIMPIAR</button>
                <button id="btnCancelar"><img src="../Imagen/Icon/borrar.png">CANCELAR</button>
            </div>
        </div>
    </div>   
</body>
</html>
