
document.getElementById('btnCalcular').addEventListener('click', () => {
  let mes = parseInt(prompt('Ingresa el mes (1–12):'), 10);
  let año = parseInt(prompt('Ingresa el año (p. ej. 2025):'), 10);

  const meses = [
    'Enero','Febrero','Marzo','Abril','Mayo','Junio',
    'Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'
  ];
  const dias = [31,28,31,30,31,30,31,31,30,31,30,31];

  // Ajuste bisiesto
  if ((año % 4 === 0 && año % 100 !== 0) || (año % 400 === 0)) {
    dias[1] = 29;
  }

  let texto;
  let i = 1;

  if (isNaN(mes) || isNaN(año) || mes < 1 || mes > 12) {
    texto = 'Mes o año inválido.';
  } else {
    while (i <= 12) {
      if (i === mes) {
        texto = `${meses[i-1]} de ${año} tiene ${dias[i-1]} días.`;
        break;
      }
      i++;
    }
  }

  document.getElementById('resultado').textContent = texto;
});
