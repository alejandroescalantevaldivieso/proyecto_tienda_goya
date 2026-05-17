//PARA PERMITIR O NO SELECCIONA FILA
let PermitirSeleccionaFila = true;//true:se puede seleccionar
//ASIGNAR ONCLICK ALOS BOTONES
document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("btnRegistrar").onclick = RolInsertar;
    document.getElementById("btnCancelar").onclick = RolCancelar;
    document.getElementById("btnModificar").onclick = RolModificar;
    document.getElementById("btnEliminar").onclick = RolEliminar;
    document.getElementById("btnEliminados").onclick = RolRecuperar;
});

//FUNCTION FOR OCULTAR BOTONES
function OcultarBoton(btnRegistrar, btnCancelar, btnModificar, btnEliminar, btnEliminados) {
    document.getElementById("btnRegistrar").disabled = btnRegistrar;
    document.getElementById("btnCancelar").disabled = btnCancelar;
    document.getElementById("btnModificar").disabled = btnModificar;
    document.getElementById("btnEliminar").disabled = btnEliminar;
    document.getElementById("btnEliminados").disabled = btnEliminados;
}

//FUNCTION FOR OCULTAR CONTROLES
function OcultarControles(txtCodigo, txtNombre, txaDescripcion) {
    document.getElementById("txtCodigo").disabled = txtCodigo;
    document.getElementById("txtNombre").disabled = txtNombre;
    document.getElementById("txaDescripcion").disabled = txaDescripcion;
}

//FUNCTION FOR OCULTA TABLAS
function OcultarTabla(tblRol, tblRolEliminado) {
    if (tblRol === true) {
        document.getElementById("PtblRol").classList.add("Ocultar");
    } else if (tblRol === false) {
        document.getElementById("PtblRol").classList.remove("Ocultar");
    }
    if (tblRolEliminado === true) {
        document.getElementById("PtblRolEliminado").classList.add("Ocultar");
    } else if (tblRolEliminado === false) {
        document.getElementById("PtblRolEliminado").classList.remove("Ocultar");
    }
}

//FUNCTION FOR VALIDAR CONTROLES
function ValidarCampos(Datos) {
    if (Datos.RolCodigo === "") {
        return "Campo Codigo sin datos ❌";
    } else if (Datos.RolNombre === "") {
        return "Campo Nombre sin datos ❌";
    } else if (Datos.RolDescripcion === "") {
        return "Campo Descripcion sin datos ❌";
    }
    return 1;//Todos los campos esta completos
}

//FUNCTION FOR SELECCIONA FILA
function SeleccionarFila(Fila) {
    if (Fila.classList.contains("SeleccionarFila")) {
        if (PermitirSeleccionaFila === true) {
            Fila.classList.remove("SeleccionarFila");
        }
    } else {
        if (PermitirSeleccionaFila === true) {
            document.querySelectorAll("#tblRol tbody tr").forEach(FilaActual => {
                FilaActual.classList.remove("SeleccionarFila");
            });
            document.querySelectorAll("#tblRolEliminado tbody tr").forEach(FilaActual => {
                FilaActual.classList.remove("SeleccionarFila");
            });
            Fila.classList.add("SeleccionarFila");
            document.getElementById("txtCodigo").value = Fila.cells[0].textContent;
            document.getElementById("txtNombre").value = Fila.cells[1].textContent;
            document.getElementById("txaDescripcion").value = Fila.cells[2].textContent;
        }
    }
}

//FUNCTION FOR LIMPIAR CAMPOS
function LimpiarCampos() {
    document.getElementById("txtCodigo").value = "";
    document.getElementById("txtNombre").value = "";
    document.getElementById("txaDescripcion").value = "";
}

//FUNCTION FOR ENVIAR FETCH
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

//FUNCTION FOR INSERTAR ROL
async function RolInsertar() {
    if (document.getElementById("btnRegistrar").innerText === "REGISTRAR") {
        document.getElementById("btnRegistrar").innerHTML = "<img src='../Imagen/Icon/agregar.png'>GUARDAR";
        OcultarBoton(false, false, true, true, true);
        OcultarControles(true, false, false);
        LimpiarCampos();
        RolUltimoCodigo();
    } else if (document.getElementById("btnRegistrar").innerText === "GUARDAR") {
        let Datos = {
            Accion: "RolInsertar",
            RolCodigo: document.getElementById("txtCodigo").value,
            RolNombre: document.getElementById("txtNombre").value,
            RolDescripcion: document.getElementById("txaDescripcion").value
        };
        if (ValidarCampos(Datos) === 1) {
            let Mensaje = await EnviarFetch("../Controlador/RolControlador.php", "POST", Datos);
            if (Mensaje.sms) {
                alert(Mensaje.sms);
                document.getElementById("btnRegistrar").innerHTML = "<img src='../Imagen/Icon/agregar.png'>REGISTRAR";
                window.location.href = "frmRol.php";
            } else if (Mensaje.error) {
                alert(Mensaje.error);
            }
        } else {
            alert(ValidarCampos(Datos));
        }
    }
}

//FUNCTION FOR CANCELAR
function RolCancelar() {
    if (document.querySelector("#tblRolEliminado tbody tr.SeleccionarFila")) {
        alert("No Seleccione Ningun Rol Por Favor ⚠️");
    } else {
        LimpiarCampos();
        OcultarBoton(false, true, false, false, false);
        OcultarControles(true, true, true);
        OcultarTabla(false,true);
        document.getElementById("btnRegistrar").innerHTML = "<img src='../Imagen/Icon/agregar.png'>REGISTRAR";
        document.getElementById("btnModificar").innerHTML = "<img src='../Imagen/Icon/actualizar (1).png'>MODIFICAR";
        document.getElementById("btnEliminados").innerHTML = "<img src='../Imagen/Icon/listaEliminado.png'>ELIMINADOS";
    }
}

//FUNCTION FOR MODIFICAR
async function RolModificar() {
    if (document.querySelector("#tblRol tbody tr.SeleccionarFila")) {
        if (document.getElementById("btnModificar").innerText === "MODIFICAR") {
            document.getElementById("btnModificar").innerHTML = "<img src='../Imagen/Icon/actualizar (1).png'>GUARDAR";
            OcultarBoton(true, false, false, true, true);
            OcultarControles(true, false, false);
        } else if (document.getElementById("btnModificar").innerText === "GUARDAR") {
            try {
                //Obtenemos los datos
                let Datos = {
                    Accion: "RolModificar",
                    RolCodigo: document.getElementById("txtCodigo").value,
                    RolNombre: document.getElementById("txtNombre").value,
                    RolDescripcion: document.getElementById("txaDescripcion").value
                };
                //Validamos datos llenos
                if (ValidarCampos(Datos) === 1) {
                    //Enviamos el fetch y recibmos el mensaje
                    let Mensaje = await EnviarFetch("../Controlador/RolControlador.php", "POST", Datos);
                    if (Mensaje.sms) {
                        alert(Mensaje.sms);
                        document.getElementById("btnModificar").innerHTML = "<img src='../Imagen/Icon/actualizar (1).png'>MODIFICAR";
                        window.location.href = "frmRol.php";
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
    } else {
        alert("Selecciona el rol a modificar ⚠️");
    }



}

//FUNCTION FOR DELETE
async function RolEliminar() {
    if (document.querySelector("#tblRol tbody  tr.SeleccionarFila")) {
        try {
            //Obtener datos
            let Datos = {
                Accion: "RolEliminar",
                RolCodigo: document.getElementById("txtCodigo").value
            };
            //Enviar el fetch y recibirlo
            let Mensaje = await EnviarFetch("../Controlador/RolControlador.php", "POST", Datos);
            if (Mensaje.sms) {
                alert(Mensaje.sms);
                window.location.href = "frmRol.php";
            } else if (Mensaje.error) {
                alert(Mensaje.error);
            }
        } catch (e) {
            alert(e.stack);
        }

    } else {
        alert("Seleccionar el Rol a Eliminar Por Favor ⚠️");
    }
}

//FUNCTION FOR RECUPERAR
async function RolRecuperar() {
    if (!document.querySelector("#tblRolEliminado tbody tr")) {
        alert("No hay Roles para recuperar.....");
    } else {
        if (!document.querySelector("#tblRol tbody tr.SeleccionarFila")) {
            if (document.getElementById("btnEliminados").innerText === "ELIMINADOS") {
                document.getElementById("btnEliminados").innerHTML = "<img src='../Imagen/Icon/restaurar.png'>RECUPERAR";
                OcultarTabla(true, false);
                OcultarBoton(true, false, true, true, false);
            } else if (document.getElementById("btnEliminados").innerText === "RECUPERAR") {
                if (document.querySelector("#tblRolEliminado tbody tr.SeleccionarFila")) {
                    //Obtener los datos
                    let Datos = {
                        Accion: "RolRecuperar",
                        RolCodigo: document.getElementById("txtCodigo").value
                    };
                    //EnviarFetch y recibir respuesta
                    let Mensaje = await EnviarFetch("../Controlador/RolControlador.php", "POST", Datos);
                    if (Mensaje.sms) {
                        alert(Mensaje.sms);
                        window.location.href = "frmRol.php";
                    } else if (Mensaje.error) {
                        alert(Mensaje.error);
                    }
                } else {
                    alert("Seleccionar un Rol para recuperarlo ⚠️");
                }
            }
        } else {
            alert("No seleccione ninguna fila por favor ⚠️");
        }
    }

}

//FUNCTION FOR LISTAR ROL
async function RolListar() {
    let Datos = {
        Accion: "RolListar"
    };
    try {
        let Mensaje = await EnviarFetch("../Controlador/RolControlador.php", "POST", Datos);
        if (Mensaje.sms) {
            //Obtner el tbody de la tabla de rol 
            let tbody = document.querySelector("#tblRol tbody");
            let Roles = Mensaje.sms;
            for (let i = Roles.length - 1; i >= 0; i--) {
                let Fila = tbody.insertRow();
                Fila.onclick = function () {
                    SeleccionarFila(this);
                };
                Fila.insertCell().innerText = Roles[i].RolCodigo;
                Fila.insertCell().innerText = Roles[i].RolNombre;
                Fila.insertCell().innerText = Roles[i].RolDescripcion;
            }
        } else if (Mensaje.error) {
            alert(Mensaje.error);
        }
    } catch (e) {
        alert(e.stack);
    }

}

//FUNCTION FOR LISTAR ROL ELIMINADO
async function RolListarEliminado() {
    try {
        //Datos
        let Datos = {
            Accion: "RolListarEliminado"
        };
        let Mensaje = await EnviarFetch("../Controlador/RolControlador.php", "POST", Datos);
        if (Mensaje.sms) {
            //Obtenemos el tbody de la tabla eliminados
            let tbody = document.querySelector("#tblRolEliminado tbody");
            //Obtener el array con los roles eliminados
            let Roles = Mensaje.sms;
            //Recorrer todo los roles y mostrarlos en la tabla de forma desc
            for (let i = Roles.length - 1; i >= 0; i--) {
                //insertamos una fila en el tbody 
                let Fila = tbody.insertRow();
                Fila.onclick = function () {
                    SeleccionarFila(this);
                };
                Fila.insertCell().innerText = Roles[i].RolCodigo;
                Fila.insertCell().innerText = Roles[i].RolNombre;
                Fila.insertCell().innerText = Roles[i].RolDescripcion;
            }
        } else if (Mensaje.error) {
            alert(Mensaje.error);
        }
    } catch (e) {
        alert(e.stack);
    }

}

//FUNCTION FOR OBTENER ULTIMO CODIGO Y GENERARLO AUTOMATICAMENTE
async function RolUltimoCodigo() {
    let Datos = {
        Accion: "RolUltimoCodigo"
    };
    try {
        let Mensaje = await EnviarFetch("../Controlador/RolControlador.php", "POST", Datos);
        if (Mensaje.sms) {
            let Rol = Mensaje.sms;
            if (Rol.length === 0) {
                document.getElementById("txtCodigo").value = "ROL0001";
            } else {
                let CodigoOld = Rol.RolCodigo;
                let Prefijo = CodigoOld.slice(0, 3);                
                let Numero = CodigoOld.slice(3);                
                let NumeroInt = parseInt(Numero, 10);
                let Codigo = NumeroInt + 1; 
                let NumeroNuevo = Codigo.toString().padStart("4", 0);
                let CodigoNuevo = Prefijo + NumeroNuevo;
                document.getElementById("txtCodigo").value = CodigoNuevo;
            }
        } else if (Mensaje.error) {
            alert(Mensaje.error);
        }
    } catch (e) {
        alert(e.stack);
    }
}
