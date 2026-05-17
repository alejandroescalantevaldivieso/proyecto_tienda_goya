document.addEventListener("DOMContentLoaded", function () {
    OcultarControl(true, true, true, true, true, true, true, true, true);
    OcultarBoton(false, true, false, false, false);
    OcultarTabla(false, true);
    //Listado de clientes 
    ClienteListar();
    ClienteListarEliminado();
    //acciones de los botones
    document.getElementById("btnRegistrar").onclick = ClienteRegistrar;
    document.getElementById("btnCancelar").onclick = ClienteCancelar;
    document.getElementById("btnModificar").onclick = ClienteModificar;
    document.getElementById("btnEliminar").onclick = ClienteEliminar;
    document.getElementById("btnEliminados").onclick = ClienteRecuperar;
});
//VARIABLE PARA PERMITIR O NO SELECCIONAR UNA FILA
let PermitirSeleccionarFila = true;
//FUNCTION FOR OCULTAR CONTROLES
function OcultarControl(txtCodigoC, txtNombreC, txtApellidoPaternoC, txtApellidoMaternoC, txtTelefonoC, dtFechaNacimientoC, txtDireccionC, cbxTipoDocumentoC, txtNumeroDocumentoC) {
    document.getElementById("txtCodigoC").disabled = txtCodigoC;
    document.getElementById("txtNombreC").disabled = txtNombreC;
    document.getElementById("txtApellidoPaternoC").disabled = txtApellidoPaternoC;
    document.getElementById("txtApellidoMaternoC").disabled = txtApellidoMaternoC;
    document.getElementById("txtTelefonoC").disabled = txtTelefonoC;
    document.getElementById("dtFechaNacimientoC").disabled = dtFechaNacimientoC;
    document.getElementById("txtDireccionC").disabled = txtDireccionC;
    document.getElementById("cbxTipoDocumentoC").disabled = cbxTipoDocumentoC;
    document.getElementById("txtNumeroDocumentoC").disabled = txtNumeroDocumentoC;
}
//FUNCTION FOR DISGUISE BUTTON
function OcultarBoton(btnRegistrar, btnCancelar, btnModificar, btnEliminar, btnEliminados) {
    document.getElementById("btnRegistrar").disabled = btnRegistrar;
    document.getElementById("btnCancelar").disabled = btnCancelar;
    document.getElementById("btnModificar").disabled = btnModificar;
    document.getElementById("btnEliminar").disabled = btnEliminar;
    document.getElementById("btnEliminados").disabled = btnEliminados;
}
//FUNCTION FOR DISGUISE TABLE
function OcultarTabla(tblCliente, tblClienteEliminado) {
    if (tblCliente) {
        document.querySelector(".PTablaCliente").classList.add("Ocultar");
    } else {
        document.querySelector(".PTablaCliente").classList.remove("Ocultar");
    }
    if (tblClienteEliminado) {
        document.querySelector(".PTablaClienteEliminado").classList.add("Ocultar");
    } else {
        document.querySelector(".PTablaClienteEliminado").classList.remove("Ocultar");
    }

}
//FUNCTION LIMPIAR CAMPOS 
function LimpiarCampos() {
    document.getElementById("txtCodigoC").value = "";
    document.getElementById("txtNombreC").value = "";
    document.getElementById("txtApellidoPaternoC").value = "";
    document.getElementById("txtApellidoMaternoC").value = "";
    document.getElementById("txtTelefonoC").value = "";
    document.getElementById("dtFechaNacimientoC").value = "";
    document.getElementById("txtDireccionC").value = "";
    document.getElementById("cbxTipoDocumentoC").value = "";
    document.getElementById("txtNumeroDocumentoC").value = "";
}
//FUNCTION FOR SELECCIONA FILA 
function SeleccionarFila(Fila) {
    if (Fila.classList.contains("SeleccionarFila")) {
        if (PermitirSeleccionarFila) {
            Fila.classList.remove("SeleccionarFila");
        }
    } else {
        if (PermitirSeleccionarFila) {
            if (Fila.cells[0].textContent === "CLI0000") {
                alert("⚠️");
            } else {
                //Borrar todas las filas seleccionadas de la tabla clientes
                document.querySelectorAll("#tblCliente tbody tr.SeleccionarFila").forEach(FilaActual => {
                    FilaActual.classList.remove("SeleccionarFila");
                });
                document.querySelectorAll("#tblClienteEliminado tbody tr.SeleccionarFila").forEach(FilaActual => {
                    FilaActual.classList.remove("SeleccionarFila");
                });
                Fila.classList.add("SeleccionarFila");
                //Validar si se selecciona una Fila de la tabla cliente para mostrar en los controles 
                if (document.querySelector("#tblCliente tbody tr.SeleccionarFila")) {
                    document.getElementById("txtCodigoC").value = Fila.cells[0].textContent;
                    document.getElementById("txtNombreC").value = Fila.cells[1].textContent;
                    document.getElementById("txtApellidoPaternoC").value = Fila.cells[2].textContent;
                    document.getElementById("txtApellidoMaternoC").value = Fila.cells[3].textContent;
                    document.getElementById("txtTelefonoC").value = Fila.cells[4].textContent;
                    document.getElementById("dtFechaNacimientoC").value = Fila.cells[5].textContent;
                    document.getElementById("txtDireccionC").value = Fila.cells[6].textContent;
                    document.getElementById("cbxTipoDocumentoC").value = Fila.cells[7].textContent;
                    document.getElementById("txtNumeroDocumentoC").value = Fila.cells[8].textContent;
                } else if (document.querySelector("#tblClienteEliminado tbody tr.SeleccionarFila")) {
                    document.getElementById("txtCodigoC").value = Fila.cells[0].textContent;
                    document.getElementById("txtNombreC").value = Fila.cells[1].textContent;
                    document.getElementById("txtApellidoPaternoC").value = Fila.cells[2].textContent;
                    document.getElementById("txtApellidoMaternoC").value = Fila.cells[3].textContent;
                    document.getElementById("txtTelefonoC").value = Fila.cells[4].textContent;
                    document.getElementById("dtFechaNacimientoC").value = Fila.cells[5].textContent;
                    document.getElementById("txtDireccionC").value = Fila.cells[6].textContent;
                    document.getElementById("cbxTipoDocumentoC").value = Fila.cells[7].textContent;
                    document.getElementById("txtNumeroDocumentoC").value = Fila.cells[8].textContent;
                }
            }
        }
    }
}
//FUNCTION VALIDAR CAMPOS
function ValidarCampos(Datos) {
    if (Datos.ClienteCodigo === "") {
        return "INGRESA UN CODIGO!!!⚠️";
    } else if (Datos.ClienteCodigo === "") {
        return "INGRESA UN NOMBRE!!⚠️";
    } else if (Datos.ClienteApellidoPaterno === "") {
        return "INGRESA UN APELLIDO PATERNO!!⚠️";
    } else if (Datos.ClienteApellidoMaterno === "") {
        return "INGRESA UN APELLIDO MATERNO!!⚠️";
    } else if (Datos.ClienteNumeroTelefono === "") {
        return "INGRESA UN NUMERO TELEFONICO!!⚠️";
    } else if (Datos.ClienteNumeroTelefono.toString().length !== 9) {
        return "INGRESA UN NUMERO DE 9 DIGITOS!!⚠️";
    } else if (Datos.ClienteFechaNacimiento === "") {
        return "INGRESA UNA FECHA DE NACIMIENTO!!⚠️";
    } else if (Datos.ClienteDireccion === "") {
        return "INGRESA UNA DIRECCIÓN!!⚠️";
    } else if (Datos.ClienteTipoDocumento === "") {
        return "SELECCIONA UN TIPO DE DOCUMENTO!!⚠️";
    } else if (Datos.ClienteNumeroDocumento === "") {
        return "INGRESA UN NUMERO DE DOCUMENTO!!⚠️";
    } else {
        return 1; //Todos los campos estan llenos 
    }
}



//FUNCTION ENVIARJ FETCH
async function EnviarFetch(Url, Metodo, Datos) {
    try {
        let Respuesta = await fetch(Url, {
            method: Metodo,
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(Datos)
        });
        if (!Respuesta.ok) {
            throw new Error(`Error ${Respuesta.status}: ${Respuesta.statusText}`);
        }
        let Mensaje = await Respuesta.json();
        return Mensaje;
    } catch (e) {
        throw e;
    }
}
//FUNCTION FOR REGISTRAR CLIENTE
async function ClienteRegistrar() {
    let btnRegistrar = document.getElementById("btnRegistrar");
    if (btnRegistrar.innerText === "REGISTRAR") {
        LimpiarCampos();
        OcultarBoton(false, false, true, true, true);
        OcultarControl(true, false, false, false, false, false, false, false, false);
        ClienteUltimoCodigo();
        btnRegistrar.innerHTML = "<img src='../Imagen/Icon/AgregarUsuario.png'>GUARDAR";
    } else if (btnRegistrar.innerText === "GUARDAR") {
//Obtener dotos
        let Datos = {
            Accion: "ClienteRegistrar",
            ClienteCodigo: document.getElementById("txtCodigoC").value,
            ClienteNombre: document.getElementById("txtNombreC").value,
            ClienteApellidoPaterno: document.getElementById("txtApellidoPaternoC").value,
            ClienteApellidoMaterno: document.getElementById("txtApellidoMaternoC").value,
            ClienteNumeroTelefono: document.getElementById("txtTelefonoC").value,
            ClienteFechaNacimiento: document.getElementById("dtFechaNacimientoC").value,
            ClienteDireccion: document.getElementById("txtDireccionC").value,
            ClienteTipoDocumento: document.getElementById("cbxTipoDocumentoC").value,
            ClienteNumeroDocumento: document.getElementById("txtNumeroDocumentoC").value
        };
        //Validar campos
        if (ValidarCampos(Datos) === 1) {
            try {
                let Mensaje = await EnviarFetch("../Controlador/ClienteControlador.php", "POST", Datos);

                if (Mensaje.sms) {
                    alert(Mensaje.sms);
                    window.location.href = "frmCliente.php";
                } else if (Mensaje.error) {
                    alert(Mensaje.error);
                }
            } catch (e) {
                alert(e.stack);
            }
        } else {
            alert(ValidarCampos(Datos));
        }
    }
}
//FUNCTION FOR CANCELAR
function ClienteCancelar() {
    LimpiarCampos();
    OcultarControl(true, true, true, true, true, true, true, true, true);
    OcultarBoton(false, true, false, false, false);
    OcultarTabla(false, true);
    PermitirSeleccionarFila = true;
    document.getElementById("btnRegistrar").innerHTML = "<img src='../Imagen/Icon/AgregarUsuario.png'>REGISTRAR";
    document.getElementById("btnModificar").innerHTML = "<img src='../Imagen/Icon/ActualizarUsuario.png'>MODIFICAR";
    document.getElementById("btnEliminados").innerHTML = "<img src='../Imagen/Icon/listaEliminado.png'>ELIMINADOS";
}
//FUNCTION FOR MODIFICAR CUSTOMER
async function ClienteModificar() {
    //Obtener el boton
    let btnModificar = document.getElementById("btnModificar");
    if (btnModificar.innerText === "MODIFICAR") {
        if (document.querySelector("#tblCliente tbody tr.SeleccionarFila")) {
            btnModificar.innerHTML = "<img src='../Imagen/Icon/ActualizarUsuario.png'>GUARDAR";
            OcultarControl(true, false, false, false, false, false, false, false, false);
            OcultarBoton(true, false, false, true, true);
            PermitirSeleccionarFila = false;
        } else {
            alert("SELECCIONA UN CLIENTE PARA MODIFICAR SUS DATOS⚠️");
        }
    } else if (btnModificar.innerText === "GUARDAR") {
        let Datos = {
            Accion: "ClienteModificar",
            ClienteCodigo: document.getElementById("txtCodigoC").value,
            ClienteNombre: document.getElementById("txtNombreC").value,
            ClienteApellidoPaterno: document.getElementById("txtApellidoPaternoC").value,
            ClienteApellidoMaterno: document.getElementById("txtApellidoMaternoC").value,
            ClienteNumeroTelefono: document.getElementById("txtTelefonoC").value,
            ClienteFechaNacimiento: document.getElementById("dtFechaNacimientoC").value,
            ClienteDireccion: document.getElementById("txtDireccionC").value,
            ClienteTipoDocumento: document.getElementById("cbxTipoDocumentoC").value,
            ClienteNumeroDocumento: document.getElementById("txtNumeroDocumentoC").value
        };
        //Validar campos
        if (ValidarCampos(Datos) === 1) {
            try {
                let Mensaje = await EnviarFetch("../Controlador/ClienteControlador.php", "POST", Datos);
                if (Mensaje.sms) {
                    alert(Mensaje.sms);
                    window.location.href = "frmCliente.php";
                } else if (Mensaje.error) {
                    alert(Mensaje.error);
                }
            } catch (e) {
                alert(e.stack);
            }
        } else {
            alert(ValidarCampos(Datos));
        }
    }
}
//FUNCTION FOR DELETE CUSTOMER
async function ClienteEliminar() {
    if (document.querySelector("#tblCliente tbody tr.Seleccionarfila")) {
        let Datos = {
            Accion: "ClienteEliminar",
            ClienteCodigo: document.getElementById("txtCodigoC").value
        };
        let Mensaje = await EnviarFetch("../Controlador/ClienteControlador.php", "POST", Datos);
        console.log(Mensaje);
        if (Mensaje.sms) {
            alert(Mensaje.sms);
            window.location.href = "frmCliente.php";
        } else if (Mensaje.sms1) {
            alert(Mensaje.sms1);
        } else if (Mensaje.error) {
            alert(Mensaje.error);
        }
    } else {
        alert("SELECCIONA UN CLIENTE PARA ELIMINARLO⚠️");
    }
}
//FUNCTION FOR RECUPERAR CUSTOMER
async function ClienteRecuperar() {
    //Obtener el boton de eliminados
    let btnEliminados = document.getElementById("btnEliminados");
    if (btnEliminados.innerText === "ELIMINADOS") {
        if (document.querySelector("#tblClienteEliminado tbody tr")) {
            OcultarBoton(true, false, true, true, false);
            OcultarTabla(true, false);
            btnEliminados.innerHTML = "<img src='../Imagen/Icon/restaurar.png'>RECUPERAR";
        } else {
            alert("NO HAY CLIENTES ELIMINADOS⚠️");
        }
    } else if (btnEliminados.innerText === "RECUPERAR") {
        if (document.querySelector("#tblClienteEliminado tbody tr.SeleccionarFila")) {
            try {
                let Datos = {
                    Accion: "ClienteRecuperar",
                    ClienteCodigo: document.getElementById("txtCodigoC").value
                };
                let Mensaje = await EnviarFetch("../Controlador/ClienteControlador.php", "POST", Datos);
                if (Mensaje.sms) {
                    alert(Mensaje.sms);
                    window.location.href = "frmCliente.php";
                } else if (Mensaje.error) {
                    alert(Mensaje.error);
                }
            } catch (e) {
                alert(e.stack);
            }
        } else {
            alert("SELECCIONA UN CLIENTE PARA RECUPERARLO⚠️");
        }
    }
}








//FUNCTION FOR LIST CLIENT
async function ClienteListar() {
    try {
        let Datos = {
            Accion: "ClienteListar"
        };
        let Mensaje = await EnviarFetch("../Controlador/ClienteControlador.php", "POST", Datos);
        if (Mensaje.sms) {
            //Obtener los clientes
            let Clientes = Mensaje.sms;
            //Obtener el tbody de la tabla cliente
            let tbody = document.querySelector("#tblCliente tbody");
            //Recorrere el array para mostrar los clientes
            for (let i = Clientes.length - 1; i >= 0; i--) {
                //Insertamos una fila en el tbody de la tabla cliente
                let Fila = tbody.insertRow();
                //Darle un evento onclick a la fila 
                Fila.onclick = function () {
                    SeleccionarFila(this);
                };
                Fila.insertCell().innerText = Clientes[i].ClienteCodigo;
                Fila.insertCell().innerText = Clientes[i].ClienteNombre;
                Fila.insertCell().innerText = Clientes[i].ClienteApellidoPaterno;
                Fila.insertCell().innerText = Clientes[i].ClienteApellidoMaterno;
                Fila.insertCell().innerText = Clientes[i].ClienteNumeroTelefono;
                let Fecha = new Date(Clientes[i].ClienteFechaNacimiento.date);
                Fila.insertCell().innerText = Fecha.toISOString().split('T')[0];
                Fila.insertCell().innerText = Clientes[i].ClienteDireccion;
                Fila.insertCell().innerText = Clientes[i].ClienteTipoDocumento;
                Fila.insertCell().innerText = Clientes[i].ClienteNumeroTelefono;
            }
        } else if (Mensaje.error) {

        }
    } catch (e) {
        alert(e.stack);
    }

}
//FUNCTION FOR LIST CUSTOMER DELETE
async function ClienteListarEliminado() {
    try {
        let Datos = {
            Accion: "ClienteListarEliminado"
        };
        let Mensaje = await EnviarFetch("../Controlador/ClienteControlador.php", "POST", Datos);
        if (Mensaje.sms) {
            let Clientes = Mensaje.sms;
            let tbody = document.querySelector("#tblClienteEliminado tbody");
            for (let i = Clientes.length - 1; i >= 0; i--) {
                let Fila = tbody.insertRow();
                Fila.onclick = function () {
                    SeleccionarFila(this);
                };
                Fila.insertCell().innerText = Clientes[i].ClienteCodigo;
                Fila.insertCell().innerText = Clientes[i].ClienteNombre;
                Fila.insertCell().innerText = Clientes[i].ClienteApellidoPaterno;
                Fila.insertCell().innerText = Clientes[i].ClienteApellidoMaterno;
                Fila.insertCell().innerText = Clientes[i].ClienteNumeroTelefono;
                let ClienteFechaNacimiento = new Date(Clientes[i].ClienteFechaNacimiento.date);
                Fila.insertCell().innerText = ClienteFechaNacimiento.toISOString().split('T')[0];
                Fila.insertCell().innerText = Clientes[i].ClienteDireccion;
                Fila.insertCell().innerText = Clientes[i].ClienteTipoDocumento;
                Fila.insertCell().innerText = Clientes[i].ClienteNumeroDocumento;
            }
        } else if (Mensaje.error) {
            alert(Mensaje.error);
        }
    } catch (e) {
        alert(e.stack);
    }

}
//FUNCTION FOR OBTENER CODIGO CLIENTE NUEVO
async function ClienteUltimoCodigo() {
    try {
        let Datos = {
            Accion: "ClienteUltimoCodigo"
        };
        let Mensaje = await EnviarFetch("../Controlador/ClienteControlador.php", "POST", Datos);
        if (Mensaje.sms) {
            let Cliente = Mensaje.sms;
            let CodigoOld = Cliente.ClienteCodigo;
            let Prefijo = CodigoOld.slice(0, 3);
            let Numero = CodigoOld.slice(3);
            let NumeroInt = parseInt(Numero, 10) + 1;
            let NumeroNow = NumeroInt.toString().padStart("4", 0);
            let CodigoNuevo = Prefijo + NumeroNow;
            document.getElementById("txtCodigoC").value = CodigoNuevo;
        } else if (Mensaje.error) {
            alert(Mensaje.error);
        }
    } catch (e) {
        alert(e.stack);
    }
}






