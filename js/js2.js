function calcularGeneral() {
    
    var numeroTexto = document.getElementById("numero-entrada").value.trim();
    var baseOrigen = parseInt(document.getElementById("base-origen").value, 10);
    var baseDestino = parseInt(document.getElementById("base-destino").value, 10);
    
    var contenedorResultado = document.getElementById("result");
    var textoResultado = document.getElementById("resultado-texto");
    
    if (numeroTexto === "") {
        alert(" !!Error de telemetría: Debe ingresar una coordenada numérica.");
        contenedorResultado.style.display = "none";
        return;
    }   
    var numeroDecimal = parseInt(numeroTexto, baseOrigen);

   
    if (isNaN(numeroDecimal)) {
        alert("!! Error de sintaxis: El número ingresado no pertenece a la Base Origen seleccionada.");
        contenedorResultado.style.display = "none";
        return;
    }
    
    var resultadoFinal = numeroDecimal.toString(baseDestino).toUpperCase(); 
    textoResultado.innerText = resultadoFinal;
    contenedorResultado.style.display = "block";
}