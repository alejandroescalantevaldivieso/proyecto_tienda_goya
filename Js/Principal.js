function LlamarPagina(url) {
    document.getElementById("Contenedor").src = url;
}

//Funcion para colocar la fecha actual y la hora actual 
function ActualizarFechaHora() {
    const Fecha = new Date();
    //Obterner fecha
    const FechaFormateada = Fecha.toLocaleDateString('es-ES');
    //Obtener Hora
    const HoraFormateada = Fecha.toLocaleTimeString('es-ES', {hour12: false});

    //Colocar la Fecha y hora en los input
    document.getElementById('biTxtFecha').value = FechaFormateada;
    document.getElementById('biTxtHora').value = HoraFormateada;
}

function CerrarSesion() {
    window.location.href = "../index.php?CerrarSesion=yes";
}

function Inicio() {
    location.reload();
}

