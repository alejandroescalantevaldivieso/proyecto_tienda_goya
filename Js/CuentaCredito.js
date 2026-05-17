// FUNCTION FOR INICIALIZAR COMPONENTES AL CARGAR LA PAGINA
document.addEventListener("DOMContentLoaded", function () {
    if (window.location.pathname.includes("frmCuentaCredito.php")) {
        OcultarBoton(false, true, false, false, false, true);
        OcultarControles(true, true, true, true, true, true);
        OcultarTabla(false, true);
        CuentaCreditoListar();
        CuentaCreditoListarEliminados();
        MostrarPanelDatosCliente(true);
        ClienteListarParaCuentaCredito();
        BuscarCliente();
        BuscarCuentaCredito();
        document.getElementById("btnBuscarCliente").onclick = MostrarDatosClientes;
        document.getElementById("btnSeleccionarCliente").onclick = SeleccinarCliente;
        document.getElementById("btnRegistrar").onclick = CuentaCreditoInsertar;
        document.getElementById("btnCancelar").onclick = CuentaCreditoCancelar;
        document.getElementById("btnModificar").onclick = CuentaCreditoModificar;
        document.getElementById("btnEliminar").onclick = CuentaCreditoEliminar;
        document.getElementById("btnEliminados").onclick = CuentaCreditoRecuperar;
    }
});
//VARIABLE PARA PERMITIR O NO LA SELECCIÓN DE FILAS
let PermitirSeleccionarFila = true;//Para no permitir que se seleccione filas
let ValidarFilaSeleccionada = false;//Para validar que se halla seleccionado una fila

// FUNCTION FOR OCULTAR CONTROLES
function OcultarControles(txtCodigoCC, txtLimiteCC, txtSaldoDisponibleCC, txtCodigoC, txtNombreC, txtNumeroDocumentoC) {
    document.getElementById("txtCodigoCC").disabled = txtCodigoCC;
    document.getElementById("txtLimiteCC").disabled = txtLimiteCC;
    document.getElementById("txtSaldoDisponibleCC").disabled = txtSaldoDisponibleCC;
    document.getElementById("txtCodigoC").disabled = txtCodigoC;
    document.getElementById("txtNombreC").disabled = txtNombreC;
    document.getElementById("txtNumeroDocumentoC").disabled = txtNumeroDocumentoC;
}
// FUNCTION FOR OCULTAR BOTONES
function OcultarBoton(btnRegistrar, btnCancelar, btnModificar, btnEliminar, btnEliminados, btnBuscarCliente) {
    document.getElementById("btnRegistrar").disabled = btnRegistrar;
    document.getElementById("btnCancelar").disabled = btnCancelar;
    document.getElementById("btnModificar").disabled = btnModificar;
    document.getElementById("btnEliminar").disabled = btnEliminar;
    document.getElementById("btnEliminados").disabled = btnEliminados;
    document.getElementById("btnBuscarCliente").disabled = btnBuscarCliente;
}
// FUNCTION FOR OCULTAR TABLAS
function OcultarTabla(tblCuentaCredito, tblCuentaCreditoEliminado) {
    if (tblCuentaCredito) {
        document.querySelector(".PanelTablaCuentaCredito").classList.add("Ocultar");
    } else {
        document.querySelector(".PanelTablaCuentaCredito").classList.remove("Ocultar");
    }

    if (tblCuentaCreditoEliminado) {
        document.querySelector(".PanelTablaCuentaCreditoEliminado").classList.add("Ocultar");
    } else {
        document.querySelector(".PanelTablaCuentaCreditoEliminado").classList.remove("Ocultar");
    }
}
// FUNCTION FOR SELECCIONAR FILA DE CUENTA CREDITO
function SeleccionarFilaCuentaCredito(Fila) {
    if (Fila.classList.contains("SeleccionarFila")) {
        if (PermitirSeleccionarFila === true) {
            Fila.classList.remove("SeleccionarFila");
        }
    } else {
        if (PermitirSeleccionarFila === true) {
            document.querySelectorAll("#tblCuentaCredito tbody tr").forEach(FilaActual => FilaActual.classList.remove("SeleccionarFila"));
            document.querySelectorAll("#tblCuentaCreditoEliminado tbody tr").forEach(FilaActual => FilaActual.classList.remove("SeleccionarFila"));
            document.querySelectorAll("#tblCliente tbody tr").forEach(FilaActual => FilaActual.classList.remove("SeleccionarFila"));
            Fila.classList.add("SeleccionarFila");

            // Rellenar los campos
            if (document.querySelector("#tblCuentaCredito tbody tr.SeleccionarFila")) {
                document.getElementById("txtCodigoCC").value = Fila.cells[0].textContent;
                document.getElementById("txtLimiteCC").value = Fila.cells[2].textContent;
                document.getElementById("txtSaldoDisponibleCC").value = Fila.cells[3].textContent;
                document.getElementById("txtCodigoC").value = Fila.cells[4].textContent;
            } else if (document.querySelector("#tblCliente tbody tr.SeleccionarFila")) {
                document.getElementById("txtCodigoC").value = Fila.cells[0].textContent;
                document.getElementById("txtNombreC").value = Fila.cells[1].textContent;
                document.getElementById("txtNumeroDocumentoC").value = Fila.cells[3].textContent;
            } else if (document.querySelector("#tblCuentaCreditoEliminado tbody tr.SeleccionarFila")) {
                document.getElementById("txtCodigoCC").value = Fila.cells[0].textContent;
                document.getElementById("txtLimiteCC").value = Fila.cells[2].textContent;
                document.getElementById("txtSaldoDisponibleCC").value = Fila.cells[3].textContent;
                document.getElementById("txtCodigoC").value = Fila.cells[4].textContent;
            }
        }
    }
}
// FUNCTION FOR LIMPIAR CAMPOS
function LimpiarCamposCuentaCredito() {
    document.getElementById("txtCodigoCC").value = "";
    document.getElementById("txtLimiteCC").value = "";
    document.getElementById("txtSaldoDisponibleCC").value = "";
    document.getElementById("txtCodigoC").value = "";
    document.getElementById("txtNombreC").value = "";
    document.getElementById("txtNumeroDocumentoC").value = "";
}
// FUNCTION FOR MOSTRAR PANEL DE DATOS DE CLIENTE
function MostrarPanelDatosCliente(MostrarDatosCliente) {
    if (MostrarDatosCliente) {
        document.querySelector(".PanelDatosClienteOcultar").classList.add("Ocultar");
    } else {
        document.querySelector(".PanelDatosClienteOcultar").classList.remove("Ocultar");
    }
}
// FUNCTION VALIDAR CAMPOS DE CUENTA CREDITO
function ValidarCampos(Datos) {
    if (Datos.CuentaCreditoCodigo === "") {
        return "INGRESA UN CODIGO DE CUENTA!!⚠️";
    } else if (Datos.CuentaCreditoLimite === "") {
        return "INGRESA UN LIMITE DE CREDITO!!⚠️";
    } else if (Datos.CuentaCreditoClienteCodigo === "") {
        return "SELECCIONA UN CLIENTE!!⚠️";
    }
    return 1;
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
//FUNCTION FOR ABRIR PANEL DE DATOS DE CLIENTE
function MostrarDatosClientes() {
    MostrarPanelDatosCliente(false);
    PermitirSeleccionarFila = true;
}
//FUNCTION FOR SELECCIONAR CLIENTE
function SeleccinarCliente() {
    if (document.querySelector("#tblCliente tbody tr.SeleccionarFila")) {
        PermitirSeleccionarFila = false;
        MostrarPanelDatosCliente(true);
    } else {
        alert("SELECCIONAR UN CLIENTE⚠️");
    }
}
//FUNCTION FOR BUSCAR CLIENTE
function BuscarCliente() {
    document.getElementById("txtBuscarCliente").addEventListener("input", function () {
        let valor = this.value.trim();
        let Filas = document.querySelectorAll("#tblCliente tbody tr");
        Filas.forEach(Fila => {
            let ClienteNumeroDocumento = Fila.cells[3].textContent.trim();
            if (ClienteNumeroDocumento.includes(valor)) {
                Fila.style.display = "";
            } else {
                Fila.style.display = "none";
            }
        });
    });
}
//FUNCTION FOR BUSCAR CUENTA CREDITO
function BuscarCuentaCredito() {
    document.getElementById("txtBuscarCuentaCredito").addEventListener("input", function () {
        let Valor = this.value.trim().toLowerCase();
        let Filas = document.querySelectorAll("#tblCuentaCredito tbody tr");
        Filas.forEach(Fila => {
            let CuentaCreditoClienteCodigo = Fila.cells[4].textContent.toLowerCase();
            if (CuentaCreditoClienteCodigo.includes(Valor)) {
                Fila.style.display = "";
            } else {
                Fila.style.display = "none";
            }
        });
    });
}
//FUNCTION FOR REGISTRAR CUENTA CREDITO
async function CuentaCreditoInsertar() {
    let btnRegistrar = document.getElementById("btnRegistrar");

    if (btnRegistrar.innerText === "REGISTRAR") {
        LimpiarCamposCuentaCredito();
        OcultarBoton(false, false, true, true, true, false);
        OcultarControles(true, false, true, true, true, true);
        PermitirSeleccionarFila = false;
        CuentaCreditoUltimoCodigo();
        btnRegistrar.innerHTML = '<img src="../Imagen/Icon/AgregarUsuario.png">GUARDAR';
    } else if (btnRegistrar.innerText === "GUARDAR") {
        let Datos = {
            Accion: "CuentaCreditoInsertar",
            CuentaCreditoCodigo: document.getElementById("txtCodigoCC").value,
            CuentaCreditoLimite: document.getElementById("txtLimiteCC").value,
            CuentaCreditoClienteCodigo: document.getElementById("txtCodigoC").value
        };
        if (ValidarCampos(Datos) === 1) {
            try {
                let Mensaje = await EnviarFetch("../Controlador/CuentaCreditoControlador.php", "POST", Datos);

                if (Mensaje.sms) {
                    alert(Mensaje.sms);
                    window.location.href = "frmCuentaCredito.php";
                } else if (Mensaje.sms1) {
                    alert(Mensaje.sms1);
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
// FUNCTION FOR CANCELAR ACCION EN CUENTA CREDITO
function CuentaCreditoCancelar() {
    if (document.querySelector("#tblCuentaCreditoEliminado tbody tr.SeleccionarFila")) {
        alert("No selecciones ninguna fila por favor");
    } else {
        OcultarBoton(false, true, false, false, false, true);
        OcultarControles(true, true, true, true, true, true);
        OcultarTabla(false, true);
        LimpiarCamposCuentaCredito();
        MostrarPanelDatosCliente(true);

        PermitirSeleccionarFila = true;
        document.getElementById("btnRegistrar").innerHTML = '<img src="../Imagen/Icon/AgregarUsuario.png">REGISTRAR';
        document.getElementById("btnModificar").innerHTML = '<img src="../Imagen/Icon/ActualizarUsuario.png">MODIFICAR';
        document.getElementById("btnEliminados").innerHTML = '<img src="../Imagen/Icon/Eliminados.png">ELIMINADOS';
    }
}
//FUNCTION FOR MODIFICAR CUENTA CREDITO
async function CuentaCreditoModificar() {
    let btnModificar = document.getElementById("btnModificar");

    if (btnModificar.innerText === "MODIFICAR") {
        if (!document.querySelector("#tblCuentaCredito tbody tr.SeleccionarFila")) {
            alert("SELECCIONA UNA CUENTA ACTIVA PARA MODIFICAR⚠️");
        } else {
            OcultarBoton(true, false, false, true, true, true);
            OcultarControles(true, false, true, true, true, true);
            PermitirSeleccionarFila = false;
            btnModificar.innerHTML = '<img src="../Imagen/Icon/ActualizarUsuario.png">GUARDAR';
        }
    } else if (btnModificar.innerText === "GUARDAR") {
        let Datos = {
            Accion: "CuentaCreditoModificar",
            CuentaCreditoCodigo: document.getElementById("txtCodigoCC").value,
            CuentaCreditoLimite: document.getElementById("txtLimiteCC").value,
            CuentaCreditoSaldoDisponible: document.getElementById("txtSaldoDisponibleCC").value,
            CuentaCreditoClienteCodigo: document.getElementById("txtCodigoC").value
        };

        if (ValidarCampos(Datos) === 1) {
            try {
                let Mensaje = await EnviarFetch("../Controlador/CuentaCreditoControlador.php", "POST", Datos);

                if (Mensaje.sms) {
                    alert(Mensaje.sms);
                    window.location.href = "frmCuentaCredito.php";
                } else if (Mensaje.sms1) {
                    alert(Mensaje.sms1);
                } else if (Mensaje.sms2) {
                    alert(Mensaje.sms2);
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
//FUNCTION FOR ELIMINARR CUENTA CREDITO
async function CuentaCreditoEliminar() {
    if (!document.querySelector("#tblCuentaCredito tbody tr.SeleccionarFila")) {
        alert("SELECCIONA UNA CUENTA ACTIVA PARA ELIMINAR⚠️");
    } else {
        let Datos = {
            Accion: "CuentaCreditoEliminar",
            CuentaCreditoCodigo: document.getElementById("txtCodigoCC").value,
            CuentaCreditoClienteCodigo: document.getElementById("txtCodigoC").value
        };
        try {
            let Mensaje = await EnviarFetch("../Controlador/CuentaCreditoControlador.php", "POST", Datos);

            if (Mensaje.sms) {
                alert(Mensaje.sms);
                window.location.href = "frmCuentaCredito.php";
            } else if (Mensaje.sms1) {
                alert(Mensaje.sms1);
            } else if (Mensaje.sms2) {
                alert(Mensaje.sms2);
            } else if (Mensaje.error) {
                alert(Mensaje.error);
            }
        } catch (e) {
            alert(e.stack);
        }
    }
}
//FUNCTION FOR RECUPERAR CUENTA CREDITO
async function CuentaCreditoRecuperar() {
    //Obtener el boton de eliminados
    let btnEliminados = document.getElementById("btnEliminados");
    if (btnEliminados.innerText === "ELIMINADOS") {
        if (document.querySelector("#tblCuentaCreditoEliminado tbody tr")) {
            OcultarBoton(true, false, true, true, false, true);
            OcultarTabla(true, false);
            btnEliminados.innerHTML = "<img src='../Imagen/Icon/restaurar.png'>RECUPERAR";
        } else {
            alert("NO HAY CUENTAS DE CREDITO ELIMINADAS⚠️");
        }
    } else if (btnEliminados.innerText === "RECUPERAR") {
        if (document.querySelector("#tblCuentaCreditoEliminado tbody tr.SeleccionarFila")) {
            try {
                let Datos = {
                    Accion: "CuentaCreditoRecuperar",
                    CuentaCreditoCodigo: document.getElementById("txtCodigoCC").value
                };
                let Mensaje = await EnviarFetch("../Controlador/CuentaCreditoControlador.php", "POST", Datos);
                if (Mensaje.sms) {
                    alert(Mensaje.sms);
                    window.location.href = "frmCuentaCredito.php";
                } else if (Mensaje.error) {
                    alert(Mensaje.error);
                }
            } catch (e) {
                alert(e.stack);
            }
        } else {
            alert("SELECCIONA UNA CUENTA PARA RECUPERARLA⚠️");
        }
    }
}
//FUNCTION FOR LISTAR CUENTA CREDITO
async function CuentaCreditoListar() {
    try {
        let Datos = {
            Accion: "CuentaCreditoListar"
        };
        let Mensaje = await EnviarFetch("../Controlador/CuentaCreditoControlador.php", "POST", Datos);
        let tbody = document.querySelector("#tblCuentaCredito tbody");
        if (Mensaje.sms) {
            let Cuentas = Mensaje.sms;
            for (let i = Cuentas.length - 1; i >= 0; i--) {
                let Fila = tbody.insertRow();
                Fila.onclick = function () {
                    SeleccionarFilaCuentaCredito(this);
                };
                Fila.insertCell().textContent = Cuentas[i].CuentaCreditoCodigo;
                let CuentaCreditoFechaCreacion = new Date(Cuentas[i].CuentaCreditoFechaCreacion.date);
                Fila.insertCell().textContent = CuentaCreditoFechaCreacion.toLocaleString();
                Fila.insertCell().textContent = Cuentas[i].CuentaCreditoLimite;
                Fila.insertCell().textContent = Cuentas[i].CuentaCreditoSaldoDisponible;
                Fila.insertCell().textContent = Cuentas[i].CuentaCreditoClienteCodigo;
            }
        } else if (Mensaje.error) {
            alert(Mensaje.error);
        }
    } catch (e) {
        alert(e.stack);
    }
}
//FUNCTION FOR LISTAR CUENTA CREDITO ELIMINADO
async function CuentaCreditoListarEliminados() {
    try {
        let Datos = {
            Accion: "CuentaCreditoListarEliminados"
        };
        let Mensaje = await EnviarFetch("../Controlador/CuentaCreditoControlador.php", "POST", Datos);
        let tbody = document.querySelector("#tblCuentaCreditoEliminado tbody");
        if (Mensaje.sms) {
            let Cuentas = Mensaje.sms;
            for (let i = Cuentas.length - 1; i >= 0; i--) {
                let Fila = tbody.insertRow();
                Fila.onclick = function () {
                    SeleccionarFilaCuentaCredito(this);
                };
                Fila.insertCell().textContent = Cuentas[i].CuentaCreditoCodigo;
                let CuentaCreditoFechaCreacion = new Date(Cuentas[i].CuentaCreditoFechaCreacion.date);
                Fila.insertCell().textContent = CuentaCreditoFechaCreacion.toLocaleString();
                Fila.insertCell().textContent = Cuentas[i].CuentaCreditoLimite;
                Fila.insertCell().textContent = Cuentas[i].CuentaCreditoSaldoDisponible;
                Fila.insertCell().textContent = Cuentas[i].CuentaCreditoClienteCodigo;
            }
        } else if (Mensaje.error) {
            alert(Mensaje.error);
        }
    } catch (e) {
        alert(e.stack);
    }
}
//FUNCTION FOR CUENTA CREDITO ULTIMO CODIGO
async function CuentaCreditoUltimoCodigo() {
    try {
        let Datos = {
            Accion: "CuentaCreditoUltimoCodigo"
        };
        let Mensaje = await EnviarFetch("../Controlador/CuentaCreditoControlador.php", "POST", Datos);

        if (Mensaje.sms) {
            let Cod = Mensaje.sms;
            let CodigoCompleto = Cod.CuentaCreditoCodigo;
            let Codigo = CodigoCompleto;
            let Prefijo = Codigo.slice(0, 3); // "CCR"
            let Numero = Codigo.slice(3);     // "0001"
            let NumeroInt = parseInt(Numero, 10);
            let NumeroNuevo = NumeroInt + 1;
            let NumeroFormateado = NumeroNuevo.toString().padStart(4, '0');
            let NuevoCodigo = Prefijo + NumeroFormateado;
            document.getElementById("txtCodigoCC").value = NuevoCodigo;

        } else if (Mensaje.sms1) {
            document.getElementById("txtCodigoCC").value = "CCR0001";
            return;
        } else if (Mensaje.error) {
            alert(Mensaje.error);
        }
    } catch (e) {
        alert(e.stack);
    }
}
// FUNCTION FOR LISTAR CLIENTES PARA CUENTA CREDITO
async function ClienteListarParaCuentaCredito() {
    try {
        let Datos = {
            Accion: "ClienteListar"
        };
        let Mensaje = await EnviarFetch("../Controlador/ClienteControlador.php", "POST", Datos);
        let tbody = document.querySelector("#tblCliente tbody");
        if (Mensaje.sms) {
            let Clientes = Mensaje.sms;
            for (let i = Clientes.length - 1; i >= 0; i--) {
                let Fila = tbody.insertRow();
                Fila.onclick = function () {
                    SeleccionarFilaCuentaCredito(this);
                };
                Fila.insertCell().textContent = Clientes[i].ClienteCodigo;
                Fila.insertCell().textContent = Clientes[i].NombreCompleto;
                Fila.insertCell().textContent = Clientes[i].ClienteTipoDocumento;
                Fila.insertCell().textContent = Clientes[i].ClienteNumeroDocumento;
            }
        } else if (Mensaje.error) {
            alert(Mensaje.error);
        }
    } catch (e) {
        alert(e.stack);
    }
}







//FUNCION MOSTRAR LAS CUENTAS POR COBRAR
async function CuentaCreditoPorCobrar() {
    try {
        //Obtener los datos
        let Datos = {
            Accion: "CuentaCreditoPorCobrar"
        };
        //Mandamos el json 
        //Obtenemos la respuesta 
        let Respuesta = await fetch("../Controlador/CuentaCreditoControlador.php",
                {
                    method: "POST", //Usamos el metodo post para el envio
                    headers: {"Content-Type": "application/json"}, //Indicamos en que formato se enviara el json
                    body: JSON.stringify(Datos)//Convertir los datos en json
                });
        //Verificamos que la respuesta este bien
        if (!Respuesta.ok) {
            throw new Error(`Error ${Respuesta.status}: ${Respuesta.statusText}`);

        }
        //Convertir la respuesta en json
        let Mensaje = await Respuesta.json();

        //Validar el tipo de mensaje 
        if (Mensaje.sms) {
            //Obtener el array con datos
            let Cuentas = Mensaje.sms;
            //Obtenemos la tabla
            let Tabla = document.getElementById("tblCuentaPorCobrar");
            //Insertamos todas las filas con datos
            for (var i = Cuentas.length - 1; i >= 0; i--) {
                //Insertamos una fila 
                let Fila = Tabla.insertRow();
                Fila.insertCell().textContent = Cuentas[i].CuentaCreditoCodigo;
                //Obtener el text a fecha
                let Fecha = new Date(Cuentas[i].CuentaCreditoFechaCreacion.date);
                Fila.insertCell().textContent = Fecha.toLocaleString("es-PE");
                Fila.insertCell().textContent = Cuentas[i].CuentaCreditoLimite;
                Fila.insertCell().textContent = Cuentas[i].CuentaCreditoSaldoDisponible;
                Fila.insertCell().textContent = Cuentas[i].ClienteCodigo;
                Fila.insertCell().textContent = Cuentas[i].NombreCompleto;
                Fila.insertCell().textContent = Cuentas[i].ClienteTipoDocumento;
                Fila.insertCell().textContent = Cuentas[i].ClienteNumeroDocumento;
            }
        } else if (Mensaje.error) {
            alert(Mensaje.error);
            return;
        }
    } catch (e) {
        alert(e.message);
    }


}
//FUCIÓN PARA MOSTRAR PANEL DE DATOS DE CLIENTE
function OcultarDatosCliente() {
    document.getElementById("pDatosCliente").classList.add("Ocultar");
}
//FUCIÓN PARA OCULTA PANEL DE DATOS DE CLIENTE
function MostrarDatosCliente() {
    document.getElementById("pDatosCliente").classList.remove("Ocultar");
}
//FUNCIÓN PARA ELIMINAR LIMPIAR LOS CAMPOS DE CLIENTE
function LimpiarCampoDatoCliente() {
    document.getElementById("txtCodigoC").value = "";
    document.getElementById("txtNombreC").value = "";
    document.getElementById("txtDocumentoC").value = "";
    document.getElementById("txtTelefonoC").value = "";
    document.getElementById("txtDireccionC").value = "";
    document.getElementById("txtLimiteCredito").value = "";
    document.getElementById("txtCreditoDisponible").value = "";
}
//FUNCIÓN PARA LIMPIAR TABLA
function LImpiarTablaCompraCliente() {
    //Obtenermos la tabla
    let Tabla = document.getElementById("tblCuentaPorPagar");
    let Filas = Tabla.rows.length;
    //Recorremos todas las filas para eliminarlas
    for (let i = Filas - 1; i > 0; i--) {
        Tabla.deleteRow(i);
    }
}
//Función para calcular el total todas las ventas
function CalcularTotalVentas() {
    //Variable para sumar el total
    let Total = 0.0;
    //Obtener la tabla
    let Tabla = document.getElementById("tblCuentaPorPagar");
    //Obtener la cantidad de filas
    let Filas = Tabla.rows.length;
    //Validar que halla mas de una filas aparte del head
    if (Filas > 1) {
        //Recorrer todas las filas
        for (let i = 1; i < Filas; i++) {
            //Obtener la fila
            let Fila = Tabla.rows[i];
            //Validar que halla una fila y que tenga mas de una celda
            if (Fila && Fila.cells.length > 1) {
                //Obtener el texto dentro de la celda
                let Texto = Fila.cells[1].textContent.trim();
                //Convertirlo a float
                let Cantidad = parseFloat(Texto);
                //Sumamos las cantidades
                Total += Cantidad;
            }
        }

    }
    //Mostramos el total en el txt
    document.getElementById("txtTotalPagar").value = Total;
}
//FUNCIÓN PARA SELECCIONAR UNA FILA
function SeleccionarFila(Fila) {
    if (Fila.classList.contains("SeleccionarFila")) {
        if (PermitirSeleccionarFila === true) {
            ValidarFilaSeleccionada = false;
            Fila.classList.remove("SeleccionarFila");
            document.getElementById("txtCodigoVenta").value = "";
            document.getElementById("txtTotalVenta").value = "";
        }
    } else {
        if (PermitirSeleccionarFila === true) {
            ValidarFilaSeleccionada = true;
            document.querySelectorAll("#tblCuentaPorPagar tbody tr").forEach(FilaActual => {
                FilaActual.classList.remove("SeleccionarFila");
            });
            Fila.classList.add("SeleccionarFila");
            //Mostramos los datos de esa fila en lo input
            document.getElementById("txtCodigoVenta").value = Fila.cells[0].textContent.trim();
            document.getElementById("txtTotalVenta").value = Fila.cells[1].textContent.trim();
        }

    }
}
async function ConsultaCliente() {
    //try catch para capturar los errores
    try {
        //Obtener los datos
        let Datos = {
            Accion: "ConsultaCliente",
            ClienteNumeroDocumento: document.getElementById("txtBuscarCliente").value
        };
        //Mandar el json
        //Obtener la respuesta
        let Respuesta = await fetch("../Controlador/VentaControlador.php",
                {
                    method: "POST", //Metodo para el envio de datos
                    headers: {"Content-Type": "application/json"}, //Indicamos en que formato se enviara el json
                    body: JSON.stringify(Datos)//Convertimos los datos en json
                });
        //Validamos que este todo bien con la respuesta
        if (!Respuesta.ok) {
            throw new Error(`Error ${Respuesta.status}: ${Respuesta.statusText}`);
        }
        //Convertimos al respuesta en json 
        let Mensaje = await Respuesta.json();

        //OCULTAR EL PANEL CON LOS DATOS DE CLIENTE
        OcultarDatosCliente();
        //LIMPIAR CAMPOS DE DATOS DEL CLIENTE
        LimpiarCampoDatoCliente();
        //Limpiar Filas de la tabla
        LImpiarTablaCompraCliente();
        //Validamos cada condicion
        if (Mensaje.sms) {
            //Obtenemos la fila con datos
            let Cliente = Mensaje.sms;
            document.getElementById("txtCodigoC").value = Cliente.ClienteCodigo;
            document.getElementById("txtNombreC").value = Cliente.NombreCompleto;
            document.getElementById("txtDocumentoC").value = Cliente.ClienteNumeroDocumento;
            document.getElementById("txtTelefonoC").value = Cliente.ClienteNumeroTelefono;
            document.getElementById("txtDireccionC").value = Cliente.ClienteDireccion;
            document.getElementById("txtLimiteCredito").value = Cliente.CuentaCreditoLimite;
            document.getElementById("txtCreditoDisponible").value = Cliente.CuentaCreditoSaldoDisponible;
            //MOSTRAR EL PANEL CON LOS DATOS DEL CLIENTE
            MostrarDatosCliente();
            //MOSTRAR TODAS LAS COMPRAS DEL CLIENTE
            ListarComprasCliente();
        } else if (Mensaje.sms1) {
            alert(Mensaje.sms1);
        } else if (Mensaje.error) {
            alert(Mensaje.error);
        }
    } catch (e) {
        alert(e.message);
        console.log(e.stack);
    }

}
//FUNCIÓN PARA MOSTRAR TODAS LAS COMPRAS DEL CLIENTE
async function ListarComprasCliente() {
    //try catch para capturar errores
    try {
        //Obtener los datos
        let Datos = {
            Accion: "ListarComprasCliente",
            ClienteCodigo: document.getElementById("txtCodigoC").value
        };
        //Mandamos el json
        //Recibimos la respuesta
        let Respuesta = await fetch("../Controlador/CuentaCreditoControlador.php",
                {
                    method: "POST", //Metodo usaremos para el envio
                    headers: {"Content-Type": "application/json"}, //Indicamos el formato que usaremos para el envio
                    body: JSON.stringify(Datos)//Convertimos los datos en json
                });
        //Validamos que la respuesta no tenga errores
        if (!Respuesta.ok) {
            throw new Error(`Error ${Respuesta.status}: ${Respuesta.statusText}`);
        }
        //Convertimos la respuesta en json
        let Mensaje = await Respuesta.json();
        if (Mensaje.sms) {
            //Obtenemos el array con datos
            let Datos = Mensaje.sms;
            //Obtener el tbody de la tabla
            let Tbody = document.querySelector("#tblCuentaPorPagar tbody");
            //Recorer cada fila de los datos y colocarlos en la tabla
            for (var i = Datos.length - 1; i >= 0; i--) {
                //Insertamos una fila
                let Fila = Tbody.insertRow();
                //Asignamos una funciona a cada fila
                Fila.onclick = function () {
                    SeleccionarFila(this);
                };
                //Colocamos los datos en cada celda correspondiente de la fila
                Fila.insertCell().textContent = Datos[i].VentaCodigo;
                Fila.insertCell().textContent = Datos[i].VentaTotal;
                //Dar Formato a la fecha
                let Fecha = new Date(Datos[i].VentaFecha.date);
                //Obtener la fecha con hora
                let FechaConHora = Fecha.toLocaleString("es-PE");
                Fila.insertCell().textContent = FechaConHora;
                Fila.insertCell().textContent = Datos[i].VentaTipoPago;
                Fila.insertCell().textContent = Datos[i].VentaEstadoPago;
            }
        } else if (Mensaje.error) {
            alert(Mensaje.error);
            return;
        }
    } catch (e) {
        alert(e.message);
        console.log(e.stack);
    }

}
//FUNCIÓN PARA PARGAR POR PARTE
async function PagarPorParte() {
    //Obtenemos la seleccion del radio
    let rSeleccionado = document.querySelector('input[name="TypoPago"]:checked');
    //validamos que este selecciona el correcto
    if (rSeleccionado?.value === "Parte") {
        //Validamos que ya se halla mostrado o buscado al cliente
        if (document.getElementById("pDatosCliente").classList.contains("Ocultar")) {
            alert("Busca al cliente para poder pagar sus cuentas");//El cliente aun no fue buscado
        } else {//El cliente ya fue buscado
            if (ValidarFilaSeleccionada === true) {//Si hay una Fila seleccionada

                //COMIENZO DEL PAGO
                if (document.getElementById("btnPagarParte").innerHTML === "PAGAR PARTE") {
                    //Cambiamos el nombre del boton
                    document.getElementById("btnPagarParte").innerHTML = "FINALIZAR";
                    //Desabilitamos unos botones
                    Botones(true, true, false);
                    //Desabilitamos unos controles
                    Controles(false, true, true, false, false, false);
                    //Bloquear la seleccion de Filas
                    PermitirSeleccionarFila = false;

                    //FINALIZACIÓN DEL PAGO
                } else if (document.getElementById("btnPagarParte").innerHTML === "FINALIZAR") {
                    let Monto = parseFloat(document.getElementById("txtMonto").value);
                    let TotalVenta = parseFloat(document.getElementById("txtTotalVenta").value);
                    //Validar si el monto ingresado eS igual al total de la venta
                    //Asegurar el pago total de la venta
                    if (Monto === TotalVenta) {
                        let MetodoPago = document.getElementById("cbxMetodoPago").value;
                        if (MetodoPago === "") {
                            alert("Selecciona el metodo de pago");
                        } else {
                            document.getElementById("btnPagarParte").innerHTML = "PAGAR PARTE";
                            //Desabilitamos unos botones
                            Botones(false, false, false);
                            //Desabilitamos unos controles
                            Controles(false, false, false, true, true, true);
                            //Bloquear la seleccion de Filas
                            PermitirSeleccionarFila = true;
                            try {
                                //Obtener los datos
                                let Datos = {
                                    Accion: "CreditoPagoInsertar",
                                    CreditoPagoMonto: parseFloat(document.getElementById("txtMonto").value),
                                    CreditoPagoMetodoPago: document.getElementById("cbxMetodoPago").value,
                                    CreditoPagoObservacion: document.getElementById("txaObservaciones").value,
                                    CreditoPagoVentaCodigo: document.getElementById("txtCodigoVenta").value
                                };
                                //Mandamos el json
                                //Obtenemos la respuesta
                                let Respuesta = await fetch("../Controlador/CreditoPagoControlador.php", {
                                    method: "POST",
                                    headers: {"Content-Type": "application/json"},
                                    body: JSON.stringify(Datos)
                                });
                                //Validamos que no halla errores con la Respuesta
                                if (!Respuesta.ok) {
                                    throw new Error(`Error ${Respuesta.status}: ${Respuesta.statusText}`);
                                }
                                //Convertimos la respuesta en json 
                                let Mensaje = await Respuesta.json();
                                if (Mensaje.sms) {
                                    alert(Mensaje.sms);
                                    window.location.href = "frmCuentaCreditoPagar.php";
                                    return;
                                } else {
                                    alert(Mensaje.error);
                                    return;
                                }
                            } catch (e) {
                                alert(e.message);
                                console.log(e.stack);
                                console.log(e.message);
                                console.log(e.name);
                            }
                        }
                        return;
                    } else if (Monto > TotalVenta) {
                        alert("El monto ingresado supera el total de la venta \n ingresa el monto equivalente a la venta");
                        return;
                    } else {
                        alert("El monto ingresado no cubre el total de la venta");
                        return;
                    }
                }
            } else {
                alert("Selecciona una de las compras del cliente a pagar");
                return;
            }
        }
    } else {
        alert("Selecciona el tipo de pago por partes");
        return;
    }
}
//FUNCIÓN PARA PAGAR COMPLETO
async function PagarCompleto() {
    //Validar que nombre tiene el boton para hacer ciertas acciones
    if (document.getElementById("btnPagarCompleto").innerHTML === "PAGAR COMPLETO") {
        //Obtenemos al radio
        let TipoPago = document.querySelector("input[name='TypoPago']:checked");
        //Validar que este selccionado el radio de completo
        if (TipoPago?.value === "Completo") {
            //Validar que el panel de mostrar datos de cliente este mostrado
            //Para ver si se obtuvo un cliente o no
            if (document.getElementById("pDatosCliente").classList.contains("Ocultar")) {
                alert("Debes Buscar a un cliente para continuar");
                return;
            } else {
                //Obtenemos la tabla para validar que halla cuentas que pagar 
                let Tabla = document.getElementById("tblCuentaPorPagar");
                let Filas = Tabla.rows.length;
                //Validamos que halla mas de 1 fila en la tabla, el head no cuenta
                if (Filas > 1) {
                    document.getElementById("btnPagarCompleto").innerHTML = "FINALIZAR";//Cambiamos el nombre
                    //Habilitar cierto botones 
                    Botones(true, false, true);
                    //Habilitar cierto controles
                    Controles(true, false, true, false, false, false);
                    //Desabilitar seleccion de filas
                    PermitirSeleccionarFila = false;
                } else {
                    alert("El Cliente no tienes deudas a pagar");
                    return;
                }
            }
        } else {
            alert("Selecciona el tipo de pago completo");
            return;
        }
    } else if (document.getElementById("btnPagarCompleto").innerHTML === "FINALIZAR") {
        let Monto = Number(document.getElementById("txtMonto").value);
        let TotalVenta = Number(document.getElementById("txtTotalPagar").value);
        let MetodoPago = document.getElementById("cbxMetodoPago").value;
        //Validamos que los campos esten llenos 
        if (Monto === 0 || TotalVenta === 0 || MetodoPago === "") {
            alert("Campos inconpletos");
            return;
        } else {
            //Validamos que el monto ingresado sea igual al total de todas las ventas
            if (Monto === TotalVenta) {
                //Obtenemos la tabla para validar que halla cuentas que pagar 
                let Tabla = document.getElementById("tblCuentaPorPagar");
                let Filas = Tabla.rows;
                for (let i = 1; i < Filas.length; i++) {
                    try {
                        //Obtengo los datos
                        let Datos = {
                            Accion: "CreditoPagoInsertar",
                            CreditoPagoMonto: parseFloat(Filas[i].cells[1].textContent.trim()),
                            CreditoPagoMetodoPago: document.getElementById("cbxMetodoPago").value,
                            CreditoPagoObservacion: document.getElementById("txaObservaciones").value,
                            CreditoPagoVentaCodigo: Filas[i].cells[0].textContent.trim()
                        };
                        //Mandamos el json
                        //OBtenemos la respuesta
                        let Respuesta = await fetch("../Controlador/CreditoPagoControlador.php",
                                {
                                    method: "POST",
                                    headers: {"Content-Type": "application/json"},
                                    body: JSON.stringify(Datos)
                                });
                        //Validamo que la respuesta no tenga errores
                        if (!Respuesta.ok) {
                            throw new Error(`Error ${Respuesta.status}: ${Respuesta.statusText}`);
                        }
                        //Convertimos la respuesta en un json
                        let Mensaje = await Respuesta.json();
                        if (Mensaje.error) {
                            alert(Mensaje.error);
                            return;
                        }
                    } catch (e) {
                        alert(e.message);
                        console.log(e.stack);
                    }
                }
                alert("Deuda pagada completamente");
                document.getElementById("btnPagarCompleto").innerHTML = "PAGAR COMPLETO";//Cambiamoe el nombre
                window.location.href = "frmCuentaCreditoPagar.php";
                return;
            } else if (Monto > TotalVenta) {
                alert("El monto es mayor al total \n ingrese un monto equivalente al total");
                return;
            } else {
                alert("El monto es menor al total \n ingresa un monto equivalente al total");
                return;
            }
        }
    }
}
//FUNCIÓN PARA MOSTRAR Y OCULTAR BOTONES
function Botones(btnBuscarCliente, btnPagarCompleto, btnPagarParte) {
    document.getElementById("btnBuscarCliente").disabled = btnBuscarCliente;
    document.getElementById("btnPagarCompleto").disabled = btnPagarCompleto;
    document.getElementById("btnPagarParte").disabled = btnPagarParte;
}
//FUNCIÓN PARA MOSTRAR Y OCULTAR CONTROLES
function Controles(rParte, rCompleto, txtBuscarCliente, txtMonto, cbxMetodoPago, txaObservaciones) {
    document.getElementById("rParte").disabled = rParte;
    document.getElementById("rCompleto").disabled = rCompleto;
    document.getElementById("txtBuscarCliente").disabled = txtBuscarCliente;
    document.getElementById("txtMonto").disabled = txtMonto;
    document.getElementById("cbxMetodoPago").disabled = cbxMetodoPago;
    document.getElementById("txaObservaciones").disabled = txaObservaciones;
}
