// scriptciclo.js
// Calcula total a pagar usando un bucle while

document.getElementById('gasFormWhile').addEventListener('submit', function(e) {
  e.preventDefault();
  const litros = Number(document.getElementById('litros').value);
  const clave = document.getElementById('clave').value;
  const tablaPrecios = { A: 7.00, B: 7.50, C: 5.00 };

  if (!tablaPrecios.hasOwnProperty(clave)) {
    alert('Por favor selecciona una clave válida.');
    return;
  }

  const precioLitro = tablaPrecios[clave];
  let total = 0;
  let contador = 0;

  // Acumula precio por cada litro
  while (contador < litros) {
    total += precioLitro;
    contador++;
  }

  document.getElementById('resultado').textContent =
    `Total a pagar: Q${total.toFixed(2)}`;
});
