function ElegirTipoVenta() {
    if (document.getElementById("rContado").checked) {
        document.getElementById("pBuscarCliente").classList.add("Ocultar");
        document.getElementById("pDatosCliente").classList.add("Ocultar");
        LimpiarCampoDatosCliente();
    } else if (document.getElementById("rCredito").checked) {
        document.getElementById("pBuscarCliente").classList.remove("Ocultar");
    }
}

function MostrarDatosCliente() {
    document.getElementById("pDatosCliente").classList.remove("Ocultar");
}

function ObtenerUltimoRegistro() {
    let Datos = {
        Accion: "UltimoRegistro"
    };
    fetch("../Controlador/VentaControlador.php",
            {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify(Datos)
            }
    ).then(respuesta => respuesta.json())
            .then(resultado => {
                if (resultado.sms) {
                    document.getElementById("txtCodigoVenta").value = resultado.sms;
                } else if (resultado.sms1) {
                    document.getElementById("txtCodigoVenta").value = resultado.sms1;
                } else if (resultado.error) {
                    alert(resultado.error);
                }
            })
            .catch(error => alert(error));
}

function VentaConsultaCliente() {
//Obtenemos los datos
    let Datos = {
        Accion: "ConsultaCliente",
        ClienteNumeroDocumento: document.getElementById("txtBuscarCliente").value
    };
    //Mandamos el json
    fetch("../Controlador/VentaControlador.php",
            {
                method: "POST", //Metodo que se usara para el envio de datos
                headers: {"Content-Type": "application/json"}, //Indicamos como se enviara el json
                body: JSON.stringify(Datos)//Convertimos datos en json
            }).then(Respuesta => Respuesta.json())//Obtenemos la resputas en json
            .then(Mensaje =>
            {//Mostramos las respuestas o usamos 
                console.log(Mensaje);
                if (Mensaje.sms) {
                    MostrarDatosCliente();
                    //Obtenemos el array
                    let Cliente = Mensaje.sms;
                    document.getElementById("txtCodigoC").value = Cliente.ClienteCodigo;
                    document.getElementById("txtNombreC").value = Cliente.NombreCompleto;
                    document.getElementById("txtDocumentoC").value = Cliente.ClienteNumeroDocumento;
                    document.getElementById("txtTelefonoC").value = Cliente.ClienteNumeroTelefono;
                    document.getElementById("txtDireccionC").value = Cliente.ClienteDireccion;
                    document.getElementById("txtLimiteCredito").value = Cliente.CuentaCreditoLimite;
                    document.getElementById("txtCreditoDisponible").value = Cliente.CuentaCreditoSaldoDisponible;

                } else if (Mensaje.sms1) {
                    alert(Mensaje.sms1);
                    LimpiarCampoDatosCliente();
                    document.getElementById("pDatosCliente").classList.add("Ocultar");
                } else if (Mensaje.error) {
                    alert(Mensaje.error);
                }
            }).catch(Error => alert(Error));
}

function ProductoBuscarConStock() {
//Obtenemos los datos
    let Datos = {
        Accion: "ProductoBuscarConStock",
        ProductoCodigo: document.getElementById("txtBuscarProducto").value
    };
    //Mandamos el json
    fetch("../Controlador/VentaControlador.php",
            {
                method: "POST", //Metodo que usaremos para el envio
                headers: {"Content-Type": "application/json"}, //Indicamos que el envio sera en formato json
                body: JSON.stringify(Datos)//Convertimos los datos en json    
            }).then(Respuesta => Respuesta.json())//Obtenemos la respuesta en formato json
            .then(Mensaje => //Usamos la respuesta
            {
                if (Mensaje.sms) {//Se econtro un producto
                    //Obtenemos el array con los datos del producto
                    const Producto = Mensaje.sms;
                    //Obtenemos el tbody de la tabla con id tblProducto
                    const Tabla = document.querySelector("#tblProducto tbody");
                    //Variable para ver si existe o no la fila en la tabla que queremos insertar
                    let YaExiste = false;
                    //Recoremos cada fila de la tabla 
                    //usamos OF para recoger los valor de la tabla
                    for (let Fila of Tabla.rows) {
                        //Verificamos si la celda existe y si la celda contiene el mismo codigo que el producto que quiero agrega 
                        if (Fila.cells[0] && Fila.cells[0].textContent === Producto.ProductoCodigo) {
                            YaExiste = true;
                            break; //rompemos el for para salir
                        }
                    }
                    //Validamos si el yaexiste en true 
                    //para salir de la funcion y no agregar nada
                    if (YaExiste) {
                        return; //Cancelamos la ejecucion y salimos de la funcion sin agregar nada
                    }

                    //Insertamos una fila
                    const Fila = Tabla.insertRow();
                    //Insertamos los datos a la fila
                    Fila.insertCell().textContent = Producto.ProductoCodigo;
                    Fila.insertCell().textContent = Producto.ProductoNombre;
                    Fila.insertCell().textContent = Producto.StockCantidadActual;
                    Fila.insertCell().textContent = Producto.ProductoPrecioUnitario;
                    //Creamos la celda para el input de cantidad
                    const CeldaCantidad = Fila.insertCell();
                    //Creamos el elemento input para que el usuario coloque la cantidad
                    const input = document.createElement("input");
                    input.type = "number"; //Indicamos que sera numerico
                    input.value = 1; //Valor inicial 1
                    input.min = 1; //No se puede colocar menos de 1
                    input.max = Producto.StockCantidadActual; //Limita la cantidad de acuerdo al stock
                    input.classList.add("CantidadInput"); //Agregamos clase para diseñar de manera opcion
                    //Insertamos el input en su celda
                    CeldaCantidad.appendChild(input);
                    //Insertamos el calcula de total en la celda
                    const CeldaTotal = Fila.insertCell();
                    CeldaTotal.textContent = (Producto.ProductoPrecioUnitario * 1).toFixed(2); // toFixed(2) para agregar dos decimales
                    //Creamos un boton eliminar con una imagen
                    const CeldaBoton = Fila.insertCell(); //Insertamos una nueva celda
                    const Boton = document.createElement("button"); //Creamos el button
                    const Imagen = document.createElement("img"); //Creamos la imagen dentro del boton
                    Imagen.src = "../Imagen/Icon/Eliminar.png"; //Insertamos la ruta del icon
                    Boton.appendChild(Imagen); //Metemos la imagen dentro del boton
                    CeldaBoton.appendChild(Boton); //Insertamos el boton dentro de la celda

                    //Escuchamos cambios en el input cantida para recalcular el total
                    input.addEventListener("input", () => {
                        const Cantidad = parseFloat(input.value) || 0; //Obtenemos la cantidad como numero
                        const Total = Cantidad * Producto.ProductoPrecioUnitario; //Calculamos la cantidad
                        CeldaTotal.textContent = Total.toFixed(2); //Colocamos el nuevo total con decimales
                        //Hacemos la suma de los subtotales 
                        ActualizarTotalVenta();
                    });
                    //Escuchamos el clic en el boton para eliminar esta fila de la tabla
                    Boton.addEventListener("click", () => {
                        Fila.remove(); //Eliminamos la fila completa del dom
                        //Hacemos la suma de los subtotales 
                        ActualizarTotalVenta();
                    });
                    //Hacemos la suma de los subtotales 
                    ActualizarTotalVenta();
                } else if (Mensaje.sms1) {//No se encontro un producto
                    alert(Mensaje.sms1);
                } else if (Mensaje.error) {//Se encontro un error
                    alert(Mensaje.error);
                }
            }).catch(Error => alert(Error)); //Obtenemos el error
}

function LimpiarCampoDatosCliente() {
    document.getElementById("txtNombreC").value = "";
    document.getElementById("txtDocumentoC").value = "";
    document.getElementById("txtTelefonoC").value = "";
    document.getElementById("txtDireccionC").value = "";
    document.getElementById("txtLimiteCredito").value = "";
    document.getElementById("txtCreditoDisponible").value = "";
    document.getElementById("txtNombreC").value = "";
}

//Funcion que calcula la suma de todos los subtotales
function ActualizarTotalVenta() {
//Obtener el tbody de la tabla
    let Tabla = document.querySelector("#tblProducto tbody");
    //Obtengo todas las filas dentro del cuerpo de tabla
    let Filas = Tabla.querySelectorAll("tr");
    //Variable para sumar
    let Total = 0;
    //Recorremos cada fila de la tabla
    for (let Fila of Filas) {
//accedemos a la celda sub total
        let CeldaSubTotal = Fila.cells[5];
        //Obtenemos el valor de la celda
        let Valor = parseFloat(CeldaSubTotal.textContent.trim());
        //sumo
        Total += Valor;
    }
//Muestro el total en el input total
    document.getElementById("txtTotal").value = Total.toFixed(2);
}

// Función asincrónica para registrar una venta y sus detalles
async function VentaRegistrar() {

    if (document.getElementById("rContado").checked || document.getElementById("rCredito").checked) {

        let Datos;

        // Si es venta al contado
        if (document.getElementById("rContado").checked) {
            Datos = {
                Accion: "VentaRegistrar",
                VentaCodigo: document.getElementById("txtCodigoVenta").value,
                VentaTotal: Number(document.getElementById("txtTotal").value),
                VentaTipoPago: document.getElementById("rContado").value,
                VentaEstadoPago: "Pagado",
                VentaClienteCodigo: "CLI0000",
                VentaUsuarioCodigo: document.getElementById("txtUsuarioCodigo").value
            };
        }


        // Si es venta a crédito
        else if (document.getElementById("rCredito").checked) {

            // ⚠ Validación extra: verificar si el cliente no fue buscado
            const divBuscar = document.getElementById("pBuscarCliente");
            const divDatos = document.getElementById("pDatosCliente");

            if (divBuscar.classList.contains("Ocultar") || divDatos.classList.contains("Ocultar")) {
                alert("No se puede procesar la venta: falta seleccionar o buscar un cliente.");
                return; // Detener ejecución completa si no hay cliente válido
            }

            Datos = {
                Accion: "VentaRegistrar",
                VentaCodigo: document.getElementById("txtCodigoVenta").value,
                VentaTotal: Number(document.getElementById("txtTotal").value),
                VentaTipoPago: document.getElementById("rCredito").value,
                VentaEstadoPago: "Pendiente",
                VentaClienteCodigo: document.getElementById("txtCodigoC").value,
                VentaUsuarioCodigo: document.getElementById("txtUsuarioCodigo").value
            };

            if (Datos['VentaTotal'] > Number(document.getElementById("txtCreditoDisponible").value)) {
                alert("Saldo insuficiente del cliente");
                return;
            }
        }

        try {

            // 🆕 Esperamos la respuesta del registro de la venta
            const resVenta = await fetch("../Controlador/VentaControlador.php", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify(Datos)
            });

            // 🆕 Convertimos la respuesta en JSON
            const mensajeVenta = await resVenta.json();

            // Si ocurrió un error, salimos inmediatamente
            if (mensajeVenta.error) {
                alert("aqui" + mensajeVenta.error);
                return; // 🆕 Este return detiene la ejecución de toda la función
            }

            // Si la venta se registró correctamente
            if (mensajeVenta.sms) {
                const tabla = document.getElementById("tblProducto");
                if (tabla.rows.length === 1) {
                    alert("Debe Ingresar Productos para Procesar la venta");
                    try {
                        //Obtener los datos
                        let DatosEliminar = {
                            Accion: "VentaEliminar",
                            VentaCodigo: Datos.VentaCodigo
                        };
                        //Envio el json
                        //Recibo la respuesta en Resputa
                        const Respuesta = await fetch("../Controlador/VentaControlador.php",
                                {
                                    method: "POST", //Metodo con el cual enviaremos el json
                                    headers: {"Content-Type": "application/json"}, //Indicamos en que formato se enviara el json
                                    body: JSON.stringify(DatosEliminar)//Convertir los datos en json       
                                });
                        //Validar que no halla errores en la resputa
                        if (!Respuesta.ok) {
                            throw new Error(`Error ${Respuesta.status}: ${Respuesta.statusText}`);
                        }
                        //si no hsy errores en la respuesta convertila a json
                        let Mensaje = await Respuesta.json();
                        //Validar tipos de mensajes
                        if (Mensaje.sms) {
                            alert(Mensaje.sms);
                        } else if (Mensaje.error) {
                            alert(Mensaje.error);
                        }
                    } catch (e) {
                        alert(e.message);
                    }
                    //Usar Return para evitar que siga ejecutandose el resto
                    return;
                } else {
                    // Recorremos todas las filas de la tabla (excepto el encabezado)
                    for (let i = 1; i < tabla.rows.length; i++) {
                        const fila = tabla.rows[i];

                        const detalle = {
                            Accion: "DetalleVentaInsertar",
                            DetalleVentaCantidad: Number(fila.cells[4].querySelector("input").value),
                            DetalleVentaPrecioUnitario: Number(fila.cells[3].textContent),
                            DetalleVentaSubTotal: Number(fila.cells[5].textContent),
                            DetalleVentaVentaCodigo: Datos.VentaCodigo,
                            DetalleVentaProductoCodigo: fila.cells[0].textContent
                        };

                        try {
                            // 🆕 Esperamos la respuesta del registro del detalle
                            const resDetalle = await fetch("../Controlador/VentaControlador.php", {
                                method: "POST",
                                headers: {"Content-Type": "application/json"},
                                body: JSON.stringify(detalle)
                            });

                            // 🆕 Convertimos la respuesta en JSON
                            const mensajeDetalle = await resDetalle.json();

                            // Si ocurrió un error en esta fila, detenemos toda la ejecución
                            if (mensajeDetalle.error) {
                                alert(`Error en el detalle de producto: ${mensajeDetalle.error}`);
                                return; // 🆕 Esto detiene tanto el for como la función principal
                            }
                        } catch (error) {
                            // 🆕 Capturamos cualquier error de red o del servidor
                            alert(`Error al registrar detalle en la fila ${i}: ` + error);
                            return;
                        }
                    }
                    alert("Venta registrada exitosamente 🎉");
                    window.location.href = "frmVenta.php";
                }
            }
        } catch (error) {
            // 🆕 Captura de error general en el fetch de venta
            alert("Error al registrar la venta: " + error);
        }
    } else {
        alert("No se puedo procesar la venta por falta de información");
    }
}

/*FUNCION PARA CANCELAR LA VENTA(ELIMINA LOS PRODUCTOS AGREGADOS)*/
function VentaCancelar() {
    //OBtenemos la tabla
    let TablaProductos = document.getElementById("tblProducto");
    while (TablaProductos.rows.length > 1) {
        TablaProductos.deleteRow(1);
    }
}
/*FUNCION PARA LIMPIAR TODA LA VENTA*/
function VentaLimpiar() {
    LimpiarCampoDatosCliente();
    VentaCancelar();
    document.getElementById("pBuscarCliente").classList.add("Ocultar");
    document.getElementById("pDatosCliente").classList.add("Ocultar");
    document.getElementById("txtTotal").value = "";
    document.getElementById("txtBuscarProducto").value = "";
}

/*FUNCIÓN PARA TRAER TODO EL HISTORIAL DE VENTAS*/
async function VentaHistorialCompleto() {
    try {
        //Obtener los datos
        let $Datos = {
            Accion: "VentaHistorialCompleto"
        };
        //Mandamos el json y obtenemos la respuesta
        let Respuesta = await fetch("../Controlador/VentaControlador.php",
                {
                    method: "POST", //Metodo que se usara para el envio
                    headers: {"Content-Type": "application/json"}, //Indicamos que se enviara en formato json
                    body: JSON.stringify($Datos)//Convertimos los datos en json
                });
        //Validamos que la respuesta no tenga Fallas
        if (!Respuesta.ok) {
            //Activamos el Cathc
            throw new Error(`Error ${Respuesta.status}: ${Respuesta.statusText}`);
        }
        //Convertir la respueta en json
        let Mensaje = await  Respuesta.json();
        //Validar tipos de mensajes
        if (Mensaje.sms) {//Tenemos los datos
            //Obtenemos la tabla            
            let Tabla = document.getElementById("tblVentaHistorialCompleto");
            //Obtenemos el array 
            let Ventas = Mensaje.sms;
            //Recorremos todo el array con datos
            for (var i = Ventas.length - 1; i >= 0; i--) {
                //Insertamos una fila
                let Fila = Tabla.insertRow();
                //añadimos una fila a la tabla
                Fila.insertCell().textContent = Ventas[i].VentaCodigo;
                //Convertir el texto en fecha
                let Fecha = new Date(Ventas[i].VentaFecha.date);
                Fila.insertCell().textContent = Fecha.toLocaleString("es-PE");
                Fila.insertCell().textContent = Ventas[i].VentaTotal;
                Fila.insertCell().textContent = Ventas[i].VentaTipoPago;
                Fila.insertCell().textContent = Ventas[i].VentaEstadoPago;
                Fila.insertCell().textContent = Ventas[i].UsuarioCodigo;
                Fila.insertCell().textContent = Ventas[i].UsuarioNombre;
            }
        } else if (Mensaje.error) {
            console.log("Función ejecutada");
            alert(Mensaje.error);
            return;
        }
    } catch (e) {
        alert(e.message);
    }



}
























//
//
//////function para registrar una venta 
//function VentaRegistrar() {
//    if (document.getElementById("rContado").checked) {//Si la venta es al contado
//        $Datos = {
//            Accion: "VentaRegistrar",
//            VentaCodigo: document.getElementById("txtCodigoVenta").value,
//            VentaTotal: document.getElementById("txtTotal").value,
//            VentaTipoPago: document.getElementById("rContado").value,
//            VentaEstadoPago: "Pagado",
//            VentaClienteCodigo: "Sin",
//            VentaUsuarioCodigo: document.getElementById("txtUsuarioCodigo").value
//        };
//        fetch("../Controlador/VentaControlador.php", {
//            method: "POST",
//            headers: {"Content-Type": "application/json"}, //Indicamos que se enviara en formato json
//            body: JSON.stringify($Datos)//Convertimos los datos en json
//        })
//                .then(Respuesta => Respuesta.json())
//                .then(Mensaje => {
//                    if (Mensaje.sms) {//Si la Venta se registro
//                        //Obtenemos la tabla
//                        const TablaProducto = document.getElementById("tblProducto");
//                        //Recorremos todas las filas
//                        //Comenzamos en 1 para no contar el encabezado
//                        for (let i = 1; i < TablaProducto.rows.length; i++) {
//                            //Obtenemos la fila actual
//                            let FilaActual = TablaProducto.rows[i];
//                            //Variables para almacenar los datos de cada celda
//                            let DetalleVentaCantidad;
//                            let DetalleVentaPrecioUnitario;
//                            let DetalleVentaSubTotal;
//                            let DetalleVentaVentaCodigo = $Datos.VentaCodigo;
//                            let DetalleVentaProductoCodigo;
//                            //Recorremos las celdas de cada fila
//                            for (var j = 0; j < FilaActual.cells.length; j++) {
//                                DetalleVentaCantidad = FilaActual.cells[4].textContent;
//                                DetalleVentaPrecioUnitario = FilaActual.cells[3].textContent;
//                                DetalleVentaSubTotal = FilaActual.cells[5].textContent;
//                                DetalleVentaProductoCodigo = FilaActual.cells[0].textContent;
//                                //Obtenemos lo datos para enviarlos 
//                                $Datos1 = {
//                                    Accion: "DetalleVentaInsertar",
//                                    DetalleVentaCantidad: DetalleVentaCantidad,
//                                    DetalleVentaPrecioUnitario: DetalleVentaPrecioUnitario,
//                                    DetalleVentaSubTotal: DetalleVentaSubTotal,
//                                    DetalleVentaVentaCodigo: DetalleVentaVentaCodigo,
//                                    DetalleVentaProductoCodigo: DetalleVentaProductoCodigo
//                                };
//                                //Enviamos el json al controlador
//                                fetch("../Controlador/VentaControlador.php",
//                                        {
//                                            method: "POST", //metodo que se usara para el envio
//                                            headers: {"Content-Type": "application/json"}, //Indicamos que enviaremos los datos en formato json
//                                            body: JSON.stringify($Datos1)//Convertimos los Datos1 en json
//                                        })
//                                        .then(Respuesta => Respuesta.json())
//                                        .then(Mensaje =>
//                                        {
//                                            if (Mensaje.error) {
//                                                alert(Mensaje.error);
//                                                return;
//                                            }
//                                        })
//                                        .catch(Error => alert(Error));
//                            }
//                        }
//                    } else if (Mensaje.error) {
//                        alert(Mensaje.error);
//                        return;
//                    }
//                }).catch(Error => alert(Error));
//    } else if (document.getElementById("rCredito").checked) {//Si la venta es a credito
//        $Datos = {
//            Accion: "VentaRegistrar",
//            VentaCodigo: document.getElementById("txtCodigoVenta").value,
//            VentaTotal: document.getElementById("txtTotal").value,
//            VentaTipoPago: document.getElementById("rCredito").value,
//            VentaEstadoPago: "Pendiente",
//            VentaClienteCodigo: document.getElementById("txtCodigoC"),
//            VentaUsuarioCodigo: document.getElementById("txtUsuarioCodigo").value
//        };
//        fetch("../Controlador/VentaControlador.php", {
//            method: "POST",
//            headers: {"Content-Type": "application/json"}, //Indicamos que se enviara en formato json
//            body: JSON.stringify($Datos)//Convertimos los datos en json
//        }).then(Respuesta => Respuesta.json())
//                .then(Mensaje => {
//                    if (Mensaje.sms) {//Si la Venta se registro
//                        //Obtenemos la tabla
//                        const TablaProducto = document.getElementById("tblProducto");
//                        //Recorremos todas las filas
//                        //Comenzamos en 1 para no contar el encabezado
//                        for (let i = 1; i < TablaProducto.rows.length; i++) {
//                            //Obtenemos la fila actual
//                            let FilaActual = TablaProducto.rows[i];
//                            //Variables para almacenar los datos de cada celda
//                            let DetalleVentaCantidad;
//                            let DetalleVentaPrecioUnitario;
//                            let DetalleVentaSubTotal;
//                            let DetalleVentaVentaCodigo = $Datos.VentaCodigo;
//                            let DetalleVentaProductoCodigo;
//                            //Recorremos las celdas de cada fila
//                            for (var j = 0; j < FilaActual.cells.length; j++) {
//                                DetalleVentaCantidad = FilaActual.cells[4].textContent;
//                                DetalleVentaPrecioUnitario = FilaActual.cells[3].textContent;
//                                DetalleVentaSubTotal = FilaActual.cells[5].textContent;
//                                DetalleVentaProductoCodigo = FilaActual.cells[0].textContent;
//                                //Obtenemos lo datos para enviarlos 
//                                $Datos1 = {
//                                    Accion: "DetalleVentaInsertar",
//                                    DetalleVentaCantidad: DetalleVentaCantidad,
//                                    DetalleVentaPrecioUnitario: DetalleVentaPrecioUnitario,
//                                    DetalleVentaSubTotal: DetalleVentaSubTotal,
//                                    DetalleVentaVentaCodigo: DetalleVentaVentaCodigo,
//                                    DetalleVentaProductoCodigo: DetalleVentaProductoCodigo
//                                };
//                                //Enviamos el json al controlador
//                                fetch("../Controlador/VentaControlador.php",
//                                        {
//                                            method: "POST", //metodo que se usara para el envio
//                                            headers: {"Content-Type": "application/json"}, //Indicamos que enviaremos los datos en formato json
//                                            body: JSON.stringify($Datos1)//Convertimos los Datos1 en json
//                                        })
//                                        .then(Respuesta => Respuesta.json())
//                                        .then(Mensaje =>
//                                        {
//                                            if (Mensaje.error) {
//                                                alert(Mensaje.error);
//                                                return;
//                                            }
//                                        })
//                                        .catch(Error => alert(Error));
//                            }
//                        }
//                    } else if (Mensaje.error) {
//                        alert(Mensaje.error);
//                        return;
//                    }
//                }).catch(Error => alert(Error));
//    }
//}