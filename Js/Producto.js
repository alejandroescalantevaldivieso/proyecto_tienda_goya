document.addEventListener("DOMContentLoaded", function () {
    OcultarControl(true, true, true, true, true);
    OcultarBoton(false, true, false, false, false);
    OcultarTabla(false, true);

    ProductoListar();
    ProductoListarEliminado();
    CategoriaListarCombo();

    document.getElementById("cbxCategoriaP").addEventListener("change", function () {
        document.getElementById("txtCategoriaCodigoP").value = this.value;
    });

    document.getElementById("btnRegistrar").onclick = ProductoRegistrar;
    document.getElementById("btnCancelar").onclick = ProductoCancelar;
    document.getElementById("btnModificar").onclick = ProductoModificar;
    document.getElementById("btnEliminar").onclick = ProductoEliminar;
    document.getElementById("btnEliminados").onclick = ProductoRecuperar;

    BuscarProducto();
    BuscarProductoEliminado();
});

//VARIABLE PARA PERMITIR O NO SELECCIONAR UNA FILA
let PermitirSeleccionarFila = true;

//FUNCTION FOR OCULTAR CONTROLES
function OcultarControl(txtCodigoP, txtNombreP, txtPrecioUnitarioP, txtDescripcionP, cbxCategoriaP) {
    document.getElementById("txtCodigoP").disabled = txtCodigoP;
    document.getElementById("txtNombreP").disabled = txtNombreP;
    document.getElementById("txtPrecioUnitarioP").disabled = txtPrecioUnitarioP;
    document.getElementById("txtDescripcionP").disabled = txtDescripcionP;
    document.getElementById("cbxCategoriaP").disabled = cbxCategoriaP;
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
function OcultarTabla(tblProducto, tblProductoEliminado) {
    if (tblProducto) {
        document.querySelector(".PTablaProducto").classList.add("Ocultar");
    } else {
        document.querySelector(".PTablaProducto").classList.remove("Ocultar");
    }
    if (tblProductoEliminado) {
        document.querySelector(".PTablaProductoEliminado").classList.add("Ocultar");
    } else {
        document.querySelector(".PTablaProductoEliminado").classList.remove("Ocultar");
    }
}
//FUNCTION LIMPIAR CAMPOS
function LimpiarCampos() {
    document.getElementById("txtCodigoP").value = "";
    document.getElementById("txtNombreP").value = "";
    document.getElementById("txtPrecioUnitarioP").value = "";
    document.getElementById("txtDescripcionP").value = "";
    document.getElementById("cbxCategoriaP").selectedIndex = 0;
    document.getElementById("txtCategoriaCodigoP").value = "";
}
//FUNCTION FOR SELECCIONA FILA 
function SeleccionarFila(Fila) {
    if (Fila.classList.contains("SeleccionarFila")) {
        if (PermitirSeleccionarFila) {
            Fila.classList.remove("SeleccionarFila");
        }
    } else {
        if (PermitirSeleccionarFila) {
            document.querySelectorAll("#tblProducto tbody tr.SeleccionarFila").forEach(f => f.classList.remove("SeleccionarFila"));
            document.querySelectorAll("#tblProductoEliminado tbody tr.SeleccionarFila").forEach(f => f.classList.remove("SeleccionarFila"));
            Fila.classList.add("SeleccionarFila");

            if (document.querySelector("#tblProducto tbody tr.SeleccionarFila")) {
                document.getElementById("txtCodigoP").value = Fila.cells[0].textContent;
                document.getElementById("txtNombreP").value = Fila.cells[1].textContent;
                document.getElementById("txtPrecioUnitarioP").value = Fila.cells[2].textContent;
                document.getElementById("txtDescripcionP").value = Fila.cells[3].textContent;
                document.getElementById("cbxCategoriaP").value = Fila.cells[4].textContent;
                document.getElementById("txtCategoriaCodigoP").value = Fila.cells[4].textContent;
            } else if (document.querySelector("#tblProductoEliminado tbody tr.SeleccionarFila")) {
                document.getElementById("txtCodigoP").value = Fila.cells[0].textContent;
                document.getElementById("txtNombreP").value = Fila.cells[1].textContent;
                document.getElementById("txtPrecioUnitarioP").value = Fila.cells[2].textContent;
                document.getElementById("txtDescripcionP").value = Fila.cells[3].textContent;
                document.getElementById("cbxCategoriaP").value = Fila.cells[4].textContent;
                document.getElementById("txtCategoriaCodigoP").value = Fila.cells[4].textContent;
            }
        }
    }
}
//FUNCTION FOR VALIDAR CAMPOS
function ValidarCampos(Datos) {
    if (Datos.ProductoCodigo === "") {
        return "INGRESA UN CÓDIGO!!!⚠️";
    } else if (Datos.ProductoNombre === "") {
        return "INGRESA UN NOMBRE!!!⚠️";
    } else if (Datos.ProductoPrecioUnitario === "" || parseFloat(Datos.ProductoPrecioUnitario) <= 0) {
        return "INGRESA UN PRECIO VÁLIDO!!!⚠️";
    } else if (Datos.ProductoDescripcion === "") {
        return "INGRESA UNA DESCRIPCIÓN!!!⚠️";
    } else if (Datos.ProductoCategoriaCodigo === "") {
        return "SELECCIONA UNA CATEGORÍA!!!⚠️";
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
        if (!Respuesta.ok)
            throw new Error(`Error ${Respuesta.status}: ${Respuesta.statusText}`);
        let Mensaje = await Respuesta.json();
        return Mensaje;
    } catch (e) {
        throw e;
    }
}
//FUNCTION FOR REGISTRAR PRODUCTO
async function ProductoRegistrar() {
    let btnRegistrar = document.getElementById("btnRegistrar");
    if (btnRegistrar.innerText === "REGISTRAR") {
        LimpiarCampos();
        OcultarBoton(false, false, true, true, true);
        OcultarControl(true, false, false, false, false);
        ProductoUltimoCodigo();
        btnRegistrar.innerHTML = "<img src='../Imagen/Icon/AgregarUsuario.png'>GUARDAR";
    } else if(btnRegistrar.innerText === "GUARDAR") {
        let Datos = {
            Accion: "ProductoRegistrar",
            ProductoCodigo: document.getElementById("txtCodigoP").value,
            ProductoNombre: document.getElementById("txtNombreP").value,
            ProductoPrecioUnitario: document.getElementById("txtPrecioUnitarioP").value,
            ProductoDescripcion: document.getElementById("txtDescripcionP").value,
            ProductoCategoriaCodigo: document.getElementById("cbxCategoriaP").value
        };
        if (ValidarCampos(Datos) === 1) {
            let Mensaje = await EnviarFetch("../Controlador/ProductoControlador.php", "POST", Datos);
            if (Mensaje.sms) {
                alert(Mensaje.sms);
                window.location.href = "frmProducto.php";
            } else {
                alert(Mensaje.error);
            }
        } else {
            alert(ValidarCampos(Datos));
        }
    }
}
//FUNCTION FOR CANCELAR
function ProductoCancelar() {
    LimpiarCampos();
    OcultarControl(true, true, true, true, true);
    OcultarBoton(false, true, false, false, false);
    OcultarTabla(false, true);
    PermitirSeleccionarFila = true;
    document.getElementById("btnRegistrar").innerHTML = "<img src='../Imagen/Icon/AgregarUsuario.png'>REGISTRAR";
    document.getElementById("btnModificar").innerHTML = "<img src='../Imagen/Icon/ActualizarUsuario.png'>MODIFICAR";
    document.getElementById("btnEliminados").innerHTML = "<img src='../Imagen/Icon/listaEliminado.png'>ELIMINADOS";
}
//FUNCTION FOR MODIFICAR PRODUCTO
async function ProductoModificar() {
    let btn = document.getElementById("btnModificar");
    if (btn.innerText === "MODIFICAR") {
        if (document.querySelector("#tblProducto tbody tr.SeleccionarFila")) {
            OcultarBoton(true, false, false, true, true);
            OcultarControl(true, false, false, false, false);
            PermitirSeleccionarFila = false;
            btn.innerHTML = "<img src='../Imagen/Icon/ActualizarUsuario.png'>GUARDAR";
        } else {
            alert("SELECCIONA UN PRODUCTO PARA MODIFICAR ⚠️");
        }
    } else if(btn.innerText==="GUARDAR"){
        let Datos = {
            Accion: "ProductoModificar",
            ProductoCodigo: document.getElementById("txtCodigoP").value,
            ProductoNombre: document.getElementById("txtNombreP").value,
            ProductoPrecioUnitario: document.getElementById("txtPrecioUnitarioP").value,
            ProductoDescripcion: document.getElementById("txtDescripcionP").value,
            ProductoCategoriaCodigo: document.getElementById("cbxCategoriaP").value
        };
        if (ValidarCampos(Datos) === 1) {
            let Mensaje = await EnviarFetch("../Controlador/ProductoControlador.php", "POST", Datos);
            if (Mensaje.sms) {
                alert(Mensaje.sms);
                window.location.href = "frmProducto.php";
            } else {
                alert(Mensaje.error);
            }
        } else {
            alert(ValidarCampos(Datos));
        }
    }
}
//FUNCTION FOR ELIMINAR PRODUCTO
async function ProductoEliminar() {
    if (document.querySelector("#tblProducto tbody tr.SeleccionarFila")) {
        let Datos = {
            Accion: "ProductoEliminar",
            ProductoCodigo: document.getElementById("txtCodigoP").value
        };
        let Mensaje = await EnviarFetch("../Controlador/ProductoControlador.php", "POST", Datos);
        if (Mensaje.sms) {
            alert(Mensaje.sms);
            window.location.href = "frmProducto.php";
        }else if (Mensaje.sms1) {
            alert(Mensaje.sms1);            
        }  else {
            alert(Mensaje.error);
        }
    } else {
        alert("SELECCIONA UN PRODUCTO PARA ELIMINAR ⚠️");
    }
}
//FUNCTION FOR RECUPERAR PRODUCTO
async function ProductoRecuperar() {
    let btn = document.getElementById("btnEliminados");
    if (btn.innerText === "ELIMINADOS") {
        if (document.querySelector("#tblProductoEliminado tbody tr")) {
            OcultarBoton(true, false, true, true, false);
            OcultarTabla(true, false);
            btn.innerHTML = "<img src='../Imagen/Icon/restaurar.png'>RECUPERAR";
        } else {
            alert("NO HAY PRODUCTOS ELIMINADOS ⚠️");
        }
    } else if(btn.innerText === "RECUPERAR"){
        if (document.querySelector("#tblProductoEliminado tbody tr.SeleccionarFila")) {
            let Datos = {
                Accion: "ProductoRecuperar",
                ProductoCodigo: document.getElementById("txtCodigoP").value
            };
            let Mensaje = await EnviarFetch("../Controlador/ProductoControlador.php", "POST", Datos);
            if (Mensaje.sms) {
                alert(Mensaje.sms);
                window.location.href = "frmProducto.php";
            } else {
                alert(Mensaje.error);
            }
        } else {
            alert("SELECCIONA UN PRODUCTO PARA RECUPERAR ⚠️");
        }
    }
}
//FUNCTION FOR LIST PRODUCTO
async function ProductoListar() {
    let Datos = {Accion: "ProductoListar"};
    let Mensaje = await EnviarFetch("../Controlador/ProductoControlador.php", "POST", Datos);
    if (Mensaje.sms) {
        let Productos = Mensaje.sms;
        let tbody = document.querySelector("#tblProducto tbody");
        for (let i = Productos.length - 1; i >= 0; i--) {
            let Fila = tbody.insertRow();
            Fila.onclick = function () {
                SeleccionarFila(this);
            };
            Fila.insertCell().innerText = Productos[i].ProductoCodigo;
            Fila.insertCell().innerText = Productos[i].ProductoNombre;
            Fila.insertCell().innerText = Productos[i].ProductoPrecioUnitario;
            Fila.insertCell().innerText = Productos[i].ProductoDescripcion;
            Fila.insertCell().innerText = Productos[i].ProductoCategoriaCodigo;
        }
    }
}
//FUNCTION FOR LIST PRODUCTO ELIMINADO
async function ProductoListarEliminado() {
    let Datos = {Accion: "ProductoListarEliminado"};
    let Mensaje = await EnviarFetch("../Controlador/ProductoControlador.php", "POST", Datos);
    if (Mensaje.sms) {
        let Productos = Mensaje.sms;
        let tbody = document.querySelector("#tblProductoEliminado tbody");
        for (let i = Productos.length - 1; i >= 0; i--) {
            let Fila = tbody.insertRow();
            Fila.onclick = function () {
                SeleccionarFila(this);
            };
            Fila.insertCell().innerText = Productos[i].ProductoCodigo;
            Fila.insertCell().innerText = Productos[i].ProductoNombre;
            Fila.insertCell().innerText = Productos[i].ProductoPrecioUnitario;
            Fila.insertCell().innerText = Productos[i].ProductoDescripcion;
            Fila.insertCell().innerText = Productos[i].ProductoCategoriaCodigo;
        }
    }
}
//FUNCTION FOR ULTIMO CODIGO
async function ProductoUltimoCodigo() {
    let Datos = { Accion: "ProductoUltimoCodigo" };
    let Mensaje = await EnviarFetch("../Controlador/ProductoControlador.php", "POST", Datos);
    if (Mensaje.sms) {
        let Codigo = Mensaje.sms.ProductoCodigo;

        // Validar si no hay productos registrados aún
        if (!Codigo || Codigo === "") {
            document.getElementById("txtCodigoP").value = "PRO0001";
        } else {
            let Prefijo = Codigo.slice(0, 3);
            let Numero = parseInt(Codigo.slice(3)) + 1;
            let CodigoNuevo = Prefijo + Numero.toString().padStart('4', 0);
            document.getElementById("txtCodigoP").value = CodigoNuevo;
        }
    }
}
//FUNCTION FOR LISTAR CATEGORIAS EN COMBOBOX
async function CategoriaListarCombo() {
    let Datos = {Accion: "CategoriaListar"};
    let Mensaje = await EnviarFetch("../Controlador/CategoriaControlador.php", "POST", Datos);
    if (Mensaje.sms) {
        let cbxCategoria = document.getElementById("cbxCategoriaP");
        let Categorias = Mensaje.sms;
        for (let i = Categorias.length - 1; i >= 0; i--) {
            let Option = document.createElement("option");
            Option.value = Categorias[i].CategoriaCodigo;
            Option.textContent = Categorias[i].CategoriaTipo;
            cbxCategoria.appendChild(Option);
        }
    }
}
//FUNCTION FOR BUSCAR PRODUCTO
function BuscarProducto() {
    document.getElementById("txtBuscarProducto").addEventListener("input", function () {
        let Valor = this.value.trim().toLowerCase();
        let Filas = document.querySelectorAll("#tblProducto tbody tr");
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
//FUNCTION FOR BUSCAR PRODUCTO ELIMINADO
function BuscarProductoEliminado() {
    document.getElementById("txtBuscarProductoEliminado").addEventListener("input", function () {
        let Valor = this.value.trim().toLowerCase();
        let Filas = document.querySelectorAll("#tblProductoEliminado tbody tr");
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



