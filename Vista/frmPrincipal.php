<?php
session_start();
$UsuarioCodigo = $_SESSION['UsuarioCodigo'];
$UsuarioNombre = $_SESSION['UsuarioNombre'];
$RolNombre = $_SESSION['UsuarioRolNombre'];

?>


<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>PAGINA PRINCIPAL</title>
        <link rel="stylesheet" href="../Css/Principal.css">        
        <script src="../Js/Principal.js"></script>
    </head>

    <body>
        <?php
        $Cajero = "Cajero";
        $Administrador = "Administrador";        
        if (trim($RolNombre) == trim($Cajero)) {            
            ?>    
            <!-- Barra de menus -->
            <div class="BarraMenu">
                <!-- Menú principal con submenús -->
                <ul class="menu-principal">
                    <li id="menuInicio" onclick="Inicio()"><a>INICIO</a></li>

                    <li id="menuVentas"><a>VENTAS</a>
                        <ul class="submenu">
                            <li id="subVentaNueva"  onclick="LlamarPagina('frmVenta.php')" ><a>NUEVA VENTA</a></li>
                            <li id="subVentaHistorial" onclick="LlamarPagina('frmVentaHistorial.php')" class="Bloqueado"><a>HISTORIAL DE VENTAS</a></li>
                            <li id="subCuentaCobrar" onclick="LlamarPagina('frmCuentaPorCobrar.php')" ><a>CUENTAS POR COBRAR</a></li>
                            <li id="subPagarCredito" onclick="LlamarPagina('frmCuentaCreditoPagar.php')"><a>PAGAR CUENTAS DE CREDITO</a></li>
                            <li id="subReporteVentas" class="Bloqueado"><a>REPORTES DE VENTAS</a>
                                <ul class="submenu-nivel2">
                                    <li id="subReportePeriodo"><a>VENTAS POR PERIODO</a></li>
                                    <li id="subReporteCliente"><a>VENTAS POR CLIENTE</a></li>
                                    <li id="subReporteProducto"><a>VENTAS POR PRODUCTO</a></li>
                                    <li id="subEstadoCuentas"><a>ESTADO DE CUENTAS POR COBRAR</a></li>
                                </ul>
                            </li>
                        </ul>
                    </li>

                    <li id="menuInventario"><a>INVENTARIO</a>
                        <ul class="submenu">
                            <li id="subProducto" onclick="LlamarPagina('frmProducto.php')" ><a>GESTIÓN DE PRODUCTOS</a></li>
                            <li id="subCategoria" onclick="LlamarPagina('frmCategoria.php')"><a>GESTIÓN DE CATEGORIAS</a></li>
                            <li id="subStock"><a>GESTIÓN DE STOCK</a></li>
                            <li id="subCompra" onclick="LlamarPagina('frmCompra.php')" class="Bloqueado"><a>GESTIÓN DE COMPRAS</a></li>
                            <li id="subProveedor" onclick="LlamarPagina('frmProveedor.php')" class="Bloqueado"><a>GESTIÓN DE PROVEEDORES</a></li>
                            <li id="subReporteInventario" class="Bloqueado"><a>REPORTES DE INVENTARIO</a>
                                <ul class="submenu-nivel2">
                                    <li id="subStockActual"><a>STOCK ACTUAL</a></li>
                                    <li id="subMovimientoStock"><a>MOVIMIENTOS DE STOCK</a></li>
                                    <li id="subMasVendidos"><a>PRODUCTOS MAS VENDIDOS/MENOS VENDIDOS</a></li>
                                    <li id="subComprasRealizadas"><a>COMPRAS REALIZADAS</a></li>
                                </ul>
                            </li>
                        </ul>
                    </li>

                    <li id="menuPersonas"><a>GESTION DE PERSONAS</a>
                        <ul class="submenu">
                            <li id="subEmpleado" onclick="LlamarPagina('frmEmpleado.php')" class="Bloqueado"><a>EMPLEADOS</a></li>
                            <li id="subUsuario" onclick="LlamarPagina('frmUsuario.php')" class="Bloqueado"><a>USUARIOS</a></li>
                            <li id="subCliente" onclick="LlamarPagina('frmCliente.php')"><a>CLIENTES</a></li>
                            <li id="subRol" onclick="LlamarPagina('frmRol.php')" class="Bloqueado"><a>ROLES</a></li>
                            <li id="subCuentaCredito" onclick="LlamarPagina('frmCuentaCredito.php')"><a>CUENTAS CREDITO</a></li>
                        </ul>
                    </li>

                    <li id="menuReportesGenerales"><a>REPORTES GENERALES</a></li>
                    <li id="menuConfiguracion"><a>CONFIGURACIÓN</a></li>

                    <div class="CerrarSesion">
                        <button id="btnCerrarSesion" onclick="CerrarSesion()">
                            <img src="../Imagen/Icon/cerrar-sesion.png" width="24">   Cerrar Sesion
                        </button>
                    </div>
                </ul>
            </div>


            
            <?php
        } else if (trim($RolNombre) === trim($Administrador)) {
            ?>
            <!-- Barra de menus -->
            <div class="BarraMenu">
                <!-- Menú principal con submenús -->
                <ul class="menu-principal">
                    <li id="menuInicio" onclick="Inicio()"><a>INICIO</a></li>

                    <li id="menuVentas"><a>VENTAS</a>
                        <ul class="submenu">
                            <li id="subVentaNueva"  onclick="LlamarPagina('frmVenta.php')"><a>NUEVA VENTA</a></li>
                            <li id="subVentaHistorial" onclick="LlamarPagina('frmVentaHistorial.php')"><a>HISTORIAL DE VENTAS</a></li>
                            <li id="subCuentaCobrar" onclick="LlamarPagina('frmCuentaPorCobrar.php')"><a>CUENTAS POR COBRAR</a></li>
                            <li id="subPagarCredito" onclick="LlamarPagina('frmCuentaCreditoPagar.php')"><a>PAGAR CUENTAS DE CREDITO</a></li>
                            <li id="subReporteVentas"><a>REPORTES DE VENTAS</a>
                                <ul class="submenu-nivel2">
                                    <li id="subReportePeriodo"><a>VENTAS POR PERIODO</a></li>
                                    <li id="subReporteCliente"><a>VENTAS POR CLIENTE</a></li>
                                    <li id="subReporteProducto"><a>VENTAS POR PRODUCTO</a></li>
                                    <li id="subEstadoCuentas"><a>ESTADO DE CUENTAS POR COBRAR</a></li>
                                </ul>
                            </li>
                        </ul>
                    </li>

                    <li id="menuInventario"><a>INVENTARIO</a>
                        <ul class="submenu">
                            <li id="subProducto" onclick="LlamarPagina('frmProducto.php')"><a>GESTIÓN DE PRODUCTOS</a></li>
                            <li id="subCategoria" onclick="LlamarPagina('frmCategoria.php')"><a>GESTIÓN DE CATEGORIAS</a></li>
                            <li id="subStock"><a>GESTIÓN DE STOCK</a></li>
                            <li id="subCompra" onclick="LlamarPagina('frmCompra.php')"><a>GESTIÓN DE COMPRAS</a></li>
                            <li id="subProveedor" onclick="LlamarPagina('frmProveedor.php')"><a>GESTIÓN DE PROVEEDORES</a></li>
                            <li id="subReporteInventario"><a>REPORTES DE INVENTARIO</a>
                                <ul class="submenu-nivel2">
                                    <li id="subStockActual"><a>STOCK ACTUAL</a></li>
                                    <li id="subMovimientoStock"><a>MOVIMIENTOS DE STOCK</a></li>
                                    <li id="subMasVendidos"><a>PRODUCTOS MAS VENDIDOS/MENOS VENDIDOS</a></li>
                                    <li id="subComprasRealizadas"><a>COMPRAS REALIZADAS</a></li>
                                </ul>
                            </li>
                        </ul>
                    </li>

                    <li id="menuPersonas"><a>GESTION DE PERSONAS</a>
                        <ul class="submenu">
                            <li id="subEmpleado" onclick="LlamarPagina('frmEmpleado.php')"><a>EMPLEADOS</a></li>
                            <li id="subUsuario" onclick="LlamarPagina('frmUsuario.php')"><a>USUARIOS</a></li>
                            <li id="subCliente" onclick="LlamarPagina('frmCliente.php')"><a>CLIENTES</a></li>
                            <li id="subRol" onclick="LlamarPagina('frmRol.php')" class="Bloqueado"><a>ROLES</a></li>
                            <li id="subCuentaCredito" onclick="LlamarPagina('frmCuentaCredito.php')"><a>CUENTAS CREDITO</a></li>
                        </ul>
                    </li>

                    <li id="menuReportesGenerales"><a>REPORTES GENERALES</a></li>
                    <li id="menuConfiguracion"><a>CONFIGURACIÓN</a></li>

                    <div class="CerrarSesion">
                        <button id="btnCerrarSesion" onclick="CerrarSesion()">
                            <img src="../Imagen/Icon/cerrar-sesion.png" width="24">   Cerrar Sesion
                        </button>
                    </div>
                </ul>
            </div>

            <?php
        } else {
            ?>
            <!-- Barra de menus -->
            <div class="BarraMenu">
                <!-- Menú principal con submenús -->
                <ul class="menu-principal">
                    <li id="menuInicio" onclick="Inicio()"><a>INICIO</a></li>

                    <li id="menuVentas"><a>VENTAS</a>
                        <ul class="submenu">
                            <li id="subVentaNueva"  onclick="LlamarPagina('frmVenta.php')"><a>NUEVA VENTA</a></li>
                            <li id="subVentaHistorial" onclick="LlamarPagina('frmVentaHistorial.php')"><a>HISTORIAL DE VENTAS</a></li>
                            <li id="subCuentaCobrar" onclick="LlamarPagina('frmCuentaPorCobrar.php')"><a>CUENTAS POR COBRAR</a></li>
                            <li id="subPagarCredito" onclick="LlamarPagina('frmCuentaCreditoPagar.php')"><a>PAGAR CUENTAS DE CREDITO</a></li>
                            <li id="subReporteVentas"><a>REPORTES DE VENTAS</a>
                                <ul class="submenu-nivel2">
                                    <li id="subReportePeriodo"><a>VENTAS POR PERIODO</a></li>
                                    <li id="subReporteCliente"><a>VENTAS POR CLIENTE</a></li>
                                    <li id="subReporteProducto"><a>VENTAS POR PRODUCTO</a></li>
                                    <li id="subEstadoCuentas"><a>ESTADO DE CUENTAS POR COBRAR</a></li>
                                </ul>
                            </li>
                        </ul>
                    </li>

                    <li id="menuInventario"><a>INVENTARIO</a>
                        <ul class="submenu">
                            <li id="subProducto" onclick="LlamarPagina('frmProducto.php')"><a>GESTIÓN DE PRODUCTOS</a></li>
                            <li id="subCategoria" onclick="LlamarPagina('frmCategoria.php')"><a>GESTIÓN DE CATEGORIAS</a></li>
                            <li id="subStock"><a>GESTIÓN DE STOCK</a></li>
                            <li id="subCompra" onclick="LlamarPagina('frmCompra.php')"><a>GESTIÓN DE COMPRAS</a></li>
                            <li id="subProveedor" onclick="LlamarPagina('frmProveedor.php')"><a>GESTIÓN DE PROVEEDORES</a></li>
                            <li id="subReporteInventario"><a>REPORTES DE INVENTARIO</a>
                                <ul class="submenu-nivel2">
                                    <li id="subStockActual"><a>STOCK ACTUAL</a></li>
                                    <li id="subMovimientoStock"><a>MOVIMIENTOS DE STOCK</a></li>
                                    <li id="subMasVendidos"><a>PRODUCTOS MAS VENDIDOS/MENOS VENDIDOS</a></li>
                                    <li id="subComprasRealizadas"><a>COMPRAS REALIZADAS</a></li>
                                </ul>
                            </li>
                        </ul>
                    </li>   

                    <li id="menuPersonas"><a>GESTION DE PERSONAS</a>
                        <ul class="submenu">
                            <li id="subEmpleado" onclick="LlamarPagina('frmEmpleado.php')"><a>EMPLEADOS</a></li>
                            <li id="subUsuario" onclick="LlamarPagina('frmUsuario.php')"><a>USUARIOS</a></li>
                            <li id="subCliente" onclick="LlamarPagina('frmCliente.php')"><a>CLIENTES</a></li>
                            <li id="subRol" onclick="LlamarPagina('frmRol.php')"><a>ROLES</a></li>
                            <li id="subCuentaCredito" onclick="LlamarPagina('frmCuentaCredito.php')"><a>CUENTAS CREDITO</a></li>
                        </ul>
                    </li>

                    <li id="menuReportesGenerales"><a>REPORTES GENERALES</a></li>
                    <li id="menuConfiguracion"><a>CONFIGURACIÓN</a></li>

                    <div class="CerrarSesion">
                        <button id="btnCerrarSesion" onclick="CerrarSesion()">
                            <img src="../Imagen/Icon/cerrar-sesion.png" width="24">   Cerrar Sesion
                        </button>
                    </div>
                </ul>
            </div>
            <?php
        }
        ?>


        <!-- Contenedor Padre -->
        <div class="ContenedorPadre">
            <iframe id="Contenedor" class="Contenedor"></iframe>
        </div>

        <!-- Barra de informacion de usuario -->
        <div class="BarraInformacionUsuario">
            <div class="GrupoIzquierda">
                <label for="biTxtUsuarioCodigo">Usuario Codigo:</label>
                <input id="biTxtUsuarioCodigo" type="text" disabled="true" value="<?php echo $UsuarioCodigo ?>">
                <label for="biTxtUsuario">Usuario Nombre:</label>
                <input id="biTxtUsuario" type="text" disabled="true" value="<?php echo $UsuarioNombre ?>">
            </div>
            <div class="GrupoDerecha">
                <label for="biTxtFecha">Fecha:</label>
                <input id="biTxtFecha" type="text" disabled="true">
                <label for="biTxtHora">Hora:</label>
                <input id="biTxtHora" type="text" disabled="true">
            </div>
        </div>

        <script>
            ActualizarFechaHora();
            setInterval(ActualizarFechaHora, 1000);
        </script>
    </body>
</html>
