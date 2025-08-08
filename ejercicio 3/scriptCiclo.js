// Variables para estadísticas
let huehuetenango = { total: 0, mayores: 0, menores: 0, sumaEdades: 0 };
let quetzaltenango = { total: 0, mayores: 0, menores: 0, sumaEdades: 0 };
let guatemala = { total: 0, mayores: 0, menores: 0, sumaEdades: 0 };

function procesarEntrada() {
    let continuar = true;
    
    while (continuar) {
        let edadInput = prompt("Ingrese la edad del ciudadano (o SALIR para terminar):");
        
        // Verificar si el usuario quiere salir
        if (edadInput === null || edadInput.toUpperCase() === "SALIR") {
            continuar = false;
            break;
        }
        
        // Validar edad
        let edad = parseInt(edadInput);
        if (isNaN(edad) || edad <= 0) {
            alert("Error: La edad debe ser un número positivo.");
            continue;
        }
        
        let departamento = prompt("Ingrese el departamento (HUEHUETENANGO, QUETZALTENANGO o GUATEMALA):").toUpperCase();
        
        // Validar departamento
        if (departamento !== "HUEHUETENANGO" && departamento !== "QUETZALTENANGO" && departamento !== "GUATEMALA") {
            alert("Error: Departamento no válido. Solo se permiten HUEHUETENANGO, QUETZALTENANGO o GUATEMALA.");
            continue;
        }
        
        // Determinar si puede votar
        let puedeVotar = edad >= 18;
        
        // Mostrar mensaje inmediato
        let mensaje = `Ciudadano de ${departamento} con ${edad} años: `;
        mensaje += puedeVotar ? "Puede votar." : "No puede votar.";
        alert(mensaje);
        
        // Actualizar estadísticas
        actualizarEstadisticas(departamento, edad, puedeVotar);
    }
    
    mostrarResultados();
}

function actualizarEstadisticas(depto, edad, puedeVotar) {
    switch (depto) {
        case "HUEHUETENANGO":
            huehuetenango.total++;
            huehuetenango.sumaEdades += edad;
            if (puedeVotar) huehuetenango.mayores++;
            else huehuetenango.menores++;
            break;
        case "QUETZALTENANGO":
            quetzaltenango.total++;
            quetzaltenango.sumaEdades += edad;
            if (puedeVotar) quetzaltenango.mayores++;
            else quetzaltenango.menores++;
            break;
        case "GUATEMALA":
            guatemala.total++;
            guatemala.sumaEdades += edad;
            if (puedeVotar) guatemala.mayores++;
            else guatemala.menores++;
            break;
    }
}

function mostrarResultados() {
    // Calcular promedios
    let promedioHuehue = huehuetenango.total > 0 ? huehuetenango.sumaEdades / huehuetenango.total : 0;
    let promedioQuetzal = quetzaltenango.total > 0 ? quetzaltenango.sumaEdades / quetzaltenango.total : 0;
    let promedioGuate = guatemala.total > 0 ? guatemala.sumaEdades / guatemala.total : 0;
    
    // Calcular promedio general
    let totalCiudadanos = huehuetenango.total + quetzaltenango.total + guatemala.total;
    let sumaTotalEdades = huehuetenango.sumaEdades + quetzaltenango.sumaEdades + guatemala.sumaEdades;
    let promedioGeneral = totalCiudadanos > 0 ? sumaTotalEdades / totalCiudadanos : 0;
    
    // Mostrar resultados
    let resultadosHTML = `
        <ol>
            <li>Ciudadanos de Huehuetenango: ${huehuetenango.total}</li>
            <li>Ciudadanos de Quetzaltenango: ${quetzaltenango.total}</li>
            <li>Ciudadanos de Guatemala: ${guatemala.total}</li>
            <li>Mayores de edad en Huehuetenango: ${huehuetenango.mayores}</li>
            <li>Mayores de edad en Quetzaltenango: ${quetzaltenango.mayores}</li>
            <li>Mayores de edad en Guatemala: ${guatemala.mayores}</li>
            <li>Menores de edad en Huehuetenango: ${huehuetenango.menores}</li>
            <li>Menores de edad en Quetzaltenango: ${quetzaltenango.menores}</li>
            <li>Menores de edad en Guatemala: ${guatemala.menores}</li>
            <li>Promedio de edades en Huehuetenango: ${promedioHuehue.toFixed(2)}</li>
            <li>Promedio de edades en Quetzaltenango: ${promedioQuetzal.toFixed(2)}</li>
            <li>Promedio de edades en Guatemala: ${promedioGuate.toFixed(2)}</li>
            <li>Promedio general de edades: ${promedioGeneral.toFixed(2)}</li>
        </ol>
    `;
    
    document.getElementById("resultados-contenido").innerHTML = resultadosHTML;
}

// Ejecutar al cargar la página
window.onload = procesarEntrada;