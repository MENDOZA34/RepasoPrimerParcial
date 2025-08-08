// Variables para estadísticas
let cursos = [];
const TOTAL_CURSOS = 15;

// Rangos de notas
let rango0_40 = { cantidad: 0, suma: 0 };
let rango41_70 = { cantidad: 0, suma: 0 };
let rango71_100 = { cantidad: 0, suma: 0 };

function procesarEntrada() {
    for (let i = 0; i < TOTAL_CURSOS; i++) {
        let nombreCurso = prompt(`Ingrese el nombre del curso ${i + 1}:`);
        
        // Validar nombre del curso
        if (!nombreCurso || nombreCurso.trim() === "") {
            alert("Error: Debe ingresar un nombre de curso válido.");
            i--; // Repetir esta iteración
            continue;
        }
        
        let notaInput = prompt(`Ingrese la nota (0-100) para ${nombreCurso}:`);
        let nota = parseFloat(notaInput);
        
        // Validar nota
        if (isNaN(nota) || nota < 0 || nota > 100) {
            alert("Error: La nota debe ser un número entre 0 y 100.");
            i--; // Repetir esta iteración
            continue;
        }
        
        // Clasificar por rango
        if (nota <= 40) {
            rango0_40.cantidad++;
            rango0_40.suma += nota;
        } else if (nota <= 70) {
            rango41_70.cantidad++;
            rango41_70.suma += nota;
        } else {
            rango71_100.cantidad++;
            rango71_100.suma += nota;
        }
        
        // Guardar curso
        cursos.push({
            nombre: nombreCurso,
            nota: nota
        });
    }
    
    mostrarResultados();
}

function mostrarResultados() {
    let html = `
        <div class="stat-card">
            <div class="stat-title">Notas entre 0 y 40 puntos:</div>
            <div class="stat-value">${rango0_40.cantidad}</div>
            <div>Suma: ${rango0_40.suma.toFixed(2)}</div>
        </div>
        
        <div class="stat-card">
            <div class="stat-title">Notas entre 41 y 70 puntos:</div>
            <div class="stat-value">${rango41_70.cantidad}</div>
            <div>Suma: ${rango41_70.suma.toFixed(2)}</div>
        </div>
        
        <div class="stat-card">
            <div class="stat-title">Notas entre 71 y 100 puntos:</div>
            <div class="stat-value">${rango71_100.cantidad}</div>
            <div>Suma: ${rango71_100.suma.toFixed(2)}</div>
            <div>Promedio: ${(rango71_100.suma / (rango71_100.cantidad || 1)).toFixed(2)}</div>
        </div>
        
        <div class="stat-card">
            <div class="stat-title">Totales:</div>
            <div>Total notas ingresadas: ${cursos.length}</div>
            <div>Suma total de notas: ${(rango0_40.suma + rango41_70.suma + rango71_100.suma).toFixed(2)}</div>
            <div>Promedio general: ${((rango0_40.suma + rango41_70.suma + rango71_100.suma) / cursos.length).toFixed(2)}</div>
        </div>
        
        <h3>Detalle de cursos:</h3>
        <table>
            <tr>
                <th>Curso</th>
                <th>Nota</th>
                <th>Rango</th>
            </tr>
    `;
    
    for (let curso of cursos) {
        let claseRango = "";
        if (curso.nota <= 40) {
            claseRango = "rango-0-40";
        } else if (curso.nota <= 70) {
            claseRango = "rango-41-70";
        } else {
            claseRango = "rango-71-100";
        }
        
        html += `
            <tr class="${claseRango}">
                <td>${curso.nombre}</td>
                <td>${curso.nota.toFixed(2)}</td>
                <td>${getRangoNota(curso.nota)}</td>
            </tr>
        `;
    }
    
    html += "</table>";
    
    document.getElementById("resultados-contenido").innerHTML = html;
}

function getRangoNota(nota) {
    if (nota <= 40) return "0-40";
    if (nota <= 70) return "41-70";
    return "71-100";
}

// Ejecutar al cargar la página
window.onload = procesarEntrada;