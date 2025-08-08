// Variables para estadísticas
let registros = [];

function iniciarProceso() {
    const cantidad = parseInt(document.getElementById("cantidad").value);
    
    if (isNaN(cantidad) || cantidad <= 0) {
        alert("Por favor ingrese un número válido de personas.");
        return;
    }
    
    registros = []; // Reiniciar registros
    
    for (let i = 0; i < cantidad; i++) {
        let nombre = prompt(`Persona ${i + 1}: Ingrese el nombre:`);
        
        // Validar nombre
        if (!nombre || nombre.trim() === "") {
            alert("Error: Debe ingresar un nombre válido.");
            i--; // Repetir este ciclo
            continue;
        }
        
        let pesoInput = prompt(`Persona ${i + 1}: Ingrese el peso en kg:`);
        let alturaInput = prompt(`Persona ${i + 1}: Ingrese la altura en metros:`);
        
        // Validar peso y altura
        let peso = parseFloat(pesoInput);
        let altura = parseFloat(alturaInput);
        
        if (isNaN(peso) || peso <= 0) {
            alert("Error: El peso debe ser un número positivo.");
            i--; // Repetir este ciclo
            continue;
        }
        
        if (isNaN(altura) || altura <= 0) {
            alert("Error: La altura debe ser un número positivo.");
            i--; // Repetir este ciclo
            continue;
        }
        
        // Calcular IMC
        let imc = peso / (altura * altura);
        let diagnostico = obtenerDiagnostico(imc);
        
        // Guardar registro
        registros.push({
            nombre: nombre,
            peso: peso,
            altura: altura,
            imc: imc,
            diagnostico: diagnostico
        });
        
        // Mostrar resultado inmediato
        let mensaje = `${nombre}: IMC = ${imc.toFixed(2)} (${diagnostico})`;
        alert(mensaje);
    }
    
    mostrarResultados();
}

function obtenerDiagnostico(imc) {
    if (imc < 16) return "Criterio de ingreso en hospital";
    if (imc >= 16 && imc < 17) return "Infrapeso";
    if (imc >= 17 && imc < 18) return "Bajo peso";
    if (imc >= 18 && imc < 25) return "Peso normal (saludable)";
    if (imc >= 25 && imc < 30) return "Sobrepeso (obesidad de grado I)";
    if (imc >= 30 && imc < 35) return "Sobrepeso crónico (obesidad de grado II)";
    if (imc >= 35 && imc < 40) return "Obesidad premórbida (obesidad de grado III)";
    return "Obesidad mórbida (obesidad de grado IV)";
}

function mostrarResultados() {
    if (registros.length === 0) {
        document.getElementById("resultados-contenido").innerHTML = "<p>No se ingresaron datos.</p>";
        return;
    }
    
    let html = "<table><tr><th>Nombre</th><th>Peso (kg)</th><th>Altura (m)</th><th>IMC</th><th>Diagnóstico</th></tr>";
    
    for (let registro of registros) {
        let clase = "";
        if (registro.imc < 18 || registro.imc >= 25) {
            clase = registro.imc < 18 ? "warning" : "error";
        } else {
            clase = "success";
        }
        
        html += `<tr class="${clase}">
            <td>${registro.nombre}</td>
            <td>${registro.peso.toFixed(2)}</td>
            <td>${registro.altura.toFixed(2)}</td>
            <td>${registro.imc.toFixed(2)}</td>
            <td>${registro.diagnostico}</td>
        </tr>`;
    }
    
    html += "</table>";
    
    // Calcular promedios
    let totalIMC = registros.reduce((sum, r) => sum + r.imc, 0);
    let promedioIMC = totalIMC / registros.length;
    
    html += `<p class="info">Promedio de IMC: ${promedioIMC.toFixed(2)}</p>`;
    
    document.getElementById("resultados-contenido").innerHTML = html;
}