document.addEventListener("DOMContentLoaded", function () {
    OcultarControl(true, true, true);
    OcultarBoton(false, true, false, false, false);
    OcultarTabla(false, true);

    CategoriaListar();
    CategoriaListarEliminado();
    BuscarCategoria();
    BuscarCategoriaEliminado();

    document.getElementById("btnRegistrar").onclick = CategoriaRegistrar;
    document.getElementById("btnCancelar").onclick = CategoriaCancelar;
    document.getElementById("btnModificar").onclick = CategoriaModificar;
    document.getElementById("btnEliminar").onclick = CategoriaEliminar;
    document.getElementById("btnEliminados").onclick = CategoriaRecuperar;
});

//VARIABLE PARA PERMITIR O NO SELECCIONAR UNA FILA
let PermitirSeleccionarFila = true;

//FUNCTION FOR OCULTAR CONTROLES
function OcultarControl(txtCodigoCa, txtTipoCa, txtDescripcionCa) {
    document.getElementById("txtCodigoCa").disabled = txtCodigoCa;
    document.getElementById("txtTipoCa").disabled = txtTipoCa;
    document.getElementById("txtDescripcionCa").disabled = txtDescripcionCa;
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
function OcultarTabla(tblCategoria, tblCategoriaEliminado) {
    if (tblCategoria) {
        document.querySelector(".PTablaCategoria").classList.add("Ocultar");
    } else {
        document.querySelector(".PTablaCategoria").classList.remove("Ocultar");
    }
    if (tblCategoriaEliminado) {
        document.querySelector(".PTablaCategoriaEliminado").classList.add("Ocultar");
    } else {
        document.querySelector(".PTablaCategoriaEliminado").classList.remove("Ocultar");
    }
}
//FUNCTION LIMPIAR CAMPOS 
function LimpiarCampos() {
    document.getElementById("txtCodigoCa").value = "";
    document.getElementById("txtTipoCa").value = "";
    document.getElementById("txtDescripcionCa").value = "";
}
//FUNCTION FOR SELECCIONA FILA 
function SeleccionarFila(Fila) {
    if (Fila.classList.contains("SeleccionarFila")) {
        if (PermitirSeleccionarFila) {
            Fila.classList.remove("SeleccionarFila");
        }
    } else {
        if (PermitirSeleccionarFila) {
            //Borrar todas las filas seleccionadas de ambas tablas
            document.querySelectorAll("#tblCategoria tbody tr.SeleccionarFila").forEach(FilaActual => {
                FilaActual.classList.remove("SeleccionarFila");
            });
            document.querySelectorAll("#tblCategoriaEliminado tbody tr.SeleccionarFila").forEach(FilaActual => {
                FilaActual.classList.remove("SeleccionarFila");
            });
            Fila.classList.add("SeleccionarFila");

            //Validar si se selecciona una fila de la tabla activa
            if (document.querySelector("#tblCategoria tbody tr.SeleccionarFila")) {
                document.getElementById("txtCodigoCa").value = Fila.cells[0].textContent;
                document.getElementById("txtTipoCa").value = Fila.cells[1].textContent;
                document.getElementById("txtDescripcionCa").value = Fila.cells[2].textContent;
            }
            //Validar si se selecciona una fila de la tabla eliminada
            else if (document.querySelector("#tblCategoriaEliminado tbody tr.SeleccionarFila")) {
                document.getElementById("txtCodigoCa").value = Fila.cells[0].textContent;
                document.getElementById("txtTipoCa").value = Fila.cells[1].textContent;
                document.getElementById("txtDescripcionCa").value = Fila.cells[2].textContent;
            }
        }
    }
}
//FUNCTION VALIDAR CAMPOS
function ValidarCampos(Datos) {
    if (Datos.CategoriaCodigo === "") {
        return "INGRESA UN CODIGO!!!⚠️";
    } else if (Datos.CategoriaTipo === "") {
        return "INGRESA UN TIPO!!⚠️";
    } else if (Datos.CategoriaDescripcion === "") {
        return "INGRESA UNA DESCRIPCIÓN!!⚠️";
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
//FUNCTION FOR REGISTRAR CATEGORIA
async function CategoriaRegistrar() {
    let btnRegistrar = document.getElementById("btnRegistrar");
    if (btnRegistrar.innerText === "REGISTRAR") {
        LimpiarCampos();
        OcultarBoton(false, false, true, true, true);
        OcultarControl(true, false, false);
        CategoriaUltimoCodigo();
        btnRegistrar.innerHTML = "<img src='../Imagen/Icon/AgregarUsuario.png'>GUARDAR";
    } else if (btnRegistrar.innerText === "GUARDAR") {
        let Datos = {
            Accion: "CategoriaRegistrar",
            CategoriaCodigo: document.getElementById("txtCodigoCa").value,
            CategoriaTipo: document.getElementById("txtTipoCa").value,
            CategoriaDescripcion: document.getElementById("txtDescripcionCa").value
        };
        if (ValidarCampos(Datos) === 1) {
            try {
                let Mensaje = await EnviarFetch("../Controlador/CategoriaControlador.php", "POST", Datos);
                if (Mensaje.sms) {
                    alert(Mensaje.sms);
                    window.location.href = "frmCategoria.php";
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
function CategoriaCancelar() {
    if (document.querySelector("#tblCategoriaEliminado tbody tr.SeleccionarFila")) {
        alert("NO SELECCIONE NINGUNA FILA POR FAVOR⚠️");
    } else {
        LimpiarCampos();
        OcultarControl(true, true, true);
        OcultarBoton(false, true, false, false, false);
        OcultarTabla(false, true);
        PermitirSeleccionarFila = true;
        document.getElementById("btnRegistrar").innerHTML = "<img src='../Imagen/Icon/AgregarUsuario.png'>REGISTRAR";
        document.getElementById("btnModificar").innerHTML = "<img src='../Imagen/Icon/ActualizarUsuario.png'>MODIFICAR";
        document.getElementById("btnEliminados").innerHTML = "<img src='../Imagen/Icon/listaEliminado.png'>ELIMINADOS";

    }
}
//FUNCTION FOR MODIFICAR CATEGORIA
async function CategoriaModificar() {
    let btnModificar = document.getElementById("btnModificar");
    if (btnModificar.innerText === "MODIFICAR") {
        if (document.querySelector("#tblCategoria tbody tr.SeleccionarFila")) {
            btnModificar.innerHTML = "<img src='../Imagen/Icon/ActualizarUsuario.png'>GUARDAR";
            OcultarControl(true, false, false);
            OcultarBoton(true, false, false, true, true);
            PermitirSeleccionarFila = false;
        } else {
            alert("SELECCIONA UNA CATEGORIA PARA MODIFICAR SUS DATOS⚠️");
        }
    } else if (btnModificar.innerText === "GUARDAR") {
        let Datos = {
            Accion: "CategoriaModificar",
            CategoriaCodigo: document.getElementById("txtCodigoCa").value,
            CategoriaTipo: document.getElementById("txtTipoCa").value,
            CategoriaDescripcion: document.getElementById("txtDescripcionCa").value
        };
        if (ValidarCampos(Datos) === 1) {
            try {
                let Mensaje = await EnviarFetch("../Controlador/CategoriaControlador.php", "POST", Datos);
                if (Mensaje.sms) {
                    alert(Mensaje.sms);
                    window.location.href = "frmCategoria.php";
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
//FUNCTION FOR DELETE CATEGORIA
async function CategoriaEliminar() {
    if (document.querySelector("#tblCategoria tbody tr.SeleccionarFila")) {
        let Datos = {
            Accion: "CategoriaEliminar",
            CategoriaCodigo: document.getElementById("txtCodigoCa").value
        };
        let Mensaje = await EnviarFetch("../Controlador/CategoriaControlador.php", "POST", Datos);
        if (Mensaje.sms) {
            alert(Mensaje.sms);
            window.location.href = "frmCategoria.php";
        } else if (Mensaje.error) {
            alert(Mensaje.error);
        }
    } else {
        alert("SELECCIONA UNA CATEGORIA PARA ELIMINARLA⚠️");
    }
}
//FUNCTION FOR RECUPERAR CATEGORIA
async function CategoriaRecuperar() {
    let btnEliminados = document.getElementById("btnEliminados");
    if (btnEliminados.innerText === "ELIMINADOS") {
        if (document.querySelector("#tblCategoriaEliminado tbody tr")) {
            OcultarBoton(true, false, true, true, false);
            OcultarTabla(true, false);
            btnEliminados.innerHTML = "<img src='../Imagen/Icon/restaurar.png'>RECUPERAR";
        } else {
            alert("NO HAY CATEGORIAS ELIMINADAS⚠️");
        }
    } else if (btnEliminados.innerText === "RECUPERAR") {
        if (document.querySelector("#tblCategoriaEliminado tbody tr.SeleccionarFila")) {
            let Datos = {
                Accion: "CategoriaRecuperar",
                CategoriaCodigo: document.getElementById("txtCodigoCa").value
            };
            let Mensaje = await EnviarFetch("../Controlador/CategoriaControlador.php", "POST", Datos);
            if (Mensaje.sms) {
                alert(Mensaje.sms);
                window.location.href = "frmCategoria.php";
            } else if (Mensaje.error) {
                alert(Mensaje.error);
            }
        } else {
            alert("SELECCIONA UNA CATEGORIA PARA RECUPERARLA⚠️");
        }
    }
}
//FUNCTION FOR LIST CATEGORIA
async function CategoriaListar() {
    try {
        let Datos = {
            Accion: "CategoriaListar"
        };
        let Mensaje = await EnviarFetch("../Controlador/CategoriaControlador.php", "POST", Datos);
        if (Mensaje.sms) {
            let Categorias = Mensaje.sms;
            let tbody = document.querySelector("#tblCategoria tbody");
            for (let i = Categorias.length - 1; i >= 0; i--) {
                let Fila = tbody.insertRow();
                Fila.onclick = function () {
                    SeleccionarFila(this);
                };
                Fila.insertCell().innerText = Categorias[i].CategoriaCodigo;
                Fila.insertCell().innerText = Categorias[i].CategoriaTipo;
                Fila.insertCell().innerText = Categorias[i].CategoriaDescripcion;
            }
        } else if (Mensaje.error) {
            alert(Mensaje.error);
        }
    } catch (e) {
        alert(e.stack);
    }
}
//FUNCTION FOR LIST CATEGORIA ELIMINADA
async function CategoriaListarEliminado() {
    try {
        let Datos = {
            Accion: "CategoriaListarEliminado"
        };
        let Mensaje = await EnviarFetch("../Controlador/CategoriaControlador.php", "POST", Datos);
        if (Mensaje.sms) {
            let Categorias = Mensaje.sms;
            let tbody = document.querySelector("#tblCategoriaEliminado tbody");
            for (let i = Categorias.length - 1; i >= 0; i--) {
                let Fila = tbody.insertRow();
                Fila.onclick = function () {
                    SeleccionarFila(this);
                };
                Fila.insertCell().innerText = Categorias[i].CategoriaCodigo;
                Fila.insertCell().innerText = Categorias[i].CategoriaTipo;
                Fila.insertCell().innerText = Categorias[i].CategoriaDescripcion;
            }
        } else if (Mensaje.error) {
            alert(Mensaje.error);
        }
    } catch (e) {
        alert(e.stack);
    }
}
//FUNCTION FOR OBTENER CODIGO NUEVO CATEGORIA
async function CategoriaUltimoCodigo() {
    try {
        let Datos = {Accion: "CategoriaUltimoCodigo"};
        let Mensaje = await EnviarFetch("../Controlador/CategoriaControlador.php", "POST", Datos);
        if (Mensaje.sms) {
            let Codigo = Mensaje.sms.CategoriaCodigo;
            let Prefijo = Codigo.slice(0, 3);
            let Numero = parseInt(Codigo.slice(3)) + 1;
            let CodigoNuevo = Prefijo + Numero.toString().padStart(4, "0");
            document.getElementById("txtCodigoCa").value = CodigoNuevo;
        }
    } catch (e) {
        alert(e.stack);
    }
}
//FUNCTION FOR BUSCAR CATEGORIA
function BuscarCategoria(){
    document.getElementById("txtBuscarCategoria").addEventListener("input", function(){
        let Valor = this.value.trim().toLowerCase();
        let Filas = document.querySelectorAll("#tblCategoria tbody tr");
        Filas.forEach(Fila =>{
           let CategoriaCodigo = Fila.cells[0].textContent.toLowerCase();
           if(CategoriaCodigo.includes(Valor)){
               Fila.style.display = "";
           }else{
               Fila.style.display = "none";
           }
        });
    });
}
//FUNCTION FOR BUSCAR CATEGORIA ELIMINADO
function BuscarCategoriaEliminado(){
    document.getElementById("txtBuscarCategoriaEliminado").addEventListener("input", function(){
        let Valor = this.value.trim().toLowerCase();
        let Filas = document.querySelectorAll("#tblCategoriaEliminado tbody tr");
        Filas.forEach(Fila =>{
           let CategoriaCodigo = Fila.cells[0].textContent.toLowerCase();
           if(CategoriaCodigo.includes(Valor)){
               Fila.style.display = "";
           }else{
               Fila.style.display = "none";
           }
        });
    });
}
