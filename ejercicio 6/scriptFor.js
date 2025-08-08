// Vector estático con 10 marcas de vehículos
const marcas = [
    "Toyota", 
    "Honda", 
    "Ford", 
    "Chevrolet", 
    "Nissan", 
    "BMW", 
    "Mercedes", 
    "Audi", 
    "Volkswagen", 
    "Hyundai"
];

function mostrarResultados() {
    let html = `
        <h3 class="section-title">Recorrido con For Of (valores):</h3>
        <div id="for-of-result"></div>
        
        <h3 class="section-title">Recorrido con For Tradicional (ascendente):</h3>
        <div id="for-tradicional-result"></div>
        
        <h3 class="section-title">Recorrido con For Tradicional (descendente):</h3>
        <div id="for-descendente-result"></div>
    `;
    
    document.getElementById("resultados-contenido").innerHTML = html;
    
    // Recorrido con for of
    let forOfHTML = "";
    for (let marca of marcas) {
        forOfHTML += `
            <div class="marca-item">
                Marca: ${marca}
            </div>
        `;
    }
    document.getElementById("for-of-result").innerHTML = forOfHTML;
    
    // Recorrido con for tradicional (ascendente)
    let forTradicionalHTML = "";
    for (let i = 0; i < marcas.length; i++) {
        forTradicionalHTML += `
            <div class="marca-item">
                Índice: ${i}, Marca: ${marcas[i]}
            </div>
        `;
    }
    document.getElementById("for-tradicional-result").innerHTML = forTradicionalHTML;
    
    // Recorrido con for tradicional (descendente)
    let forDescendenteHTML = "";
    for (let i = marcas.length - 1; i >= 0; i--) {
        forDescendenteHTML += `
            <div class="marca-item marca-descendente">
                Índice: ${i}, Marca: ${marcas[i]}
            </div>
        `;
    }
    document.getElementById("for-descendente-result").innerHTML = forDescendenteHTML;
}

// Ejecutar al cargar la página
window.onload = mostrarResultados;