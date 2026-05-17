<!DOCTYPE>
<html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>VENTA HISTORIAL</title>  
        <link rel="stylesheet" href="../Css/VentaHistorial.css">
        <script src="../Js/Venta.js" ></script>
    </head>
    <body>
        
        <div class="PanelTableVentaHistorial" >
            <h1>HISTORIAL DE VENTAS</h1>
            <table id="tblVentaHistorialCompleto">
                <thead>
                    <tr>
                        <th>CODIGO VENTA</th>
                        <th>FECHA DE VENTA</th>
                        <th>TODAL DE VENTA</th>
                        <th>TIPO DE PAGO</th>
                        <th>ESTADO DE PAGO</th>
                        <th>CODIGO DE USUARIO</th>
                        <th>NOMBRE DE USUARIO</th>                        
                    </tr>
                </thead>
                <tbody>
                    <tr>                      
                    </tr>
                </tbody>
            </table>            
        </div>
        <!-- JAVASCRIP -->
        <script>
        //LLamar a todas las ventas para mostralo en la tabla
        VentaHistorialCompleto();
        </script>
    </body>
</html>

