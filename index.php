<!-- si la sesion esta activa ingresar sin credenciales -->
<?php
session_start();
if (isset($_GET['CerrarSesion'])) {
    session_destroy();
    header("Location: index.php");
    exit();
} else if (isset($_SESSION['UsuarioNombre'])) {
    header("Location: Vista/frmPrincipal.php");
}
?>

<!doctype html>
<html lang = "es">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>LOGIN</title>
        <link rel="stylesheet" href="Css/Login.css"/>       
        <script src="Js/Login.js"></script>
    </head>
    <body>
        <!-- Panel de login -->
        <div class="PanelLogin"> 
            <!-- Panel del logo -->
            <div class="Logo">
                <h1>TIENDA GOYA</h1>
                <img src="Imagen/Logo/logoTienda.png" alt="Mi logo">
            </div>

            <div class="Login">
                <!-- Login -->
                <h1>LOGIN</h1><br> 

                <label for="txtUsuario">Usuario: </label>
                <input id="txtUsuario" type="Text" placeholder="Ingresa tu usuario"><br> 

                <label for="psContraseña">Contraseña: </label>
                <input id="psContraseña" type="password"  placeholder="Ingresa tu contraseña"><br>

                <button id="btnIniciar" type="button" onclick="UsuarioValidar()">INICIAR</button>
            </div>
        </div>
    </body>
</html>
