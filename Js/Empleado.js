document.addEventListener("DOMContentLoaded",function(){
   BuscarEmpleado(); 
   BuscarEmpleadoEliminado();
});

//VARIABLES PARA PERMITIR LA SELECCION DE FILAS EN LAS TABLAS
let PermitirSeleccionarFila = true;
//FUNCTION FOR OBTENER CODIGO EMPLEADO
async function ObtenerCodigoEmpleadoParaRegistro() {
    let Datos = {
        Accion: "EmpleadoUltimo"
    };
    try {
        let Mensaje = await EnviarFetch("../Controlador/EmpleadoControlador.php", "POST", Datos);
        if (Mensaje.sms && Mensaje.sms.EmpleadoCodigo) {
            let Codigo = Mensaje.sms.EmpleadoCodigo;
            let Prefijo = Codigo.slice(0, 3); // "EMP"
            let Numero = Codigo.slice(3); // "0005"
            let NumeroInt = parseInt(Numero, 10);
            let NumeroNuevo = NumeroInt + 1;
            let NumeroFormateado = NumeroNuevo.toString().padStart(4, '0');
            let NuevoCodigo = Prefijo + NumeroFormateado;
            document.getElementById("txtCodigoE").value = NuevoCodigo;
        } else {
            // Mensaje.sms es null, undefined o no tiene EmpleadoCodigo
            document.getElementById("txtCodigoE").value = "EMP0001";
        }
    } catch (e) {
        alert(e.stack);
    }
}
//FUNCTION PARA OCULTAR LAS TABLAS DE ACTIVOS Y ELIMINADOS
function OcultarTabla(TablaActivos, TablaInactivos) {
    if (TablaActivos === true) {//Se oculta la TablaEmpleado
        document.querySelector(".PTablaEmpleado").classList.add("Ocultar");
    } else if (TablaActivos === false) {//Se muestra la TablaEmpleado
        document.querySelector(".PTablaEmpleado").classList.remove("Ocultar");
    }
    if (TablaInactivos === true) {//se oculta la PTablaEmpleadoEliminado
        document.querySelector(".PTablaEmpleadoEliminado").classList.add("Ocultar");
    } else if (TablaInactivos === false) {//se muestra la PTablaEmpleadoEliminado
        document.querySelector(".PTablaEmpleadoEliminado").classList.remove("Ocultar");
    }
}
//FUNCTION PARA OCULTAR BOTONES
function OcultarBoton(btnRegistrar, btnCancelar, btnModificar, btnEliminar, btnEliminados) {
    document.getElementById("btnRegistrar").disabled = btnRegistrar;
    document.getElementById("btnCancelar").disabled = btnCancelar;
    document.getElementById("btnModificar").disabled = btnModificar;
    document.getElementById("btnEliminar").disabled = btnEliminar;
    document.getElementById("btnEliminados").disabled = btnEliminados;
}
//FUNCTION PARA OCULTAR CONTROLES
function OcultarControles(txtCodigoE, txtNombreE, txtApellidoPaternoE, txtApellidoMaternoE, dtFechaNacimientoE, txtTelefonoE, txtCorreo, cbxTipoDocumento, txtNumeroDocumento) {
    document.getElementById("txtCodigoE").disabled = txtCodigoE;
    document.getElementById("txtNombreE").disabled = txtNombreE;
    document.getElementById("txtApellidoPaternoE").disabled = txtApellidoPaternoE;
    document.getElementById("txtApellidoMaternoE").disabled = txtApellidoMaternoE;
    document.getElementById("dtFechaNacimientoE").disabled = dtFechaNacimientoE;
    document.getElementById("txtTelefonoE").disabled = txtTelefonoE;
    document.getElementById("txtCorreo").disabled = txtCorreo;
    document.getElementById("cbxTipoDocumento").disabled = cbxTipoDocumento;
    document.getElementById("txtNumeroDocumento").disabled = txtNumeroDocumento;
}
//FUNCTION FOR SELECTION ROW
function SeleccionarFila(Fila) {
    if (Fila.classList.contains("SeleccionarFila")) {
        if (PermitirSeleccionarFila === true) {
            Fila.classList.remove("SeleccionarFila");
        }
    } else {
        if (PermitirSeleccionarFila === true) {
            document.querySelectorAll("#tblEmpleado tbody tr").forEach(FilaActual => {
                FilaActual.classList.remove("SeleccionarFila");
            });
            document.querySelectorAll("#tblEmpleadoEliminado tbody tr").forEach(FilaActual => {
                FilaActual.classList.remove("SeleccionarFila");
            });
            Fila.classList.add("SeleccionarFila");
            LimpiarCampos();
            document.getElementById("txtCodigoE").value = Fila.cells[0].textContent;
            document.getElementById("txtNombreE").value = Fila.cells[1].textContent;
            document.getElementById("txtApellidoPaternoE").value = Fila.cells[2].textContent;
            document.getElementById("txtApellidoMaternoE").value = Fila.cells[3].textContent;
            document.getElementById("dtFechaNacimientoE").value = Fila.cells[4].textContent;
            document.getElementById("txtTelefonoE").value = Fila.cells[5].textContent;
            document.getElementById("txtCorreo").value = Fila.cells[6].textContent;
            document.getElementById("cbxTipoDocumento").value = Fila.cells[7].textContent;
            document.getElementById("txtNumeroDocumento").value = Fila.cells[8].textContent;
        }
    }
}
//FUNCTION FOR CLEAR FIELDS
function LimpiarCampos() {
    document.getElementById("txtCodigoE").value = "";
    document.getElementById("txtNombreE").value = "";
    document.getElementById("txtApellidoPaternoE").value = "";
    document.getElementById("txtApellidoMaternoE").value = "";
    document.getElementById("dtFechaNacimientoE").value = "";
    document.getElementById("txtTelefonoE").value = "";
    document.getElementById("txtCorreo").value = "";
    document.getElementById("cbxTipoDocumento").value = "";
    document.getElementById("txtNumeroDocumento").value = "";
}
//FUNCTION FOR SEND FETCH
async function EnviarFetch(Url, Metodo, Datos) {
    try {
        let Respuesta = await fetch(Url, {
            method: Metodo,
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(Datos)
        });
        //Validamos que la respuesta no tenga errores
        if (!Respuesta.ok) {
            throw new Error(`Error ${Respuesta.status}: ${Respuesta.statusText}`);
        }
//Convertir la respuesta en json
        let Mensaje = await Respuesta.json();
        return Mensaje;
    } catch (e) {
        alert(e.message);
        console.log(e.stack);
        throw e;
    }
}
//FUNCTION FOR VALIDAR CAMPOS
function ValidarCampos(Datos) {
    if (Datos.EmpleadoCodigo === "") {
        return "Campo codigo incompleto";
    } else if (Datos.EmpleadoNombre === "") {
        return "Campo nombre incompleto";
    } else if (Datos.EmpleadoApellidoPaterno === "") {
        return "Campo apellido paterno incompleto";
    } else if (Datos.EmpleadoApellidoMaterno === "") {
        return "Campo apellido materno incompleto";
    } else if (Datos.EmpleadoFechaNacimiento === "") {
        return "Campo fecha de nacimiento incompleto";
    } else if (Datos.EmpleadoNumeroTelefono === "") {
        return "Campo telefono incompleto";
    } else if (Datos.EmpleadoCorreo === "") {
        return "Campo correo incompleto";
    } else if (Datos.EmpleadoTipoDocumento === "") {
        return "Campo tipo documento incompleto";
    } else if (Datos.EmpleadoNumeroDocumento === "") {
        return "Campos numero documento incompleto";
    }
    return 1;
}
//FUNCTION PARA REGISTRAR UN EMPLEADO
async function EmpleadoInsertar() {
    if (document.getElementById("btnRegistrar").innerText === "REGISTRAR") {
        document.getElementById("btnRegistrar").innerHTML = '<img src="../Imagen/Icon/AgregarUsuario.png">GUARDAR';
        //Controles
        OcultarControles(true, false, false, false, false, false, false, false, false);
        //Botones
        OcultarBoton(false, false, true, true, true);
        //No se puede seleccionar filas
        PermitirSeleccionarFila = false;
        //Limpiar campos
        LimpiarCampos();
        ObtenerCodigoEmpleadoParaRegistro();
    } else if (document.getElementById("btnRegistrar").innerText === "GUARDAR") {

//Obtener los datos
        let Datos = {
            Accion: "EmpleadoInsertar",
            EmpleadoCodigo: document.getElementById("txtCodigoE").value,
            EmpleadoNombre: document.getElementById("txtNombreE").value,
            EmpleadoApellidoPaterno: document.getElementById("txtApellidoPaternoE").value,
            EmpleadoApellidoMaterno: document.getElementById("txtApellidoMaternoE").value,
            EmpleadoFechaNacimiento: document.getElementById("dtFechaNacimientoE").value,
            EmpleadoNumeroTelefono: document.getElementById("txtTelefonoE").value,
            EmpleadoCorreo: document.getElementById("txtCorreo").value,
            EmpleadoTipoDocumento: document.getElementById("cbxTipoDocumento").value,
            EmpleadoNumeroDocumento: document.getElementById("txtNumeroDocumento").value
        };
        $ValidacionDatos = ValidarCampos(Datos);
        //Validar Datos
        if ($ValidacionDatos !== 1) {
            alert($ValidacionDatos);
        } else {
            try {
                let Mensaje = await EnviarFetch("../Controlador/EmpleadoControlador.php", "POST", Datos);
                if (Mensaje.sms) {
                    alert(Mensaje.sms);
                    document.getElementById("btnRegistrar").innerHTML = '<img src="../Imagen/Icon/AgregarUsuario.png">REGISTRAR';
                    window.location.href = "frmEmpleado.php";
                } else if (Mensaje.error) {
                    alert(Mensaje.error);
                    return;
                }
            } catch (e) {
                alert(e.message);
                console.log(e.stack);
            }
        }
    }
}
//FUNCTION FOR CANCELAR
function EmpleadoCancelar() {
    if (document.querySelector("#tblEmpleadoEliminado tbody tr.SeleccionarFila")) {
        alert("No seleccione ninguna fila por favor");
    } else {
        OcultarBoton(false, true, false, false, false);
        OcultarControles(true, true, true, true, true, true, true, true, true);
        LimpiarCampos();
        OcultarTabla(false, true);
        PermitirSeleccionarFila = true;
        document.getElementById("btnRegistrar").innerHTML = "<img src='../Imagen/Icon/AgregarUsuario.png'>REGISTRAR";
        document.getElementById("btnModificar").innerHTML = "<img src='../Imagen/Icon/ActualizarUsuario.png'>MODIFICAR";
        document.getElementById("btnEliminados").innerHTML = "<img src='../Imagen/Icon/Eliminados.png'>ELIMINADOS";
    }
}
//FUNCTION PARA MODIFICAR UN EMPLEADO
async function EmpleadoModificar() {
    if (document.querySelector(".SeleccionarFila")) {
        if (document.getElementById("btnModificar").innerText === "MODIFICAR") {
            document.getElementById("btnModificar").innerHTML = "<img src='../Imagen/Icon/ActualizarUsuario.png'>GUARDAR";
            OcultarBoton(true, false, false, true, true);
            OcultarControles(true, false, false, false, false, false, false, false, false);
            PermitirSeleccionarFila = false;
        } else if (document.getElementById("btnModificar").innerText === "GUARDAR") {
            let Datos = {
                Accion: "EmpleadoModificar",
                EmpleadoCodigo: document.getElementById("txtCodigoE").value,
                EmpleadoNombre: document.getElementById("txtNombreE").value,
                EmpleadoApellidoPaterno: document.getElementById("txtApellidoPaternoE").value,
                EmpleadoApellidoMaterno: document.getElementById("txtApellidoMaternoE").value,
                EmpleadoFechaNacimiento: document.getElementById("dtFechaNacimientoE").value,
                EmpleadoNumeroTelefono: document.getElementById("txtTelefonoE").value,
                EmpleadoCorreo: document.getElementById("txtCorreo").value,
                EmpleadoTipoDocumento: document.getElementById("cbxTipoDocumento").value,
                EmpleadoNumeroDocumento: document.getElementById("txtNumeroDocumento").value
            };
            if (ValidarCampos(Datos) === 1) {//Campos completos
                try {
                    let Mensaje = await EnviarFetch("../Controlador/EmpleadoControlador.php", "POST", Datos);
                    if (Mensaje.sms) {
                        alert(Mensaje.sms);
                        window.location.href = "frmEmpleado.php";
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
    } else {
        alert("Selecciona un empleado para modificar sus datos");
    }
}
//FUNCTION PARA ELIMINAR UN EMPLEADO
async function EmpleadoEliminar() {
    if (document.querySelector(".SeleccionarFila")) {
        let Datos = {
            Accion: "EmpleadoEliminar",
            EmpleadoCodigo: document.getElementById("txtCodigoE").value
        };
        try {
            let Mensaje = await EnviarFetch("../Controlador/EmpleadoControlador.php", "POST", Datos);
            if (Mensaje.sms) {
                alert(Mensaje.sms);
                window.location.href = "frmEmpleado.php";
            } else if (Mensaje.error) {
                alert(Mensaje.error);
            }
        } catch (e) {
            alert(e.stack);
        }

    } else {
        alert("Selecciona un empleado a eliminar ❌");
    }
}
//FUCNTION PARA RECUPERAR UN EMPLEADO
async function EmpleadoRecuperar() {
    if (!document.querySelector("#tblEmpleadoEliminado tbody tr")) {
        alert("No hay empleados eliminados");
    } else {
        if (document.getElementById("btnEliminados").innerText === "ELIMINADOS") {
            if (document.querySelector("#tblEmpleado tbody tr.seleccionarFila")) {
                alert("No seleccione ninguna fila por favor");
            } else {
                document.getElementById("btnEliminados").innerHTML = "<img src='../Imagen/Icon/Eliminados.png'>RECUPERAR";
                OcultarBoton(true, false, true, true, false);
                OcultarTabla(true, false);
            }
        } else if (document.getElementById("btnEliminados").innerText === "RECUPERAR") {
            if (document.querySelector("#tblEmpleadoEliminado tbody tr.SeleccionarFila")) {
                let Datos = {
                    Accion: "EmpleadoRecuperar",
                    EmpleadoCodigo: document.getElementById("txtCodigoE").value
                };
                //Enviar Fetch y recibir mensaje
                let Mensaje = await EnviarFetch("../Controlador/EmpleadoControlador.php", "POST", Datos);
                if (Mensaje.sms) {
                    alert(Mensaje.sms);
                    window.location.href = "frmEmpleado.php";
                } else if (Mensaje.error) {
                    alert(Mensaje.error);
                }
            } else {
                alert("Selecciona un empleado para recuperarlo por favor");
            }
        }
    }
}
//FUCNTION PARA BUSCAR UN EMPLEADO
//FUNCTION PARA LISTAR EMPLEADOS ACTIVOS
async function EmpleadoListarActivo() {
    try {
//Crear Datos
        let Datos = {
            Accion: "EmpleadoListarActivo"
        };
        let Mensaje = await EnviarFetch("../Controlador/EmpleadoControlador.php", "POST", Datos);
        //Obtener la tabla 
        let tblEmpleado = document.getElementById("tblEmpleado");
        let tbody = tblEmpleado.querySelector("tbody");
        if (Mensaje.sms) {
            let Empleados = Mensaje.sms;
            for (let i = Empleados.length - 1; i >= 0; i--) {
                let Fila = tbody.insertRow();
                //Dar una funcion para seleccionar fila
                Fila.onclick = function () {
                    SeleccionarFila(this);
                };
                Fila.insertCell().textContent = Empleados[i].EmpleadoCodigo;
                Fila.insertCell().textContent = Empleados[i].EmpleadoNombre;
                Fila.insertCell().textContent = Empleados[i].EmpleadoApellidoPaterno;
                Fila.insertCell().textContent = Empleados[i].EmpleadoApellidoMaterno;
                let EmpleadoFechaNacimiento = new Date(Empleados[i].EmpleadoFechaNacimiento.date);
                Fila.insertCell().textContent = EmpleadoFechaNacimiento.toISOString().split('T')[0];
                Fila.insertCell().textContent = Empleados[i].EmpleadoNumeroTelefono;
                Fila.insertCell().textContent = Empleados[i].EmpleadoCorreo;
                Fila.insertCell().textContent = Empleados[i].EmpleadoTipoDocumento;
                Fila.insertCell().textContent = Empleados[i].EmpleadoNumeroDocumento;
            }
        } else if (Mensaje.sms1) {
            return;
        } else if (Mensaje.error) {
            alert(Mensaje.error);
            return;
        }
    } catch (e) {
        alert(e.stack);
    }
}
//FUNCTION PARA LISTAR EMPLEADOS ELIMINADOS
async function EmpleadoListarInactivos() {
    let Datos = {
        Accion: "EmpleadoListarInactivos"
    };
    try {
        //Enviar Fetch, recibir mensaje
        let Mensaje = await EnviarFetch("../Controlador/EmpleadoControlador.php", "POST", Datos);
        if (Mensaje.sms) {
            let EmpleadosEliminados = Mensaje.sms;
            if (EmpleadosEliminados.length > 0) {
                //Obtenemos la tabla de eliminados
                let tblEmpleadoEliminado = document.getElementById("tblEmpleadoEliminado");
                //Obtenemos el tbody de la tabla
                let tbody = tblEmpleadoEliminado.querySelector("tbody");
                for (let i = EmpleadosEliminados.length - 1; i >= 0; i--) {
                    //Insertamos una fila al tbody de la tabla
                    let Fila = tbody.insertRow();
                    Fila.onclick = function () {
                        SeleccionarFila(this);
                    };
                    Fila.insertCell().innerText = EmpleadosEliminados[i].EmpleadoCodigo;
                    Fila.insertCell().innerText = EmpleadosEliminados[i].EmpleadoNombre;
                    Fila.insertCell().innerText = EmpleadosEliminados[i].EmpleadoApellidoPaterno;
                    Fila.insertCell().innerText = EmpleadosEliminados[i].EmpleadoApellidoMaterno;
                    let Fecha = new Date(EmpleadosEliminados[i].EmpleadoFechaNacimiento.date);
                    Fila.insertCell().innerText = Fecha.toISOString().split('T')[0];
                    Fila.insertCell().innerText = EmpleadosEliminados[i].EmpleadoNumeroTelefono;
                    Fila.insertCell().innerText = EmpleadosEliminados[i].EmpleadoCorreo;
                    Fila.insertCell().innerText = EmpleadosEliminados[i].EmpleadoTipoDocumento;
                    Fila.insertCell().innerText = EmpleadosEliminados[i].EmpleadoNumeroDocumento;
                }
            }
        } else if (Mensaje.error) {
            alert(Mensaje.error);
        }
    } catch (e) {
        alert(e.stack);
    }
}
//FUNCTION PARA BUSCAR EMPLEADO
function BuscarEmpleado(){
    document.getElementById("txtBuscarEmpleado").addEventListener("input",function(){
        let Valor = this.value.trim().toLowerCase();
        let Filas = document.querySelectorAll("#tblEmpleado tbody tr");
        
        Filas.forEach(Fila =>{
            let  EmpleadoNumeroDocumento = Fila.cells[8].textContent.toLowerCase();
            if(EmpleadoNumeroDocumento.includes(Valor)){
                Fila.style.display="";
            }else{
                Fila.style.display="none";
            }
        });
    });
}
//FUNCTION PARA BUSCAR EMPLEADO ELIMINADO
function BuscarEmpleadoEliminado(){
    document.getElementById("txtBuscarEmpleadoEliminado").addEventListener("input",function(){
        let Valor = this.value.trim().toLowerCase();
        let Filas = document.querySelectorAll("#tblEmpleadoEliminado tbody tr");
        Filas.forEach(Fila =>{
            let EmpleadoNumeroDocumento = Fila.cells[8].textContent.toLowerCase();
            if(EmpleadoNumeroDocumento.includes(Valor)){
                Fila.style.display ="";
            }else{
                Fila.style.display = "none";
            }
        });
    });
}