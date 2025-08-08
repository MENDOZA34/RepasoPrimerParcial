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
        <h3 class="section-title">Recorrido con For In (índices):</h3>
        <div id="for-in-result"></div>
    `;
    
    document.getElementById("resultados-contenido").innerHTML = html;
    
    // Recorrido con for in
    let forInHTML = "";
    for (let indice in marcas) {
        forInHTML += `
            <div class="marca-item">
                Índice: ${indice}, Marca: ${marcas[indice]}
            </div>
        `;
    }
    document.getElementById("for-in-result").innerHTML = forInHTML;
}

// Ejecutar al cargar la página
window.onload = mostrarResultados;