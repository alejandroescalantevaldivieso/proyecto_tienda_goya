

function UsuarioValidar() {
    //Obtenemos los datos
    let Datos = {
        Accion: "Iniciar",
        UsuarioNombre: document.getElementById("txtUsuario").value,
        UsuarioContraseña: document.getElementById("psContraseña").value
    };

    //Validar campos lleno
    if (!Datos.UsuarioNombre || !Datos.UsuarioContraseña) {
        alert("Campos incompletos");
    } else {
        //Mandamos el json
        fetch("Controlador/UsuarioControlador.php",
                {
                    method: "POST", //metodo que se usara para el envio del json
                    headers: {'Content-Type': 'application/json'}, //Indicamos que mandamos los datos en formato json
                    body: JSON.stringify(Datos)//convertir en json
                }
        )
                .then(response => response.json())//obtener la respuesta en json
                .then(mensaje =>//mostrar el mensaje
                {
                     if (mensaje.sms) {
                        alert(mensaje.sms);
                        window.location.href = "Vista/frmPrincipal.php";
                    }else if (mensaje.error){
                        alert(mensaje.error);
                         window.location.href = "index.php";              
                    }
                })
                .catch(error => alert(error));//mostrar el mensaje de error si es que lo hay
    }
}

