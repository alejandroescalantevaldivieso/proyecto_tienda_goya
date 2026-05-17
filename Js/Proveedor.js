//VARIABLE PARA PERMITIR O NO SELECCIONAR UNA FILA
let PermitirSeleccionarFila = true;

document.addEventListener("DOMContentLoaded", function () {
    OcultarControl(true, true, true, true);
    OcultarBoton(false, true, false, false, false);
    OcultarTabla(false, true);

    ProveedorListar();
    ProveedorListarEliminado();
    BuscarProveedor();
    BuscarProveedorEliminado();

    document.getElementById("btnRegistrar").onclick = ProveedorRegistrar;
    document.getElementById("btnCancelar").onclick = ProveedorCancelar;
    document.getElementById("btnModificar").onclick = ProveedorModificar;
    document.getElementById("btnEliminar").onclick = ProveedorEliminar;
    document.getElementById("btnEliminados").onclick = ProveedorRecuperar;
});

//FUNCTION FOR OCULTAR CONTROLES
function OcultarControl(txtCodigoPr, txtRazonSocialPr, txtDireccionPr, txtTelefonoPr) {
    document.getElementById("txtCodigoPr").disabled = txtCodigoPr;
    document.getElementById("txtRazonSocialPr").disabled = txtRazonSocialPr;
    document.getElementById("txtDireccionPr").disabled = txtDireccionPr;
    document.getElementById("txtTelefonoPr").disabled = txtTelefonoPr;
}
//FUNCTION FOR OCULTAR BOTONES
function OcultarBoton(btnRegistrar, btnCancelar, btnModificar, btnEliminar, btnEliminados) {
    document.getElementById("btnRegistrar").disabled = btnRegistrar;
    document.getElementById("btnCancelar").disabled = btnCancelar;
    document.getElementById("btnModificar").disabled = btnModificar;
    document.getElementById("btnEliminar").disabled = btnEliminar;
    document.getElementById("btnEliminados").disabled = btnEliminados;
}
//FUNCTION FOR OCULTAR TABLAS
function OcultarTabla(tblProveedor, tblProveedorEliminado) {
    if (tblProveedor) {
        document.querySelector(".PTablaProveedor").classList.add("Ocultar");
    } else {
        document.querySelector(".PTablaProveedor").classList.remove("Ocultar");
    }
    if (tblProveedorEliminado) {
        document.querySelector(".PTablaProveedorEliminado").classList.add("Ocultar");
    } else {
        document.querySelector(".PTablaProveedorEliminado").classList.remove("Ocultar");
    }
}
//FUNCTION FOR LIMPIAR CAMPOS
function LimpiarCampos() {
    document.getElementById("txtCodigoPr").value = "";
    document.getElementById("txtRazonSocialPr").value = "";
    document.getElementById("txtDireccionPr").value = "";
    document.getElementById("txtTelefonoPr").value = "";
}
//FUNCTION FOR SELECCIONAR FILA
function SeleccionarFila(Fila) {
    if (Fila.classList.contains("SeleccionarFila")) {
        if (PermitirSeleccionarFila) {
            Fila.classList.remove("SeleccionarFila");
        }
    } else {
        if (PermitirSeleccionarFila) {
            document.querySelectorAll("#tblProveedor tbody tr.SeleccionarFila").forEach(f => f.classList.remove("SeleccionarFila"));
            document.querySelectorAll("#tblProveedorEliminado tbody tr.SeleccionarFila").forEach(f => f.classList.remove("SeleccionarFila"));
            Fila.classList.add("SeleccionarFila");

            if (document.querySelector("#tblProveedor tbody tr.SeleccionarFila")) {
                document.getElementById("txtCodigoPr").value = Fila.cells[0].textContent;
                document.getElementById("txtRazonSocialPr").value = Fila.cells[1].textContent;
                document.getElementById("txtDireccionPr").value = Fila.cells[2].textContent;
                document.getElementById("txtTelefonoPr").value = Fila.cells[3].textContent;
            } else if (document.querySelector("#tblProveedorEliminado tbody tr.SeleccionarFila")) {
                document.getElementById("txtCodigoPr").value = Fila.cells[0].textContent;
                document.getElementById("txtRazonSocialPr").value = Fila.cells[1].textContent;
                document.getElementById("txtDireccionPr").value = Fila.cells[2].textContent;
                document.getElementById("txtTelefonoPr").value = Fila.cells[3].textContent;
            }
        }
    }
}
//FUNCTION FOR CANCELAR
function ProveedorCancelar() {
    LimpiarCampos();
    OcultarControl(true, true, true, true);
    OcultarBoton(false, true, false, false, false);
    OcultarTabla(false, true);
    PermitirSeleccionarFila = true;
    document.getElementById("btnRegistrar").innerHTML = "<img src='../Imagen/Icon/AgregarUsuario.png'>REGISTRAR";
    document.getElementById("btnModificar").innerHTML = "<img src='../Imagen/Icon/ActualizarUsuario.png'>MODIFICAR";
    document.getElementById("btnEliminados").innerHTML = "<img src='../Imagen/Icon/listaEliminado.png'>ELIMINADOS";
}
//FUNCTION FOR VALIDAR CAMPOS
function ValidarCampos(Datos) {
    if (Datos.ProveedorCodigo === "") {
        return "INGRESA UN CÓDIGO!! ⚠️";
    } else if (Datos.ProveedorRazonSocial === "") {
        return "INGRESA UNA RAZÓN SOCIAL!! ⚠️";
    } else if (Datos.ProveedorDireccion === "") {
        return "INGRESA UNA DIRECCIÓN!! ⚠️";
    } else if (Datos.ProveedorTelefono === "") {
        return "INGRESA UN TELÉFONO!! ⚠️";
    } else {
        return 1;
    }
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
//FUNCTION FOR REGISTRAR PROVEEDOR
async function ProveedorRegistrar() {
    let btn = document.getElementById("btnRegistrar");
    if (btn.innerText === "REGISTRAR") {
        LimpiarCampos();
        OcultarBoton(false, false, true, true, true);
        OcultarControl(true, false, false, false);
        ProveedorUltimoCodigo();
        btn.innerHTML = "<img src='../Imagen/Icon/AgregarUsuario.png'>GUARDAR";
    } else if (btn.innerText === "GUARDAR") {
        let Datos = {
            Accion: "ProveedorRegistrar",
            ProveedorCodigo: document.getElementById("txtCodigoPr").value,
            ProveedorRazonSocial: document.getElementById("txtRazonSocialPr").value,
            ProveedorDireccion: document.getElementById("txtDireccionPr").value,
            ProveedorTelefono: document.getElementById("txtTelefonoPr").value
        };
        if (ValidarCampos(Datos) === 1) {
            try {
                let Mensaje = await EnviarFetch("../Controlador/ProveedorControlador.php", "POST", Datos);
                if (Mensaje.sms) {
                    alert(Mensaje.sms);
                    window.location.href = "frmProveedor.php";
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
//FUNCTION FOR MODIFICAR PROVEEDOR
async function ProveedorModificar() {
    let btn = document.getElementById("btnModificar");
    if (btn.innerText === "MODIFICAR") {
        if (document.querySelector("#tblProveedor tbody tr.SeleccionarFila")) {
            btn.innerHTML = "<img src='../Imagen/Icon/ActualizarUsuario.png'>GUARDAR";
            OcultarControl(true, false, false, false);
            OcultarBoton(true, false, false, true, true);
            PermitirSeleccionarFila = false;
        } else {
            alert("SELECCIONA UN PROVEEDOR PARA MODIFICAR SUS DATOS⚠️");
        }
    } else if (btn.innerText === "GUARDAR") {
        let Datos = {
            Accion: "ProveedorModificar",
            ProveedorCodigo: document.getElementById("txtCodigoPr").value,
            ProveedorRazonSocial: document.getElementById("txtRazonSocialPr").value,
            ProveedorDireccion: document.getElementById("txtDireccionPr").value,
            ProveedorTelefono: document.getElementById("txtTelefonoPr").value
        };
        if (ValidarCampos(Datos) === 1) {
            try {
                let Mensaje = await EnviarFetch("../Controlador/ProveedorControlador.php", "POST", Datos);
                if (Mensaje.sms) {
                    alert(Mensaje.sms);
                    window.location.href = "frmProveedor.php";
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
//FUNCTION FOR ELIMINAR PROVEEDOR
async function ProveedorEliminar() {
    if (document.querySelector("#tblProveedor tbody tr.SeleccionarFila")) {
        let Datos = {
            Accion: "ProveedorEliminar",
            ProveedorCodigo: document.getElementById("txtCodigoPr").value
        };
        let Mensaje = await EnviarFetch("../Controlador/ProveedorControlador.php", "POST", Datos);
        if (Mensaje.sms) {
            alert(Mensaje.sms);
            window.location.href = "frmProveedor.php";
        } else if (Mensaje.error) {
            alert(Mensaje.error);
        }
    } else {
        alert("SELECCIONA UN PROVEEDOR PARA ELIMINARLO⚠️");
    }
}
//FUNCTION FOR RECUPERAR PROVEEDOR
async function ProveedorRecuperar() {
    let btn = document.getElementById("btnEliminados");
    if (btn.innerText === "ELIMINADOS") {
        if (document.querySelector("#tblProveedorEliminado tbody tr")) {
            OcultarBoton(true, false, true, true, false);
            OcultarTabla(true, false);
            btn.innerHTML = "<img src='../Imagen/Icon/restaurar.png'>RECUPERAR";
        } else {
            alert("NO HAY PROVEEDORES ELIMINADOS⚠️");
        }
    } else if (btn.innerText === "RECUPERAR") {
        if (document.querySelector("#tblProveedorEliminado tbody tr.SeleccionarFila")) {
            let Datos = {
                Accion: "ProveedorRecuperar",
                ProveedorCodigo: document.getElementById("txtCodigoPr").value
            };
            let Mensaje = await EnviarFetch("../Controlador/ProveedorControlador.php", "POST", Datos);
            if (Mensaje.sms) {
                alert(Mensaje.sms);
                window.location.href = "frmProveedor.php";
            } else if (Mensaje.error) {
                alert(Mensaje.error);
            }
        } else {
            alert("SELECCIONA UN PROVEEDOR PARA RECUPERARLO⚠️");
        }
    }
}
//FUNCTION FOR LISTAR PROVEEDOR
async function ProveedorListar() {
    let Datos = {Accion: "ProveedorListar"};
    let Mensaje = await EnviarFetch("../Controlador/ProveedorControlador.php", "POST", Datos);
    if (Mensaje.sms) {
        let Proveedores = Mensaje.sms;
        let tbody = document.querySelector("#tblProveedor tbody");
        tbody.innerHTML = "";
        for (let i = Proveedores.length - 1; i >= 0; i--) {
            let fila = tbody.insertRow();
            fila.onclick = function () {
                SeleccionarFila(this);
            };
            fila.insertCell().innerText = Proveedores[i].ProveedorCodigo;
            fila.insertCell().innerText = Proveedores[i].ProveedorRazonSocial;
            fila.insertCell().innerText = Proveedores[i].ProveedorDireccion;
            fila.insertCell().innerText = Proveedores[i].ProveedorTelefono;            
        }
    }
}
//FUNCTION FOR LISTAR PROVEEDOR ELIMINADO
async function ProveedorListarEliminado() {
    let Datos = {Accion: "ProveedorListarEliminado"};
    let Mensaje = await EnviarFetch("../Controlador/ProveedorControlador.php", "POST", Datos);
    if (Mensaje.sms) {
        let Proveedores = Mensaje.sms;
        let tbody = document.querySelector("#tblProveedorEliminado tbody");
        tbody.innerHTML = "";
        for (let i = Proveedores.length - 1; i >= 0; i--) {
            let fila = tbody.insertRow();
            fila.onclick = function () {
                SeleccionarFila(this);
            };
            fila.insertCell().innerText = Proveedores[i].ProveedorCodigo;
            fila.insertCell().innerText = Proveedores[i].ProveedorRazonSocial;
            fila.insertCell().innerText = Proveedores[i].ProveedorDireccion;
            fila.insertCell().innerText = Proveedores[i].ProveedorTelefono;            
        }
    }
}
//FUNCTION FOR ULTIMO CODIGO PROVEEDOR
async function ProveedorUltimoCodigo() {
    let Datos = {Accion: "ProveedorUltimoCodigo"};
    let Mensaje = await EnviarFetch("../Controlador/ProveedorControlador.php", "POST", Datos);
    if (Mensaje.sms) {
        let Codigo = Mensaje.sms.ProveedorCodigo;
        if (Codigo === "") {
            document.getElementById("txtCodigoPr").value = "PRO0001";
            return;
        }
        let Prefijo = Codigo.slice(0, 4);
        let Numero = parseInt(Codigo.slice(4)) + 1;
        let CodigoNuevo = Prefijo + Numero.toString().padStart('4', 0);
        document.getElementById("txtCodigoPr").value = CodigoNuevo;
    } else if (Mensaje.error) {
        alert(Mensaje.error);
    }
}
//FUNCTION FOR BUSCAR PROVEEDOR
function BuscarProveedor() {
    document.getElementById("txtBuscarProveedor").addEventListener("input", function () {
        let Valor = this.value.trim().toLowerCase();
        let Filas = document.querySelectorAll("#tblProveedor tbody tr");
        Filas.forEach(Fila => {
            let Codigo = Fila.cells[0].textContent.toLowerCase();
            if (Codigo.includes(Valor)) {
                Fila.style.display = "";
            } else {
                Fila.style.display = "none";
            }
        });
    });
}
//FUNCTION FOR BUSCAR PROVEEDOR ELIMINADO
function BuscarProveedorEliminado() {
    document.getElementById("txtBuscarProveedorEliminado").addEventListener("input", function () {
        let Valor = this.value.trim().toLowerCase();
        let Filas = document.querySelectorAll("#tblProveedorEliminado tbody tr");
        Filas.forEach(Fila => {
            let Codigo = Fila.cells[0].textContent.toLowerCase();
            if (Codigo.includes(Valor)) {
                Fila.style.display = "";
            } else {
                Fila.style.display = "none";
            }
        });
    });
}


