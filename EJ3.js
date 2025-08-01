const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Ingresa la primera nota: ', (nota1) => {
  rl.question('Ingresa la segunda nota: ', (nota2) => {
    rl.question('Ingresa la tercera nota: ', (nota3) => {
      const n1 = parseFloat(nota1);
      const n2 = parseFloat(nota2);
      const n3 = parseFloat(nota3);

      const promedio = (n1 + n2 + n3) / 3;
      console.log(`El promedio de las tres notas es: ${promedio}`);

rl.question('Ingresa una cantidad en kilómetros: ', (km) => {
  const kilometros = parseFloat(km);
  const millas = kilometros * 0.621371;
  console.log(`${kilometros} km son ${millas} millas`);

rl.question('Ingresa el precio unitario del producto: ', (precioU) => {
  rl.question('Ingresa la cantidad de productos comprados: ', (cantidad) => {
    const precio = parseFloat(precioU);
    const unidades = parseInt(cantidad);
    const total = precio * unidades;
    console.log(`El costo total de la compra es: $${total}`);


      rl.close();
       });
      });
     })
    });
  });
});