//VARIABLE GLOBAL PARA HABILITAR O NO SELECCIONAR FILAS
let PermitirSeleccionarFila = true;
//EVENTOS AL CARGAR
document.addEventListener("DOMContentLoaded", function () {
    let Fecha = window.parent.document.getElementById("biTxtFecha").value;
    document.getElementById("txtFechaCompra").value = Fecha;
    let Usuario = window.parent.document.getElementById("biTxtUsuarioCodigo").value;
    document.getElementById("txtUsuarioCodigo").value = Usuario;

    CompraUltimoCodigo();
    ProveedorListar();
    OcultarControl(true, true, true, true, false);
    document.getElementById("btnAgregarProducto").onclick = ProductoBuscar;
    document.getElementById("btnProcesarCompra").onclick = CompraRegistrar;
    document.getElementById("btnCancelar").onclick = CompraCancelar;
    document.getElementById("btnLimpiar").onclick = CompraLimpiar;
});

//FUNCION FETCH
async function EnviarFetch(Url, Metodo, Datos) {
    try {
        let Respuesta = await fetch(Url, {
            method: Metodo,
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(Datos)
        });
        if (!Respuesta.ok)
            throw new Error(`Error ${Respuesta.status}: ${Respuesta.statusText}`);
        return await Respuesta.json();
    } catch (e) {
        throw e;
    }
}
//FUNCTION PARA LISTAR PROVEEDORES
async function ProveedorListar() {
    let Datos = {Accion: "ProveedorListar"};
    try {
        let Mensaje = await EnviarFetch("../Controlador/ProveedorControlador.php", "POST", Datos);
        if (Mensaje.sms) {
            let Proveedores = Mensaje.sms;
            let cbx = document.getElementById("cbxProveedor");
            cbx.innerHTML = '<option value="">Selecciona</option>';
            for (let i = 0; i < Proveedores.length; i++) {
                let option = document.createElement("option");
                option.value = Proveedores[i].ProveedorCodigo;
                option.textContent = Proveedores[i].ProveedorRazonSocial;
                cbx.appendChild(option);
            }
            cbx.addEventListener("change", function () {
                document.getElementById("txtCodigoProveedor").value = cbx.value;
            });
        } else if (Mensaje.error) {
            alert(Mensaje.error);
        }
    } catch (e) {
        alert(e.stack);
    }

    
}
//FUNCION PARA OBTENER EL ULTIMO CODIGO DE COMPRA
async function CompraUltimoCodigo() {
    let Datos = {Accion: "CompraUltimoCodigo"};
    let Mensaje = await EnviarFetch("../Controlador/CompraControlador.php", "POST", Datos);
    if (Mensaje.sms) {
        let Codigo = Mensaje.sms.CompraCodigo;        
        let Prefijo = Codigo.slice(0, 3);
        let Numero = parseInt(Codigo.slice(3)) + 1;
        let CodigoNuevo = Prefijo + Numero.toString().padStart(4, "0");
        document.getElementById("txtCodigoCompra").value = CodigoNuevo;
    }else if(Mensaje.sms1){
        document.getElementById("txtCodigoCompra").value = "COM0001";
        return;
    }else if (Mensaje.error) {
        alert(Mensaje.error);
    }
}
//FUNCTION PARA BUSCAR PRODUCTO
async function ProductoBuscar() {
    let Datos = {
        Accion: "ProductoBuscarConStock",
        ProductoCodigo: document.getElementById("txtBuscarProducto").value
    };
    let Mensaje = await EnviarFetch("../Controlador/VentaControlador.php", "POST", Datos);
    if (Mensaje.sms) {
        const Producto = Mensaje.sms;
        const Tabla = document.querySelector("#tblProducto tbody");

        for (let Fila of Tabla.rows) {
            if (Fila.cells[0].textContent === Producto.ProductoCodigo) {
                return; // Evita duplicados
            }
        }

        const Fila = Tabla.insertRow();
        Fila.insertCell().textContent = Producto.ProductoCodigo;
        Fila.insertCell().textContent = Producto.ProductoNombre;

        // Celda editable para el precio unitario
        const CeldaPrecio = Fila.insertCell();
        const inputPrecio = document.createElement("input");
        inputPrecio.type = "number";
        inputPrecio.value = Producto.ProductoPrecioUnitario;
        inputPrecio.min = 0.01;
        inputPrecio.step = "0.01";
        inputPrecio.classList.add("PrecioInput");
        CeldaPrecio.appendChild(inputPrecio);

        // Celda para cantidad
        const CeldaCantidad = Fila.insertCell();
        const inputCantidad = document.createElement("input");
        inputCantidad.type = "number";
        inputCantidad.value = 1;
        inputCantidad.min = 1;
        inputCantidad.classList.add("CantidadInput");
        CeldaCantidad.appendChild(inputCantidad);

        // Celda subtotal
        const CeldaSubTotal = Fila.insertCell();
        CeldaSubTotal.textContent = (inputCantidad.value * inputPrecio.value).toFixed(2);

        // Celda para botón eliminar
        const CeldaBoton = Fila.insertCell();
        const BtnEliminar = document.createElement("button");
        const Img = document.createElement("img");
        Img.src = "../Imagen/Icon/Eliminar.png";
        BtnEliminar.appendChild(Img);
        CeldaBoton.appendChild(BtnEliminar);

        // Eventos para actualizar subtotal
        inputCantidad.addEventListener("input", () => {
            let cantidad = parseFloat(inputCantidad.value) || 0;
            let precio = parseFloat(inputPrecio.value) || 0;
            CeldaSubTotal.textContent = (cantidad * precio).toFixed(2);
            ActualizarTotal();
        });

        inputPrecio.addEventListener("input", () => {
            let cantidad = parseFloat(inputCantidad.value) || 0;
            let precio = parseFloat(inputPrecio.value) || 0;
            CeldaSubTotal.textContent = (cantidad * precio).toFixed(2);
            ActualizarTotal();
        });

        BtnEliminar.addEventListener("click", () => {
            Fila.remove();
            ActualizarTotal();
        });

        ActualizarTotal();
    } else if (Mensaje.sms1) {
        alert(Mensaje.sms1);
    } else if (Mensaje.error) {
        alert(Mensaje.error);
    }
}
//FUNCION PARA ACTUALIZAR TOTAL
function ActualizarTotal() {
    let Total = 0;
    let Filas = document.querySelectorAll("#tblProducto tbody tr");
    Filas.forEach(Fila => {
        Total += parseFloat(Fila.cells[4].textContent) || 0;
    });
    document.getElementById("txtTotal").value = Total.toFixed(2);
}
//FUNCTION PARA VALIDAR CAMPOS DE COMPRA
function ValidarCamposCompra(Datos) {
    if (Datos.CompraCodigo === "") {
        return "INGRESA UN CÓDIGO DE COMPRA ⚠️";
    } else if (Datos.CompraProveedorCodigo === "") {
        return "SELECCIONA UN PROVEEDOR ⚠️";
    } else if (Datos.CompraUsuarioCodigo === "") {
        return "CÓDIGO DE USUARIO VACÍO ⚠️";
    } else if (isNaN(Datos.CompraTotal) || Datos.CompraTotal <= 0) {
        return "TOTAL INVÁLIDO ⚠️";
    } else {
        let Tabla = document.querySelector("#tblProducto tbody");
        if (Tabla.rows.length === 0) {
            return "DEBES AGREGAR AL MENOS UN PRODUCTO ⚠️";
        }
    }
    return 1; // Todo correcto
}


//FUNCION PARA REGISTRAR COMPRA Y DETALLE
async function CompraRegistrar() {
    const DatosCompra = {
        Accion: "CompraRegistrar",
        CompraCodigo: document.getElementById("txtCodigoCompra").value,
        CompraTotal: parseFloat(document.getElementById("txtTotal").value),
        CompraProveedorCodigo: document.getElementById("txtCodigoProveedor").value,
        CompraUsuarioCodigo: document.getElementById("txtUsuarioCodigo").value        
    };

    let Validacion = ValidarCamposCompra(DatosCompra);
    if (Validacion !== 1) {
        alert(Validacion);
        return;
    }

    try {
        const ResCompra = await EnviarFetch("../Controlador/CompraControlador.php", "POST", DatosCompra);
        if (ResCompra.error) {
            alert(ResCompra.error);
            return;
        }

        const Tabla = document.querySelector("#tblProducto tbody");
        for (let i = 0; i < Tabla.rows.length; i++) {
            const Fila = Tabla.rows[i];
            const Cantidad = parseFloat(Fila.cells[3].querySelector("input").value);
            const PrecioUnitario = parseFloat(Fila.cells[2].querySelector("input").value);

            if (isNaN(Cantidad) || Cantidad <= 0 || isNaN(PrecioUnitario) || PrecioUnitario <= 0) {
                alert(`Producto en fila ${i + 1} tiene cantidad o precio inválido ⚠️`);
                return;
            }

            const Detalle = {
                Accion: "DetalleCompraInsertar",
                DetalleCompraCodigo: DatosCompra.CompraCodigo + (i + 1).toString().padStart(3, "0"),
                DetalleCompraCantidad: Cantidad,
                DetalleCompraPrecioUnitario: PrecioUnitario,
                DetalleCompraCompraCodigo: DatosCompra.CompraCodigo,
                DetalleCompraProductoCodigo: Fila.cells[0].textContent
            };

            const ResDetalle = await EnviarFetch("../Controlador/DetalleCompraControlador.php", "POST", Detalle);
            if (ResDetalle.error) {
                alert(ResDetalle.error);
                return;
            }
        }

        alert("COMPRA REGISTRADA EXITOSAMENTE 🎉");
        window.location.href = "frmCompra.php";

    } catch (e) {
        alert(e.stack);
    }
}


//FUNCION PARA CANCELAR LA COMPRA
function CompraCancelar() {
    let Tabla = document.querySelector("#tblProducto tbody");
    while (Tabla.rows.length > 0) {
        Tabla.deleteRow(0);
    }
    document.getElementById("txtBuscarProducto").value = "";
    ActualizarTotal();
}

//FUNCION PARA LIMPIAR TODO
function CompraLimpiar() {
    CompraCancelar();
    document.getElementById("txtBuscarProducto").value = "";
    document.getElementById("cbxProveedor").selectedIndex = 0;
    document.getElementById("txtCodigoProveedor").value = "";
}



//FUNCTION FOR OCULTAR CONTROLES
function OcultarControl(txtCodigoCompra, txtFechaCompra, txtUsuarioCodigo, txtCodigoProveedor, cbxProveedor) {
    document.getElementById("txtCodigoCompra").disabled = txtCodigoCompra;
    document.getElementById("txtFechaCompra").disabled = txtFechaCompra;
    document.getElementById("txtUsuarioCodigo").disabled = txtUsuarioCodigo;
    document.getElementById("txtCodigoProveedor").disabled = txtCodigoProveedor;
    document.getElementById("cbxProveedor").disabled = cbxProveedor;
}


