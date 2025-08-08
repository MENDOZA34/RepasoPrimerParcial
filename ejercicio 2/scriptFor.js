
document.getElementById('btnCalcular').addEventListener('click', () => {
  const mes = parseInt(prompt('Ingresa el mes (1–12):'), 10);
  const año = parseInt(prompt('Ingresa el año (p. ej. 2025):'), 10);

  const meses = [
    'Enero','Febrero','Marzo','Abril','Mayo','Junio',
    'Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'
  ];
  const dias = [31,28,31,30,31,30,31,31,30,31,30,31];

  if ((año % 4 === 0 && año % 100 !== 0) || (año % 400 === 0)) {
    dias[1] = 29;
  }

  let texto = 'Mes o año inválido.';

  if (!isNaN(mes) && !isNaN(año) && mes >= 1 && mes <= 12) {
    for (let i = 1; i <= 12; i++) {
      if (i === mes) {
        texto = `${meses[i-1]} de ${año} tiene ${dias[i-1]} días.`;
        break;
      }
    }
  }

  document.getElementById('resultado').textContent = texto;
});
