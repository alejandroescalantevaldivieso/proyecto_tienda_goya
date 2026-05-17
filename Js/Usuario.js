//ESPERAMOS A QUE CARGUE EL HTML PARA CARGAR EL SCRIP
document.addEventListener("DOMContentLoaded", function () {
    UsuarioListar();
    UsuarioListarEliminado();
    EmpleadoListar();    
    OcultarDatosEmpleado(true);    
    RolListar();
    MostrarCodigoRol();
    OcultarTabla(false, true);
    document.getElementById("btnBuscarEmpleado").disabled = true;
    document.getElementById("btnSeleccionar").disabled = true;
    document.getElementById("btnCancelar").disabled = true;
    document.getElementById("txtNombreU").disabled = true;
    document.getElementById("txtContraseñaU").disabled = true;
    document.getElementById("cbxRol").disabled = true;

    document.getElementById("btnRegistrar").onclick = UsuarioRegistrar;
    document.getElementById("btnBuscarEmpleado").onclick = AbrirPanelEmpleado;
    document.getElementById("btnSeleccionar").onclick = SeleccionarEmpleado;
    document.getElementById("btnCancelar").onclick = UsuarioCancelar;
    document.getElementById("btnModificar").onclick = UsuarioModificar;
    document.getElementById("btnEliminar").onclick = UsuarioEliminar;
    document.getElementById("btnEliminados").onclick = UsuarioRecuperar;
});
//VARIABLE PARA PERMITIR O NO SELECCIONAR FILA
let PermitirSeleccionarFila = true;

//FUNCTION OCULTAR BOTONES
function OcultarBoton(btnBuscarEmpleado, btnSeleccionar, btnRegistrar, btnCancelar, btnModificar, btnEliminar, btnEliminados) {
    document.getElementById("btnBuscarEmpleado").disabled = btnBuscarEmpleado;
    document.getElementById("btnSeleccionar").disabled = btnSeleccionar;
    document.getElementById("btnRegistrar").disabled = btnRegistrar;
    document.getElementById("btnCancelar").disabled = btnCancelar;
    document.getElementById("btnModificar").disabled = btnModificar;
    document.getElementById("btnEliminar").disabled = btnEliminar;
    document.getElementById("btnEliminados").disabled = btnEliminados;
}
//FUNCTION OCULTAR CONTROLES
function OcultarControl(txtNombreU, txtContraseñaU, cbxRol) {
    document.getElementById("txtNombreU").disabled = txtNombreU;
    document.getElementById("txtContraseñaU").disabled = txtContraseñaU;
    document.getElementById("cbxRol").disabled = cbxRol;
}
//FUNCTION FOR OCULTAR TABLAS
function OcultarTabla(tblUsuario, tblUsuarioEliminado) {
    if (tblUsuario) {
        document.querySelector(".PanelTablaUsuario").classList.add("Ocultar");
    } else {
        document.querySelector(".PanelTablaUsuario").classList.remove("Ocultar");
    }
    if (tblUsuarioEliminado) {
        document.querySelector(".PanelTablaUsuarioEliminado").classList.add("Ocultar");
    } else {
        document.querySelector(".PanelTablaUsuarioEliminado").classList.remove("Ocultar");
    }
}
//FUNCTION SELECCIONAR FILA 
function SeleccionarFila(Fila) {
    if (Fila.classList.contains("SeleccionarFila")) {
        if (PermitirSeleccionarFila === true) {
            Fila.classList.remove("SeleccionarFila");
        }
    } else {
        if (PermitirSeleccionarFila === true) {
            document.querySelectorAll("#tblUsuario tbody tr.SeleccionarFila").forEach(FilaActual => {
                FilaActual.classList.remove("SeleccionarFila");
            });
            document.querySelectorAll("#tblEmpleado tbody tr.SeleccionarFila").forEach(FilaActual => {
                FilaActual.classList.remove("SeleccionarFila");
            });
            document.querySelectorAll("#tblUsuarioEliminado tbody tr.SeleccionarFila").forEach(FilaActual =>{
                FilaActual.classList.remove("SeleccionarFila");
            });
            Fila.classList.add("SeleccionarFila");
            if (document.querySelector("#tblUsuario tbody tr.SeleccionarFila")) {
                document.getElementById("txtCodigoU").value = Fila.cells[0].textContent;
                document.getElementById("txtNombreU").value = Fila.cells[1].textContent;
                document.getElementById("txtContraseñaU").value = Fila.cells[2].dataset.valor;
            } else if (document.querySelector("#tblEmpleado tbody tr.SeleccionarFila")) {
                document.getElementById("txtCodigoE").value = Fila.cells[0].textContent;
                document.getElementById("txtNombreE").value = Fila.cells[1].textContent;
                document.getElementById("txtNumeroDocumentoE").value = Fila.cells[2].textContent;
            }
        }
    }
}
//FUNCTION OCULTAR PANEL DE DATOS DE EMPLEADO
function OcultarDatosEmpleado(DatosEmpleado) {
    if (DatosEmpleado) {
        document.querySelector(".PanelDatosEmpleado").classList.add("Ocultar");
    } else if (DatosEmpleado === false) {
        document.querySelector(".PanelDatosEmpleado").classList.remove("Ocultar");
    }
}
//FUNCTION FOR LIMPIAR CAMPOS
function LimpiarCampos() {
    document.getElementById("txtCodigoU").value = "";
    document.getElementById("txtNombreU").value = "";
    document.getElementById("txtContraseñaU").value = "";
    document.getElementById("txtCodigoE").value = "";
    document.getElementById("txtNombreE").value = "";
    document.getElementById("txtNumeroDocumentoE").value = "";
    document.getElementById("cbxRol").value = "";
    document.getElementById("txtCodigoR").value = "";
}
//FUNCTION FOR ABRIR PANEL DE DATOS DE EMPLEADO
function AbrirPanelEmpleado() {
    OcultarDatosEmpleado(false);
    PermitirSeleccionarFila = true;
}
//FUNCTION FOR VALIDAR CAMPOS
function ValidarCampos(Datos) {
    if (Datos.UsuarioNombre === "") {
        return "Ingrese nombre de usuario ⚠️️";
    } else if (Datos.UsuarioContraseña === "") {
        return "Ingrese contraseña de usuario ⚠️";
    } else if (Datos.UsuarioEmpleadoCodigo === "") {
        return "Busque un empleado ⚠️";
    } else if (Datos.UsuarioRolCodigo === "") {
        return "Selecciona Un Rol ⚠️";
    } else {
        return 1;//No hay campos vacios
    }
}
//FUNCTION FOR ENVIAR FETCH
async function EnviarFetch(Url, Metodo, Datos) {
    try {
        let Resultado = await fetch(Url, {
            method: Metodo,
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(Datos)
        });
        //Capturar errores en el resultado
        if (!Resultado.ok) {
            throw new Error(`Error ${Resultado.status}: ${Resultado.statusText}`);
        }
        //Convertir resultado a json
        let Mensaje = await Resultado.json();
        //Retonar mensaje
        return Mensaje;
    } catch (e) {
        throw e;
    }
}
//FUNCTION FOR REGISTRAR USUARIO
async function UsuarioRegistrar() {
    if (document.getElementById("btnRegistrar").innerText === "REGISTRAR") {
        document.getElementById("btnRegistrar").innerHTML = "<img src='../Imagen/Icon/AgregarUsuario.png'>GUARDAR";
        LimpiarCampos();
        OcultarBoton(false, false, false, false, true, true, true);
        OcultarControl(false, false, false);
        PermitirSeleccionarFila = false;
        UsuarioUltimoCodigo();
    } else if (document.getElementById("btnRegistrar").innerText === "GUARDAR") {
        let Datos = {
            Accion: "UsuarioRegistrar",
            UsuarioCodigo: document.getElementById("txtCodigoU").value,
            UsuarioNombre: document.getElementById("txtNombreU").value,
            UsuarioContraseña: document.getElementById("txtContraseñaU").value,
            UsuarioEmpleadoCodigo: document.getElementById("txtCodigoE").value,
            UsuarioRolCodigo: document.getElementById("txtCodigoR").value
        };
        try {
            if (ValidarCampos(Datos) === 1) {
                //Enviamos el fetch y obtenemos el mensaje
                let Mensaje = await EnviarFetch("../Controlador/UsuarioControlador.php", "POST", Datos);
                if (Mensaje.sms) {
                    alert(Mensaje.sms);
                    document.getElementById("btnRegistrar").innerHTML = "<img src='../Imagen/Icon/AgregarUsuario.png'>REGISTRAR";
                    window.location.href = "frmUsuario.php";
                } else if (Mensaje.error) {
                    alert(Mensaje.error);
                }
            } else {
                alert(ValidarCampos(Datos));
            }
        } catch (e) {
            alert(e.stack);
        }
    }
}
//FUNCTION FOR CANCELAR
function UsuarioCancelar() {
    //Ocultar botones
    OcultarBoton(true, true, false, true, false, false, false);
    //Ocutlar controles
    OcultarControl(true, true, true);
    //Ocultar tabla
    OcultarTabla(false,true);
    //cambiar el nombre de los botones
    document.getElementById("btnRegistrar").innerHTML = "<img src='../Imagen/Icon/AgregarUsuario.png'>REGISTRAR";
    document.getElementById("btnModificar").innerHTML = "<img src='../Imagen/Icon/ActualizarUsuario.png'>MODIFICAR";
    document.getElementById("btnEliminados").innerHTML = "<img src='../Imagen/Icon/listaEliminado.png'>ELIMINADOS";
    OcultarDatosEmpleado(true);
    LimpiarCampos();
    PermitirSeleccionarFila = true;
}
//FUNCTION FOR MODIFICAR USUARIO
async function UsuarioModificar() {

    if (document.getElementById("btnModificar").innerText === "MODIFICAR") {
        if (document.querySelector("#tblUsuario tbody tr.SeleccionarFila")) {
            document.getElementById("btnModificar").innerHTML = "<img src='../Imagen/Icon/ActualizarUsuario.png'>GUARDAR";
            OcultarBoton(false, false, true, false, false, true, true);
            OcultarControl(false, false, false);
            PermitirSeleccionarFila = false;
        } else {
            alert("Seleccione un usuario a modificar ❌");
        }
    } else if (document.getElementById("btnModificar").innerText === "GUARDAR") {
        let Datos = {
            Accion: "UsuarioModificar",
            UsuarioCodigo: document.getElementById("txtCodigoU").value,
            UsuarioNombre: document.getElementById("txtNombreU").value,
            UsuarioContraseña: document.getElementById("txtContraseñaU").value,
            UsuarioEmpleadoCodigo: document.getElementById("txtCodigoE").value,
            UsuarioRolCodigo: document.getElementById("txtCodigoR").value
        };
        //Validar campos
        if (ValidarCampos(Datos) === 1) {
            //enviar fecht
            let Mensaje = await EnviarFetch("../Controlador/UsuarioControlador.php", "POST", Datos);
            if (Mensaje.sms) {
                alert(Mensaje.sms);
                window.location.href = "frmUsuario.php";
            } else if (Mensaje.error) {
                alert(Mensaje.error);
            }
        } else {
            alert(ValidarCampos(Datos));
        }
    }

}
//FUNCTION FOR ELIMINAR USUARIO
async function UsuarioEliminar() {
    if (document.querySelector("#tblUsuario tbody tr.SeleccionarFila")) {
        let Datos = {
            Accion: "UsuarioEliminar",
            UsuarioCodigo: document.getElementById("txtCodigoU").value
        };
        //Enviar Fetch
        let Mensaje = await EnviarFetch("../Controlador/UsuarioControlador.php", "POST", Datos);
        if (Mensaje.sms) {
            alert(Mensaje.sms);
            window.location.href = "frmUsuario.php";
        } else if (Mensaje.error) {
            alert(Mensaje.error);
        }
    } else {
        alert("Seleccione un usuario para eliminar ⚠️");
    }
}
//FUNCTION FOR RECUPERAR USUARIO
async function UsuarioRecuperar(){
    if(document.getElementById("btnEliminados").innerText==="ELIMINADOS"){
        document.getElementById("btnEliminados").innerHTML="<img src='../Imagen/Icon/restaurar.png'>RECUPERAR";
        OcultarBoton(true,true,true,false,true,true,false);
        OcultarTabla(true,false);
    }else if(document.getElementById("btnEliminados").innerText==="RECUPERAR"){
        if(document.querySelector("#tblUsuarioEliminado tbody tr.SeleccionarFila")){
            let Fila = document.querySelector("#tblUsuarioEliminado tbody tr.SeleccionarFila");
            let Datos={
                Accion:"UsuarioRecuperar",
                UsuarioCodigo: Fila.cells[0].textContent.trim()
            };
            let Mensaje = await EnviarFetch("../Controlador/UsuarioControlador.php","POST",Datos);
            if(Mensaje.sms){
                alert(Mensaje.sms);
                window.location.href="frmUsuario.php";
            }else if(Mensaje.error){
                alert(Mensaje.error);
            }
        }else{
            alert("Seleccioaa un usuario para recuperarlo ⚠️");
        }
    }
}
//FUNCTION FOR OBTENER ULTIMO CODIGO DE USUARIO
async function UsuarioUltimoCodigo() {
    try {
        let Datos = {
            Accion: "UsuarioUltimoCodigo"
        };
        //Enviar fetch
        let Mensaje = await EnviarFetch("../Controlador/UsuarioControlador.php", "POST", Datos);
        if (Mensaje.sms) {
            let Usuario = Mensaje.sms;
            let CodigoOld = Usuario.UsuarioCodigo;
            let Prefijo = CodigoOld.slice(0, 3);
            let Num = CodigoOld.slice(3);
            let NumInt = parseInt(Num, 10);
            let NumNuevo = NumInt + 1;
            let NumeroNuevo = NumNuevo.toString().padStart("4", 0);
            let CodigoNuevo = Prefijo + NumeroNuevo;
            document.getElementById("txtCodigoU").value = CodigoNuevo;
        } else if (Mensaje.error) {
            alert(Mensaje.error);
        }
    } catch (e) {
        alert(e.stack);
    }
}
function SeleccionarEmpleado() {
    //Validar que halla una fila seleccionada de la tabla empleados
    if (document.querySelector("#tblEmpleado tbody tr.SeleccionarFila")) {
        //Ocultar panel con datos de empleado
        OcultarDatosEmpleado(true);
        PermitirSeleccionarFila = false;
    } else {
        alert("Seleccione un empleado ⚠️");
    }

}
//FUNCTION FOR LISTAR USUARIO
async function UsuarioListar() {
    try {
        //Datos
        let Datos = {
            Accion: "UsuarioListar"
        };
        //Enviar Fetch
        let Mensaje = await EnviarFetch("../Controlador/UsuarioControlador.php", "POST", Datos);
        if (Mensaje.sms) {
            //Obtenemo los datos con los usuarios
            let Usuarios = Mensaje.sms;
            //Obtenemos el tbdoy de la tabla
            let tbody = document.querySelector("#tblUsuario tbody");
            //Recorremos los usuarios para listarlos
            for (let i = Usuarios.length - 1; i >= 0; i--) {
                //Insertamos una fila
                let Fila = tbody.insertRow();
                //Agregamos una function a cada fila
                Fila.onclick = function () {
                    SeleccionarFila(this);
                };
                Fila.insertCell().innerText = Usuarios[i].UsuarioCodigo;
                Fila.insertCell().innerText = Usuarios[i].UsuarioNombre;
                //Celda para ocultar la contraseña
                let CeldaContraseña = Fila.insertCell();
                CeldaContraseña.dataset.valor = Usuarios[i].UsuarioContraseña;
                CeldaContraseña.innerText = '*'.repeat(10);
                Fila.insertCell().innerText = Usuarios[i].UsuarioEmpleadoCodigo;
                Fila.insertCell().innerText = Usuarios[i].UsuarioRolCodigo;
            }
        } else if (Mensaje.error) {
            alert(Mensaje.error);
        }
    } catch (e) {
        alert(e.stack);
    }

}
//FUNCTION FOR LISTAR USUARIO ELIMINADO
async function UsuarioListarEliminado(){
    try {
        let Datos={
          Accion:"UsuarioListarEliminado"  
        };
        let Mensaje = await EnviarFetch("../Controlador/UsuarioControlador.php","POST",Datos);
        if(Mensaje.sms){
            //Obtener los usuario eliminados
            let Usuarios = Mensaje.sms;
            //Obtenemos el tbody de la tabla de usuario eliminados para mostrar los datos
            let tbody = document.querySelector("#tblUsuarioEliminado tbody");
            //Reoorremos todo el array con datos
            for(let i=Usuarios.length-1 ; i>=0 ; i--){
                //Insertamos una fila 
                let Fila = tbody.insertRow();
                Fila.onclick = function(){
                    SeleccionarFila(this);  
                };                       
                Fila.insertCell().innerText = Usuarios[i].UsuarioCodigo;
                Fila.insertCell().innerText = Usuarios[i].UsuarioNombre;
                let CeldaContraseña = Fila.insertCell();
                CeldaContraseña.dataset.valor= Usuarios[i].UsuarioContraseña;
                CeldaContraseña.innerText = "*".repeat(10);
                Fila.insertCell().innerText = Usuarios[i].UsuarioEmpleadoCodigo;
                Fila.insertCell().innerText = Usuarios[i].UsuarioRolCodigo;
            }
        }else if(Mensaje.error){
            alert(Mensaje.error);
        }
    } catch (e) {
        alert(e.stack);
    }

}
//FUNCTION FOR LISTAR EMPLEADOS
async function EmpleadoListar() {
    try {
        let Datos = {
            Accion: "EmpleadoListarActivo"
        };
        let Mensaje = await EnviarFetch("../Controlador/EmpleadoControlador.php", "POST", Datos);
        if (Mensaje.sms) {
            let Empleados = Mensaje.sms;
            //Obtener el tbody de la tabla
            let tbody = document.querySelector("#tblEmpleado tbody");
            for (let i = Empleados.length - 1; i >= 0; i--) {
                //Insertamos una fila 
                let Fila = tbody.insertRow();
                Fila.onclick = function () {
                    SeleccionarFila(this);
                };
                Fila.insertCell().innerText = Empleados[i].EmpleadoCodigo;
                Fila.insertCell().innerText = Empleados[i].NombreCompleto;
                Fila.insertCell().innerText = Empleados[i].EmpleadoNumeroDocumento;
            }
        } else if (Mensaje.error) {
            alert(Mensaje.error);
        }
    } catch (e) {
        alert(e.stack);
    }

}
//FUNCTION FOR LISTAR ROLES
async function RolListar() {
    try {
        //Datos
        let Datos = {
            Accion: "RolListar"
        };
        let Mensaje = await EnviarFetch("../Controlador/RolControlador.php", "POST", Datos);
        if (Mensaje.sms) {
            let Roles = Mensaje.sms;
            //Obtener el select
            let cbxRol = document.getElementById("cbxRol");
            for (let i = Roles.length - 1; i >= 0; i--) {
                let Option = document.createElement("option");
                Option.value = Roles[i].RolCodigo;
                Option.textContent = Roles[i].RolNombre;
                //Agregar la option al select
                cbxRol.appendChild(Option);
            }
        } else if (Mensaje.error) {
            alert(Mensaje.error);
        }
    } catch (e) {
        alert(e.stack);
    }

}
//FUNCTION FOR SELECCIONAR UN ROL MOSTRAR EL CODIGO
function MostrarCodigoRol() {
    //Obtener el select
    let cbxRol = document.getElementById("cbxRol");

    cbxRol.addEventListener("change", function () {
        document.getElementById("txtCodigoR").value = cbxRol.value;
    });
}