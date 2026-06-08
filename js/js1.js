function ejecutarAduana() {
    
    var nombrePasajero = document.getElementById("nombre").value;
    var codigoID = document.getElementById("cib-id").value;
    var destinoViaje = document.getElementById("destino").value;

    
    if (nombrePasajero === "") {
        alert(" 🛑 Alerta de Aduana: ¡Debe introducir el Nombre Completo!");
    } 
    else if (codigoID === "") {
        alert(" 🛑 Alerta de Aduana: ¡Debe introducir el Código CIB-ID!");
    } 
    else if (destinoViaje === "") {
        alert(" 🛑 Alerta de Aduana: ¡Debe seleccionar un Destino de Viaje!");
    } 
    
    else {
        alert("¡REGISTRO EXITOSO EN LA RED! \n\n" +
              "Pasajero: " + nombrePasajero + "\n" +
              "Código de Vuelo: " + codigoID + "\n" +
              "Destino Confirmado: " + destinoViaje + "\n\n" +
              "¡Buen viaje al hiperespacio 2026!");
    }
}